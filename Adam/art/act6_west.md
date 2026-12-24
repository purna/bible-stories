# East of Eden

**Mood board 6** — Adam (Genesis 3:22–24)

| | |
| --- | --- |
| Data file | `../data/act6_west.json` |
| SVG assets | `../assets/svg/act_06_west/` |
| Particle mode | dusk |
| Game beat | see `story-canon.json` chapter 6 |

> "The garden gate closes behind Adam and Eve; they build a life east of Eden — seed packed, hard ground broken, the first furrows cut, a camp at dusk."

## Director notes

The garden gate closes behind Adam and Eve; they build a life east of Eden — seed packed, hard ground broken, the first furrows cut, a camp at dusk.

## 2D SVG composition

Three ordered panels in `../assets/svg/act_06_west/`, each with background,
middle-ground and foreground layers linked through `sceneLayers` in
`../data/manifest.json`:

- `a_establish/` — `adam_act6_a_*.svg` / `daniel_act6_a_*.svg`
- `b_core_action/` — `*_b_*.svg`
- `c_resolve/` — `*_c_*.svg`

| Panel | Beat | Content |
| --- | --- | --- |
| `a_establish` | establishing | Wide: the glowing garden gate far to the east of a wild plain |
| `b_core_action` | core action | Core: the first furrows and the first seed |
| `c_resolve` | resolution | Resolve: dusk on the first camp — a tent, a small fire, an evening star |

- **Background layer:** sky gradient, distant setting and base ground — the
  location the scene plays in.
- **Middle ground:** the act’s focal setting, props and figure staging.
- **Foreground:** a low framing band with grass and rock accents; the top edge
  stays transparent so the sky reads.

## 3D three.js composition

No dedicated Shot Designer module is wired for this act yet; the SVG layers
carry the scene. If one is added, follow `../art/readme.md` and keep palette,
props and light in agreement with the panels above.
