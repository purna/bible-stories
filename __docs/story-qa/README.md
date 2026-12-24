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

## Second completion pass — 23 December 2026

### Authoring and integration

- All 10 Abraham chapters (40 panels), 5 Babel chapters (20 panels), 7 Enoch chapters (28 panels), and 15 Moses chapters (60 panels) now have unique per-page background, middle-ground and foreground SVG paths. This pass created 144 new page compositions, 432 SVG files; 148 pages/444 layers including the original pilot.
- All 1,075 current panels now have three resolved layer files. Distinct chapter-local layer sets: 662; 413 further panels still reuse a preceding set. Individual authored scenes are provisional vector artwork, not approved final visuals.
- 148 pages have explicit local read-aloud and SVG motion hints; 172 panels have at least one resolved sound-effect reference. Browser voice is not recorded narration.
- All 183 previously unconnected live chapter endings are mapped to a native offline-capable shared adaptation: 50 picture swaps, 75 story sequences, 58 memory games. Their art and labels use the actual chapters; the 26 original native exports are undisturbed. The planned specialised mechanics (crafting, route, etc.) are retained in the data as a future design backlog. Historical not-connected export status concerns the standalone game-copy inventory; the runtimeStatus fields reflect the new runtime wiring.
- Scripture-based original paraphrases were authored for Abraham (Genesis 12–22), Babel (Genesis 11:1–9), Enoch (Genesis 5:18–24, Hebrews 11:5–6, Jude 14–15), and Moses (Exodus, Numbers, Deuteronomy). Enoch's sparse scriptural record is not expanded with invented historical claims. The new dialogue is a paraphrase, not a verbatim published Bible translation. Page references link to the Bible passage on QA pages.
- Source checks: [Genesis 11–22](https://www.biblegateway.com/passage/?search=Genesis%2011-22), [Enoch's passages](https://www.biblegateway.com/passage/?search=Genesis%205%3A18-24%2CHebrews%2011%3A5-6%2CJude%2014-15), [Exodus 12 and 14–15](https://www.biblegateway.com/passage/?search=Exodus%2012%2C14-15), [Exodus 16–17, 19–20, 24, 32–34](https://www.biblegateway.com/passage/?search=Exodus%2016-17%2C19-20%2C24%2C32-34), [Numbers 13–14](https://www.biblegateway.com/passage/?search=Numbers%2013-14).

### Editorial backlog

The scan covers all 24 stories and 1,075 panels. **108 chapters / 426 panels** are flagged for template wording, including the opening instruction on four-page template chapters; 679 panels lack a page-level Scripture reference. These are prompts for human review, not evidence that unflagged content is accurate. Prioritise the incomplete narrative chapters in Jacob, Joseph, Joshua, Hannah, Samuel, Elisha, Job, Isaiah, Jeremiah, Esther and Nehemiah, then individual repeated-panel artwork across remaining stories. Also address Adam's incomplete final chapter, planned-vs-live chapter gaps, developmental suitability, biblical nuance, and any inaccurate quotation attributions. Continue using the QA notes and explicit approval statuses rather than declaring production readiness on structural counts alone.

### Verified this pass

- node tests/completion-art-data.mjs — passed 148 authored pages, 444 layer paths and shared sound/cache references.
- XML parsing — all 444 layer SVGs parsed.
- node tests/chapter-challenge-integration.mjs — passed 183 mappings, 26 untouched native configurations, cached artwork and launcher references; sequence, memory, picture swap and skip logic exercised with a simulated DOM. This is not a browser playtest.
- node tests/story-completion-audit.mjs, node tests/story-consistency.mjs, node tests/shared-assets-test.mjs — passed.
- node tests/story-scenes-browser.mjs — attempted; Chrome startup blocked (SIGABRT / EPERM). Desktop, mobile, offline, audio playback and visual approval must still be performed in a working browser. Updated journey and ending tests have not been run in the browser.
- No commit or deployment performed.

## Third completion pass — 23 December 2026

Adam's incomplete ending and the 106 template chapters in Jacob, Joseph, Joshua, Hannah, Samuel, Elisha, Job, Isaiah, Jeremiah, Esther and Nehemiah have been authored. There are four new Adam ending panels and 424 other scene compositions; art, text, Bible references, audio cues and motion are linked in the live data. The automated scan finds no remaining known template wording. The new illustrations are provisional and need visual review. Local browser speech is not recorded narration. Adam's last chapter does not yet have local speech.

All 209 live chapter endings have native or shared game mappings (26 native and 183 shared). Shared adaptations now include 21 routes and 14 detail searches in addition to 50 picture swaps, 54 sequences and 44 memory games. Mappings and simulated game logic are checked; real browser playtesting remains required.

Remaining priorities:
- Replace the 307 reused scene sets: David 72, Noah 38, Elijah 37, Gideon 37, Daniel 35, Adam 32, Jonah 27, Ruth 22, Deborah 7.
- Add 297 missing Scripture references and review all 1,078 panels for accuracy, attribution, age suitability and narrative cohesion. Automated flags are not a theological review. Check intended canon scope against the live chapter count.
- Add actual recorded narration where desired, refine dialogue and contextual audio, and approve each foreground/middle/background composite visually.
- Expand remaining specialised planned games, especially crafting, packing, stacking, crossing and catching. Verify desktop, mobile, touch controls, audio, offline and save/skip behaviour in a real browser.

## Live audit refresh — 24 December 2026

The imported `qa/index.html` now links to the canonical live audit. Run `node scripts/story-qa.mjs .` (compatibility entry point) or `node scripts/story-completion-audit.mjs` to refresh. The original imported dashboard is retained at `qa/baseline.html` with the original story pages so existing browser review notes can still be exported.

The refreshed data contains 24 stories, 209 chapters and 1,078 panels: all have three resolved SVG paths, an existing SFX reference, a read-aloud request, text effects and a page-level Bible reference. 771 distinct chapter-local layer sets remain (307 reused); 576 panels have detected SVG motion hints. Game mappings remain 26 native exports plus 183 shared adaptations. These are structural checks, not proof of biblical accuracy, audio quality, speech availability, art quality or gameplay.

Verification: `node tests/story-completion-audit.mjs`, `node tests/story-consistency.mjs`, `node tests/shared-assets-test.mjs` and `node tests/completion-art-data.mjs` passed. Missing cross-story shared audio references in seven precache manifests were repaired. Browser/device tests and package rebuilds were not performed in this pass.

## Fourth completion pass — 24 December 2026

The remaining reused scene paths have been replaced, with 502 page compositions across the nine legacy stories. All 1,078 panels now have distinct sets of three existing layer paths, a motion hint, a valid SFX asset reference, a local speech request and a Bible reference. These are structural measures. Art is provisional original vector staging; visual approval and browser tests remain outstanding.

196 narrative corrections and additional choice-feedback corrections are captured in scripts/completion/legacy-editorial.mjs. Biblical source checks include [1 Samuel 17–24](https://www.biblegateway.com/passage/?search=1+Samuel+17-24), [2 Samuel 24](https://www.biblegateway.com/passage/?search=2+Samuel+24), [Genesis 6–9](https://www.biblegateway.com/passage/?search=Genesis+6-9), [1 Kings 18–19](https://www.biblegateway.com/passage/?search=1+Kings+18-19), [2 Kings 2](https://www.biblegateway.com/passage/?search=2+Kings+2), and [Judges 6–8](https://www.biblegateway.com/passage/?search=Judges+6-8). The narrative uses paraphrase rather than a licensed translation. Final editorial approval requires a verse-by-verse review of all live panels and their choices, not just the corrected examples.

The design plan still lists intended-versus-live chapter-count gaps: Adam 10 vs 6, Babel 8 vs 5, Elijah 9 vs 7, Jonah 9 vs 4, Daniel 10 vs 5. Confirm whether the consolidated chapters cover the intended narrative or whether additional chapters are desired. Gideon's canonical count is unspecified. The current structural ledger covers live chapters only.

Remaining: real browser desktop/mobile and offline tests, visual approval scene-by-scene, actual voice playback (or recorded narration if wanted), full editorial review, and remaining specialised mechanics (e.g. stacking, crossing, catching). All nine shared game modes are covered by logic tests; initial six specialist mappings plus seven recipe and five packing chapters are integrated.

## Atmospheric depth review

Open [depth-preview.html](depth-preview.html) for ten representative before/after composites (city, storm, night, flame, stars, garden, interior, dawn, dusk and sea). Each individual story QA page now shows the environment profile with its separate and overlaid SVGs. Review focal clarity, the halo scale, edge framing, haze depth, character consistency and caption contrast. The filter pass is applied to every live panel, not just the samples. Test actual animation, audio, frame rate and offline loading on a device; SVG/XML and precache checks are not visual or performance approval.

## Cosmic artwork and release review — 24 December 2026

See [release-review.md](release-review.md) for the coverage decisions and sign-off checklist, and [cosmic-preview.html](cosmic-preview.html) for the seven refined cosmic scenes. The shared engine now offers 12 modes; 43 additional specialist mappings replace generic games. All 1,078 live panels and 209 chapter endings are structurally connected, not visually or editorially approved.

## Character and sound review

- [Character continuity](character-preview.html): before/after composites for 12 selected scenes and 125 shared cast designs. Review readability at phone size, face/role continuity across chapters, costume silhouettes and contrast. There are 2,282 refined figure instances across 1,037 reading panels.
- [Shared sound cue timing](audio-timing.html): 27 existing cue files, reuse counts, metadata durations where available, playback controls and 218 panels with cues longer than the estimated reading duration. Reading estimates assume 130 wpm and are not measured speech. The generated story QA pages now display the estimate and show browser audio duration when a cue is opened. Verify actual voice availability and intelligibility; the existing voice lifecycle now ducks other audio during speech.

## Daniel expansion

Daniel now has ten reading chapters. The five added chapters contain 34 individually staged panels with source references, local narration and existing SFX. [Daniel QA](../../Daniel/__docs/qa.html) includes read-and-play links; [game tests](../../__games/games/Daniel/index.html) lists the two historical native exports and eight shared chapter games. These are structurally connected, not browser-approved. The updated overall totals are 214 chapter endings, 1,112 panels and 3,336 individual SVG layer files.
