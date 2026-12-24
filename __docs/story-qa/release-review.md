# Release acceptance review — 24 December 2026

## Current live scope

24 stories including Babel, 214 chapter endings and 1,112 reading panels. The 1,112 distinct three-layer sets (3,336 SVGs), motion hints, SFX links, read-aloud requests and page references are verified structurally. The QA dashboard has no missing references, missing audio links, flagged template language or panels over its 65-word threshold. These signals do not establish comprehension, biblical accuracy, art quality or playback.

### Chapter coverage versus planned story

| Story | Canon design / live | Coverage and recommendation |
|---|---:|---|
| Adam and Eve | 10 / 6 | Genesis 1–4 and Seth/Enosh at the beginning of 5. The planned boundary, hiding, Cain and Abel, field and new line are represented in consolidated chapters. Added the seventh-day rest to the Creation ending. Enoch and Noah have their own stories; not every genealogy is narrated. Retain six unless ten distinct games are intended. |
| Babel | 5 / 5 | Genesis 11:1–9: settlement and bricks, tower, human ambition, confusion, scattering. Old game plan erroneously listed eight; reconciled to current five-chapter canon. The Summit describes the ongoing building, not a completed tower. No need for invented events. |
| Elijah | 9 / 7 | Drought; widow and restored child; Carmel and rain; flight and rest; quiet voice; Naboth; succession. Combined beats account for the count mismatch, but 1 Kings 19:19–21 (calling Elisha) and 2 Kings 1 (Ahaziah) are not represented in Elijah’s narrative. Recommend adding these if the intended scope is his full ministry. |
| Jonah | 9 / 4 | All four biblical chapters, covering flight, storm, fish/prayer, second call, warning, repentance, plant and God’s final question. Retain four unless each planned beat requires a separate game. |
| Daniel | 10 / 10 | Added The Proud King (4), Four Beasts (7), Ram and Goat (8), Seventy Weeks (9), Final Vision (10–12). All planned reading chapters now present. Visions are symbolic, and competing interpretations of the prophecy are not presented as settled facts. Editorial and device approval remain pending. |

References for this scope comparison: [Genesis 2:1–3](https://www.biblegateway.com/passage/?search=Genesis+2%3A1-3), [Genesis 11:1–9](https://www.biblegateway.com/passage/?search=Genesis+11%3A1-9), [1 Kings 19](https://www.biblegateway.com/passage/?search=1+Kings+19), [2 Kings 1](https://www.biblegateway.com/passage/?search=2+Kings+1), [Jonah 1–4](https://www.biblegateway.com/passage/?search=Jonah+1-4), [Daniel 1–12](https://www.biblegateway.com/passage/?search=Daniel+1-12). Design counts from each story’s local canon.json, live counts and passages from manifests and line citations.

## Artwork & animation

- Seven selected cosmic panels refined; four contain spiral-galaxy compositions. Creation’s pre-star imagery is abstract light and darkness; the galaxy compositions are symbolic rather than scientific chronology. Keep star cores sharp and avoid animating costly filters. 
- Review the [cosmic gallery](cosmic-preview.html), [atmosphere comparison](depth-preview.html) and [per-story QA](index.html). No scene is marked visually approved by this automated pass.
- Check contrast under text, foreground silhouettes, layer alignment, skin tones and character continuity, atmosphere, silhouettes on narrow mobile screens, reduced motion and animation frame pacing.

## Gameplay

- 188 shared mappings and 26 original native games. Twelve shared modes: 19 stack, 19 crossing, 6 catch, 7 craft, 5 packing, 34 sequence, 22 route, 33 memory, 23 picture, 4 signal, 14 search, 2 lights.
- New mechanics pass invalid action, reachable-path, replay, timed skip and persistence checks in simulated DOM. These are themed puzzles, not necessarily a literal simulation of the scripture or the original prototype.
- Verify actual keyboard, touch, replay, skip, win, progress persistence and next chapter on desktop and mobile for every chapter.

## Language and quotations

- Page-level text scan across all live panels: 140 dialogue panels and no double-quotation marks in the main narrative text; these are adapted retellings, not verified verbatim quotations. Speaker and Scripture links require a page-by-page editorial reading, including supplemental choices.
- Prioritize sensitive scenes of violence, death, loss, slavery, judgement and sacrifice; keep non-graphic imagery, clear distinction between a character's wrongdoing and what the story endorses, and simple language suitable for younger readers. Preserve the biblical outcome when offering interactive choices.
- Final biblical, attribution and age review remains open. No translation accuracy sign-off.

## Verification checklist

- [x] 3,336 distinct SVG path/cache references, 1,112 panel mappings and motion hints.
- [x] Seven cosmic treatments, unique filter/gradient IDs, selected star-field sharpness and idempotent migration.
- [x] All 214 chapter game configurations mapped; all twelve shared game modes have simulated logic checks.
- [x] Narration bridge mock: local-only voice, gesture, speaker text, mute, exclusion of SFX, navigation cancel and no-voice fallback.
- [x] Static asset references across 24 packages including Babel.
- [x] Mock service-worker installation and offline retrieval of all 214 chapter JSON files, representative art, 24 story entry points and manifests, shared challenge JS where used, and root cache cleanup. Fixed Deborah and Jonah manifest network-only requests. This is simulated, not browser or device playback.
- [ ] Visual approval and actual desktop/mobile interactions.
- [ ] Every chapter and native game in a running browser.
- [ ] Warm-cache offline reload, game completion, SFX and narration on physical devices.
- [ ] Final editorial and quotation review.

Browser tests `node tests/all-story-mobile.mjs` and `node tests/story-scenes-browser.mjs` attempted, failed to launch Chrome (SIGABRT / EPERM). Native Quick Look SVG preview was also blocked by sandbox initialization. No real-device run, audible narration or completed offline session was observed. No deployment initiated.

## Character and sound follow-up

- [Character continuity gallery](character-preview.html): 2,282 refined figures in 1,037 panels; 125 shared designs and 12 composite comparisons. Remaining 41 panels are scenery/props only. Samuel's child/adult costume continuity and David's king stage are explicit. XML and idempotency tests passed; no visual approval claimed.
- [Sound timing report](audio-timing.html): all 27 referenced cue files exist, 25 durations measured, 2 need browser metadata. 218 panels have a cue longer than the estimated reading duration, an audition priority rather than a failure. The existing narration lifecycle now ducks music/SFX and restores levels on end/error/navigation. Simulated level, fade and narration tests passed; audible confirmation remains pending.
- Real browser scene test again failed during Chrome startup (SIGABRT/EPERM). The chapter coverage, actual device/offline playback, and final editorial review remain open.

## Daniel expansion follow-up

- All ten planned chapters are now live, with 34 newly authored panels. The [Daniel QA page](../../Daniel/__docs/qa.html) includes direct read-and-play links and separate/composite layer previews. The [game test index](../../__games/games/Daniel/index.html) distinguishes the two historical native exports from eight live shared adaptations. The new puzzles use sequence, memory, crossing and route mechanics, rather than pretending to reproduce every planned prototype.
- The book order is intentional: chapters 7–8 identify the earlier timing of Belshazzar’s visions. References checked against [Daniel 4](https://www.biblegateway.com/passage/?search=Daniel+4&version=KJV), [Daniel 7–8](https://www.biblegateway.com/passage/?search=Daniel+7-8&version=KJV), [Daniel 9](https://www.biblegateway.com/passage/?search=Daniel+9&version=KJV), and [Daniel 10–12](https://www.biblegateway.com/passage/?search=Daniel+10-12&version=KJV). Original paraphrases are not verbatim quotations; editorial sign-off remains open.
- Versioned save migration passed simulated storage tests, including repeat invocation and original native export retention. All 3,336 SVGs parsed as XML; all 214 chapters passed simulated offline worker checks. The new desktop/mobile browser test was blocked at Chrome startup (SIGABRT/EPERM). No device or visual sign-off.
