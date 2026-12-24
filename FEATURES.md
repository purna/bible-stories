# Bible Stories — Feature tracker

| Feature | Status | Notes |
| --- | --- | --- |
| Interactive comic stories (22+) | Implemented | Per-story folders; Adam completed to 9 acts (East of Eden, Cain and Abel, The Field, A New Line) with generated scene SVGs; Daniel completed to 10 canonical acts (The Proud King, Four Beasts, The Ram and the Goat, Seventy Weeks, Final Vision) |
| Chapter games | Connected first pass; playtesting pending | 26 existing native game exports + 188 shared chapter-art adaptations (23 picture, 34 sequence, 33 memory, 22 route, 14 search, 4 signal-pattern, 2 lights, 7 crafting, 5 packing, 19 stacking, 19 crossing, 6 catching); 12 shared modes; remaining literal prototype adaptations and device playtesting are backlog |
| Bonus comics (Abraham Babel) | Implemented | Unlocked after all acts |
| Offline support | Implemented; mock verified | `sw.js`: cached chapter data for all 214 chapters tested in simulated offline workers; physical device test pending |
| Mobile touch controls | Implemented | Controls implemented; current browser test launch blocked |
| Completion pass: per-page SVG, motion, audio, age-appropriate text and chapter games | In progress | 1,112 individually mapped three-layer panels across all 24 stories; 1,112 SVG motion hints; no reused chapter-local layer sets; 1,112 local narration requests, 1,112 SFX-linked panels; playtesting pending |
| Story QA pages | Implemented (structural audit) | 24 stories, 214 chapters, 1,112 reading panels; local review notes and JSON export; no known template phrases flagged; all 1,112 panels have page-level references; editorial/visual approval pending |

Record affected components, acceptance criteria, tests run, and commit SHA for changes.

### Atmospheric scene depth — 24 December 2026

Implemented a selective filter pass on all 1,078 live panels / 3,234 SVG layers (23 environment profiles). Background scenery recedes into mist and soft focus, local flames and sunlight gain gentle halos, and suitable foreground edges gain darker soft-focus framing. Thirteen star scenes deliberately omit sky haze and foreground vignettes. Character designs, original colour palettes and existing interactions remain intact. Structural verification is complete; visual approval for each composition and performance on real desktop/mobile/offline devices remain pending.

### Cosmic artwork and specialist release review — 24 December 2026

Seven selected space panels refined, including four spiral-galaxy compositions. Original authoring is retained in `scripts/completion/cosmic-scene.mjs`; see the cosmic review gallery. Forty-three additional specialist mappings (19 stacking, 18 crossing, 6 catching) passed simulated game logic. All 209 currently live chapters are connected. Full scope remains unconfirmed: Daniel requires five planned chapters, Elijah omits 2 Kings 1 and the calling of Elisha, Adam and Jonah consolidate earlier plans, and Babel has five live/planned chapters. See `__docs/story-qa/release-review.md` for the acceptance checklist and remaining verification.

### Character continuity and narration mix — 24 December 2026

Refined 2,282 figure instances in 1,037 of the 1,078 live panels. The remaining 41 panels contain scenery/props only. The shared cast has 125 character/role designs; David's kingship and Samuel's childhood have explicit visual variants. Existing art, layer URLs, poses, motion and atmosphere are retained. QA includes 12 scene comparisons and the cast review sheet; artwork remains provisional pending visual approval.

Existing speech playback now ducks music and page SFX while the local voice is active and restores their previous configured levels when narration stops. Audited 27 existing shared cue files (25 measured, 2 browser-metadata checks pending, zero missing), identifying 218 panels whose cue exceeds a 130-word/minute reading estimate. Long atmosphere cues may be intentional; actual dialogue clarity and device playback are still pending. All current chapter mappings remain intact.

### Daniel chapter coverage — 24 December 2026

Daniel now has all ten planned live chapters in biblical book order, including the Proud King, Four Beasts, Ram and Goat, Seventy Weeks, and Final Vision (Daniel 4 and 7–12). Added 34 referenced pages, 102 original SVG layers, reused SFX/read-aloud requests and five shared game adaptations. Old native game exports and chapter files remain intact. The versioned save migration renumbers old chapters 4–5 to 5–6 and reopens the expanded story without discarding their wins. All 214 chapter mappings and 1,112 three-layer sets are structurally verified. Actual device playtesting and final editorial/visual approval remain open; Elijah’s two missing episodes are the next coverage task.
