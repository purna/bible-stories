# Completion audit and rollout

## Scope

24 playable stories including the Babel bonus; the TestStory fixture and template are not part of production scope. The audit reads live manifests, not all planned canon chapters.

Open `index.html` here for the current generated dashboard. Each story has `__docs/qa.html` with chapter anchors, individual SVG layers, a composite, all live page data, game status, and review notes. Export notes before clearing browser storage.

## Baseline (before the first completion pass)

- 209 live chapters, 1,075 reading panels.
- 1,055 panels resolve three layer files. Babel has 20 panels without a linked middle-ground layer.
- 625 distinct sets of scene paths across chapters; most reading panels share chapter-beat scenes. A valid SVG file does not establish good illustrations.
- 24 panels reference at least one existing sound effect. The other panels need contextual cues where appropriate; chapter music is separate.
- No explicit per-panel read-aloud field in the live data.
- 1,075 panels have a text effect field; these still require visual and readability review.
- 26 chapter-game live-copy exports and 183 not-connected chapters in the existing current game inventories. Export status does not prove successful gameplay.
- The existing plan lists more canon chapters than the live manifest for Adam, Babel, Elijah, Jonah and Daniel. Confirm each missing chapter against the narrative sequence rather than automatically copying planned content.

## First completion pass — Abraham, chapter 1

Four unique backgrounds, middle grounds and foregrounds, with gentle CSS animation and reduced-motion handling. The four reading panels now use shorter language and a spoken paraphrase of God's promise from Genesis 12:1–7. Each panel has a reference and a reused shared sound cue. The shared reader has an opt-in per-panel on-device voice setting; it does not create recorded tracks and needs device testing. The existing road-marker chapter game already matches the journey to Canaan and has been preserved.

The new QA dashboard reflects these changes. This is an authoring pilot, not a sign-off on narrative or art quality.

## Next passes

1. Review the pilot's visual composition at mobile and desktop sizes, local voice availability, SFX volume and game completion. Confirm art direction before producing the remaining 1,071 panels.
2. Finish all Abraham chapters, maintaining continuity of character designs, Bible references, and age-appropriate language. Work in chapter order and review every panel rather than mechanically assigning effects.
3. Close missing layer links in Babel; produce missing chapter-specific artwork. Then complete the remaining stories by canonical order, resolving planned-versus-live chapter discrepancies.
4. Select a suitable original game from the existing games/prototype folder for each of the 183 chapters marked not connected. Integrate via shared chapter-game code, theme its assets, rules and feedback to the story action, and preserve touch, skip, completion and persistence behaviour.
5. Run each story's QA and browser tests. Review audio on device, mobile touch, offline package and chapter progression before changing status to complete.

## Checks for this pass

- `node tests/story-completion-audit.mjs` — passed.
- `node tests/story-consistency.mjs` — passed.
- `node tests/shared-assets-test.mjs` — passed.
- The 12 new SVG files parse as XML.
- `node tests/abraham-completion-browser.mjs` — attempted, blocked by sandbox preventing Chrome startup; local HTTP server binding was also denied. Device, actual audio, animation rendering, game and offline tests remain open.
- No commit or deployment performed.
