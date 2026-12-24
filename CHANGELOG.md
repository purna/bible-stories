# Bible Stories — Changelog

## Unreleased
- Six chapter endings now use specialised visual pattern or torch-light puzzles adapted from local game prototypes: David’s court, Noah’s ark checks, Mount Carmel, Gideon’s sign and battle, and Mount Nebo. Includes hints, replay, reset and existing skip/completion handling.
- Every beat of all 23 stories is now in the shared per-beat format: each beat carries its scripture reference, is read aloud (text-to-speech) in the shared player, plays a fitting sound effect from the shared audio catalog (each story's own collection plus cross-story pool), and references its three scene layers. Newly converted: Adam, Daniel, David, Elijah, Gideon, Jonah, Noah, Ruth (Deborah was completed earlier in this pass).
- Every story's Texture Forge gained three new seamless materials — Night Sky, Olive Branch and Clay Pottery — and each story's material list now includes them plus story-fitting extras, selectable per act for the panels.
- "Time of day" in every story's Scene Designer now takes effect: dawn/day/sunset/night tint the background and add the sun, moon or stars on top of each story's art direction.
- New per-story tool `tools/asset-checker.html` (link "Create story assets" in every story's tools footer / credits panel): checks every beat's text — captions, SFX, choices, shared positions — and previews each act's scene graphics and materials. Rebuild with `node shared-tools/build-asset-checkers.mjs`.
- The chapter-game panel now uses the full comic frame on desktop so the "Well done!" celebration fits without scrolling; on small screens the celebration is compact and the panel scrolls vertically.
- Choice buttons now appear inside the comic scene panel, docked to the bottom of the artwork, instead of floating on the page background below it (all stories, desktop and mobile).
- Sound-effect lettering no longer overlaps the story caption when a beat pairs both: the shared text renderer stacks the caption below the SFX and shrinks it to fit (e.g. Enoch Ch.1 "THE WORD STANDS").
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
