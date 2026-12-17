# Math Battlegrounds (SomeRPG) — browser version

A math RPG where every attack and dodge is a timed math question. 1120x640,
60 FPS, plain JavaScript on an HTML canvas. It runs in any modern browser and is
hosted on GitHub Pages (phones included). There's no build step and no npm.

This JS version is the **main code**. It was ported from the Python/pygame game
(v4.7), which is no longer updated. The JS keeps the same modules, names and
structure, so `scenes.js` reads like `scenes.py` did.

## Run it

- Online: the GitHub Pages URL for the repo.
- Locally: serve the folder, e.g. `python -m http.server 8000`, then open
  `http://localhost:8000`. Opening `index.html` straight from disk mostly works,
  but the fonts and service worker need a server.
- Saves live in the browser's localStorage under `mathgame:save.json`. They are
  per browser and per site, so clearing site data wipes them.

## Layout

| Path | Role |
|---|---|
| `index.html` | Page, styles, script list (order matters only for `py.js` / `pg.js` first) |
| `js/py.js` | Python semantics the game relies on (see below) |
| `js/pg.js` | The slice of pygame the game uses, on canvas: Surface, Rect, draw, font, events |
| `js/boot.js` | Render scale, canvas fit, mouse/touch/keyboard → pygame events, asset preload, start |
| `js/asset_list.js` | Every image under `assets/` the game may load (browsers can't list folders) |
| `js/game/*.js` | The game, one file per old Python module (same names, same contents) |
| `js/game/keypad.js` | On-screen number pad for touch screens (JS-only addition) |
| `sw.js`, `manifest.webmanifest`, `icon-*.png` | Offline cache and "Add to Home Screen" (fullscreen, landscape) |
| `fonts/` | DejaVu Sans Mono subset (the game font). License in `fonts/LICENSE.txt` |

Module roles are unchanged from the Python version:

| File | Role |
|---|---|
| `main.js` | `Game`, `goto()` scene switching, cursor FX, save/load wiring, frame loop (`step()`) |
| `transitions.js` | Scene transition effects: fade, fade_black, fade_in, slide / slide_back, zoom / zoom_out, battle |
| `scenes.js` | Menu, stage select, Shop / Inventory / Craft (`_GridScene`), Battle, Result, Records, Settings, Practice |
| `battle.js` | Battle state machine (`intro → menu → solve → resolve → tele → defend → dmg`), duels, waves, practice |
| `problems.js` | 36 question generators (`KINDS`, `FUNCS`), timing, practice helpers |
| `entities.js` | `ENEMY_DATA`, `ZONES`, `STAGES`, wave building |
| `items.js`, `materials.js`, `crafting.js`, `shop.js` | Gear, materials, recipes, economy |
| `player.js`, `records.js` | Stats and equipment, lifetime records, JSON save |
| `ui.js` | Immediate-mode widget kit: Button, MenuList, Tabs, Dropdown, TextInput, ChoiceRow, text fitting |
| `fx.js`, `assets.js`, `settings.js` | Cursor FX and parallax, asset loading with placeholders, all constants and colours |

## How the JS is written (important)

The code keeps Python's behaviour through two small runtimes. Follow the same
patterns when editing:

- **Modules**: each file is `defineModule("name", function (__M) { ... })`. Imports are
  `x = requireModule("x")` or `({ a, b } = requireModule("x"))`. Module-level names
  are exported with `py.exports(__M, {...})` at the top of the file. Add a new name
  there if another module needs it. A new file needs a `<script>` tag in `index.html`.
- **Classes** extend `PyObject`. The constructor is `__init__(...)` (not
  `constructor`), methods start with `const self = this;`, and a parent init is
  `super.__init__(...)` or `Base.prototype.__init__.call(self, ...)`.
- **Dicts are `PyDict`**, not plain objects. Write `py.dict({a: 1})`, read with
  `d.get(k, dflt)` or `py.get(d, k)` (throws if missing), write with
  `py.setitem(d, k, v)`, iterate with `d.items()` / `d.keys()`. Tuple and int keys
  work. Sets are `PySet` (`py.set([...])`). Tuples and lists are arrays.
- **Indexing and slicing**: `py.get(x, -1)`, `py.slice(x, a, b)`. Lists have the
  Python methods `append`, `extend`, `insert`, `remove`, `index`, `count` and
  `pop(i)`. Strings have `startswith`, `strip`, `join`, `upper`, `format` and so on.
  For splitting, use `py.split(s, sep)`.
- **When types are unclear**, use `py.add`, `py.mul`, `py.eq`, `py.lt`, `py.bool`
  (Python truthiness: `[]` and empty dicts are false), and `py.or(a, () => b)` for
  `a or b`. Plain `+`, `<` and `===` are fine for numbers and strings.
- **`problems.js` does all its maths through `py.add` / `py.sub` / `py.mul` /
  `py.div` / `py.pow` / `py.eq` / `py.lt`**, because answers can be `Fraction`s (exact
  rationals). Integers larger than 2^53 become BigInt automatically and come back
  as numbers when they fit. Keep using these helpers there.
- **Formatting**: `py.fmt("%d / %s / %.2f", [a, b, c], true)` (the `true` means the
  list is the argument tuple), `"{:,}".format(n)`, `py.str(x)` (gives `True` /
  `None` / Fraction text like Python).
- **Random**: `py.random.randint / choice / sample / shuffle / random / uniform`.
  These are CPython's Mersenne Twister, bit for bit: `py.random.seed(n)` gives the
  same numbers Python gave. Keep using it, not `Math.random()`.
- **Drawing** uses the pygame API from `pg.js`: `pygame.draw.rect(s, col, rect,
  width, radius)`, `s.blit(img, pos)`, `font(size).render(...)`, `pygame.Rect`
  (integer rules match pygame). Colours are `[r, g, b]` or `[r, g, b, a]` arrays.

## Testing (there is no test suite)

- Open the browser console: `window.__game` is the running Game. Set
  `window.__TEST__ = true` before load to stop the frame loop and call
  `__game.step()` yourself.
- **Never let a test overwrite the player's real save.** Set `__game.save = () => null`
  first, or test in a private window.
- To check a generator, call `py.get(requireModule("problems").FUNCS, kind)(d)`
  across d = 1..20 with `py.random.seed(...)`. `problems.make()` swallows
  exceptions and falls back to arithmetic, so testing through `make()` hides bugs.

## Conventions (unchanged from the Python version)

- Every module starts with a `// ===` header block naming the file.
- Every constant and colour lives in `settings.js`. Don't hard-code colours in scenes.
- On-screen text and question prompts are plain ASCII (`x`, `/`, `^`, `sqrt(...)`,
  "f inverse").
- Text must never overflow its box. Use `fit_text`, `wrap_text(max_lines, max_y)`
  or `draw_text(max_w=...)`.

### UI kit rules (`ui.js`)

- Widgets are rebuilt every frame. Their state lives in a module registry keyed by
  a unique name, and `_register(name, rect, layer)` makes something clickable for
  that frame.
- Activation is on release: `clicked(name, e)` is true only when the press and the
  release both landed on `name`.
- Hit-testing picks the highest `layer`, then the most recent registration.
  Overlays such as an open `Dropdown` register on layers 1–2.
- Buttons ease toward their pressed or hovered look and never overshoot. Don't
  reintroduce spring or bounce motion; the user asked for it to be removed.
- `Dropdown`: send it every event while `dd.open` is true. Draw the field with
  `draw()` and call `draw_overlay()` last.

### Touch (`boot.js`, `keypad.js`)

- Taps become MOUSEBUTTONDOWN/UP with button 1. A vertical drag becomes
  MOUSEWHEEL, one notch per 56 game px, and cancels the press. After a tap the
  pointer moves off-screen, so nothing stays hovered.
- `pygame.touchMode` is true while a finger is in use. The keypad shows in battle
  only then, and only for typed answers. Its keys post normal KEYDOWN events.
- With a touch screen, Settings → Player name uses the browser's own text prompt.

### Scene transitions (`transitions.js`)

- Switch scenes with `g.goto(scene, kind)`. Use `slide` to go deeper, `slide_back`
  for BACK, `zoom` / `zoom_out` for the menu's sub-screens, and `battle` for every
  way into a battle (the title card comes from `BattleScene.intro_card()`).
- Each kind in `SPEC` sets when input reaches the new scene and when its
  `update()` starts.
- Settings has a Transitions option (Smooth / Fast / Off, `g.trans_scale`).

### Question kinds (`problems.js`)

- Difficulty runs from 1 to `MAXD = 20`. **Stage battles are locked at
  `STAGE_MAXD = 15`**, and levels 16–20 exist only in practice for now.
  `FRACD = 12` is where non-integer answers can start.
- When you change a generator, keep its output identical at d ≤ 15 for the same
  seed, so stages don't shift. Put growth above 15 behind `_over(d)`.
- **No fixed question banks.** The user explicitly wants every question built
  fresh. Compose expressions from the EXPRESSION TOOLKIT (`P_*` polynomial
  helpers, `_sum` / `P_str`, `_dpiece`, `_ibp_*`, `_triple`, `_claim`, `_rand_pred`,
  `_card_set`) with random parameters, and compute the answer from the expression.
  Word lists are fine as inputs, but never store finished questions or answers.
- Printed expressions must be unambiguous: bracket multi-term denominators
  (`_br`, `_grp`). Check new calculus kinds numerically by parsing the printed
  prompt, not just by trusting the construction.
- A generator returns a `Problem` with a numeric `answer`, or a choice question
  built with `TFP(...)` or `PICK(...)`. A volley uses `p.parts`, a memory question
  uses `p.flash`, and matrices go in `p.matrices`.
- To add a kind, add it to `KINDS`, `KIND_LABEL`, `KIND_BLURB`, `TIME_PROFILE`,
  `FUNCS` **and** `KIND_GROUPS`. Then give it to enemies through their `kinds`
  weights in `entities.js`, and list it in stage `skills`.
- Practice config is `{"kind", "diff", "count", "tmul"}`, and `practice_cfg()`
  normalises older saves.

## Assets

- When an image is missing, the engine draws a labelled placeholder. Sizes and
  anchors are in `USERGUIDES/Art_manifest.txt`. Ignore its palette and "theme"
  instructions, which were generated; the user decides those.
- To add art, put the PNG under `assets/` (for example
  `assets/entities/<id>_idle.png`) **and add its path to `js/asset_list.js`**.
  Otherwise the browser never loads it.
