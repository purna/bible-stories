# Seventy Weeks

**Mood board 9** — Daniel (Daniel 9)

| | |
| --- | --- |
| Data file | `../data/act9_seventy_weeks.json` |
| SVG assets | `../assets/svg/act_09_seventy_weeks/` |
| Particle mode | dusk |
| Game beat | see `story-canon.json` chapter 9 |

> "Daniel reads Jeremiah’s seventy years, prays and confesses in the ruins of Jerusalem; Gabriel comes in swift flight at the evening sacrifice with the decree of seventy weeks."

## Director notes

Daniel reads Jeremiah’s seventy years, prays and confesses in the ruins of Jerusalem; Gabriel comes in swift flight at the evening sacrifice with the decree of seventy weeks.

## 2D SVG composition

Three ordered panels in `../assets/svg/act_09_seventy_weeks/`, each with background,
middle-ground and foreground layers linked through `sceneLayers` in
`../data/manifest.json`:

- `a_establish/` — `adam_act9_a_*.svg` / `daniel_act9_a_*.svg`
- `b_core_action/` — `*_b_*.svg`
- `c_resolve/` — `*_c_*.svg`

| Panel | Beat | Content |
| --- | --- | --- |
| `a_establish` | establishing | Wide: the broken walls and gate of Jerusalem at dusk |
| `b_core_action` | core action | Core: Daniel kneeling at a ruined altar, incense rising |
| `c_resolve` | resolution | Resolve: Gabriel radiant at dawn above the ruins |

- **Background layer:** sky gradient, distant setting and base ground — the
  location the scene plays in.
- **Middle ground:** the act’s focal setting, props and figure staging.
- **Foreground:** a low framing band with grass and rock accents; the top edge
  stays transparent so the sky reads.

## 3D three.js composition

No dedicated Shot Designer module is wired for this act yet; the SVG layers
carry the scene. If one is added, follow `../art/readme.md` and keep palette,
props and light in agreement with the panels above.
