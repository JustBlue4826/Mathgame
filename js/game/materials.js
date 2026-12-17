// ============================================================
// materials.js -- ported from materials.py
// ============================================================
defineModule("materials", function (__M) {
"use strict";
let FAMILIES, MATERIALS, SPECIALS, MATERIAL_PRICE_C, MATERIAL_PRICE_K, SPECIAL_MARKUP, MATERIAL_SHOP_EXCLUDE;
py.exports(__M, {
    FAMILIES: [() => FAMILIES, (v) => { FAMILIES = v; }],
    _M: [() => _M, null],
    MATERIALS: [() => MATERIALS, (v) => { MATERIALS = v; }],
    SPECIALS: [() => SPECIALS, (v) => { SPECIALS = v; }],
    MATERIAL_PRICE_C: [() => MATERIAL_PRICE_C, (v) => { MATERIAL_PRICE_C = v; }],
    MATERIAL_PRICE_K: [() => MATERIAL_PRICE_K, (v) => { MATERIAL_PRICE_K = v; }],
    SPECIAL_MARKUP: [() => SPECIAL_MARKUP, (v) => { SPECIAL_MARKUP = v; }],
    MATERIAL_SHOP_EXCLUDE: [() => MATERIAL_SHOP_EXCLUDE, (v) => { MATERIAL_SHOP_EXCLUDE = v; }],
    price_of: [() => price_of, null],
    shop_ids: [() => shop_ids, null],
    tier_cap: [() => tier_cap, null],
    get: [() => get, null],
    as_item: [() => as_item, null],
    by_star: [() => by_star, null],
    sorted_ids: [() => sorted_ids, null],
    roll_drops: [() => roll_drops, null],
});

// ============================================================
// materials.py  --  NEW FILE
//   52 materials, 12 families x 4 tiers, plus 4 specials
// ============================================================
// fam_key: (display family name, [t1, t2, t3, t4])
FAMILIES = py.dict({penny: ["Atlantis Medal", ["penny_1", "penny_2", "penny_3", "penny_4"]], marchin: ["Quimbaya Relic", ["march_1", "march_2", "march_3", "march_4"]], anti: ["Antikythera Mechanism", ["anti_1", "anti_2", "anti_3", "anti_4"]], principia: ["Voynich Manuscript", ["prin_1", "prin_2", "prin_3", "prin_4"]], prob: ["Roman Dodecahedron", ["prob_1", "prob_2", "prob_3", "prob_4"]], vector: ["Istanbul Rocket", ["vec_1", "vec_2", "vec_3", "vec_4"]], achro: ["Wolfsegg Steel", ["ach_1", "ach_2", "ach_3", "ach_4"]], chroma: ["Crystal Haniwa", ["chr_1", "chr_2", "chr_3", "chr_4"]], winni: ["Winnipesaukee Stone", ["win_1", "win_2", "win_3", "win_4"]], star: ["Nebra Sky Disk", ["star_1", "star_2", "star_3", "star_4"]], magic: ["Rohonc Codex", ["mag_1", "mag_2", "mag_3", "mag_4"]], nimrud: ["Nimrud Lens", ["nim_1", "nim_2", "nim_3", "nim_4"]], pearl: ["Phaistos Disc", ["pearl_1", "pearl_2", "pearl_3", "pearl_4"]], noct: ["Aether", ["noct_1", "noct_2", "noct_3", "noct_4"]]});

function _M(mid, name, star, family, desc) {
    return [mid, py.dict({id: mid, name: name, star: star, family: family, desc: desc})];
}

// ---------------- 1 STAR ----------------
// ---------------- 2 STAR ----------------
// ---------------- 3 STAR ----------------
// ---------------- 4 STAR ----------------
// ---------------- SPECIAL ----------------
MATERIALS = py.dict([_M("penny_1", "Atlantis Medal Piece", 1, "penny", "A broken-off Atlantis Medal piece. Used in various crafted items and enhancements."), _M("march_1", "Quimbaya Relic Piece", 1, "marchin", "A broken-off Quimbaya Relic piece. Used in various crafted items and enhancements."), _M("anti_1", "Antikythera Mechanism Piece", 1, "anti", "An Antikythera Mechanism part. Used in various crafted items and enhancements."), _M("prin_1", "Voynich Manuscript Page", 1, "principia", "A Voynich Manuscript page torn out of its binding. Used in various crafted items and enhancements."), _M("prob_1", "Roman Dodecahedron Piece", 1, "prob", "A broken-off Roman Dodecahedron piece. Used in various crafted items and enhancements."), _M("vec_1", "Istanbul Rocket Piece", 1, "vector", "A broken-off Istanbul Rocket piece. Used in various crafted items and enhancements."), _M("ach_1", "Wolfsegg Iron Ore", 1, "achro", "Unsmelted Wolfsegg iron ore. Used in various crafted items and enhancements."), _M("chr_1", "Crystal Haniwa Fragment", 1, "chroma", "A Crystal Haniwa fragment. Used in various crafted items and enhancements."), _M("win_1", "Winnipesaukee Stone Piece", 1, "winni", "A broken-off Winnipesaukee Stone piece. Used in various crafted items and enhancements."), _M("star_1", "Nebra Sky Disk Piece", 1, "star", "A broken-off Nebra Sky Disk piece. Used in various crafted items and enhancements."), _M("mag_1", "Rohonc Codex Page", 1, "magic", "A Rohonc Codex page torn out of its binding. Used in various crafted items and enhancements."), _M("nim_1", "Nimrud Lens Piece", 1, "nimrud", "A fractured Nimrud Lens piece. Used in various crafted items and enhancements."), _M("penny_2", "Broken Atlantis Medal", 2, "penny", "An Atlantis Medal broken beyond repair. Used in various crafted items and enhancements."), _M("march_2", "Broken Quimbaya Relic", 2, "marchin", "A Quimbaya Relic broken beyond repair. Used in various crafted items and enhancements."), _M("anti_2", "Broken Antikythera Mechanism", 2, "anti", "An Antikythera Mechanism broken beyond repair. Used in various crafted items and enhancements."), _M("prin_2", "Damaged Voynich Manuscript", 2, "principia", "A Voynich Manuscript torn and damaged in various places. Used in various crafted items and enhancements."), _M("prob_2", "Broken Roman Dodecahedron", 2, "prob", "A Roman Dodecahedron broken beyond repair. Used in various crafted items and enhancements."), _M("vec_2", "Broken Istanbul Rocket", 2, "vector", "A Istanbul Rocket broken beyond repair. Used in various crafted items and enhancements."), _M("ach_2", "Low-Purity Wolfsegg Steel", 2, "achro", "Highly adulterated low-purity Wolfsegg steel. Used in various crafted items and enhancements."), _M("chr_2", "Broken Crystal Haniwa", 2, "chroma", "A Crystal Haniwa broken beyond repair. Used in various crafted items and enhancements."), _M("win_2", "Broken Winnipesaukee Stone", 2, "winni", "A Winnipesaukee Stone broken beyond repair. Used in various crafted items and enhancements."), _M("star_2", "Broken Nebra Sky Disk", 2, "star", "A Nebra Sky Disk broken beyond repair. Used in various crafted items and enhancements."), _M("mag_2", "Damaged Rohonc Codex", 2, "magic", "A Rohonc Codex torn and damaged in several places. Used in various crafted items and enhancements."), _M("nim_2", "Broken Nimrud Lens", 2, "nimrud", "A Nimrud Lens chipped and cracked in various places. Used in various crafted items and enhancements."), _M("penny_3", "Damaged Atlantis Medal", 3, "penny", "A completely non-functional Atlantis Medal. Used in various crafted items and enhancements."), _M("march_3", "Repaired Quimbaya Relic", 3, "marchin", "A Quimbaya Relic repaired by putting various pieces together. Used in various crafted items and enhancements."), _M("anti_3", "Damaged Antikythera Mechanism", 3, "anti", "A completely non-functional Antikythera Mechanism. Used in various crafted items and enhancements."), _M("prin_3", "Intact Voynich Manuscript", 3, "principia", "An intact Voynich Manuscript. Used in various crafted items and enhancements."), _M("prob_3", "Repaired Roman Dodecahedron", 3, "prob", "A Roman Dodecahedron repaired by putting various pieces together. Used in various crafted items and enhancements."), _M("vec_3", "Repaired Istanbul Rocket", 3, "vector", "A Istanbul Rocket repaired by putting various pieces together. Used in various crafted items and enhancements."), _M("ach_3", "Wolfsegg Steel", 3, "achro", "A piece of residual Wolfsegg iron from the smelting process. Used in various crafted items and enhancements."), _M("chr_3", "Repaired Crystal Haniwa", 3, "chroma", "A Crystal Haniwa repaired by putting various pieces together. Used in various crafted items and enhancements."), _M("win_3", "Damaged Winnipesaukee Stone", 3, "winni", "A Winnipesaukee Stone repaired by putting various pieces together. Used in various crafted items and enhancements."), _M("star_3", "Damaged Nebra Sky Disk", 3, "star", "An old Nebra Sky Disk damaged in various places. Used in various crafted items and enhancements."), _M("mag_3", "Intact Rohonc Codex", 3, "magic", "An intact Rohonc Codex. Used in various crafted items and enhancements."), _M("nim_3", "Damaged Nimrud Lens", 3, "nimrud", "A Nimrud Lens restored by combining various fragments together. Used in various crafted items and enhancements."), _M("penny_4", "Intact Atlantis Medal", 4, "penny", "An intact Atlantis Medal. Used in various crafted items and enhancements."), _M("march_4", "Intact Quimbaya Relic", 4, "marchin", "An intact Quimbaya Relic. Used in various crafted items and enhancements."), _M("anti_4", "Intact Antikythera Mechanism", 4, "anti", "An intact Antikythera Mechanism. Used in various crafted items and enhancements."), _M("prin_4", "Annotated Voynich Manuscript", 4, "principia", "A Voynich Manuscript with annotated footnotes. Used in various crafted items and enhancements."), _M("prob_4", "Intact Roman Dodecahedron", 4, "prob", "An intact Roman Dodecahedron. Used in various crafted items and enhancements."), _M("vec_4", "Intact Istanbul Rocket", 4, "vector", "An intact Istanbul Rocket. Used in various crafted items and enhancements."), _M("ach_4", "High-Purity Wolfsegg Steel", 4, "achro", "Unadulterated high-purity Wolfsegg steel, smelted to perfection. Used in various crafted items and enhancements."), _M("chr_4", "Intact Crystal Haniwa", 4, "chroma", "An intact Crystal Haniwa. Used in various crafted items and enhancements."), _M("win_4", "Intact Winnipesaukee Stone", 4, "winni", "An intact Winnipesaukee Stone. Used in various crafted items and enhancements."), _M("star_4", "Intact Nebra Sky Disk", 4, "star", "An intact Nebra Sky Disk. Used in various crafted items and enhancements."), _M("mag_4", "Annotated Rohonc Codex", 4, "magic", "A Rohonc Codex with annotated footnotes in damaged areas. Used in various crafted items and enhancements."), _M("nim_4", "Intact Nimrud Lens", 4, "nimrud", "An intact Nimrud Lens. Used in various crafted items and enhancements."), _M("pearl_1", "Phaistos Disc Piece", 1, "pearl", "A broken-off Phaistos Disc piece. Used in various crafted items and enhancements."), _M("pearl_2", "Broken Phaistos Disc", 2, "pearl", "A Phaistos Disc broken beyond repair. Used in various crafted items and enhancements."), _M("pearl_3", "Damaged Phaistos Disc", 3, "pearl", "An old Phaistos Disc damaged in various places. Used in various crafted items and enhancements."), _M("pearl_4", "Intact Phaistos Disc", 4, "pearl", "An intact Phaistos Disc. Used in various crafted items and enhancements."), _M("noct_1", "Aether Dust", 1, "noct", "The most basic form of Aether Dust extracted from the air. Used in various crafted items and enhancements."), _M("noct_2", "Aether Piece", 2, "noct", "A solid piece of compressed Aether Dust. Used in various crafted items and enhancements."), _M("noct_3", "Aether Shard", 3, "noct", "A shard crystallized from pure Aether. Used in various crafted items and enhancements."), _M("noct_4", "Aether Essence", 4, "noct", "An essence created out of Aether of the highest potency and purity. Used in various crafted items and enhancements."), _M("sp_alloy", "Keystone", 5, "special", "Every colour at once, alloyed into one impossible metal."), _M("sp_state", "Secret Tech Sheet", 5, "special", "A condition that should not persist. It does."), _M("sp_volumes", "Secret Tech Notes", 5, "special", "The complete teaching, all three volumes together."), _M("sp_lens", "Superior Fusion Keystone", 5, "special", "Focuses thought the way glass focuses light."), _M("sp_helios", "Golden Fleece", 5, "special", "A single drop of contained sun, still warm."), _M("sp_horus", "Intact Totem Pole", 5, "special", "It is not watching yet. Something is missing."), _M("sp_demonic", "Mandrake Extract", 5, "special", "It glows a faint purple. It's kind of hot to the touch."), _M("sp_quint", "Advanced Fusion Keystone", 5, "special", "The ideal."), _M("sp_seamemory", "Intact Okiku Doll", 5, "special", "A miraculous existence created from memories."), _M("sp_worldessence", "Intact Ancient Battery", 5, "special", "It glows a faint blue. Not much is known about it.")]);
SPECIALS = ["sp_alloy", "sp_state", "sp_volumes", "sp_lens", "sp_helios", "sp_horus", "sp_demonic", "sp_quint", "sp_seamemory", "sp_worldessence"];
// polynomial shop price:  25 * star^3 + 15
MATERIAL_PRICE_C = 15;
MATERIAL_PRICE_K = 60;
SPECIAL_MARKUP = 8;
MATERIAL_SHOP_EXCLUDE = py.set(["sp_quint"]);

function price_of(mid) {
    // Cubic in rarity: 60 * star^3, specials x8.
    let m, p, s;
    m = MATERIALS.get(mid);
    if (!py.bool(m)) {
        return 0;
    }
    s = py.get(m, "star");
    p = MATERIAL_PRICE_K * s ** 3;
    return s >= 5 ? py.int(p * SPECIAL_MARKUP) : py.int(p);
}

function shop_ids() {
    return (() => { const __r = []; for (const m of py.iter(sorted_ids(py.list(MATERIALS)))) if (!py.contains(MATERIAL_SHOP_EXCLUDE, m)) __r.push(m); return __r; })();
}

function tier_cap(stage_index, diff_idx, total_stages = 48) {
    /*
     * HARD ceiling on drop tier, driven by how deep the stage is.
     *
     * Quartiles of the campaign:  1-12 -> 1*,  13-24 -> 2*,
     *
     *                             25-36 -> 3*, 37-48 -> 4*
     *
     * MASTER difficulty raises the ceiling by exactly one tier.
     *
     *
     */
    let base;
    base = 1 + py.int(stage_index * 4.0 / py.max(1, total_stages));
    base = py.max(1, py.min(4, base));
    if (diff_idx >= 3) {
        base += 1;
    }
    return py.max(1, py.min(4, base));
}

function get(mid) {
    return MATERIALS.get(mid);
}

function as_item(mid) {
    // Adapter so materials flow through the same UI as items.
    let m;
    m = py.get(MATERIALS, mid);
    return py.dict({name: py.get(m, "name"), type: "material", price: price_of(mid), stats: py.dict(), star: py.get(m, "star"), desc: py.get(m, "desc"), family: py.get(m, "family"), craft_only: false});
}

function by_star(star) {
    return (() => { const __r = []; for (const m of py.iter(MATERIALS)) if (py.eq(py.get(py.get(MATERIALS, m), "star"), star)) __r.push(m); return __r; })();
}

function sorted_ids(ids) {
    return py.sorted(ids, (m) => [-py.get(py.get(MATERIALS, m), "star"), py.get(py.get(MATERIALS, m), "name")], false);
}

function roll_drops(families, stage_index, diff_idx, total_stages = 48, drop_bonus = 0.0) {
    /*
     * Tier is capped by depth. Within the cap, depth and difficulty shift
     *
     * the distribution upward. drop_bonus grants whole extra drops plus a
     *
     * fractional roll.
     *
     *
     */
    let _, acc, bonus, cap, depth, fam, full, i, local, mid, n, out, push, r, tier, total, w, weights;
    if (!py.bool(families)) {
        return py.dict();
    }
    cap = tier_cap(stage_index, diff_idx, total_stages);
    depth = py.min(1.0, stage_index / py.float(py.max(1, total_stages - 1)));
    n = 1;
    if (diff_idx >= 2) {
        n += 1;
    }
    if (diff_idx >= 3) {
        n += 1;
    }
    if (py.random.random() < 0.34 + 0.09 * diff_idx + 0.2 * depth) {
        n += 1;
    }
    bonus = py.max(0.0, py.float(drop_bonus));
    n += py.int(bonus);
    if (py.random.random() < bonus - py.int(bonus)) {
        n += 1;
    }
    // local pressure inside the allowed band only
    local = py.mod(stage_index * 4.0 / py.max(1, total_stages), 1.0);
    push = local * 1.8 + diff_idx * 0.35;
    full = [py.max(0.05, 3.4 - push * 1.1), 0.9 + push * 0.55, 0.3 + push * 0.45, 0.08 + push * 0.3];
    weights = py.slice(full, null, cap);
    total = py.sum(weights);
    out = py.dict();
    for (_ of py.range(n)) {
        fam = py.random.choice(families);
        [r, acc, tier] = [py.random.uniform(0, total), 0.0, 1];
        for ([i, w] of py.enumerate(weights)) {
            acc = py.iadd(acc, w);
            if (py.le(r, acc)) {
                tier = i + 1;
                break;
            }
        }
        mid = py.get(py.get(py.get(FAMILIES, fam), 1), tier - 1);
        py.setitem(out, mid, out.get(mid, 0) + 1);
    }
    return out;
}
});
