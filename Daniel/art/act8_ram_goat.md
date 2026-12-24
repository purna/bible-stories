# The Ram and the Goat

**Mood board 8** — Daniel (Daniel 8)

| | |
| --- | --- |
| Data file | `../data/act8_ram_goat.json` |
| SVG assets | `../assets/svg/act_08_ram_goat/` |
| Particle mode | dusk |
| Game beat | see `story-canon.json` chapter 8 |

> "At the Ulai canal in Susa: a two-horned ram butts west, north and south; a goat flies from the west, breaks its horns and grows great — every horn meets its breaking."

## Director notes

At the Ulai canal in Susa: a two-horned ram butts west, north and south; a goat flies from the west, breaks its horns and grows great — every horn meets its breaking.

## 2D SVG composition

Three ordered panels in `../assets/svg/act_08_ram_goat/`, each with background,
middle-ground and foreground layers linked through `sceneLayers` in
`../data/manifest.json`:

- `a_establish/` — `adam_act8_a_*.svg` / `daniel_act8_a_*.svg`
- `b_core_action/` — `*_b_*.svg`
- `c_resolve/` — `*_c_*.svg`

| Panel | Beat | Content |
| --- | --- | --- |
| `a_establish` | establishing | Wide: the citadel of Susa above the Ulai canal at evening |
| `b_core_action` | core action | Core: the ram by the water, the goat approaching from the west |
| `c_resolve` | resolution | Resolve: the charge — the ram fallen, the goat grown great |

- **Background layer:** sky gradient, distant setting and base ground — the
  location the scene plays in.
- **Middle ground:** the act’s focal setting, props and figure staging.
- **Foreground:** a low framing band with grass and rock accents; the top edge
  stays transparent so the sky reads.

## 3D three.js composition

No dedicated Shot Designer module is wired for this act yet; the SVG layers
carry the scene. If one is added, follow `../art/readme.md` and keep palette,
props and light in agreement with the panels above.
