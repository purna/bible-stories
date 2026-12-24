# Bible Stories — Architecture

## Verified baseline
Static HTML/CSS/JS interactive comics. No build toolchain at root; Node.js scripts (Node 18+) for authoring, content generation, and tests. Playwright/Puppeteer in `Daniel/`. Service worker (`sw.js`) for offline.

## Primary concerns
Per-story layered comic pages, chapter games (`__shared/chapter-games`), shared audio/fonts/SVG, authoring scripts (`scripts/`), mobile touch interactions, offline caching.

## Architecture map
| Subsystem | Entry points / files | Notes |
| --- | --- | --- |
| Story pages | `<Story>/index.html`, `chapters.html`, `journey.html` | One folder per story |
| Shared games | `__shared/chapter-games/games.json`, `chapter-game.js` | Random completable game per act |
| Authoring | `scripts/*.mjs`, `shared-tools/` | Content generation, manifest updates |
| Tests | `tests/*.mjs` (node assert) | Run with `node tests/<file>.mjs` |
| Offline | `sw.js`, `precache-manifest.json` | Service worker caching |
| Template | `__Template/` | Starter for new stories |

## Change policy
Inspect relevant story files before editing; reuse shared assets and chapter-game engine; keep cache-busting query versions consistent.

## Completion-pass additions

- The shared JSON player accepts optional `lines[].sceneLayers` with `background`, `middleGround` and `foreground` paths, overriding the corresponding chapter-beat layer. Existing chapter layouts remain the fallback.
- An optional `lines[].readAloud: true` requests an English on-device browser voice. It respects the existing audio control, stops on navigation, and silently falls back to visible text when no local voice is available. It is not a recorded narration track.
- Page sound effects continue to use the existing `audioSfx` / `sfx` contract. Precache generation includes referenced shared audio outside the current story's sound directory.
- `scripts/story-completion-audit.mjs` generates the QA index and per-story `__docs/qa.html` pages from live manifests and current game exports. QA notes stay local unless the reviewer exports them.

- The shared-tools/story-challenge.js engine consumes optional act-level completionGame objects (mode: picture, memory, sequence, route, search, signals, lights; optional theme object for specialist instructions and labels; scenes: layered art URLs and captions; plannedMechanic: original game-design mechanic). It is called by the shared JSON player after any configured native game, and by legacy readers prior to chapter progression. It uses the existing story runtime lock, HUD selector/cancel event and bible-game:<story>:<chapter> completion storage; Skip advances reading without recording a game win. The shared stylesheet supplies touch-target layout; no CDN game dependency. The historical export inventory retains its native-copy statuses and separately records runtimeStatus and runtimeMode.
- Babel, Enoch and Moses now load the shared JSON player in SVG-only mode, ensuring per-page art, local read-aloud and chapter-end integrations are consistent. Legacy chapter-level art and 3D files remain in place for compatibility, not displayed over the new artwork.
- scripts/complete-patriarchs.mjs authors the three SVG layers and associated page text/cues from explicit scene descriptions in scripts/completion/. Run scripts/integrate-chapter-challenges.mjs after editing these scripts, then regenerate scripts/story-completion-audit.mjs. Updated packages precache the new engine, layer paths and shared cues; worker manifest retrieval falls back to cached data when the network is unavailable. Actual offline device behavior still needs testing.

- Jacob, Joseph, Joshua, Hannah, Samuel, Elisha, Job, Isaiah, Jeremiah, Esther and Nehemiah now use the same SVG-only shared reader; Adam retains the legacy creation interactions and supports optional per-panel SVG layer overrides. The final Adam pages use shared sound cues but do not yet opt into local narration.
- Route and search chapter games use local chapter artwork and shared controls: a generated reachable grid route and tap-to-match crop detail, respectively. The existing skip/win interface is unchanged.
- scripts/complete-family-stories.mjs adds explicit story scenes from scripts/completion/family-stories.mjs using the shared vector authoring helper. scripts/completion-corrections.mjs records targeted editorial repairs.
