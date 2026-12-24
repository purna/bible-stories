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

- The shared-tools/story-challenge.js engine consumes optional act-level completionGame objects (mode: picture, memory, sequence, route, search, signals, lights, craft, packing, stack, crossing, catch; optional theme object for specialist instructions and labels; scenes: layered art URLs and captions; plannedMechanic: original game-design mechanic). It is called by the shared JSON player after any configured native game, and by legacy readers prior to chapter progression. It uses the existing story runtime lock, HUD selector/cancel event and bible-game:<story>:<chapter> completion storage; Skip advances reading without recording a game win. The shared stylesheet supplies touch-target layout; no CDN game dependency. The historical export inventory retains its native-copy statuses and separately records runtimeStatus and runtimeMode.
- Babel, Enoch and Moses now load the shared JSON player in SVG-only mode, ensuring per-page art, local read-aloud and chapter-end integrations are consistent. Legacy chapter-level art and 3D files remain in place for compatibility, not displayed over the new artwork.
- scripts/complete-patriarchs.mjs authors the three SVG layers and associated page text/cues from explicit scene descriptions in scripts/completion/. Run scripts/integrate-chapter-challenges.mjs after editing these scripts, then regenerate scripts/story-completion-audit.mjs. Updated packages precache the new engine, layer paths and shared cues; worker manifest retrieval falls back to cached data when the network is unavailable. Actual offline device behavior still needs testing.

- Jacob, Joseph, Joshua, Hannah, Samuel, Elisha, Job, Isaiah, Jeremiah, Esther and Nehemiah now use the same SVG-only shared reader; Adam retains the legacy creation interactions and supports optional per-panel SVG layer overrides. All final Adam pages now opt into local narration and shared sound cues.
- Route and search chapter games use local chapter artwork and shared controls: a generated reachable grid route and tap-to-match crop detail, respectively. The existing skip/win interface is unchanged.
- scripts/complete-family-stories.mjs adds explicit story scenes from scripts/completion/family-stories.mjs using the shared vector authoring helper. scripts/completion-corrections.mjs records targeted editorial repairs.

- All nine legacy story packages now use unique page-level SVG paths, while retaining chapter art as fallback and preserving native interactions. Where a page has authored layers, speaking character overlays and ordinary 3D staging are suppressed to avoid duplication; Daniel's vision interaction is still allowed to mount its special scene. Jonah's native chapter games are retained.
- The optional shared-tools/legacy-story-narration.js bridge reads legacy story panels on-device, uses the existing audio toggle and cancels on navigation; it does not create recordings.
- Crafting uses a two-material recipe challenge with explicit chapter-specific recipe/hint pairs. Packing uses four rotatable 3-cell pieces on a 4×3 board; placed pieces can be removed. Both use the existing chapter-game win/skip/persistence contract.
- scripts/complete-legacy-stories.mjs consumes explicit scene descriptions and editorial corrections in scripts/completion/legacy-scenes.mjs and legacy-editorial.mjs. Original chapter SVGs and native game configs remain where they were.

### Atmospheric SVG depth

`scripts/completion/scene-atmosphere.mjs` is the shared authoring stage for generated page art. It assigns a setting-specific profile to the existing three layers and adds self-contained SVG blur, colour matrix, mist and halo definitions with scene/layer-qualified IDs. Only distant scenery and peripheral foreground elements are defocused; the middle-ground action and small stars remain crisp. Light cores retain `SourceGraphic` via `feMerge`. Existing animation and artwork paths are preserved. `node scripts/apply-scene-atmosphere.mjs --preview-only` preflights the live manifest layers; `--apply` migrates them idempotently and refreshes the story and landing-page worker cache versions. The root worker's cleanup retains story-specific caches. The authoring generator applies this stage automatically to newly generated layouts. `data-depth-profile` is shown in the generated story QA, and the representative before/after gallery is linked from the QA index.

### Cosmic scenes and additional chapter mechanics

`scripts/completion/cosmic-scene.mjs` adds deterministic, self-contained spiral dust lanes, crisp stars and local glows for a small allowlist of scene seeds. The shared generator applies them after environmental depth, and `scripts/apply-cosmic-scenes.mjs` migrates existing assets and builds the review gallery. The new `stack`, `crossing` and `catch` modes use the same completionGame interface, local art, touch controls, win/skip and storage contract. Crossing generates a guaranteed reachable path, stacking accepts stable centred blocks in size order, and catching uses a selectable lane with an optional timed mode. No new dependencies.

### Shared character continuity and narration mixing

`scripts/completion/character-art.mjs` supplies consistent, original costume and face geometry, retaining the authoring palette, pose and scale. `refineCharacterLayer` matches only the previous exact generated figure signatures (and the three known costume signatures used in Abraham's four pilot panels). The live migration `scripts/refine-story-characters.mjs --apply` edits only middle-ground SVGs, preserving animation and composition; its `--preview-only` mode is idempotent. The generator supplies story/chapter context for David's king stage and Samuel's child stage. QA shows the cast IDs and life stages. These are visual design conventions, not historical likenesses.

The existing AudioManager contract now exposes `setNarrationFocus(active)`. The shared reader and legacy narration bridge toggle it only during their existing local-voice utterances. Existing SFX levels are capped at 0.18 and music at 0.09 during narration, with original levels restored at end, error or navigation; in-progress fades retain their completion callbacks. The existing template and its identical per-story copies are kept in sync, with cache versions refreshed. No external voice or extra audio asset is introduced. `scripts/story-audio-audit.mjs` inventories duration metadata from existing cue files using local FFprobe or macOS afinfo where available, and builds the offline-friendly review page. The generated QA surfaces an estimated reading time and browser-reported cue durations on audition.

### Daniel expansion (2.1)

`scripts/expand-daniel.mjs` authors five missing chapters from `scripts/completion/daniel-chapters.mjs` using the shared artwork, character and atmosphere renderer and `daniel-vision-props.mjs` for symbolic creatures. The original five files remain intact, and the legacy art authorer skips the independently authored expansion entries so index-based art seeds do not change. The integration script preserves intentionally authored expansion game configurations. Daniel's existing vision engine is retained; the live writing vision uses the new zero-based index 4, while the old standalone export filename remains historical. The map and QA use ten chapters; `?chapter=<stable id>` starts reading a specific Daniel chapter for QA. `Daniel/js/chapter-migration.js` migrates ordinal progress and saved decision logs once, stages a restart-safe snapshot, and clears the former five-chapter completion marker; the journey page also runs the migration before reading completion state. Existing chapter wins are preserved. Cache versions are refreshed.
