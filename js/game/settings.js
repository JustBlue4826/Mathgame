// ============================================================
// settings.js -- ported from settings.py
// ============================================================
defineModule("settings", function (__M) {
"use strict";
let SCREEN_W, SCREEN_H, FPS, TITLE, VERSION, ASSET_DIR, SPECUI_DIR, ITEM_DIR, ENTITY_DIR, BG_DIR, FX_DIR, PORTRAIT_DIR, PREVIEW_DIR, SAVE_FILE, ICON_FILE, PAD, LEFT_W, RIGHT_X, RIGHT_W, BLACK, WHITE, GREY, DIM, DARK, DARK2, PANEL, PANEL_HI, LINE, ACCENT, ACCENT2, GOOD, BAD, WARN, HP_FG, EN_HP_FG, XP_FG, GOLD_COL, PLACEHOLDER_COL, RARITY, FONT_DIR, FONT_NAME, STAR_COL, STAR_NAME, DIFFS, PRACTICE_COUNTS, BUTTON_DIR, FX_CORE, FX_MID, FX_DEEP, FX_EDGE, FX_CREST, FX_CREST_HI, RIPPLE_LIFE, RIPPLE_MIN_R, RIPPLE_MAX_R, RIPPLE_VERTS, TRAIL_LIFE, TRAIL_WIDTH, BTN_PRESS_SCALE, BTN_PRESS_EASE, BTN_HOVER_EASE, PARALLAX_PX, PARALLAX_EASE, GRID_TOP, GRID_BOT, TAB_W, SHADOW_MARGIN, CAT_MARGIN, CAT_BG, TYPE_NAME, DOUBLE_CLICK_MS, TEXT_MIN_SIZE, DUEL_COL, SELL_RATE, FRAC_MIN_D;
py.exports(__M, {
    SCREEN_W: [() => SCREEN_W, (v) => { SCREEN_W = v; }],
    SCREEN_H: [() => SCREEN_H, (v) => { SCREEN_H = v; }],
    FPS: [() => FPS, (v) => { FPS = v; }],
    TITLE: [() => TITLE, (v) => { TITLE = v; }],
    VERSION: [() => VERSION, (v) => { VERSION = v; }],
    ASSET_DIR: [() => ASSET_DIR, (v) => { ASSET_DIR = v; }],
    SPECUI_DIR: [() => SPECUI_DIR, (v) => { SPECUI_DIR = v; }],
    ITEM_DIR: [() => ITEM_DIR, (v) => { ITEM_DIR = v; }],
    ENTITY_DIR: [() => ENTITY_DIR, (v) => { ENTITY_DIR = v; }],
    BG_DIR: [() => BG_DIR, (v) => { BG_DIR = v; }],
    FX_DIR: [() => FX_DIR, (v) => { FX_DIR = v; }],
    PORTRAIT_DIR: [() => PORTRAIT_DIR, (v) => { PORTRAIT_DIR = v; }],
    PREVIEW_DIR: [() => PREVIEW_DIR, (v) => { PREVIEW_DIR = v; }],
    SAVE_FILE: [() => SAVE_FILE, (v) => { SAVE_FILE = v; }],
    ICON_FILE: [() => ICON_FILE, (v) => { ICON_FILE = v; }],
    PAD: [() => PAD, (v) => { PAD = v; }],
    LEFT_W: [() => LEFT_W, (v) => { LEFT_W = v; }],
    RIGHT_X: [() => RIGHT_X, (v) => { RIGHT_X = v; }],
    RIGHT_W: [() => RIGHT_W, (v) => { RIGHT_W = v; }],
    BLACK: [() => BLACK, (v) => { BLACK = v; }],
    WHITE: [() => WHITE, (v) => { WHITE = v; }],
    GREY: [() => GREY, (v) => { GREY = v; }],
    DIM: [() => DIM, (v) => { DIM = v; }],
    DARK: [() => DARK, (v) => { DARK = v; }],
    DARK2: [() => DARK2, (v) => { DARK2 = v; }],
    PANEL: [() => PANEL, (v) => { PANEL = v; }],
    PANEL_HI: [() => PANEL_HI, (v) => { PANEL_HI = v; }],
    LINE: [() => LINE, (v) => { LINE = v; }],
    ACCENT: [() => ACCENT, (v) => { ACCENT = v; }],
    ACCENT2: [() => ACCENT2, (v) => { ACCENT2 = v; }],
    GOOD: [() => GOOD, (v) => { GOOD = v; }],
    BAD: [() => BAD, (v) => { BAD = v; }],
    WARN: [() => WARN, (v) => { WARN = v; }],
    HP_FG: [() => HP_FG, (v) => { HP_FG = v; }],
    EN_HP_FG: [() => EN_HP_FG, (v) => { EN_HP_FG = v; }],
    XP_FG: [() => XP_FG, (v) => { XP_FG = v; }],
    GOLD_COL: [() => GOLD_COL, (v) => { GOLD_COL = v; }],
    PLACEHOLDER_COL: [() => PLACEHOLDER_COL, (v) => { PLACEHOLDER_COL = v; }],
    RARITY: [() => RARITY, (v) => { RARITY = v; }],
    FONT_DIR: [() => FONT_DIR, (v) => { FONT_DIR = v; }],
    FONT_NAME: [() => FONT_NAME, (v) => { FONT_NAME = v; }],
    STAR_COL: [() => STAR_COL, (v) => { STAR_COL = v; }],
    STAR_NAME: [() => STAR_NAME, (v) => { STAR_NAME = v; }],
    DIFFS: [() => DIFFS, (v) => { DIFFS = v; }],
    PRACTICE_COUNTS: [() => PRACTICE_COUNTS, (v) => { PRACTICE_COUNTS = v; }],
    BUTTON_DIR: [() => BUTTON_DIR, (v) => { BUTTON_DIR = v; }],
    FX_CORE: [() => FX_CORE, (v) => { FX_CORE = v; }],
    FX_MID: [() => FX_MID, (v) => { FX_MID = v; }],
    FX_DEEP: [() => FX_DEEP, (v) => { FX_DEEP = v; }],
    FX_EDGE: [() => FX_EDGE, (v) => { FX_EDGE = v; }],
    FX_CREST: [() => FX_CREST, (v) => { FX_CREST = v; }],
    FX_CREST_HI: [() => FX_CREST_HI, (v) => { FX_CREST_HI = v; }],
    RIPPLE_LIFE: [() => RIPPLE_LIFE, (v) => { RIPPLE_LIFE = v; }],
    RIPPLE_MIN_R: [() => RIPPLE_MIN_R, (v) => { RIPPLE_MIN_R = v; }],
    RIPPLE_MAX_R: [() => RIPPLE_MAX_R, (v) => { RIPPLE_MAX_R = v; }],
    RIPPLE_VERTS: [() => RIPPLE_VERTS, (v) => { RIPPLE_VERTS = v; }],
    TRAIL_LIFE: [() => TRAIL_LIFE, (v) => { TRAIL_LIFE = v; }],
    TRAIL_WIDTH: [() => TRAIL_WIDTH, (v) => { TRAIL_WIDTH = v; }],
    BTN_PRESS_SCALE: [() => BTN_PRESS_SCALE, (v) => { BTN_PRESS_SCALE = v; }],
    BTN_PRESS_EASE: [() => BTN_PRESS_EASE, (v) => { BTN_PRESS_EASE = v; }],
    BTN_HOVER_EASE: [() => BTN_HOVER_EASE, (v) => { BTN_HOVER_EASE = v; }],
    PARALLAX_PX: [() => PARALLAX_PX, (v) => { PARALLAX_PX = v; }],
    PARALLAX_EASE: [() => PARALLAX_EASE, (v) => { PARALLAX_EASE = v; }],
    GRID_TOP: [() => GRID_TOP, (v) => { GRID_TOP = v; }],
    GRID_BOT: [() => GRID_BOT, (v) => { GRID_BOT = v; }],
    TAB_W: [() => TAB_W, (v) => { TAB_W = v; }],
    SHADOW_MARGIN: [() => SHADOW_MARGIN, (v) => { SHADOW_MARGIN = v; }],
    CAT_MARGIN: [() => CAT_MARGIN, (v) => { CAT_MARGIN = v; }],
    CAT_BG: [() => CAT_BG, (v) => { CAT_BG = v; }],
    TYPE_NAME: [() => TYPE_NAME, (v) => { TYPE_NAME = v; }],
    DOUBLE_CLICK_MS: [() => DOUBLE_CLICK_MS, (v) => { DOUBLE_CLICK_MS = v; }],
    TEXT_MIN_SIZE: [() => TEXT_MIN_SIZE, (v) => { TEXT_MIN_SIZE = v; }],
    DUEL_COL: [() => DUEL_COL, (v) => { DUEL_COL = v; }],
    SELL_RATE: [() => SELL_RATE, (v) => { SELL_RATE = v; }],
    FRAC_MIN_D: [() => FRAC_MIN_D, (v) => { FRAC_MIN_D = v; }],
});

// ============================================================
// settings.py
// ============================================================
[SCREEN_W, SCREEN_H] = [1120, 640];
FPS = 60;
TITLE = "Math Battlegrounds";
VERSION = "v4.7";
ASSET_DIR = "./assets";
SPECUI_DIR = ASSET_DIR + "/specialui";
ITEM_DIR = ASSET_DIR + "/items";
ENTITY_DIR = ASSET_DIR + "/entities";
BG_DIR = ASSET_DIR + "/backgrounds";
FX_DIR = ASSET_DIR + "/fx";
PORTRAIT_DIR = ASSET_DIR + "/portraits";
PREVIEW_DIR = ASSET_DIR + "/previews";
SAVE_FILE = "./save.json";
ICON_FILE = ASSET_DIR + "/icon.png";
// layout
PAD = 34;
// left nav column
LEFT_W = 452;
// right art panel starts here
RIGHT_X = PAD + LEFT_W + 28;
RIGHT_W = SCREEN_W - RIGHT_X - PAD;
BLACK = [0, 0, 0];
WHITE = [238, 240, 248];
GREY = [104, 110, 130];
DIM = [72, 78, 96];
DARK = [14, 15, 23];
DARK2 = [20, 22, 33];
PANEL = [30, 33, 48];
PANEL_HI = [52, 58, 84];
LINE = [46, 51, 72];
ACCENT = [255, 201, 71];
ACCENT2 = [96, 200, 255];
GOOD = [96, 224, 146];
BAD = [244, 92, 112];
WARN = [255, 162, 62];
HP_FG = [232, 72, 96];
EN_HP_FG = [196, 120, 255];
XP_FG = [120, 178, 255];
GOLD_COL = [255, 214, 102];
PLACEHOLDER_COL = [56, 50, 90];
RARITY = py.dict();
FONT_DIR = py.os.path.join(ASSET_DIR, "fonts");
FONT_NAME = py.os.path.join(FONT_DIR, "zh-cn.ttf");
STAR_COL = py.dict([[1, [150, 158, 178]], [2, [110, 200, 255]], [3, [168, 140, 255]], [4, [255, 176, 84]], [5, [255, 110, 140]]]);
STAR_NAME = py.dict([[1, "1 STAR"], [2, "2 STAR"], [3, "3 STAR"], [4, "4 STAR"], [5, "SPECIAL"]]);
// ---- stage difficulty tiers ---------------------------------
// doff  = added to every question's difficulty (1-20 scale; stages cap at 15)
// time  = multiplier on every clock
// hp/atk= enemy stat multipliers
// gold/xp/drop = reward multipliers
DIFFS = [py.dict({key: "easy", name: "EASY", doff: -2, time: 1.25, hp: 0.8, atk: 0.85, gold: 0.7, xp: 0.7, drop: 0.6, col: GOOD, blurb: "Gentler numbers, a longer clock. Good for learning a stage."}), py.dict({key: "normal", name: "NORMAL", doff: 0, time: 1.0, hp: 1.0, atk: 1.0, gold: 1.0, xp: 1.0, drop: 1.0, col: ACCENT2, blurb: "The intended experience. Balanced clock and rewards."}), py.dict({key: "hard", name: "HARD", doff: 2, time: 0.85, hp: 1.3, atk: 1.2, gold: 1.5, xp: 1.5, drop: 1.6, col: WARN, blurb: "Bigger numbers, less time, tougher foes. Better materials."}), py.dict({key: "master", name: "MASTER", doff: 4, time: 0.7, hp: 1.7, atk: 1.45, gold: 2.2, xp: 2.2, drop: 2.6, col: BAD, blurb: "Punishing. The only reliable source of 4-star materials."})];
// practice question counts; the types, levels and clock choices live in
// problems.py (DRILLS, KIND_GROUPS, MAXD, PRACTICE_TMULS)
PRACTICE_COUNTS = [5, 10, 20, 30, 50, 100];
BUTTON_DIR = ASSET_DIR + "/buttons";
// ---- cursor FX palette (cyan) ----
FX_CORE = [150, 245, 255];
FX_MID = [72, 196, 240];
FX_DEEP = [26, 120, 190];
FX_EDGE = [205, 252, 255];
FX_CREST = [62, 148, 255];
FX_CREST_HI = [156, 214, 255];
// seconds, exactly
RIPPLE_LIFE = 0.8;
RIPPLE_MIN_R = 4;
RIPPLE_MAX_R = 51;
// near-circular crest
RIPPLE_VERTS = [44, 72];
// was 0.42  -> +25%
TRAIL_LIFE = 0.525;
TRAIL_WIDTH = 9;
// ---- button feel ----
// how far a held button sinks
BTN_PRESS_SCALE = 0.955;
// higher = snappier press / release, never overshoots
BTN_PRESS_EASE = 38.0;
BTN_HOVER_EASE = 14.0;
// ---- parallax ----
// max pixel travel at depth 1.0
PARALLAX_PX = 13.0;
// higher = snappier follow
PARALLAX_EASE = 7.0;
// ---- grid scene layout (shop / craft / inventory) ----
GRID_TOP = 96;
GRID_BOT = SCREEN_H - 24;
TAB_W = 170;
SHADOW_MARGIN = 16;
// catalog inner margin: items vanish here
CAT_MARGIN = 14;
// panel fill AND fade colour, tied together
CAT_BG = [24, 26, 38];
TYPE_NAME = py.dict({weapon: "Weapon", gear: "Gear", accessory: "Accessory", consumable: "Potion", material: "Material"});
DOUBLE_CLICK_MS = 340;
TEXT_MIN_SIZE = 10;
DUEL_COL = [255, 150, 90];
// materials sell for exactly what they cost
SELL_RATE = 1.0;
// difficulty at which non-integer answers appear
FRAC_MIN_D = 12;
});
