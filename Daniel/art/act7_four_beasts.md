# Four Beasts

**Mood board 7** — Daniel (Daniel 7)

| | |
| --- | --- |
| Data file | `../data/act7_four_beasts.json` |
| SVG assets | `../assets/svg/act_07_four_beasts/` |
| Particle mode | dream |
| Game beat | see `story-canon.json` chapter 7 |

> "A night vision: four winds churn a great sea, four kingdoms rise as beasts — lion, bear, leopard, iron — and the Ancient of Days takes a flaming throne; the saints receive the kingdom."

## Director notes

A night vision: four winds churn a great sea, four kingdoms rise as beasts — lion, bear, leopard, iron — and the Ancient of Days takes a flaming throne; the saints receive the kingdom.

## 2D SVG composition

Three ordered panels in `../assets/svg/act_07_four_beasts/`, each with background,
middle-ground and foreground layers linked through `sceneLayers` in
`../data/manifest.json`:

- `a_establish/` — `adam_act7_a_*.svg` / `daniel_act7_a_*.svg`
- `b_core_action/` — `*_b_*.svg`
- `c_resolve/` — `*_c_*.svg`

| Panel | Beat | Content |
| --- | --- | --- |
| `a_establish` | establishing | Wide: the night sea under four winds |
| `b_core_action` | core action | Core: the four beasts rising from the waves |
| `c_resolve` | resolution | Resolve: the throne of fire above the sea and its ten thousand attendants |

- **Background layer:** sky gradient, distant setting and base ground — the
  location the scene plays in.
- **Middle ground:** the act’s focal setting, props and figure staging.
- **Foreground:** a low framing band with grass and rock accents; the top edge
  stays transparent so the sky reads.

## 3D three.js composition

No dedicated Shot Designer module is wired for this act yet; the SVG layers
carry the scene. If one is added, follow `../art/readme.md` and keep palette,
props and light in agreement with the panels above.
