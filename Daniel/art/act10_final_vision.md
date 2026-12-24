# Final Vision

**Mood board 10** — Daniel (Daniel 10–12)

| | |
| --- | --- |
| Data file | `../data/act10_final_vision.json` |
| SVG assets | `../assets/svg/act_10_final_vision/` |
| Particle mode | stars |
| Game beat | see `story-canon.json` chapter 10 |

> "By the Tigris at dawn a radiant figure in linen speaks to Daniel alone; the message is sealed, and Daniel is told to go his way till the end and rest."

## Director notes

By the Tigris at dawn a radiant figure in linen speaks to Daniel alone; the message is sealed, and Daniel is told to go his way till the end and rest.

## 2D SVG composition

Three ordered panels in `../assets/svg/act_10_final_vision/`, each with background,
middle-ground and foreground layers linked through `sceneLayers` in
`../data/manifest.json`:

- `a_establish/` — `adam_act10_a_*.svg` / `daniel_act10_a_*.svg`
- `b_core_action/` — `*_b_*.svg`
- `c_resolve/` — `*_c_*.svg`

| Panel | Beat | Content |
| --- | --- | --- |
| `a_establish` | establishing | Wide: the Tigris riverbank, reeds and dawn haze |
| `b_core_action` | core action | Core: the radiant figure above the river, the men fled |
| `c_resolve` | resolution | Resolve: the sealed message glowing above quiet water |

- **Background layer:** sky gradient, distant setting and base ground — the
  location the scene plays in.
- **Middle ground:** the act’s focal setting, props and figure staging.
- **Foreground:** a low framing band with grass and rock accents; the top edge
  stays transparent so the sky reads.

## 3D three.js composition

No dedicated Shot Designer module is wired for this act yet; the SVG layers
carry the scene. If one is added, follow `../art/readme.md` and keep palette,
props and light in agreement with the panels above.
