# Math Battlegrounds (SomeRPG)

A Pygame RPG where every attack and dodge is a timed math question. 1120x640,
60 FPS, Python 3.12 + pygame-ce 2.5.7. Windows-only setup (PowerShell / Git Bash).

## Run it

- Play: double-click **Math Battlegrounds** (Desktop / Start menu / project folder).
  It runs `rpg_game\Scripts\pythonw.exe main.py`, so there's no console. A crash
  writes `crash.log`.
- With a console: `run.bat`, or `.\rpg_game\Scripts\python main.py`.
- Shortcuts store absolute paths. If the folder moves, rebuild them with
  `powershell -ExecutionPolicy Bypass -File tools\make_shortcut.ps1`.
- To recreate the venv: `py -3.12 -m venv rpg_game` then
  `.\rpg_game\Scripts\pip install -r requirements.txt`. Always use the venv
  Python, because the system Python has no pygame.

## Testing (there is no test suite)

- Run headless with `SDL_VIDEODRIVER=dummy`. You can build `main.Game()` and
  drive scenes yourself: call `ui.begin_frame()`, then for each event
  `ui.feed(e)` and `scene.handle(e)`, then `scene.update(dt)`,
  `ui.update_widgets(dt)` and `scene.draw(g.buf)`. Save `g.buf` as a PNG to look at it.
- **Never let a test write `save.json`.** It's the player's real save.
  Patch `main.Game.save = lambda self: None` before constructing `Game`.
- To check a generator, call `problems.FUNCS[kind](d)` across d = 1..20 with
  fixed seeds. `problems.make()` swallows exceptions and falls back to arithmetic,
  so testing through `make()` hides bugs.

## Layout

| File | Role |
|---|---|
| `main.py` | `Game` loop, `goto()` scene switching, cursor FX, save/load wiring |
| `transitions.py` | Scene transition effects: fade, fade_black, fade_in, slide / slide_back, zoom / zoom_out, battle (shutters + title card) |
| `scenes.py` | Menu, stage select, Shop / Inventory / Craft (`_GridScene`), Battle, Result, Records, Settings, Practice |
| `battle.py` | Battle state machine (`intro → menu → solve → resolve → tele → defend → dmg`), duels, waves, practice flow |
| `problems.py` | 36 question generators (`KINDS`, `FUNCS`), timing, practice helpers |
| `entities.py` | `ENEMY_DATA` (`E(...)`), `ZONES`, `STAGES` (`S(...)`), wave building |
| `items.py`, `materials.py`, `crafting.py`, `shop.py` | Gear, material families and tiers, recipes, economy |
| `player.py`, `records.py` | Stats and equipment, lifetime records, JSON save |
| `ui.py` | Immediate-mode widget kit: Button, MenuList, Tabs, Dropdown, TextInput, ChoiceRow, text fitting |
| `fx.py`, `assets.py`, `settings.py` | Cursor ripple/trail and parallax, asset loading with placeholders, all constants and colours |
| `art_src/` | Sprites drawn in code (pycairo). See `art_src/README.md` |
| `tools/` | `make_icon.py` (app icon from a sprite), `make_shortcut.ps1` |
| `USERGUIDES/` | `Art_manifest.txt` (exact asset sizes and battle geometry), the to-do list |

## Conventions

- Every module starts with a `# ===` header block naming the file and its version
  (`FULL REPLACEMENT (v4.6)`). Bump the header when you change the file
  meaningfully, and `VERSION` in `settings.py` for a release.
- Code does `from settings import *`, and every constant and colour lives there.
  Don't hard-code colours in scenes.
- Some older functions have a blank line between every statement. Leave those
  alone: don't mass-reformat.
- Files are CRLF on disk. Git normalises them (`* text=auto`, `core.autocrlf=true`).
- On-screen text and question prompts are plain ASCII (`x`, `/`, `^`, `sqrt(...)`,
  "f inverse"). The bundled font (`assets/fonts/zh-cn.ttf`) has no guaranteed
  glyphs for math symbols.
- Text must never overflow its box. Use `fit_text`, `wrap_text(max_lines, max_y)`
  or `draw_text(max_w=...)`.

### UI kit rules (`ui.py`)

- Widgets are rebuilt every frame, and their state lives in a module registry
  keyed by a unique name. `_register(name, rect, layer)` makes something
  clickable for that frame.
- Activation is on release: `clicked(name, e)` is true only when the press and
  the release both landed on `name`.
- Hit-testing picks the highest `layer`, then the most recent registration.
  Overlays such as an open `Dropdown` register on layers 1–2, so nothing under
  them can be hovered or clicked.
- Buttons ease toward their pressed or hovered look and never overshoot. Don't
  reintroduce spring or bounce motion; the user asked for it to be removed.
- `Dropdown`: send it every event while `dd.open` is true, which makes it modal.
  Draw the field with `draw()` and call `draw_overlay()` last.

### Scene transitions (`transitions.py`)

- Switch scenes with `g.goto(scene, kind)`. Use `slide` to go deeper,
  `slide_back` for BACK, `zoom` / `zoom_out` for the menu's sub-screens, and
  `battle` for every way into a battle. The battle title card comes from
  `BattleScene.intro_card()`.
- Each kind in `SPEC` sets when input reaches the new scene and when its
  `update()` starts. A battle stays frozen until the shutters open, so no
  clock runs behind the effect.
- Settings has a Transitions option (Smooth / Fast / Off, `g.trans_scale`).
  Durations scale with it, and Off skips transitions entirely.

### Question kinds (`problems.py`)

- Difficulty runs from 1 to `MAXD = 20`. **Stage battles are locked at
  `STAGE_MAXD = 15`** (battle.py clamps to it), and levels 16–20 exist only in
  practice for now. `FRACD = 12` is where non-integer answers can start.
- When you change a generator, keep its output identical at d ≤ 15 for the same
  seed, so stages don't shift. Put growth above 15 behind `_over(d)`.
- **No fixed question banks.** The user explicitly wants every question built
  fresh. Compose expressions from the EXPRESSION TOOLKIT (`P_*` polynomial
  helpers, `_sum` / `P_str` formatting, `_dpiece` for derivative pieces,
  `_ibp_*` for by-parts results, `_triple`, `_claim`, `_rand_pred`, `_card_set`)
  with random parameters, and compute the answer from the expression. Word
  lists (category names, compounds, reactions) are fine as inputs, but never
  store finished questions or answers.
- Printed expressions must be unambiguous: bracket multi-term denominators
  (`_br`, `_grp`). Check new calculus kinds numerically by parsing the
  printed prompt (finite differences, Simpson's rule), not just by trusting
  the construction.
- A generator returns a `Problem` with a numeric `answer`, or a choice question
  built with `TFP(...)` (true/false) or `PICK(...)`. A volley uses `p.parts`, a
  memory question uses `p.flash`, and matrices go in `p.matrices`.
- To add a kind, add it to `KINDS`, `KIND_LABEL`, `KIND_BLURB`, `TIME_PROFILE`,
  `FUNCS` **and** `KIND_GROUPS` (the practice picker). Then give it to enemies
  through their `kinds` weights in `entities.py`, and list it in stage `skills`.
- Practice config is `{"kind", "diff", "count", "tmul"}`, and `practice_cfg()`
  normalises and upgrades older saves. `tmul` multiplies the kind's usual clock,
  and `0` means no limit.

## Assets

- When an asset file is missing, the engine draws a labelled placeholder. Most
  backgrounds, previews, item icons, buttons and FX don't exist yet. Sizes and
  anchors are in `USERGUIDES/Art_manifest.txt`. Ignore its palette and "theme"
  instructions, which were generated; the user decides those.
- Enemy sprites: `assets/entities/<id>_idle.png` is what the game loads.
  `faithful/` holds versions that match the reference sketches, and
  `_backup_v1/` holds older ones. Sources live in `art_src/sprites/<id>.py`.
- Reference sketches are in `ref_images/`.

## Git

- History starts with the old hand-made `version/` snapshots, replayed as
  commits (v1 → v4.4). That folder is now ignored.
- Ignored: `rpg_game/` (venv), `save.json`, `saves/`, `crash.log`, `*.lnk`,
  `__pycache__/`, `Claude outputs/`, `art_src/_review/`.
- No remote. Make one focused commit per task.
