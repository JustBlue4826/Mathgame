// ============================================================
// battle.js -- ported from battle.py
// ============================================================
defineModule("battle", function (__M) {
"use strict";
const keypad = requireModule("keypad");
let load_anim, load_image, font, panel, bar, draw_text, wrap_text, wrap_center, wrap_lines, block_height, fit_text, draw_matrix, Button, TextInput, ChoiceRow, FloatText, MenuList, clicked, _register, problems, entities, MAT, I, ease_in, ease_out, BOX, ANSWER_Y, SOLO_X, DUO_X, PLAYER_ANCHOR, OP_MULT, UNTIMED, ACCENT, ACCENT2, BAD, BG_DIR, DIFFS, DIM, DUEL_COL, ENTITY_DIR, EN_HP_FG, FX_DIR, GOOD, GREY, HP_FG, LINE, SCREEN_H, SCREEN_W, WARN, WHITE;
py.exports(__M, {
    load_anim: [() => load_anim, (v) => { load_anim = v; }],
    load_image: [() => load_image, (v) => { load_image = v; }],
    font: [() => font, (v) => { font = v; }],
    panel: [() => panel, (v) => { panel = v; }],
    bar: [() => bar, (v) => { bar = v; }],
    draw_text: [() => draw_text, (v) => { draw_text = v; }],
    wrap_text: [() => wrap_text, (v) => { wrap_text = v; }],
    wrap_center: [() => wrap_center, (v) => { wrap_center = v; }],
    wrap_lines: [() => wrap_lines, (v) => { wrap_lines = v; }],
    block_height: [() => block_height, (v) => { block_height = v; }],
    fit_text: [() => fit_text, (v) => { fit_text = v; }],
    draw_matrix: [() => draw_matrix, (v) => { draw_matrix = v; }],
    Button: [() => Button, (v) => { Button = v; }],
    TextInput: [() => TextInput, (v) => { TextInput = v; }],
    ChoiceRow: [() => ChoiceRow, (v) => { ChoiceRow = v; }],
    FloatText: [() => FloatText, (v) => { FloatText = v; }],
    MenuList: [() => MenuList, (v) => { MenuList = v; }],
    clicked: [() => clicked, (v) => { clicked = v; }],
    _register: [() => _register, (v) => { _register = v; }],
    problems: [() => problems, (v) => { problems = v; }],
    entities: [() => entities, (v) => { entities = v; }],
    MAT: [() => MAT, (v) => { MAT = v; }],
    I: [() => I, (v) => { I = v; }],
    ease_in: [() => ease_in, (v) => { ease_in = v; }],
    ease_out: [() => ease_out, (v) => { ease_out = v; }],
    BOX: [() => BOX, (v) => { BOX = v; }],
    ANSWER_Y: [() => ANSWER_Y, (v) => { ANSWER_Y = v; }],
    SOLO_X: [() => SOLO_X, (v) => { SOLO_X = v; }],
    DUO_X: [() => DUO_X, (v) => { DUO_X = v; }],
    PLAYER_ANCHOR: [() => PLAYER_ANCHOR, (v) => { PLAYER_ANCHOR = v; }],
    OP_MULT: [() => OP_MULT, (v) => { OP_MULT = v; }],
    UNTIMED: [() => UNTIMED, (v) => { UNTIMED = v; }],
    practice_reward: [() => practice_reward, null],
    Beam: [() => Beam, null],
    Battle: [() => Battle, null],
    ACCENT: [() => ACCENT, (v) => { ACCENT = v; }],
    ACCENT2: [() => ACCENT2, (v) => { ACCENT2 = v; }],
    BAD: [() => BAD, (v) => { BAD = v; }],
    BG_DIR: [() => BG_DIR, (v) => { BG_DIR = v; }],
    DIFFS: [() => DIFFS, (v) => { DIFFS = v; }],
    DIM: [() => DIM, (v) => { DIM = v; }],
    DUEL_COL: [() => DUEL_COL, (v) => { DUEL_COL = v; }],
    ENTITY_DIR: [() => ENTITY_DIR, (v) => { ENTITY_DIR = v; }],
    EN_HP_FG: [() => EN_HP_FG, (v) => { EN_HP_FG = v; }],
    FX_DIR: [() => FX_DIR, (v) => { FX_DIR = v; }],
    GOOD: [() => GOOD, (v) => { GOOD = v; }],
    GREY: [() => GREY, (v) => { GREY = v; }],
    HP_FG: [() => HP_FG, (v) => { HP_FG = v; }],
    LINE: [() => LINE, (v) => { LINE = v; }],
    SCREEN_H: [() => SCREEN_H, (v) => { SCREEN_H = v; }],
    SCREEN_W: [() => SCREEN_W, (v) => { SCREEN_W = v; }],
    WARN: [() => WARN, (v) => { WARN = v; }],
    WHITE: [() => WHITE, (v) => { WHITE = v; }],
});

// ============================================================
// battle.py  --  FULL REPLACEMENT  (v4.6)
//   duel mechanic · auto-fitting problem box · zone waves
//   practice: any kind, levels 1-20, clock multiplier, no menu between Qs
// ============================================================
({ ACCENT, ACCENT2, BAD, BG_DIR, DIFFS, DIM, DUEL_COL, ENTITY_DIR, EN_HP_FG, FX_DIR, GOOD, GREY, HP_FG, LINE, SCREEN_H, SCREEN_W, WARN, WHITE } = requireModule("settings"));
({ load_anim, load_image, font } = requireModule("assets"));
({ panel, bar, draw_text, wrap_text, wrap_center, wrap_lines, block_height, fit_text, draw_matrix, Button, TextInput, ChoiceRow, FloatText, MenuList, clicked, _register } = requireModule("ui"));
problems = requireModule("problems");
entities = requireModule("entities");
MAT = requireModule("materials");
I = requireModule("items");
({ ease_in, ease_out } = requireModule("transitions"));
BOX = pygame.Rect(70, 316, SCREEN_W - 140, 214);
ANSWER_Y = 546;
SOLO_X = 822;
DUO_X = [712, 936];
PLAYER_ANCHOR = [252, 330];
OP_MULT = py.dict({add: 1.0, sub: 1.0, mul: 1.35, div: 1.35, mix: 1.6});
// practice "no limit" clock; still measures time
UNTIMED = 24 * 3600.0;

function practice_reward(correct, cfg) {
    /*
     * Gold and XP for a practice session (cfg from problems.practice_cfg).
     * Higher levels, heavier question types and tighter clocks pay more;
     * an untimed session pays the least.
     *
     */
    let gold, kind, rng, speed, tmul, weight, xp;
    [kind, tmul] = [py.get(cfg, "kind"), py.get(cfg, "tmul")];
    speed = py.bool(tmul) ? py.max(0.5, py.min(3.0, 1.0 / tmul)) : 0.4;
    rng = 1.0 + 0.18 * (py.max(1, py.int(py.get(cfg, "diff"))) - 1);
    if (py.contains(problems.DRILL_OP, kind)) {
        weight = OP_MULT.get(py.get(problems.DRILL_OP, kind), 1.0);
    } else if (py.eq(kind, problems.MIX)) {
        weight = py.get(OP_MULT, "mix");
    } else {
        // long-clock kinds are worth more per answer
        weight = py.max(1.0, py.min(4.5, (problems.time_for(kind, 5) / 18.0) ** 0.5));
    }
    gold = py.int(correct * 1.5 * rng * speed * weight);
    xp = py.int(correct * 1.2 * rng * speed * weight);
    return [py.max(1, gold), py.max(1, xp)];
}

class Beam extends PyObject {
    __init__(a, b, col, life = 0.4, w0 = 18) {
        const self = this;
        self.a = [py.float(py.get(a, 0)), py.float(py.get(a, 1))];
        self.b = [py.float(py.get(b, 0)), py.float(py.get(b, 1))];
        self.col = py.slice(py.tuple(col), null, 3);
        self.t = 0.0;
        self.life = life;
        self.w0 = w0;
    }

    update(dt) {
        const self = this;
        self.t = py.iadd(self.t, dt);
        return py.lt(self.t, self.life);
    }

    draw(layer) {
        const self = this;
        let a, k, p, w;
        p = py.max(0.0, py.min(1.0, self.t / self.life));
        k = (1.0 - p) ** 1.6;
        w = py.max(1, py.int(self.w0 * k));
        a = py.int(250 * k);
        if (a < 5) {
            return;
        }
        if (w > 3) {
            pygame.draw.line(layer, py.add(self.col, [py.int(a * 0.3)]), self.a, self.b, w + 12);
            pygame.draw.line(layer, py.add(self.col, [py.int(a * 0.55)]), self.a, self.b, w + 5);
        }
        pygame.draw.line(layer, py.add(self.col, [a]), self.a, self.b, w);
        pygame.draw.line(layer, [255, 255, 255, py.int(a * 0.85)], self.a, self.b, py.max(1, Math.floor(w / 3)));
        pygame.draw.circle(layer, [255, 255, 255, a], [py.int(py.get(self.b, 0)), py.int(py.get(self.b, 1))], py.max(2, Math.floor(w / 2)));
    }
}

class Battle extends PyObject {
    __init__(game, stage, diff_idx = 1, custom = null) {
        const self = this;
        let con, eid, en, entry, grp, ids, plan;
        self.g = game;
        self.stage = stage;
        self.practice = py.bool(custom);
        self.custom = py.bool(custom) ? problems.practice_cfg(custom) : null;
        self.diff_idx = py.max(0, py.min(3, py.int(diff_idx)));
        self.D = py.get(DIFFS, self.diff_idx);
        plan = entities.build_waves(stage);
        self.waves = [];
        for (entry of py.iter(plan)) {
            ids = Array.isArray(entry) ? entry : [entry];
            grp = [];
            for (eid of py.iter(ids)) {
                en = entities.make(eid);
                if (!py.bool(self.practice)) {
                    en.max_hp = py.max(8, py.int(py.mul(en.max_hp, py.get(self.D, "hp"))));
                    en.atk = py.max(1, py.int(py.mul(en.atk, py.get(self.D, "atk"))));
                    en.diff = py.max(1, py.min(problems.STAGE_MAXD, py.add(en.diff, py.get(self.D, "doff"))));
                }
                en.hp = en.max_hp;
                grp.append(en);
            }
            self.waves.append(grp);
        }
        if (py.bool(self.practice)) {
            con = py.get(py.get(self.waves, 0), 0);
            con.max_hp = con.hp = py.get(self.custom, "count");
            con.dfn = 0;
        }
        self.wave = 0;
        self.group = py.get(self.waves, 0);
        self.target = 0;
        self.bg = load_image(py.fmt("%s/%s.png", [BG_DIR, stage.get("bg", "bg_default")], true), [SCREEN_W, SCREEN_H], py.get(stage, "name"), [24, 26, 42]);
        self.p_anim = load_anim(ENTITY_DIR, "player_idle", [170, 195], 6);
        self.fx_hit = load_anim(FX_DIR, "impact", [220, 220], 16, false);
        self.fx_hit.done = true;
        self._load_group_anims();
        self.inp = new TextInput([Math.floor(SCREEN_W / 2) - 180, ANSWER_Y, 360, 58]);
        self.choice = null;
        self.floats = [];
        self.beams = [];
        self.fxlayer = new pygame.Surface([SCREEN_W, SCREEN_H], pygame.SRCALPHA);
        self.shake = 0.0;
        self.flash_screen = 0.0;
        self.lock = 0.0;
        self.phase = "intro";
        [self.t, self.dur] = [0.0, 1.1];
        self.msg = py.bool(self.practice) ? py.fmt("%s boots up.", py.get(self.group, 0).name) : py.fmt("%s appears!   [%s]", [self._group_names(), py.get(self.D, "name")], true);
        self.prob = null;
        self.timer = self.limit = 1.0;
        self.reveal = 0.0;
        self.guard = false;
        self.pending_move = null;
        self.attacker = null;
        self.item_menu = null;
        self.result = null;
        self.gold_won = self.xp_won = 0;
        self.dmg_dealt = self.dmg_taken = 0;
        self.drops = py.dict();
        self.buttons = [];
        self.asked = 0;
        self.right_count = 0;
        self.part_i = 0;
        self.part_hits = 0;
        // duel state
        self.duel_on = false;
        self.rival_t = 0.0;
        self.rival_ok = false;
        self.rival_elapsed = 0.0;
        self.rival_done = false;
        self.g.player.reset_battle_buffs();
        if (!py.bool(self.practice)) {
            self.g.player.apply_prep();
        }
    }

    // ---------------- group helpers ----------------
    _group_names() {
        const self = this;
        return " & ".join(Array.from(py.iter(self.group), (e) => e.name));
    }

    living() {
        const self = this;
        return (() => { const __r = []; for (const e of py.iter(self.group)) if (py.bool(e.alive())) __r.push(e); return __r; })();
    }

    enemy() {
        const self = this;
        let alive;
        if (!py.bool(self.group)) {
            return null;
        }
        if (0 <= self.target && self.target < py.len(self.group) && py.bool(py.get(self.group, self.target).alive())) {
            return py.get(self.group, self.target);
        }
        alive = self.living();
        if (py.bool(alive)) {
            self.target = self.group.index(py.get(alive, 0));
            return py.get(alive, 0);
        }
        return py.get(self.group, 0);
    }

    is_duel() {
        const self = this;
        let en;
        en = self.enemy();
        return py.bool(py.and(en, () => py.getattr(en, "duel", false))) && !py.bool(self.practice);
    }

    cycle_target(d = 1) {
        const self = this;
        let alive, cur;
        alive = (() => { const __r = []; for (const [i, e] of py.enumerate(self.group)) if (py.bool(e.alive())) __r.push(i); return __r; })();
        if (py.len(alive) < 2) {
            return;
        }
        cur = py.contains(alive, self.target) ? alive.index(self.target) : 0;
        self.target = py.get(alive, py.mod(cur + d, py.len(alive)));
    }

    _load_group_anims() {
        const self = this;
        let en, i, n, sc;
        n = py.len(self.group);
        [self.anims, self.hurt, self.ex, self.etx] = [[], [], [], []];
        for ([i, en] of py.enumerate(self.group)) {
            sc = n === 1 ? en.scale : [py.int(py.get(en.scale, 0) * 0.8), py.int(py.get(en.scale, 1) * 0.8)];
            self.anims.append(load_anim(ENTITY_DIR, en.sprite + "_idle", sc, en.fps));
            self.hurt.append(0.0);
            self.etx.append(n === 1 ? SOLO_X : py.get(DUO_X, i));
            self.ex.append(SCREEN_W + 260 + i * 120);
        }
        self.target = 0;
    }

    set_phase(name, dur = 0.0, msg = null) {
        const self = this;
        [self.phase, self.t, self.dur] = [name, 0.0, dur];
        if (msg != null) {
            self.msg = msg;
        }
    }

    pop(text, x, y, col = WHITE, size = 30) {
        const self = this;
        self.floats.append(new FloatText(text, x, y, col, size));
    }

    beam_to_enemy(i) {
        const self = this;
        self.beams.append(new Beam(PLAYER_ANCHOR, [py.get(self.etx, i), 190], [96, 236, 255], 0.4, 18));
    }

    beam_to_player(i) {
        const self = this;
        self.beams.append(new Beam([py.get(self.etx, i), 190], PLAYER_ANCHOR, [255, 72, 88], 0.4, 18));
    }

    clock_for(seconds) {
        const self = this;
        let tm;
        if (py.bool(self.practice)) {
            tm = py.get(self.custom, "tmul");
            return py.bool(tm) ? py.max(1.5, py.mul(seconds, tm)) : UNTIMED;
        }
        return py.max(2.0, py.add(py.mul(py.mul(seconds, self.g.time_scale), py.get(self.D, "time")), self.g.player.time_bonus));
    }

    untimed() {
        const self = this;
        return py.and(self.practice, () => !py.bool(py.get(self.custom, "tmul")));
    }

    _difficulty(base) {
        const self = this;
        let d, pl;
        pl = self.g.player;
        d = base - (pl.easy_charges > 0 ? pl.easy_amt : 0);
        return py.max(1, py.min(problems.STAGE_MAXD, d));
    }

    is_volley() {
        const self = this;
        return py.bool(py.and(self.prob, () => self.prob.parts));
    }

    // ---------------- problem setup ----------------
    _new_problem(kind, diff, force_choice = false) {
        const self = this;
        let p, pl;
        pl = self.g.player;
        if (py.bool(self.practice)) {
            self.prob = problems.make_practice(py.get(self.custom, "kind"), py.get(self.custom, "diff"));
        } else {
            self.prob = problems.make(kind, self._difficulty(diff), undefined, force_choice);
        }
        p = self.prob;
        self.part_i = self.part_hits = 0;
        self.limit = self.clock_for(py.bool(p.parts) ? p.per_part : p.time_limit);
        self.timer = self.limit;
        self.reveal = py.bool(p.flash) ? py.get(p.flash, "reveal") : 0.0;
        self.inp.clear();
        self.choice = p.mode === "choice" ? new ChoiceRow(p.choices, ANSWER_Y) : null;
        if (pl.time_charges > 0) {
            pl.time_charges -= 1;
            if (pl.time_charges === 0) {
                pl.time_item = 0.0;
            }
        }
        if (pl.easy_charges > 0) {
            pl.easy_charges -= 1;
            if (pl.easy_charges === 0) {
                pl.easy_amt = 0;
            }
        }
    }

    start_attack() {
        const self = this;
        let en, head;
        en = self.enemy();
        self._new_problem(problems.pick_kind(en.kinds), en.diff, en.force_choice);
        self.asked += 1;
        if (py.bool(self.is_duel())) {
            self.duel_on = true;
            self.rival_done = false;
            self.rival_elapsed = 0.0;
            self.rival_t = self.limit * py.random.uniform(0.42, 0.9);
            self.rival_ok = py.random.random() < py.min(0.88, 0.58 + 0.025 * en.diff);
            self.set_phase("solve", undefined, "Same problem. Fastest correct answer lands the blow.");
            return;
        }
        self.duel_on = false;
        head = py.bool(self.practice) ? py.fmt("Question %d of %d.", [self.asked, py.get(self.custom, "count")], true) : "Solve it. Faster = harder hit.";
        self.set_phase("solve", undefined, head);
    }

    start_defend() {
        const self = this;
        let base, mv, src;
        mv = self.pending_move;
        src = py.or(self.attacker, () => self.enemy());
        self._new_problem(py.get(mv, "kind"), mv.get("diff", src.diff), src.force_choice);
        base = py.bool(self.prob.parts) ? self.prob.per_part : self.prob.time_limit;
        self.limit = self.clock_for(base) * 0.85 + (py.bool(self.guard) ? 2.0 : 0.0);
        self.timer = self.limit;
        self.set_phase("defend", undefined, "Answer to dodge!");
    }

    // ---------------- submission ----------------
    submit(correct = null, timed_out = false, chosen = null) {
        const self = this;
        let elapsed, frac, p;
        if (py.bool(self.is_volley())) {
            self._submit_volley(timed_out);
            return;
        }
        p = self.prob;
        elapsed = py.max(0.0, self.limit - self.timer);
        if (correct == null) {
            if (py.bool(timed_out)) {
                correct = false;
            } else if (p.mode === "choice") {
                correct = p.check_choice(chosen);
            } else {
                correct = p.check(self.inp.text);
            }
        }
        if (self.choice != null && chosen != null) {
            self.choice.locked = [chosen, correct];
        }
        self.g.records.log_problem(p.kind, correct, elapsed);
        frac = py.bool(self.limit) ? py.max(0.0, self.timer / self.limit) : 0.0;
        if (py.bool(self.duel_on)) {
            self._resolve_duel_player(correct, frac, p);
        } else if (self.phase === "solve") {
            self._resolve_attack(correct, frac, p);
        } else {
            self._resolve_defend(correct, frac, p);
        }
    }

    _submit_volley(timed_out = false) {
        const self = this;
        let elapsed, lbl, ok, p, part, ratio, v;
        p = self.prob;
        part = py.get(p.parts, self.part_i);
        elapsed = py.max(0.0, self.limit - self.timer);
        v = problems.parse_num(self.inp.text);
        ok = !py.bool(timed_out) && v != null && py.abs(v - py.get(part, "answer")) < 1e-06;
        self.g.records.log_problem("volley", ok, elapsed);
        if (py.bool(ok)) {
            self.part_hits += 1;
            self.inp.right();
            self.pop("+", Math.floor(SCREEN_W / 2) + 150, ANSWER_Y - 10, GOOD, 22);
        } else {
            self.inp.wrong();
            self.pop(py.str(py.get(part, "answer")), Math.floor(SCREEN_W / 2) + 150, ANSWER_Y - 10, BAD, 20);
        }
        self.part_i += 1;
        self.inp.clear();
        if (self.part_i < py.len(p.parts)) {
            self.timer = self.limit;
            return;
        }
        ratio = self.part_hits / py.float(py.len(p.parts));
        lbl = py.fmt("%d/%d", [self.part_hits, py.len(p.parts)], true);
        if (self.phase === "solve") {
            self._resolve_attack(ratio > 0, ratio * 0.85, p, ratio, lbl + " landed");
        } else {
            self._resolve_defend(ratio >= 0.5, ratio, p, py.max(0.0, 1.0 - 0.85 * ratio), lbl + " blocked");
        }
    }

    // ---------------- damage maths ----------------
    _player_damage(frac, p, power = 1.0) {
        const self = this;
        let base, cc, combo, crit, dmg, en, pl, spd;
        pl = self.g.player;
        en = self.enemy();
        spd = 0.82 + 0.48 * frac;
        combo = 1.0 + (0.05 + pl.combo_bonus) * py.min(pl.combo, 10);
        base = pl.atk * py.random.uniform(0.94, 1.08);
        dmg = base * spd * combo * (1 + 0.05 * p.difficulty) * power - en.dfn;
        cc = 0.04 + 0.18 * frac + pl.crit_bonus;
        crit = py.random.random() < cc;
        if (py.bool(crit)) {
            dmg *= 1.55;
        }
        if (py.bool(pl.power_next)) {
            dmg *= 2.0;
            pl.power_next = false;
        }
        return [py.max(1, py.int(dmg)), crit];
    }

    // ---------------- resolution ----------------
    _resolve_attack(correct, frac, p, power = 1.0, label = null) {
        const self = this;
        let crit, dmg, en, msg, pl, ti;
        pl = self.g.player;
        en = self.enemy();
        ti = self.group.index(en);
        if (py.bool(correct)) {
            self.right_count += 1;
            self.inp.right();
            pl.combo += 1;
            self.g.records.best_combo = py.max(self.g.records.best_combo, pl.combo);
            if (py.bool(self.practice)) {
                [dmg, crit] = [1, false];
            } else {
                [dmg, crit] = py.unpack(self._player_damage(frac, p, power), 2);
            }
            en.hp = py.max(0, en.hp - dmg);
            self.dmg_dealt = py.iadd(self.dmg_dealt, dmg);
            self.g.records.damage_dealt = py.iadd(self.g.records.damage_dealt, dmg);
            py.setitem(self.hurt, ti, 0.45);
            self.shake = py.bool(crit) ? 0.3 : 0.16;
            self.beam_to_enemy(ti);
            self.fx_hit.reset();
            self.fx_hit.done = false;
            self.pop(py.bool(crit) ? py.fmt("CRIT %d!", dmg) : py.str(dmg), py.get(self.etx, ti), 210, py.bool(crit) ? ACCENT : WHITE, py.bool(crit) ? 40 : 34);
            if (pl.combo > 1) {
                self.pop(py.fmt("x%d combo", pl.combo), py.get(self.etx, ti), 272, ACCENT2, 20);
            }
            msg = py.bool(self.practice) ? py.fmt("Correct.   %d / %d so far.", [self.right_count, self.asked], true) : py.fmt("Direct hit on %s!  %d damage.", [en.name, dmg], true);
            if (py.bool(label)) {
                msg = py.fmt("%s   -   %s", [label, msg], true);
            }
        } else {
            self.inp.wrong();
            pl.combo = 0;
            self.pop("MISS", py.get(self.etx, ti), 230, BAD, 32);
            msg = py.or(label, () => py.fmt("Missed.  Answer was  %s", p.answer_text()));
            if (py.bool(self.practice)) {
                pl.hp = py.max(1, pl.hp - 3);
                msg = py.fmt("Wrong.  Answer was  %s", p.answer_text());
            }
        }
        self.set_phase("resolve", 1.25, msg);
    }

    // ---------------- the duel ----------------
    _resolve_duel_player(correct, frac, p) {
        // The player finished first.
        const self = this;
        let _, crit, dmg, en, pl, self_hit, ti;
        pl = self.g.player;
        en = self.enemy();
        ti = self.group.index(en);
        self.duel_on = false;
        if (py.bool(correct)) {
            self.right_count += 1;
            self.inp.right();
            pl.combo += 1;
            self.g.records.best_combo = py.max(self.g.records.best_combo, pl.combo);
            [dmg, crit] = py.unpack(self._player_damage(frac, p), 2);
            en.hp = py.max(0, en.hp - dmg);
            self.dmg_dealt = py.iadd(self.dmg_dealt, dmg);
            self.g.records.damage_dealt = py.iadd(self.g.records.damage_dealt, dmg);
            py.setitem(self.hurt, ti, 0.45);
            self.shake = py.bool(crit) ? 0.3 : 0.16;
            self.beam_to_enemy(ti);
            self.fx_hit.reset();
            self.fx_hit.done = false;
            self.pop(py.bool(crit) ? py.fmt("CRIT %d!", dmg) : py.str(dmg), py.get(self.etx, ti), 210, py.bool(crit) ? ACCENT : WHITE, py.bool(crit) ? 40 : 34);
            self.set_phase("resolve", 1.35, py.fmt("You answered first.   %d damage to %s.", [dmg, en.name], true));
            return;
        }
        // wrong: the player hurts themselves for half
        self.inp.wrong();
        pl.combo = 0;
        [dmg, _] = py.unpack(self._player_damage(frac, p), 2);
        self_hit = py.max(1, py.int(dmg * 0.5) - py.int(pl.dfn * 0.25));
        if (py.bool(pl.shield)) {
            [pl.shield, self_hit] = [false, 0];
        }
        if (py.ge(self_hit, pl.hp) && py.bool(pl.has_revive)) {
            pl.revive_used = true;
            self_hit = pl.hp - 1;
        }
        pl.hp = py.max(0, pl.hp - self_hit);
        self.dmg_taken = py.iadd(self.dmg_taken, self_hit);
        self.g.records.damage_taken = py.iadd(self.g.records.damage_taken, self_hit);
        self.shake = 0.28;
        self.flash_screen = 0.22;
        self.pop(py.fmt("-%d", self_hit), py.get(PLAYER_ANCHOR, 0) + 40, 300, BAD, 34);
        self.set_phase("resolve", 1.35, py.fmt("Wrong, and you committed to it.  %d damage to yourself.\nThe answer was  %s.", [self_hit, p.answer_text()], true));
    }

    _rival_resolves() {
        // The dweller finished first.
        const self = this;
        let en, mv, pl, raw, self_hit, taken, ti;
        pl = self.g.player;
        en = self.enemy();
        ti = self.group.index(en);
        self.duel_on = false;
        self.rival_done = true;
        mv = py.random.choice(en.moves);
        raw = py.mul(py.get(mv, "dmg"), py.get(self.D, "atk")) + en.atk * 0.5;
        self.g.records.log_problem(self.prob.kind, false, py.max(0.0, self.limit - self.timer));
        if (py.bool(self.rival_ok)) {
            taken = py.max(0, py.int(raw - pl.dfn * 0.45));
            if (py.bool(pl.shield) && taken > 0) {
                [pl.shield, taken] = [false, 0];
            }
            if (py.ge(taken, pl.hp) && py.bool(pl.has_revive)) {
                pl.revive_used = true;
                taken = pl.hp - 1;
                self.pop("REVIVE", py.get(PLAYER_ANCHOR, 0) + 40, 300, ACCENT, 34);
            }
            pl.hp = py.max(0, pl.hp - taken);
            pl.combo = 0;
            self.dmg_taken = py.iadd(self.dmg_taken, taken);
            self.g.records.damage_taken = py.iadd(self.g.records.damage_taken, taken);
            self.beam_to_player(ti);
            self.shake = 0.28;
            self.flash_screen = 0.25;
            self.pop(py.fmt("-%d", taken), py.get(PLAYER_ANCHOR, 0) + 40, 300, BAD, 34);
            self.set_phase("dmg", 1.35, py.fmt("%s answered first, and answered correctly.\n%s uses %s.   %d damage.", [en.name, en.name, py.get(mv, "name"), taken], true));
            return;
        }
        // the rival was wrong - it hurts itself for half
        self_hit = py.max(1, py.int(raw * 0.5));
        en.hp = py.max(0, en.hp - self_hit);
        self.dmg_dealt += self_hit;
        self.g.records.damage_dealt += self_hit;
        py.setitem(self.hurt, ti, 0.45);
        self.shake = 0.2;
        self.pop(py.str(self_hit), py.get(self.etx, ti), 210, ACCENT2, 32);
        self.set_phase("dmg", 1.35, py.fmt("%s answered first - and got it wrong.\nIt takes %d damage from its own certainty.", [en.name, self_hit], true));
    }

    _resolve_defend(correct, frac, p, dmg_mult = null, label = null) {
        const self = this;
        let mv, pl, raw, si, src, taken, verb;
        pl = self.g.player;
        mv = self.pending_move;
        src = py.or(self.attacker, () => self.enemy());
        si = py.contains(self.group, src) ? self.group.index(src) : 0;
        raw = py.mul(py.get(mv, "dmg"), py.get(self.D, "atk")) + src.atk * 0.5;
        if (dmg_mult != null) {
            [taken, verb] = [raw * dmg_mult, py.or(label, () => "Partially blocked.")];
        } else if (py.bool(correct)) {
            self.inp.right();
            taken = raw * py.max(0.0, 0.4 - 0.38 * frac);
            verb = taken < 1 ? "Dodged cleanly!" : "Grazed.";
        } else {
            self.inp.wrong();
            taken = raw;
            verb = py.fmt("Hit!  Answer was  %s", p.answer_text());
        }
        if (py.bool(self.guard)) {
            taken *= 0.5;
        }
        taken = py.max(0, py.int(taken - pl.dfn * 0.45));
        if (py.bool(pl.shield) && taken > 0) {
            [pl.shield, taken] = [false, 0];
            verb = "Paper Ward absorbed it!";
        }
        self.guard = false;
        if (py.ge(taken, pl.hp) && py.bool(pl.has_revive)) {
            pl.revive_used = true;
            taken = pl.hp - 1;
            verb = "Phoenix flares - you survive on 1 HP!";
            self.pop("REVIVE", py.get(PLAYER_ANCHOR, 0) + 40, 300, ACCENT, 34);
        }
        pl.hp = py.max(0, pl.hp - taken);
        self.dmg_taken = py.iadd(self.dmg_taken, taken);
        self.g.records.damage_taken = py.iadd(self.g.records.damage_taken, taken);
        if (taken > 0) {
            self.beam_to_player(si);
            self.shake = 0.28;
            self.flash_screen = 0.25;
            self.pop(py.fmt("-%d", taken), py.get(PLAYER_ANCHOR, 0) + 40, 300, BAD, 34);
        } else {
            self.pop("0", py.get(PLAYER_ANCHOR, 0) + 40, 300, GOOD, 30);
        }
        self.set_phase("dmg", 1.25, verb);
    }

    // ---------------- flow ----------------
    _roll_drops() {
        const self = this;
        let chance, d, en, idx, mid, q;
        if (py.bool(self.practice)) {
            return;
        }
        idx = entities.stage_index(py.get(self.stage, "id"));
        d = MAT.roll_drops(self.stage.get("drops", []), idx, py.bound(self, "diff_idx"), py.len(entities.STAGES), self.g.player.drop_bonus);
        for ([mid, q] of d.items()) {
            py.setitem(self.drops, mid, py.add(self.drops.get(mid, 0), q));
        }
        for (en of py.iter(self.group)) {
            for ([mid, chance] of py.iter(py.getattr(en, "rare_drops", []))) {
                if (py.random.random() < chance) {
                    py.setitem(self.drops, mid, self.drops.get(mid, 0) + 1);
                }
            }
        }
    }

    advance() {
        const self = this;
        let alive, en, pl;
        pl = self.g.player;
        for (en of py.iter(self.group)) {
            if (!py.bool(en.alive()) && !py.bool(py.getattr(en, "_counted", false))) {
                en._counted = true;
                self.gold_won = py.iadd(self.gold_won, en.gold);
                self.xp_won = py.iadd(self.xp_won, en.xp);
            }
        }
        if (!py.bool(self.living())) {
            self._roll_drops();
            self.wave += 1;
            if (self.wave >= py.len(self.waves)) {
                self.result = "win";
                self.set_phase("win", 2.2, "Stage cleared!");
            } else {
                self.group = py.get(self.waves, self.wave);
                self._load_group_anims();
                self.set_phase("intro", 1.1, py.fmt("%s steps forward!", self._group_names()));
            }
            return;
        }
        if (pl.hp <= 0) {
            self.result = "lose";
            self.set_phase("lose", 2.2, "You black out...");
            return;
        }
        if (py.bool(self.practice)) {
            // drills flow straight on: no menu between questions
            if (py.ge(self.asked, py.get(self.custom, "count"))) {
                self.result = "win";
                self.set_phase("win", 1.6, "Session complete.");
            } else {
                self.start_attack();
            }
            return;
        }
        if (!py.bool(py.get(self.group, self.target).alive())) {
            alive = self.living();
            self.target = self.group.index(py.get(alive, 0));
        }
        self.set_phase("menu", undefined, "Your move.");
    }

    enemy_turn() {
        const self = this;
        let alive;
        alive = self.living();
        if (!py.bool(alive)) {
            self.advance();
            return;
        }
        self.attacker = py.random.choice(alive);
        self.pending_move = py.random.choice(self.attacker.moves);
        self.set_phase("tele", 1.0, py.fmt("%s uses %s!", [self.attacker.name, py.get(self.pending_move, "name")], true));
    }

    // ---------------- items ----------------
    open_items() {
        const self = this;
        let iid, it, pl, rows;
        pl = self.g.player;
        rows = [];
        for (iid of py.iter(pl.consumables("battle"))) {
            it = I.get(iid);
            rows.append(py.dict({label: py.fmt("%s   x%d", [py.get(it, "name"), pl.count(iid)], true), note: py.slice(py.get(it, "desc"), null, 40), action: ((__d_i) => (i = __d_i) => self.use_item(i))(iid)}));
        }
        rows.append(py.dict({label: "< Back", action: py.bound(self, "close_items")}));
        self.item_menu = new MenuList(rows, Math.floor(SCREEN_W / 2) - 320, 140, 640, 44, 8, 18, 360);
    }

    close_items() {
        const self = this;
        self.item_menu = null;
    }

    use_item(iid) {
        const self = this;
        let ef, en, got, it, pl;
        pl = self.g.player;
        it = I.get(iid);
        if (!py.bool(pl.remove_item(iid))) {
            return;
        }
        self.close_items();
        ef = it.get("effect", py.dict());
        if (py.bool(ef.get("heal"))) {
            got = pl.heal(py.get(ef, "heal"));
            self.pop(py.fmt("+%d HP", got), py.get(PLAYER_ANCHOR, 0) + 40, 300, GOOD, 32);
            self.set_phase("resolve", 0.95, py.fmt("Used %s. Recovered %d HP.", [py.get(it, "name"), got], true));
        } else if (py.bool(ef.get("fullheal"))) {
            got = pl.heal(pl.max_hp);
            self.pop(py.fmt("+%d HP", got), py.get(PLAYER_ANCHOR, 0) + 40, 300, GOOD, 32);
            self.set_phase("resolve", 0.95, "Fully restored.");
        } else if (py.bool(ef.get("time"))) {
            pl.time_item = py.get(ef, "time");
            pl.time_charges = ef.get("charges", 3);
            self.set_phase("resolve", 0.95, py.fmt("Hourglass: +%.0fs for %d problems.", [py.get(ef, "time"), pl.time_charges], true));
        } else if (py.bool(ef.get("easy"))) {
            pl.easy_amt = py.get(ef, "easy");
            pl.easy_charges = ef.get("charges", 3);
            self.set_phase("resolve", 0.95, py.fmt("Clarity: next %d problems are easier.", pl.easy_charges));
        } else if (py.bool(ef.get("power"))) {
            pl.power_next = true;
            self.set_phase("resolve", 0.95, "Lucky Chalk: next hit is doubled.");
        } else if (py.bool(ef.get("shield"))) {
            pl.shield = true;
            self.set_phase("resolve", 0.95, "Paper Ward raised.");
        } else if (py.bool(ef.get("combo"))) {
            pl.combo = py.max(pl.combo, py.get(ef, "combo"));
            self.set_phase("resolve", 0.95, py.fmt("Adrenaline! Combo set to x%d.", pl.combo));
        } else if (py.bool(ef.get("skip"))) {
            en = self.enemy();
            self._new_problem(problems.pick_kind(en.kinds), en.diff);
            self.limit = self.timer = 1.0;
            self.phase = "solve";
            self.duel_on = false;
            if (py.bool(self.is_volley())) {
                self.part_hits = self.part_i = py.len(self.prob.parts);
                self._resolve_attack(true, 0.85, self.prob, 1.0, "Eraser: perfect volley");
            } else {
                self.submit(true);
            }
        }
    }

    flee() {
        const self = this;
        if (py.bool(self.practice) || py.random.random() < 0.55) {
            self.result = "fled";
            self.set_phase("lose", 1.3, "You step away.");
        } else {
            self.set_phase("resolve", 0.95, "Couldn't escape!");
        }
    }

    // ---------------- events ----------------
    handle(e) {
        const self = this;
        let b, en, i, pick;
        // taps on the touch keypad arrive as key presses next frame
        if (keypad.handle(self, e)) {
            return;
        }
        if (py.bool(self.item_menu)) {
            if (py.eq(e.type, pygame.KEYDOWN) && py.eq(e.key, pygame.K_ESCAPE)) {
                self.close_items();
            } else {
                self.item_menu.handle(e);
            }
            return;
        }
        if (py.bool(self.practice) && py.eq(e.type, pygame.KEYDOWN) && py.eq(e.key, pygame.K_ESCAPE) && !py.contains(["win", "lose"], self.phase)) {
            // end the drill early
            self.flee();
            return;
        }
        if (py.eq(e.type, pygame.KEYDOWN) && py.eq(e.key, pygame.K_TAB)) {
            self.cycle_target(1);
            return;
        }
        if (py.eq(e.type, pygame.MOUSEBUTTONUP) && e.button === 1 && py.len(self.group) > 1) {
            for ([i, en] of py.enumerate(self.group)) {
                if (py.bool(en.alive()) && py.bool(clicked(py.fmt("etarget%d", i), e))) {
                    self.target = i;
                    return;
                }
            }
        }
        if (self.phase === "menu") {
            if (py.eq(e.type, pygame.KEYDOWN)) {
                if (py.contains([pygame.K_1, pygame.K_a], e.key)) {
                    self.start_attack();
                } else if (py.contains([pygame.K_2, pygame.K_i], e.key)) {
                    self.open_items();
                } else if (py.contains([pygame.K_3, pygame.K_g], e.key)) {
                    if (py.bool(self.is_duel())) {
                        return;
                    }
                    self.guard = true;
                    self.set_phase("resolve", 0.75, "You brace. (+2s to dodge, half damage)");
                } else if (py.contains([pygame.K_4, pygame.K_f, pygame.K_ESCAPE], e.key)) {
                    self.flee();
                }
            } else if (py.eq(e.type, pygame.MOUSEBUTTONUP) && e.button === 1) {
                for (b of py.iter(self.buttons)) {
                    if (py.bool(b.clicked(e))) {
                        if (b.name === "atkbtn") {
                            self.start_attack();
                        } else if (b.name === "itemsbtn") {
                            self.open_items();
                        } else if (b.name === "guardbtn") {
                            self.guard = true;
                            self.set_phase("resolve", 0.75, "You brace. (+2s to dodge, half damage)");
                        } else {
                            self.flee();
                        }
                        break;
                    }
                }
            }
        } else if (py.contains(["solve", "defend"], self.phase)) {
            if (self.reveal > 0 || self.lock > 0) {
                return;
            }
            if (self.choice != null) {
                pick = self.choice.handle(e);
                if (pick != null) {
                    self.lock = 0.45;
                    self.submit(undefined, undefined, pick);
                }
            } else if (self.inp.handle(e) === "submit") {
                self.submit();
            }
        }
    }

    // ---------------- update ----------------
    update(dt) {
        const self = this;
        let i;
        self.t = py.iadd(self.t, dt);
        self.lock = py.max(0.0, self.lock - dt);
        self.shake = py.max(0.0, self.shake - dt);
        self.flash_screen = py.max(0.0, self.flash_screen - dt);
        self.p_anim.update(dt);
        self.fx_hit.update(dt);
        self.inp.update(dt);
        if (py.bool(self.item_menu)) {
            self.item_menu.update(dt);
        }
        for (i of py.range(py.len(self.group))) {
            py.get(self.anims, i).update(dt);
            py.setitem(self.hurt, i, py.max(0.0, py.get(self.hurt, i) - dt));
            py.setitem(self.ex, i, py.iadd(py.get(self.ex, i), (py.get(self.etx, i) - py.get(self.ex, i)) * py.min(1.0, dt * 6)));
        }
        self.floats = (() => { const __r = []; for (const f of py.iter(self.floats)) if (py.bool(f.update(dt))) __r.push(f); return __r; })();
        self.beams = (() => { const __r = []; for (const b of py.iter(self.beams)) if (py.bool(b.update(dt))) __r.push(b); return __r; })();
        if (self.phase === "intro" && py.ge(self.t, self.dur)) {
            if (py.bool(self.practice)) {
                self.start_attack();
            } else {
                self.set_phase("menu", undefined, "Your move.");
            }
        } else if (py.contains(["solve", "defend"], self.phase)) {
            if (self.reveal > 0) {
                self.reveal -= dt;
            } else if (self.lock <= 0) {
                self.timer -= dt;
                if (py.bool(self.duel_on) && !py.bool(self.rival_done)) {
                    self.rival_elapsed = py.iadd(self.rival_elapsed, dt);
                    if (py.ge(self.rival_elapsed, self.rival_t)) {
                        self._rival_resolves();
                        return null;
                    }
                }
                if (self.timer <= 0) {
                    self.timer = 0;
                    self.submit(undefined, true);
                }
            }
        } else if (self.phase === "resolve" && py.ge(self.t, self.dur)) {
            if (!py.bool(self.living())) {
                self.advance();
            } else if (py.bool(self.practice) || py.bool(self.is_duel())) {
                self.advance();
            } else {
                self.enemy_turn();
            }
        } else if (self.phase === "tele" && py.ge(self.t, self.dur)) {
            self.start_defend();
        } else if (self.phase === "dmg" && py.ge(self.t, self.dur)) {
            self.advance();
        } else if (py.contains(["win", "lose"], self.phase) && py.ge(self.t, self.dur)) {
            return "done";
        }
        return null;
    }

    // ---------------- draw ----------------
    draw(s) {
        const self = this;
        let b, en, f, gone, i, im, multi, npr, ox, oy, pl, q, r, sel, t, tags, v, veil;
        ox = oy = 0;
        if (self.shake > 0) {
            ox = py.int(py.random.uniform(-9, 9) * (self.shake / 0.3));
            oy = py.int(py.random.uniform(-6, 6) * (self.shake / 0.3));
        }
        s.blit(self.bg, [ox, oy]);
        s.blit(self.p_anim.image(), [150 + ox, 250 + oy]);
        multi = py.len(self.group) > 1;
        for ([i, en] of py.enumerate(self.group)) {
            im = py.get(self.anims, i).image();
            r = im.get_rect({center: [py.int(py.get(self.ex, i)) + ox, 190 + oy]});
            if (py.bool(en.alive()) && py.bool(multi)) {
                _register(py.fmt("etarget%d", i), r);
            }
            if (!py.bool(en.alive())) {
                gone = im.copy();
                gone.set_alpha(55);
                s.blit(gone, r);
            } else if (py.get(self.hurt, i) > 0 && py.mod(py.int(py.get(self.hurt, i) * 24), 2) === 0) {
                t = im.copy();
                t.fill([255, 120, 120, 0], undefined, pygame.BLEND_RGB_ADD);
                s.blit(t, r);
            } else {
                s.blit(im, r);
            }
            if (!py.bool(self.fx_hit.done) && py.eq(i, self.target)) {
                f = self.fx_hit.image();
                s.blit(f, f.get_rect({center: r.center}));
            }
            npr = pygame.Rect(0, 0, py.bool(multi) ? 300 : 320, 58);
            npr.center = [py.int(py.get(self.ex, i)), 56];
            sel = py.and(py.eq(i, self.target), () => en.alive());
            panel(s, npr, [22, 24, 38], py.bool(sel) && py.bool(multi) ? ACCENT : LINE, undefined, py.bool(sel) && py.bool(multi) ? 3 : 2);
            fit_text(s, py.bool(en.alive()) ? en.name : py.fmt("%s - down", en.name), npr.centerx, npr.y + 16, npr.w - 24, py.bool(multi) ? 17 : 19, py.bool(en.alive()) ? WHITE : DIM, undefined, undefined, true);
            bar(s, [npr.x + 16, npr.y + 32, npr.w - 32, 12], en.hp / py.max(1, en.max_hp), EN_HP_FG);
            if (py.bool(sel) && py.bool(multi)) {
                draw_text(s, "v", npr.centerx, npr.bottom + 12, 20, ACCENT, true);
            }
        }
        if (py.bool(self.beams)) {
            self.fxlayer.fill([0, 0, 0, 0]);
            for (b of py.iter(self.beams)) {
                b.draw(self.fxlayer);
            }
            s.blit(self.fxlayer, [0, 0]);
        }
        if (py.len(self.waves) > 1) {
            draw_text(s, py.fmt("Wave %d/%d", [self.wave + 1, py.len(self.waves)], true), SCREEN_W - 26, 22, 15, ACCENT2, undefined, true);
        }
        if (py.bool(multi)) {
            draw_text(s, "TAB or click to switch target", SCREEN_W - 26, 44, 13, GREY, undefined, true);
        }
        pl = self.g.player;
        panel(s, [26, 24, 320, 88], [22, 24, 38], LINE);
        draw_text(s, py.fmt("%s   Lv.%d", [pl.name, pl.level], true), 44, 40, 19, WHITE, undefined, undefined, true);
        draw_text(s, py.fmt("%d / %d", [pl.hp, pl.max_hp], true), 330, 42, 16, WHITE, undefined, true);
        bar(s, [44, 60, 286, 14], pl.hp / py.max(1, pl.max_hp), HP_FG);
        draw_text(s, py.fmt("ATK %d    DEF %d", [pl.atk, pl.dfn], true), 44, 88, 14, GREY, undefined, undefined, true);
        draw_text(s, py.bool(self.practice) ? "PRACTICE" : py.get(self.D, "name"), 330, 88, 14, py.bool(self.practice) ? ACCENT2 : py.get(self.D, "col"), undefined, true);
        if (pl.combo > 1) {
            draw_text(s, py.fmt("COMBO x%d", pl.combo), 330, 66, 16, ACCENT, undefined, true);
        }
        tags = [];
        if (py.bool(pl.shield)) {
            tags.append("WARD");
        }
        if (py.bool(pl.power_next)) {
            tags.append("CHALK");
        }
        if (py.bool(pl.time_charges)) {
            tags.append(py.fmt("+%.0fs x%d", [pl.time_item, pl.time_charges], true));
        }
        if (py.bool(pl.easy_charges)) {
            tags.append(py.fmt("CLARITY x%d", pl.easy_charges));
        }
        if (py.bool(pl.has_revive)) {
            tags.append("PHOENIX");
        }
        if (py.bool(tags)) {
            draw_text(s, "   ".join(tags), 26, 128, 15, ACCENT2, undefined, undefined, true);
        }
        panel(s, BOX, [16, 18, 28], ACCENT2, 12, 3);
        if (py.contains(["solve", "defend"], self.phase)) {
            self._draw_problem(s);
        } else {
            wrap_text(s, self.msg, BOX.x + 28, BOX.y + 24, BOX.w - 56, 21, WHITE, undefined, 3, undefined, BOX.y + 110);
            if (self.phase === "intro") {
                q = py.get(self.group, 0).quip;
                if (py.bool(q)) {
                    wrap_text(s, q, BOX.x + 28, BOX.y + 114, BOX.w - 56, 16, GREY, undefined, 3, undefined, BOX.bottom - 12);
                }
            }
            if (self.phase === "menu") {
                self._draw_actions(s);
            }
        }
        for (f of py.iter(self.floats)) {
            f.draw(s);
        }
        self._draw_wave_banner(s);
        if (py.bool(self.item_menu)) {
            veil = new pygame.Surface([SCREEN_W, SCREEN_H], pygame.SRCALPHA);
            veil.fill([0, 0, 0, 180]);
            s.blit(veil, [0, 0]);
            draw_text(s, "ITEMS", Math.floor(SCREEN_W / 2), 108, 26, ACCENT, true);
            self.item_menu.draw(s);
            draw_text(s, "Esc to cancel", Math.floor(SCREEN_W / 2), SCREEN_H - 36, 16, GREY, true);
        }
        if (self.flash_screen > 0) {
            v = new pygame.Surface([SCREEN_W, SCREEN_H], pygame.SRCALPHA);
            v.fill([255, 60, 80, py.int(90 * (self.flash_screen / 0.25))]);
            s.blit(v, [0, 0]);
        }
        if (py.contains(["win", "lose"], self.phase)) {
            self._draw_outcome(s);
        }
    }

    // ---- in-battle transitions ----------------------------------
    _draw_wave_banner(s) {
        // A band sweeps across while the next wave steps forward.
        const self = this;
        let band, col, last, p, veil, x;
        if (self.phase !== "intro" || self.wave === 0 || py.bool(self.practice)) {
            return;
        }
        p = self.t / py.max(0.01, self.dur);
        if (p < 0.22) {
            x = SCREEN_W * (1 - ease_out(p / 0.22));
        } else if (p > 0.78) {
            x = py.mul(-SCREEN_W, ease_in((p - 0.78) / 0.22));
        } else {
            x = 0;
        }
        last = py.eq(self.wave, py.len(self.waves) - 1);
        col = py.bool(last) ? WARN : ACCENT2;
        band = pygame.Rect(py.int(x), 232, SCREEN_W, 66);
        veil = new pygame.Surface(band.size, pygame.SRCALPHA);
        veil.fill([10, 11, 18, 215]);
        s.blit(veil, band);
        pygame.draw.line(s, col, band.topleft, band.topright, 2);
        pygame.draw.line(s, col, band.bottomleft, band.bottomright, 2);
        draw_text(s, py.bool(last) ? "FINAL WAVE" : py.fmt("WAVE %d / %d", [self.wave + 1, py.len(self.waves)], true), band.centerx, band.centery - 11, 26, col, true, undefined, undefined, true);
        fit_text(s, self._group_names(), band.centerx, band.centery + 18, SCREEN_W - 120, 15, WHITE, undefined, undefined, true);
    }

    _draw_outcome(s) {
        // VICTORY / DEFEAT: the veil fades up and the word settles in.
        const self = this;
        let big, col, img, k, sc, v, w, y;
        k = ease_out(self.t / 0.35);
        v = new pygame.Surface([SCREEN_W, SCREEN_H], pygame.SRCALPHA);
        v.fill([0, 0, 0, py.int(155 * k)]);
        s.blit(v, [0, 0]);
        big = py.dict({win: "VICTORY", fled: "ESCAPED"}).get(self.result, "DEFEAT");
        col = py.dict({win: GOOD, fled: ACCENT2}).get(self.result, BAD);
        if (py.bool(self.practice)) {
            big = self.result === "win" ? "SESSION OVER" : "STOPPED";
            col = ACCENT2;
        }
        // rendered once, then scaled: animating the font size would load
        // the big font at dozens of sizes
        img = font(62, true).render(big, true, col);
        sc = 1.45 - 0.45 * k;
        img = pygame.transform.smoothscale(img, [py.int(img.get_width() * sc), py.int(img.get_height() * sc)]);
        img.set_alpha(py.int(255 * py.min(1.0, self.t / 0.18)));
        s.blit(img, img.get_rect({center: [Math.floor(SCREEN_W / 2), Math.floor(SCREEN_H / 2)]}));
        w = py.int(SCREEN_W * 0.5 * k);
        if (w > 4) {
            y = Math.floor(SCREEN_H / 2) + 46;
            pygame.draw.line(s, col, [Math.floor(SCREEN_W / 2) - Math.floor(w / 2), y], [Math.floor(SCREEN_W / 2) + Math.floor(w / 2), y], 2);
        }
    }

    // ---------------- the auto-fitting problem box ----------------
    _draw_problem(s) {
        const self = this;
        let bottom, by, c, col, cx, frac, hc, head, hint, i, m, mat_h, msz, n, nm, p, pg, pw, r, rf, rows_max, slot, spent, tail, top, tt, width, x0;
        p = self.prob;
        head = self.phase === "solve" ? "ATTACK" : "DODGE";
        hc = self.phase === "solve" ? ACCENT : BAD;
        if (py.bool(self.duel_on)) {
            [head, hc] = ["DUEL", DUEL_COL];
        }
        tail = problems.KIND_LABEL.get(p.kind, p.kind);
        if (self.phase === "solve" && py.len(self.group) > 1) {
            tail = py.iadd(tail, py.fmt("    ->  %s", self.enemy().name));
        }
        draw_text(s, py.fmt("%s   -   %s", [head, tail], true), BOX.x + 28, BOX.y + 18, 15, hc, undefined, undefined, true, undefined, undefined, BOX.w - 260);
        if (py.bool(p.hint)) {
            draw_text(s, p.hint, BOX.right - 28, BOX.y + 18, 14, WARN, undefined, true, undefined, undefined, undefined, 210);
        }
        if (self.reveal > 0) {
            draw_text(s, py.get(p.flash, "text"), Math.floor(SCREEN_W / 2), BOX.y + 86, 48, ACCENT2, true, undefined, undefined, true);
            draw_text(s, "memorise...", Math.floor(SCREEN_W / 2), BOX.y + 140, 16, GREY, true);
            return;
        }
        top = BOX.y + 40;
        bottom = BOX.bottom - (py.bool(self.duel_on) ? 54 : 40);
        width = BOX.w - 90;
        cx = Math.floor(SCREEN_W / 2);
        if (py.bool(self.is_volley())) {
            n = py.len(p.parts);
            draw_text(s, py.fmt("VOLLEY   %d of %d", [self.part_i + 1, n], true), cx, top + 4, 16, ACCENT2, true);
            [pw, pg] = [22, 8];
            x0 = cx - Math.floor((n * pw + (n - 1) * pg) / 2);
            for (i of py.range(n)) {
                r = pygame.Rect(x0 + i * py.add(pw, pg), top + 24, pw, 8);
                c = i < self.part_i ? i < self.part_hits ? GOOD : BAD : py.eq(i, self.part_i) ? ACCENT : [48, 52, 70];
                pygame.draw.rect(s, c, r, undefined, 4);
            }
            draw_text(s, py.get(py.get(p.parts, self.part_i), "prompt"), cx, top + 74, 40, WHITE, true, undefined, undefined, true);
        } else {
            mat_h = 0;
            if (py.bool(p.matrices)) {
                nm = py.len(p.matrices);
                rows_max = py.max(Array.from(py.iter(p.matrices), (m) => py.len(py.get(m, "rows"))));
                msz = nm === 1 ? 21 : rows_max <= 2 ? 19 : 16;
                if (rows_max >= 3) {
                    msz = py.min(msz, 16);
                }
                mat_h = rows_max * (msz + 10) + 26;
                slot = Math.floor(BOX.w / (nm + 1));
                for ([i, m] of py.enumerate(p.matrices)) {
                    draw_matrix(s, BOX.x + slot * (i + 1), top + Math.floor(mat_h / 2), py.get(m, "rows"), msz, undefined, py.get(m, "name"));
                }
            }
            self._fit_text_block(s, p, cx, top + mat_h, bottom, width);
        }
        // ---- clocks ----
        if (py.bool(self.untimed())) {
            spent = py.max(0.0, self.limit - self.timer);
            tt = spent >= 60 ? py.fmt("%.0fm %02.0fs", [Math.floor(spent / 60), py.mod(spent, 60)], true) : py.fmt("%.0fs", spent);
            draw_text(s, py.fmt("no time limit    %s", tt), BOX.right - 28, BOX.bottom - 24, 15, ACCENT2, undefined, true);
        } else {
            frac = py.bool(self.limit) ? self.timer / self.limit : 0;
            col = frac > 0.5 ? GOOD : frac > 0.22 ? WARN : BAD;
            by = BOX.bottom - 30;
            if (py.bool(self.duel_on)) {
                by = BOX.bottom - 44;
                rf = 1.0 - py.max(0.0, py.min(1.0, self.rival_elapsed / py.max(0.01, self.rival_t)));
                bar(s, [BOX.x + 28, BOX.bottom - 24, BOX.w - 56, 10], rf, DUEL_COL);
                draw_text(s, py.fmt("%s is solving it too", self.enemy().name), BOX.x + 28, BOX.bottom - 38, 12, DUEL_COL, undefined, undefined, true, undefined, undefined, BOX.w - 200);
            }
            bar(s, [BOX.x + 28, by, BOX.w - 56, 14], frac, col);
            tt = self.timer >= 60 ? py.fmt("%.0fm %02.0fs", [Math.floor(self.timer / 60), py.mod(self.timer, 60)], true) : py.fmt("%.1fs", self.timer);
            draw_text(s, tt, BOX.right - 28, by - 14, 16, col, undefined, true);
        }
        tail = py.bool(self.practice) ? "   -   Esc ends the drill" : "";
        if (self.choice != null) {
            self.choice.draw(s);
            draw_text(s, py.fmt("press 1-%d  or click%s", [py.len(p.choices), tail], true), cx, SCREEN_H - 16, 14, GREY, true);
        } else {
            self.inp.draw(s);
            keypad.draw(self, s);
            hint = !py.bool(p.decimals) ? "type answer   -   Enter submits" : "answer is NOT whole   -   2 decimal places";
            draw_text(s, py.add(hint, tail), cx, SCREEN_H - 16, 14, py.bool(p.decimals) ? WARN : GREY, true);
        }
    }

    _fit_text_block(s, p, cx, top, bottom, width) {
        /*
         * Shrink the prompt and its hint lines until the whole block fits
         * between top and bottom. Nothing can overflow the box.
         *
         */
        const self = this;
        let _, _c, avail, bold, col, ln, pad, rows, scale, sz, total, txt, y;
        avail = py.max(40, bottom - top);
        rows = [[py.str(p.prompt), 28, WHITE, true, 8]];
        for (ln of py.iter(py.slice(p.lines, null, 6))) {
            rows.append([ln, 18, ACCENT2, false, 3]);
        }
        scale = 1.0;
        for (_ of py.range(12)) {
            total = 0;
            for ([txt, sz, _c, bold, pad] of py.iter(rows)) {
                total += py.add(block_height(txt, width, py.max(11, py.int(sz * scale)), 4, bold), pad);
            }
            if (total <= avail) {
                break;
            }
            scale *= 0.9;
        }
        y = top + py.max(0, Math.floor((avail - self._measure(rows, width, scale)) / 2));
        for ([txt, sz, col, bold, pad] of py.iter(rows)) {
            y = wrap_center(s, txt, cx, y, width, py.max(11, py.int(sz * scale)), col, 4, bold);
            y = py.iadd(y, pad);
        }
    }

    static _measure(rows, width, scale) {
        let _c, bold, pad, sz, total, txt;
        total = 0;
        for ([txt, sz, _c, bold, pad] of py.iter(rows)) {
            total += py.add(block_height(txt, width, py.max(11, py.int(sz * scale)), 4, bold), pad);
        }
        return total;
    }

    _draw_actions(s) {
        const self = this;
        let b, duel, en, gap, h, imgs, k, name, pl, rows, text, total, w, x0;
        pl = self.g.player;
        duel = self.is_duel();
        rows = [["atkbtn", py.bool(self.practice) || py.bool(duel) ? "1  ANSWER" : "1  ATTACK", true], ["itemsbtn", "2  ITEMS", py.len(pl.consumables("battle")) > 0], ["guardbtn", "3  GUARD", !py.bool(self.practice) && !py.bool(duel)], ["fleebtn", py.bool(self.practice) ? "4  QUIT" : "4  FLEE", true]];
        imgs = py.dict({atkbtn: "btn_attack", itemsbtn: "btn_items", guardbtn: "btn_guard", fleebtn: "btn_flee"});
        self.buttons = [];
        [w, h, gap] = [218, 54, 16];
        total = py.len(rows) * w + (py.len(rows) - 1) * gap;
        x0 = Math.floor((SCREEN_W - total) / 2);
        for ([k, [name, text, en]] of py.enumerate(rows)) {
            b = new Button(name, x0 + k * py.add(w, gap), SCREEN_H - 78, w, h, text, undefined, en, undefined, undefined, 19, undefined, undefined, py.get(imgs, name));
            b.draw(s);
            self.buttons.append(b);
        }
    }
}
Battle.prototype._measure = Battle._measure;
});
