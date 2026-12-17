// ============================================================
// scenes.js -- ported from scenes.py
// ============================================================
defineModule("scenes", function (__M) {
"use strict";
let load_image, load_anim, icon, font, panel, bar, vgrad, shadow, scrollbar, draw_text, wrap_text, text_height, fit_text, elide, row_split, draw_matrix, MenuList, Tabs, Button, TextInput, ScrollPanel, Toast, Dropdown, item_card, draw_stars, drawui, checkmousepos, clicked, Player, GEAR_SLOTS, ACC_SLOTS, ALL_SLOTS, SLOT_LABEL, SLOT_TYPE, Records, save_game, wipe_save, KINDS, KIND_LABEL, KIND_BLURB, ARITH_HI, problems, I, MAT, CR, entities, fx, Battle, practice_reward, ACCENT, ACCENT2, BAD, CAT_BG, CAT_MARGIN, DIFFS, DIM, DOUBLE_CLICK_MS, GOLD_COL, GOOD, GREY, GRID_BOT, GRID_TOP, LEFT_W, LINE, PAD, PANEL, PORTRAIT_DIR, PRACTICE_COUNTS, PREVIEW_DIR, RIGHT_W, RIGHT_X, SCREEN_H, SCREEN_W, SELL_RATE, SHADOW_MARGIN, SPECUI_DIR, STAR_COL, STAR_NAME, TAB_W, TYPE_NAME, VERSION, WARN, WHITE, XP_FG;
py.exports(__M, {
    load_image: [() => load_image, (v) => { load_image = v; }],
    load_anim: [() => load_anim, (v) => { load_anim = v; }],
    icon: [() => icon, (v) => { icon = v; }],
    font: [() => font, (v) => { font = v; }],
    panel: [() => panel, (v) => { panel = v; }],
    bar: [() => bar, (v) => { bar = v; }],
    vgrad: [() => vgrad, (v) => { vgrad = v; }],
    shadow: [() => shadow, (v) => { shadow = v; }],
    scrollbar: [() => scrollbar, (v) => { scrollbar = v; }],
    draw_text: [() => draw_text, (v) => { draw_text = v; }],
    wrap_text: [() => wrap_text, (v) => { wrap_text = v; }],
    text_height: [() => text_height, (v) => { text_height = v; }],
    fit_text: [() => fit_text, (v) => { fit_text = v; }],
    elide: [() => elide, (v) => { elide = v; }],
    row_split: [() => row_split, (v) => { row_split = v; }],
    draw_matrix: [() => draw_matrix, (v) => { draw_matrix = v; }],
    MenuList: [() => MenuList, (v) => { MenuList = v; }],
    Tabs: [() => Tabs, (v) => { Tabs = v; }],
    Button: [() => Button, (v) => { Button = v; }],
    TextInput: [() => TextInput, (v) => { TextInput = v; }],
    ScrollPanel: [() => ScrollPanel, (v) => { ScrollPanel = v; }],
    Toast: [() => Toast, (v) => { Toast = v; }],
    Dropdown: [() => Dropdown, (v) => { Dropdown = v; }],
    item_card: [() => item_card, (v) => { item_card = v; }],
    draw_stars: [() => draw_stars, (v) => { draw_stars = v; }],
    drawui: [() => drawui, (v) => { drawui = v; }],
    checkmousepos: [() => checkmousepos, (v) => { checkmousepos = v; }],
    clicked: [() => clicked, (v) => { clicked = v; }],
    Player: [() => Player, (v) => { Player = v; }],
    GEAR_SLOTS: [() => GEAR_SLOTS, (v) => { GEAR_SLOTS = v; }],
    ACC_SLOTS: [() => ACC_SLOTS, (v) => { ACC_SLOTS = v; }],
    ALL_SLOTS: [() => ALL_SLOTS, (v) => { ALL_SLOTS = v; }],
    SLOT_LABEL: [() => SLOT_LABEL, (v) => { SLOT_LABEL = v; }],
    SLOT_TYPE: [() => SLOT_TYPE, (v) => { SLOT_TYPE = v; }],
    Records: [() => Records, (v) => { Records = v; }],
    save_game: [() => save_game, (v) => { save_game = v; }],
    wipe_save: [() => wipe_save, (v) => { wipe_save = v; }],
    KINDS: [() => KINDS, (v) => { KINDS = v; }],
    KIND_LABEL: [() => KIND_LABEL, (v) => { KIND_LABEL = v; }],
    KIND_BLURB: [() => KIND_BLURB, (v) => { KIND_BLURB = v; }],
    ARITH_HI: [() => ARITH_HI, (v) => { ARITH_HI = v; }],
    problems: [() => problems, (v) => { problems = v; }],
    I: [() => I, (v) => { I = v; }],
    MAT: [() => MAT, (v) => { MAT = v; }],
    CR: [() => CR, (v) => { CR = v; }],
    entities: [() => entities, (v) => { entities = v; }],
    fx: [() => fx, (v) => { fx = v; }],
    Battle: [() => Battle, (v) => { Battle = v; }],
    practice_reward: [() => practice_reward, (v) => { practice_reward = v; }],
    Scene: [() => Scene, null],
    backdrop: [() => backdrop, null],
    gold_chip: [() => gold_chip, null],
    MenuScene: [() => MenuScene, null],
    SelectionScene: [() => SelectionScene, null],
    _GridScene: [() => _GridScene, null],
    ShopScene: [() => ShopScene, null],
    InventoryScene: [() => InventoryScene, null],
    CraftScene: [() => CraftScene, null],
    BattleScene: [() => BattleScene, null],
    ResultScene: [() => ResultScene, null],
    RecordsScene: [() => RecordsScene, null],
    SettingsScene: [() => SettingsScene, null],
    fmt_secs: [() => fmt_secs, null],
    PracticeScene: [() => PracticeScene, null],
    ACCENT: [() => ACCENT, (v) => { ACCENT = v; }],
    ACCENT2: [() => ACCENT2, (v) => { ACCENT2 = v; }],
    BAD: [() => BAD, (v) => { BAD = v; }],
    CAT_BG: [() => CAT_BG, (v) => { CAT_BG = v; }],
    CAT_MARGIN: [() => CAT_MARGIN, (v) => { CAT_MARGIN = v; }],
    DIFFS: [() => DIFFS, (v) => { DIFFS = v; }],
    DIM: [() => DIM, (v) => { DIM = v; }],
    DOUBLE_CLICK_MS: [() => DOUBLE_CLICK_MS, (v) => { DOUBLE_CLICK_MS = v; }],
    GOLD_COL: [() => GOLD_COL, (v) => { GOLD_COL = v; }],
    GOOD: [() => GOOD, (v) => { GOOD = v; }],
    GREY: [() => GREY, (v) => { GREY = v; }],
    GRID_BOT: [() => GRID_BOT, (v) => { GRID_BOT = v; }],
    GRID_TOP: [() => GRID_TOP, (v) => { GRID_TOP = v; }],
    LEFT_W: [() => LEFT_W, (v) => { LEFT_W = v; }],
    LINE: [() => LINE, (v) => { LINE = v; }],
    PAD: [() => PAD, (v) => { PAD = v; }],
    PANEL: [() => PANEL, (v) => { PANEL = v; }],
    PORTRAIT_DIR: [() => PORTRAIT_DIR, (v) => { PORTRAIT_DIR = v; }],
    PRACTICE_COUNTS: [() => PRACTICE_COUNTS, (v) => { PRACTICE_COUNTS = v; }],
    PREVIEW_DIR: [() => PREVIEW_DIR, (v) => { PREVIEW_DIR = v; }],
    RIGHT_W: [() => RIGHT_W, (v) => { RIGHT_W = v; }],
    RIGHT_X: [() => RIGHT_X, (v) => { RIGHT_X = v; }],
    SCREEN_H: [() => SCREEN_H, (v) => { SCREEN_H = v; }],
    SCREEN_W: [() => SCREEN_W, (v) => { SCREEN_W = v; }],
    SELL_RATE: [() => SELL_RATE, (v) => { SELL_RATE = v; }],
    SHADOW_MARGIN: [() => SHADOW_MARGIN, (v) => { SHADOW_MARGIN = v; }],
    SPECUI_DIR: [() => SPECUI_DIR, (v) => { SPECUI_DIR = v; }],
    STAR_COL: [() => STAR_COL, (v) => { STAR_COL = v; }],
    STAR_NAME: [() => STAR_NAME, (v) => { STAR_NAME = v; }],
    TAB_W: [() => TAB_W, (v) => { TAB_W = v; }],
    TYPE_NAME: [() => TYPE_NAME, (v) => { TYPE_NAME = v; }],
    VERSION: [() => VERSION, (v) => { VERSION = v; }],
    WARN: [() => WARN, (v) => { WARN = v; }],
    WHITE: [() => WHITE, (v) => { WHITE = v; }],
    XP_FG: [() => XP_FG, (v) => { XP_FG = v; }],
});

// ============================================================
// scenes.py  --  COMPLETE FILE  (v4.6)
//   every patch from v3.0 through v4.2 folded in
//   v4.6: dropdown-driven practice setup
// ============================================================
({ ACCENT, ACCENT2, BAD, CAT_BG, CAT_MARGIN, DIFFS, DIM, DOUBLE_CLICK_MS, GOLD_COL, GOOD, GREY, GRID_BOT, GRID_TOP, LEFT_W, LINE, PAD, PANEL, PORTRAIT_DIR, PRACTICE_COUNTS, PREVIEW_DIR, RIGHT_W, RIGHT_X, SCREEN_H, SCREEN_W, SELL_RATE, SHADOW_MARGIN, SPECUI_DIR, STAR_COL, STAR_NAME, TAB_W, TYPE_NAME, VERSION, WARN, WHITE, XP_FG } = requireModule("settings"));
({ load_image, load_anim, icon, font } = requireModule("assets"));
({ panel, bar, vgrad, shadow, scrollbar, draw_text, wrap_text, text_height, fit_text, elide, row_split, draw_matrix, MenuList, Tabs, Button, TextInput, ScrollPanel, Toast, Dropdown, item_card, draw_stars, drawui, checkmousepos, clicked } = requireModule("ui"));
({ Player, GEAR_SLOTS, ACC_SLOTS, ALL_SLOTS, SLOT_LABEL, SLOT_TYPE } = requireModule("player"));
({ Records, save_game, wipe_save } = requireModule("records"));
({ KINDS, KIND_LABEL, KIND_BLURB, ARITH_HI } = requireModule("problems"));
problems = requireModule("problems");
I = requireModule("items");
MAT = requireModule("materials");
CR = requireModule("crafting");
entities = requireModule("entities");
fx = requireModule("fx");
({ Battle, practice_reward } = requireModule("battle"));

class Scene extends PyObject {
    handle(e) {
        const self = this;
    }

    update(dt) {
        const self = this;
    }

    draw(s) {
        const self = this;
    }
}

function backdrop(s, title = null, sub = null, off = [0, 0]) {
    let i, ox, oy, x;
    [ox, oy] = py.unpack(off, 2);
    vgrad(s, [0, 0, SCREEN_W, SCREEN_H], [18, 19, 30], [10, 11, 18]);
    for (i of py.range(-2, Math.floor(SCREEN_W / 46) + 3)) {
        x = i * 46 + ox * 0.5;
        pygame.draw.line(s, [22, 24, 36], [x, 0], [x - 200, SCREEN_H], 1);
    }
    if (py.bool(title)) {
        draw_text(s, title, PAD + ox * 0.3, 26 + oy * 0.3, 27, ACCENT, undefined, undefined, undefined, true);
    }
    if (py.bool(sub)) {
        draw_text(s, sub, PAD + ox * 0.3, 60 + oy * 0.3, 15, GREY);
    }
}

function gold_chip(s, x, y, amount) {
    let r;
    r = pygame.Rect(x, y, 150, 34);
    panel(s, r, [24, 26, 38], LINE, 8);
    pygame.draw.circle(s, GOLD_COL, [r.x + 20, r.centery], 8);
    draw_text(s, "{:,}".format(py.int(amount)), r.right - 14, r.centery, 17, GOLD_COL, undefined, true);
    return r;
}

// =================================================================
class MenuScene extends Scene {
    __init__(g) {
        const self = this;
        let p;
        self.g = g;
        self.t = 0.0;
        self.toast = new Toast();
        self.px = new fx.Parallax();
        self.logo = load_image(py.fmt("%s/logo.png", SPECUI_DIR), [400, 116], "LOGO 400x116", [38, 33, 66]);
        self.art = load_anim(PORTRAIT_DIR, "mascot_idle", [RIGHT_W, 470], 5, undefined, [34, 32, 58]);
        p = g.player;
        self.menu = new MenuList([py.dict({label: "PLAY", img: "btn_play", action: () => g.goto(new SelectionScene(g), "slide"), note: py.fmt("%d stages", py.len(entities.STAGES))}), py.dict({label: "INVENTORY", img: "btn_inventory", action: () => g.goto(new InventoryScene(g), "zoom"), note: py.fmt("%d items", py.sum((() => { const __r = []; for (const v of p.inventory.values()) if (v > 0) __r.push(v); return __r; })()))}), py.dict({label: "SHOP", img: "btn_shop", action: () => g.goto(new ShopScene(g), "zoom")}), py.dict({label: "CRAFT", img: "btn_craft", action: () => g.goto(new CraftScene(g), "zoom"), note: py.fmt("%d mats", p.material_count())}), py.dict({label: "RECORDS", img: "btn_records", action: () => g.goto(new RecordsScene(g), "zoom"), note: py.fmt("%dW / %dL", [g.records.wins, g.records.losses], true)}), py.dict({label: "SETTINGS", img: "btn_settings", action: () => g.goto(new SettingsScene(g), "zoom")}), py.dict({label: "QUIT", img: "btn_quit", action: py.bound(g, "quit")})], PAD, 252, LEFT_W - 40, 50, 10, undefined, SCREEN_H - 252 - 46);
    }

    handle(e) {
        const self = this;
        self.menu.handle(e);
    }

    update(dt) {
        const self = this;
        self.t = py.iadd(self.t, dt);
        self.px.update(dt);
        self.art.update(dt);
        self.menu.update(dt);
        self.toast.update(dt);
    }

    draw(s) {
        const self = this;
        let a, ao, b, card, co, cx, cy, i, lo, mo, p, prev, r, ro, rp, stats;
        backdrop(s, undefined, undefined, self.px.at(-0.35));
        lo = self.px.i(1.25);
        s.blit(self.logo, [PAD + py.get(lo, 0), 46 + py.get(lo, 1)]);
        mo = self.px.i(0.95);
        draw_text(s, "train arithmetic, intuition and pattern sense", PAD + 4 + py.get(mo, 0), 46 + 116 + 22 + py.get(mo, 1), 15, GREY);
        self.menu.offset = self.px.i(0.55);
        self.menu.draw(s);
        draw_text(s, VERSION, SCREEN_W - PAD, SCREEN_H - 24, 14, DIM, undefined, true);
        ro = self.px.i(0.75);
        rp = pygame.Rect(RIGHT_X + py.get(ro, 0), 56 + py.get(ro, 1), RIGHT_W, SCREEN_H - 112);
        shadow(s, rp, 18, 16, 120);
        panel(s, rp, [20, 22, 34], LINE, 14);
        ao = self.px.i(1.7);
        prev = s.get_clip();
        s.set_clip(rp);
        s.blit(self.art.image(), [rp.x + py.get(ao, 0), rp.y + 6 + py.get(ao, 1)]);
        s.set_clip(prev);
        co = self.px.i(1.15);
        card = pygame.Rect(rp.x + 14 + py.get(co, 0) - py.get(ro, 0), rp.bottom - 150 + py.get(co, 1) - py.get(ro, 1), rp.w - 28, 136);
        shadow(s, card, 12, 12, 130, 6);
        panel(s, card, [26, 28, 42], ACCENT2, 10);
        [p, r] = [self.g.player, self.g.records];
        draw_text(s, p.name, card.x + 18, card.y + 24, 22, WHITE, undefined, undefined, true, true);
        draw_text(s, py.fmt("Lv.%d", p.level), card.right - 18, card.y + 24, 20, ACCENT, undefined, true);
        bar(s, [card.x + 18, card.y + 44, card.w - 36, 10], p.xp / py.max(1, p.xp_next), XP_FG);
        stats = [["Gold", "{:,}".format(p.gold)], ["Record", py.fmt("%dW / %dL", [r.wins, r.losses], true)], ["Accuracy", py.fmt("%.0f%%", r.acc())], ["Materials", py.str(p.material_count())]];
        for ([i, [a, b]] of py.enumerate(stats)) {
            cx = card.x + 18 + py.mod(i, 2) * (Math.floor(card.w / 2) - 6);
            cy = card.y + 68 + Math.floor(i / 2) * 30;
            draw_text(s, a, cx, cy, 13, GREY);
            draw_text(s, b, cx, cy + 15, 16, WHITE);
        }
        self.toast.draw(s);
    }
}

// =================================================================
class SelectionScene extends Scene {
    __init__(g) {
        const self = this;
        self.g = g;
        self.stages = entities.STAGES;
        self.i = 0;
        self.off = 0.0;
        self.toast = new Toast();
        self.diff_buttons = [];
        self._preview_cache = py.dict();
    }

    stage() {
        const self = this;
        return py.get(self.stages, self.i);
    }

    diff_idx() {
        const self = this;
        return self.g.player.diff_for(py.get(self.stage(), "id"));
    }

    unlocked(st) {
        const self = this;
        let prev;
        if (py.bool(st.get("special"))) {
            return true;
        }
        prev = entities.prev_stage_id(py.get(st, "id"));
        if (prev == null) {
            return true;
        }
        return self.g.records.clears.get(prev, 0) > 0;
    }

    scroll(d) {
        const self = this;
        self.i = py.mod(py.add(self.i, d), py.len(self.stages));
        self.off = py.iadd(self.off, d);
    }

    set_diff(idx) {
        const self = this;
        let st;
        st = self.stage();
        if (py.bool(st.get("special"))) {
            return;
        }
        self.g.player.set_diff(py.get(st, "id"), idx);
        self.g.save();
        self.toast.show(py.fmt("%s difficulty set for %s", [py.get(py.get(DIFFS, idx), "name"), py.get(st, "name")], true), py.get(py.get(DIFFS, idx), "col"));
    }

    enter() {
        const self = this;
        let st;
        st = self.stage();
        if (st.get("special") === "practice") {
            self.g.goto(new PracticeScene(self.g, st), "slide");
            return;
        }
        if (py.bool(self.unlocked(st))) {
            self.g.goto(new BattleScene(self.g, st, self.diff_idx()), "battle");
        }
    }

    preview(st) {
        const self = this;
        if (!py.contains(self._preview_cache, py.get(st, "id"))) {
            py.setitem(self._preview_cache, py.get(st, "id"), load_image(py.fmt("%s/%s.png", [PREVIEW_DIR, py.or(py.get(st, "zone"), () => py.get(st, "id"))], true), [RIGHT_W - 28, 200], py.get(st, "name"), [30, 30, 52]));
        }
        return py.get(self._preview_cache, py.get(st, "id"));
    }

    handle(e) {
        const self = this;
        let b, k;
        if (py.eq(e.type, pygame.MOUSEWHEEL)) {
            self.scroll(e.y > 0 ? -1 : 1);
        } else if (py.eq(e.type, pygame.KEYDOWN)) {
            if (py.contains([pygame.K_UP, pygame.K_w], e.key)) {
                self.scroll(-1);
            } else if (py.contains([pygame.K_DOWN, pygame.K_s], e.key)) {
                self.scroll(1);
            } else if (py.le(pygame.K_1, e.key) && py.le(e.key, pygame.K_4)) {
                self.set_diff(e.key - pygame.K_1);
            } else if (py.contains([pygame.K_RETURN, pygame.K_KP_ENTER, pygame.K_SPACE], e.key)) {
                self.enter();
            } else if (py.eq(e.key, pygame.K_ESCAPE)) {
                self.g.goto(new MenuScene(self.g), "slide_back");
            }
        } else if (py.eq(e.type, pygame.MOUSEBUTTONUP) && e.button === 1) {
            for ([k, b] of py.enumerate(self.diff_buttons)) {
                if (py.bool(b.clicked(e))) {
                    self.set_diff(k);
                    return;
                }
            }
            if (py.bool(clicked("selbackbtn", e))) {
                self.g.goto(new MenuScene(self.g), "slide_back");
            } else if (py.bool(clicked("selgobtn", e))) {
                self.enter();
            } else if (py.bool(clicked("selrow", e))) {
                self.enter();
            }
        }
    }

    update(dt) {
        const self = this;
        self.off += (0 - self.off) * py.min(1.0, dt * 12);
        if (py.abs(self.off) < 0.002) {
            self.off = 0.0;
        }
        self.toast.update(dt);
    }

    draw(s) {
        const self = this;
        let D, avail, b, block, boss, bw, cl, cur, cw, di, drops, floor, gap, idx, k, lock, lv, lx, ly, mid, n, name, name_x, note, pname, prev, r, right_col, right_txt, rp, rx, ry, skills, special, st, tag, tw, tx, waves, y, zid;
        backdrop(s, "SELECT STAGE", "scroll / arrows  -  1-4 difficulty  -  Enter to begin");
        n = py.len(self.stages);
        for (k of py.range(-3, 4)) {
            idx = py.mod(py.add(self.i, k), n);
            st = py.get(self.stages, idx);
            y = py.add(self.ROW_Y, py.mul(py.add(k, self.off), self.SP));
            if (y < 116 || y > SCREEN_H - 120) {
                continue;
            }
            mid = k === 0;
            r = pygame.Rect(PAD, 0, LEFT_W - (py.bool(mid) ? 0 : 44), py.bool(mid) ? 60 : 50);
            r.centery = py.int(y);
            lock = !py.bool(self.unlocked(st));
            if (py.bool(mid)) {
                new Button("selrow", r.x, r.y, r.w, r.h, "", undefined, !py.bool(lock), undefined, undefined, undefined, undefined, true, "btn_stage").draw(s);
                pygame.draw.rect(s, !py.bool(lock) ? ACCENT : GREY, [r.x, r.y + 8, 5, r.h - 16], undefined, 3);
            } else {
                panel(s, r, PANEL, LINE);
            }
            tag = py.bool(st.get("special")) ? "**" : py.fmt("%02d", idx);
            draw_text(s, tag, r.x + 20, r.centery, 15, DIM, undefined, undefined, true);
            if (py.bool(st.get("special"))) {
                [right_txt, right_col] = ["PRACTICE", ACCENT2];
            } else if (py.bool(lock)) {
                [right_txt, right_col] = ["LOCKED", GREY];
            } else {
                di = self.g.player.diff_for(py.get(st, "id"));
                [right_txt, right_col] = [py.get(py.get(DIFFS, di), "name"), py.get(py.get(DIFFS, di), "col")];
            }
            name_x = r.x + 58;
            avail = row_split(r.right - name_x, right_txt, 13, 10);
            name = !py.bool(lock) ? py.get(st, "name") : "? ? ?";
            fit_text(s, name, name_x, r.centery, avail, py.bool(mid) ? 20 : 17, py.bool(lock) ? DIM : WHITE, undefined, undefined, undefined, undefined, true);
            draw_text(s, right_txt, r.right - 18, r.centery, 13, right_col, undefined, true);
        }
        drawui(s, PAD, 18, 150, 44, "selbackbtn", "< BACK", undefined, undefined, undefined, 17, "btn_back");
        st = self.stage();
        lock = !py.bool(self.unlocked(st));
        special = py.bool(st.get("special"));
        rp = pygame.Rect(RIGHT_X, 56, RIGHT_W, SCREEN_H - 112);
        shadow(s, rp, 16, 16, 118);
        panel(s, rp, [20, 22, 34], LINE, 14);
        s.blit(self.preview(st), [rp.x + 14, rp.y + 14]);
        tx = rp.x + 18;
        tw = rp.w - 36;
        floor = rp.bottom - self.DIFF_BLOCK;
        y = rp.y + 226;
        y = wrap_text(s, !py.bool(lock) ? py.get(st, "name") : "LOCKED STAGE", tx, y, tw, 22, !py.bool(lock) ? WHITE : GREY, 2, 2, true, floor);
        y += 4;
        if (py.bool(lock)) {
            prev = entities.prev_stage_id(py.get(st, "id"));
            pname = py.bool(prev) ? py.get(entities.stage_by_id(prev), "name") : "-";
            wrap_text(s, py.fmt("Clear  %s  to unlock.", pname), tx, y, tw, 16, WARN, undefined, 2, undefined, floor);
        } else {
            y = wrap_text(s, py.get(st, "desc"), tx, y, tw, 13, GREY, undefined, 3, undefined, floor);
            y += 6;
            // ---- TWO-COLUMN INFO BLOCK  (uses the right-hand space) ----
            gap = 14;
            cw = Math.floor((tw - gap) / 2);
            lx = tx;
            rx = tx + cw + gap;
            ly = ry = y;
            function block(x, w, yy, label, value, col, lines = 3) {
                if (yy + 16 > floor) {
                    return yy;
                }
                draw_text(s, label, x, yy, 11, DIM);
                yy += 14;
                yy = wrap_text(s, value, x, yy, w, 12, col, 1, lines, undefined, floor);
                return yy + 6;
            }
            skills = py.bool(special) ? "Every question type, your choice" : "  ".join(Array.from(py.iter(py.get(st, "skills")), (k) => py.get(KIND_LABEL, k)));
            ly = block(lx, cw, ly, "TRAINS", skills, ACCENT2, 3);
            drops = "  ".join(Array.from(py.iter(st.get("drops", [])), (f) => py.get(py.get(MAT.FAMILIES, f), 0)));
            ry = block(rx, cw, ry, "DROPS", py.or(drops, () => "none"), py.get(STAR_COL, 3), 3);
            zid = st.get("zone");
            if (py.bool(zid)) {
                ry = block(rx, cw, ry, "ZONE", entities.zone_label(zid), WHITE, 2);
            }
            waves = st.get("waves", 2);
            ry = block(rx, cw, ry, "WAVES", py.fmt("%d encounter%s", [waves, waves === 1 ? "" : "s"], true), WHITE, 1);
            boss = st.get("boss");
            if (py.bool(boss)) {
                ry = block(rx, cw, ry, "FINAL", py.get(py.get(entities.ENEMY_DATA, boss), "name"), WARN, 2);
            }
            ly = block(lx, cw, ly, "ENEMIES", entities.roster_detail(st), WHITE, 5);
            y = py.max(ly, ry);
            if (y + 18 <= floor) {
                lv = py.fmt("Recommended Lv.%d", py.get(st, "rec_level"));
                cl = py.fmt("cleared x%d", self.g.records.clears.get(py.get(st, "id"), 0));
                draw_text(s, lv, tx, y, 13, py.ge(self.g.player.level, py.get(st, "rec_level")) ? GOOD : WARN, undefined, undefined, undefined, undefined, undefined, row_split(tw, cl, 13));
                draw_text(s, cl, rp.right - 18, y + 6, 13, GREY, undefined, true);
            }
        }
        self.diff_buttons = [];
        if (py.bool(special)) {
            draw_text(s, "PRACTICE MODE", tx, rp.bottom - 112, 13, ACCENT2);
            wrap_text(s, "Any question type, difficulty 1-20. No materials, and it does not count toward clears.", tx, rp.bottom - 94, tw, 13, GREY, undefined, 3);
        } else {
            cur = self.diff_idx();
            draw_text(s, "DIFFICULTY", tx, rp.bottom - 122, 13, ACCENT2);
            bw = Math.floor((tw - 3 * 8) / 4);
            for ([k, D] of py.enumerate(DIFFS)) {
                b = new Button(py.fmt("diff%d", k), tx + k * (bw + 8), rp.bottom - 102, bw, 40, py.get(D, "name"), undefined, !py.bool(lock), undefined, undefined, 14, py.get(D, "col"), py.eq(k, cur), py.fmt("btn_diff_%s", py.get(D, "key")));
                b.draw(s);
                self.diff_buttons.append(b);
            }
            D = py.get(DIFFS, cur);
            note = py.get(D, "blurb");
            if (cur >= 3) {
                note = "Punishing. Some answers are NOT whole numbers.";
            }
            wrap_text(s, note, tx, rp.bottom - 54, tw, 12, GREY, undefined, 1);
            draw_text(s, py.fmt("gold x%.2f   xp x%.2f   drops x%.2f   clock x%.2f", [py.get(D, "gold"), py.get(D, "xp"), py.get(D, "drop"), py.get(D, "time")], true), tx, rp.bottom - 32, 12, py.get(D, "col"), undefined, undefined, undefined, undefined, undefined, tw);
        }
        drawui(s, SCREEN_W - PAD - 170, 18, 170, 44, "selgobtn", py.bool(special) ? "SET UP  >" : "BEGIN  >", undefined, undefined, !py.bool(lock), 18, "btn_begin");
        self.toast.draw(s);
    }
}
py.classattr(SelectionScene, "SP", 70);
py.classattr(SelectionScene, "ROW_Y", 316);
py.classattr(SelectionScene, "DIFF_BLOCK", 132);

// =================================================================
class _GridScene extends Scene {
    // Shared chrome for Shop / Inventory / Craft.
    __init__(g, title, categories) {
        const self = this;
        let body_h, dx, gw, gx;
        self.g = g;
        self.title = title;
        self.toast = new Toast();
        self.tabs = new Tabs(categories, PAD, GRID_TOP, TAB_W, 40, 5);
        gx = PAD + TAB_W + 26;
        gw = py.mul(self.COLS, py.add(self.CW, self.CGAP)) - self.CGAP;
        self.grid = pygame.Rect(gx, GRID_TOP, gw, GRID_BOT - GRID_TOP);
        self.back = self.grid.inflate(CAT_MARGIN * 2, CAT_MARGIN * 2);
        dx = self.back.right + 12;
        self.detail_rect = pygame.Rect(dx, GRID_TOP, SCREEN_W - PAD - dx, GRID_BOT - GRID_TOP);
        self.act_h = 44;
        body_h = self.detail_rect.h - 8 - (self.act_h + 6) * 3 - 6;
        self.detail = new ScrollPanel([self.detail_rect.x + 6, self.detail_rect.y + 8, self.detail_rect.w - 12, body_h], 2600);
        self.sy = 0.0;
        self.sy_t = 0.0;
        self.sel = null;
        self.buttons = [];
        self._ids = [];
        self.refresh();
    }

    // ---- overridable ----
    ids() {
        const self = this;
        return [];
    }

    entry(key) {
        const self = this;
        return I.lookup(key);
    }

    icon_for(key) {
        const self = this;
        return icon(key);
    }

    on_action(name) {
        const self = this;
    }

    actions() {
        const self = this;
        return [];
    }

    detail_body(buf, w) {
        const self = this;
        return 0;
    }

    custom_panel() {
        const self = this;
        return false;
    }

    draw_custom(s) {
        const self = this;
    }

    keep_selection() {
        // True when the selection is NOT driven by the card grid.
        const self = this;
        return self.custom_panel();
    }

    // ---- machinery ----
    refresh() {
        const self = this;
        self._ids = self.ids();
        if (!py.bool(self.keep_selection())) {
            if (!py.contains(self._ids, self.sel)) {
                self.sel = py.bool(self._ids) ? py.get(self._ids, 0) : null;
            }
        }
        self.sy = self.sy_t = 0.0;
    }

    rows() {
        const self = this;
        return py.max(1, Math.floor((py.len(self._ids) + self.COLS - 1) / self.COLS));
    }

    content_h() {
        const self = this;
        return py.mul(self.rows(), py.add(self.CH, self.CGAP)) - self.CGAP;
    }

    max_scroll() {
        const self = this;
        return py.max(0.0, self.content_h() - self.grid.h);
    }

    card_name(k) {
        const self = this;
        return py.fmt("%s:card:%s", [self.title, py.get(self._ids, k)], true);
    }

    cell(k) {
        const self = this;
        let c, r;
        [r, c] = py.unpack(py.divmod(k, self.COLS), 2);
        return pygame.Rect(self.grid.x + py.mul(c, py.add(self.CW, self.CGAP)), py.int(py.round(self.grid.y + py.mul(r, py.add(self.CH, self.CGAP)) - self.sy)), self.CW, self.CH);
    }

    handle(e) {
        const self = this;
        let b, k;
        if (py.eq(e.type, pygame.KEYDOWN) && py.eq(e.key, pygame.K_ESCAPE)) {
            self.g.goto(new MenuScene(self.g), "zoom_out");
            return;
        }
        if (py.bool(self.detail.handle(e))) {
            return;
        }
        if (py.bool(self.tabs.handle(e))) {
            self.detail.scroll = self.detail.scroll_t = 0.0;
            self.refresh();
            return;
        }
        if (py.eq(e.type, pygame.MOUSEWHEEL) && self.back.collidepoint(pygame.mouse.get_pos())) {
            self.sy_t = py.max(0.0, py.min(self.max_scroll(), self.sy_t - e.y * 58));
            return;
        }
        if (py.eq(e.type, pygame.MOUSEBUTTONUP) && e.button === 1) {
            if (py.bool(clicked("gridback", e))) {
                self.g.goto(new MenuScene(self.g), "zoom_out");
                return;
            }
            for (b of py.iter(self.buttons)) {
                if (py.bool(b.clicked(e))) {
                    self.on_action(b.name);
                    return;
                }
            }
            if (self.grid.collidepoint(e.pos) && !py.bool(self.custom_panel())) {
                for (k of py.range(py.len(self._ids))) {
                    if (py.bool(clicked(self.card_name(k), e))) {
                        self.sel = py.get(self._ids, k);
                        self.detail.scroll_t = 0.0;
                        return;
                    }
                }
            }
        }
    }

    update(dt) {
        const self = this;
        self.toast.update(dt);
        self.tabs.update(dt);
        self.sy_t = py.max(0.0, py.min(self.max_scroll(), self.sy_t));
        self.sy += (self.sy_t - self.sy) * py.min(1.0, dt * 14);
        if (py.abs(self.sy_t - self.sy) < 0.25) {
            self.sy = self.sy_t;
        }
        self.detail.update(dt);
    }

    draw_chrome(s) {
        const self = this;
        let gold_r;
        backdrop(s);
        pygame.draw.rect(s, [22, 24, 36], [0, 0, SCREEN_W, 76]);
        pygame.draw.line(s, LINE, [0, 76], [SCREEN_W, 76], 2);
        drawui(s, PAD, SCREEN_H - 62, 54, 40, "gridback", "<", undefined, undefined, undefined, 22, "btn_back");
        gold_r = gold_chip(s, SCREEN_W - PAD - 150, 21, self.g.player.gold);
        fit_text(s, self.title, PAD + 74, 38, gold_r.x - (PAD + 74) - 20, 26, WHITE, undefined, true, undefined, undefined, true);
        self.tabs.draw(s);
    }

    draw_grid(s, sub_fn, dim_fn = null, badge_fn = null) {
        const self = this;
        let a, c, fade, i, it, k, key, prev;
        shadow(s, py.bound(self, "back"), SHADOW_MARGIN, 18, 125, 6);
        panel(s, py.bound(self, "back"), CAT_BG, LINE, 16);
        if (py.bool(self.custom_panel())) {
            self.draw_custom(s);
            return;
        }
        if (!py.bool(self._ids)) {
            draw_text(s, "nothing in this category", self.back.centerx, self.back.centery, 17, DIM, true);
            return;
        }
        prev = s.get_clip();
        s.set_clip(self.grid);
        for ([k, key] of py.enumerate(self._ids)) {
            c = self.cell(k);
            if (c.bottom < self.grid.y - 4 || c.y > self.grid.bottom + 4) {
                continue;
            }
            it = self.entry(key);
            item_card(s, c, self.icon_for(key), py.get(it, "name"), sub_fn(key), undefined, py.eq(key, self.sel), py.bool(dim_fn) ? dim_fn(key) : false, py.bool(badge_fn) ? badge_fn(key) : null, it.get("star", 1), self.card_name(k), self.grid);
        }
        s.set_clip(prev);
        fade = new pygame.Surface([self.grid.w, CAT_MARGIN], pygame.SRCALPHA);
        for (i of py.range(CAT_MARGIN)) {
            a = py.int(255 * (1.0 - i / py.float(CAT_MARGIN)));
            fade.fill(py.add(CAT_BG, [a]), [0, i, self.grid.w, 1]);
        }
        if (self.sy > 0.5) {
            s.blit(fade, [self.grid.x, self.grid.y]);
        }
        if (self.sy < self.max_scroll() - 0.5) {
            s.blit(pygame.transform.flip(fade, false, true), [self.grid.x, self.grid.bottom - CAT_MARGIN]);
        }
        scrollbar(s, [self.back.right + 4, self.grid.y, 5, self.grid.h], self.grid.h / py.float(py.max(1, self.content_h())), py.bool(self.max_scroll()) ? self.sy / self.max_scroll() : 0.0);
    }

    draw_detail(s) {
        const self = this;
        let acts, avail, b, buf, by, d, en, i, key, label, used;
        d = self.detail_rect;
        shadow(s, d, SHADOW_MARGIN, 18, 125, 6);
        panel(s, d, [20, 22, 34], LINE, 14);
        acts = py.bool(self.sel) ? self.actions() : [];
        self.buttons = [];
        by = d.bottom - 10 - py.len(acts) * (self.act_h + 6);
        for ([i, [key, label, en]] of py.enumerate(acts)) {
            b = new Button(key, d.x + 10, by + i * (self.act_h + 6), d.w - 20, self.act_h, label, undefined, en, undefined, undefined, 15, undefined, undefined, "btn_action");
            b.draw(s);
            self.buttons.append(b);
        }
        // the scroll viewport shrinks to whatever the buttons leave behind
        avail = py.bool(acts) ? by - 6 - (d.y + 8) : d.h - 16;
        self.detail.rect.h = py.max(60, avail);
        if (!py.bool(self.sel)) {
            draw_text(s, "nothing selected", d.centerx, d.y + 60, 16, DIM, true);
            return;
        }
        buf = self.detail.begin();
        used = self.detail_body(buf, self.detail.rect.w - 28);
        self.detail.end(used);
        self.detail.blit(s);
    }

    star_head(buf, cx, y, star) {
        const self = this;
        if (star >= 5) {
            draw_text(buf, "SPECIAL", cx, y, 14, py.get(STAR_COL, 5), true);
        } else {
            draw_stars(buf, cx - star * 9, y, star, 7);
        }
        return y + 24;
    }

    item_detail_body(buf, w, key) {
        const self = this;
        let big, cx, have, it, k, sl, v, y;
        it = self.entry(key);
        cx = Math.floor(self.detail.rect.w / 2);
        big = pygame.transform.smoothscale(self.icon_for(key), [84, 84]);
        buf.blit(big, big.get_rect({center: [cx, 54]}));
        y = 104;
        y = wrap_text(buf, py.get(it, "name"), 14, y, w, 17, WHITE, 2, 3, true);
        y += 6;
        y = self.star_head(buf, cx, y, it.get("star", 1));
        draw_text(buf, TYPE_NAME.get(py.get(it, "type"), py.get(it, "type")).upper(), cx, y, 12, ACCENT2, true);
        y += 22;
        for ([k, v] of it.get("stats", py.dict()).items()) {
            draw_text(buf, I.stat_line(k, v), 14, y, 15, GOOD, undefined, undefined, undefined, undefined, undefined, w);
            y += 22;
        }
        y += 6;
        y = wrap_text(buf, it.get("desc", ""), 14, y, w, 14, GREY);
        y += 10;
        have = self.g.player.count(key);
        if (py.bool(have)) {
            draw_text(buf, py.fmt("Owned:  %d", have), 14, y, 15, ACCENT2);
            y += 24;
        }
        sl = self.g.player.slot_of(key);
        if (py.bool(sl)) {
            draw_text(buf, py.fmt("Equipped:  %s", py.get(SLOT_LABEL, sl)), 14, y, 15, ACCENT);
            y += 24;
        }
        return y;
    }
}
py.classattr(_GridScene, "COLS", 3);
py.classattr(_GridScene, "CW", 168);
py.classattr(_GridScene, "CH", 152);
py.classattr(_GridScene, "CGAP", 13);

// =================================================================
class ShopScene extends _GridScene {
    __init__(g) {
        const self = this;
        _GridScene.prototype.__init__.call(self, g, "SHOP", I.SHOP_CATEGORIES);
        self.toast.show("Materials buy and sell at the same price - gold and materials convert freely.");
    }

    is_mat_tab() {
        const self = this;
        return self.tabs.key === "material";
    }

    ids() {
        const self = this;
        let cat;
        cat = self.tabs.key;
        if (cat === "material") {
            return MAT.shop_ids();
        }
        return (() => { const __r = []; for (const i of py.iter(I.SHOP_STOCK)) if (cat === "all" || py.eq(py.get(I.get(i), "type"), cat)) __r.push(i); return __r; })();
    }

    price_of(key) {
        const self = this;
        if (py.bool(I.is_material(key))) {
            return MAT.price_of(key);
        }
        return py.get(I.get(key), "price");
    }

    sell_price(key) {
        const self = this;
        return py.int(self.price_of(key) * SELL_RATE);
    }

    _sub(key) {
        const self = this;
        let it, p;
        if (!py.bool(I.is_material(key))) {
            it = I.get(key);
            p = self.g.player;
            if (py.get(it, "type") !== "consumable" && (py.bool(p.count(key)) || py.bool(p.is_equipped(key)))) {
                return "OWNED";
            }
        }
        return "{:,}g".format(self.price_of(key));
    }

    _dim(key) {
        const self = this;
        return py.lt(self.g.player.gold, self.price_of(key));
    }

    _badge(key) {
        const self = this;
        let n;
        n = self.g.player.count(key);
        return py.bool(n) ? py.fmt("x%d", n) : null;
    }

    buy(qty = 1) {
        const self = this;
        let _, it, key, msg, n, p, price;
        key = self.sel;
        if (!py.bool(key)) {
            return;
        }
        it = I.lookup(key);
        p = self.g.player;
        price = self.price_of(key);
        if (!py.bool(I.is_material(key)) && py.get(it, "type") !== "consumable" && (py.bool(p.count(key)) || py.bool(p.is_equipped(key)))) {
            self.toast.show(py.fmt("You already own %s.", py.get(it, "name")), WARN);
            return;
        }
        n = 0;
        for (_ of py.range(qty)) {
            if (py.lt(p.gold, price)) {
                break;
            }
            p.gold -= price;
            p.add_item(key);
            n += 1;
        }
        if (n === 0) {
            self.toast.show(py.fmt("Not enough gold for %s.", py.get(it, "name")), BAD);
            return;
        }
        msg = py.fmt("Purchased %s x%d.", [py.get(it, "name"), n], true);
        if (py.contains(["weapon", "gear", "accessory"], py.get(it, "type"))) {
            p.equip(key);
            msg += "  Equipped.";
        }
        self.toast.show(msg, GOOD);
        self.g.save();
    }

    sell(qty = 1) {
        const self = this;
        let have, key, n, p, price;
        key = self.sel;
        p = self.g.player;
        if (!py.bool(key) || !py.bool(I.is_material(key))) {
            return;
        }
        have = p.count(key);
        if (have <= 0) {
            self.toast.show("You have none to sell.", WARN);
            return;
        }
        n = py.min(qty, have);
        price = self.sell_price(key);
        p.remove_item(key, n);
        p.gold += price * n;
        self.toast.show(py.fmt("Sold %s x%d for %sg.", [py.get(I.lookup(key), "name"), n, "{:,}".format(price * n)], true), GOOD);
        self.g.save();
        self.refresh();
    }

    actions() {
        const self = this;
        let have, it, key, label, mat, out, owned, p, price, stackable;
        key = self.sel;
        it = I.lookup(key);
        p = self.g.player;
        price = self.price_of(key);
        mat = I.is_material(key);
        stackable = py.or(mat, () => py.get(it, "type") === "consumable");
        owned = py.and(!py.bool(stackable), () => py.or(p.count(key), () => p.is_equipped(key)));
        label = py.bool(owned) ? "OWNED" : py.fmt("BUY   %sg", "{:,}".format(price));
        out = [["buy", label, py.ge(p.gold, price) && !py.bool(owned)]];
        if (py.bool(mat)) {
            have = p.count(key);
            out.append(["buy10", py.fmt("BUY x10   %sg", "{:,}".format(price * 10)), p.gold >= price * 10]);
            out.append(["sell", py.fmt("SELL   %sg", "{:,}".format(self.sell_price(key))), have > 0]);
            out.append(["sell10", py.fmt("SELL x10   %sg", "{:,}".format(self.sell_price(key) * 10)), have >= 10]);
        } else if (py.bool(stackable)) {
            out.append(["buy10", py.fmt("BUY x10   %sg", "{:,}".format(price * 10)), p.gold >= price * 10]);
            out.append(["inv", "OPEN INVENTORY", true]);
        } else {
            out.append(["inv", "OPEN INVENTORY", true]);
        }
        return out;
    }

    on_action(name) {
        const self = this;
        if (name === "buy") {
            self.buy(1);
        } else if (name === "buy10") {
            self.buy(10);
        } else if (name === "sell") {
            self.sell(1);
        } else if (name === "sell10") {
            self.sell(10);
        } else if (name === "inv") {
            self.g.goto(new InventoryScene(self.g));
        }
    }

    detail_body(buf, w) {
        const self = this;
        let fam, m, y;
        y = self.item_detail_body(buf, w, self.sel);
        if (py.bool(I.is_material(self.sel))) {
            m = MAT.get(self.sel);
            fam = MAT.FAMILIES.get(py.get(m, "family"));
            if (py.bool(fam)) {
                draw_text(buf, py.fmt("FAMILY:  %s", py.get(fam, 0)), 14, y, 13, ACCENT2, undefined, undefined, undefined, undefined, undefined, w);
                y += 22;
            }
            draw_text(buf, py.fmt("Sells for  %sg", "{:,}".format(self.sell_price(self.sel))), 14, y, 13, GOLD_COL);
            y += 22;
        }
        return y;
    }

    handle(e) {
        const self = this;
        if (py.eq(e.type, pygame.KEYDOWN) && py.contains([pygame.K_RETURN, pygame.K_KP_ENTER], e.key)) {
            self.buy(1);
            return;
        }
        _GridScene.prototype.handle.call(self, e);
    }

    draw(s) {
        const self = this;
        let box, i, pv, y;
        self.draw_chrome(s);
        self.draw_grid(s, py.bound(self, "_sub"), py.bound(self, "_dim"), py.bound(self, "_badge"));
        if (py.bool(self.is_mat_tab())) {
            box = pygame.Rect(PAD, self.tabs.bottom() + 12, TAB_W, 158);
            panel(s, box, [20, 22, 34], LINE, 10);
            draw_text(s, "MATERIAL PRICES", box.x + 12, box.y + 14, 12, ACCENT2, undefined, undefined, true);
            for (i of py.range(1, 6)) {
                y = box.y + 34 + (i - 1) * 20;
                draw_text(s, py.get(STAR_NAME, i), box.x + 12, y, 12, py.get(STAR_COL, i));
                pv = MAT.MATERIAL_PRICE_K * i ** 3;
                if (i >= 5) {
                    pv *= MAT.SPECIAL_MARKUP;
                }
                draw_text(s, "{:,}g".format(py.int(pv)), box.right - 12, y + 6, 12, GOLD_COL, undefined, true);
            }
            draw_text(s, "buy and sell are the same price", box.x + 12, box.bottom - 18, 11, DIM, undefined, undefined, undefined, undefined, undefined, box.w - 24);
        }
        self.draw_detail(s);
        self.toast.draw(s);
    }
}

// =================================================================
class InventoryScene extends _GridScene {
    __init__(g) {
        const self = this;
        self.pslot = null;
        self._last_click = [null, 0];
        self.slot_buttons = [];
        _GridScene.prototype.__init__.call(self, g, "INVENTORY", I.INV_CATEGORIES);
        self.pslot = "weapon";
        self.sel = g.player.weapon;
        self.toast.show("Click a slot to preview it. Double-click to jump.");
    }

    custom_panel() {
        const self = this;
        return self.tabs.key === "profile";
    }

    ids() {
        const self = this;
        if (self.tabs.key === "profile") {
            return [];
        }
        return self.g.player.owned(self.tabs.key);
    }

    _sub(key) {
        const self = this;
        let n, p;
        p = self.g.player;
        if (!py.bool(I.is_material(key)) && py.bool(p.is_equipped(key))) {
            return "EQUIPPED";
        }
        n = p.count(key);
        return py.bool(n) ? py.fmt("x%d", n) : "-";
    }

    _badge(key) {
        const self = this;
        return !py.bool(I.is_material(key)) && py.bool(self.g.player.is_equipped(key)) ? "E" : null;
    }

    // ---------- profile page ----------
    draw_custom(s) {
        const self = this;
        let a, b, bt, i, iid, left, lw, nm, p, picked, r, right, rows, sh, slot, st, star_w, v, y;
        p = self.g.player;
        b = self.grid;
        left = pygame.Rect(b.x, b.y, py.int(b.w * 0.46), b.h);
        draw_text(s, "PLAYER", left.x + 4, left.y + 6, 13, ACCENT2);
        rows = [["Level", py.str(p.level)], ["XP", py.fmt("%d / %d", [p.xp, p.xp_next], true)], ["HP", py.fmt("%d / %d", [p.hp, p.max_hp], true)], ["Base ATK", py.fmt("%d", p.base_atk)], ["Total ATK", py.fmt("%d", p.atk)], ["Base DEF", py.fmt("%d", p.base_dfn)], ["Total DEF", py.fmt("%d", p.dfn)], ["Crit", py.fmt("%d%%  (base %d%%)", [py.int(p.crit_bonus * 100), py.int(p.base_crit * 100)], true)], ["Time bonus", py.fmt("+%.1fs", p.time_bonus)], ["Gold bonus", py.fmt("+%d%%", py.int((p.gold_mult - 1) * 100))], ["XP bonus", py.fmt("+%d%%", py.int((p.xp_mult - 1) * 100))], ["Item drop", py.fmt("+%d%%", py.int(p.drop_bonus * 100))]];
        y = left.y + 30;
        for ([a, v] of py.iter(rows)) {
            lw = row_split(left.w - 12, v, 15);
            draw_text(s, a, left.x + 6, y, 14, GREY, undefined, undefined, undefined, undefined, undefined, lw);
            draw_text(s, v, left.right - 6, y + 7, 15, WHITE, undefined, true);
            y += 25;
        }
        bar(s, [left.x + 6, y + 4, left.w - 12, 12], p.xp / py.max(1, p.xp_next), XP_FG);
        right = pygame.Rect(left.right + 12, b.y, b.right - left.right - 12, b.h);
        draw_text(s, "EQUIPPED", right.x + 4, right.y + 6, 13, ACCENT2);
        self.slot_buttons = [];
        sh = 54;
        for ([i, slot] of py.enumerate(ALL_SLOTS)) {
            r = pygame.Rect(right.x + 4, right.y + 30 + i * (sh + 6), right.w - 8, sh);
            iid = py.getattr(p, slot, null);
            nm = py.bool(iid) ? py.get(I.get(iid), "name") : "- empty -";
            picked = py.eq(self.pslot, slot);
            bt = new Button(py.fmt("slot_%s", slot), r.x, r.y, r.w, r.h, "", undefined, undefined, undefined, undefined, undefined, undefined, picked, "btn_card");
            bt.draw(s);
            self.slot_buttons.append([slot, bt]);
            draw_text(s, py.get(SLOT_LABEL, slot), r.x + 12, r.y + 13, 12, GREY);
            st = py.bool(iid) ? I.get(iid).get("star", 1) : 0;
            star_w = st >= 5 ? 34 : st * 16 + 8;
            fit_text(s, nm, r.x + 12, r.y + 34, r.w - 24 - star_w, 15, py.bool(iid) ? WHITE : DIM, undefined, undefined, undefined, undefined, true);
            if (py.bool(iid)) {
                if (st >= 5) {
                    draw_text(s, "SP", r.right - 14, r.centery, 12, py.get(STAR_COL, 5), undefined, true);
                } else {
                    draw_stars(s, r.right - 14 - st * 16, r.centery, st, 6);
                }
            }
        }
    }

    handle(e) {
        const self = this;
        let bt, iid, last_slot, last_t, now, slot;
        if (py.bool(self.custom_panel()) && py.eq(e.type, pygame.MOUSEBUTTONUP) && e.button === 1) {
            for ([slot, bt] of py.iter(self.slot_buttons)) {
                if (!py.bool(bt.clicked(e))) {
                    continue;
                }
                iid = py.getattr(self.g.player, slot, null);
                now = pygame.time.get_ticks();
                [last_slot, last_t] = py.unpack(self._last_click, 2);
                if (py.eq(last_slot, slot) && now - last_t < DOUBLE_CLICK_MS) {
                    self.tabs.key = py.get(SLOT_TYPE, slot);
                    self.refresh();
                    if (py.bool(iid) && py.contains(self._ids, iid)) {
                        self.sel = iid;
                    }
                    self.detail.scroll_t = 0.0;
                    self._last_click = [null, 0];
                } else {
                    self.pslot = slot;
                    self.sel = iid;
                    self.detail.scroll_t = 0.0;
                    self._last_click = [slot, now];
                }
                return;
            }
        }
        _GridScene.prototype.handle.call(self, e);
    }

    // ---------- actions ----------
    use() {
        const self = this;
        let ef, got, it, key, p;
        key = self.sel;
        p = self.g.player;
        it = I.get(key);
        ef = it.get("effect", py.dict());
        if (p.count(key) <= 0) {
            return;
        }
        if (py.bool(ef.get("heal")) || py.bool(ef.get("fullheal"))) {
            if (py.ge(p.hp, p.max_hp)) {
                self.toast.show("Already at full HP.", WARN);
                return;
            }
            p.remove_item(key);
            got = p.heal(py.bool(ef.get("fullheal")) ? p.max_hp : py.get(ef, "heal"));
            self.toast.show(py.fmt("Recovered %d HP.", got), GOOD);
        } else if (py.bool(ef.get("prep"))) {
            p.remove_item(key);
            p.queue_prep(py.get(ef, "prep"), py.get(ef, "amount"));
            self.toast.show(py.fmt("%s prepared for your next battle.", py.get(it, "name")), GOOD);
        } else {
            self.toast.show("That one can only be used in battle.", WARN);
            return;
        }
        self.g.save();
        self.refresh();
    }

    actions() {
        const self = this;
        let ef, it, key, n, ok, out, p, sl, t;
        key = self.sel;
        p = self.g.player;
        if (py.bool(self.custom_panel())) {
            if (!py.bool(key)) {
                return [];
            }
            out = [];
            if (py.bool(self.pslot) && self.pslot !== "weapon") {
                out.append(["unequip", "UNEQUIP", true]);
            }
            out.append(["jump", py.fmt("VIEW ALL %s", TYPE_NAME.get(py.get(I.get(key), "type"), "").upper()), true]);
            out.append(["shop", "GO TO SHOP", true]);
            return out;
        }
        if (py.bool(I.is_material(key))) {
            return [["craft", "OPEN CRAFTING", true], ["shop", "GO TO SHOP", true]];
        }
        it = I.get(key);
        t = py.get(it, "type");
        out = [];
        if (t === "consumable") {
            ef = it.get("effect", py.dict());
            ok = py.bool(py.or(ef.get("heal"), () => py.or(ef.get("fullheal"), () => ef.get("prep"))));
            out.append(["use", py.bool(ok) ? "USE" : "BATTLE ONLY", ok]);
        } else if (t === "weapon") {
            out.append(["equip", "EQUIP", py.ne(p.weapon, key)]);
        } else if (t === "gear") {
            for ([n, sl] of py.enumerate(GEAR_SLOTS)) {
                out.append([py.fmt("eq_%s", sl), py.fmt("GEAR SLOT %d", n + 1), py.ne(py.getattr(p, sl), key)]);
            }
        } else {
            for ([n, sl] of py.enumerate(ACC_SLOTS)) {
                out.append([py.fmt("eq_%s", sl), py.fmt("ACCESSORY %d", n + 1), py.ne(py.getattr(p, sl), key)]);
            }
        }
        if (py.len(out) < 3) {
            out.append(["shop", "GO TO SHOP", true]);
        }
        return out;
    }

    on_action(name) {
        const self = this;
        let keep, nm, p, sl;
        p = self.g.player;
        if (name === "use") {
            self.use();
        } else if (name === "equip") {
            p.equip(self.sel);
            self.toast.show(py.fmt("Equipped %s.", py.get(I.get(self.sel), "name")), GOOD);
            self.g.save();
        } else if (name.startswith("eq_")) {
            sl = py.slice(name, 3);
            p.equip(self.sel, sl);
            self.toast.show(py.fmt("%s -> %s.", [py.get(I.get(self.sel), "name"), py.get(SLOT_LABEL, sl)], true), GOOD);
            self.g.save();
        } else if (name === "unequip") {
            nm = py.get(I.get(self.sel), "name");
            if (py.bool(p.unequip(self.pslot))) {
                self.toast.show(py.fmt("Unequipped %s.", nm), WARN);
                self.sel = null;
                self.g.save();
            }
        } else if (name === "jump") {
            self.tabs.key = SLOT_TYPE.get(self.pslot, py.get(I.get(self.sel), "type"));
            keep = self.sel;
            self.refresh();
            if (py.contains(self._ids, keep)) {
                self.sel = keep;
            }
            self.detail.scroll_t = 0.0;
        } else if (name === "shop") {
            self.g.goto(new ShopScene(self.g));
        } else if (name === "craft") {
            self.g.goto(new CraftScene(self.g));
        }
    }

    detail_body(buf, w) {
        const self = this;
        let c, cnt, fam, lw, m, mid, t, y;
        if (!py.bool(self.sel)) {
            return 0;
        }
        y = self.item_detail_body(buf, w, self.sel);
        if (py.bool(I.is_material(self.sel))) {
            m = MAT.get(self.sel);
            fam = MAT.FAMILIES.get(py.get(m, "family"));
            if (py.bool(fam)) {
                draw_text(buf, py.fmt("FAMILY:  %s", py.get(fam, 0)), 14, y, 13, ACCENT2, undefined, undefined, undefined, undefined, undefined, w);
                y += 22;
                for ([t, mid] of py.enumerate(py.get(fam, 1))) {
                    c = py.eq(mid, self.sel) ? ACCENT : GREY;
                    cnt = py.fmt("x%d", self.g.player.count(mid));
                    lw = row_split(w, cnt, 13);
                    draw_text(buf, py.fmt("%d*  %s", [t + 1, py.get(py.get(MAT.MATERIALS, mid), "name")], true), 14, y, 13, c, undefined, undefined, undefined, undefined, undefined, lw);
                    draw_text(buf, cnt, w + 8, y + 7, 13, c, undefined, true);
                    y += 19;
                }
            }
        }
        return y;
    }

    draw(s) {
        const self = this;
        let eq, i, iid, nm, p, slot, y;
        self.draw_chrome(s);
        self.draw_grid(s, py.bound(self, "_sub"), null, py.bound(self, "_badge"));
        if (!py.bool(self.custom_panel())) {
            p = self.g.player;
            eq = pygame.Rect(PAD, self.tabs.bottom() + 12, TAB_W, 178);
            panel(s, eq, [20, 22, 34], LINE, 10);
            draw_text(s, "EQUIPPED", eq.x + 12, eq.y + 14, 12, ACCENT2, undefined, undefined, true);
            for ([i, slot] of py.enumerate(ALL_SLOTS)) {
                y = eq.y + 28 + i * 24;
                iid = py.getattr(p, slot, null);
                draw_text(s, py.slice(py.get(SLOT_LABEL, slot), null, 9), eq.x + 12, y, 11, GREY);
                nm = py.bool(iid) ? py.get(I.get(iid), "name") : "-";
                fit_text(s, nm, eq.right - 12, y + 6, eq.w - 74, 11, py.bool(iid) ? WHITE : DIM, undefined, undefined, undefined, true);
            }
            draw_text(s, py.fmt("ATK %d  DEF %d  HP %d", [p.atk, p.dfn, p.max_hp], true), eq.x + 12, eq.bottom - 20, 12, ACCENT, undefined, undefined, undefined, undefined, undefined, eq.w - 24);
        }
        self.draw_detail(s);
        self.toast.draw(s);
    }
}

// =================================================================
class CraftScene extends _GridScene {
    __init__(g) {
        const self = this;
        _GridScene.prototype.__init__.call(self, g, "CRAFTING", CR.CATEGORIES);
        self.toast.show("Three of a tier makes one of the next.");
    }

    ids() {
        const self = this;
        return Array.from(py.iter(CR.by_cat(self.tabs.key)), (r) => py.get(r, "id"));
    }

    recipe(rid = null) {
        const self = this;
        return CR.get(py.or(rid, () => self.sel));
    }

    entry(rid) {
        const self = this;
        let r;
        r = CR.get(rid);
        return py.bool(r) ? I.lookup(py.get(r, "out")) : I._MISSING;
    }

    icon_for(rid) {
        const self = this;
        let r;
        r = CR.get(rid);
        return py.bool(r) ? icon(py.get(r, "out")) : icon("btn_default");
    }

    locked(rid) {
        const self = this;
        return !py.bool(CR.is_unlocked(self.g.records, CR.get(rid)));
    }

    _sub(rid) {
        const self = this;
        let r;
        if (py.bool(self.locked(rid))) {
            return "LOCKED";
        }
        r = CR.get(rid);
        return py.bool(CR.can_craft(self.g.player, r)) ? "READY" : "{:,}g".format(py.get(r, "gold"));
    }

    _dim(rid) {
        const self = this;
        return py.or(self.locked(rid), () => !py.bool(CR.can_craft(self.g.player, CR.get(rid))));
    }

    _badge(rid) {
        const self = this;
        let n, r;
        r = CR.get(rid);
        n = self.g.player.count(py.get(r, "out"));
        return py.bool(n) ? py.fmt("x%d", n) : null;
    }

    actions() {
        const self = this;
        let mb, ok, r;
        r = self.recipe();
        if (py.bool(self.locked(py.get(r, "id")))) {
            return [["none", "RECIPE LOCKED", false], ["inv", "OPEN INVENTORY", true]];
        }
        ok = CR.can_craft(self.g.player, r);
        mb = CR.max_batch(self.g.player, r);
        return [["craft", py.bool(ok) ? "CRAFT" : "MISSING MATERIALS", ok], ["craft5", "CRAFT x5", py.and(ok, () => mb >= 5)], ["inv", "OPEN INVENTORY", true]];
    }

    on_action(name) {
        const self = this;
        let _, made, r, times;
        if (name === "inv") {
            self.g.goto(new InventoryScene(self.g));
            return;
        }
        if (name === "none") {
            return;
        }
        r = self.recipe();
        if (py.bool(self.locked(py.get(r, "id")))) {
            self.toast.show("You have not unlocked this recipe yet.", WARN);
            return;
        }
        times = name === "craft5" ? 5 : 1;
        made = 0;
        for (_ of py.range(times)) {
            if (py.bool(CR.do_craft(self.g.player, r))) {
                made += py.get(r, "qty");
            }
        }
        if (py.bool(made)) {
            self.toast.show(py.fmt("Crafted %s x%d.", [py.get(I.lookup(py.get(r, "out")), "name"), made], true), GOOD);
            self.g.save();
            self.refresh();
        } else {
            self.toast.show("Missing materials or gold.", BAD);
        }
    }

    detail_body(buf, w) {
        const self = this;
        let big, cnt, col, cx, have, k, mid, nm, out, p, q, r, st, sz, v, y;
        r = self.recipe();
        p = self.g.player;
        out = I.lookup(py.get(r, "out"));
        cx = Math.floor(self.detail.rect.w / 2);
        big = pygame.transform.smoothscale(icon(py.get(r, "out")), [84, 84]);
        buf.blit(big, big.get_rect({center: [cx, 54]}));
        y = 104;
        nm = py.fmt("%s  x%d", [py.get(out, "name"), py.get(r, "qty")], true);
        sz = py.len(nm) <= 24 ? 17 : py.len(nm) <= 32 ? 14 : 12;
        draw_text(buf, nm, cx, y, sz, WHITE, true, undefined, undefined, true);
        y += 24;
        y = self.star_head(buf, cx, y, out.get("star", 1));
        if (py.bool(self.locked(py.get(r, "id")))) {
            st = entities.stage_by_id(py.get(r, "unlock"));
            draw_text(buf, py.fmt("LOCKED  -  clear %s", py.bool(st) ? py.get(st, "name") : "?"), 14, y, 13, WARN);
            y += 24;
        }
        if (py.bool(py.get(r, "note"))) {
            y = wrap_text(buf, py.get(r, "note"), 14, y, w, 13, GREY);
        }
        y += 8;
        draw_text(buf, "REQUIRES", 14, y, 13, ACCENT2);
        y += 22;
        for ([mid, q] of py.sorted(py.get(r, "need").items(), (t) => -I.lookup(py.get(t, 0)).get("star", 1), false)) {
            have = p.count(mid);
            col = have >= q ? GOOD : BAD;
            cnt = py.fmt("%d / %d", [have, q], true);
            draw_text(buf, py.get(I.lookup(mid), "name"), 14, y, 13, WHITE, undefined, undefined, undefined, undefined, undefined, row_split(w, cnt, 13));
            draw_text(buf, cnt, w + 8, y + 6, 13, col, undefined, true);
            y += 20;
        }
        y += 6;
        col = py.ge(p.gold, py.get(r, "gold")) ? GOOD : BAD;
        draw_text(buf, py.fmt("Gold cost:  %s", "{:,}".format(py.get(r, "gold"))), 14, y, 14, col);
        y += 24;
        draw_text(buf, py.fmt("Can make:  %d", CR.max_batch(p, r)), 14, y, 14, ACCENT2);
        y += 26;
        for ([k, v] of out.get("stats", py.dict()).items()) {
            draw_text(buf, I.stat_line(k, v), 14, y, 14, GOOD);
            y += 21;
        }
        y += 4;
        y = wrap_text(buf, out.get("desc", ""), 14, y, w, 13, GREY);
        return y + 12;
    }

    draw(s) {
        const self = this;
        let box, counts, i, mid, p, y;
        self.draw_chrome(s);
        self.draw_grid(s, py.bound(self, "_sub"), py.bound(self, "_dim"), py.bound(self, "_badge"));
        p = self.g.player;
        box = pygame.Rect(PAD, self.tabs.bottom() + 12, TAB_W, 164);
        panel(s, box, [20, 22, 34], LINE, 10);
        draw_text(s, "MATERIALS", box.x + 12, box.y + 14, 12, ACCENT2, undefined, undefined, true);
        counts = py.dict([[1, 0], [2, 0], [3, 0], [4, 0], [5, 0]]);
        for (mid of py.iter(p.materials())) {
            {
                const __o1 = counts, __k2 = py.get(py.get(MAT.MATERIALS, mid), "star");
                py.setitem(__o1, __k2, py.iadd(py.get(__o1, __k2), p.count(mid)));
            }
        }
        for (i of py.range(1, 6)) {
            y = box.y + 34 + (i - 1) * 24;
            draw_text(s, py.get(STAR_NAME, i), box.x + 12, y, 12, py.get(STAR_COL, i));
            draw_text(s, py.str(py.get(counts, i)), box.right - 12, y + 6, 13, WHITE, undefined, true);
        }
        self.draw_detail(s);
        self.toast.draw(s);
    }
}

// =================================================================
class BattleScene extends Scene {
    __init__(g, stage, diff_idx = 1, custom = null) {
        const self = this;
        self.g = g;
        self.stage = stage;
        self.diff_idx = diff_idx;
        self.custom = custom;
        self.b = new Battle(g, stage, diff_idx, custom);
    }

    intro_card() {
        // What the battle transition's title card shows.
        const self = this;
        let D, c, n;
        if (py.bool(self.b.practice)) {
            c = self.b.custom;
            return py.dict({kicker: "PRACTICE", col: ACCENT2, title: problems.practice_label(py.get(c, "kind")), sub: py.fmt("Level %d   -   %d questions", [py.get(c, "diff"), py.get(c, "count")], true)});
        }
        D = py.get(DIFFS, self.diff_idx);
        n = py.len(self.b.waves);
        return py.dict({kicker: "BATTLE START", col: py.get(D, "col"), title: py.get(self.stage, "name"), sub: py.fmt("%s   -   %d wave%s", [py.get(D, "name"), n, n === 1 ? "" : "s"], true)});
    }

    handle(e) {
        const self = this;
        self.b.handle(e);
    }

    update(dt) {
        const self = this;
        let D, g, gold, lv, mid, p, q, r, xp;
        if (self.b.update(dt) !== "done") {
            return;
        }
        [g, r, p] = [self.g, self.g.records, self.g.player];
        D = py.get(DIFFS, self.diff_idx);
        lv = 0;
        if (py.bool(self.b.practice)) {
            [gold, xp] = py.unpack(practice_reward(self.b.right_count, self.b.custom), 2);
            p.gold = py.iadd(p.gold, gold);
            lv = p.gain_xp(xp);
            r.gold_earned = py.iadd(r.gold_earned, gold);
            [self.b.gold_won, self.b.xp_won] = [gold, xp];
            self.b.drops = py.dict();
        } else if (self.b.result === "win") {
            r.battles += 1;
            r.wins += 1;
            py.setitem(r.clears, py.get(self.stage, "id"), r.clears.get(py.get(self.stage, "id"), 0) + 1);
            gold = py.int(py.mul(py.mul(self.b.gold_won, p.gold_mult), py.get(D, "gold")));
            p.gold = py.iadd(p.gold, gold);
            r.gold_earned = py.iadd(r.gold_earned, gold);
            self.b.gold_won = gold;
            self.b.xp_won = py.int(py.mul(py.mul(self.b.xp_won, p.xp_mult), py.get(D, "xp")));
            lv = p.gain_xp(self.b.xp_won);
            for ([mid, q] of self.b.drops.items()) {
                p.add_item(mid, q);
            }
        } else if (self.b.result === "fled") {
            r.fled += 1;
            self.b.gold_won = self.b.xp_won = 0;
            self.b.drops = py.dict();
        } else {
            r.battles += 1;
            r.losses += 1;
            p.hp = py.max(1, Math.floor(p.max_hp / 3));
            self.b.gold_won = self.b.xp_won = 0;
            self.b.drops = py.dict();
        }
        p.reset_battle_buffs();
        g.save();
        g.goto(new ResultScene(g, self.b, py.bound(self, "stage"), lv, py.bound(self, "diff_idx")), "fade_black");
    }

    draw(s) {
        const self = this;
        self.b.draw(s);
    }
}

// =================================================================
class ResultScene extends Scene {
    __init__(g, b, stage, levels, diff_idx = 1) {
        const self = this;
        let practice, rows, won;
        [self.g, self.b, self.stage, self.levels] = [g, b, stage, levels];
        self.diff_idx = diff_idx;
        won = b.result === "win";
        practice = py.getattr(b, "practice", false);
        rows = [];
        if (py.bool(practice)) {
            rows.append(py.dict({label: "GO AGAIN", img: "btn_row", action: () => g.goto(new PracticeScene(g, stage), "slide_back")}));
        } else {
            rows.append(py.dict({label: "RETRY STAGE", img: "btn_row", action: () => g.goto(new BattleScene(g, stage, diff_idx), "battle")}));
        }
        rows = py.iadd(rows, [py.dict({label: "STAGE SELECT", img: "btn_row", action: () => g.goto(new SelectionScene(g), "slide_back")}), py.dict({label: "CRAFT", img: "btn_craft", action: () => g.goto(new CraftScene(g), "zoom")}), py.dict({label: "SHOP", img: "btn_shop", action: () => g.goto(new ShopScene(g), "zoom")}), py.dict({label: "MAIN MENU", img: "btn_row", action: () => g.goto(new MenuScene(g), "slide_back")})]);
        self.menu = new MenuList(rows, PAD, 352, LEFT_W - 40, 44, 8, 18, SCREEN_H - 352 - 30);
        if (py.bool(practice)) {
            self.title = "SESSION OVER";
            self.col = ACCENT2;
        } else {
            self.title = py.bool(won) ? "VICTORY" : b.result === "fled" ? "ESCAPED" : "DEFEAT";
            self.col = py.bool(won) ? GOOD : b.result === "fled" ? ACCENT2 : BAD;
        }
    }

    handle(e) {
        const self = this;
        self.menu.handle(e);
    }

    update(dt) {
        const self = this;
        self.menu.update(dt);
    }

    draw(s) {
        const self = this;
        let D, a, acc, b, d, k, m, mid, practice, q, r, rec, rows, rp, sub, w, y;
        backdrop(s);
        practice = py.getattr(self.b, "practice", false);
        D = py.get(DIFFS, self.diff_idx);
        draw_text(s, self.title, PAD, 46, 52, self.col, undefined, undefined, undefined, true);
        sub = py.bool(practice) ? py.get(self.stage, "name") : py.fmt("%s   -   %s", [py.get(self.stage, "name"), py.get(D, "name")], true);
        draw_text(s, sub, PAD + 4, 106, 16, py.bool(practice) ? ACCENT2 : py.get(D, "col"));
        r = pygame.Rect(PAD, 138, LEFT_W - 40, 158);
        panel(s, r, PANEL, LINE);
        if (py.bool(practice)) {
            acc = self.b.right_count / py.float(py.max(1, self.b.asked)) * 100.0;
            rows = [["Answered", py.str(self.b.asked)], ["Correct", py.str(self.b.right_count)], ["Accuracy", py.fmt("%.0f%%", acc)], ["Gold earned", py.fmt("+%d", self.b.gold_won)], ["XP earned", py.fmt("+%d", self.b.xp_won)]];
        } else {
            rows = [["Gold earned", py.fmt("+%d", self.b.gold_won)], ["XP earned", py.fmt("+%d", self.b.xp_won)], ["Damage dealt", py.str(self.b.dmg_dealt)], ["Damage taken", py.str(self.b.dmg_taken)], ["Best streak", py.str(self.g.records.best_streak)]];
        }
        for ([k, [a, b]] of py.enumerate(rows)) {
            draw_text(s, a, r.x + 22, r.y + 16 + k * 27, 16, GREY);
            draw_text(s, b, r.right - 22, r.y + 24 + k * 27, 16, WHITE, undefined, true);
        }
        if (py.bool(self.levels)) {
            draw_text(s, py.fmt("LEVEL UP!  Current Lv.%d", self.g.player.level), PAD, 304, 18, ACCENT, undefined, undefined, undefined, true);
        }
        if (py.bool(self.b.drops)) {
            draw_text(s, "MATERIALS RECOVERED", PAD, 328, 13, ACCENT2);
        }
        self.menu.draw(s);
        rp = pygame.Rect(RIGHT_X, 56, RIGHT_W, SCREEN_H - 112);
        shadow(s, rp, 16, 16, 118);
        panel(s, rp, [20, 22, 34], LINE, 14);
        y = rp.y + 18;
        if (py.bool(self.b.drops)) {
            draw_text(s, "DROPS", rp.x + 20, y, 14, ACCENT2);
            y += 26;
            for ([mid, q] of py.sorted(self.b.drops.items(), (t) => -py.get(py.get(MAT.MATERIALS, py.get(t, 0)), "star"), false)) {
                m = py.get(MAT.MATERIALS, mid);
                s.blit(pygame.transform.smoothscale(icon(mid), [30, 30]), [rp.x + 20, y - 6]);
                draw_text(s, py.slice(py.get(m, "name"), null, 26), rp.x + 58, y + 8, 14, WHITE, undefined, undefined, true);
                draw_text(s, py.fmt("x%d", q), rp.right - 20, y + 8, 15, py.get(STAR_COL, py.get(m, "star")), undefined, true);
                y += 34;
            }
            y += 8;
        }
        draw_text(s, "THIS RUN", rp.x + 20, y, 14, ACCENT2);
        y += 26;
        rec = self.g.records;
        for (k of py.iter(KINDS)) {
            d = rec.kinds.get(k, py.dict({seen: 0, correct: 0}));
            if (py.get(d, "seen") === 0 || y > rp.bottom - 56) {
                continue;
            }
            draw_text(s, py.get(KIND_LABEL, k), rp.x + 20, y, 13, WHITE, undefined, undefined, undefined, undefined, undefined, 148);
            bar(s, [rp.x + 176, y + 1, 140, 10], py.get(d, "correct") / py.get(d, "seen"), GOOD);
            draw_text(s, py.fmt("%.0f%%", py.get(d, "correct") / py.get(d, "seen") * 100), rp.right - 20, y + 6, 12, GREY, undefined, true);
            y += 23;
        }
        w = rec.weakest();
        if (py.bool(w)) {
            draw_text(s, py.fmt("Weakest: %s", w), rp.x + 20, rp.bottom - 34, 15, WARN);
        }
    }
}

// =================================================================
class RecordsScene extends Scene {
    __init__(g) {
        const self = this;
        self.g = g;
    }

    handle(e) {
        const self = this;
        if (py.eq(e.type, pygame.KEYDOWN) && py.contains([pygame.K_ESCAPE, pygame.K_RETURN], e.key) || py.bool(clicked("recback", e))) {
            self.g.goto(new MenuScene(self.g), "zoom_out");
        }
    }

    draw(s) {
        const self = this;
        let a, b, c, cols, colw, dd, k, kind, left, p, per, r, row, rows, rp, w, x, y;
        backdrop(s, "RECORDS", "every problem you have ever seen");
        [r, p] = [self.g.records, self.g.player];
        left = pygame.Rect(PAD, 100, LEFT_W - 30, 372);
        panel(s, left, PANEL, LINE);
        rows = [["Battles", r.battles], ["Wins", r.wins], ["Losses", r.losses], ["Fled", r.fled], ["Win rate", py.fmt("%.0f%%", r.win_rate())], ["Problems", py.fmt("%d / %d", [r.correct, r.seen], true)], ["Accuracy", py.fmt("%.1f%%", r.acc())], ["Avg time", py.fmt("%.2fs", r.avg_time())], ["Fastest", py.bool(r.fastest) ? py.fmt("%.2fs", r.fastest) : "-"], ["Best streak", r.best_streak], ["Best combo", r.best_combo], ["Damage dealt", r.damage_dealt], ["Damage taken", r.damage_taken], ["Gold earned", r.gold_earned]];
        for ([k, [a, b]] of py.enumerate(rows)) {
            draw_text(s, a, left.x + 20, left.y + 14 + k * 25, 16, GREY);
            draw_text(s, py.str(b), left.right - 20, left.y + 22 + k * 25, 16, WHITE, undefined, true);
        }
        draw_text(s, py.fmt("Lv.%d    %d XP to next", [p.level, p.xp_next - p.xp], true), PAD, 484, 16, GREY);
        bar(s, [PAD, 508, LEFT_W - 30, 14], p.xp / py.max(1, p.xp_next), XP_FG);
        rp = pygame.Rect(RIGHT_X, 100, RIGHT_W, 436);
        panel(s, rp, PANEL, LINE);
        draw_text(s, "SKILL BREAKDOWN", rp.x + 20, rp.y + 12, 15, ACCENT2);
        cols = 3;
        colw = Math.floor((rp.w - 40) / cols);
        per = Math.floor((py.len(KINDS) + cols - 1) / cols);
        for ([k, kind] of py.enumerate(KINDS)) {
            [c, row] = py.unpack(py.divmod(k, per), 2);
            x = rp.x + 20 + c * colw;
            y = rp.y + 40 + row * 33;
            if (y > rp.bottom - 24) {
                continue;
            }
            dd = r.kinds.get(kind, py.dict({seen: 0, correct: 0}));
            draw_text(s, py.slice(py.get(KIND_LABEL, kind), null, 17), x, y, 12, WHITE);
            bar(s, [x, y + 15, colw - 26, 8], py.bool(py.get(dd, "seen")) ? py.get(dd, "correct") / py.get(dd, "seen") : 0, GOOD);
            draw_text(s, py.str(py.get(dd, "seen")), x + colw - 26, y + 6, 10, DIM, undefined, true);
        }
        w = r.weakest();
        if (py.bool(w)) {
            draw_text(s, py.fmt("Focus next on:  %s", w), RIGHT_X, 548, 17, WARN);
        }
        drawui(s, PAD, 18, 150, 44, "recback", "< BACK", undefined, undefined, undefined, 17, "btn_back");
    }
}

// =================================================================
class SettingsScene extends Scene {
    __init__(g) {
        const self = this;
        self.g = g;
        self.toast = new Toast();
        self.editing = false;
        self.field = new TextInput([PAD, 0, LEFT_W - 40, 52], 14, 24, "alpha");
        self.field.text = g.player.name;
        self.build();
    }

    build() {
        const self = this;
        let g;
        g = self.g;
        self.menu = new MenuList([py.dict({label: "Player name", note: g.player.name, action: py.bound(self, "edit_name")}), py.dict({label: "Global time scale", note: py.get(self.LABELS, g.time_scale), action: py.bound(self, "cycle_time")}), py.dict({label: "Multiple choice", note: py.get(self.MCL, g.mc_chance), action: py.bound(self, "cycle_mc")}), py.dict({label: "Transitions", note: self.TRL.get(g.trans_scale, "SMOOTH"), action: py.bound(self, "cycle_trans")}), py.dict({label: "Restore HP to full", note: "free, between battles", action: py.bound(self, "rest")}), py.dict({label: "ERASE SAVE", note: "cannot be undone", action: py.bound(self, "erase")}), py.dict({label: "< BACK", img: "btn_back", action: () => g.goto(new MenuScene(g), "zoom_out")})], PAD, 120, LEFT_W - 40, 50, 10, undefined, SCREEN_H - 120 - 60);
    }

    edit_name() {
        const self = this;
        self.editing = true;
        self.field.text = self.g.player.name;
        self.toast.show("Type a new name. Enter confirms, Esc cancels.", ACCENT);
        if (pygame.touchMode) {
            // no keyboard on a phone: ask with the browser's own text box
            const nm = window.prompt("Player name", self.g.player.name);
            if (nm === null) {
                pygame.__events.push({ type: pygame.KEYDOWN, key: pygame.K_ESCAPE, unicode: "\x1b", mod: 0 });
            } else {
                self.field.text = nm.slice(0, self.field.maxlen);
                pygame.__events.push({ type: pygame.KEYDOWN, key: pygame.K_RETURN, unicode: "\r", mod: 0 });
            }
        }
    }

    cycle_time() {
        const self = this;
        let i;
        i = self.ORDER.index(self.g.time_scale);
        self.g.time_scale = py.get(self.ORDER, py.mod(i + 1, py.len(self.ORDER)));
        self.g.save();
        self.build();
    }

    cycle_mc() {
        const self = this;
        let i;
        i = self.MCO.index(self.g.mc_chance);
        self.g.mc_chance = py.get(self.MCO, py.mod(i + 1, py.len(self.MCO)));
        problems.MC_CHANCE = self.g.mc_chance;
        self.g.save();
        self.build();
    }

    cycle_trans() {
        const self = this;
        let i;
        i = py.contains(self.TRO, self.g.trans_scale) ? self.TRO.index(self.g.trans_scale) : 0;
        self.g.trans_scale = py.get(self.TRO, py.mod(i + 1, py.len(self.TRO)));
        self.g.save();
        self.build();
    }

    rest() {
        const self = this;
        self.g.player.full_heal();
        self.toast.show("HP restored.", GOOD);
        self.g.save();
    }

    erase() {
        const self = this;
        wipe_save();
        self.g.player = new Player();
        self.g.records = new Records();
        self.toast.show("Save erased. Fresh start.", WARN);
        self.build();
    }

    handle(e) {
        const self = this;
        let nm, r;
        if (py.bool(self.editing)) {
            r = self.field.handle(e);
            if (r === "submit") {
                nm = py.or(self.field.text.strip(), () => "Solver");
                self.g.player.name = nm;
                self.editing = false;
                self.toast.show(py.fmt("Name set to %s.", nm), GOOD);
                self.g.save();
                self.build();
            } else if (r === "cancel") {
                self.editing = false;
            }
            return;
        }
        if (py.eq(e.type, pygame.KEYDOWN) && py.eq(e.key, pygame.K_ESCAPE)) {
            self.g.goto(new MenuScene(self.g), "zoom_out");
        } else {
            self.menu.handle(e);
        }
    }

    update(dt) {
        const self = this;
        self.field.update(dt);
        self.menu.update(dt);
        self.toast.update(dt);
    }

    draw(s) {
        const self = this;
        let a, b, i, info, p, rp;
        backdrop(s, "SETTINGS", "tune the pressure to match the day");
        self.menu.draw(s);
        rp = pygame.Rect(RIGHT_X, 100, RIGHT_W, SCREEN_H - 170);
        shadow(s, rp, 16, 16, 118);
        panel(s, rp, [20, 22, 34], LINE, 14);
        if (py.bool(self.editing)) {
            draw_text(s, "ENTER YOUR NAME", rp.x + 20, rp.y + 24, 15, ACCENT2);
            self.field.rect.topleft = [rp.x + 20, rp.y + 56];
            self.field.rect.w = rp.w - 40;
            self.field.draw(s, "Solver");
            draw_text(s, "letters, numbers, spaces  -  14 max", rp.x + 20, rp.y + 124, 14, DIM);
        } else {
            draw_text(s, "CURRENT PROFILE", rp.x + 20, rp.y + 24, 15, ACCENT2);
            p = self.g.player;
            info = [["Name", p.name], ["Level", p.level], ["Weapon", py.get(I.get(p.weapon), "name")], ["Gear 1", py.get(I.get(p.gear1), "name")], ["Gear 2", py.get(I.get(p.gear2), "name")], ["Accessory 1", py.bool(p.acc1) ? py.get(I.get(p.acc1), "name") : "-"], ["Accessory 2", py.bool(p.acc2) ? py.get(I.get(p.acc2), "name") : "-"], ["Accessory 3", py.bool(p.acc3) ? py.get(I.get(p.acc3), "name") : "-"], ["Time bonus", py.fmt("+%.1fs", p.time_bonus)], ["Materials held", p.material_count()], ["Prep buffs", py.or(", ".join(Array.from(py.iter(p.pending), (b) => py.get(b, "kind"))), () => "none")]];
            for ([i, [a, b]] of py.enumerate(info)) {
                draw_text(s, a, rp.x + 20, rp.y + 58 + i * 30, 13, GREY);
                draw_text(s, py.str(b), rp.x + 20, rp.y + 73 + i * 30, 16, WHITE);
            }
            wrap_text(s, "Global time scale multiplies every clock on top of the per-stage difficulty you pick in stage select.", rp.x + 20, rp.bottom - 72, rp.w - 40, 14, DIM);
        }
        self.toast.draw(s);
    }
}
py.classattr(SettingsScene, "LABELS", py.dict([[0.8, "HARD  (less time)"], [1.0, "NORMAL"], [1.3, "RELAXED  (more time)"]]));
py.classattr(SettingsScene, "ORDER", [0.8, 1.0, 1.3]);
py.classattr(SettingsScene, "MCL", py.dict([[0.0, "OFF"], [0.22, "SOMETIMES"], [0.45, "OFTEN"]]));
py.classattr(SettingsScene, "MCO", [0.0, 0.22, 0.45]);
py.classattr(SettingsScene, "TRL", py.dict([[1.0, "SMOOTH"], [0.55, "FAST"], [0.0, "OFF"]]));
py.classattr(SettingsScene, "TRO", [1.0, 0.55, 0.0]);

// =================================================================
function fmt_secs(t) {
    // 17 -> '17s', 4.5 -> '4.5s', 150 -> '2m 30s' (rounded to read well).
    let h, m, sec, step, v;
    if (t < 10) {
        v = py.round(t * 2) / 2.0;
        return py.fmt("%.1fs", v).replaceAll(".0s", "s");
    }
    if (t < 60) {
        return py.fmt("%ds", py.round(t));
    }
    if (t >= 3600) {
        [h, m] = py.unpack(py.divmod(py.int(py.round(t / 60.0)), 60), 2);
        return m === 0 ? py.fmt("%dh", h) : py.fmt("%dh %02dm", [h, m], true);
    }
    step = t < 180 ? 5 : t < 600 ? 15 : 30;
    [m, sec] = py.unpack(py.divmod(py.int(py.round(t / py.float(step)) * step), 60), 2);
    return sec === 0 ? py.fmt("%dm", m) : py.fmt("%dm %02ds", [m, sec], true);
}

class PracticeScene extends Scene {
    /*
     * Seaside Hotel (Game Bar, Night) - custom drill setup.
     * Four dropdowns (type, difficulty, count, clock) and a START button.
     * The clock choices are worked out from the chosen type's usual clock.
     *
     */
    __init__(g, stage) {
        const self = this;
        let cfg, w, y;
        self.g = g;
        self.stage = stage;
        self.toast = new Toast();
        self.art = load_image(py.fmt("%s/%s.png", [PREVIEW_DIR, py.or(py.get(stage, "zone"), () => py.get(stage, "id"))], true), [RIGHT_W - 28, 200], py.get(stage, "name"), [34, 28, 56]);
        cfg = problems.practice_cfg(g.practice);
        w = LEFT_W - 40;
        y = py.range(4).map((k) => self.FIELD_Y + k * self.FIELD_STEP);
        self.dd_kind = new Dropdown([PAD, py.get(y, 0), w, self.FIELD_H], [], py.get(cfg, "kind"), undefined, 12);
        self.dd_diff = new Dropdown([PAD, py.get(y, 1), w, self.FIELD_H], [], py.get(cfg, "diff"), undefined, 11);
        self.dd_count = new Dropdown([PAD, py.get(y, 2), w, self.FIELD_H], [], py.get(cfg, "count"));
        self.dd_time = new Dropdown([PAD, py.get(y, 3), w, self.FIELD_H], [], py.get(cfg, "tmul"));
        if (!py.contains(PRACTICE_COUNTS, py.get(cfg, "count"))) {
            self.dd_count.value = py.mink(PRACTICE_COUNTS, (n) => py.abs(n - py.get(cfg, "count")), undefined);
        }
        self.fields = [["QUESTION TYPE", self.dd_kind], ["DIFFICULTY", self.dd_diff], ["QUESTIONS", self.dd_count], ["TIME PER QUESTION", self.dd_time]];
        self.focus = 0;
        self.start_y = py.add(py.get(y, 3), self.FIELD_H) + 30;
        self.refresh();
    }

    // ---- current settings ----------------------------------------
    get kind() {
        const self = this;
        return self.dd_kind.value;
    }

    get diff() {
        const self = this;
        return self.dd_diff.value;
    }

    get count() {
        const self = this;
        return self.dd_count.value;
    }

    get tmul() {
        const self = this;
        return self.dd_time.value;
    }

    cfg() {
        const self = this;
        return py.dict({kind: self.kind, diff: self.diff, count: py.bound(self, "count"), tmul: self.tmul});
    }

    std(kind = null) {
        const self = this;
        return problems.std_time(py.or(kind, () => self.kind), self.diff);
    }

    clock_text() {
        const self = this;
        let st;
        if (!py.bool(self.tmul)) {
            return "no limit";
        }
        st = self.std();
        if (st == null) {
            return py.fmt("x%g the usual clock", self.tmul);
        }
        return py.fmt("%s each", fmt_secs(py.max(1.5, py.mul(st, self.tmul))));
    }

    total_text(n) {
        const self = this;
        let st;
        st = self.std();
        if (!py.bool(self.tmul) || st == null) {
            return "";
        }
        return py.fmt("up to %s", fmt_secs(n * py.max(1.5, py.mul(st, self.tmul))));
    }

    tier(lv) {
        const self = this;
        return py.next((() => { const __r = []; for (const [top, name] of py.iter(self.TIERS)) if (py.le(lv, top)) __r.push(name); return __r; })());
    }

    // ---- rows (rebuilt whenever anything changes) ------------------
    refresh() {
        const self = this;
        let _, diffs, k, kinds, ks, lv, m, note, st, sums, times, title;
        kinds = [[problems.MIX, problems.practice_label(problems.MIX), py.fmt("%d types", py.len(KINDS))], [null, "Quick drills"]];
        for ([k, , _] of py.iter(problems.DRILLS)) {
            kinds.append([k, problems.practice_label(k), "~" + fmt_secs(self.std(k))]);
        }
        for ([title, ks] of py.iter(problems.KIND_GROUPS)) {
            kinds.append([null, title]);
            for (k of py.iter(ks)) {
                kinds.append([k, py.get(KIND_LABEL, k), "~" + fmt_secs(self.std(k))]);
            }
        }
        self.dd_kind.set_rows(kinds);
        sums = py.contains(problems.DRILL_OP, self.kind) || self.kind === "arith";
        diffs = [[null, "Stage range"]];
        for (lv of py.range(1, problems.MAXD + 1)) {
            if (lv === problems.STAGE_MAXD + 1) {
                diffs.append([null, "Practice only"]);
            }
            note = self.tier(lv);
            if (py.bool(sums)) {
                note = "up to {:,}".format(py.get(ARITH_HI, lv));
            } else if (lv >= problems.FRACD) {
                note += ", fractions";
            }
            diffs.append([lv, py.fmt("Level %d", lv), note]);
        }
        self.dd_diff.set_rows(diffs);
        self.dd_count.set_rows(Array.from(py.iter(PRACTICE_COUNTS), (n) => [n, py.fmt("%d questions", n), self.total_text(n)]));
        st = self.std();
        times = [];
        for (m of py.iter(problems.PRACTICE_TMULS)) {
            if (!py.bool(m)) {
                times.append([0, "No time limit", "pays the least"]);
            } else if (st == null) {
                times.append([m, m === 1 ? "Usual clock" : py.fmt("x%g the usual clock", m), "varies by type"]);
            } else {
                times.append([m, fmt_secs(py.max(1.5, py.mul(st, m))), m === 1 ? "usual" : py.fmt("x%g", m)]);
            }
        }
        self.dd_time.set_rows(times);
    }

    // ---- actions ---------------------------------------------------
    open_dd() {
        const self = this;
        return py.next((() => { const __r = []; for (const [_, dd] of py.iter(self.fields)) if (py.bool(dd.open)) __r.push(dd); return __r; })(), null);
    }

    save_cfg() {
        const self = this;
        self.g.practice = self.cfg();
        self.g.save();
    }

    start() {
        const self = this;
        self.save_cfg();
        self.g.goto(new BattleScene(self.g, py.bound(self, "stage"), 1, self.cfg()), "battle");
    }

    back() {
        const self = this;
        self.save_cfg();
        self.g.goto(new SelectionScene(self.g), "slide_back");
    }

    handle(e) {
        const self = this;
        let _, dd, k;
        dd = self.open_dd();
        if (dd != null) {
            // an open list is modal
            if (dd.handle(e) === "changed") {
                self.refresh();
            }
            return;
        }
        for ([k, [_, dd]] of py.enumerate(self.fields)) {
            if (py.bool(dd.handle(e))) {
                self.focus = k;
                return;
            }
        }
        if (py.eq(e.type, pygame.MOUSEMOTION)) {
            for ([k, [_, dd]] of py.enumerate(self.fields)) {
                if (dd.rect.collidepoint(e.pos)) {
                    self.focus = k;
                }
            }
        } else if (py.eq(e.type, pygame.MOUSEBUTTONUP) && e.button === 1) {
            if (py.bool(clicked("prstart", e))) {
                self.start();
            } else if (py.bool(clicked("prback", e))) {
                self.back();
            }
        } else if (py.eq(e.type, pygame.KEYDOWN)) {
            dd = py.get(py.get(self.fields, self.focus), 1);
            if (py.eq(e.key, pygame.K_ESCAPE)) {
                self.back();
            } else if (py.contains([pygame.K_RETURN, pygame.K_KP_ENTER], e.key)) {
                self.start();
            } else if (py.contains([pygame.K_UP, pygame.K_w], e.key)) {
                self.focus = py.mod(self.focus - 1, py.len(self.fields));
            } else if (py.contains([pygame.K_DOWN, pygame.K_s, pygame.K_TAB], e.key)) {
                self.focus = py.mod(self.focus + 1, py.len(self.fields));
            } else if (py.contains([pygame.K_LEFT, pygame.K_a], e.key)) {
                if (py.bool(dd.step(-1))) {
                    self.refresh();
                }
            } else if (py.contains([pygame.K_RIGHT, pygame.K_d], e.key)) {
                if (py.bool(dd.step(1))) {
                    self.refresh();
                }
            } else if (py.eq(e.key, pygame.K_SPACE)) {
                dd.open_list();
            }
        }
    }

    update(dt) {
        const self = this;
        let _, dd;
        for ([_, dd] of py.iter(self.fields)) {
            dd.update(dt);
        }
        self.toast.update(dt);
    }

    draw(s) {
        const self = this;
        let a, b, blurb, dd, k, label, lv_note, rows, rp, title, tot, tw, tx, y;
        backdrop(s, "PRACTICE  -  GAME BAR, NIGHT", "pick anything to drill, then press START (or Enter)");
        for ([k, [label, dd]] of py.enumerate(self.fields)) {
            dd.focus = py.eq(k, self.focus);
            draw_text(s, label, PAD + 2, dd.rect.y - 19, 12, py.bool(dd.focus) ? ACCENT2 : DIM);
            dd.draw(s);
        }
        new Button("prstart", PAD, self.start_y, LEFT_W - 40, 56, "START  >", undefined, undefined, undefined, undefined, 22, GOOD, undefined, "btn_begin").draw(s);
        draw_text(s, "arrows: pick and change   -   space: open list   -   Esc: back", PAD + 2, self.start_y + 70, 12, DIM, undefined, undefined, undefined, undefined, undefined, LEFT_W - 40);
        drawui(s, PAD, 18, 150, 44, "prback", "< BACK", undefined, undefined, undefined, 17, "btn_back");
        rp = pygame.Rect(RIGHT_X, 56, RIGHT_W, SCREEN_H - 112);
        shadow(s, rp, 16, 16, 118);
        panel(s, rp, [20, 22, 34], LINE, 14);
        s.blit(self.art, [rp.x + 14, rp.y + 14]);
        [tx, tw] = [rp.x + 18, rp.w - 36];
        y = rp.y + 226;
        title = problems.practice_label(self.kind);
        fit_text(s, title, tx, y + 12, tw, 22, WHITE, undefined, true, undefined, undefined, true);
        y += 30;
        if (py.eq(self.kind, problems.MIX)) {
            blurb = py.fmt("A random type every question, from all %d.", py.len(KINDS));
        } else if (py.contains(problems.DRILL_OP, self.kind)) {
            blurb = "Plain sums at speed. Numbers grow with the level.";
        } else {
            blurb = py.fmt("Trains %s.", py.get(KIND_BLURB, self.kind));
        }
        y = wrap_text(s, blurb, tx, y, tw, 14, ACCENT2, undefined, 2);
        y += 4;
        y = wrap_text(s, "The Game Console has one bar per question. Each correct answer knocks one off; a wrong one costs you 3 HP. Questions follow each other with no button presses. Esc ends early.", tx, y, tw, 13, GREY, undefined, 4);
        y += 8;
        lv_note = self.tier(self.diff);
        rows = [["Difficulty", py.fmt("Level %d of %d   (%s)", [self.diff, problems.MAXD, lv_note], true)], ["Questions", py.str(py.bound(self, "count"))], ["Clock", self.clock_text()]];
        tot = self.total_text(py.bound(self, "count"));
        if (py.bool(tot)) {
            rows.append(["Session", tot]);
        }
        for ([a, b] of py.iter(rows)) {
            if (y > rp.bottom - 56) {
                break;
            }
            draw_text(s, a, tx, y, 13, GREY);
            draw_text(s, b, rp.right - 18, y + 7, 15, WHITE, undefined, true, undefined, undefined, undefined, tw - 90);
            y += 24;
        }
        draw_text(s, "Gold and XP only. No materials, and it never counts as a clear.", tx, rp.bottom - 30, 13, WARN, undefined, undefined, undefined, undefined, undefined, tw);
        dd = self.open_dd();
        if (dd != null) {
            dd.draw_overlay(s);
        }
        self.toast.draw(s);
    }
}
py.classattr(PracticeScene, "FIELD_Y", 112);
py.classattr(PracticeScene, "FIELD_STEP", 78);
py.classattr(PracticeScene, "FIELD_H", 46);
py.classattr(PracticeScene, "TIERS", [[3, "warm-up"], [6, "easy"], [9, "steady"], [12, "hard"], [15, "master"], [20, "beyond master"]]);
});
