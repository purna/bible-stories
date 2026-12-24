# The Proud King

**Mood board 6** — Daniel (Daniel 4)

| | |
| --- | --- |
| Data file | `../data/act6_pride.json` |
| SVG assets | `../assets/svg/act_06_pride/` |
| Particle mode | dusk |
| Game beat | see `story-canon.json` chapter 6 |

> "Nebuchadnezzar dreams of a tree cut down, boasts on the palace roof over the Babylon he built, is humbled to eat grass like an ox, then lifts his eyes to heaven and his reason returns."

## Director notes

Nebuchadnezzar dreams of a tree cut down, boasts on the palace roof over the Babylon he built, is humbled to eat grass like an ox, then lifts his eyes to heaven and his reason returns.

## 2D SVG composition

Three ordered panels in `../assets/svg/act_06_pride/`, each with background,
middle-ground and foreground layers linked through `sceneLayers` in
`../data/manifest.json`:

- `a_establish/` — `adam_act6_a_*.svg` / `daniel_act6_a_*.svg`
- `b_core_action/` — `*_b_*.svg`
- `c_resolve/` — `*_c_*.svg`

| Panel | Beat | Content |
| --- | --- | --- |
| `a_establish` | establishing | Wide: Babylon at midday — towers and ziggurat |
| `b_core_action` | core action | Core: the king on the rooftop garden above the city |
| `c_resolve` | resolution | Resolve: dawn after the humbling — the king restored, small again |

- **Background layer:** sky gradient, distant setting and base ground — the
  location the scene plays in.
- **Middle ground:** the act’s focal setting, props and figure staging.
- **Foreground:** a low framing band with grass and rock accents; the top edge
  stays transparent so the sky reads.

## 3D three.js composition

No dedicated Shot Designer module is wired for this act yet; the SVG layers
carry the scene. If one is added, follow `../art/readme.md` and keep palette,
props and light in agreement with the panels above.
