// ============================================================
// player.js -- ported from player.py
// ============================================================
defineModule("player", function (__M) {
"use strict";
let I, GEAR_SLOTS, ACC_SLOTS, ALL_SLOTS, SLOT_LABEL, SLOT_TYPE;
py.exports(__M, {
    I: [() => I, (v) => { I = v; }],
    GEAR_SLOTS: [() => GEAR_SLOTS, (v) => { GEAR_SLOTS = v; }],
    ACC_SLOTS: [() => ACC_SLOTS, (v) => { ACC_SLOTS = v; }],
    ALL_SLOTS: [() => ALL_SLOTS, (v) => { ALL_SLOTS = v; }],
    SLOT_LABEL: [() => SLOT_LABEL, (v) => { SLOT_LABEL = v; }],
    SLOT_TYPE: [() => SLOT_TYPE, (v) => { SLOT_TYPE = v; }],
    Player: [() => Player, null],
});

// ============================================================
// player.py  --  FULL REPLACEMENT  (v4.3)
//   1 weapon · 2 gear · 3 accessories · percentage stats
// ============================================================
I = requireModule("items");
GEAR_SLOTS = ["gear1", "gear2"];
ACC_SLOTS = ["acc1", "acc2", "acc3"];
ALL_SLOTS = py.add(py.add(["weapon"], GEAR_SLOTS), ACC_SLOTS);
SLOT_LABEL = py.dict({weapon: "Weapon", gear1: "Gear 1", gear2: "Gear 2", acc1: "Accessory 1", acc2: "Accessory 2", acc3: "Accessory 3"});
SLOT_TYPE = py.dict({weapon: "weapon", gear1: "gear", gear2: "gear", acc1: "accessory", acc2: "accessory", acc3: "accessory"});

class Player extends PyObject {
    __init__(name = "Solver") {
        const self = this;
        self.name = name;
        self.level = 1;
        self.xp = 0;
        self.xp_next = 24;
        self.base_max_hp = 36;
        self.hp = 36;
        self.base_atk = 7;
        self.base_dfn = 2;
        self.base_crit = 0.0;
        self.gold = 40;
        self.inventory = py.dict();
        self.weapon = "pencil";
        self.gear1 = "hoodie";
        self.gear2 = null;
        self.acc1 = null;
        self.acc2 = null;
        self.acc3 = null;
        self.stage_diff = py.dict();
        self.pending = [];
        // battle-scoped
        self.combo = 0;
        self.time_item = 0.0;
        self.time_charges = 0;
        self.easy_amt = 0;
        self.easy_charges = 0;
        self.power_next = false;
        self.shield = false;
        self.revive_used = false;
        self.batk_mult = 1.0;
        self.btime = 0.0;
        self.bgold = 0.0;
        self.bdrop = 0.0;
    }

    // ---------------- gear ----------------
    gear_ids() {
        const self = this;
        return (() => { const __r = []; for (const s of py.iter(ALL_SLOTS)) if (py.bool(py.getattr(self, s, null))) __r.push(py.getattr(self, s)); return __r; })();
    }

    slot_of(iid) {
        const self = this;
        let s;
        for (s of py.iter(ALL_SLOTS)) {
            if (py.eq(py.getattr(self, s, null), iid)) {
                return s;
            }
        }
        return null;
    }

    gear_stat(key) {
        const self = this;
        let g, t;
        t = 0.0;
        for (g of py.iter(self.gear_ids())) {
            t += I.get(g).get("stats", py.dict()).get(key, 0);
        }
        return t;
    }

    get atk() {
        const self = this;
        let flat;
        flat = py.add(self.base_atk, self.gear_stat("atk"));
        return py.max(1, py.int(flat * (1.0 + self.gear_stat("atkp")) * self.batk_mult));
    }

    get dfn() {
        const self = this;
        let flat;
        flat = py.add(self.base_dfn, self.gear_stat("dfn"));
        return py.int(flat * (1.0 + self.gear_stat("dfnp")));
    }

    get max_hp() {
        const self = this;
        let flat;
        flat = py.add(self.base_max_hp, self.gear_stat("hp"));
        return py.max(1, py.int(flat * (1.0 + self.gear_stat("hpp"))));
    }

    get time_bonus() {
        const self = this;
        return py.add(py.add(self.gear_stat("time"), self.btime), self.time_charges > 0 ? self.time_item : 0.0);
    }

    get crit_bonus() {
        const self = this;
        return py.add(self.base_crit, self.gear_stat("crit"));
    }

    get combo_bonus() {
        const self = this;
        return self.gear_stat("combo");
    }

    get gold_mult() {
        const self = this;
        return 1.0 + self.gear_stat("gold") + self.bgold;
    }

    get xp_mult() {
        const self = this;
        return 1.0 + self.gear_stat("xp");
    }

    get drop_bonus() {
        const self = this;
        return py.add(self.gear_stat("drop"), self.bdrop);
    }

    get has_revive() {
        const self = this;
        return self.gear_stat("revive") > 0 && !py.bool(self.revive_used);
    }

    equip(iid, slot = null) {
        // slot may be an explicit slot key, else the first free/valid one.
        const self = this;
        let pool, s, t, target;
        t = I.get(iid).get("type");
        if (t === "weapon") {
            self.weapon = iid;
        } else if (py.contains(["gear", "accessory"], t)) {
            pool = t === "gear" ? GEAR_SLOTS : ACC_SLOTS;
            if (py.contains(pool, slot)) {
                target = slot;
            } else {
                target = null;
                for (s of py.iter(pool)) {
                    if (py.getattr(self, s) == null) {
                        target = s;
                        break;
                    }
                }
                if (target == null) {
                    target = py.get(pool, 0);
                }
            }
            for (s of py.iter(pool)) {
                if (py.ne(s, target) && py.eq(py.getattr(self, s), iid)) {
                    py.setattr(self, s, null);
                }
            }
            py.setattr(self, target, iid);
        }
        self.hp = py.min(self.hp, self.max_hp);
    }

    unequip(slot) {
        // Weapon cannot be emptied - you always hold something.
        const self = this;
        if (py.contains(GEAR_SLOTS, slot) || py.contains(ACC_SLOTS, slot)) {
            py.setattr(self, slot, null);
            self.hp = py.min(self.hp, self.max_hp);
            return true;
        }
        return false;
    }

    is_equipped(iid) {
        const self = this;
        return py.contains(self.gear_ids(), iid);
    }

    // ---------------- inventory ----------------
    add_item(iid, n = 1) {
        const self = this;
        py.setitem(self.inventory, iid, self.inventory.get(iid, 0) + n);
    }

    count(iid) {
        const self = this;
        return self.inventory.get(iid, 0);
    }

    remove_item(iid, n = 1) {
        const self = this;
        if (self.count(iid) >= n) {
            py.setitem(self.inventory, iid, py.sub(py.get(self.inventory, iid), n));
            if (py.get(self.inventory, iid) <= 0) {
                py.delitem(self.inventory, iid);
            }
            return true;
        }
        return false;
    }

    materials() {
        const self = this;
        let M;
        M = requireModule("materials");
        return M.sorted_ids((() => { const __r = []; for (const [m, n] of self.inventory.items()) if (n > 0 && py.contains(M.MATERIALS, m)) __r.push(m); return __r; })());
    }

    material_count() {
        const self = this;
        let M;
        M = requireModule("materials");
        return py.sum((() => { const __r = []; for (const [m, n] of self.inventory.items()) if (py.contains(M.MATERIALS, m) && n > 0) __r.push(n); return __r; })());
    }

    owned(cat = "all") {
        const self = this;
        let M, g, iid, n, out;
        M = requireModule("materials");
        if (cat === "material") {
            return self.materials();
        }
        out = [];
        for ([iid, n] of self.inventory.items()) {
            if (n <= 0 || py.contains(M.MATERIALS, iid) || !py.contains(I.ITEMS, iid)) {
                continue;
            }
            if (cat === "all" || py.eq(py.get(I.get(iid), "type"), cat)) {
                out.append(iid);
            }
        }
        for (g of py.iter(self.gear_ids())) {
            if (py.bool(g) && !py.contains(out, g) && (cat === "all" || py.eq(py.get(I.get(g), "type"), cat))) {
                out.append(g);
            }
        }
        return py.sorted(py.set(out), (i) => [I._TYPE_ORDER.get(py.get(I.get(i), "type"), 9), I.get(i).get("star", 1), py.get(I.get(i), "name")], false);
    }

    consumables(where = "battle") {
        const self = this;
        let iid, it, n, out, u;
        out = [];
        for ([iid, n] of self.inventory.items()) {
            it = I.get(iid);
            if (n > 0 && it.get("type") === "consumable") {
                u = it.get("use", "both");
                if (u === "both" || py.eq(u, where)) {
                    out.append(iid);
                }
            }
        }
        return out;
    }

    // ---------------- progression ----------------
    gain_xp(n) {
        /*
         * Slower ATK growth so weapons stay meaningful all game.
         *
         * Was +2 ATK / +1 DEF / +6 HP every level, which out-scaled
         *
         * every shop item by Act II.
         *
         *
         */
        const self = this;
        let ups;
        self.xp += py.int(n);
        ups = 0;
        while (py.ge(self.xp, self.xp_next)) {
            self.xp -= self.xp_next;
            self.level += 1;
            ups += 1;
            self.base_atk += 1;
            self.base_max_hp += 8;
            if (py.mod(self.level, 2) === 0) {
                self.base_dfn += 1;
            }
            if (py.mod(self.level, 10) === 0) {
                self.base_crit = py.round(self.base_crit + 0.01, 4);
            }
            self.xp_next = py.int(self.xp_next * 1.42) + 8;
            self.hp = self.max_hp;
        }
        return ups;
    }

    heal(n) {
        const self = this;
        let before;
        before = self.hp;
        self.hp = py.min(self.max_hp, self.hp + py.int(n));
        return self.hp - before;
    }

    full_heal() {
        const self = this;
        self.hp = self.max_hp;
    }

    // ---------------- buffs ----------------
    diff_for(stage_id) {
        const self = this;
        return py.int(self.stage_diff.get(stage_id, 1));
    }

    set_diff(stage_id, idx) {
        const self = this;
        py.setitem(self.stage_diff, stage_id, py.max(0, py.min(3, py.int(idx))));
    }

    queue_prep(kind, amount) {
        const self = this;
        self.pending = (() => { const __r = []; for (const p of py.iter(self.pending)) if (py.ne(py.get(p, "kind"), kind)) __r.push(p); return __r; })();
        self.pending.append(py.dict({kind: kind, amount: amount}));
    }

    apply_prep() {
        const self = this;
        let a, k, p;
        [self.batk_mult, self.btime, self.bgold, self.bdrop] = [1.0, 0.0, 0.0, 0.0];
        for (p of py.iter(self.pending)) {
            [k, a] = [py.get(p, "kind"), py.get(p, "amount")];
            if (k === "atk") {
                self.batk_mult = py.iadd(self.batk_mult, a);
            } else if (k === "time") {
                self.btime = py.iadd(self.btime, a);
            } else if (k === "gold") {
                self.bgold = py.iadd(self.bgold, a);
            } else if (k === "drop") {
                self.bdrop = py.iadd(self.bdrop, a);
            }
        }
        self.pending = [];
    }

    reset_battle_buffs() {
        const self = this;
        self.combo = 0;
        self.time_item = 0.0;
        self.time_charges = 0;
        self.easy_amt = 0;
        self.easy_charges = 0;
        self.power_next = false;
        self.shield = false;
        self.revive_used = false;
        self.batk_mult = 1.0;
        self.btime = 0.0;
        self.bgold = 0.0;
        self.bdrop = 0.0;
    }

    // ---------------- save ----------------
    to_dict() {
        const self = this;
        return py.dict(py.vars(self));
    }

    from_dict(d) {
        const self = this;
        let k, s, v;
        // --- migrate pre-v4.3 saves ---
        if (py.contains(d, "armor") && !py.contains(d, "gear1")) {
            py.setitem(d, "gear1", py.or(d.get("armor"), () => "hoodie"));
        }
        if (py.contains(d, "charm1") && !py.contains(d, "acc1")) {
            py.setitem(d, "acc1", d.get("charm1"));
        }
        if (py.contains(d, "charm2") && !py.contains(d, "acc2")) {
            py.setitem(d, "acc2", d.get("charm2"));
        }
        for ([k, v] of d.items()) {
            if (py.hasattr(self, k)) {
                py.setattr(self, k, v);
            }
        }
        if (!(self.inventory instanceof PyDict)) {
            self.inventory = py.dict();
        }
        if (!(Array.isArray(self.pending))) {
            self.pending = [];
        }
        if (!(self.stage_diff instanceof PyDict)) {
            self.stage_diff = py.dict();
        }
        for (s of py.iter(ALL_SLOTS)) {
            v = py.getattr(self, s, null);
            if (v != null && !py.contains(I.ITEMS, v)) {
                py.setattr(self, s, null);
            }
        }
        if (!py.bool(self.weapon)) {
            self.weapon = "pencil";
        }
        self.hp = py.min(self.hp, self.max_hp);
    }
}
});
