// ============================================================
// entities.js -- ported from entities.py
// ============================================================
defineModule("entities", function (__M) {
"use strict";
let ANY, ENEMY_DATA, ZONES, STAGES;
py.exports(__M, {
    Enemy: [() => Enemy, null],
    E: [() => E, null],
    MV: [() => MV, null],
    ANY: [() => ANY, (v) => { ANY = v; }],
    ENEMY_DATA: [() => ENEMY_DATA, (v) => { ENEMY_DATA = v; }],
    ZONES: [() => ZONES, (v) => { ZONES = v; }],
    zone_label: [() => zone_label, null],
    zone_pool: [() => zone_pool, null],
    S: [() => S, null],
    STAGES: [() => STAGES, (v) => { STAGES = v; }],
    make: [() => make, null],
    stage_by_id: [() => stage_by_id, null],
    stage_index: [() => stage_index, null],
    real_stages: [() => real_stages, null],
    prev_stage_id: [() => prev_stage_id, null],
    build_waves: [() => build_waves, null],
    wave_label: [() => wave_label, null],
    roster_label: [() => roster_label, null],
    roster_detail: [() => roster_detail, null],
});

// ============================================================
// entities.py  --  FULL REPLACEMENT  (v4.5)
//   roaming zone rosters · 2 new enemies · Sparkling Seaside
//   Cave Dweller duel flag
// ============================================================

class Enemy extends PyObject {
    __init__(data) {
        const self = this;
        self.id = py.get(data, "id");
        self.name = py.get(data, "name");
        self.max_hp = py.get(data, "hp");
        self.hp = py.get(data, "hp");
        self.atk = py.get(data, "atk");
        self.dfn = data.get("dfn", 0);
        self.gold = data.get("gold", 8);
        self.xp = data.get("xp", 6);
        self.diff = data.get("diff", 2);
        self.kinds = data.get("kinds", py.dict({arith: 1}));
        self.moves = data.get("moves", [py.dict({name: "Strike", dmg: 6, kind: "arith", diff: 2})]);
        self.sprite = data.get("sprite", py.get(data, "id"));
        self.scale = py.tuple(data.get("scale", [180, 180]));
        self.quip = data.get("quip", "");
        self.fps = data.get("fps", 6);
        self.force_choice = data.get("force_choice", false);
        self.duel = data.get("duel", false);
        self.rare_drops = py.list(data.get("rare_drops", []));
        self.future = data.get("future", "");
        self.special = data.get("special", "");
    }

    alive() {
        const self = this;
        return self.hp > 0;
    }
}

function E(id, name, hp, atk, dfn, gold, xp, diff, scale, kinds, quip, moves, future = "", special = "", force_choice = false, rare_drops = null, duel = false) {
    return py.dict({id: id, name: name, hp: hp, atk: atk, dfn: dfn, gold: gold, xp: xp, diff: diff, scale: scale, kinds: kinds, quip: quip, moves: moves, future: future, special: special, force_choice: force_choice, rare_drops: py.or(rare_drops, () => []), duel: duel});
}

function MV(name, dmg, kind, diff) {
    return py.dict({name: name, dmg: dmg, kind: kind, diff: diff});
}

ANY = "__all__";
// ===================== ACT I =====================
// ===================== ACT II =====================
// ===================== ACT III =====================
// ===================== ACT IV =====================
// ===================== ACT V =====================
// ===================== ACT VI =====================
// ===================== ACT VII =====================
// ===================== ACT VIII-IX =====================
ENEMY_DATA = (() => { const __r = new PyDict(); for (const d of [E("slime_pi", "Pi Slime", 48, 6, 0, 14, 12, 1, [170, 150], py.dict({arith: 5, compare: 1}), "It jiggles at 3.14 Hz.", [MV("Digit Splash", 7, "arith", 1)]), E("abacus_bat", "Serika", 62, 8, 1, 19, 17, 2, [180, 150], py.dict({arith: 3, chain: 2, flash: 1}), "", [MV("Bead Volley", 9, "arith", 2), MV("Echo Count", 11, "flash", 2)]), E("calc_slime", "Ayane", 70, 9, 1, 22, 20, 2, [150, 140], py.dict({rapid: 4, volley: 3, arith: 2}), "", [MV("Quick Split", 9, "rapid", 2), MV("Overflow", 11, "volley", 2)]), E("glyph_hound", "Haruka", 95, 11, 2, 28, 26, 3, [190, 160], py.dict({pattern: 4, compare: 3, logic: 1}), "", [MV("Mark Bite", 12, "pattern", 3), MV("Scent Cut", 14, "compare", 3)]), E("prime_wisp", "Mutsuki", 105, 11, 3, 31, 29, 3, [150, 175], py.dict({logic: 4, pattern: 2, arith: 1}), "", [MV("Factor Lance", 13, "logic", 3), MV("Sieve Burst", 15, "pattern", 3)]), E("sum_serpent", "Kayoko", 135, 13, 4, 38, 35, 4, [220, 160], py.dict({seq: 4, chain: 3}), "", [MV("Coil Chain", 15, "chain", 4), MV("Next Coil", 17, "seq", 4)]), E("sequent", "Aru", 155, 14, 4, 45, 42, 4, [190, 190], py.dict({seq: 5, chain: 2, algebra: 1}), "Heh heh. Good choice.", [MV("Next Term", 16, "seq", 4), MV("Recursion", 19, "chain", 4)]), E("echo_wraith", "Midori", 175, 15, 3, 48, 45, 5, [170, 200], py.dict({flash: 5, rapid: 2}), "I'm very proud of how this illustration turned out!", [MV("Afterimage", 17, "flash", 5), MV("Reverb", 20, "rapid", 5)]), E("mirror_shade", "Momoi", 195, 16, 5, 52, 48, 5, [185, 195], py.dict({absval: 5, logic: 2}), "", [MV("Reflect", 18, "absval", 5), MV("Magnitude", 21, "absval", 5)]), E("golem_x", "Neru", 235, 17, 6, 62, 58, 5, [210, 210], py.dict({algebra: 5, chain: 2, logic: 1}), "Shout! Give it everything you've got!", [MV("Substitute", 19, "algebra", 5), MV("Isolate", 23, "chain", 5)]), E("twin_root", "Karin", 265, 18, 6, 74, 70, 6, [230, 190], py.dict({simul: 5, algebra: 2}), "As you wish, Master.", [MV("Elimination", 21, "simul", 6), MV("Substitution", 25, "algebra", 6)]), E("matrix_weaver", "Chihiro", 300, 19, 7, 84, 80, 6, [225, 215], py.dict({matrix: 5, algebra: 2}), "New security vulnerability found.", [MV("Row Reduce", 23, "matrix", 6), MV("Determinant", 27, "matrix", 6)]), E("quartz_sentry", "Toki", 330, 20, 9, 90, 86, 7, [215, 230], py.dict({matrix: 4, geometry: 3, algebra: 2}), "Leave it to me. I'm both the perfect agent and the perfect maid.", [MV("Lattice Slam", 24, "matrix", 7), MV("Rigid Proof", 28, "geometry", 7)]), E("sophist", "Noa", 360, 21, 7, 96, 92, 7, [195, 215], py.dict({truth: 3, logicprop: 3, syllogism: 3}), "Will you come away with me to the realm of reason?", [MV("False Premise", 25, "syllogism", 7), MV("Equivocate", 29, "logicprop", 7)]), E("paradox", "Hare", 400, 22, 8, 110, 105, 8, [225, 225], py.dict({logicprop: 4, syllogism: 3, truth: 2}), "", [MV("Self Reference", 27, "logicprop", 8), MV("Contradiction", 31, "syllogism", 8)]), E("chrono_moth", "Koharu", 380, 23, 5, 102, 98, 8, [210, 180], py.dict({rapid: 4, volley: 3, compare: 3}), "Burn all the dirty stuff! Burn it!", [MV("Wingbeat", 26, "rapid", 8), MV("Dust Blink", 30, "volley", 8)]), E("mirage_fox", "Azusa", 400, 23, 6, 108, 104, 8, [215, 180], py.dict({estimate: 5, flash: 3, pattern: 2}), "All is futile, and life has no meaning. Though part of me wants to trust you.", [MV("Blur Step", 26, "estimate", 8), MV("Nine Tails", 31, "flash", 8)]), E("equilibrium", "Himari", 620, 26, 11, 185, 180, 9, [250, 250], py.dict({simul: 4, matrix: 4, algebra: 3}), "Haha! Is it finally time to shine for Millennium's super genius hacker?", [MV("Balance", 31, "simul", 9), MV("Transpose", 35, "matrix", 9), MV("Collapse Row", 39, "algebra", 9)]), E("archon", "Mika", 780, 29, 12, 260, 265, 9, [250, 250], py.dict({algebra: 3, seq: 3, logicprop: 2, syllogism: 2, chain: 2, simul: 2}), "BOSS. Thanks for waiting! It's my turn to jump in!", [MV("Lemma Strike", 32, "algebra", 9), MV("Induction", 36, "seq", 9), MV("Reductio", 41, "syllogism", 9)]), E("null", "Hoshino (Battle)", 1100, 34, 15, 560, 560, 10, [270, 270], py.dict({flash: 2, estimate: 2, pattern: 2, algebra: 2, seq: 2, simul: 2, matrix: 2, truth: 2, rapid: 2, volley: 2}), "BOSS. ~", [MV("Divide by Zero", 37, "rapid", 10), MV("Undefined", 42, "truth", 10), MV("Erasure", 47, "matrix", 10)]), E("illusory_goat", "Tomoe", 620, 34, 14, 275, 270, 9, [200, 185], py.dict({geometry: 4, pattern: 2, compare: 2}), "", [MV("Phantom Horn", 36, "geometry", 9), MV("False Footing", 40, "compare", 9)]), E("complex_bird", "Minori", 680, 36, 15, 300, 295, 10, [215, 180], py.dict({complex: 5, algebra: 2}), "All the pudding in Kivotos for the students who fight the good fight!", [MV("Imaginary Dive", 38, "complex", 10), MV("Conjugate", 42, "complex", 10)]), E("ice_spirit", "Cherino", 740, 38, 17, 325, 320, 10, [200, 225], py.dict({complex: 5, absval: 2, geometry: 1}), "Feel the glory of facing me!", [MV("Argand Frost", 40, "complex", 10), MV("Euler Bloom", 44, "complex", 11)]), E("circ_slime", "Hiyori", 820, 40, 17, 350, 345, 10, [185, 165], py.dict({conic: 5, geometry: 2}), "Oh, I got lucky today. Heehee...", [MV("Radius Roll", 42, "conic", 10), MV("Full Turn", 46, "geometry", 10)]), E("ellip_slime", "Misaki", 880, 42, 18, 375, 370, 10, [200, 165], py.dict({conic: 5, geometry: 2}), "There is no answer in such a huge void. Nevertheless...", [MV("Focus Lash", 43, "conic", 10), MV("Eccentric", 47, "conic", 11)]), E("para_slime", "Atsuko", 940, 43, 18, 395, 390, 10, [195, 180], py.dict({conic: 5, algebra: 2}), "I wish there were flowers on this path.", [MV("Vertex Drop", 44, "conic", 10), MV("Directrix", 48, "conic", 11)]), E("hyper_slime", "Saori", 1050, 46, 20, 440, 435, 10, [230, 175], py.dict({conic: 5, absval: 2}), "I'm still wandering the streets, but one day...", [MV("Asymptote", 47, "conic", 11), MV("Branch Split", 51, "absval", 10)]), E("div_chloro", "Mimori", 900, 42, 21, 390, 385, 10, [205, 215], py.dict({logicprop: 4, syllogism: 2, moles: 2}), "I still have a long way to go... but I'll show you the results of my training.", [MV("Mitosis", 43, "logicprop", 10), MV("Remainder Root", 47, "moles", 10)]), E("synth_gymno", "Kaho", 960, 44, 22, 410, 405, 10, [215, 220], py.dict({logicprop: 4, moles: 4}), "Allow me to show you Hyakkiyako's impeccable charm, Sensei.", [MV("Photolysis", 45, "logicprop", 10), MV("Reagent Burst", 49, "moles", 10)]), E("sand_eagle", "Shiroko (Cycling)", 1000, 47, 19, 430, 425, 10, [235, 195], py.dict({energy: 5, estimate: 2}), "Then, I'll talk to you later, Sensei.", [MV("Potential Dive", 48, "energy", 10), MV("Kinetic Rush", 52, "energy", 11)]), E("sand_worm", "Nonomi", 1100, 49, 22, 460, 455, 10, [250, 190], py.dict({energy: 5, arith: 2}), "Finally, it's time for me to make my move!", [MV("Normal Force", 50, "energy", 10), MV("Friction Coil", 55, "energy", 11)]), E("boole_pede", "Miyako", 1080, 48, 21, 455, 450, 10, [245, 180], py.dict({logicprop: 5, syllogism: 3}), "RABBIT 1. Begin the Operation.", [MV("And Gate", 49, "logicprop", 10), MV("Or Gate", 53, "syllogism", 11)]), E("forall", "Saki", 980, 46, 22, 440, 435, 10, [200, 215], py.dict({statement: 5, syllogism: 3}), "Call sign, RABBIT 2. Sensitivity is good.", [MV("Universal Claim", 47, "statement", 10), MV("No Counterexample", 51, "syllogism", 11)]), E("forsome", "Moe", 980, 46, 20, 440, 435, 10, [200, 215], py.dict({statement: 5, logicprop: 3}), "This is RABBIT 3. Where's the next bombing site?", [MV("Witness", 47, "statement", 10), MV("Existential Cut", 51, "logicprop", 10)]), E("rune_cat", "Miyu", 1150, 50, 22, 480, 475, 10, [205, 185], py.dict({settheory: 5, flash: 2}), "Th-This is RABBIT 4. D-Did you call...?", [MV("Glyph Swipe", 51, "settheory", 9), MV("Nine Marks", 55, "settheory", 10)]), E("getter", "Hinata", 1250, 52, 24, 500, 495, 10, [205, 215], py.dict({settheory: 6, logicprop: 2}), "Do you need help with something?", [MV("Retrieve", 53, "settheory", 11), MV("Membership", 57, "settheory", 12)]), E("setter", "Mari", 1250, 52, 24, 500, 495, 10, [205, 215], py.dict({settheory: 6, statement: 2}), "", [MV("Assign", 53, "settheory", 11), MV("Union Strike", 57, "settheory", 12)]), E("set_guard", "Sakurako", 1400, 55, 27, 545, 540, 10, [235, 240], py.dict({settheory: 5, statement: 3, syllogism: 2}), "Through every trial you face, I'll watch over you.", [MV("Intersect", 56, "settheory", 11), MV("Complement", 60, "settheory", 12), MV("Empty Set", 64, "statement", 11)]), E("set_fury", "Shiroko Terror", 2600, 66, 32, 1500, 1500, 10, [285, 285], py.dict({settheory: 5, statement: 3, logicprop: 3, syllogism: 2}), "BOSS. ......", [MV("Power Set", 68, "settheory", 12), MV("Disjoint Rend", 73, "settheory", 13), MV("Cardinality", 78, "statement", 12)]), E("ghost_bird", "Fubuki", 1550, 57, 25, 580, 575, 10, [215, 190], py.dict({matrix: 6, flash: 2}), "", [MV("Row Cry", 58, "matrix", 10), MV("Column Fade", 62, "matrix", 11)]), E("phantom_human", "Kirino", 1650, 59, 27, 615, 610, 10, [210, 230], py.dict({matrix: 6, flash: 2}), "", [MV("Transpose Step", 60, "matrix", 11), MV("Minor Grasp", 64, "matrix", 12)]), E("achro_human", "Kazusa", 1750, 61, 29, 650, 645, 10, [215, 235], py.dict({logicprop: 5, syllogism: 3}), "Oh, Sensei. I didn't expect to see you here.", [MV("Binary Verdict", 62, "logicprop", 11), MV("Exclusive Or", 67, "syllogism", 12)]), E("void_scallop", "Kanna (Swimsuit)", 1800, 62, 30, 670, 665, 10, [200, 185], py.dict({settheory: 4, matrix: 3, absval: 2}), "", [MV("Hinge Snap", 63, "matrix", 11), MV("Null Filter", 68, "settheory", 11)]), E("void_worm", "Hina", 3400, 72, 34, 1750, 1750, 10, [290, 290], py.dict({arith: 3, matrix: 4, logarithm: 4}), "BOSS. It's annoying, but I should take care of it. That's my job.", [MV("Devour Hue", 74, "matrix", 12), MV("Grey Tide", 79, "logarithm", 11), MV("Unmake", 85, "arith", 13)]), E("light_stinger", "Kanna", 1900, 64, 25, 690, 685, 10, [215, 185], py.dict({waves: 6, rapid: 2}), "I will serve the citizens faithfully.", [MV("C Strike", 65, "waves", 10), MV("Photon Volley", 70, "waves", 11)]), E("geo_small", "Kotori", 1950, 64, 31, 710, 705, 10, [200, 200], py.dict({geometry: 6, pattern: 2}), "", [MV("Edge Cut", 65, "geometry", 10), MV("Vertex Jab", 70, "geometry", 11)]), E("geo_large", "Utaha", 2300, 69, 36, 810, 805, 10, [270, 270], py.dict({geometry: 6, conic: 2}), "", [MV("Solid Angle", 71, "geometry", 12), MV("Tessellate", 76, "conic", 11)]), E("cave_dweller", "Yuuka", 2400, 70, 32, 1150, 1150, 10, [225, 225], py.dict([[ANY, 1]]), "She solves the SAME problem you do. Whoever finishes first strikes. Whoever is wrong strikes themselves.", [MV("Time Dilation", 70, ANY, 10), MV("Length Contraction", 76, ANY, 11), MV("Simultaneity", 83, ANY, 12)], "limits / relativity", "duel", undefined, [["sp_quint", 0.01]], true), E("tyranno", "Mina", 2500, 73, 33, 860, 855, 10, [275, 250], py.dict({limits: 6, algebra: 2}), "One must fight their own battles. No good comes from involving others.", [MV("Rate of Change", 74, "limits", 9), MV("Tangent Bite", 79, "limits", 10)]), E("brachio", "Shun", 2700, 72, 37, 900, 895, 10, [290, 275], py.dict({exponential: 6, seq: 2}), "Have you been waiting patiently for me? My, you're such a good kid.", [MV("Doubling Step", 73, "exponential", 9), MV("Growth Curve", 78, "exponential", 10)]), E("nautilus", "Rumi", 2400, 70, 39, 870, 865, 10, [225, 215], py.dict({arith: 6, chain: 2}), "Is anyone hungry?", [MV("Golden Coil", 71, "arith", 12), MV("Chamber Seal", 76, "chain", 11)], undefined, undefined, true), E("coelacanth", "Saya", 2500, 73, 36, 900, 895, 10, [240, 200], py.dict({arith: 4, seq: 4}), "Leave the experiments to me!", [MV("Deep Lunge", 74, "arith", 12), MV("Old Current", 79, "seq", 11)], undefined, undefined, true), E("tribal_person", "Iori (Swimsuit)", 2800, 74, 34, 930, 925, 10, [205, 225], py.dict({logicprop: 4, syllogism: 3}), "There had better not be any fools caught up in breaking the rules.", [MV("Tally Spear", 75, "logicprop", 11), MV("Rapid Count", 80, "syllogism", 12)]), E("tribal_phil", "Hina (Swimsuit)", 2950, 77, 36, 980, 975, 10, [210, 230], py.dict({syllogism: 4, statement: 3, logicprop: 3}), "My duties don't change simply because it is summertime.", [MV("First Principle", 78, "statement", 12), MV("Long Argument", 83, "syllogism", 13)]), E("log_gar", "Izumi (Swimsuit)", 3100, 78, 35, 1010, 1005, 10, [255, 190], py.dict({logarithm: 6, exponential: 2}), "", [MV("Base Change", 79, "logarithm", 11), MV("Decade Snap", 84, "logarithm", 12)]), E("seawise_hunter", "Tsurugi (Swimsuit)", 3250, 80, 36, 1040, 1035, 10, [215, 230], py.dict({waves: 6, estimate: 2}), "", [MV("Harpoon Read", 81, "waves", 11), MV("Tide Judgement", 86, "waves", 12)]), E("bio_fish", "Hifumi (Swimsuit)", 3300, 79, 34, 1060, 1055, 10, [225, 185], py.dict({waves: 4, functions: 4, exponential: 2}), "Ahaha... It's a bit embarrassing having such a plain swimsuit.", [MV("Cold Flare", 80, "waves", 11), MV("Bloom Pulse", 85, "functions", 12)], "waves and functions (LIVE)"), E("sailor", "Mashiro (Swimsuit)", 3400, 82, 33, 1100, 1095, 10, [210, 235], py.dict({probability: 5, cards: 3, estimate: 2}), "Justice doesn't back down, even in sweltering heat!", [MV("Loaded Odds", 83, "probability", 12), MV("Short Change", 88, "cards", 12), MV("Tall Tale", 93, "estimate", 11)], "probability (LIVE)"), E("temple_guard", "Shizuko (Swimsuit)", 3500, 82, 42, 1090, 1085, 10, [245, 250], py.dict({geometry: 5, matrix: 3}), "", [MV("Pillar Fall", 83, "geometry", 12), MV("Old Oath", 88, "matrix", 12)]), E("small_levi", "Azusa (Swimsuit)", 3800, 84, 40, 1150, 1145, 10, [280, 245], py.dict({seq: 4, matrix: 3, geometry: 2}), "The beach... I'm still not used to it.", [MV("Undertow", 85, "seq", 12), MV("Crush Depth", 90, "matrix", 12)]), E("abyss_levi", "Hoshino (Swimsuit)", 6800, 96, 46, 3200, 3200, 10, [290, 290], py.dict({arith: 1, chain: 1, seq: 1, algebra: 1, simul: 1, matrix: 2, absval: 1, logicprop: 2, statement: 1, syllogism: 1, settheory: 2, complex: 1, geometry: 2, conic: 1, waves: 2, energy: 1, functions: 1, relations: 1, exponential: 1, logarithm: 1, limits: 1, rapid: 1, volley: 1}), "BOSS. Come here, Sensei. It's really cool here.", [MV("Sounding Call", 98, "waves", 12), MV("Abyssal Coil", 105, "matrix", 13), MV("Pressure Wave", 112, "settheory", 12)]), E("transformer", "Hanako (Swimsuit)", 4100, 87, 43, 1230, 1225, 10, [260, 260], py.dict({matrix: 8, simul: 2}), "Oh... I'm soaked...", [MV("Rotation", 88, "matrix", 13), MV("Shear", 93, "simul", 12), MV("Reflection", 99, "matrix", 14)]), E("vector_creature", "Koharu (Swimsuit)", 4300, 89, 41, 1280, 1275, 10, [265, 235], py.dict({matrix: 6, absval: 2, geometry: 2}), "", [MV("Dot Lunge", 90, "absval", 12), MV("Cross Sweep", 96, "matrix", 14)]), E("beach_jelly", "Ui (Swimsuit)", 4500, 88, 39, 1330, 1325, 10, [205, 225], py.dict({functions: 6, relations: 3, flash: 2}), "Ugh. Ugh... Grr... This darn...", [MV("Drift Sting", 89, "functions", 11), MV("Bloom", 95, "functions", 12)]), E("beach_sala", "Hinata (Swimsuit)", 4700, 90, 41, 1380, 1375, 10, [230, 195], py.dict({exponential: 6, rapid: 2}), "Is that heavy? Would you like me to carry your bags?", [MV("Sun Dash", 91, "exponential", 11), MV("Tail Volley", 97, "exponential", 12)]), E("petty_thief", "Kasumi", 4600, 89, 38, 1350, 1345, 10, [200, 225], py.dict({limits: 6, rapid: 2}), "Have I ever told you the true meaning of hot spring development?", [MV("Snatch", 90, "limits", 12), MV("Pocket Dip", 96, "limits", 13)]), E("troublemaker", "Junko", 4900, 92, 41, 1420, 1415, 10, [205, 230], py.dict({byparts: 8}), "", [MV("Shove", 93, "byparts", 10), MV("Stir Up", 99, "byparts", 11)]), E("street_thug", "Haruna", 5100, 94, 43, 1480, 1475, 10, [215, 235], py.dict({limits: 6, rapid: 2}), "Shall we explore the world of fine dining?", [MV("Haymaker", 95, "limits", 11), MV("Combination", 101, "limits", 12)]), E("street_gangster", "Izumi", 5600, 98, 46, 1620, 1615, 10, [225, 245], py.dict({integral: 7, calculus: 2}), "The world is full of delicious food!", [MV("Protection", 99, "integral", 11), MV("Crew Rush", 106, "integral", 12), MV("Last Word", 113, "calculus", 12)]), E("covert_ops", "Kayoko (Dress)", 6000, 101, 47, 1740, 1735, 10, [215, 240], py.dict({waves: 5, probability: 4, rapid: 1}), "......", [MV("Signal Intercept", 102, "waves", 12), MV("Risk Assessment", 109, "probability", 11)]), E("party_tryhard", "Aru (Dress)", 6200, 103, 45, 1800, 1795, 10, [210, 240], py.dict({volley: 5, probability: 4, rapid: 2}), "", [MV("Buzzer Mash", 104, "volley", 12), MV("Odds Call", 111, "probability", 11)]), E("blackjack_table", "Toki (Bunny)", 6600, 106, 52, 1900, 1895, 10, [275, 210], py.dict({cards: 7, probability: 2}), "I am ready to commence operation at anytime. ...Is there a problem with my outfit?", [MV("Deal", 107, "cards", 11), MV("Hit or Stand", 114, "cards", 12)]), E("casino_cheater", "Asuna (Bunny)", 7200, 111, 50, 2100, 2095, 10, [225, 245], py.dict({cards: 6, probability: 4}), "BOSS. Let's have fun again, Master!", [MV("Marked Deck", 112, "cards", 13), MV("Second Deal", 119, "probability", 13), MV("Count the Shoe", 127, "cards", 14)]), E("game_console", "Yuzu", 10, 4, 0, 2, 2, 1, [240, 190], py.dict({arith: 1}), "SPECIAL. Set your own rules and drill against her.", [MV("Buzz", 4, "arith", 1)], undefined, "practice_target")]) __r.__setitem__(py.get(d, "id"), d); return __r; })();
// ================================================================
//  ZONES  —  enemies roam within an act instead of being pinned
//  A nested list is a pair that always appears TOGETHER on screen.
// ================================================================
ZONES = py.dict({grove: ["Abydos Outskirts", ["slime_pi", "abacus_bat", "calc_slime"]], hollow: ["Gehenna Back Alleys", ["glyph_hound", "prime_wisp", "sum_serpent", "sequent", "calc_slime"]], town: ["Millennium Science School", ["sequent", "golem_x", "mirror_shade", "echo_wraith", "twin_root"]], vault: ["Millennium Seminar Tower", ["matrix_weaver", "quartz_sentry", "sophist", "paradox"]], dunes: ["Trinity General School", ["chrono_moth", "mirage_fox", "paradox", "mirror_shade"]], void: ["Outskirts of Kivotos", ["equilibrium", "paradox", "matrix_weaver"]], riemann: ["Red Winter Mountains", ["illusory_goat", "complex_bird", "ice_spirit"]], ruins: ["Arius Ruins", ["ice_spirit", "circ_slime", "ellip_slime", "para_slime", "hyper_slime", "achro_human", "div_chloro", "synth_gymno"]], desert: ["Abydos Desert", ["sand_eagle", "sand_worm", "hyper_slime"]], sector: ["SRT Rail Yards", ["boole_pede", ["forall", "forsome"], "rune_cat", "achro_human"]], temple: ["Trinity Catacombs", ["rune_cat", ["getter", "setter"], "set_guard"]], colour: ["Valkyrie Police District", ["ghost_bird", "phantom_human", "void_scallop", "achro_human", "light_stinger"]], constr: ["Engineering Club Workshop", ["geo_small", "geo_large", "light_stinger", "void_scallop"]], fossil: ["Shanhaijing Peaks", ["tyranno", "brachio", "nautilus", "coelacanth"]], shore: ["Ancient Shores", ["nautilus", "coelacanth", "log_gar", "bio_fish"]], islands: ["Marchinbar Islands", ["tribal_person", "tribal_phil", "sailor", "seawise_hunter"]], sea: ["The Open Sea", ["log_gar", "seawise_hunter", "sailor", "bio_fish", "small_levi"]], usea: ["Undersea Temple", ["temple_guard", "small_levi", "log_gar"]], distort: ["Sea of Distortion", ["transformer", "vector_creature", "small_levi"]], sparkle: ["The Sparkling Coast", ["bio_fish", "beach_jelly", "sailor", "beach_sala"]], coast: ["The Trinity Coast", ["beach_jelly", "beach_sala", "coelacanth", "bio_fish"]], street: ["Kivotos Back Streets", ["street_thug", "street_gangster", "petty_thief", "troublemaker"]], hotel: ["The Seaside Hotel", ["covert_ops", "party_tryhard", "troublemaker", "street_gangster"]], casino: ["The Casino Floor", ["blackjack_table", "casino_cheater", "covert_ops"]]});

function zone_label(key) {
    let z;
    z = ZONES.get(key);
    return py.bool(z) ? py.get(z, 0) : "Unknown";
}

function zone_pool(key) {
    let z;
    z = ZONES.get(key);
    return py.bool(z) ? py.list(py.get(z, 1)) : [];
}

// ================================================================
//  STAGES
// ================================================================
function S(id, name, unlock, rec, desc, enemies, skills, drops, special = null, zone = null, boss = null, waves = 2) {
    return py.dict({id: id, name: name, unlock: unlock, rec_level: rec, bg: "bg_" + (zone || id), desc: desc, enemies: enemies, skills: skills, drops: drops, special: special, zone: zone, boss: boss, waves: waves});
}

// ---------------- ACT I ----------------
// ---------------- ACT II ----------------
// ---------------- ACT III ----------------
// ---------------- ACT IV ----------------
// ---------------- ACT V ----------------
// ---------------- ACT VI ----------------
// ---------------- ACT VII ----------------
// ---------------- ACT VIII-IX ----------------
STAGES = [S("gamebar_night", "Game Development Club (Night)", 0, 1, "PRACTICE. Choose any question type, a difficulty from 1 to 20, the question count and the clock, then drill against Yuzu.", ["game_console"], ["arith"], [], "practice"), S("grove", "Abydos Outskirts", 0, 1, "Sand on the streets and a school that refuses to close. A place to find your rhythm.", ["slime_pi"], ["arith", "volley"], ["penny", "prob"], undefined, "grove", undefined, 1), S("belfry", "Abydos High School", 1, 2, "The Foreclosure Task Force keeps watch. Two of them, back to back.", ["slime_pi", "abacus_bat"], ["arith", "chain", "flash"], ["marchin", "vector"], undefined, "grove", undefined, 2), S("warrens", "Abydos Downtown", 2, 3, "Empty shops, quick hands. Everything here moves before you finish thinking.", ["calc_slime", "abacus_bat"], ["rapid", "volley", "compare"], ["prob", "chroma"], undefined, "grove", undefined, 2), S("hollow", "Gehenna Back Alleys", 4, 4, "Problem Solver 68 is open for business, whether you hired them or not.", ["glyph_hound", "prime_wisp"], ["logic", "pattern", "compare"], ["nimrud", "penny"], undefined, "hollow", undefined, 2), S("spiral", "Problem Solver 68 Office", 6, 5, "A very serious company with a very small office. Find the rule before they find you.", ["sum_serpent", "sequent"], ["seq", "chain"], ["vector", "star"], undefined, "hollow", undefined, 2), S("towncenter", "Millennium Campus", 8, 6, "Science, games and a great deal of unresolved algebra.", ["sequent", "golem_x"], ["algebra", "chain"], ["achro", "marchin"], undefined, "town", undefined, 2), S("townmarket", "Game Development Club", 10, 7, "The twins are mid-playtest and do not want to be interrupted.", ["mirror_shade", "echo_wraith"], ["absval", "flash"], ["winni", "chroma"], undefined, "town", undefined, 2), S("citygate", "Cleaning & Clearing HQ", 13, 8, "Two agents, two conditions. Satisfy both or turn back.", ["twin_root", "golem_x"], ["simul", "algebra"], ["vector", "principia"], undefined, "town", undefined, 3), S("vault", "Veritas Server Room", 16, 9, "Rows and columns of data, sealed for a reason.", ["matrix_weaver", "quartz_sentry"], ["matrix", "geometry"], ["achro", "anti"], undefined, "vault", undefined, 2), S("court", "The Seminar Office", 19, 11, "Arguments that sound correct. Most of them are not.", ["sophist", "paradox"], ["truth", "logicprop", "syllogism"], ["principia", "magic"], undefined, "vault", undefined, 2), S("dunes", "Trinity Courtyard", 22, 12, "Polite smiles and fast tempers. Precision will be too slow out here.", ["chrono_moth", "mirage_fox"], ["estimate", "rapid", "volley"], ["prob", "star"], undefined, "dunes", undefined, 2), S("athenaeum", "Trinity Assembly Hall", 26, 14, "BOSS - Mika. Everything you have learned, at once.", ["paradox", "archon"], ["algebra", "seq", "syllogism", "simul"], ["magic", "nimrud", "principia"], undefined, "dunes", "archon", 2), S("void", "The Abydos Frontier", 32, 17, "BOSS - Hoshino. Beating her does not end anything - it opens the road.", ["equilibrium", "null"], ["simul", "matrix", "rapid", "truth"], ["anti", "winni", "star", "achro"], undefined, "void", "null", 2), S("riemann_base", "Red Winter Foothills", 35, 18, "The road past Abydos climbs north. Thin air, thinner patience.", ["illusory_goat", "complex_bird"], ["geometry", "complex"], ["star", "achro"], undefined, "riemann", undefined, 2), S("riemann_summit", "Red Winter Federal Academy", 38, 19, "The First Secretary is holding a rally. Attendance is mandatory.", ["complex_bird", "ice_spirit"], ["complex", "absval"], ["star", "nimrud"], undefined, "riemann", undefined, 3), S("ruins_boreal", "Arius Outer Ruins", 41, 20, "Frozen colonnades. Whatever trained here survived the cold.", ["ice_spirit", "circ_slime"], ["complex", "conic"], ["anti", "winni"], undefined, "ruins", undefined, 2), S("ruins_temperate", "Arius Courtyard", 44, 21, "Grass through flagstones. The friendliest quarter of a closed school.", ["ellip_slime", "achro_human"], ["conic", "logicprop"], ["anti", "principia"], undefined, "ruins", undefined, 2), S("ruins_jungle", "Hyakkiyako Overgrowth", 47, 22, "The plants took this district back and improved on it.", ["div_chloro", "synth_gymno", "para_slime"], ["logicprop", "moles", "conic"], ["chroma", "prob"], undefined, "ruins", undefined, 3), S("ruins_desert", "Abydos Dunes", 50, 23, "Heat, sand, and two people who know this desert far better than you do.", ["sand_eagle", "sand_worm"], ["energy"], ["achro", "vector"], undefined, "desert", undefined, 2), S("outskirts", "Arius Outskirts", 53, 24, "Where the old map finally gives up and becomes wilderness.", ["hyper_slime", "boole_pede"], ["conic", "logicprop"], ["anti", "magic"], undefined, "sector", undefined, 2), S("sector37", "SRT Rail Yard 37", 56, 25, "RABBIT Squad has set up camp beside the departure boards.", ["boole_pede", ["forall", "forsome"]], ["logicprop", "statement"], ["vector", "achro"], undefined, "sector", undefined, 2), S("sector42", "SRT Rail Yard 42", 59, 26, "The end of the line, and an ambush at every switch.", [["forall", "forsome"], "rune_cat"], ["statement", "syllogism"], ["vector", "marchin"], undefined, "sector", undefined, 3), S("set_entrance", "Trinity Catacombs Entrance", 62, 27, "The Sisterhood decides who enters. It will decide about you.", ["rune_cat", ["getter", "setter"]], ["settheory"], ["magic", "principia"], undefined, "temple", undefined, 2), S("set_halls", "Trinity Catacombs Halls", 65, 28, "Corridors that intersect, unite, and occasionally exclude.", [["getter", "setter"], "set_guard"], ["settheory", "statement"], ["magic", "principia"], undefined, "temple", undefined, 3), S("set_grand", "The Deepest Catacomb", 68, 30, "BOSS - Shiroko Terror. Something that should not be here, at full strength.", ["set_guard", "set_fury"], ["settheory", "statement", "logicprop"], ["magic", "principia", "star"], undefined, "temple", "set_fury", 2), S("glasswood", "Valkyrie Patrol Route", 72, 31, "Police tape, half-eaten donuts, and a very bored patrol.", ["ghost_bird", "sand_worm"], ["matrix", "energy"], ["nimrud", "chroma"], undefined, "colour", undefined, 2), S("soundless", "Valkyrie Training Grounds", 75, 32, "Open ground with no cover whatsoever.", ["ghost_bird", "void_scallop"], ["matrix", "settheory"], ["winni", "prob"], undefined, "colour", undefined, 2), S("achroplains", "Valkyrie Headquarters", 78, 33, "The paperwork drains the colour out of everything.", ["phantom_human", "void_scallop"], ["matrix", "settheory"], ["achro", "winni"], undefined, "colour", undefined, 3), S("parthenon", "Gehenna Prefect Office", 82, 35, "BOSS - Hina. The Prefect Team Chairwoman, and she is not in a good mood.", ["phantom_human", "void_worm"], ["matrix", "logarithm", "arith"], ["achro", "chroma", "winni"], undefined, "colour", "void_worm", 2), S("distortfield", "Engineering Club Testing Range", 86, 36, "Every prototype here was tested exactly once.", ["light_stinger", "geo_small"], ["waves", "geometry"], ["chroma", "nimrud"], undefined, "constr", undefined, 2), S("constructs", "Engineering Club Workshop", 90, 37, "Machines the size of cathedrals, still waiting for a demo.", ["geo_small", "geo_large"], ["geometry", "conic"], ["vector", "achro"], undefined, "constr", undefined, 3), S("glowcave", "The Seminar Exam Hall", 94, 38, "Yuuka does not take turns. You both face the same problem, and the faster answer lands the blow.", ["cave_dweller"], ["limits", "geometry", "arith"], ["star", "chroma"], undefined, undefined, undefined, 1), S("fossiljungle", "Shanhaijing Mountain Path", 98, 39, "Old training grounds that nobody told to retire.", ["tyranno", "brachio"], ["limits", "exponential"], ["prob", "magic"], undefined, "fossil", undefined, 2), S("prehistoric", "Shanhaijing Lakeside", 102, 40, "Calm water and a very patient teacher.", ["nautilus", "coelacanth"], ["arith", "seq"], ["penny", "winni", "pearl"], undefined, "shore", undefined, 2), S("marchinbar", "Marchinbar Islands", 106, 41, "A summer camp with a strict schedule and stricter counselors.", ["tribal_person", "tribal_phil"], ["logicprop", "statement"], ["marchin", "penny"], undefined, "islands", undefined, 2), S("calmsea", "Calm Sea", 110, 42, "Flat water. The hunting is excellent, in both directions.", ["log_gar", "seawise_hunter"], ["logarithm", "waves"], ["penny", "prob", "pearl"], undefined, "sea", undefined, 2), S("usea_entrance", "Undersea Temple Entrance", 114, 43, "A doorway that has been underwater for a very long time.", ["temple_guard", "log_gar"], ["geometry", "logarithm"], ["anti", "marchin"], undefined, "usea", undefined, 2), S("usea_waterways", "Undersea Temple Waterways", 118, 44, "Channels cut for water that was meant to obey.", ["temple_guard", "small_levi"], ["geometry", "seq"], ["anti", "winni"], undefined, "usea", undefined, 3), S("usea_grand", "Undersea Temple Grand Hall", 122, 46, "BOSS - Hoshino (Swimsuit). On vacation, and still the strongest in the room.", ["small_levi", "abyss_levi"], ["waves", "settheory", "matrix"], ["anti", "star", "principia"], undefined, "usea", "abyss_levi", 2), S("distortsea", "Sea of Distortion", 127, 47, "Every wave here is a transformation of the last one.", ["transformer", "vector_creature"], ["matrix", "simul", "absval"], ["prob", "vector", "noct"], undefined, "distort", undefined, 2), S("trinity", "Trinity Isles", 132, 48, "Three islands, and something drifting between them.", ["transformer", "beach_jelly"], ["matrix", "functions", "relations"], ["principia", "magic", "vector"], undefined, "distort", undefined, 2), S("sparkleseaside", "Sparkling Seaside", 135, 48, "The water itself answers when you disturb it. Nobody sleeps here.", ["bio_fish", "sailor"], ["waves", "functions", "probability"], ["pearl", "noct", "penny"], undefined, "sparkle", undefined, 3), S("trinityseaside", "Trinity Seaside", 139, 49, "The tide comes in. It has always been coming in.", ["coelacanth", "beach_jelly", "beach_sala"], ["arith", "functions", "relations", "exponential"], ["star", "nimrud", "noct"], undefined, "coast", undefined, 3), S("beachmarket", "Black Market", 144, 50, "Stalls, salt air, and somebody collecting from every one of them.", ["street_thug", "street_gangster"], ["limits", "integral"], ["penny", "marchin", "chroma"], undefined, "street", undefined, 2), S("seasidecity", "Kivotos Back Streets", 150, 52, "The block runs on small crimes and very fast arithmetic.", ["troublemaker", "petty_thief"], ["byparts", "limits"], ["marchin", "penny", "achro"], undefined, "street", undefined, 3), S("seasidemall", "Seaside Mall", 155, 54, "Four floors of retail, and at least one person who does not shop.", ["troublemaker", "covert_ops"], ["byparts", "waves", "probability"], ["chroma", "marchin", "star"], undefined, "hotel", undefined, 2), S("gamebar", "Seaside Hotel (Party Hall)", 159, 56, "Trivia night. The stakes are higher than the prize suggests.", ["party_tryhard", "covert_ops"], ["volley", "probability", "waves"], ["prob", "magic", "penny"], undefined, "hotel", undefined, 3), S("casino", "Seaside Hotel (Casino)", 162, 58, "The current end of the road. The house has already counted the deck.", ["blackjack_table", "casino_cheater"], ["cards", "probability"], ["prob", "marchin", "star", "magic"], undefined, "casino", "casino_cheater", 3)];

function make(enemy_id) {
    return new Enemy(py.get(ENEMY_DATA, enemy_id));
}

function stage_by_id(sid) {
    let s;
    for (s of py.iter(STAGES)) {
        if (py.eq(py.get(s, "id"), sid)) {
            return s;
        }
    }
    return null;
}

function stage_index(sid) {
    let i, s;
    for ([i, s] of py.enumerate(STAGES)) {
        if (py.eq(py.get(s, "id"), sid)) {
            return i;
        }
    }
    return 0;
}

function real_stages() {
    return (() => { const __r = []; for (const s of py.iter(STAGES)) if (!py.bool(s.get("special"))) __r.push(s); return __r; })();
}

function prev_stage_id(sid) {
    let i, real, s;
    real = real_stages();
    for ([i, s] of py.enumerate(real)) {
        if (py.eq(py.get(s, "id"), sid)) {
            return i > 0 ? py.get(py.get(real, i - 1), "id") : null;
        }
    }
    return null;
}

function build_waves(stage, rng = null) {
    /*
     * Returns a list of wave entries. Each entry is an enemy id or a
     * two-id list (a pair that appears together). Bosses are always last.
     *
     */
    let boss, k, n, out, picks, pool, src;
    rng = py.or(rng, () => py.random);
    boss = stage.get("boss");
    n = py.max(1, py.int(stage.get("waves", 2)));
    pool = zone_pool(stage.get("zone"));
    out = [];
    if (py.bool(pool)) {
        k = n - (py.bool(boss) ? 1 : 0);
        if (k > 0) {
            if (k <= py.len(pool)) {
                picks = rng.sample(pool, k);
            } else {
                picks = py.range(k).map((_) => rng.choice(pool));
            }
            rng.shuffle(picks);
            out.extend(picks);
        }
    } else {
        src = py.list(stage.get("enemies", []));
        if (py.bool(boss) && py.bool(src) && py.eq(py.get(src, -1), boss)) {
            src = py.slice(src, null, -1);
        }
        out.extend(src);
    }
    if (py.bool(boss)) {
        out.append(boss);
    }
    if (!py.bool(out)) {
        out = py.list(stage.get("enemies", ["slime_pi"]));
    }
    return out;
}

function wave_label(entry) {
    if (Array.isArray(entry)) {
        return " & ".join(Array.from(py.iter(entry), (e) => py.get(py.get(ENEMY_DATA, e), "name")));
    }
    return py.get(py.get(ENEMY_DATA, entry), "name");
}

function roster_label(stage) {
    // Short human description of who might turn up.
    let boss, txt, z;
    if (py.bool(stage.get("special"))) {
        return wave_label(py.get(py.get(stage, "enemies"), 0));
    }
    z = stage.get("zone");
    boss = stage.get("boss");
    if (py.bool(z)) {
        txt = py.fmt("%s  (roaming)", zone_label(z));
        if (py.bool(boss)) {
            txt = py.iadd(txt, py.fmt("   >   %s", py.get(py.get(ENEMY_DATA, boss), "name")));
        }
        return txt;
    }
    return "  >  ".join(Array.from(py.iter(py.get(stage, "enemies")), (e) => wave_label(e)));
}

function roster_detail(stage) {
    // Full list of who can appear, for the stage detail panel.
    let bn, boss, e, names, z;
    if (py.bool(stage.get("special"))) {
        return wave_label(py.get(py.get(stage, "enemies"), 0));
    }
    z = stage.get("zone");
    names = [];
    if (py.bool(z)) {
        for (e of py.iter(zone_pool(z))) {
            names.append(wave_label(e));
        }
    } else {
        for (e of py.iter(stage.get("enemies", []))) {
            names.append(wave_label(e));
        }
    }
    boss = stage.get("boss");
    if (py.bool(boss)) {
        bn = py.get(py.get(ENEMY_DATA, boss), "name");
        names = py.add((() => { const __r = []; for (const n of py.iter(names)) if (py.ne(n, bn)) __r.push(n); return __r; })(), [py.fmt("%s (boss)", bn)]);
    }
    return ",  ".join(names);
}
});
