# Bible Stories — Changelog

## Unreleased
- Line-art animation pilot (`__docs/line-art-pilot/index.html`): a single-file vanilla-JS port of [JDhruv14/line-art-animation](https://github.com/JDhruv14/line-art-animation) (MIT) showing a robed traveller walking east of Eden through a full day/night cycle with a click-to-bow reaction — evaluation only, not wired into any story.
- Completed **Adam** with new acts 7–9 (Cain and Abel, The Field, A New Line) and rebuilt the stub act 6 as **East of Eden** — full comic script, beats, scene layers, art mood boards and chapter palettes (Cain, Abel and Seth now speak with their own character art).
- Completed **Daniel** with five new acts in canonical order: The Proud King (ch. 4, between The Furnace and The Writing on the Wall), Four Beasts, The Ram and the Goat, Seventy Weeks and Final Vision.
- Generated the background location SVGs for every new scene (3 panels × background/middle-ground/foreground per act, 81 files) via `scripts/generate-scene-backgrounds.mjs`.
- Added **Gideon** to the root `story-canon.json` so its chapter-game pages resolve.
- Six chapter endings now use specialised visual pattern or torch-light puzzles adapted from local game prototypes: David’s court, Noah’s ark checks, Mount Carmel, Gideon’s sign and battle, and Mount Nebo. Includes hints, replay, reset and existing skip/completion handling.
- Every beat of all 23 stories is now in the shared per-beat format: each beat carries its scripture reference, is read aloud (text-to-speech) in the shared player, plays a fitting sound effect from the shared audio catalog (each story's own collection plus cross-story pool), and references its three scene layers. Newly converted: Adam, Daniel, David, Elijah, Gideon, Jonah, Noah, Ruth (Deborah was completed earlier in this pass).
- Every story's Texture Forge gained three new seamless materials — Night Sky, Olive Branch and Clay Pottery — and each story's material list now includes them plus story-fitting extras, selectable per act for the panels.
- "Time of day" in every story's Scene Designer now takes effect: dawn/day/sunset/night tint the background and add the sun, moon or stars on top of each story's art direction.
- New per-story tool `tools/asset-checker.html` (link "Create story assets" in every story's tools footer / credits panel): checks every beat's text — captions, SFX, choices, shared positions — and previews each act's scene graphics and materials. Rebuild with `node shared-tools/build-asset-checkers.mjs`.
- The chapter-game panel now uses the full comic frame on desktop so the "Well done!" celebration fits without scrolling; on small screens the celebration is compact and the panel scrolls vertically.
- Choice buttons now appear inside the comic scene panel, docked to the bottom of the artwork, instead of floating on the page background below it (all stories, desktop and mobile).
- Sound-effect lettering no longer overlaps the story caption when a beat pairs both: the shared text renderer stacks the caption below the SFX and shrinks it to fit (e.g. Enoch Ch.1 "THE WORD STANDS").
- Locked stories now show a padlock on the journey tree (chapters.html): dimmed stops with a lock badge, a "Locked" info panel and no "Read story" link, matching the home page's locked story list.
- Locked stories now show a padlock on the journey tree (chapters.html): dimmed stops with a lock badge, a "Locked" info panel and no "Read story" link, matching the home page's locked story list.
- Added baseline AI development guidance, architecture and feature tracking documentation.

Record user-facing changes and important fixes here as implemented.

- Added a completion QA index and individual story QA pages with layer previews, text and effects, sound references, game export status and review notes.
- Started the completion pass in Abraham chapter 1: four individual three-layer SVG scenes, gentle animation, simplified Bible-based narration/dialogue, reused sound cues and optional local read-aloud. Existing chapter game retained.

- Completed a first authoring pass for the remaining Abraham chapters and all Babel, Enoch and Moses chapters, with 144 new individually staged pages (432 SVG layers), motion markup, shared sound cues, optional read-aloud, and revised referenced narration/dialogue. All Babel middle-ground links are now assigned.
- Connected the 183 previously unconnected chapter endings to three shared themed game adaptations. Existing native chapter games remain in place. Skip, chapter selector cancellation, and win persistence use the existing progress/runtime conventions.
- Expanded the QA dashboard with structural game integration counts, reference links and editorial flags; visual, biblical and playtest sign-off remains pending.

## Third completion pass — 23 December 2026

- Finished Adam's incomplete final chapter as Life East of Eden, preserving its chapter ID and the creation interactions. Added four illustrated pages on Cain, Abel and Seth; added Genesis references to all 51 Adam pages and corrected misleading statements.
- Replaced the template narration in every live chapter of Jacob, Joseph, Joshua, Hannah, Samuel, Elisha, Job, Isaiah, Jeremiah, Esther and Nehemiah: 424 individually composed, referenced reading panels with three SVGs, motion hints, shared sound cues and local read-aloud. Hannah's dedication and annual robe scenes now follow the Biblical order.
- Added route and detail-search mechanics to 35 endings; retained all 26 native game configurations and all 183 shared chapter mappings. Mode totals: 50 picture, 54 sequence, 44 memory, 21 route, 14 search. Further planned mechanics remain backlog.
- Corrected targeted inaccuracies in David, Gideon and Jonah; regenerated QA for all 24 stories. Structural results: 1,078 panels, 771 distinct scene sets, 307 reuse, 576 motion, 600 SFX-linked, 572 local read-aloud, 297 missing page references, zero known template wording flags. These are not an editorial or art sign-off.
- Generated 428 new page compositions and 1,284 new SVG layer files. The art is provisional vector composition, not visually approved. All 1,728 individual layer files across completion passes parsed as XML.
- No commit or deployment performed.

### Verified third pass

- `node tests/completion-art-data.mjs` — passed 572 shared-reader compositions and the four Adam ending pages; 51 cited Adam pages.
- `node tests/chapter-challenge-integration.mjs` — passed mappings and simulated logic in all five modes.
- `node tests/story-completion-audit.mjs`, `node tests/story-consistency.mjs`, `node tests/shared-assets-test.mjs` — passed.
- `git diff --check` — passed.
- `node tests/story-scenes-browser.mjs` — attempted; Chrome exited with SIGABRT and process permissions error (EPERM). Browser verification remains blocked.

## Fourth completion pass — 24 December 2026

- Authored 502 individual page compositions (1,506 SVG files) in David, Noah, Elijah, Gideon, Daniel, Adam, Jonah, Ruth and Deborah. The four previously authored Adam ending pages were retained. All 1,078 live reading panels now resolve distinct three-layer scene sets, with motion hints, SFX references, local read-aloud requests and page-level Bible references. Original chapter art remains in place for fallback.
- Revised 196 narrative panels with original, referenced paraphrases, prioritising David, Noah, Elijah and Gideon. Corrected chronology, counts, attribution, invented detail and meta wording. Updated reflective choices and removed Daniel's alternative historical consequences; native interactions and progression remain. This is not final theological or visual approval.
- The existing six signal/torch specialists were retained; 7 chapter-specific recipe challenges and 5 packing puzzles were added. All 183 shared mappings and 26 native configurations are preserved; remaining original design-plan mechanics are not all implemented.
- Added shared on-device read-aloud bridge for seven legacy players. The other two affected readers use the existing shared reader. Audio-linked and speech-request counts do not prove actual playback availability.
- Refreshed all 24 QA pages and central audit. No deployment initiated in this completion pass.

### Verification

- All 3,234 individual layer SVGs parsed as XML. Tests: completion-art-data, legacy-completion-art, chapter-challenge-integration, specialist-chapter-challenges, craft-and-packing, story-completion-audit, story-consistency, shared-assets-test. Real browser tests story-scenes-browser and shared-player-jonah attempted; Chrome exited with SIGABRT/EPERM. Desktop/mobile visual approval, local speech and true offline device playtests remain required.

## Atmospheric depth pass — 24 December 2026

- Applied selective SVG Gaussian defocus, atmospheric colour and mist, localized flame/sun halos and foreground framing to 1,078 panels (3,234 layer files). The shared authoring pipeline selects one of 23 environment profiles, preserving critical middle-ground action and existing animation. Thirteen star-field panels retain crisp stars and omit sky haze and foreground vignette.
- Added a ten-scene before/after gallery at `__docs/story-qa/depth-preview.html`, linked from the main QA index; all individual QA pages now identify the atmosphere profile. Story and root service-worker cache versions refreshed; root cleanup no longer deletes story-specific caches.
- Verification: `node tests/scene-atmosphere.mjs`, `all-page-layers.mjs`, `story-completion-audit.mjs`, `completion-art-data.mjs`, `legacy-completion-art.mjs`, `shared-assets-test.mjs`, `chapter-challenge-integration.mjs`, `specialist-chapter-challenges.mjs`, `craft-and-packing.mjs`, and `story-consistency.mjs` passed. All 3,234 SVGs parsed as XML, 6,965 atmospheric IDs were unique, and a second migration had zero changes. Browser tests attempted: `story-scenes-browser.mjs` failed to launch Chrome (SIGABRT); `browser-smoke.mjs` could not load Puppeteer. Local preview access was blocked, so no visual/device, audio or true offline sign-off is claimed.

## Cosmic and specialist release review — 24 December 2026

- Illustrated seven selected cosmic panels with local Gaussian glows and original spiral galaxy vectors; pre-star Creation panels retain an abstract dark/light treatment. Added review gallery.
- Replaced 43 generic chapter challenges with stacking (19), crossing (18), and lane-catching (6) puzzles. All 183 shared mappings and 26 native exports remain connected. Cache versions updated to games74.
- Added the seventh-day rest to Adam’s Creation ending (Genesis 2:1–3), and reconciled Babel’s stale chapter count with its five-chapter canon. Added a scope and acceptance review; five planned Daniel chapters and omitted Elijah episodes still need attention.
- Verified layer mappings, cosmic IDs and migration idempotency, 12 shared game modes, asset paths, editorial consistency, simulated local narration and QA generation. Mobile/desktop Chrome startup and native SVG preview are blocked by process restrictions; no visual or actual audio/offline sign-off.
- Offline worker regression check exposed network-only story manifest requests in Deborah and Jonah. Both now fall back to cached manifests; `node tests/offline-workers.mjs` passes 209 chapter files, 24 story entrances, representative artwork and shared game script retrieval under simulated disconnect.

## Character continuity and narration mix — 24 December 2026

- Refined 2,282 original figures across 1,037 panels, including Abraham's pilot compositions. Improved face construction, costume detailing, role-specific headwear and life-stage continuity for Samuel and David; preserved anchor, scale, poses, motion, surrounding art and existing story layer paths. The 41 scenery-only panels were left unchanged. The shared generator now produces these designs automatically.
- Added a 125-design cast gallery and 12 before/after scene comparisons, cast labels in individual QA pages, reading estimates and cue duration display. Added a shared cue timing and audition report: 27 files, 25 measured durations, 2 requiring browser metadata, zero missing files, 218 longer-than-estimate panels.
- Existing local read-aloud now lowers music and sound-effect playback levels during active speech and restores the configured levels afterward. No recordings or music generated; existing audio assets unchanged. Updated identical template/story audio managers, shared narration lifecycle, and cache versions.
- Verification: `character-art`, `narration-mix`, `legacy-narration`, `all-page-layers`, `scene-atmosphere`, `cosmic-scenes`, `story-completion-audit`, `completion-art-data`, `legacy-completion-art`, `shared-assets-test`, `offline-workers`, `chapter-challenge-integration`, `stack-cross-catch`, `story-consistency` passed. All 3,234 SVG files parsed as XML. Browser scene test attempted again: Chrome launch failed with SIGABRT/EPERM. No visual, device or audible playback sign-off. Chapter coverage and full editorial review remain outstanding.

## Daniel chapter coverage — 24 December 2026

- Expanded Daniel from five to ten chapters, adding Daniel 4 and 7–12 in book order: The Proud King, Four Beasts, The Ram and Goat, Seventy Weeks, Final Vision. 34 original paraphrased and referenced pages, 102 new SVGs, existing shared SFX and local speech requests, five chapter-game adaptations, and QA links. Prophetic imagery is symbolic and non-graphic; interpretation is not presented as a settled timeline.
- Preserved existing Daniel native game exports, inserted the new chapter in the manifest and migrated saved ordinal progress/decision logs. Journey map now shows ten chapters. Reopening the expanded story retains earlier wins but does not mark new chapters complete. Existing chapter data and artwork remain in place.
- Updated chapter-game and QA inventories to 214 live chapters, 188 shared mappings, 26 native exports, 1,112 panels / 3,336 layers. Audio QA now lists 28 cues (25 durations measured, 3 browser metadata pending, zero missing, 223 longer-than-estimate panels).
- Verification: `daniel-expansion`, `all-page-layers`, `legacy-completion-art`, `chapter-challenge-integration`, `stack-cross-catch`, `offline-workers`, `scene-atmosphere`, `character-art`, `story-completion-audit`, `shared-assets-test`, `story-consistency`, `legacy-narration`, and `narration-mix` passed. All 3,336 live SVGs parsed as XML. `daniel-expansion-browser` attempted but Chrome startup failed with SIGABRT/EPERM. No real-device, visual or audible playback sign-off. Elijah's two omitted episodes remain the next coverage task.
