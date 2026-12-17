// ============================================================
// crafting.js -- ported from crafting.py
// ============================================================
defineModule("crafting", function (__M) {
"use strict";
let M, UPGRADE_GOLD, UPGRADE_QTY, CATEGORIES, RECIPES, _fam, _label, _chain, _t;
py.exports(__M, {
    M: [() => M, (v) => { M = v; }],
    UPGRADE_GOLD: [() => UPGRADE_GOLD, (v) => { UPGRADE_GOLD = v; }],
    UPGRADE_QTY: [() => UPGRADE_QTY, (v) => { UPGRADE_QTY = v; }],
    CATEGORIES: [() => CATEGORIES, (v) => { CATEGORIES = v; }],
    _R: [() => _R, null],
    RECIPES: [() => RECIPES, (v) => { RECIPES = v; }],
    _fam: [() => _fam, (v) => { _fam = v; }],
    _label: [() => _label, (v) => { _label = v; }],
    _chain: [() => _chain, (v) => { _chain = v; }],
    _t: [() => _t, (v) => { _t = v; }],
    by_cat: [() => by_cat, null],
    get: [() => get, null],
    is_unlocked: [() => is_unlocked, null],
    can_craft: [() => can_craft, null],
    max_batch: [() => max_batch, null],
    do_craft: [() => do_craft, null],
});

// ============================================================
// crafting.py  --  FULL REPLACEMENT  (v4.3)
// ============================================================
M = requireModule("materials");
UPGRADE_GOLD = py.dict([[1, 15], [2, 40], [3, 110]]);
UPGRADE_QTY = 3;
CATEGORIES = [["upgrade", "Upgrades"], ["special", "Special"], ["weapon", "Weapons"], ["gear", "Gear"], ["accessory", "Accessories"], ["consumable", "Potions"]];

function _R(rid, cat, out, qty, gold, need, note = "", unlock = null) {
    return py.dict({id: rid, cat: cat, out: out, qty: qty, gold: gold, need: need, note: note, unlock: unlock});
}

RECIPES = [];
// ---------- 36 material upgrade chains ----------
for ([_fam, [_label, _chain]] of M.FAMILIES.items()) {
    for (_t of py.range(1, 4)) {
        RECIPES.append(_R(py.fmt("up_%s_%d", [_fam, _t], true), "upgrade", py.get(_chain, _t), 1, py.get(UPGRADE_GOLD, _t), py.dict([[py.get(_chain, _t - 1), UPGRADE_QTY]]), py.fmt("%s  -  tier %d into tier %d", [_label, _t, _t + 1], true)));
    }
}
// ---------- special material fusions ----------
RECIPES = py.iadd(RECIPES, [_R("sp_alloy", "special", "sp_alloy", 1, 600, py.dict({ach_4: 2, chr_4: 2, win_4: 1}), "Colourless strength wedded to pure colour."), _R("sp_state", "special", "sp_state", 1, 600, py.dict({prob_4: 3, vec_4: 1, star_4: 1}), "Hold every outcome open at once."), _R("sp_volumes", "special", "sp_volumes", 1, 600, py.dict({mag_4: 3, prin_4: 1}), "Three tomes bound into one teaching."), _R("sp_lens", "special", "sp_lens", 1, 600, py.dict({nim_4: 2, anti_4: 1, penny_4: 1}), "Ancient optics, ancient gearwork, one focus."), _R("sp_helios", "special", "sp_helios", 1, 2000, py.dict({star_4: 7, chr_4: 7, ach_4: 1}), "Seven stars and seven colours, wrung into one drop."), _R("sp_horus", "special", "sp_horus", 1, 8000, py.dict({sp_helios: 3, ach_4: 10, vec_4: 3}), "An eye assembled. Not yet awake."), _R("sp_demonic", "special", "sp_demonic", 1, 8000, py.dict({sp_helios: 1, chr_4: 10, ach_4: 10, star_4: 10}), "..."), _R("sp_seamemory", "special", "sp_seamemory", 1, 7000, py.dict({noct_4: 3, pearl_4: 3, penny_4: 3, chr_4: 1}), "Light, nacre and old copper, folded into one tide."), _R("sp_worldessence", "special", "sp_worldessence", 1, 14000, py.dict({sp_helios: 1, sp_seamemory: 1, chr_4: 4, ach_4: 5, star_4: 10}), "...")]);
// ---------- crafted WEAPONS ----------
RECIPES = py.iadd(RECIPES, [_R("cw_set3d", "weapon", "set3d", 1, 2400, py.dict({mag_2: 5, vec_2: 4}), "Fold the set once more than it allows."), _R("cw_taker", "weapon", "taker", 1, 3300, py.dict({ach_3: 4, nim_3: 3, win_3: 2}), "Silence, machined in."), _R("cw_voidmand", "weapon", "voidmand", 1, 4000, py.dict({ach_3: 5, chr_3: 4}), "Harvested from the borer itself."), _R("cw_geoconstruct", "weapon", "geoconstruct", 1, 5200, py.dict({vec_3: 5, win_3: 4, anti_3: 2}), "It assembles its own proof."), _R("cw_cosmicmand", "weapon", "cosmicmand", 1, 5600, py.dict({ach_4: 2, chr_4: 2, win_3: 4}), "They close on colour."), _R("cw_nautilusshell", "weapon", "nautilusshell", 1, 5600, py.dict({penny_3: 5, star_3: 3, prob_3: 3}), "Every chamber fires in sequence."), _R("cw_fishspear", "weapon", "fishspear", 1, 6400, py.dict({penny_4: 1, win_3: 5, prob_3: 3}), "It already knows where the target will be."), _R("cw_scourge", "weapon", "scourge", 1, 8200, py.dict({anti_4: 2, win_4: 2, star_4: 1}), "A lance long enough to reach the bottom."), _R("cw_dimgripper", "weapon", "dimgripper", 1, 8600, py.dict({vec_4: 2, prob_4: 2, nim_4: 1}), "Grips the space, not the thing."), _R("cw_axiomedge", "weapon", "axiomedge", 1, 13000, py.dict({prin_4: 3, mag_4: 2, nim_4: 2}), "Self-evident. Unanswerable."), _R("cw_polished_ar", "weapon", "polished_ar", 1, 14000, py.dict({sp_alloy: 1, march_4: 4, ach_4: 4, vec_4: 2}), "Reworked in superalloy."), _R("cw_polyblade", "weapon", "polyblade", 1, 16000, py.dict({sp_alloy: 1, ach_4: 2, march_4: 1}), "It shines brightly in the dark.")]);
// ---------- crafted GEAR ----------
RECIPES = py.iadd(RECIPES, [_R("cg_slimegel", "gear", "slimegel", 1, 60, py.dict({prob_1: 4, chr_1: 2}), "Set the gel, then wear it."), _R("cg_gatekeeper", "gear", "gatekeeper", 1, 180, py.dict({ach_1: 4, vec_1: 3}), "Standard issue at the gate."), _R("cg_ancientengineer", "gear", "ancientengineer", 1, 900, py.dict({anti_2: 4, vec_2: 2}), "It knows where things break."), _R("cg_railofficer", "gear", "railofficer", 1, 1400, py.dict({vec_2: 5, ach_2: 3, march_2: 2}), "Braid the cuffs yourself."), _R("cg_setguardian", "gear", "setguardian", 1, 2200, py.dict({mag_2: 4, prin_2: 4, ach_2: 2}), "Temple plate, re-forged."), _R("cg_brilliantset", "gear", "brilliantset", 1, 2800, py.dict({mag_3: 3, prin_3: 2, star_2: 2}), "Cut for the never-excluded."), _R("cg_colorlesssheets", "gear", "colorlesssheets", 1, 3200, py.dict({ach_3: 4, win_3: 2}), "Drained of hue on purpose."), _R("cg_glimmering", "gear", "glimmering", 1, 4000, py.dict({star_3: 4, chr_3: 3, nim_3: 2}), "One of the lightest clothing there is."), _R("cg_cosmicscales", "gear", "cosmicscales", 1, 4200, py.dict({ach_3: 5, chr_3: 3, win_3: 2}), "Each plate ate something."), _R("cg_isostone", "gear", "isostone", 1, 4400, py.dict({win_3: 5, ach_3: 3}), "Identical from every angle."), _R("cg_dragonbone", "gear", "dragonbone", 1, 4600, py.dict({prob_3: 4, mag_3: 3}), "From something still not extinct."), _R("cg_tropicalsuit", "gear", "tropicalsuit", 1, 4800, py.dict({penny_3: 4, prob_3: 3}), "Improvised, then perfected."), _R("cg_seahunter", "gear", "seahunter", 1, 5000, py.dict({penny_3: 5, win_3: 3}), "Scaled better than the prey was."), _R("cg_smallleviscale", "gear", "smallleviscale", 1, 5400, py.dict({anti_3: 5, win_3: 4}), "Small, by family standards."), _R("cg_trinityswim", "gear", "trinityswim", 1, 6000, py.dict({prin_3: 4, mag_3: 4, star_3: 2}), "Three islands, one cut."), _R("cg_illudinggear", "gear", "illudinggear", 1, 6400, py.dict({prob_4: 2, vec_4: 1, chr_3: 4}), "You were never there."), _R("cg_casual2", "gear", "casual2", 1, 6600, py.dict({march_3: 5, penny_3: 5, chr_3: 3}), "The second draft."), _R("cg_leviscale", "gear", "leviscale", 1, 6800, py.dict({anti_4: 2, win_4: 2, star_3: 4}), "Door-sized plating."), _R("cg_probcloak", "gear", "probcloak", 1, 11000, py.dict({sp_state: 1, prob_4: 2, win_4: 1}), "Damage becomes unlikely."), _R("cg_fineblacksuit", "gear", "fineblacksuit", 1, 12000, py.dict({sp_alloy: 1, ach_4: 4, march_4: 3, nim_4: 2}), "The room adjusts to you."), _R("cg_cleanwhiteshirt", "gear", "cleanwhiteshirt", 1, 12000, py.dict({sp_state: 1, chr_4: 4, star_4: 3, prin_4: 2}), "Nothing has ever touched it.")]);
// ---------- crafted ACCESSORIES ----------
RECIPES = py.iadd(RECIPES, [_R("ca_cantorrelic", "accessory", "cantorrelic", 1, 3000, py.dict({mag_3: 4, prin_3: 4}), "There is always more of it."), _R("ca_voidessence", "accessory", "voidessence", 1, 5400, py.dict({ach_4: 1, chr_4: 1, win_4: 1}), "Bottled appetite."), _R("ca_cosmiceye", "accessory", "cosmiceye", 1, 5800, py.dict({nim_4: 2, star_4: 1, prob_4: 1}), "It finds the seam."), _R("ca_ancientdna", "accessory", "ancientdna", 1, 6200, py.dict({prob_4: 2, mag_4: 2, prin_4: 1}), "Never needed revising."), _R("ca_markedpenny", "accessory", "markedpenny", 1, 6600, py.dict({penny_4: 3, march_4: 2}), "Its owner always got it back."), _R("ca_levianchor", "accessory", "levianchor", 1, 7400, py.dict({anti_4: 3, win_4: 3}), "It held something enormous."), _R("ca_islandrecollect", "accessory", "islandrecollect", 1, 7800, py.dict({march_4: 3, penny_4: 2, prin_4: 2}), "Three islands at once."), _R("ca_timetraveler", "accessory", "timetraveler", 1, 9000, py.dict({vec_4: 1, anti_4: 3, star_4: 3, nim_4: 2}), "The pendant that shifts time.", "glowcave"), _R("ca_mindlens", "accessory", "mindlens", 1, 9000, py.dict({sp_lens: 1, nim_3: 3, star_4: 1}), "See the answer before you finish reading."), _R("ca_tomecharm", "accessory", "tomecharm", 1, 9000, py.dict({sp_volumes: 1, mag_3: 3, prin_3: 2}), "Learning accelerates sharply."), _R("ca_superalloyjoker", "accessory", "superalloyjoker", 1, 15000, py.dict({sp_alloy: 2, prob_4: 5, nim_4: 3}), "Counts as whatever the moment requires."), _R("ca_eyeofhorus", "accessory", "eyeofhorus", 1, 111111, py.dict({sp_horus: 1, sp_lens: 2, sp_state: 100}), "..."), _R("ca_firstone", "accessory", "firstone", 1, 373737, py.dict({sp_demonic: 3, sp_quint: 1, sp_volumes: 3, sp_state: 100}), "..."), _R("ca_shootingstar", "accessory", "shootingstar", 1, 595959, py.dict({sp_quint: 1, sp_alloy: 17, sp_lens: 12, sp_volumes: 12, sp_state: 5, noct_4: 3, pearl_4: 3, star_4: 5, penny_4: 3, march_4: 3, anti_4: 3, prin_4: 3, prob_4: 3, vec_4: 3, ach_4: 3, chr_4: 3, win_4: 3, mag_4: 3, nim_4: 3}), "The Culmination of all things up until now.")]);
// ---------- crafted CONSUMABLES ----------
RECIPES = py.iadd(RECIPES, [_R("cc_hourglass", "consumable", "hourglass", 2, 10, py.dict({vec_1: 2, prob_1: 1}), "Cheap time, from spare scaling."), _R("cc_ward", "consumable", "ward", 2, 10, py.dict({ach_1: 2, win_1: 1}), "Stone and dull metal make a shield."), _R("cc_chalk", "consumable", "chalk", 2, 12, py.dict({chr_1: 2, mag_1: 1}), "Pigment plus a half-remembered trick."), _R("cc_elixir", "consumable", "elixir_l", 2, 14, py.dict({star_1: 2, penny_1: 1}), "Bottled starlight, tastes of copper."), _R("cc_dropt", "consumable", "tonic_drop", 1, 120, py.dict({prob_2: 3, march_2: 2}), "Luck, decanted.")]);

function by_cat(cat) {
    return (() => { const __r = []; for (const r of py.iter(RECIPES)) if (cat === "all" || py.eq(py.get(r, "cat"), cat)) __r.push(r); return __r; })();
}

function get(rid) {
    let r;
    for (r of py.iter(RECIPES)) {
        if (py.eq(py.get(r, "id"), rid)) {
            return r;
        }
    }
    return null;
}

function is_unlocked(records, r) {
    let u;
    u = r.get("unlock");
    if (!py.bool(u)) {
        return true;
    }
    return records.clears.get(u, 0) > 0;
}

function can_craft(player, r) {
    let mid, q;
    if (py.lt(player.gold, py.get(r, "gold"))) {
        return false;
    }
    for ([mid, q] of py.get(r, "need").items()) {
        if (player.count(mid) < q) {
            return false;
        }
    }
    return true;
}

function max_batch(player, r) {
    let mid, n, q;
    n = py.bool(py.get(r, "gold")) ? Math.floor(player.gold / py.get(r, "gold")) : 999;
    for ([mid, q] of py.get(r, "need").items()) {
        n = py.min(n, Math.floor(player.count(mid) / q));
    }
    return py.int(py.max(0, n));
}

function do_craft(player, r) {
    let mid, q;
    if (!py.bool(can_craft(player, r))) {
        return false;
    }
    player.gold -= py.get(r, "gold");
    for ([mid, q] of py.get(r, "need").items()) {
        player.remove_item(mid, q);
    }
    player.add_item(py.get(r, "out"), py.get(r, "qty"));
    return true;
}
});
