# Bible Stories — Feature tracker

| Feature | Status | Notes |
| --- | --- | --- |
| Interactive comic stories (22+) | Implemented | Per-story folders |
| Chapter games | Connected first pass; playtesting pending | 26 existing native game exports + 183 shared chapter-art adaptations (50 picture, 54 sequence, 44 memory, 21 route, 14 search); specialised planned mechanics remain backlog |
| Bonus comics (Abraham Babel) | Implemented | Unlocked after all acts |
| Offline support | Implemented | `sw.js` |
| Mobile touch controls | Implemented | Tested via `tests/*mobile*.mjs` |
| Completion pass: per-page SVG, motion, audio, age-appropriate text and chapter games | In progress | 576 individually authored panels across 16 stories including the Adam ending; 1,078/1,078 have three layers; 307 panels still reuse earlier sets; 1,078 local narration requests, 1,078 SFX-linked panels; playtesting pending |
| Story QA pages | Implemented (structural audit) | 24 stories, 209 chapters, 1,078 reading panels; local review notes and JSON export; no known template phrases flagged; all 1,078 panels have page-level references; editorial/visual approval pending |

Record affected components, acceptance criteria, tests run, and commit SHA for changes.
