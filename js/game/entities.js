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
ENEMY_DATA = (() => { const __r = new PyDict(); for (const d of [E("slime_pi", "Pi Slime", 48, 6, 0, 14, 12, 1, [170, 150], py.dict({arith: 5, compare: 1}), "It jiggles at 3.14 Hz.", [MV("Digit Splash", 7, "arith", 1)]), E("abacus_bat", "Abacus Bat", 62, 8, 1, 19, 17, 2, [180, 150], py.dict({arith: 3, chain: 2, flash: 1}), "Clicks beads as it flaps.", [MV("Bead Volley", 9, "arith", 2), MV("Echo Count", 11, "flash", 2)]), E("calc_slime", "Calculation Slime", 70, 9, 1, 22, 20, 2, [150, 140], py.dict({rapid: 4, volley: 3, arith: 2}), "It works faster than it thinks.", [MV("Quick Split", 9, "rapid", 2), MV("Overflow", 11, "volley", 2)]), E("glyph_hound", "Glyph Hound", 95, 11, 2, 28, 26, 3, [190, 160], py.dict({pattern: 4, compare: 3, logic: 1}), "It hunts by shape, not scent.", [MV("Mark Bite", 12, "pattern", 3), MV("Scent Cut", 14, "compare", 3)]), E("prime_wisp", "Prime Wisp", 105, 11, 3, 31, 29, 3, [150, 175], py.dict({logic: 4, pattern: 2, arith: 1}), "Indivisible. Mostly.", [MV("Factor Lance", 13, "logic", 3), MV("Sieve Burst", 15, "pattern", 3)]), E("sum_serpent", "Sum Serpent", 135, 13, 4, 38, 35, 4, [220, 160], py.dict({seq: 4, chain: 3}), "Each coil larger than the last.", [MV("Coil Chain", 15, "chain", 4), MV("Next Coil", 17, "seq", 4)]), E("sequent", "The Sequent", 155, 14, 4, 45, 42, 4, [190, 190], py.dict({seq: 5, chain: 2, algebra: 1}), "It knows what comes next.", [MV("Next Term", 16, "seq", 4), MV("Recursion", 19, "chain", 4)]), E("echo_wraith", "Echo Wraith", 175, 15, 3, 48, 45, 5, [170, 200], py.dict({flash: 5, rapid: 2}), "Repeats what you have already forgotten.", [MV("Afterimage", 17, "flash", 5), MV("Reverb", 20, "rapid", 5)]), E("mirror_shade", "Mirror Shade", 195, 16, 5, 52, 48, 5, [185, 195], py.dict({absval: 5, logic: 2}), "Distance only. Never direction.", [MV("Reflect", 18, "absval", 5), MV("Magnitude", 21, "absval", 5)]), E("golem_x", "Golem X", 235, 17, 6, 62, 58, 5, [210, 210], py.dict({algebra: 5, chain: 2, logic: 1}), "Solve for it before it solves you.", [MV("Substitute", 19, "algebra", 5), MV("Isolate", 23, "chain", 5)]), E("twin_root", "Twin Root", 265, 18, 6, 74, 70, 6, [230, 190], py.dict({simul: 5, algebra: 2}), "Two problems wearing one body.", [MV("Elimination", 21, "simul", 6), MV("Substitution", 25, "algebra", 6)]), E("matrix_weaver", "Matrix Weaver", 300, 19, 7, 84, 80, 6, [225, 215], py.dict({matrix: 5, algebra: 2}), "It arranges you into rows.", [MV("Row Reduce", 23, "matrix", 6), MV("Determinant", 27, "matrix", 6)]), E("quartz_sentry", "Quartz Sentry", 330, 20, 9, 90, 86, 7, [215, 230], py.dict({matrix: 4, geometry: 3, algebra: 2}), "Geometry given a duty.", [MV("Lattice Slam", 24, "matrix", 7), MV("Rigid Proof", 28, "geometry", 7)]), E("sophist", "The Sophist", 360, 21, 7, 96, 92, 7, [195, 215], py.dict({truth: 3, logicprop: 3, syllogism: 3}), "Every word of it is almost true.", [MV("False Premise", 25, "syllogism", 7), MV("Equivocate", 29, "logicprop", 7)]), E("paradox", "Paradox", 400, 22, 8, 110, 105, 8, [225, 225], py.dict({logicprop: 4, syllogism: 3, truth: 2}), "This enemy does not exist.", [MV("Self Reference", 27, "logicprop", 8), MV("Contradiction", 31, "syllogism", 8)]), E("chrono_moth", "Chrono Moth", 380, 23, 5, 102, 98, 8, [210, 180], py.dict({rapid: 4, volley: 3, compare: 3}), "It eats the seconds you need.", [MV("Wingbeat", 26, "rapid", 8), MV("Dust Blink", 30, "volley", 8)]), E("mirage_fox", "Mirage Fox", 400, 23, 6, 108, 104, 8, [215, 180], py.dict({estimate: 5, flash: 3, pattern: 2}), "Never quite the number you expect.", [MV("Blur Step", 26, "estimate", 8), MV("Nine Tails", 31, "flash", 8)]), E("equilibrium", "Equilibrium", 620, 26, 11, 185, 180, 9, [250, 250], py.dict({simul: 4, matrix: 4, algebra: 3}), "Both sides. Always balanced.", [MV("Balance", 31, "simul", 9), MV("Transpose", 35, "matrix", 9), MV("Collapse Row", 39, "algebra", 9)]), E("archon", "Archon of Proof", 780, 29, 12, 260, 265, 9, [250, 250], py.dict({algebra: 3, seq: 3, logicprop: 2, syllogism: 2, chain: 2, simul: 2}), "QED, it says. Prematurely.", [MV("Lemma Strike", 32, "algebra", 9), MV("Induction", 36, "seq", 9), MV("Reductio", 41, "syllogism", 9)]), E("null", "Null", 1100, 34, 15, 560, 560, 10, [270, 270], py.dict({flash: 2, estimate: 2, pattern: 2, algebra: 2, seq: 2, simul: 2, matrix: 2, truth: 2, rapid: 2, volley: 2}), "It is the absence of an answer. It is not the end.", [MV("Divide by Zero", 37, "rapid", 10), MV("Undefined", 42, "truth", 10), MV("Erasure", 47, "matrix", 10)]), E("illusory_goat", "Illusory Goat", 620, 34, 14, 275, 270, 9, [200, 185], py.dict({geometry: 4, pattern: 2, compare: 2}), "It stands on a ledge that is not there.", [MV("Phantom Horn", 36, "geometry", 9), MV("False Footing", 40, "compare", 9)]), E("complex_bird", "Complex Bird", 680, 36, 15, 300, 295, 10, [215, 180], py.dict({complex: 5, algebra: 2}), "Its shadow falls on an axis you cannot see.", [MV("Imaginary Dive", 38, "complex", 10), MV("Conjugate", 42, "complex", 10)]), E("ice_spirit", "Complex Ice Spirit", 740, 38, 17, 325, 320, 10, [200, 225], py.dict({complex: 5, absval: 2, geometry: 1}), "Real on the surface. Imaginary all the way down.", [MV("Argand Frost", 40, "complex", 10), MV("Euler Bloom", 44, "complex", 11)]), E("circ_slime", "Circular Slime", 820, 40, 17, 350, 345, 10, [185, 165], py.dict({conic: 5, geometry: 2}), "Perfectly round. Suspiciously so.", [MV("Radius Roll", 42, "conic", 10), MV("Full Turn", 46, "geometry", 10)]), E("ellip_slime", "Ellipsoid Slime", 880, 42, 18, 375, 370, 10, [200, 165], py.dict({conic: 5, geometry: 2}), "Two centres, one grudge.", [MV("Focus Lash", 43, "conic", 10), MV("Eccentric", 47, "conic", 11)]), E("para_slime", "Parabolic Slime", 940, 43, 18, 395, 390, 10, [195, 180], py.dict({conic: 5, algebra: 2}), "Everything it throws comes back down.", [MV("Vertex Drop", 44, "conic", 10), MV("Directrix", 48, "conic", 11)]), E("hyper_slime", "Hyperbolic Twin Slime", 1050, 46, 20, 440, 435, 10, [230, 175], py.dict({conic: 5, absval: 2}), "Two halves that will never meet.", [MV("Asymptote", 47, "conic", 11), MV("Branch Split", 51, "absval", 10)]), E("div_chloro", "Division Chloroplant", 900, 42, 21, 390, 385, 10, [205, 215], py.dict({logicprop: 4, syllogism: 2, moles: 2}), "It splits itself evenly. Always evenly.", [MV("Mitosis", 43, "logicprop", 10), MV("Remainder Root", 47, "moles", 10)]), E("synth_gymno", "Synthetic Gymnoplant", 960, 44, 22, 410, 405, 10, [215, 220], py.dict({logicprop: 4, moles: 4}), "Grown in a lab that no longer exists.", [MV("Photolysis", 45, "logicprop", 10), MV("Reagent Burst", 49, "moles", 10)]), E("sand_eagle", "Sand Eagle of Energy", 1000, 47, 19, 430, 425, 10, [235, 195], py.dict({energy: 5, estimate: 2}), "It climbs on nothing but stored height.", [MV("Potential Dive", 48, "energy", 10), MV("Kinetic Rush", 52, "energy", 11)]), E("sand_worm", "Sand Worm of Force", 1100, 49, 22, 460, 455, 10, [250, 190], py.dict({energy: 5, arith: 2}), "Mass times acceleration, given teeth.", [MV("Normal Force", 50, "energy", 10), MV("Friction Coil", 55, "energy", 11)]), E("boole_pede", "Boole's Centipede", 1080, 48, 21, 455, 450, 10, [245, 180], py.dict({logicprop: 5, syllogism: 3}), "Every segment is a yes or a no.", [MV("And Gate", 49, "logicprop", 10), MV("Or Gate", 53, "syllogism", 11)]), E("forall", "For All", 980, 46, 22, 440, 435, 10, [200, 215], py.dict({statement: 5, syllogism: 3}), "No exceptions. It insists.", [MV("Universal Claim", 47, "statement", 10), MV("No Counterexample", 51, "syllogism", 11)]), E("forsome", "For Some", 980, 46, 20, 440, 435, 10, [200, 215], py.dict({statement: 5, logicprop: 3}), "One example is enough for it.", [MV("Witness", 47, "statement", 10), MV("Existential Cut", 51, "logicprop", 10)]), E("rune_cat", "Rune Cat", 1150, 50, 22, 480, 475, 10, [205, 185], py.dict({settheory: 5, flash: 2}), "It sits on the symbol you needed.", [MV("Glyph Swipe", 51, "settheory", 9), MV("Nine Marks", 55, "settheory", 10)]), E("getter", "Getter", 1250, 52, 24, 500, 495, 10, [205, 215], py.dict({settheory: 6, logicprop: 2}), "It takes only what already belongs.", [MV("Retrieve", 53, "settheory", 11), MV("Membership", 57, "settheory", 12)]), E("setter", "Setter", 1250, 52, 24, 500, 495, 10, [205, 215], py.dict({settheory: 6, statement: 2}), "It decides what belongs at all.", [MV("Assign", 53, "settheory", 11), MV("Union Strike", 57, "settheory", 12)]), E("set_guard", "Guardian of Set", 1400, 55, 27, 545, 540, 10, [235, 240], py.dict({settheory: 5, statement: 3, syllogism: 2}), "It admits you, or it does not.", [MV("Intersect", 56, "settheory", 11), MV("Complement", 60, "settheory", 12), MV("Empty Set", 64, "statement", 11)]), E("set_fury", "The Fury of Set", 2600, 66, 32, 1500, 1500, 10, [285, 285], py.dict({settheory: 5, statement: 3, logicprop: 3, syllogism: 2}), "BOSS. Everything that was ever excluded, returning at once.", [MV("Power Set", 68, "settheory", 12), MV("Disjoint Rend", 73, "settheory", 13), MV("Cardinality", 78, "statement", 12)]), E("ghost_bird", "Ghost Bird", 1550, 57, 25, 580, 575, 10, [215, 190], py.dict({matrix: 6, flash: 2}), "You hear it after it has already gone.", [MV("Row Cry", 58, "matrix", 10), MV("Column Fade", 62, "matrix", 11)]), E("phantom_human", "Phantom Humanoid", 1650, 59, 27, 615, 610, 10, [210, 230], py.dict({matrix: 6, flash: 2}), "It walks the route you were going to take.", [MV("Transpose Step", 60, "matrix", 11), MV("Minor Grasp", 64, "matrix", 12)]), E("achro_human", "Boole's City Dweller", 1750, 61, 29, 650, 645, 10, [215, 235], py.dict({logicprop: 5, syllogism: 3}), "A citizen of a city with only two colours.", [MV("Binary Verdict", 62, "logicprop", 11), MV("Exclusive Or", 67, "syllogism", 12)]), E("void_scallop", "Void Scallop", 1800, 62, 30, 670, 665, 10, [200, 185], py.dict({settheory: 4, matrix: 3, absval: 2}), "It opens onto nothing and closes again.", [MV("Hinge Snap", 63, "matrix", 11), MV("Null Filter", 68, "settheory", 11)]), E("void_worm", "Void Worm", 3400, 72, 34, 1750, 1750, 10, [290, 290], py.dict({arith: 3, matrix: 4, logarithm: 4}), "BOSS. It bores a hole through the colour of things.", [MV("Devour Hue", 74, "matrix", 12), MV("Grey Tide", 79, "logarithm", 11), MV("Unmake", 85, "arith", 13)]), E("light_stinger", "Lightspeed Stinger", 1900, 64, 25, 690, 685, 10, [215, 185], py.dict({waves: 6, rapid: 2}), "By the time you read this it has struck twice.", [MV("C Strike", 65, "waves", 10), MV("Photon Volley", 70, "waves", 11)]), E("geo_small", "Small Geometric Construct", 1950, 64, 31, 710, 705, 10, [200, 200], py.dict({geometry: 6, pattern: 2}), "A theorem that decided to stand up.", [MV("Edge Cut", 65, "geometry", 10), MV("Vertex Jab", 70, "geometry", 11)]), E("geo_large", "Large Geometric Construct", 2300, 69, 36, 810, 805, 10, [270, 270], py.dict({geometry: 6, conic: 2}), "Proof at architectural scale.", [MV("Solid Angle", 71, "geometry", 12), MV("Tessellate", 76, "conic", 11)]), E("cave_dweller", "Relativistic Cave Dweller", 2400, 70, 32, 1150, 1150, 10, [225, 225], py.dict([[ANY, 1]]), "It solves the SAME problem you do. Whoever finishes first strikes. Whoever is wrong strikes themselves.", [MV("Time Dilation", 70, ANY, 10), MV("Length Contraction", 76, ANY, 11), MV("Simultaneity", 83, ANY, 12)], "limits / relativity", "duel", undefined, [["sp_quint", 0.01]], true), E("tyranno", "Tyrannocculus Calculans", 2500, 73, 33, 860, 855, 10, [275, 250], py.dict({limits: 6, algebra: 2}), "It computes a trajectory. The trajectory is you.", [MV("Rate of Change", 74, "limits", 9), MV("Tangent Bite", 79, "limits", 10)]), E("brachio", "Brachiosaurus Exponens", 2700, 72, 37, 900, 895, 10, [290, 275], py.dict({exponential: 6, seq: 2}), "It grows faster than you can plan for.", [MV("Doubling Step", 73, "exponential", 9), MV("Growth Curve", 78, "exponential", 10)]), E("nautilus", "Nautilus", 2400, 70, 39, 870, 865, 10, [225, 215], py.dict({arith: 6, chain: 2}), "A spiral that keeps its own proportions.", [MV("Golden Coil", 71, "arith", 12), MV("Chamber Seal", 76, "chain", 11)], undefined, undefined, true), E("coelacanth", "Coelacanth", 2500, 73, 36, 900, 895, 10, [240, 200], py.dict({arith: 4, seq: 4}), "It has not needed to change. Not once.", [MV("Deep Lunge", 74, "arith", 12), MV("Old Current", 79, "seq", 11)], undefined, undefined, true), E("tribal_person", "Tribal Person", 2800, 74, 34, 930, 925, 10, [205, 225], py.dict({logicprop: 4, syllogism: 3}), "Counts in a base you have not met.", [MV("Tally Spear", 75, "logicprop", 11), MV("Rapid Count", 80, "syllogism", 12)]), E("tribal_phil", "Tribal Philosopher", 2950, 77, 36, 980, 975, 10, [210, 230], py.dict({syllogism: 4, statement: 3, logicprop: 3}), "Asks you a question you cannot un-hear.", [MV("First Principle", 78, "statement", 12), MV("Long Argument", 83, "syllogism", 13)]), E("log_gar", "Logarithmic Gar", 3100, 78, 35, 1010, 1005, 10, [255, 190], py.dict({logarithm: 6, exponential: 2}), "Every scale on it is one order smaller.", [MV("Base Change", 79, "logarithm", 11), MV("Decade Snap", 84, "logarithm", 12)]), E("seawise_hunter", "Seawise Hunter", 3250, 80, 36, 1040, 1035, 10, [215, 230], py.dict({waves: 6, estimate: 2}), "Reads the water faster than the water moves.", [MV("Harpoon Read", 81, "waves", 11), MV("Tide Judgement", 86, "waves", 12)]), E("bio_fish", "Bioluminous Fish", 3300, 79, 34, 1060, 1055, 10, [225, 185], py.dict({waves: 4, functions: 4, exponential: 2}), "It answers the water with light, and the water answers back.", [MV("Cold Flare", 80, "waves", 11), MV("Bloom Pulse", 85, "functions", 12)], "waves and functions (LIVE)"), E("sailor", "Conniving Sailor", 3400, 82, 33, 1100, 1095, 10, [210, 235], py.dict({probability: 5, cards: 3, estimate: 2}), "Offers you a wager you are almost certain to win.", [MV("Loaded Odds", 83, "probability", 12), MV("Short Change", 88, "cards", 12), MV("Tall Tale", 93, "estimate", 11)], "probability (LIVE)"), E("temple_guard", "Temple Guardian", 3500, 82, 42, 1090, 1085, 10, [245, 250], py.dict({geometry: 5, matrix: 3}), "It has guarded a door that no longer opens.", [MV("Pillar Fall", 83, "geometry", 12), MV("Old Oath", 88, "matrix", 12)]), E("small_levi", "Small Leviathan", 3800, 84, 40, 1150, 1145, 10, [280, 245], py.dict({seq: 4, matrix: 3, geometry: 2}), "Small only by the standards of its family.", [MV("Undertow", 85, "seq", 12), MV("Crush Depth", 90, "matrix", 12)]), E("abyss_levi", "Abyssal Leviathan", 6800, 96, 46, 3200, 3200, 10, [290, 290], py.dict({arith: 1, chain: 1, seq: 1, algebra: 1, simul: 1, matrix: 2, absval: 1, logicprop: 2, statement: 1, syllogism: 1, settheory: 2, complex: 1, geometry: 2, conic: 1, waves: 2, energy: 1, functions: 1, relations: 1, exponential: 1, logarithm: 1, limits: 1, rapid: 1, volley: 1}), "BOSS. The auditorium was built around it, not for it.", [MV("Sounding Call", 98, "waves", 12), MV("Abyssal Coil", 105, "matrix", 13), MV("Pressure Wave", 112, "settheory", 12)]), E("transformer", "Transformer", 4100, 87, 43, 1230, 1225, 10, [260, 260], py.dict({matrix: 8, simul: 2}), "It does not move you. It re-bases you.", [MV("Rotation", 88, "matrix", 13), MV("Shear", 93, "simul", 12), MV("Reflection", 99, "matrix", 14)]), E("vector_creature", "Vector's Formless Creature", 4300, 89, 41, 1280, 1275, 10, [265, 235], py.dict({matrix: 6, absval: 2, geometry: 2}), "All magnitude, no agreed-upon shape.", [MV("Dot Lunge", 90, "absval", 12), MV("Cross Sweep", 96, "matrix", 14)]), E("beach_jelly", "Beach Jellyfish", 4500, 88, 39, 1330, 1325, 10, [205, 225], py.dict({functions: 6, relations: 3, flash: 2}), "Beautiful. Do not touch it.", [MV("Drift Sting", 89, "functions", 11), MV("Bloom", 95, "functions", 12)]), E("beach_sala", "Beach Salamander", 4700, 90, 41, 1380, 1375, 10, [230, 195], py.dict({exponential: 6, rapid: 2}), "Warm rock, cold intent.", [MV("Sun Dash", 91, "exponential", 11), MV("Tail Volley", 97, "exponential", 12)]), E("petty_thief", "Petty Thief", 4600, 89, 38, 1350, 1345, 10, [200, 225], py.dict({limits: 6, rapid: 2}), "Takes small things, quickly.", [MV("Snatch", 90, "limits", 12), MV("Pocket Dip", 96, "limits", 13)]), E("troublemaker", "Troublemaker", 4900, 92, 41, 1420, 1415, 10, [205, 230], py.dict({byparts: 8}), "Starts things. Rarely finishes them.", [MV("Shove", 93, "byparts", 10), MV("Stir Up", 99, "byparts", 11)]), E("street_thug", "Street Thug", 5100, 94, 43, 1480, 1475, 10, [215, 235], py.dict({limits: 6, rapid: 2}), "No technique. Considerable commitment.", [MV("Haymaker", 95, "limits", 11), MV("Combination", 101, "limits", 12)]), E("street_gangster", "Street Gangster", 5600, 98, 46, 1620, 1615, 10, [225, 245], py.dict({integral: 7, calculus: 2}), "Runs the block. Counts every coin on it.", [MV("Protection", 99, "integral", 11), MV("Crew Rush", 106, "integral", 12), MV("Last Word", 113, "calculus", 12)]), E("covert_ops", "Covert Ops. Personnel", 6000, 101, 47, 1740, 1735, 10, [215, 240], py.dict({waves: 5, probability: 4, rapid: 1}), "Nobody saw them arrive. Nobody will see them leave.", [MV("Signal Intercept", 102, "waves", 12), MV("Risk Assessment", 109, "probability", 11)]), E("party_tryhard", "Party Games Tryhard", 6200, 103, 45, 1800, 1795, 10, [210, 240], py.dict({volley: 5, probability: 4, rapid: 2}), "Takes the bar's trivia night extremely seriously.", [MV("Buzzer Mash", 104, "volley", 12), MV("Odds Call", 111, "probability", 11)]), E("blackjack_table", "Blackjack Table", 6600, 106, 52, 1900, 1895, 10, [275, 210], py.dict({cards: 7, probability: 2}), "The house does not gamble. It waits.", [MV("Deal", 107, "cards", 11), MV("Hit or Stand", 114, "cards", 12)]), E("casino_cheater", "Casino Cheater", 7200, 111, 50, 2100, 2095, 10, [225, 245], py.dict({cards: 6, probability: 4}), "Counts better than you. That is the problem.", [MV("Marked Deck", 112, "cards", 13), MV("Second Deal", 119, "probability", 13), MV("Count the Shoe", 127, "cards", 14)]), E("game_console", "Game Console", 10, 4, 0, 2, 2, 1, [240, 190], py.dict({arith: 1}), "SPECIAL. Set your own rules and drill against it.", [MV("Buzz", 4, "arith", 1)], undefined, "practice_target")]) __r.__setitem__(py.get(d, "id"), d); return __r; })();
// ================================================================
//  ZONES  —  enemies roam within an act instead of being pinned
//  A nested list is a pair that always appears TOGETHER on screen.
// ================================================================
ZONES = py.dict({grove: ["Grove and Belfry", ["slime_pi", "abacus_bat", "calc_slime"]], hollow: ["Hollows and Stair", ["glyph_hound", "prime_wisp", "sum_serpent", "sequent", "calc_slime"]], town: ["Town and Gate", ["sequent", "golem_x", "mirror_shade", "echo_wraith", "twin_root"]], vault: ["Vault and Court", ["matrix_weaver", "quartz_sentry", "sophist", "paradox"]], dunes: ["Dunes and Athenaeum", ["chrono_moth", "mirage_fox", "paradox", "mirror_shade"]], void: ["The Null Space", ["equilibrium", "paradox", "matrix_weaver"]], riemann: ["Mt. Riemann", ["illusory_goat", "complex_bird", "ice_spirit"]], ruins: ["Ancient City Ruins", ["ice_spirit", "circ_slime", "ellip_slime", "para_slime", "hyper_slime", "achro_human", "div_chloro", "synth_gymno"]], desert: ["The Desert Quarter", ["sand_eagle", "sand_worm", "hyper_slime"]], sector: ["The Railway Sectors", ["boole_pede", ["forall", "forsome"], "rune_cat", "achro_human"]], temple: ["The Temple of Set", ["rune_cat", ["getter", "setter"], "set_guard"]], colour: ["Glass, Silence and Colour", ["ghost_bird", "phantom_human", "void_scallop", "achro_human", "light_stinger"]], constr: ["The Constructs", ["geo_small", "geo_large", "light_stinger", "void_scallop"]], fossil: ["Deep Time", ["tyranno", "brachio", "nautilus", "coelacanth"]], shore: ["Ancient Shores", ["nautilus", "coelacanth", "log_gar", "bio_fish"]], islands: ["The Marchinbar Islands", ["tribal_person", "tribal_phil", "sailor", "seawise_hunter"]], sea: ["The Open Sea", ["log_gar", "seawise_hunter", "sailor", "bio_fish", "small_levi"]], usea: ["The Undersea Temple", ["temple_guard", "small_levi", "log_gar"]], distort: ["The Sea of Distortion", ["transformer", "vector_creature", "small_levi"]], sparkle: ["The Sparkling Coast", ["bio_fish", "beach_jelly", "sailor", "beach_sala"]], coast: ["The Trinity Coast", ["beach_jelly", "beach_sala", "coelacanth", "bio_fish"]], street: ["The Seaside Streets", ["street_thug", "street_gangster", "petty_thief", "troublemaker"]], hotel: ["The Seaside Hotel", ["covert_ops", "party_tryhard", "troublemaker", "street_gangster"]], casino: ["The Casino Floor", ["blackjack_table", "casino_cheater", "covert_ops"]]});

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
    return py.dict({id: id, name: name, unlock: unlock, rec_level: rec, bg: "bg_" + id, desc: desc, enemies: enemies, skills: skills, drops: drops, special: special, zone: zone, boss: boss, waves: waves});
}

// ---------------- ACT I ----------------
// ---------------- ACT II ----------------
// ---------------- ACT III ----------------
// ---------------- ACT IV ----------------
// ---------------- ACT V ----------------
// ---------------- ACT VI ----------------
// ---------------- ACT VII ----------------
// ---------------- ACT VIII-IX ----------------
STAGES = [S("gamebar_night", "Seaside Hotel (Game Bar, Night)", 0, 1, "PRACTICE. Choose any question type, a difficulty from 1 to 20, the question count and the clock, then drill the Game Console.", ["game_console"], ["arith"], [], "practice"), S("grove", "Natural Grove", 0, 1, "Gentle sums under quiet trees. A place to find your rhythm.", ["slime_pi"], ["arith", "volley"], ["penny", "prob"], undefined, "grove", undefined, 1), S("belfry", "Abacus Belfry", 1, 2, "Clicking beads in the dark. Two foes, back to back.", ["slime_pi", "abacus_bat"], ["arith", "chain", "flash"], ["marchin", "vector"], undefined, "grove", undefined, 2), S("warrens", "Tally Warrens", 2, 3, "Everything here moves before you finish thinking.", ["calc_slime", "abacus_bat"], ["rapid", "volley", "compare"], ["prob", "chroma"], undefined, "grove", undefined, 2), S("hollow", "Prime Hollows", 4, 4, "Indivisible things drift between the stones.", ["glyph_hound", "prime_wisp"], ["logic", "pattern", "compare"], ["nimrud", "penny"], undefined, "hollow", undefined, 2), S("spiral", "Spiraling Staircase", 6, 5, "Every step follows a rule. Find it before the stair finds you.", ["sum_serpent", "sequent"], ["seq", "chain"], ["vector", "star"], undefined, "hollow", undefined, 2), S("towncenter", "Town Center", 8, 6, "Traders, notice boards, and a great deal of unresolved algebra.", ["sequent", "golem_x"], ["algebra", "chain"], ["achro", "marchin"], undefined, "town", undefined, 2), S("townmarket", "Town Market", 10, 7, "Everything is priced in absolutes. Nobody haggles down.", ["mirror_shade", "echo_wraith"], ["absval", "flash"], ["winni", "chroma"], undefined, "town", undefined, 2), S("citygate", "City Gate", 13, 8, "Two gatekeepers, two conditions. Satisfy both or turn back.", ["twin_root", "golem_x"], ["simul", "algebra"], ["vector", "principia"], undefined, "town", undefined, 3), S("vault", "Lattice Vault", 16, 9, "Rows and columns, sealed for a reason.", ["matrix_weaver", "quartz_sentry"], ["matrix", "geometry"], ["achro", "anti"], undefined, "vault", undefined, 2), S("court", "The Sophist's Court", 19, 11, "Arguments that sound correct. Most of them are not.", ["sophist", "paradox"], ["truth", "logicprop", "syllogism"], ["principia", "magic"], undefined, "vault", undefined, 2), S("dunes", "Mirage Dunes", 22, 12, "Trust your gut. Precision will simply be too slow out here.", ["chrono_moth", "mirage_fox"], ["estimate", "rapid", "volley"], ["prob", "star"], undefined, "dunes", undefined, 2), S("athenaeum", "The Athenaeum", 26, 14, "BOSS - Archon of Proof. Everything you have learned, at once.", ["paradox", "archon"], ["algebra", "seq", "syllogism", "simul"], ["magic", "nimrud", "principia"], undefined, "dunes", "archon", 2), S("void", "The Null Space", 32, 17, "Null waits here. Beating it does not end anything - it opens the road.", ["equilibrium", "null"], ["simul", "matrix", "rapid", "truth"], ["anti", "winni", "star", "achro"], undefined, "void", "null", 2), S("riemann_base", "Mt. Riemann Base", 35, 18, "The road past Null climbs. Thin air, thinner certainty.", ["illusory_goat", "complex_bird"], ["geometry", "complex"], ["star", "achro"], undefined, "riemann", undefined, 2), S("riemann_summit", "Mt. Riemann Summit", 38, 19, "From up here every surface has more than one sheet.", ["complex_bird", "ice_spirit"], ["complex", "absval"], ["star", "nimrud"], undefined, "riemann", undefined, 3), S("ruins_boreal", "Ancient City Ruins (Boreal)", 41, 20, "Frozen colonnades. The geometry here survived the cold.", ["ice_spirit", "circ_slime"], ["complex", "conic"], ["anti", "winni"], undefined, "ruins", undefined, 2), S("ruins_temperate", "Ancient City Ruins (Temperate)", 44, 21, "Grass through flagstones. The friendliest quarter of a dead city.", ["ellip_slime", "achro_human"], ["conic", "logicprop"], ["anti", "principia"], undefined, "ruins", undefined, 2), S("ruins_jungle", "Ancient City Ruins (Jungle)", 47, 22, "The plants took this district back and improved on it.", ["div_chloro", "synth_gymno", "para_slime"], ["logicprop", "moles", "conic"], ["chroma", "prob"], undefined, "ruins", undefined, 3), S("ruins_desert", "Ancient City Ruins (Desert)", 50, 23, "Heat, sand, and things that understand force better than you do.", ["sand_eagle", "sand_worm"], ["energy"], ["achro", "vector"], undefined, "desert", undefined, 2), S("outskirts", "Ancient City Outskirts", 53, 24, "Where the grid finally gives up and becomes wilderness.", ["hyper_slime", "boole_pede"], ["conic", "logicprop"], ["anti", "magic"], undefined, "sector", undefined, 2), S("sector37", "Sector 37 Railway Station", 56, 25, "Departure boards still listing trains that no longer run.", ["boole_pede", ["forall", "forsome"]], ["logicprop", "statement"], ["vector", "achro"], undefined, "sector", undefined, 2), S("sector42", "Sector 42 Railway Station", 59, 26, "The end of the line, and the answer to nothing in particular.", [["forall", "forsome"], "rune_cat"], ["statement", "syllogism"], ["vector", "marchin"], undefined, "sector", undefined, 3), S("set_entrance", "Temple of Set Entrance", 62, 27, "You either belong inside or you do not. It will decide.", ["rune_cat", ["getter", "setter"]], ["settheory"], ["magic", "principia"], undefined, "temple", undefined, 2), S("set_halls", "Temple of Set Hallways", 65, 28, "Corridors that intersect, unite, and occasionally exclude.", [["getter", "setter"], "set_guard"], ["settheory", "statement"], ["magic", "principia"], undefined, "temple", undefined, 3), S("set_grand", "Temple of Set Grand Hall", 68, 30, "BOSS - The Fury of Set. Every element it ever rejected, at once.", ["set_guard", "set_fury"], ["settheory", "statement", "logicprop"], ["magic", "principia", "star"], undefined, "temple", "set_fury", 2), S("glasswood", "Forest of Glass and Sand", 72, 31, "Trees that refract. Ground that was a window once.", ["ghost_bird", "sand_worm"], ["matrix", "energy"], ["nimrud", "chroma"], undefined, "colour", undefined, 2), S("soundless", "Soundless Plains", 75, 32, "Open grassland with no sound in it whatsoever.", ["ghost_bird", "void_scallop"], ["matrix", "settheory"], ["winni", "prob"], undefined, "colour", undefined, 2), S("achroplains", "Achromatic Plains", 78, 33, "Colour drains out of the horizon and does not come back.", ["phantom_human", "void_scallop"], ["matrix", "settheory"], ["achro", "winni"], undefined, "colour", undefined, 3), S("parthenon", "Monochromatic Parthenon", 82, 35, "BOSS - Void Worm. A perfect building in exactly one shade.", ["phantom_human", "void_worm"], ["matrix", "logarithm", "arith"], ["achro", "chroma", "winni"], undefined, "colour", "void_worm", 2), S("distortfield", "Field of Distorted Light", 86, 36, "Light arrives late, bent, and slightly wrong.", ["light_stinger", "geo_small"], ["waves", "geometry"], ["chroma", "nimrud"], undefined, "constr", undefined, 2), S("constructs", "The Great Geometric Constructs", 90, 37, "Shapes the size of cathedrals, still holding their proofs.", ["geo_small", "geo_large"], ["geometry", "conic"], ["vector", "achro"], undefined, "constr", undefined, 3), S("glowcave", "Glowing Cave", 94, 38, "One dweller, and it does not take turns. You both face the same problem, and the faster answer lands the blow.", ["cave_dweller"], ["limits", "geometry", "arith"], ["star", "chroma"], undefined, undefined, undefined, 1), S("fossiljungle", "Jungle of Living Fossils", 98, 39, "Nothing here went extinct. Nobody told them to.", ["tyranno", "brachio"], ["limits", "exponential"], ["prob", "magic"], undefined, "fossil", undefined, 2), S("prehistoric", "Prehistoric Seaside", 102, 40, "An older ocean, still patiently spiralling.", ["nautilus", "coelacanth"], ["arith", "seq"], ["penny", "winni", "pearl"], undefined, "shore", undefined, 2), S("marchinbar", "Marchinbar Islands", 106, 41, "Where the coins come from. Nobody spends them here.", ["tribal_person", "tribal_phil"], ["logicprop", "statement"], ["marchin", "penny"], undefined, "islands", undefined, 2), S("calmsea", "Calm Sea", 110, 42, "Flat water. The hunting is excellent, in both directions.", ["log_gar", "seawise_hunter"], ["logarithm", "waves"], ["penny", "prob", "pearl"], undefined, "sea", undefined, 2), S("usea_entrance", "Undersea Temple Entrance", 114, 43, "A doorway that has been underwater for a very long time.", ["temple_guard", "log_gar"], ["geometry", "logarithm"], ["anti", "marchin"], undefined, "usea", undefined, 2), S("usea_waterways", "Undersea Temple Waterways", 118, 44, "Channels cut for water that was meant to obey.", ["temple_guard", "small_levi"], ["geometry", "seq"], ["anti", "winni"], undefined, "usea", undefined, 3), S("usea_grand", "Undersea Temple Grand Auditorium", 122, 46, "BOSS - Abyssal Leviathan. The room was built around it.", ["small_levi", "abyss_levi"], ["waves", "settheory", "matrix"], ["anti", "star", "principia"], undefined, "usea", "abyss_levi", 2), S("distortsea", "Sea of Distortion", 127, 47, "Every wave here is a transformation of the last one.", ["transformer", "vector_creature"], ["matrix", "simul", "absval"], ["prob", "vector", "noct"], undefined, "distort", undefined, 2), S("trinity", "Trinity Isles", 132, 48, "Three islands, and something drifting between them.", ["transformer", "beach_jelly"], ["matrix", "functions", "relations"], ["principia", "magic", "vector"], undefined, "distort", undefined, 2), S("sparkleseaside", "Sparkling Seaside", 135, 48, "The water itself answers when you disturb it. Nobody sleeps here.", ["bio_fish", "sailor"], ["waves", "functions", "probability"], ["pearl", "noct", "penny"], undefined, "sparkle", undefined, 3), S("trinityseaside", "Trinity Seaside", 139, 49, "The tide comes in. It has always been coming in.", ["coelacanth", "beach_jelly", "beach_sala"], ["arith", "functions", "relations", "exponential"], ["star", "nimrud", "noct"], undefined, "coast", undefined, 3), S("beachmarket", "Beach Market", 144, 50, "Stalls, salt air, and somebody collecting from every one of them.", ["street_thug", "street_gangster"], ["limits", "integral"], ["penny", "marchin", "chroma"], undefined, "street", undefined, 2), S("seasidecity", "Seaside City", 150, 52, "The block runs on small crimes and very fast arithmetic.", ["troublemaker", "petty_thief"], ["byparts", "limits"], ["marchin", "penny", "achro"], undefined, "street", undefined, 3), S("seasidemall", "Seaside Mall", 155, 54, "Four floors of retail, and at least one person who does not shop.", ["troublemaker", "covert_ops"], ["byparts", "waves", "probability"], ["chroma", "marchin", "star"], undefined, "hotel", undefined, 2), S("gamebar", "Seaside Hotel (Game Bar)", 159, 56, "Trivia night. The stakes are higher than the prize suggests.", ["party_tryhard", "covert_ops"], ["volley", "probability", "waves"], ["prob", "magic", "penny"], undefined, "hotel", undefined, 3), S("casino", "Seaside Hotel (Casino)", 162, 58, "The current end of the road. The house has already counted the deck.", ["blackjack_table", "casino_cheater"], ["cards", "probability"], ["prob", "marchin", "star", "magic"], undefined, "casino", "casino_cheater", 3)];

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
