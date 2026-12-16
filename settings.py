# ============================================================
# settings.py
# ============================================================
import os
SCREEN_W, SCREEN_H = 1120, 640
FPS = 60
TITLE = "Math Battlegrounds"
VERSION = "v4.7"

ASSET_DIR    = "./assets"
SPECUI_DIR   = ASSET_DIR + "/specialui"
ITEM_DIR     = ASSET_DIR + "/items"
ENTITY_DIR   = ASSET_DIR + "/entities"
BG_DIR       = ASSET_DIR + "/backgrounds"
FX_DIR       = ASSET_DIR + "/fx"
PORTRAIT_DIR = ASSET_DIR + "/portraits"
PREVIEW_DIR  = ASSET_DIR + "/previews"
SAVE_FILE    = "./save.json"
ICON_FILE    = ASSET_DIR + "/icon.png"

# layout
PAD      = 34
LEFT_W   = 452                      # left nav column
RIGHT_X  = PAD + LEFT_W + 28        # right art panel starts here
RIGHT_W  = SCREEN_W - RIGHT_X - PAD

BLACK    = (0, 0, 0)
WHITE    = (238, 240, 248)
GREY     = (104, 110, 130)
DIM      = (72, 78, 96)
DARK     = (14, 15, 23)
DARK2    = (20, 22, 33)
PANEL    = (30, 33, 48)
PANEL_HI = (52, 58, 84)
LINE     = (46, 51, 72)
ACCENT   = (255, 201, 71)
ACCENT2  = (96, 200, 255)
GOOD     = (96, 224, 146)
BAD      = (244, 92, 112)
WARN     = (255, 162, 62)
HP_FG    = (232, 72, 96)
EN_HP_FG = (196, 120, 255)
XP_FG    = (120, 178, 255)
GOLD_COL = (255, 214, 102)
PLACEHOLDER_COL = (56, 50, 90)

RARITY = {}
FONT_DIR  = os.path.join(ASSET_DIR, "fonts")
FONT_NAME = os.path.join(FONT_DIR, "zh-cn.ttf")

STAR_COL = {1: (150, 158, 178), 2: (110, 200, 255), 3: (168, 140, 255),

            4: (255, 176, 84), 5: (255, 110, 140)}

STAR_NAME = {1: "1 STAR", 2: "2 STAR", 3: "3 STAR", 4: "4 STAR",

             5: "SPECIAL"}

# ---- stage difficulty tiers ---------------------------------
# doff  = added to every question's difficulty (1-20 scale; stages cap at 15)
# time  = multiplier on every clock
# hp/atk= enemy stat multipliers
# gold/xp/drop = reward multipliers
DIFFS = [
    dict(key="easy",   name="EASY",   doff=-2, time=1.25, hp=0.80, atk=0.85,
         gold=0.70, xp=0.70, drop=0.60, col=GOOD,
         blurb="Gentler numbers, a longer clock. Good for learning a stage."),
    dict(key="normal", name="NORMAL", doff=0,  time=1.00, hp=1.00, atk=1.00,
         gold=1.00, xp=1.00, drop=1.00, col=ACCENT2,
         blurb="The intended experience. Balanced clock and rewards."),
    dict(key="hard",   name="HARD",   doff=2,  time=0.85, hp=1.30, atk=1.20,
         gold=1.50, xp=1.50, drop=1.60, col=WARN,
         blurb="Bigger numbers, less time, tougher foes. Better materials."),
    dict(key="master", name="MASTER", doff=4,  time=0.70, hp=1.70, atk=1.45,
         gold=2.20, xp=2.20, drop=2.60, col=BAD,
         blurb="Punishing. The only reliable source of 4-star materials."),
]

# practice question counts; the types, levels and clock choices live in
# problems.py (DRILLS, KIND_GROUPS, MAXD, PRACTICE_TMULS)
PRACTICE_COUNTS = [5, 10, 20, 30, 50, 100]

BUTTON_DIR = ASSET_DIR + "/buttons"

# ---- cursor FX palette (cyan) ----
FX_CORE  = (150, 245, 255)
FX_MID   = (72, 196, 240)
FX_DEEP  = (26, 120, 190)
FX_EDGE  = (205, 252, 255)
FX_CREST    = (62, 148, 255)
FX_CREST_HI = (156, 214, 255)

RIPPLE_LIFE   = 0.80     # seconds, exactly
RIPPLE_MIN_R  = 4
RIPPLE_MAX_R  = 51
RIPPLE_VERTS  = (44, 72)  # near-circular crest
TRAIL_LIFE    = 0.525     # was 0.42  -> +25%
TRAIL_WIDTH   = 9

# ---- button feel ----
BTN_PRESS_SCALE = 0.955   # how far a held button sinks
BTN_PRESS_EASE  = 38.0    # higher = snappier press / release, never overshoots
BTN_HOVER_EASE  = 14.0

# ---- parallax ----
PARALLAX_PX     = 13.0   # max pixel travel at depth 1.0
PARALLAX_EASE   = 7.0    # higher = snappier follow

# ---- grid scene layout (shop / craft / inventory) ----
GRID_TOP   = 96
GRID_BOT   = SCREEN_H - 24
TAB_W      = 170
SHADOW_MARGIN = 16
CAT_MARGIN    = 14        # catalog inner margin: items vanish here
CAT_BG        = (24, 26, 38)   # panel fill AND fade colour, tied together
TYPE_NAME = {"weapon": "Weapon", "gear": "Gear", "accessory": "Accessory",
             "consumable": "Potion", "material": "Material"}
DOUBLE_CLICK_MS = 340
TEXT_MIN_SIZE = 10
DUEL_COL = (255, 150, 90)
SELL_RATE = 1.00          # materials sell for exactly what they cost
FRAC_MIN_D = 12           # difficulty at which non-integer answers appear