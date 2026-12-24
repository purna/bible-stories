# The Field

**Mood board 8** — Adam (Genesis 4:8–16)

| | |
| --- | --- |
| Data file | `../data/act8_field.json` |
| SVG assets | `../assets/svg/act_08_field/` |
| Particle mode | dusk |
| Game beat | see `story-canon.json` chapter 8 |

> "Consequence in the field: the blood cries from the ground, Cain is marked and sent east; a cairn marks the path of refuge."

## Director notes

Consequence in the field: the blood cries from the ground, Cain is marked and sent east; a cairn marks the path of refuge. Mercy stands beside judgement.

## 2D SVG composition

Three ordered panels in `../assets/svg/act_08_field/`, each with background,
middle-ground and foreground layers linked through `sceneLayers` in
`../data/manifest.json`:

- `a_establish/` — `adam_act8_a_*.svg` / `daniel_act8_a_*.svg`
- `b_core_action/` — `*_b_*.svg`
- `c_resolve/` — `*_c_*.svg`

| Panel | Beat | Content |
| --- | --- | --- |
| `a_establish` | establishing | Wide: a bare stubborn field and a path of stones |
| `b_core_action` | core action | Core: the cairn and the exile walking |
| `c_resolve` | resolution | Resolve: dawn — new green in the furrows, birds on the sky |

- **Background layer:** sky gradient, distant setting and base ground — the
  location the scene plays in.
- **Middle ground:** the act’s focal setting, props and figure staging.
- **Foreground:** a low framing band with grass and rock accents; the top edge
  stays transparent so the sky reads.

## 3D three.js composition

No dedicated Shot Designer module is wired for this act yet; the SVG layers
carry the scene. If one is added, follow `../art/readme.md` and keep palette,
props and light in agreement with the panels above.
