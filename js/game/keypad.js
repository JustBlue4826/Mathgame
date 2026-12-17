// ============================================================
// keypad.js  --  on-screen number pad for touch screens
//
//   Shown in battle while an answer is typed (not for multiple
//   choice), only when the last input came from a finger. Each key
//   posts a normal KEYDOWN event, so the battle handles it exactly
//   like the keyboard: nothing else in the game needed to change.
//
//   Layout: digits to the left of the answer box, symbols and
//   ENTER to the right. The answer box itself stays where it was.
// ============================================================
defineModule("keypad", function (__M) {
"use strict";
const ui = requireModule("ui");
const { SCREEN_W, ACCENT, ACCENT2, WHITE, PANEL, PANEL_HI } = requireModule("settings");

const ROW1_Y = 540, ROW2_Y = 590, KEY_H = 46;
const LEFT_X = 34, RIGHT_X = 754, BLOCK_W = 332, GAP = 5;
const COL_W = Math.floor((BLOCK_W - 4 * GAP) / 5);

function col(x0, i, span) {
    span = span || 1;
    return [x0 + i * (COL_W + GAP), COL_W * span + GAP * (span - 1)];
}

// name, label, pygame key, unicode, x, y, w
const KEYS = (() => {
    const out = [];
    const digits = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0"];
    digits.forEach((d, i) => {
        const [x, w] = col(LEFT_X, i % 5);
        out.push({ name: "kp_" + d, label: d, key: 48 + +d, uni: d, x: x, y: i < 5 ? ROW1_Y : ROW2_Y, w: w });
    });
    [["-", pygame.K_MINUS], [".", pygame.K_PERIOD], ["/", pygame.K_SLASH]].forEach(([c, k], i) => {
        const [x, w] = col(RIGHT_X, i);
        out.push({ name: "kp_sym" + i, label: c, key: k, uni: c, x: x, y: ROW1_Y, w: w });
    });
    {
        const [x, w] = col(RIGHT_X, 3, 2);
        out.push({ name: "kp_del", label: "DEL", key: pygame.K_BACKSPACE, uni: "\b", x: x, y: ROW1_Y, w: w, small: true });
    }
    {
        const [x, w] = col(RIGHT_X, 0, 5);
        out.push({ name: "kp_enter", label: "ENTER", key: pygame.K_RETURN, uni: "\r", x: x, y: ROW2_Y, w: w, enter: true });
    }
    return out;
})();

function visible(b) {
    return !!pygame.touchMode && (b.phase === "solve" || b.phase === "defend") &&
        b.choice == null && !py.bool(b.item_menu);
}

// true when the event was a keypad tap (the battle should ignore it)
function handle(b, e) {
    if (!visible(b) || e.type !== pygame.MOUSEBUTTONUP || e.button !== 1) {
        return false;
    }
    for (const k of KEYS) {
        if (ui.clicked(k.name, e)) {
            pygame.__events.push({ type: pygame.KEYDOWN, key: k.key, unicode: k.uni, mod: 0, fromKeypad: true });
            return true;
        }
    }
    return false;
}

function draw(b, s) {
    if (!visible(b)) {
        return;
    }
    for (const k of KEYS) {
        const btn = new ui.Button(k.name, k.x, k.y, k.w, KEY_H, k.label, false, true,
            k.enter ? ACCENT : WHITE, k.enter ? PANEL_HI : PANEL, k.small ? 17 : 24,
            k.enter ? ACCENT : ACCENT2);
        btn.draw(s);
    }
}

py.exports(__M, {
    visible: [() => visible, null],
    handle: [() => handle, null],
    draw: [() => draw, null],
    KEYS: [() => KEYS, null],
});
void SCREEN_W;
});
