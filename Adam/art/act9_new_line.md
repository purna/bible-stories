# A New Line

**Mood board 9** — Adam (Genesis 4:25–5:32)

| | |
| --- | --- |
| Data file | `../data/act9_new_line.json` |
| SVG assets | `../assets/svg/act_09_new_line/` |
| Particle mode | stars |
| Game beat | see `story-canon.json` chapter 9 |

> "Seth is given in the place of Abel; the line of promise continues through Enosh to Noah — tents at a riverside camp, a family under a young tree, a sky of stars."

## Director notes

Seth is given in the place of Abel; the line of promise continues through Enosh to Noah — tents at a riverside camp, a family under a young tree, a sky of stars.

## 2D SVG composition

Three ordered panels in `../assets/svg/act_09_new_line/`, each with background,
middle-ground and foreground layers linked through `sceneLayers` in
`../data/manifest.json`:

- `a_establish/` — `adam_act9_a_*.svg` / `daniel_act9_a_*.svg`
- `b_core_action/` — `*_b_*.svg`
- `c_resolve/` — `*_c_*.svg`

| Panel | Beat | Content |
| --- | --- | --- |
| `a_establish` | establishing | Wide: a green river valley camp at dawn |
| `b_core_action` | core action | Core: the family under the young tree |
| `c_resolve` | resolution | Resolve: night — warm tents under a sky of promised stars |

- **Background layer:** sky gradient, distant setting and base ground — the
  location the scene plays in.
- **Middle ground:** the act’s focal setting, props and figure staging.
- **Foreground:** a low framing band with grass and rock accents; the top edge
  stays transparent so the sky reads.

## 3D three.js composition

No dedicated Shot Designer module is wired for this act yet; the SVG layers
carry the scene. If one is added, follow `../art/readme.md` and keep palette,
props and light in agreement with the panels above.
