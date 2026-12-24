// Generates <story>/tools/asset-checker.html for every story that has a tools
// folder and a data folder. The checker is self-contained (works from file://):
// the story's text data is embedded at build time, and the scene graphics are
// referenced from ../assets via relative paths.
//
// Run from the repo root:  node shared-tools/build-asset-checkers.mjs
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const template = fs.readFileSync(path.join(root, 'shared-tools', 'asset-checker.template.html'), 'utf8');

const args = process.argv.slice(2);
const candidates = args.length ? args : fs.readdirSync(root).filter(dir => dir !== 'node_modules' && dir !== 'shared-tools' && !dir.startsWith('.'));
const storyDirs = candidates.filter(dir => {
  if (fs.existsSync(path.join(root, dir)) && fs.statSync(path.join(root, dir)).isFile()) return false;
  return fs.existsSync(path.join(root, dir, 'tools', 'texture-forge.html')) && fs.existsSync(path.join(root, dir, 'data', 'manifest.json'));
}).sort();

let built = 0;
for (const dir of storyDirs) {
  const manifest = JSON.parse(fs.readFileSync(path.join(dir, 'data', 'manifest.json'), 'utf8'));
  // Texture config comes from the story's texture-forge (single source of truth).
  let textures = { keys: [], acts: [] };
  const forgePath = path.join(dir, 'tools', 'texture-forge.html');
  if (fs.existsSync(forgePath)) {
    const forge = fs.readFileSync(forgePath, 'utf8');
    const m = forge.match(/const STORY_TEXTURE_CONFIG = (\{.*\});/);
    if (m) textures = JSON.parse(m[1]);
  }
  const acts = manifest.acts.map((act, idx) => {
    const data = JSON.parse(fs.readFileSync(path.join(dir, 'data', act.file), 'utf8'));
    const texAct = (textures.acts || []).find(t => String(t.act) === String(idx + 1));
    return {
      act: idx + 1,
      title: act.name || data.name || `Act ${idx + 1}`,
      assetFolder: act.assetFolder || data.assetFolder || '',
      sceneLayers: act.sceneLayers || data.sceneLayers || {},
      textures: texAct ? texAct.keys : textures.keys,
      lines: data.lines || []
    };
  });
  const payload = JSON.stringify({ name: manifest.story || dir, acts, materials: textures.keys })
    .replace(/</g, '\\u003c');
  const html = template
    .replace(/__STORY__/g, manifest.story || dir)
    .replace('__PAYLOAD__', payload);
  const outPath = path.join(dir, 'tools', 'asset-checker.html');
  fs.writeFileSync(outPath, html);
  built++;
  console.log(`✓ ${dir}/tools/asset-checker.html (${acts.reduce((n, a) => n + a.lines.length, 0)} beats, ${acts.length} acts)`);
}
console.log(`\nBuilt ${built} asset checkers.`);
