// ============================================================
// asset_list.js  --  every image file under assets/ the game may use
//
//   Browsers can't look inside a folder, so new art has to be listed
//   here (path relative to index.html). Files listed here are loaded
//   before the game starts; anything not listed (or missing) gets the
//   usual labelled placeholder. Sizes and names: see Art_manifest.txt.
//
//   e.g.  "assets/entities/slime_pi_idle.png",
// ============================================================
const ASSET_LIST = [
];

// Font files the game may use. assets/fonts/zh-cn.ttf is settings' FONT_NAME:
// when it loads, all game text uses it; when it's missing, the bundled
// DejaVu Sans Mono is used instead.
const FONT_LIST = [
    "assets/fonts/zh-cn.ttf",
];
