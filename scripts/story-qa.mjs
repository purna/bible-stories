// Historical entry point retained for users who installed the original QA generator.
// The repository has one canonical live QA generator; do not regenerate a second audit.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const requestedRoot = process.argv[2] && path.resolve(process.argv[2]);
if (requestedRoot && requestedRoot !== root) {
  throw new Error('Use the story-qa.mjs script from the target repository.');
}
if (process.argv[3]) {
  throw new Error('The live audit is generated in __docs/story-qa and the story __docs folders.');
}
execFileSync(process.execPath, [path.join(root, 'scripts/story-completion-audit.mjs')], {cwd:root, stdio:'inherit'});

const qaDir=path.join(root,'qa');
fs.mkdirSync(qaDir,{recursive:true});
const index=path.join(qaDir,'index.html');
const baseline=path.join(qaDir,'baseline.html');
const previous=fs.existsSync(index)?fs.readFileSync(index,'utf8'):'';
// Keep the originally imported snapshot and its per-story pages available for
// previously saved review notes. Never replace the baseline on repeated runs.
if(previous && !previous.includes('data-qa-alias') && !fs.existsSync(baseline)) fs.writeFileSync(baseline,previous);
fs.writeFileSync(index,`<!doctype html>
<html lang="en" data-qa-alias><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Bible Stories — Quality assurance</title><style>body{font:17px/1.6 system-ui,sans-serif;max-width:720px;margin:60px auto;padding:24px;color:#273647;background:#f5f4ef}a{color:#155d86}main{background:white;padding:32px;border-radius:12px;border:1px solid #dcd8cd}h1{line-height:1.2}small{color:#526070}</style></head>
<body><main><h1>Bible Stories — Quality assurance</h1><p>The live QA dashboard now uses the repository's shared completion audit. It is refreshed directly from the current story data.</p><p><a href="../__docs/story-qa/index.html">Open the live story QA dashboard</a></p>${fs.existsSync(baseline)?'<hr><p><a href="baseline.html">Open the original imported QA snapshot</a><br><small>Historical only. Use this to retrieve or export any existing review notes before switching to the live audit.</small></p>':''}</main></body></html>
`);
console.log('Live QA: __docs/story-qa/index.html (also linked from qa/index.html)');
