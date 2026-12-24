# Cain and Abel

**Mood board 7** — Adam (Genesis 4:3–7)

| | |
| --- | --- |
| Data file | `../data/act7_cain_abel.json` |
| SVG assets | `../assets/svg/act_07_cain_abel/` |
| Particle mode | dusk |
| Game beat | see `story-canon.json` chapter 7 |

> "Two altars on the high ridge; smoke rises from Abel’s offering while Cain’s lies cold."

## Director notes

Two altars on the high ridge; smoke rises from Abel’s offering while Cain’s lies cold. God warns Cain to master the sin that waits at his door.

## 2D SVG composition

Three ordered panels in `../assets/svg/act_07_cain_abel/`, each with background,
middle-ground and foreground layers linked through `sceneLayers` in
`../data/manifest.json`:

- `a_establish/` — `adam_act7_a_*.svg` / `daniel_act7_a_*.svg`
- `b_core_action/` — `*_b_*.svg`
- `c_resolve/` — `*_c_*.svg`

| Panel | Beat | Content |
| --- | --- | --- |
| `a_establish` | establishing | Wide: the ridge above fields and sheep runs |
| `b_core_action` | core action | Core: two altars — one burning, one flat |
| `c_resolve` | resolution | Resolve: storm light reddens the sky over the lone figure |

- **Background layer:** sky gradient, distant setting and base ground — the
  location the scene plays in.
- **Middle ground:** the act’s focal setting, props and figure staging.
- **Foreground:** a low framing band with grass and rock accents; the top edge
  stays transparent so the sky reads.

## 3D three.js composition

No dedicated Shot Designer module is wired for this act yet; the SVG layers
carry the scene. If one is added, follow `../art/readme.md` and keep palette,
props and light in agreement with the panels above.
