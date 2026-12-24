# Bible Stories — Feature tracker

| Feature | Status | Notes |
| --- | --- | --- |
| Interactive comic stories (22+) | Implemented | Per-story folders |
| Chapter games | Connected first pass; playtesting pending | 26 existing native game exports + 183 shared chapter-art adaptations (42 picture, 50 sequence, 38 memory, 21 route, 14 search, 4 signal-pattern, 2 lights, 7 crafting, 5 packing); specialised planned mechanics remain backlog |
| Bonus comics (Abraham Babel) | Implemented | Unlocked after all acts |
| Offline support | Implemented | `sw.js` |
| Mobile touch controls | Implemented | Tested via `tests/*mobile*.mjs` |
| Completion pass: per-page SVG, motion, audio, age-appropriate text and chapter games | In progress | 1,078 individually mapped three-layer panels across all 24 stories; 1,078 SVG motion hints; no reused chapter-local layer sets; 1,078 local narration requests, 1,078 SFX-linked panels; playtesting pending |
| Story QA pages | Implemented (structural audit) | 24 stories, 209 chapters, 1,078 reading panels; local review notes and JSON export; no known template phrases flagged; all 1,078 panels have page-level references; editorial/visual approval pending |

Record affected components, acceptance criteria, tests run, and commit SHA for changes.

### Atmospheric scene depth — 24 December 2026

Implemented a selective filter pass on all 1,078 live panels / 3,234 SVG layers (23 environment profiles). Background scenery recedes into mist and soft focus, local flames and sunlight gain gentle halos, and suitable foreground edges gain darker soft-focus framing. Thirteen star scenes deliberately omit sky haze and foreground vignettes. Character designs, original colour palettes and existing interactions remain intact. Structural verification is complete; visual approval for each composition and performance on real desktop/mobile/offline devices remain pending.
