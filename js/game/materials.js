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
FAMILIES = py.dict({penny: ["Marine Penny", ["penny_1", "penny_2", "penny_3", "penny_4"]], marchin: ["Marchinbar Coin", ["march_1", "march_2", "march_3", "march_4"]], anti: ["Antikythera", ["anti_1", "anti_2", "anti_3", "anti_4"]], principia: ["Principia", ["prin_1", "prin_2", "prin_3", "prin_4"]], prob: ["Probability", ["prob_1", "prob_2", "prob_3", "prob_4"]], vector: ["Transformation", ["vec_1", "vec_2", "vec_3", "vec_4"]], achro: ["Achromium", ["ach_1", "ach_2", "ach_3", "ach_4"]], chroma: ["Chromatics", ["chr_1", "chr_2", "chr_3", "chr_4"]], winni: ["Winnipesaukee Stone", ["win_1", "win_2", "win_3", "win_4"]], star: ["Encapsulated Star", ["star_1", "star_2", "star_3", "star_4"]], magic: ["Magical Teachings", ["mag_1", "mag_2", "mag_3", "mag_4"]], nimrud: ["Nimrud Lens", ["nim_1", "nim_2", "nim_3", "nim_4"]], pearl: ["Pearl", ["pearl_1", "pearl_2", "pearl_3", "pearl_4"]], noct: ["Sea Sparkle", ["noct_1", "noct_2", "noct_3", "noct_4"]]});

function _M(mid, name, star, family, desc) {
    return [mid, py.dict({id: mid, name: name, star: star, family: family, desc: desc})];
}

// ---------------- 1 STAR ----------------
// ---------------- 2 STAR ----------------
// ---------------- 3 STAR ----------------
// ---------------- 4 STAR ----------------
// ---------------- SPECIAL ----------------
MATERIALS = py.dict([_M("penny_1", "Marine Penny Piece", 1, "penny", "A sliver of copper, still faintly salt-damp."), _M("march_1", "Marchinbar Coin Piece", 1, "marchin", "Chipped alloy from a coin that never spends."), _M("anti_1", "Antikythera Mechanism Piece", 1, "anti", "One bronze tooth from a lost calculator."), _M("prin_1", "Principia Mathematica Page", 1, "principia", "A single page, dense with proof."), _M("prob_1", "Probabilistic Dust", 1, "prob", "Powder that settles differently every time."), _M("vec_1", "Scaling Factor", 1, "vector", "A number waiting for something to multiply."), _M("ach_1", "Achromium Ore", 1, "achro", "Grey rock that refuses to shine."), _M("chr_1", "Chromatic Dust", 1, "chroma", "Colour ground down into grit."), _M("win_1", "Winnipesaukee Stone Piece", 1, "winni", "A flake of inscribed lakebed stone."), _M("star_1", "Small Encapsulated Star", 1, "star", "A pinhead of light sealed in glass."), _M("mag_1", "Notes of Magical Teachings", 1, "magic", "Loose notes in an impatient hand."), _M("nim_1", "Nimrud Lens Piece", 1, "nimrud", "Rock crystal shard that bends light oddly."), _M("penny_2", "Broken Marine Penny", 2, "penny", "Most of a coin, edges worn to nothing."), _M("march_2", "Broken Marchinbar Coin", 2, "marchin", "Split cleanly. Both halves still hum."), _M("anti_2", "Broken Antikythera Mechanism", 2, "anti", "Gears that very nearly mesh."), _M("prin_2", "Section of Principia Mathematica", 2, "principia", "A bound run of pages. One whole argument."), _M("prob_2", "Coagulated Probability Piece", 2, "prob", "Chance thickened into something holdable."), _M("vec_2", "Vector Arrow", 2, "vector", "Magnitude and direction, cast in metal."), _M("ach_2", "Achromium Steel", 2, "achro", "Smelted and hardened. Still colourless."), _M("chr_2", "Chromatic Ingot", 2, "chroma", "A bar that shifts hue as you turn it."), _M("win_2", "Broken Winnipesaukee Stone", 2, "winni", "Half the inscription survives."), _M("star_2", "Normal Encapsulated Star", 2, "star", "A steady, palm-warm glow."), _M("mag_2", "Pamphlet of Magical Teachings", 2, "magic", "Folded instruction. Mostly correct."), _M("nim_2", "Broken Nimrud Lens", 2, "nimrud", "Cracked, and yet it still focuses."), _M("penny_3", "Damaged Marine Penny", 3, "penny", "Nearly whole. The date is legible again."), _M("march_3", "Damaged Marchinbar Coin", 3, "marchin", "Dented but unbroken, and oddly heavy."), _M("anti_3", "Damaged Antikythera Mechanism", 3, "anti", "It turns, catches, then turns again."), _M("prin_3", "Collection of Principia Mathematica", 3, "principia", "Several sections, correctly ordered."), _M("prob_3", "Coagulated Probability Shard", 3, "prob", "A hard edge of pure maybe."), _M("vec_3", "Transforming Matrix", 3, "vector", "Feed it a shape. Get a different one back."), _M("ach_3", "Low-Purity Achromium Steel", 3, "achro", "Refined once. Good, but not great."), _M("chr_3", "Low-Purity Chromatic Palette", 3, "chroma", "A working spread of usable colour."), _M("win_3", "Damaged Winnipesaukee Stone", 3, "winni", "The full text, badly scarred."), _M("star_3", "Shining Encapsulated Star", 3, "star", "Bright enough to read by."), _M("mag_3", "Book of Magical Teachings", 3, "magic", "Bound, indexed, and finally coherent."), _M("nim_3", "Damaged Nimrud Lens", 3, "nimrud", "Scratched glass with a true focal point."), _M("penny_4", "Intact Marine Penny", 4, "penny", "Perfect, unspent, impossibly old."), _M("march_4", "Intact Marchinbar Coin", 4, "marchin", "Flawless. It always lands as expected."), _M("anti_4", "Intact Antikythera Mechanism", 4, "anti", "Every gear turning in agreement."), _M("prin_4", "Intact Principia Mathematica", 4, "principia", "The whole work, unabridged."), _M("prob_4", "Crystallized Probability", 4, "prob", "Every outcome held in one clear stone."), _M("vec_4", "Shifting Tensor", 4, "vector", "It has more directions than you do."), _M("ach_4", "High-Purity Achromatic Ingot", 4, "achro", "Absolutely uncoloured. Absolutely strong."), _M("chr_4", "Chroma Energy Bar", 4, "chroma", "Colour dense enough to burn."), _M("win_4", "Intact Winnipesaukee Stone", 4, "winni", "Unbroken, and still unread."), _M("star_4", "Brilliant Encapsulated Star", 4, "star", "A contained sun, behaving politely."), _M("mag_4", "Tome of Magical Teachings", 4, "magic", "Complete instruction, cover to cover."), _M("nim_4", "Intact Nimrud Lens", 4, "nimrud", "Ground true three thousand years ago."), _M("pearl_1", "Smooth Searock", 1, "pearl", "Worn round by a tide that was never in a hurry."), _M("pearl_2", "White Pearl", 2, "pearl", "A small perfect answer, grown in the dark."), _M("pearl_3", "Crystallized Pearl", 3, "pearl", "Nacre that kept going until it became a lattice."), _M("pearl_4", "Hanadama Pearl", 4, "pearl", "Flawless through and through. The sea makes very few."), _M("noct_1", "Dinoflagellate Specimen", 1, "noct", "One cell. It flashes when something disturbs it."), _M("noct_2", "Bioluminous Dish", 2, "noct", "A culture that glows brighter the more it is stirred."), _M("noct_3", "Bottle of Sea Sparkle", 3, "noct", "Shake it once and the whole bottle answers."), _M("noct_4", "Noctiluca Bloom", 4, "noct", "An entire shoreline of light, held in a single jar."), _M("sp_alloy", "Opalescent Polychromatic Superalloy", 5, "special", "Every colour at once, alloyed into one impossible metal."), _M("sp_state", "The Improbable State", 5, "special", "A condition that should not persist. It does."), _M("sp_volumes", "3 Volumes of the Tome of Magic", 5, "special", "The complete teaching, all three volumes together."), _M("sp_lens", "Lens of the Mind", 5, "special", "Focuses thought the way glass focuses light."), _M("sp_helios", "Helios Teardrop", 5, "special", "A single drop of contained sun, still warm."), _M("sp_horus", "Inert Eye of Horus", 5, "special", "It is not watching yet. Something is missing."), _M("sp_demonic", "Demonic Essence", 5, "special", "It glows a faint purple. It's kind of hot to the touch."), _M("sp_quint", "Quintessence", 5, "special", "The ideal."), _M("sp_seamemory", "Memory of Sea", 5, "special", "A miraculous existence created from memories."), _M("sp_worldessence", "Essence of the World", 5, "special", "It glows a faint blue. Not much is known about it.")]);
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
