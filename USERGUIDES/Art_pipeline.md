# Art pipeline: technical sheet for generated art

Everything here was checked against the code (v4.7) on 2026-10-25. Where
`Art_manifest.txt` disagrees, this sheet wins. The manifest is still the place
for per-asset design briefs; this sheet covers sizes, files and how the
engine treats them. Diagram of the battle screen: `USERGUIDES/battle_layout.png`.

---

## 1. How the engine loads art

| Rule | Detail |
|---|---|
| Format | PNG, RGBA. Backgrounds and previews are opaque; everything else uses transparency. |
| **Scaling** | The engine **stretches** every image to its exact slot size (`smoothscale`, no aspect lock, no trim, no centring). An image with the wrong aspect ratio or empty padding will come out squashed or tiny. |
| Resolution | Any size is fine as long as the **aspect ratio matches the slot**. 2x to 4x the slot size is ideal: the engine downsamples once on load. |
| Animation | `<name>_0.png, <name>_1.png, ...` plays in order and loops. If no `_0` exists, it falls back to `<name>.png` (static). |
| Missing file | A labelled placeholder is drawn. The game runs with zero art. |
| Caching | Images load once per run. Restart the game to see a replaced file. |
| Ground shadows, hurt tint, shake, beams, hit trails, rarity borders, button text | All drawn by the engine. Don't paint them into the art. |

**Only idle animations are wired up.** The manifest's `_attack_N`, `_hurt` and
`_defeat` frames are not loaded anywhere yet, so don't generate them.

---

## 2. Pipeline for one sprite

1. **Generate.** Your tool outputs 864x1536 (9:16). Frame the subject so its
   shape suits the slot's aspect ratio (tables below). Most enemy slots are
   roughly square, so leave room on the sides rather than making it tall and thin.
2. **Remove the background.** You get `*_nobg.png`.
3. **Clean the alpha.** Background removal leaves faint specks: `playerv1_nobg`
   and `playerback_nobg` have alpha 44-58 in the corners, so their bounding box
   is the whole canvas. Zero out anything below about alpha 24 before trimming.
4. **Trim** to the solid bounding box.
5. **Pad to the slot's aspect ratio.** Centre horizontally. For enemies, centre
   vertically too, since the engine centres the image on (x, 190). Add a few %
   margin so glows aren't clipped.
6. **Resize** to 2x the slot size (for example, 340x300 for `slime_pi`) and save.
7. **Name and place it.** See section 4. Remove the work files (`*_nobg.png`,
   `Generated_Image_*`) from `assets/entities/` once you're done. The game
   ignores them, but they clutter the folder.
8. **Check in-game.** Use the fill-it-black silhouette test and look at the
   battle screen. Enemies face **left**, the player faces **away, up-right**,
   key light from the **upper left**.

Steps 3-6 can be a script (`tools/prep_sprite.py <src> <id>`). It doesn't exist yet.

---

## 3. Battle screen geometry (1120x640)

| Element | Where |
|---|---|
| Enemy, solo | Image **centred** on (822, 190) at its slot size |
| Enemy, pair | Centred on (712, 190) and (936, 190), **80%** of slot size |
| Nameplate | 320x58 centred on (enemy_x, 56), i.e. y 27-85. Drawn **over** the sprite's top. |
| Player | Top-left at **(150, 250)**, 170x195 |
| Player beam origin | (252, 330) |
| Question box | (70, 316) 980x214. Always opaque, drawn **over** the player and over the bottom of tall enemies. |
| Answer / action buttons | y 546-616 |
| Hit FX | 220x220, centred on the targeted enemy |

Consequences:
- **Only the top 66 px of the player (y 250-316) are ever visible.** That's
  head and shoulders. A full-body standing figure squeezed into 170x195 will
  show just a narrow head. Either frame the player art as waist-up and
  shoulder-wide, or the player slot needs changing in code.
- A 290-tall enemy spans y 45-335: its top is under the nameplate and its
  bottom touches the question box. Keep faces and the focal point in the
  middle band (y about 90-300).

---

## 4. Every slot, with its exact file name

### Entities: `assets/entities/`

File: `<id>_idle.png` or `<id>_idle_0.png ...` (enemies 6 fps, player 6 fps).
Player: `player_idle.png`, 170x195 (ratio 0.87), back view.

| id | slot | ratio | first stage |
|---|---|---|---|
| slime_pi | 170x150 | 1.13 | grove |
| abacus_bat | 180x150 | 1.20 | belfry |
| calc_slime | 150x140 | 1.07 | warrens |
| glyph_hound | 190x160 | 1.19 | hollow |
| prime_wisp | 150x175 | 0.86 | hollow |
| sum_serpent | 220x160 | 1.38 | spiral |
| sequent | 190x190 | 1.00 | spiral |
| echo_wraith | 170x200 | 0.85 | townmarket |
| mirror_shade | 185x195 | 0.95 | townmarket |
| golem_x | 210x210 | 1.00 | towncenter |
| twin_root | 230x190 | 1.21 | citygate |
| matrix_weaver | 225x215 | 1.05 | vault |
| quartz_sentry | 215x230 | 0.93 | vault |
| sophist | 195x215 | 0.91 | court |
| paradox | 225x225 | 1.00 | court |
| chrono_moth | 210x180 | 1.17 | dunes |
| mirage_fox | 215x180 | 1.19 | dunes |
| equilibrium | 250x250 | 1.00 | void |
| archon **(boss)** | 250x250 | 1.00 | athenaeum |
| null **(boss)** | 270x270 | 1.00 | void |
| illusory_goat | 200x185 | 1.08 | riemann_base |
| complex_bird | 215x180 | 1.19 | riemann_base |
| ice_spirit | 200x225 | 0.89 | riemann_summit |
| circ_slime | 185x165 | 1.12 | ruins_boreal |
| ellip_slime | 200x165 | 1.21 | ruins_temperate |
| para_slime | 195x180 | 1.08 | ruins_jungle |
| hyper_slime | 230x175 | 1.31 | outskirts |
| div_chloro | 205x215 | 0.95 | ruins_jungle |
| synth_gymno | 215x220 | 0.98 | ruins_jungle |
| sand_eagle | 235x195 | 1.21 | ruins_desert |
| sand_worm | 250x190 | 1.32 | ruins_desert |
| boole_pede | 245x180 | 1.36 | outskirts |
| forall | 200x215 | 0.93 | sector37 |
| forsome | 200x215 | 0.93 | sector37 |
| rune_cat | 205x185 | 1.11 | sector42 |
| getter | 205x215 | 0.95 | set_entrance |
| setter | 205x215 | 0.95 | set_entrance |
| set_guard | 235x240 | 0.98 | set_halls |
| set_fury **(boss)** | 285x285 | 1.00 | set_grand |
| ghost_bird | 215x190 | 1.13 | glasswood |
| phantom_human | 210x230 | 0.91 | achroplains |
| achro_human | 215x235 | 0.91 | ruins_temperate |
| void_scallop | 200x185 | 1.08 | soundless |
| void_worm **(boss)** | 290x290 | 1.00 | parthenon |
| light_stinger | 215x185 | 1.16 | distortfield |
| geo_small | 200x200 | 1.00 | distortfield |
| geo_large | 270x270 | 1.00 | constructs |
| cave_dweller | 225x225 | 1.00 | glowcave |
| tyranno | 275x250 | 1.10 | fossiljungle |
| brachio | 290x275 | 1.05 | fossiljungle |
| nautilus | 225x215 | 1.05 | prehistoric |
| coelacanth | 240x200 | 1.20 | prehistoric |
| tribal_person | 205x225 | 0.91 | marchinbar |
| tribal_phil | 210x230 | 0.91 | marchinbar |
| log_gar | 255x190 | 1.34 | calmsea |
| seawise_hunter | 215x230 | 0.93 | calmsea |
| bio_fish | 225x185 | 1.22 | sparkleseaside |
| sailor | 210x235 | 0.89 | sparkleseaside |
| temple_guard | 245x250 | 0.98 | usea_entrance |
| small_levi | 280x245 | 1.14 | usea_waterways |
| abyss_levi **(boss)** | 290x290 | 1.00 | usea_grand |
| transformer | 260x260 | 1.00 | distortsea |
| vector_creature | 265x235 | 1.13 | distortsea |
| beach_jelly | 205x225 | 0.91 | trinity |
| beach_sala | 230x195 | 1.18 | trinityseaside |
| petty_thief | 200x225 | 0.89 | seasidecity |
| troublemaker | 205x230 | 0.89 | seasidecity |
| street_thug | 215x235 | 0.91 | beachmarket |
| street_gangster | 225x245 | 0.92 | beachmarket |
| covert_ops | 215x240 | 0.90 | seasidemall |
| party_tryhard | 210x240 | 0.88 | gamebar |
| blackjack_table | 275x210 | 1.31 | casino |
| casino_cheater **(boss)** | 225x245 | 0.92 | casino |
| game_console | 240x190 | 1.26 | gamebar_night (practice) |

74 enemies + player. Sizes come from `scale` in `entities.py`. If a design
wants a different shape, it's cleaner to change the `scale` than to distort the art.

### Backgrounds `assets/backgrounds/bg_<id>.png` and previews `assets/previews/<id>.png`

- Background: **1120x640** (1.75), opaque. Keep the lower third and the exact
  centre quiet.
- Preview: **544x200** (2.72), opaque, shown on stage select and practice.
  The manifest's 610x214 is out of date. Make it a wide letterbox band.

The 49 stage ids, in game order:

```
gamebar_night  grove  belfry  warrens  hollow  spiral  towncenter  townmarket
citygate  vault  court  dunes  athenaeum  void  riemann_base  riemann_summit
ruins_boreal  ruins_temperate  ruins_jungle  ruins_desert  outskirts  sector37
sector42  set_entrance  set_halls  set_grand  glasswood  soundless  achroplains
parthenon  distortfield  constructs  glowcave  fossiljungle  prehistoric
marchinbar  calmsea  usea_entrance  usea_waterways  usea_grand  distortsea
trinity  sparkleseaside  trinityseaside  beachmarket  seasidecity  seasidemall
gamebar  casino
```

### Menu art and FX

| File | Size | Notes |
|---|---|---|
| `portraits/mascot_idle.png` (or `_0`, `_1` ... at 5 fps) | **572x470** (1.22) | Right half of the main menu. The manifest's 638 is out of date. |
| `specialui/logo.png` | 400x116 | The only asset allowed to contain text |
| `fx/impact_0.png ...` | 220x220 | Plays once at 16 fps, 4-6 frames |
| `icon.png` / `icon.ico` | built | `tools\make_icon.py <id or .png path>` |

### Item and material icons: `assets/items/<id>.png`

- Loaded at **52x52** (1:1), transparent. Also shown enlarged to 84x84 in
  detail panels and shrunk to 30x30 in recipes. The 84 px view is an upscale
  of the 52 px version, so bold shapes matter more than fine detail.
- The engine draws the rarity border. Keep the outer edge clean.
- Ids: 42 weapons, 46 gear, 53 accessories, 13 consumables, 56 tiered
  materials (14 families x `_1.._4`) and 10 specials. These exactly match
  manifest sections 5 and 6 plus auxiliary D.

### Buttons: `assets/buttons/<id>.png` (+ optional `_hover`, `_press`)

| id | size |
|---|---|
| btn_default (fallback for all) | 380x50 |
| btn_row, btn_play, btn_inventory, btn_shop, btn_craft, btn_records, btn_settings, btn_quit | 412x50 |
| btn_tab | 176x44 |
| btn_card | 168x152 |
| btn_action | 280x44 |
| btn_choice | 232x56 |
| btn_back | 150x44 |
| btn_begin | 170x44 |
| btn_stage | 418x60 |
| btn_diff_easy / normal / hard / master | 64x40 |
| btn_attack / items / guard / flee | 218x54 |

The engine draws the label text on top, so leave the middle calm and the outer 3 px clean.

---

## 5. Where the current files stand

| File | Status |
|---|---|
| `entities/pislime_nobg.png` | Good art. Solid area 620x525 (1.18), slot 1.13: close. Needs trim and pad, then save as `slime_pi_idle.png`. Already used for the app icon. |
| `entities/playerv1_nobg.png`, `playerback_nobg.png` | Full-body, solid area about 570x1500 (0.38) against a 0.87 slot that shows only its top third. Needs a reframe (see section 3). Corner specks need cleaning. |
| `entities/Generated_Image_*.png` (2) | Raw green-screen images, not cut out yet |
| `portraits/mascot_idle.png` | 592x437 (1.35) against a 1.22 slot: about 10% horizontal squash |
| `previews/ruins_jungle.png` | 1408x768 (1.83) against a 2.72 slot: will be squashed hard. Crop to a 2.72 band (for example 1408x518). |

## 6. Style rules from the manifest that still apply

- No readable text in any asset except the logo. Single isolated math glyphs are OK.
- No baked ground shadow. Key light from the upper left on entities and icons.
- Enemies face left. Player is seen from behind, turned up and to the right.
- Rarity colours, beams (player cyan `96,236,255`, enemy red `255,72,88`) and
  hit tint are engine-drawn.
- Ignore the manifest's palette and "theme" lines. You decide those.
