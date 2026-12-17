// ============================================================
// problems.js -- ported from problems.py
// ============================================================
defineModule("problems", function (__M) {
"use strict";
let MAXD, STAGE_MAXD, FRACD, KINDS, KIND_GROUPS, KIND_LABEL, KIND_BLURB, TIME_PROFILE, ARITH_HI, MC_CHANCE, TF, ANY_KIND, _FN_WORDS, _CLAIMS_EASY, _CLAIMS_HARD, _sp, _sq, _sr, _ss, ARG_FORMS, _KINDS_OF, _CATEGORICAL, ATOMIC, COMPOUNDS, REACTIONS, _ATOMS1, _AT_ZERO, _RULE, SUITS, RANK_NAME, DECK, FUNCS, ALWAYS_CHOICE, MIX, DRILLS, DRILL_OP, PRACTICE_TMULS;
py.exports(__M, {
    MAXD: [() => MAXD, (v) => { MAXD = v; }],
    STAGE_MAXD: [() => STAGE_MAXD, (v) => { STAGE_MAXD = v; }],
    FRACD: [() => FRACD, (v) => { FRACD = v; }],
    KINDS: [() => KINDS, (v) => { KINDS = v; }],
    KIND_GROUPS: [() => KIND_GROUPS, (v) => { KIND_GROUPS = v; }],
    KIND_LABEL: [() => KIND_LABEL, (v) => { KIND_LABEL = v; }],
    KIND_BLURB: [() => KIND_BLURB, (v) => { KIND_BLURB = v; }],
    TIME_PROFILE: [() => TIME_PROFILE, (v) => { TIME_PROFILE = v; }],
    ARITH_HI: [() => ARITH_HI, (v) => { ARITH_HI = v; }],
    MC_CHANCE: [() => MC_CHANCE, (v) => { MC_CHANCE = v; }],
    TF: [() => TF, (v) => { TF = v; }],
    ANY_KIND: [() => ANY_KIND, (v) => { ANY_KIND = v; }],
    time_for: [() => time_for, null],
    parse_num: [() => parse_num, null],
    _s: [() => _s, null],
    _sgn: [() => _sgn, null],
    _coef: [() => _coef, null],
    _hi: [() => _hi, null],
    _over: [() => _over, null],
    frac_ok: [() => frac_ok, null],
    _nz: [() => _nz, null],
    _fmt: [() => _fmt, null],
    _distinct: [() => _distinct, null],
    _q: [() => _q, null],
    P_trim: [() => P_trim, null],
    P_add: [() => P_add, null],
    P_scale: [() => P_scale, null],
    P_mul: [() => P_mul, null],
    P_pow: [() => P_pow, null],
    P_der: [() => P_der, null],
    P_int: [() => P_int, null],
    P_ev: [() => P_ev, null],
    P_deg: [() => P_deg, null],
    P_roots: [() => P_roots, null],
    P_rand: [() => P_rand, null],
    P_is_int: [() => P_is_int, null],
    _FN_WORDS: [() => _FN_WORDS, (v) => { _FN_WORDS = v; }],
    _num: [() => _num, null],
    _term: [() => _term, null],
    _sum: [() => _sum, null],
    _xpow: [() => _xpow, null],
    P_str: [() => P_str, null],
    _ax: [() => _ax, null],
    _grp: [() => _grp, null],
    _join: [() => _join, null],
    _e: [() => _e, null],
    _trig: [() => _trig, null],
    _pi_over: [() => _pi_over, null],
    _letters: [() => _letters, null],
    Problem: [() => Problem, null],
    TFP: [() => TFP, null],
    PICK: [() => PICK, null],
    MX: [() => MX, null],
    g_arith: [() => g_arith, null],
    g_chain: [() => g_chain, null],
    g_rapid: [() => g_rapid, null],
    _volley_per: [() => _volley_per, null],
    g_volley: [() => g_volley, null],
    g_seq: [() => g_seq, null],
    g_algebra: [() => g_algebra, null],
    g_simul: [() => g_simul, null],
    _simul3: [() => _simul3, null],
    _rand_mat: [() => _rand_mat, null],
    _det2: [() => _det2, null],
    _det3: [() => _det3, null],
    _mul: [() => _mul, null],
    g_matrix: [() => g_matrix, null],
    _matrix_inverse: [() => _matrix_inverse, null],
    _matrix_big: [() => _matrix_big, null],
    g_absval: [() => g_absval, null],
    g_logic: [() => g_logic, null],
    _isprime: [() => _isprime, null],
    _not_div: [() => _not_div, null],
    _cl_divides: [() => _cl_divides, null],
    _cl_both: [() => _cl_both, null],
    _cl_consec_sum: [() => _cl_consec_sum, null],
    _cl_consec_prod: [() => _cl_consec_prod, null],
    _cl_poly_div: [() => _cl_poly_div, null],
    _cl_square: [() => _cl_square, null],
    _cl_prime: [() => _cl_prime, null],
    _cl_series: [() => _cl_series, null],
    _cl_roots: [() => _cl_roots, null],
    _cl_parity: [() => _cl_parity, null],
    _cl_abs: [() => _cl_abs, null],
    _cl_remainder: [() => _cl_remainder, null],
    _cl_gcd: [() => _cl_gcd, null],
    _cl_lowest: [() => _cl_lowest, null],
    _cl_polygon: [() => _cl_polygon, null],
    _cl_subsets: [() => _cl_subsets, null],
    _cl_powers: [() => _cl_powers, null],
    _cl_roots_mul: [() => _cl_roots_mul, null],
    _cl_scale: [() => _cl_scale, null],
    _CLAIMS_EASY: [() => _CLAIMS_EASY, (v) => { _CLAIMS_EASY = v; }],
    _CLAIMS_HARD: [() => _CLAIMS_HARD, (v) => { _CLAIMS_HARD = v; }],
    _claim: [() => _claim, null],
    g_truth: [() => g_truth, null],
    _prop_leaf: [() => _prop_leaf, null],
    _prop_tree: [() => _prop_tree, null],
    _assignments: [() => _assignments, null],
    _build_expr: [() => _build_expr, null],
    g_logicprop: [() => g_logicprop, null],
    _rand_pred: [() => _rand_pred, null],
    g_statement: [() => g_statement, null],
    _fv: [() => _fv, null],
    _fnot: [() => _fnot, null],
    _fand: [() => _fand, null],
    _for: [() => _for, null],
    _fimp: [() => _fimp, null],
    _fiff: [() => _fiff, null],
    _sp: [() => _sp, (v) => { _sp = v; }],
    _sq: [() => _sq, (v) => { _sq = v; }],
    _sr: [() => _sr, (v) => { _sr = v; }],
    _ss: [() => _ss, (v) => { _ss = v; }],
    ARG_FORMS: [() => ARG_FORMS, (v) => { ARG_FORMS = v; }],
    _f_ev: [() => _f_ev, null],
    _f_str: [() => _f_str, null],
    _f_sub: [() => _f_sub, null],
    _f_atoms: [() => _f_atoms, null],
    _valid: [() => _valid, null],
    _sat: [() => _sat, null],
    _literal_map: [() => _literal_map, null],
    _KINDS_OF: [() => _KINDS_OF, (v) => { _KINDS_OF = v; }],
    _CATEGORICAL: [() => _CATEGORICAL, (v) => { _CATEGORICAL = v; }],
    g_syllogism: [() => g_syllogism, null],
    _build_tree: [() => _build_tree, null],
    g_settheory: [() => g_settheory, null],
    _triple: [() => _triple, null],
    g_complex: [() => g_complex, null],
    g_geometry: [() => g_geometry, null],
    g_conic: [() => g_conic, null],
    _conic_eq: [() => _conic_eq, null],
    g_waves: [() => g_waves, null],
    g_energy: [() => g_energy, null],
    ATOMIC: [() => ATOMIC, (v) => { ATOMIC = v; }],
    COMPOUNDS: [() => COMPOUNDS, (v) => { COMPOUNDS = v; }],
    REACTIONS: [() => REACTIONS, (v) => { REACTIONS = v; }],
    _formula: [() => _formula, null],
    _molar: [() => _molar, null],
    _reaction: [() => _reaction, null],
    g_moles: [() => g_moles, null],
    g_functions: [() => g_functions, null],
    _pairs: [() => _pairs, null],
    _func_pairs: [() => _func_pairs, null],
    _non_func_pairs: [() => _non_func_pairs, null],
    _closure: [() => _closure, null],
    _rel_props: [() => _rel_props, null],
    _graph_eq: [() => _graph_eq, null],
    _equiv_rule: [() => _equiv_rule, null],
    g_relations: [() => g_relations, null],
    _pow_pair: [() => _pow_pair, null],
    g_exponential: [() => g_exponential, null],
    g_logarithm: [() => g_logarithm, null],
    g_limits: [() => g_limits, null],
    _ATOMS1: [() => _ATOMS1, (v) => { _ATOMS1 = v; }],
    _scaled: [() => _scaled, null],
    _br: [() => _br, null],
    _std_limit: [() => _std_limit, null],
    g_continuity: [() => g_continuity, null],
    _AT_ZERO: [() => _AT_ZERO, (v) => { _AT_ZERO = v; }],
    _RULE: [() => _RULE, (v) => { _RULE = v; }],
    _dpiece: [() => _dpiece, null],
    _dfunc: [() => _dfunc, null],
    g_calculus: [() => g_calculus, null],
    _stationary: [() => _stationary, null],
    _optimise: [() => _optimise, null],
    _implicit: [() => _implicit, null],
    _int_poly: [() => _int_poly, null],
    _min_on: [() => _min_on, null],
    g_integral: [() => g_integral, null],
    _ibp_exp: [() => _ibp_exp, null],
    _ibp_trig: [() => _ibp_trig, null],
    _ibp_ln: [() => _ibp_ln, null],
    _tmpl: [() => _tmpl, null],
    _ask_coef: [() => _ask_coef, null],
    _ibp_poly: [() => _ibp_poly, null],
    g_byparts: [() => g_byparts, null],
    _C: [() => _C, null],
    g_probability: [() => g_probability, null],
    SUITS: [() => SUITS, (v) => { SUITS = v; }],
    RANK_NAME: [() => RANK_NAME, (v) => { RANK_NAME = v; }],
    DECK: [() => DECK, (v) => { DECK = v; }],
    _rank_word: [() => _rank_word, null],
    _card_set: [() => _card_set, null],
    _count: [() => _count, null],
    g_cards: [() => g_cards, null],
    g_pattern: [() => g_pattern, null],
    g_compare: [() => g_compare, null],
    g_estimate: [() => g_estimate, null],
    g_flash: [() => g_flash, null],
    FUNCS: [() => FUNCS, (v) => { FUNCS = v; }],
    ALWAYS_CHOICE: [() => ALWAYS_CHOICE, (v) => { ALWAYS_CHOICE = v; }],
    _to_choice: [() => _to_choice, null],
    pick_kind: [() => pick_kind, null],
    make: [() => make, null],
    MIX: [() => MIX, (v) => { MIX = v; }],
    DRILLS: [() => DRILLS, (v) => { DRILLS = v; }],
    DRILL_OP: [() => DRILL_OP, (v) => { DRILL_OP = v; }],
    PRACTICE_TMULS: [() => PRACTICE_TMULS, (v) => { PRACTICE_TMULS = v; }],
    practice_label: [() => practice_label, null],
    std_time: [() => std_time, null],
    practice_cfg: [() => practice_cfg, null],
    make_practice: [() => make_practice, null],
    make_custom: [() => make_custom, null],
});

// ============================================================
// problems.py  --  FULL REPLACEMENT  (v4.7)
//   36 question kinds · syllogisms · 3x3 and non-square matrices
//   real matrix inverses · fractional answers on Master
//   relations · difficulty 1-20 (stages still capped at 15)
//   v4.7: no fixed question banks - expressions are composed at random
//   (expression toolkit) and every answer is computed from them
// ============================================================
// top of the difficulty scale (practice reaches it)
MAXD = 20;
// stage battles stay capped here for now
STAGE_MAXD = 15;
// non-integer answers possible at or above this
FRACD = 12;
KINDS = ["arith", "chain", "rapid", "volley", "seq", "algebra", "simul", "matrix", "absval", "logic", "truth", "pattern", "compare", "estimate", "flash", "logicprop", "statement", "syllogism", "settheory", "complex", "geometry", "conic", "waves", "energy", "moles", "functions", "relations", "exponential", "logarithm", "limits", "continuity", "calculus", "integral", "byparts", "probability", "cards"];
// how the practice picker groups the kinds (every kind appears once)
KIND_GROUPS = [["Speed & Arithmetic", ["arith", "chain", "rapid", "volley", "compare", "estimate", "flash"]], ["Algebra & Number", ["seq", "algebra", "simul", "absval", "logic", "pattern", "matrix", "complex"]], ["Logic & Sets", ["truth", "logicprop", "statement", "syllogism", "settheory"]], ["Functions & Relations", ["functions", "relations", "exponential", "logarithm"]], ["Calculus", ["limits", "continuity", "calculus", "integral", "byparts"]], ["Geometry & Science", ["geometry", "conic", "waves", "energy", "moles"]], ["Probability", ["probability", "cards"]]];
KIND_LABEL = py.dict({arith: "Arithmetic", chain: "Order of Ops", rapid: "Rapid Chain", volley: "Volley", seq: "Sequences", algebra: "Algebra", simul: "Simultaneous", matrix: "Matrices", absval: "Absolute Value", logic: "Number Logic", truth: "Logic Statements", pattern: "Pattern ID", compare: "Quick Compare", estimate: "Estimation", flash: "Memory Flash", logicprop: "Propositional Logic", statement: "Quantified Statements", syllogism: "Syllogisms", settheory: "Set Theory", complex: "Complex Numbers", geometry: "Geometry", conic: "Conic Sections", waves: "Waves", energy: "Work & Energy", moles: "Moles & Formulae", functions: "Functions", relations: "Relations", exponential: "Exponentials", logarithm: "Logarithms", limits: "Limits", continuity: "Continuity", calculus: "Differentiation", integral: "Integration", byparts: "Integration by Parts", probability: "Probability", cards: "Card Probability"});
KIND_BLURB = py.dict({arith: "raw calculation speed", chain: "operator precedence", rapid: "memory under pressure", volley: "sustained speed", seq: "extrapolating a rule", algebra: "symbol manipulation", simul: "multi-step planning", matrix: "structured computation", absval: "case reasoning", logic: "divisibility & factors", truth: "validity of claims", pattern: "spotting the outlier", compare: "numeric intuition", estimate: "approximation", flash: "short-term recall", logicprop: "truth tables & implication", statement: "for-all and there-exists", syllogism: "valid argument form", settheory: "unions & intersections", complex: "the imaginary axis", geometry: "shape, area and volume", conic: "circles and curves", waves: "frequency and energy", energy: "force, work and power", moles: "chemical quantities", functions: "mappings and inverses", relations: "pairs, domains and properties", exponential: "growth", logarithm: "scale and orders", limits: "approaching a value", continuity: "unbroken behaviour", calculus: "rates of change", integral: "accumulated area", byparts: "the product integral", probability: "likelihood", cards: "decks and hands"});
// (base_seconds, seconds_removed_per_difficulty, floor)
// practice-only plain sums
TIME_PROFILE = py.dict({arith: [18.0, 0.2, 8.0], chain: [28.0, 0.3, 12.0], rapid: [10.0, 0.1, 5.2], volley: [10.0, 0.1, 5.0], seq: [34.0, 0.35, 14.0], algebra: [38.0, 0.35, 15.0], simul: [72.0, 0.7, 30.0], matrix: [66.0, 0.55, 26.0], absval: [28.0, 0.25, 11.0], logic: [30.0, 0.28, 12.0], truth: [32.0, 0.28, 15.0], pattern: [26.0, 0.25, 11.0], compare: [13.0, 0.12, 6.0], estimate: [24.0, 0.22, 10.0], flash: [20.0, 0.2, 10.0], logicprop: [95.0, 1.2, 45.0], statement: [125.0, 1.6, 60.0], syllogism: [110.0, 1.4, 52.0], settheory: [105.0, 1.4, 50.0], complex: [135.0, 1.8, 65.0], geometry: [140.0, 1.6, 66.0], conic: [165.0, 2.2, 80.0], waves: [150.0, 1.8, 70.0], energy: [140.0, 1.7, 66.0], moles: [150.0, 1.8, 70.0], functions: [125.0, 1.6, 60.0], relations: [105.0, 1.4, 50.0], exponential: [115.0, 1.4, 55.0], logarithm: [115.0, 1.4, 55.0], limits: [195.0, 2.6, 95.0], continuity: [195.0, 2.6, 95.0], calculus: [255.0, 3.4, 125.0], integral: [315.0, 4.2, 155.0], byparts: [430.0, 6.0, 205.0], probability: [135.0, 1.7, 65.0], cards: [125.0, 1.6, 60.0], drill: [10.0, 0.25, 4.0]});
// number range per difficulty; 16-20 exist only in practice for now
ARITH_HI = [0, 10, 14, 20, 30, 45, 70, 100, 150, 250, 400, 520, 640, 780, 900, 1100, 1300, 1600, 2000, 2500, 3000];
MC_CHANCE = 0.22;
TF = ["TRUE", "FALSE"];
ANY_KIND = "__all__";

// ==================================================================
//  UTILITIES
// ==================================================================
function time_for(kind, d) {
    let base, floor, per;
    [base, per, floor] = py.unpack(TIME_PROFILE.get(kind, [30.0, 0.5, 12.0]), 3);
    return py.max(floor, py.sub(base, py.mul(per, d)));
}

function parse_num(s) {
    let a, b;
    s = py.str(s).strip().replaceAll(" ", "").replaceAll(",", "");
    if (!py.bool(s) || py.contains(["-", ".", "/", "+"], s)) {
        return null;
    }
    try {
        if (py.contains(s, "/")) {
            [a, b] = py.unpack(py.split(s, "/", 1), 2);
            return py.div(py.float(a), py.float(b));
        }
        return py.float(s);
    } catch (__e1) {
        py.__lastError = __e1;
        return null;
    }
}

function _s(n) {
    return py.ge(n, 0) ? py.fmt("+ %d", n) : py.fmt("- %d", py.abs(n));
}

function _sgn(n) {
    return py.lt(n, 0) ? "-" : "+";
}

function _coef(c, var_) {
    if (py.eq(c, 1)) {
        return var_;
    }
    if (py.eq(c, -1)) {
        return py.add("-", var_);
    }
    return py.fmt("%d%s", [c, var_], true);
}

function _hi(d) {
    return py.get(ARITH_HI, py.min(py.max(py.int(d), 1), py.len(ARITH_HI) - 1));
}

function _over(d) {
    /*
     * Levels above the stage cap. Lets capped generators keep growing
     * past 15 without changing anything at 1-15.
     */
    return py.max(0, py.int(d) - STAGE_MAXD);
}

function frac_ok(d) {
    // Master-tier difficulties may produce non-integer answers.
    return py.ge(d, FRACD);
}

function _nz(lo, hi) {
    // Random non-zero integer in range.
    let v;
    v = 0;
    while (v === 0) {
        v = py.random.randint(lo, hi);
    }
    return v;
}

function _fmt(v) {
    // Format a numeric answer for display.
    let f;
    f = py.float(v);
    if (py.lt(py.abs(f - py.round(f)), 1e-09)) {
        return py.str(py.int(py.round(f)));
    }
    return py.fmt("%.3f", f).rstrip("0").rstrip(".");
}

function _distinct(fn, n, tries = 200) {
    // Collect n distinct values from a generator function.
    let _, out, v;
    out = [];
    for (_ of py.range(tries)) {
        v = fn();
        if (!py.contains(out, v)) {
            out.append(v);
            if (py.eq(py.len(out), n)) {
                break;
            }
        }
    }
    while (py.lt(py.len(out), n)) {
        out.append(py.add(py.add(py.bool(out) ? py.get(out, -1) : 0, py.len(out)), 1));
    }
    return out;
}

// ==================================================================
//  EXPRESSION TOOLKIT
//  Polynomials and elementary pieces that the generators combine at
//  random, so an expression is built fresh for every question instead of
//  being picked from a list, and its answer is computed from it.
//  A polynomial is a list of coefficients, lowest power first:
//  [3, 0, -2] is 3 - 2x^2. Coefficients are int or Fraction.
// ==================================================================
function _q(v) {
    // Fraction -> int when it is whole.
    if (v instanceof Fraction && py.eq(v.denominator, 1)) {
        return py.int(v);
    }
    return v;
}

function P_trim(p) {
    p = Array.from(py.iter(p), (c) => _q(c));
    while (py.len(p) > 1 && py.eq(py.get(p, -1), 0)) {
        p.pop();
    }
    return py.or(p, () => [0]);
}

function P_add(p, q) {
    let n;
    n = py.max(py.len(p), py.len(q));
    return P_trim(py.range(n).map((i) => py.add(i < py.len(p) ? py.get(p, i) : 0, i < py.len(q) ? py.get(q, i) : 0)));
}

function P_scale(p, k) {
    return P_trim(Array.from(py.iter(p), (c) => py.mul(c, k)));
}

function P_mul(p, q) {
    let a, b, i, j, out;
    out = py.mul([0], py.len(p) + py.len(q) - 1);
    for ([i, a] of py.enumerate(p)) {
        for ([j, b] of py.enumerate(q)) {
            {
                const __o2 = out, __k3 = i + j;
                py.setitem(__o2, __k3, py.iadd(py.get(__o2, __k3), py.mul(a, b)));
            }
        }
    }
    return P_trim(out);
}

function P_pow(p, n) {
    let _, out;
    out = [1];
    for (_ of py.range(n)) {
        out = P_mul(out, p);
    }
    return out;
}

function P_der(p) {
    return P_trim(py.or(py.range(1, py.len(p)).map((i) => py.mul(i, py.get(p, i))), () => [0]));
}

function P_int(p) {
    // Antiderivative with zero constant term.
    return P_trim(py.add([0], Array.from(py.enumerate(p), ([i, c]) => py.div(new Fraction(c), i + 1))));
}

function P_ev(p, x) {
    let c, v;
    v = 0;
    for (c of py.reversed(p)) {
        v = py.add(py.mul(v, x), c);
    }
    return _q(v);
}

function P_deg(p) {
    return py.len(P_trim(p)) - 1;
}

function P_roots(roots, lead = 1) {
    // lead * (x - r1)(x - r2)...
    let out, r;
    out = [lead];
    for (r of py.iter(roots)) {
        out = P_mul(out, [py.neg(r), 1]);
    }
    return out;
}

function P_rand(deg, lo = -6, hi = 7, sparse = 0.25) {
    // Random integer polynomial of exactly this degree.
    let low;
    low = py.range(deg).map((_) => py.random.random() > sparse ? py.random.randint(lo, hi) : 0);
    return P_trim(py.add(low, [_nz(lo, hi)]));
}

function P_is_int(p) {
    return py.all(Array.from(py.iter(p), (c) => py.isint(_q(c))));
}

// ---- formatting ---------------------------------------------------
_FN_WORDS = ["sin", "cos", "tan", "ln", "sqrt", "arc", "log"];

function _num(v) {
    v = _q(v);
    if (v instanceof Fraction) {
        return py.fmt("%d/%d", [v.numerator, v.denominator], true);
    }
    return py.str(v);
}

function _term(c, body) {
    // |c| times body, without the sign.
    let m, sep;
    m = py.abs(_q(c));
    if (body === "") {
        return _num(m);
    }
    if (py.eq(m, 1)) {
        return body;
    }
    if (m instanceof Fraction) {
        return py.fmt("(%s)%s", [_num(m), body], true);
    }
    sep = body.startswith(_FN_WORDS) ? " " : "";
    return py.add(py.add(_num(m), sep), body);
}

function _sum(parts) {
    // [(coef, body), ...] -> '3x^2 - x + 4'. body '' is a constant.
    let body, c, out, t;
    out = "";
    for ([c, body] of py.iter(parts)) {
        if (py.eq(c, 0)) {
            continue;
        }
        t = _term(c, body);
        if (!py.bool(out)) {
            out = py.add(py.lt(c, 0) ? "-" : "", t);
        } else {
            out = py.iadd(out, py.add(py.lt(c, 0) ? " - " : " + ", t));
        }
    }
    return py.or(out, () => "0");
}

function _xpow(n, var_ = "x") {
    return py.eq(n, 0) ? "" : py.eq(n, 1) ? var_ : py.fmt("%s^%d", [var_, n], true);
}

function P_str(p, var_ = "x") {
    p = P_trim(p);
    return _sum(py.range(py.len(p) - 1, -1, -1).map((i) => [py.get(p, i), _xpow(i, var_)]));
}

function _ax(a, var_ = "x") {
    // 2 -> '2x', 1 -> 'x', -1 -> '-x'.
    return _sum([[a, var_]]);
}

function _grp(s) {
    // Bracket an expression that has more than one term.
    return py.contains(s, " + ") || py.contains(s, " - ") ? py.fmt("(%s)", s) : s;
}

function _join(texts) {
    // Add signed expressions: ['x^2', '-3 sin(x)'] -> 'x^2 - 3 sin(x)'.
    let out, t;
    out = "";
    for (t of py.iter(texts)) {
        if (!py.bool(out)) {
            out = t;
        } else if (t.startswith("-")) {
            out = py.iadd(out, py.add(" - ", py.slice(t, 1)));
        } else {
            out = py.iadd(out, py.add(" + ", t));
        }
    }
    return out;
}

function _e(a) {
    return py.eq(a, 1) ? "e^x" : py.fmt("e^(%s)", _ax(a));
}

function _trig(fn, a) {
    return py.fmt("%s(%s)", [fn, _ax(a)], true);
}

function _pi_over(n) {
    return py.eq(n, 1) ? "pi" : py.fmt("pi/%d", n);
}

function _letters(n) {
    // Coefficient names that never clash with the constant C.
    return py.slice(["A", "B", "D", "E", "G", "H", "J", "K"], null, n);
}

class Problem extends PyObject {
    __init__(prompt, answer, kind, difficulty, lines = null, mode = "type", choices = null, answer_index = 0, tolerance = 0.0, flash = null, hint = "", time_limit = null, decimals = false) {
        const self = this;
        self.prompt = prompt;
        self.answer = answer;
        self.kind = kind;
        self.difficulty = difficulty;
        self.lines = py.or(lines, () => []);
        self.mode = mode;
        self.choices = py.or(choices, () => []);
        self.answer_index = answer_index;
        self.tolerance = py.float(tolerance);
        self.flash = flash;
        self.hint = hint;
        self.decimals = decimals;
        self.parts = [];
        self.per_part = 0.0;
        self.matrices = [];
        if (py.bool(decimals) && py.le(self.tolerance, 0)) {
            self.tolerance = 0.011;
        }
        self.time_limit = py.bool(time_limit) ? py.float(time_limit) : time_for(kind, difficulty);
    }

    check(text) {
        const self = this;
        let v;
        v = parse_num(text);
        if (v == null) {
            return false;
        }
        return py.le(py.abs(py.sub(v, py.float(self.answer))), py.add(self.tolerance, 1e-06));
    }

    check_choice(i) {
        const self = this;
        return py.eq(i, self.answer_index);
    }

    answer_text() {
        const self = this;
        if (self.mode === "choice") {
            return py.str(py.get(self.choices, self.answer_index));
        }
        return _fmt(self.answer);
    }
}

function TFP(prompt, is_true, kind, d, lines = null, hint = "") {
    return new Problem(prompt, null, kind, d, lines, "choice", TF, py.bool(is_true) ? 0 : 1, undefined, undefined, hint);
}

function PICK(prompt, options, correct_index, kind, d, lines = null, hint = "") {
    return new Problem(prompt, null, kind, d, lines, "choice", options, correct_index, undefined, undefined, hint);
}

function MX(name, rows) {
    return py.dict({name: name, rows: Array.from(py.iter(rows), (r) => py.list(r))});
}

// ==================================================================
//  CORE ARITHMETIC FAMILY
// ==================================================================
function g_arith(d) {
    let a, ans, b, c, hi, m, n, op, ops, sym;
    hi = _hi(d);
    if (py.ge(d, 9) && py.random.random() < 0.3) {
        // three-term mixed, or a power
        if (py.random.random() < 0.5) {
            a = py.random.randint(2, py.max(3, py.floordiv(hi, 9)));
            n = py.random.choice(py.add([2, 2, 3], py.ge(d, 12) ? [4] : []));
            b = py.random.randint(2, py.floordiv(hi, 3));
            return new Problem(py.fmt("%d^%d  +  %d  = ?", [a, n, b], true), py.add(py.pow(a, n), b), "arith", d, undefined, undefined, undefined, undefined, undefined, undefined, "powers first");
        }
        [a, b, c] = py.unpack(py.range(3).map((_) => py.random.randint(2, py.floordiv(hi, 2))), 3);
        return new Problem(py.fmt("%d  +  %d  -  %d  = ?", [a, b, c], true), py.sub(py.add(a, b), c), "arith", d);
    }
    ops = py.add(py.add(["+", "-"], py.ge(d, 2) ? ["*"] : []), py.ge(d, 4) ? ["/"] : []);
    op = py.random.choice(ops);
    if (op === "+") {
        [a, b] = [py.random.randint(2, hi), py.random.randint(2, hi)];
        ans = py.add(a, b);
    } else if (op === "-") {
        [a, b] = [py.random.randint(2, hi), py.random.randint(2, hi)];
        if (py.lt(d, 4) && py.gt(b, a)) {
            [a, b] = [b, a];
        }
        ans = py.sub(a, b);
    } else if (op === "*") {
        m = py.max(3, py.int(py.mul(hi, 0.35)));
        [a, b] = [py.random.randint(2, m), py.random.randint(2, m)];
        ans = py.mul(a, b);
    } else {
        m = py.max(3, py.int(py.mul(hi, 0.3)));
        [b, ans] = [py.random.randint(2, m), py.random.randint(2, m)];
        a = py.mul(b, ans);
    }
    sym = py.get(py.dict({"+": "+", "-": "-", "*": "x", "/": "/"}), op);
    return new Problem(py.fmt("%d  %s  %d  = ?", [a, sym, b], true), ans, "arith", d);
}

function g_chain(d) {
    let a, ans, b, c, e, hard, hi, simple, tbl, txt;
    hi = py.max(4, py.int(py.mul(_hi(d), 0.4)));
    [a, b] = [py.random.randint(2, hi), py.random.randint(2, hi)];
    c = py.random.randint(2, py.max(3, py.floordiv(hi, 2)));
    e = py.random.randint(2, py.max(3, py.floordiv(hi, 3)));
    simple = py.dict({"a+b*c": [py.add(a, py.mul(b, c)), py.fmt("%d  +  %d x %d  = ?", [a, b, c], true)], "(a+b)*c": [py.mul(py.add(a, b), c), py.fmt("(%d + %d)  x  %d  = ?", [a, b, c], true)], "a*b-c": [py.sub(py.mul(a, b), c), py.fmt("%d x %d  -  %d  = ?", [a, b, c], true)], "a*(b-c)": [py.mul(a, py.sub(b, c)), py.fmt("%d  x  (%d - %d)  = ?", [a, b, c], true)], "a+b-c": [py.sub(py.add(a, b), c), py.fmt("%d  +  %d  -  %d  = ?", [a, b, c], true)], "a*b+a*c": [py.add(py.mul(a, b), py.mul(a, c)), py.fmt("%d x %d  +  %d x %d  = ?", [a, b, a, c], true)], "(a-b)*c+a": [py.add(py.mul(py.sub(a, b), c), a), py.fmt("(%d - %d)  x  %d  +  %d  = ?", [a, b, c, a], true)]});
    hard = py.dict({nest: [py.mul(a, py.add(b, py.mul(c, e))), py.fmt("%d  x  (%d + %d x %d)  = ?", [a, b, c, e], true)], twogrp: [py.mul(py.add(a, b), c + e), py.fmt("(%d + %d)  x  (%d + %d)  = ?", [a, b, c, e], true)], sqterm: [py.add(py.mul(a, a), py.mul(b, c)), py.fmt("%d^2  +  %d x %d  = ?", [a, b, c], true)], divmix: [py.add(py.mul(a, b), py.floordiv(py.mul(c, e), c)), py.fmt("%d x %d  +  (%d x %d) / %d  = ?", [a, b, c, e, c], true)], deep: [py.sub(py.mul(py.add(a, b), c), py.mul(e, 2)), py.fmt("((%d + %d) x %d)  -  %d x 2  = ?", [a, b, c, e], true)]});
    tbl = py.lt(d, 7) ? simple : py.random.random() < 0.62 ? hard : simple;
    [ans, txt] = py.unpack(py.get(tbl, py.random.choice(py.list(tbl))), 2);
    return new Problem(txt, ans, "chain", d, ["powers, then x and /, then + and -"]);
}

function g_rapid(d) {
    let _, ch, cur, depth, divs, expr, i, op, outer, pool, steps, v;
    steps = py.add(py.add(3, py.min(4, py.floordiv(d, 3))), py.floordiv(py.add(_over(d), 1), 2));
    cur = py.random.randint(3, 9);
    expr = py.str(cur);
    for (_ of py.range(steps)) {
        pool = py.add(["+", "-", "x"], py.ge(d, 4) ? ["/"] : []);
        op = py.random.choice(pool);
        if (op === "/") {
            divs = (() => { const __r = []; for (const k of [2, 3, 4, 5]) if (py.bool(cur) && py.eq(py.mod(cur, k), 0)) __r.push(k); return __r; })();
            if (!py.bool(divs)) {
                op = "+";
            } else {
                v = py.random.choice(divs);
                cur = py.floordiv(cur, v);
                expr = py.fmt("(%s / %d)", [expr, v], true);
                continue;
            }
        }
        if (op === "-" && py.lt(cur, 6)) {
            op = "+";
        }
        if (op === "+") {
            v = py.random.randint(2, py.add(8, d));
            cur = py.iadd(cur, v);
        } else if (op === "-") {
            v = py.random.randint(2, py.min(py.add(8, d), py.sub(cur, 1)));
            cur = py.sub(cur, v);
        } else {
            v = py.random.choice(py.add([2, 3], py.ge(d, 5) ? [4] : []));
            cur = py.mul(cur, v);
        }
        expr = py.fmt("(%s %s %d)", [expr, op, v], true);
    }
    if (expr.startswith("(") && expr.endswith(")")) {
        [depth, outer] = [0, true];
        for ([i, ch] of py.enumerate(expr)) {
            if (ch === "(") {
                depth = py.iadd(depth, 1);
            } else if (ch === ")") {
                depth = py.sub(depth, 1);
                if (py.eq(depth, 0) && i < py.len(expr) - 1) {
                    outer = false;
                    break;
                }
            }
        }
        if (py.bool(outer)) {
            expr = py.slice(expr, 1, -1);
        }
    }
    return new Problem(py.add(expr, "  = ?"), cur, "rapid", d, ["innermost bracket first"], undefined, undefined, undefined, undefined, undefined, "GO FAST");
}

function _volley_per(d) {
    // Seconds for EACH part of a volley.
    return py.max(2.4, py.sub(6.0, py.mul(0.22, d)));
}

function g_volley(d) {
    let _, a, b, hi, n, p, parts, per, r, x, y;
    n = py.add(py.max(3, py.min(7, py.add(3, py.floordiv(d, 2)))), py.floordiv(py.add(_over(d), 1), 2));
    hi = py.add(9, py.mul(4, d));
    parts = [];
    for (_ of py.range(n)) {
        [a, b] = [py.random.randint(2, hi), py.random.randint(2, hi)];
        r = py.random.random();
        if (py.ge(d, 6) && r < 0.25) {
            [x, y] = [py.random.randint(2, py.add(6, py.floordiv(d, 2))), py.random.randint(2, py.add(6, py.floordiv(d, 2)))];
            parts.append(py.dict({prompt: py.fmt("%d  x  %d  = ?", [x, y], true), answer: py.mul(x, y)}));
        } else if (py.ge(d, 3) && r < 0.55) {
            if (py.gt(b, a)) {
                [a, b] = [b, a];
            }
            parts.append(py.dict({prompt: py.fmt("%d  -  %d  = ?", [a, b], true), answer: py.sub(a, b)}));
        } else {
            parts.append(py.dict({prompt: py.fmt("%d  +  %d  = ?", [a, b], true), answer: py.add(a, b)}));
        }
    }
    per = _volley_per(d);
    p = new Problem(py.fmt("VOLLEY   -   %d in a row", n), 0, "volley", d, ["answer each one, Enter fires the next"], undefined, undefined, undefined, undefined, undefined, "KEEP UP", per);
    p.parts = parts;
    p.per_part = per;
    return p;
}

function g_seq(d) {
    let _, a, add, ans, ask_term, b, c, cur, i, inc, k, m, pool, r, s, st, start, step, t, terms;
    pool = ["arith", "geom", "fib"];
    if (py.ge(d, 4)) {
        pool = py.iadd(pool, ["quad", "alt"]);
    }
    if (py.ge(d, 6)) {
        pool = py.iadd(pool, ["diff2", "mixed"]);
    }
    if (py.ge(d, 9)) {
        pool = py.iadd(pool, ["recur", "prodsum", "cube"]);
    }
    t = py.random.choice(pool);
    if (t === "arith") {
        [s, st] = [py.random.randint(1, 12), py.random.randint(2, py.add(4, d))];
        terms = py.range(6).map((i) => py.add(s, py.mul(st, i)));
    } else if (t === "geom") {
        s = py.random.randint(1, 4);
        r = py.random.choice(py.add([2, 2, 3], py.ge(d, 5) ? [4] : []));
        terms = py.range(6).map((i) => py.mul(s, py.pow(r, i)));
    } else if (t === "fib") {
        [a, b] = [py.random.randint(1, 5), py.random.randint(2, 8)];
        terms = [a, b];
        for (_ of py.range(4)) {
            terms.append(py.add(py.get(terms, -1), py.get(terms, -2)));
        }
    } else if (t === "quad") {
        [c, k] = [py.random.randint(0, 6), py.random.randint(1, 3)];
        terms = py.range(6).map((i) => py.add(py.mul(k, py.pow(i + 1, 2)), c));
    } else if (t === "cube") {
        k = py.random.randint(1, 2);
        c = py.random.randint(0, 5);
        terms = py.range(6).map((i) => py.add(py.mul(k, py.pow(i + 1, 3)), c));
    } else if (t === "diff2") {
        [start, step, inc] = [py.random.randint(2, 9), py.random.randint(1, 4), py.random.randint(1, 3)];
        [terms, cur, st] = [[start], start, step];
        for (_ of py.range(5)) {
            cur = py.iadd(cur, st);
            st = py.iadd(st, inc);
            terms.append(cur);
        }
    } else if (t === "recur") {
        a = py.random.randint(1, 4);
        m = py.random.choice([2, 3]);
        add = py.random.randint(1, 6);
        terms = [a];
        for (_ of py.range(5)) {
            terms.append(py.add(py.mul(py.get(terms, -1), m), add));
        }
    } else if (t === "prodsum") {
        [a, b] = [py.random.randint(1, 4), py.random.randint(2, 5)];
        terms = [a, b];
        for (_ of py.range(4)) {
            terms.append(py.ge(d, 12) ? py.mod(py.mul(py.get(terms, -1), py.get(terms, -2)), 1000) : py.add(py.get(terms, -1), py.mul(py.get(terms, -2), 2)));
        }
    } else if (t === "mixed") {
        [s, add] = [py.random.randint(2, 9), py.random.randint(2, 7)];
        terms = [s];
        for (i of py.range(5)) {
            terms.append(py.mod(i, 2) === 0 ? py.mul(py.get(terms, -1), 2) : py.add(py.get(terms, -1), add));
        }
    } else {
        s = py.random.randint(2, 9);
        st = py.random.randint(2, 7);
        terms = py.range(6).map((i) => py.mod(i, 2) === 0 ? py.add(s, py.mul(st, i)) : py.neg(py.add(s, py.mul(st, i))));
    }
    ask_term = py.ge(d, 8) && py.random.random() < 0.3;
    if (py.bool(ask_term)) {
        k = py.random.randint(7, 9);
        if (t === "arith") {
            st = py.sub(py.get(terms, 1), py.get(terms, 0));
            ans = py.add(py.get(terms, 0), py.mul(st, py.sub(k, 1)));
        } else if (t === "geom") {
            r = py.floordiv(py.get(terms, 1), py.get(terms, 0));
            ans = py.mul(py.get(terms, 0), py.pow(r, py.sub(k, 1)));
        } else {
            ask_term = false;
        }
        if (py.bool(ask_term)) {
            return new Problem(py.fmt("%s,  ...\nFind term number %d.", [",  ".join(Array.from(py.iter(py.slice(terms, null, 5)), (x) => py.str(x))), k], true), ans, "seq", d, ["find the rule first"]);
        }
    }
    return new Problem(py.fmt("%s,   ?", ",  ".join(Array.from(py.iter(py.slice(terms, null, 5)), (x) => py.str(x)))), py.get(terms, 5), "seq", d);
}

function g_algebra(d) {
    let a, a2, ans, ask, b, c, dec, e, r1, r2, val, word, x;
    if (py.ge(d, 9) && py.random.random() < 0.35) {
        // quadratic with integer roots
        [r1, r2] = [_nz(-8, 9), _nz(-8, 9)];
        [b, c] = [py.neg(py.add(r1, r2)), py.mul(r1, r2)];
        ask = py.random.choice(["larger", "smaller", "sum", "product"]);
        ans = py.get(py.dict({larger: py.max(r1, r2), smaller: py.min(r1, r2), sum: py.add(r1, r2), product: py.mul(r1, r2)}), ask);
        word = py.get(py.dict({larger: "the LARGER root", smaller: "the SMALLER root", sum: "the SUM of the roots", product: "the PRODUCT of the roots"}), ask);
        return new Problem(py.fmt("x^2 %s %s = 0\nFind %s.", [py.add(_s(b), "x"), _s(c), word], true), ans, "algebra", d, ["factorise, or use -b/2a"]);
    }
    if (py.ge(d, 11) && py.random.random() < 0.3) {
        // rational equation, answer may be fractional on Master
        [a, b] = [py.random.randint(2, 7), py.random.randint(2, 9)];
        c = py.random.randint(2, 7);
        e = py.random.randint(1, 12);
        val = py.ne(a, c) ? new Fraction(py.sub(e, b), py.sub(a, c)) : new Fraction(1);
        if (py.eq(a, c)) {
            a = py.iadd(a, 1);
            val = new Fraction(py.sub(e, b), py.sub(a, c));
        }
        dec = py.and(frac_ok(d), () => py.ne(val.denominator, 1));
        if (!py.bool(dec)) {
            x = py.random.randint(-9, 12);
            return new Problem(py.fmt("%s %s = %s %s        x = ?", [_coef(a, "x"), _s(b), _coef(c, "x"), _s(py.add(py.mul(py.sub(a, c), x), b))], true), x, "algebra", d);
        }
        return new Problem(py.fmt("%s %s = %s %s        x = ?", [_coef(a, "x"), _s(b), _coef(c, "x"), _s(e)], true), py.float(val), "algebra", d, ["the answer is not a whole number", "give 2 decimal places"], undefined, undefined, undefined, undefined, undefined, undefined, undefined, true);
    }
    x = py.lt(d, 5) ? py.random.randint(1, 12) : py.random.randint(-9, 12);
    if (py.lt(d, 6)) {
        [a, b] = [py.random.randint(2, py.add(3, d)), py.random.randint(-12, 12)];
        return new Problem(py.fmt("%s %s = %d        x = ?", [_coef(a, "x"), _s(b), py.add(py.mul(a, x), b)], true), x, "algebra", d);
    }
    if (py.ge(d, 8) && py.random.random() < 0.35) {
        a = py.random.randint(2, 6);
        b = py.random.randint(1, 9);
        c = py.random.randint(2, 5);
        return new Problem(py.fmt("%d(%s %s) = %d        x = ?", [a, _coef(c, "x"), _s(b), py.mul(a, py.add(py.mul(c, x), b))], true), x, "algebra", d, ["expand the bracket first"]);
    }
    a = py.random.randint(3, py.add(5, py.floordiv(d, 2)));
    a2 = py.random.randint(1, py.sub(a, 1));
    b = py.random.randint(-12, 12);
    return new Problem(py.fmt("%s %s = %s %s        x = ?", [_coef(a, "x"), _s(b), _coef(a2, "x"), _s(py.add(py.mul(py.sub(a, a2), x), b))], true), x, "algebra", d);
}

function g_simul(d) {
    let _, a1, a2, ans, ask, b1, b2, lim, lines, x, y;
    if (py.ge(d, 8) && py.random.random() < (py.lt(d, 11) ? 0.3 : 0.55)) {
        return _simul3(d);
    }
    [x, y] = [py.random.randint(-6, 9), py.random.randint(-6, 9)];
    lim = py.add(2, py.floordiv(d, 3));
    a1 = b1 = a2 = b2 = 1;
    for (_ of py.range(80)) {
        [a1, b1] = [py.random.randint(1, lim), py.random.randint(1, lim)];
        [a2, b2] = [py.random.randint(1, lim), py.random.randint(1, lim)];
        if (py.ge(d, 6)) {
            b1 = py.mul(b1, py.random.choice([1, -1]));
            a2 = py.mul(a2, py.random.choice([1, -1]));
        }
        if (py.ne(py.sub(py.mul(a1, b2), py.mul(a2, b1)), 0)) {
            break;
        }
    }
    ask = py.random.choice(py.ge(d, 7) ? ["x", "y", "x + y", "x - y"] : ["x", "y", "x + y"]);
    ans = py.get(py.dict({x: x, y: y, "x + y": py.add(x, y), "x - y": py.sub(x, y)}), ask);
    lines = [py.fmt("%s %sy = %d", [_coef(a1, "x"), _s(b1), py.add(py.mul(a1, x), py.mul(b1, y))], true), py.fmt("%s %sy = %d", [_coef(a2, "x"), _s(b2), py.add(py.mul(a2, x), py.mul(b2, y))], true)];
    return new Problem(py.fmt("Find  %s", ask), ans, "simul", d, lines, undefined, undefined, undefined, undefined, undefined, "eliminate one variable");
}

function _simul3(d) {
    let _, a, ans, ask, b, c, det, lim, lines, rhs, rows, x, y, z;
    [x, y, z] = py.unpack(py.range(3).map((_) => py.random.randint(-5, 7)), 3);
    lim = py.add(2, py.floordiv(d, 4));
    rows = [];
    for (_ of py.range(3)) {
        a = _nz(py.neg(lim), lim);
        b = _nz(py.neg(lim), lim);
        c = _nz(py.neg(lim), lim);
        rows.append([a, b, c]);
    }
    // guarantee a non-singular system
    det = py.add(py.sub(py.mul(py.get(py.get(rows, 0), 0), py.sub(py.mul(py.get(py.get(rows, 1), 1), py.get(py.get(rows, 2), 2)), py.mul(py.get(py.get(rows, 1), 2), py.get(py.get(rows, 2), 1)))), py.mul(py.get(py.get(rows, 0), 1), py.sub(py.mul(py.get(py.get(rows, 1), 0), py.get(py.get(rows, 2), 2)), py.mul(py.get(py.get(rows, 1), 2), py.get(py.get(rows, 2), 0))))), py.mul(py.get(py.get(rows, 0), 2), py.sub(py.mul(py.get(py.get(rows, 1), 0), py.get(py.get(rows, 2), 1)), py.mul(py.get(py.get(rows, 1), 1), py.get(py.get(rows, 2), 0)))));
    if (py.eq(det, 0)) {
        py.setitem(rows, 0, [py.add(py.get(py.get(rows, 0), 0), 1), py.get(py.get(rows, 0), 1), py.add(py.get(py.get(rows, 0), 2), 2)]);
    }
    lines = [];
    for ([a, b, c] of py.iter(rows)) {
        rhs = py.add(py.add(py.mul(a, x), py.mul(b, y)), py.mul(c, z));
        lines.append(py.fmt("%s %sy %sz = %d", [_coef(a, "x"), _s(b), _s(c), rhs], true));
    }
    ask = py.random.choice(["x", "y", "z", "x + y + z"]);
    ans = py.get(py.dict({x: x, y: y, z: z, "x + y + z": py.add(py.add(x, y), z)}), ask);
    return new Problem(py.fmt("Three equations, three unknowns.\nFind  %s", ask), ans, "simul", d, lines, undefined, undefined, undefined, undefined, undefined, "eliminate z first", py.mul(time_for("simul", d), 1.5));
}

// ==================================================================
//  MATRICES  —  2x2, 3x3, non-square, real inverses
// ==================================================================
function _rand_mat(r, c, lo, hi) {
    return py.range(r).map((_) => py.range(c).map((_) => py.random.randint(lo, hi)));
}

function _det2(m) {
    return py.sub(py.mul(py.get(py.get(m, 0), 0), py.get(py.get(m, 1), 1)), py.mul(py.get(py.get(m, 0), 1), py.get(py.get(m, 1), 0)));
}

function _det3(m) {
    return py.add(py.sub(py.mul(py.get(py.get(m, 0), 0), py.sub(py.mul(py.get(py.get(m, 1), 1), py.get(py.get(m, 2), 2)), py.mul(py.get(py.get(m, 1), 2), py.get(py.get(m, 2), 1)))), py.mul(py.get(py.get(m, 0), 1), py.sub(py.mul(py.get(py.get(m, 1), 0), py.get(py.get(m, 2), 2)), py.mul(py.get(py.get(m, 1), 2), py.get(py.get(m, 2), 0))))), py.mul(py.get(py.get(m, 0), 2), py.sub(py.mul(py.get(py.get(m, 1), 0), py.get(py.get(m, 2), 1)), py.mul(py.get(py.get(m, 1), 1), py.get(py.get(m, 2), 0)))));
}

function _mul(a, b) {
    let m, n, p;
    [n, m, p] = [py.len(a), py.len(b), py.len(py.get(b, 0))];
    return py.range(n).map((i) => py.range(p).map((j) => py.sum(py.range(m).map((k) => py.mul(py.get(py.get(a, i), k), py.get(py.get(b, k), j))))));
}

function g_matrix(d) {
    let A, A2, B, C, adj, ask, b, c, hi, k, lo, mode, p, pool, r, x, y;
    if (py.ge(d, 11) && py.random.random() < 0.38) {
        return _matrix_big(d);
    }
    [lo, hi] = py.unpack(py.ge(d, 4) ? [-4, 8] : [1, 7], 2);
    A = _rand_mat(2, 2, lo, hi);
    B = _rand_mat(2, 2, lo, hi);
    pool = ["det", "trace", "add"];
    if (py.ge(d, 3)) {
        pool = py.iadd(pool, ["scal", "mul"]);
    }
    if (py.ge(d, 6)) {
        pool = py.iadd(pool, ["det", "mul", "inv", "adj"]);
    }
    if (py.ge(d, 9)) {
        pool = py.iadd(pool, ["inv", "power", "solve"]);
    }
    mode = py.random.choice(pool);
    if (mode === "det") {
        p = new Problem("det(A) = ?", _det2(A), "matrix", d, ["ad - bc"]);
        p.matrices = [MX("A", A)];
        return p;
    }
    if (mode === "trace") {
        p = new Problem("trace(A) = ?", py.add(py.get(py.get(A, 0), 0), py.get(py.get(A, 1), 1)), "matrix", d);
        p.matrices = [MX("A", A)];
        return p;
    }
    if (mode === "add") {
        k = py.random.choice([1, 1, 2, -1]);
        [r, c] = [py.random.randint(0, 1), py.random.randint(0, 1)];
        if (py.eq(k, 1)) {
            p = new Problem(py.fmt("Entry of  A + B  at row %d, column %d = ?", [py.add(r, 1), py.add(c, 1)], true), py.add(py.get(py.get(A, r), c), py.get(py.get(B, r), c)), "matrix", d);
        } else {
            p = new Problem(py.fmt("Entry of  A %s %dB  at row %d, column %d = ?", [py.gt(k, 0) ? "+" : "-", py.abs(k), py.add(r, 1), py.add(c, 1)], true), py.add(py.get(py.get(A, r), c), py.mul(k, py.get(py.get(B, r), c))), "matrix", d);
        }
        p.matrices = [MX("A", A), MX("B", B)];
        return p;
    }
    if (mode === "scal") {
        k = py.random.randint(2, 5);
        [r, c] = [py.random.randint(0, 1), py.random.randint(0, 1)];
        p = new Problem(py.fmt("Entry of  %dA  at row %d, column %d = ?", [k, py.add(r, 1), py.add(c, 1)], true), py.mul(k, py.get(py.get(A, r), c)), "matrix", d);
        p.matrices = [MX("A", A)];
        return p;
    }
    if (mode === "adj") {
        [r, c] = [py.random.randint(0, 1), py.random.randint(0, 1)];
        adj = [[py.get(py.get(A, 1), 1), py.neg(py.get(py.get(A, 0), 1))], [py.neg(py.get(py.get(A, 1), 0)), py.get(py.get(A, 0), 0)]];
        p = new Problem(py.fmt("The adjugate of A is the matrix of cofactors, transposed.\nEntry of  adj(A)  at row %d, column %d = ?", [py.add(r, 1), py.add(c, 1)], true), py.get(py.get(adj, r), c), "matrix", d, ["swap a and d, negate b and c"]);
        p.matrices = [MX("A", A)];
        return p;
    }
    if (mode === "inv") {
        return _matrix_inverse(d);
    }
    if (mode === "power") {
        A = _rand_mat(2, 2, 1, 5);
        A2 = _mul(A, A);
        [r, c] = [py.random.randint(0, 1), py.random.randint(0, 1)];
        p = new Problem(py.fmt("Entry of  A^2  at row %d, column %d = ?", [py.add(r, 1), py.add(c, 1)], true), py.get(py.get(A2, r), c), "matrix", d, ["A^2 means A times A"]);
        p.matrices = [MX("A", A)];
        return p;
    }
    if (mode === "solve") {
        [x, y] = [py.random.randint(-5, 8), py.random.randint(-5, 8)];
        A = _rand_mat(2, 2, 1, 5);
        while (py.eq(_det2(A), 0)) {
            A = _rand_mat(2, 2, 1, 5);
        }
        b = [py.add(py.mul(py.get(py.get(A, 0), 0), x), py.mul(py.get(py.get(A, 0), 1), y)), py.add(py.mul(py.get(py.get(A, 1), 0), x), py.mul(py.get(py.get(A, 1), 1), y))];
        ask = py.random.choice(["x", "y"]);
        p = new Problem(py.fmt("A times the column vector (x, y) equals (%d, %d).\nFind %s.", [py.get(b, 0), py.get(b, 1), ask], true), ask === "x" ? x : y, "matrix", d, ["this is a 2x2 system in disguise"]);
        p.matrices = [MX("A", A)];
        return p;
    }
    A = _rand_mat(2, 2, 1, 6);
    B = _rand_mat(2, 2, 1, 6);
    C = _mul(A, B);
    [r, c] = [py.random.randint(0, 1), py.random.randint(0, 1)];
    p = new Problem(py.fmt("Entry of  A x B  at row %d, column %d = ?", [py.add(r, 1), py.add(c, 1)], true), py.get(py.get(C, r), c), "matrix", d, ["row of A dotted with column of B"]);
    p.matrices = [MX("A", A), MX("B", B)];
    return p;
}

function _matrix_inverse(d) {
    /*
     * A real inverse question. The determinant is deliberately NOT 1, so
     * the player must divide by it - but the requested entry is chosen to
     * land on a whole number.
     *
     */
    let A, _, adj, c, det, good, p, r;
    for (_ of py.range(300)) {
        A = _rand_mat(2, 2, -6, 8);
        det = _det2(A);
        if (py.contains([0, 1, -1], det) || py.gt(py.abs(det), 12)) {
            continue;
        }
        adj = [[py.get(py.get(A, 1), 1), py.neg(py.get(py.get(A, 0), 1))], [py.neg(py.get(py.get(A, 1), 0)), py.get(py.get(A, 0), 0)]];
        good = (() => { const __r = []; for (const r of py.range(2)) for (const c of py.range(2)) if (py.eq(py.mod(py.get(py.get(adj, r), c), det), 0)) __r.push([r, c]); return __r; })();
        if (!py.bool(good)) {
            continue;
        }
        [r, c] = py.unpack(py.random.choice(good), 2);
        p = new Problem(py.fmt("Find the entry of  A inverse  at row %d, column %d.", [py.add(r, 1), py.add(c, 1)], true), py.floordiv(py.get(py.get(adj, r), c), det), "matrix", d, ["A inverse = (1 / det A) x adj(A)", "other entries may be fractions - this one is not"], undefined, undefined, undefined, undefined, undefined, "divide by the determinant");
        p.matrices = [MX("A", A)];
        return p;
    }
    A = _rand_mat(2, 2, 1, 6);
    p = new Problem("det(A) = ?", _det2(A), "matrix", d);
    p.matrices = [MX("A", A)];
    return p;
}

function _matrix_big(d) {
    // 3x3 and non-square work, for the late-game matrix stages.
    let A, B, C, ans, ask, c, c1, c2, mode, p, r, r1, which, word;
    mode = py.random.choice(["det3", "mul23", "dim", "trace3", "mul33", "rowcol"]);
    if (mode === "det3") {
        A = _rand_mat(3, 3, -3, 6);
        p = new Problem("det(A) = ?", _det3(A), "matrix", d, ["expand along the first row"], undefined, undefined, undefined, undefined, undefined, undefined, py.mul(time_for("matrix", d), 1.4));
        p.matrices = [MX("A", A)];
        return p;
    }
    if (mode === "trace3") {
        A = _rand_mat(3, 3, -4, 9);
        p = new Problem("trace(A) = ?", py.add(py.add(py.get(py.get(A, 0), 0), py.get(py.get(A, 1), 1)), py.get(py.get(A, 2), 2)), "matrix", d, ["sum of the leading diagonal"]);
        p.matrices = [MX("A", A)];
        return p;
    }
    if (mode === "mul23") {
        A = _rand_mat(2, 3, -3, 6);
        B = _rand_mat(3, 2, -3, 6);
        C = _mul(A, B);
        [r, c] = [py.random.randint(0, 1), py.random.randint(0, 1)];
        p = new Problem(py.fmt("A is 2x3 and B is 3x2, so A x B is 2x2.\nEntry of  A x B  at row %d, column %d = ?", [py.add(r, 1), py.add(c, 1)], true), py.get(py.get(C, r), c), "matrix", d, ["three products per entry"], undefined, undefined, undefined, undefined, undefined, undefined, py.mul(time_for("matrix", d), 1.3));
        p.matrices = [MX("A", A), MX("B", B)];
        return p;
    }
    if (mode === "mul33") {
        A = _rand_mat(3, 3, 1, 5);
        B = _rand_mat(3, 3, 1, 5);
        C = _mul(A, B);
        [r, c] = [py.random.randint(0, 2), py.random.randint(0, 2)];
        p = new Problem(py.fmt("Entry of  A x B  at row %d, column %d = ?", [py.add(r, 1), py.add(c, 1)], true), py.get(py.get(C, r), c), "matrix", d, undefined, undefined, undefined, undefined, undefined, undefined, undefined, py.mul(time_for("matrix", d), 1.3));
        p.matrices = [MX("A", A), MX("B", B)];
        return p;
    }
    if (mode === "rowcol") {
        A = _rand_mat(3, 4, -3, 7);
        which = py.random.choice(["row", "col"]);
        if (which === "row") {
            r = py.random.randint(0, 2);
            p = new Problem(py.fmt("Sum of row %d of A = ?", py.add(r, 1)), py.sum(py.get(A, r)), "matrix", d);
        } else {
            c = py.random.randint(0, 3);
            p = new Problem(py.fmt("Sum of column %d of A = ?", py.add(c, 1)), py.sum(py.range(3).map((r) => py.get(py.get(A, r), c))), "matrix", d);
        }
        p.matrices = [MX("A", A)];
        return p;
    }
    [r1, c1] = py.unpack(py.random.choice([[2, 3], [3, 2], [3, 4], [4, 3], [2, 4]]), 2);
    c2 = py.random.choice([2, 3, 4]);
    A = _rand_mat(r1, c1, 1, 5);
    B = _rand_mat(c1, c2, 1, 5);
    ask = py.random.choice(["rows", "cols", "entries"]);
    ans = py.get(py.dict({rows: r1, cols: c2, entries: py.mul(r1, c2)}), ask);
    word = py.get(py.dict({rows: "How many ROWS does A x B have?", cols: "How many COLUMNS does A x B have?", entries: "How many entries does A x B have in total?"}), ask);
    p = new Problem(py.fmt("A is %dx%d and B is %dx%d.\n%s", [r1, c1, c1, c2, word], true), ans, "matrix", d, ["(m x n) times (n x p) gives (m x p)"]);
    p.matrices = [MX("A", A), MX("B", B)];
    return p;
}

function g_absval(d) {
    let a, ans, b, c, hi, k, lo, mode, modes, n, want, word;
    modes = ["eval"];
    if (py.ge(d, 3)) {
        modes = py.iadd(modes, ["solve", "count"]);
    }
    if (py.ge(d, 8)) {
        modes = py.iadd(modes, ["nested", "ineq"]);
    }
    mode = py.random.choice(modes);
    if (mode === "eval") {
        [a, b] = [py.random.randint(py.sub(-15, d), py.add(20, d)), py.random.randint(py.sub(-15, d), py.add(20, d))];
        c = py.random.randint(-12, 12);
        if (py.ge(d, 5)) {
            k = py.random.randint(2, 4);
            return new Problem(py.fmt("|%d - %d|  -  %d|%d|  = ?", [a, b, k, c], true), py.sub(py.abs(py.sub(a, b)), py.mul(k, py.abs(c))), "absval", d);
        }
        return new Problem(py.fmt("|%d - %d|  +  |%d|  = ?", [a, b, c], true), py.add(py.abs(py.sub(a, b)), py.abs(c)), "absval", d);
    }
    if (mode === "nested") {
        [a, b, c] = py.unpack(py.range(3).map((_) => py.random.randint(-12, 15)), 3);
        return new Problem(py.fmt("| |%d - %d| - %d |  = ?", [a, b, c], true), py.abs(py.sub(py.abs(py.sub(a, b)), c)), "absval", d, ["innermost absolute value first"]);
    }
    if (mode === "ineq") {
        a = py.random.randint(-6, 9);
        b = py.random.randint(2, py.add(9, d));
        [lo, hi] = [py.sub(a, b), py.add(a, b)];
        return new Problem(py.fmt("How many INTEGERS x satisfy  |x %s %d| < %d ?", [_sgn(py.neg(a)), py.abs(a), b], true), py.sub(py.mul(2, b), 1), "absval", d, ["the solution is an open interval"]);
    }
    if (mode === "solve") {
        [a, b] = [py.random.randint(-9, 12), py.random.randint(1, py.add(9, d))];
        want = py.random.choice(["larger", "smaller", "sum", "product"]);
        ans = py.get(py.dict({larger: py.add(a, b), smaller: py.sub(a, b), sum: py.mul(2, a), product: py.mul(py.add(a, b), py.sub(a, b))}), want);
        word = py.get(py.dict({larger: "the LARGER solution", smaller: "the SMALLER solution", sum: "the SUM of the two solutions", product: "the PRODUCT of the two solutions"}), want);
        return new Problem(py.fmt("|x %s %d| = %d\nGive %s.", [_sgn(py.neg(a)), py.abs(a), b, word], true), ans, "absval", d);
    }
    n = py.random.randint(3, py.add(9, d));
    return new Problem(py.fmt("How many integers x satisfy  |x| <= %d ?", n), py.mul(2, n) + 1, "absval", d);
}

function g_logic(d) {
    let a, b, cnt, e, k, m, m1, m2, n, pool, r1, r2, t;
    pool = ["mod", "count", "gcd", "lcm", "digits"];
    if (py.ge(d, 7)) {
        pool = py.iadd(pool, ["divisors", "modpow", "lastdigit"]);
    }
    if (py.ge(d, 10)) {
        pool = py.iadd(pool, ["crt", "totient"]);
    }
    t = py.random.choice(pool);
    if (t === "mod") {
        [a, b] = [py.random.randint(40, py.add(60, py.mul(90, d))), py.random.randint(3, py.add(9, d))];
        return new Problem(py.fmt("Remainder of %d / %d = ?", [a, b], true), py.mod(a, b), "logic", d);
    }
    if (t === "count") {
        k = py.random.choice([3, 4, 6, 7, 8, 9, 11]);
        n = py.random.choice([50, 100, 150, 200, 300, 500]);
        return new Problem(py.fmt("Multiples of %d from 1 to %d ?", [k, n], true), py.floordiv(n, k), "logic", d);
    }
    if (t === "gcd") {
        [a, b] = py.unpack(py.range(2).map((_) => py.random.randint(12, py.add(40, py.mul(20, d)))), 2);
        return new Problem(py.fmt("GCD(%d, %d) = ?", [a, b], true), py.math.gcd(a, b), "logic", d);
    }
    if (t === "lcm") {
        [a, b] = py.unpack(py.range(2).map((_) => py.random.randint(4, py.add(12, d))), 2);
        return new Problem(py.fmt("LCM(%d, %d) = ?", [a, b], true), py.floordiv(py.mul(a, b), py.math.gcd(a, b)), "logic", d);
    }
    if (t === "divisors") {
        n = 1;
        while (py.lt(n, 24)) {
            n = py.mul(py.mul(py.mul(py.pow(2, py.random.randint(0, 4)), py.pow(3, py.random.randint(0, 2))), py.pow(5, py.random.randint(0, 1))), py.pow(7, py.random.randint(0, 1)));
        }
        cnt = py.sum((() => { const __r = []; for (const k of py.range(1, py.add(n, 1))) if (py.eq(py.mod(n, k), 0)) __r.push(1); return __r; })());
        return new Problem(py.fmt("How many positive divisors does %d have ?", n), cnt, "logic", d, ["use the prime factorisation"]);
    }
    if (t === "modpow") {
        a = py.random.randint(2, 9);
        e = py.random.randint(5, 30);
        m = py.random.choice([5, 7, 9, 10, 11, 13]);
        return new Problem(py.fmt("Find the remainder when %d^%d is divided by %d.", [a, e, m], true), py.pow(a, e, m), "logic", d, ["look for a repeating cycle"]);
    }
    if (t === "lastdigit") {
        a = py.random.randint(2, 19);
        e = py.random.randint(8, 60);
        return new Problem(py.fmt("What is the LAST DIGIT of %d^%d ?", [a, e], true), py.pow(a, e, 10), "logic", d, ["last digits repeat in a short cycle"]);
    }
    if (t === "crt") {
        [m1, m2] = [2, 2];
        while (py.ne(py.math.gcd(m1, m2), 1)) {
            [m1, m2] = [py.random.randint(3, 9), py.random.randint(4, 11)];
        }
        [r1, r2] = [py.random.randint(0, py.sub(m1, 1)), py.random.randint(0, py.sub(m2, 1))];
        n = 0;
        for (k of py.range(py.mul(m1, m2))) {
            if (py.eq(py.mod(k, m1), r1) && py.eq(py.mod(k, m2), r2)) {
                n = k;
                break;
            }
        }
        return new Problem(py.fmt("Find the SMALLEST non-negative integer n with\nn mod %d = %d   and   n mod %d = %d.", [m1, r1, m2, r2], true), n, "logic", d);
    }
    if (t === "totient") {
        n = py.random.randint(9, py.add(30, py.mul(3, d)));
        cnt = py.sum((() => { const __r = []; for (const k of py.range(1, n)) if (py.eq(py.math.gcd(k, n), 1)) __r.push(1); return __r; })());
        return new Problem(py.fmt("How many integers from 1 to %d are coprime with %d ?", [py.sub(n, 1), n], true), cnt, "logic", d, ["coprime means gcd equals 1"]);
    }
    n = py.random.randint(100, py.pow(10, py.add(2, py.min(py.floordiv(d, 2), 4))));
    return new Problem(py.fmt("Sum the digits of %d", n), py.sum(Array.from(py.iter(py.str(n)), (c) => py.int(c))), "logic", d);
}

// ==================================================================
//  LOGIC FAMILY  —  rebuilt from scratch
// ==================================================================
// ------------------------------------------------------------------
//  claims: random statements whose truth is computed, never stored
// ------------------------------------------------------------------
function _isprime(n) {
    return py.gt(n, 1) && py.all(py.range(2, py.int(py.pow(n, 0.5)) + 1).map((k) => py.mod(n, k)));
}

function _not_div(lo, hi, b) {
    // A number in [lo, hi] that b does NOT divide.
    let _, a;
    for (_ of py.range(100)) {
        a = py.random.randint(lo, hi);
        if (py.bool(py.mod(a, b))) {
            return a;
        }
    }
    return py.add(py.mul(b, py.random.randint(2, 6)), 1);
}

function _cl_divides(want) {
    let a, b, form;
    b = py.random.randint(2, 12);
    a = py.bool(want) ? py.mul(b, py.random.randint(2, 6)) : _not_div(b + 1, 72, b);
    form = py.random.choice(["If n is divisible by %d, then n is divisible by %d.", "Every multiple of %d is also a multiple of %d."]);
    return [py.mod(form, [a, b]), py.eq(py.mod(a, b), 0)];
}

function _cl_both(want) {
    let a, b, c, divs, lcm;
    [a, b] = py.unpack(py.random.sample(py.range(2, 13), 2), 2);
    lcm = py.floordiv(py.mul(a, b), py.math.gcd(a, b));
    divs = (() => { const __r = []; for (const k of py.range(2, py.add(lcm, 1))) if (py.eq(py.mod(lcm, k), 0) && !py.contains([a, b], k)) __r.push(k); return __r; })();
    if (py.bool(want) && py.bool(divs)) {
        c = py.random.choice(divs);
    } else {
        c = py.next((() => { const __r = []; for (const k of py.iter(py.random.sample(py.range(4, 61), 57))) if (py.bool(py.mod(lcm, k))) __r.push(k); return __r; })(), 7);
    }
    return [py.fmt("If n is a multiple of both %d and %d,\nthen n is a multiple of %d.", [a, b, c], true), py.eq(py.mod(lcm, c), 0)];
}

function _cl_consec_sum(want) {
    let k;
    k = py.random.choice(py.bool(want) ? [3, 5, 7, 9] : [2, 4, 6, 8]);
    return [py.fmt("The sum of any %d consecutive integers is divisible by %d.", [k, k], true), py.eq(py.mod(k, 2), 1)];
}

function _cl_consec_prod(want) {
    let divs, f, k, m;
    k = py.random.randint(2, 5);
    f = py.math.factorial(k);
    divs = (() => { const __r = []; for (const m of py.range(2, py.add(f, 1))) if (py.eq(py.mod(f, m), 0)) __r.push(m); return __r; })();
    m = py.bool(want) ? py.random.choice(divs) : py.next((() => { const __r = []; for (const m of py.iter(py.random.sample(py.range(5, 61), 56))) if (py.bool(py.mod(f, m))) __r.push(m); return __r; })(), 7);
    return [py.fmt("The product of any %d consecutive integers is divisible by %d.", [k, m], true), py.eq(py.mod(f, m), 0)];
}

function _cl_poly_div(want) {
    let _, e, f, form, k, m, ok, txt;
    for (_ of py.range(80)) {
        e = py.random.randint(2, 5);
        k = py.random.randint(1, 4);
        form = py.random.choice(["pow", "lin", "triple"]);
        if (form === "pow") {
            [txt, f] = [py.fmt("n^%d - n", e), ((__d_e) => (n, e = __d_e) => py.sub(py.pow(n, e), n))(e)];
        } else if (form === "lin") {
            [txt, f] = [k > 1 ? py.fmt("n^2 + %dn", k) : "n^2 + n", ((__d_k) => (n, k = __d_k) => py.add(py.mul(n, n), py.mul(k, n)))(k)];
        } else {
            [txt, f] = [py.fmt("n(n + 1)(n + %d)", k + 1), ((__d_k) => (n, k = __d_k) => py.mul(py.mul(n, py.add(n, 1)), py.add(py.add(n, k), 1)))(k)];
        }
        m = py.random.randint(2, 12);
        ok = py.all(py.range(m).map((n) => py.eq(py.mod(f(n), m), 0)));
        if (py.eq(ok, want)) {
            return [py.fmt("For every integer n,  %s  is divisible by %d.", [txt, m], true), ok];
        }
    }
    return ["For every integer n,  n^2 - n  is divisible by 2.", true];
}

function _cl_square(want) {
    let a, b;
    a = py.bool(want) || py.random.random() < 0.6 ? py.random.randint(0, 9) : py.random.randint(-5, -1);
    b = py.bool(want) && a >= 0 ? py.random.randint(0, py.mul(a, a)) : py.random.randint(py.max(0, py.mul(a, a) + 1), py.mul(a, a) + 30);
    return [py.fmt("For real x:  if x > %d, then x^2 > %d.", [a, b], true), a >= 0 && py.mul(a, a) >= b];
}

function _cl_prime(want) {
    let p;
    if (py.bool(want)) {
        p = py.random.choice((() => { const __r = []; for (const n of py.range(11, 400)) if (py.bool(_isprime(n))) __r.push(n); return __r; })());
    } else {
        // composites with no small factor are the convincing ones
        p = py.random.choice((() => { const __r = []; for (const n of py.range(49, 400, 2)) if (!py.bool(_isprime(n)) && py.bool(py.mod(n, 3)) && py.bool(py.mod(n, 5))) __r.push(n); return __r; })());
    }
    return [py.fmt("%d is a prime number.", p), _isprime(p)];
}

function _cl_series(want) {
    let n, s, shown, txt;
    n = py.random.randint(3, 20);
    if (py.random.random() < 0.5) {
        s = py.mul(n, n);
        txt = "The sum of the first %d odd numbers is %d.";
    } else {
        s = py.floordiv(py.mul(n, n + 1), 2);
        txt = "1 + 2 + 3 + ... + %d  =  %d.";
    }
    shown = py.bool(want) ? s : py.add(s, py.random.choice([-2, -1, 1, 2, n]));
    return [py.mod(txt, [n, shown]), py.eq(shown, s)];
}

function _cl_roots(want) {
    let r;
    r = py.random.randint(2, 12);
    if (py.bool(want)) {
        return [py.fmt("For real a:  if a^3 = %d, then a = %d.", [py.pow(r, 3), r], true), true];
    }
    if (py.random.random() < 0.5) {
        return [py.fmt("For real a:  if a^2 = %d, then a = %d.", [py.mul(r, r), r], true), false];
    }
    return [py.fmt("For real a:  if a^3 = %d, then a = %d.", [py.pow(r, 3), r + 1], true), false];
}

function _cl_parity(want) {
    let claim, k, kind, op, real, words;
    k = py.random.randint(2, 5);
    kind = py.random.choice(["odd", "even"]);
    op = py.random.choice(["sum", "product"]);
    if (op === "sum") {
        real = kind === "odd" && py.bool(py.mod(k, 2)) ? "odd" : "even";
    } else {
        real = kind;
    }
    claim = py.bool(want) ? real : real === "even" ? "odd" : "even";
    words = py.dict([[2, "two"], [3, "three"], [4, "four"], [5, "five"]]);
    return [py.fmt("The %s of any %s %s numbers is %s.", [op, py.get(words, k), kind, claim], true), py.eq(claim, real)];
}

function _cl_abs(want) {
    let a, b, hi, lo;
    [a, b] = [py.random.randint(-6, 9), py.random.randint(1, 8)];
    [lo, hi] = [py.sub(a, b), py.add(a, b)];
    if (!py.bool(want)) {
        if (py.random.random() < 0.5) {
            lo = py.iadd(lo, py.random.randint(1, 2));
        } else {
            hi = py.sub(hi, py.random.randint(1, 2));
        }
    } else if (py.random.random() < 0.3) {
        lo = py.sub(lo, 1);
    }
    return [py.fmt("If |x %s %d| < %d, then %d < x < %d.", [_sgn(py.neg(a)), py.abs(a), b, lo, hi], true), py.le(lo, py.sub(a, b)) && py.ge(hi, py.add(a, b))];
}

function _cl_remainder(want) {
    let m, ok, par, r;
    m = py.bool(want) || py.random.random() < 0.5 ? py.random.choice([2, 4, 6, 8, 10, 12]) : py.random.choice([3, 5, 7, 9, 11]);
    r = py.random.randint(0, py.sub(m, 1));
    par = py.mod(r, 2) === 0 ? "even" : "odd";
    if (!py.bool(want) && py.eq(py.mod(m, 2), 0)) {
        par = par === "even" ? "odd" : "even";
    }
    ok = py.eq(py.mod(m, 2), 0) && py.eq((py.mod(r, 2) === 0), (par === "even"));
    return [py.fmt("Every integer that leaves remainder %d when divided by %d\nis %s.", [r, m, par], true), ok];
}

function _cl_gcd(want) {
    let a, b, g, lcm, real, shown;
    g = py.random.randint(2, 12);
    [a, b] = py.unpack(Array.from(py.iter(py.random.sample(py.range(2, 13), 2)), (k) => py.mul(g, k)), 2);
    real = py.math.gcd(a, b);
    if (py.random.random() < 0.5) {
        shown = py.bool(want) ? real : py.random.choice([py.mul(real, 2), py.max(2, py.floordiv(real, 2)), py.add(real, 1)]);
        return [py.fmt("gcd(%d, %d) = %d.", [a, b, shown], true), py.eq(shown, real)];
    }
    lcm = py.floordiv(py.mul(a, b), real);
    shown = py.bool(want) ? lcm : py.random.choice([py.mul(a, b), py.mul(lcm, 2), py.add(lcm, real)]);
    return [py.fmt("lcm(%d, %d) = %d.", [a, b, shown], true), py.eq(shown, lcm)];
}

function _cl_lowest(want) {
    let _, a, b;
    for (_ of py.range(100)) {
        [a, b] = [py.random.randint(2, 60), py.random.randint(61, 150)];
        if (py.eq(py.eq(py.math.gcd(a, b), 1), want)) {
            break;
        }
    }
    return [py.fmt("%d/%d is already in lowest terms.", [a, b], true), py.eq(py.math.gcd(a, b), 1)];
}

function _cl_polygon(want) {
    let n, s, shown;
    n = py.random.randint(3, 20);
    s = py.mul(n - 2, 180);
    shown = py.bool(want) ? s : py.add(s, py.random.choice([-180, 180, 360]));
    return [py.fmt("The interior angles of a polygon with %d sides\nadd up to %d degrees.", [n, shown], true), py.eq(shown, s)];
}

function _cl_subsets(want) {
    let n, real, shown;
    n = py.random.randint(2, 9);
    real = py.pow(2, n);
    shown = py.bool(want) ? real : py.random.choice([py.mul(2, n), py.mul(n, n), real - 1, py.mul(real, 2)]);
    if (py.eq(shown, real)) {
        shown = py.iadd(shown, !py.bool(want) ? 1 : 0);
    }
    return [py.fmt("A set with %d elements has exactly %d subsets.", [n, shown], true), py.eq(shown, real)];
}

function _cl_powers(want) {
    let b, m, n, shown;
    [b, m, n] = [py.random.randint(2, 9), py.random.randint(2, 6), py.random.randint(3, 7)];
    if (py.random.random() < 0.5) {
        shown = py.bool(want) ? py.mul(m, n) : py.add(m, n);
        return [py.fmt("(%d^%d)^%d  =  %d^%d", [b, m, n, b, shown], true), py.eq(shown, py.mul(m, n))];
    }
    shown = py.bool(want) ? py.add(m, n) : py.mul(m, n);
    return [py.fmt("%d^%d  x  %d^%d  =  %d^%d", [b, m, b, n, b, shown], true), py.eq(shown, py.add(m, n))];
}

function _cl_roots_mul(want) {
    let a, b;
    [a, b] = [py.random.randint(2, 30), py.random.randint(2, 30)];
    if (py.bool(want)) {
        return [py.fmt("sqrt(%d) x sqrt(%d)  =  sqrt(%d)", [a, b, py.mul(a, b)], true), true];
    }
    return [py.fmt("sqrt(%d) + sqrt(%d)  =  sqrt(%d)", [a, b, py.add(a, b)], true), false];
}

function _cl_scale(want) {
    let k;
    k = py.mul(py.random.randint(2, 9), py.bool(want) ? 1 : -1);
    return [py.fmt("For real a and b:  if a > b, then %da > %db.", [k, k], true), k > 0];
}

_CLAIMS_EASY = [_cl_divides, _cl_series, _cl_parity, _cl_polygon, _cl_prime, _cl_gcd, _cl_powers, _cl_scale];
_CLAIMS_HARD = py.add(_CLAIMS_EASY, [_cl_both, _cl_consec_sum, _cl_consec_prod, _cl_poly_div, _cl_square, _cl_roots, _cl_abs, _cl_remainder, _cl_lowest, _cl_subsets, _cl_roots_mul]);

function _claim(d, want, avoid = []) {
    let _, maker, ok, pool, text;
    pool = py.lt(d, 6) ? _CLAIMS_EASY : _CLAIMS_HARD;
    for (_ of py.range(60)) {
        maker = py.random.choice(pool);
        if (py.contains(avoid, maker)) {
            continue;
        }
        [text, ok] = py.unpack(maker(want), 2);
        if (py.eq(ok, want)) {
            return [text, ok, maker];
        }
    }
    return [text, ok, maker];
}

function g_truth(d) {
    let _, find_true, group, m2, mk, ok, q, right, t, text, used, wrongs;
    if (py.lt(d, 4) || py.random.random() < 0.45) {
        [text, ok, _] = py.unpack(_claim(d, py.random.random() < 0.5), 3);
        return TFP("Is this statement ALWAYS true?", ok, "truth", d, py.split(text, "\n"));
    }
    find_true = py.random.random() < 0.5;
    [right, _, mk] = py.unpack(_claim(d, find_true), 3);
    [wrongs, used] = [[], [mk]];
    while (py.len(wrongs) < 3) {
        [t, _, m2] = py.unpack(_claim(d, !py.bool(find_true), used), 3);
        used.append(m2);
        if (!py.contains(wrongs, t)) {
            wrongs.append(t);
        }
    }
    group = py.add(wrongs, [right]);
    py.random.shuffle(group);
    q = py.bool(find_true) ? "Which one is ALWAYS true?" : "Which one is NOT always true?";
    return PICK(q, ["1", "2", "3", "4"], group.index(right), "truth", d, Array.from(py.enumerate(group), ([i, s]) => py.fmt("%d)  %s", [i + 1, s.replaceAll("\n", " ")], true)));
}

function _prop_leaf(names) {
    let n;
    n = py.random.choice(names);
    if (py.random.random() < 0.28) {
        return [py.add("NOT ", n), ((__d_n) => (v, n = __d_n) => !py.bool(py.get(v, n)))(n)];
    }
    return [n, ((__d_n) => (v, n = __d_n) => py.get(v, n))(n)];
}

function _prop_tree(depth, names) {
    let af, at, bf, bt, op;
    if (py.le(depth, 0) || py.random.random() < 0.22) {
        return _prop_leaf(names);
    }
    [at, af] = py.unpack(_prop_tree(py.sub(depth, 1), names), 2);
    [bt, bf] = py.unpack(_prop_tree(py.sub(depth, 1), names), 2);
    op = py.random.choice(["AND", "OR", "->", "->", "<->"]);
    if (op === "AND") {
        return [py.fmt("(%s AND %s)", [at, bt], true), (v) => py.and(af(v), () => bf(v))];
    }
    if (op === "OR") {
        return [py.fmt("(%s OR %s)", [at, bt], true), (v) => py.or(af(v), () => bf(v))];
    }
    if (op === "->") {
        return [py.fmt("(%s -> %s)", [at, bt], true), (v) => py.or(!py.bool(af(v)), () => bf(v))];
    }
    return [py.fmt("(%s <-> %s)", [at, bt], true), (v) => py.eq(af(v), bf(v))];
}

function _assignments(names) {
    let mask, out;
    out = [];
    for (mask of py.range(py.lshift(1, py.len(names)))) {
        out.append((() => { const __r = new PyDict(); for (const [i, n] of py.enumerate(names)) __r.__setitem__(n, py.bool(py.bitand(py.rshift(mask, i), 1))); return __r; })());
    }
    return out;
}

function _build_expr(names, depth) {
    // Return a NON-CONSTANT expression - never a tautology or a contradiction.
    let _, ch, depth_c, fn, i, outer, txt, vals;
    for (_ of py.range(60)) {
        [txt, fn] = py.unpack(_prop_tree(depth, names), 2);
        vals = Array.from(py.iter(_assignments(names)), (a) => fn(a));
        if (py.any(vals) && !py.all(vals)) {
            if (txt.startswith("(") && txt.endswith(")")) {
                [depth_c, outer] = [0, true];
                for ([i, ch] of py.enumerate(txt)) {
                    if (ch === "(") {
                        depth_c = py.iadd(depth_c, 1);
                    } else if (ch === ")") {
                        depth_c = py.sub(depth_c, 1);
                        if (py.eq(depth_c, 0) && i < py.len(txt) - 1) {
                            outer = false;
                            break;
                        }
                    }
                }
                if (py.bool(outer)) {
                    txt = py.slice(txt, 1, -1);
                }
            }
            return [txt, fn];
        }
    }
    return ["P -> Q", (v) => py.or(!py.bool(py.get(v, "P")), () => py.get(v, "Q"))];
}

function g_logicprop(d) {
    let a, assign, depth, f2, fn, given, known, lines, mode, n, names, outs, rest, same, t2, txt, val;
    names = py.lt(d, 6) ? ["P", "Q"] : py.random.random() < 0.75 ? ["P", "Q", "R"] : ["P", "Q"];
    depth = py.lt(d, 5) ? 1 : py.lt(d, 10) ? 2 : py.random.choice([2, 2, 3]);
    [txt, fn] = py.unpack(_build_expr(names, depth), 2);
    mode = py.random.random();
    if (py.ge(d, 7) && mode < 0.22) {
        // how many assignments satisfy it
        n = py.sum((() => { const __r = []; for (const a of py.iter(_assignments(names))) if (py.bool(fn(a))) __r.push(1); return __r; })());
        return new Problem(py.fmt("How many of the %d possible truth assignments make\nthis expression TRUE ?", py.pow(2, py.len(names))), n, "logicprop", d, [txt], undefined, undefined, undefined, undefined, undefined, "build the truth table");
    }
    if (py.ge(d, 9) && mode < 0.36) {
        // equivalence between two expressions
        [t2, f2] = py.unpack(_build_expr(names, depth), 2);
        same = py.all(Array.from(py.iter(_assignments(names)), (a) => py.eq(fn(a), f2(a))));
        return TFP("Are these two expressions LOGICALLY EQUIVALENT ?", same, "logicprop", d, [txt, t2]);
    }
    if (py.ge(d, 6) && mode < 0.5) {
        // partial information
        assign = py.random.choice(_assignments(names));
        known = py.random.sample(names, py.len(names) - 1);
        lines = Array.from(py.iter(known), (n) => py.fmt("%s is %s", [n, py.get(TF, py.bool(py.get(assign, n)) ? 0 : 1)], true));
        rest = py.get((() => { const __r = []; for (const n of py.iter(names)) if (!py.contains(known, n)) __r.push(n); return __r; })(), 0);
        outs = py.set();
        for (a of py.iter(_assignments(names))) {
            if (py.all(Array.from(py.iter(known), (n) => py.eq(py.get(a, n), py.get(assign, n))))) {
                outs.add(fn(a));
            }
        }
        if (py.len(outs) === 1) {
            val = outs.pop();
            lines.append(py.fmt("(%s is unknown)", rest));
            return TFP("Can you still determine the value?  If so, is it TRUE?", val, "logicprop", d, py.add([txt], lines));
        }
    }
    assign = py.random.choice(_assignments(names));
    given = ",   ".join(Array.from(py.iter(names), (n) => py.fmt("%s is %s", [n, py.get(TF, py.bool(py.get(assign, n)) ? 0 : 1)], true)));
    return TFP(py.fmt("What is the truth value of      %s", txt), fn(assign), "logicprop", d, [given]);
}

function _rand_pred(dom) {
    // A random predicate on whole numbers, with its numbers drawn fresh.
    let a, b, hi, k, kind, lo, m, n, odd, r, t;
    [lo, hi] = [py.min(dom), py.max(dom)];
    kind = py.random.choice(["parity", "gt", "lt", "mult", "prime", "sq_gt", "shift", "divides", "square", "rem", "linear"]);
    if (kind === "parity") {
        odd = py.random.random() < 0.5;
        return [py.fmt("x is %s", py.bool(odd) ? "odd" : "even"), ((__d_o) => (x, o = __d_o) => py.eq(py.mod(x, 2), (py.bool(o) ? 1 : 0)))(odd)];
    }
    if (kind === "gt") {
        k = py.random.randint(lo, hi);
        return [py.fmt("x > %d", k), ((__d_k) => (x, k = __d_k) => py.gt(x, k))(k)];
    }
    if (kind === "lt") {
        k = py.random.randint(lo, hi);
        return [py.fmt("x < %d", k), ((__d_k) => (x, k = __d_k) => py.lt(x, k))(k)];
    }
    if (kind === "mult") {
        m = py.random.randint(2, 5);
        return [py.fmt("x is a multiple of %d", m), ((__d_m) => (x, m = __d_m) => py.eq(py.mod(x, m), 0))(m)];
    }
    if (kind === "prime") {
        return ["x is prime", (x) => py.gt(x, 1) && py.all(py.range(2, py.int(py.pow(x, 0.5)) + 1).map((k) => py.mod(x, k)))];
    }
    if (kind === "sq_gt") {
        k = py.random.randint(py.mul(lo, lo), py.mul(hi, hi));
        return [py.fmt("x squared > %d", k), ((__d_k) => (x, k = __d_k) => py.gt(py.mul(x, x), k))(k)];
    }
    if (kind === "shift") {
        [a, m] = [py.random.randint(1, 5), py.random.randint(2, 5)];
        return [py.fmt("x + %d is a multiple of %d", [a, m], true), ((__d_a, __d_m) => (x, a = __d_a, m = __d_m) => py.eq(py.mod(py.add(x, a), m), 0))(a, m)];
    }
    if (kind === "divides") {
        n = py.random.choice([12, 18, 20, 24, 30, 36, 40, 42, 48, 60]);
        return [py.fmt("x divides %d", n), ((__d_n) => (x, n = __d_n) => py.ne(x, 0) && py.eq(py.mod(n, x), 0))(n)];
    }
    if (kind === "square") {
        return ["x is a perfect square", (x) => py.ge(x, 0) && py.eq(py.pow(py.int(py.pow(x, 0.5)), 2), x)];
    }
    if (kind === "rem") {
        m = py.random.randint(3, 6);
        r = py.random.randint(0, py.sub(m, 1));
        return [py.fmt("x leaves remainder %d when divided by %d", [r, m], true), ((__d_r, __d_m) => (x, r = __d_r, m = __d_m) => py.eq(py.mod(x, m), r))(r, m)];
    }
    [a, b] = [py.random.randint(2, 5), py.random.randint(-5, 5)];
    t = py.random.randint(py.add(py.mul(a, lo), b), py.add(py.mul(a, hi), b));
    return [py.fmt("%s > %d", [P_str([b, a]), t], true), ((__d_a, __d_b, __d_t) => (x, a = __d_a, b = __d_b, t = __d_t) => py.gt(py.add(py.mul(a, x), b), t))(a, b, t)];
}

function g_statement(d) {
    let body, cnt, conn, dom, f, group, mode, n, neg_b, neg_q, pf, pt, qf, qt, quant, right, start, val, wrong;
    n = py.random.choice([4, 5, 5, 6, 7, 8]);
    start = py.ge(d, 5) ? py.random.randint(1, 6) : 1;
    dom = py.list(py.range(start, py.add(start, n)));
    [pt, pf] = py.unpack(_rand_pred(dom), 2);
    [qt, qf] = py.unpack(_rand_pred(dom), 2);
    while (py.eq(qt, pt)) {
        [qt, qf] = py.unpack(_rand_pred(dom), 2);
    }
    mode = py.random.random();
    if (py.ge(d, 9) && mode < 0.25) {
        // count the counterexamples
        conn = py.random.choice(["or", "and", "implies"]);
        if (conn === "or") {
            [body, f] = ["P(x) or Q(x)", (x) => py.or(pf(x), () => qf(x))];
        } else if (conn === "and") {
            [body, f] = ["P(x) and Q(x)", (x) => py.and(pf(x), () => qf(x))];
        } else {
            [body, f] = ["P(x) implies Q(x)", (x) => py.or(!py.bool(pf(x)), () => qf(x))];
        }
        cnt = py.sum((() => { const __r = []; for (const x of py.iter(dom)) if (!py.bool(f(x))) __r.push(1); return __r; })());
        return new Problem(py.fmt("How many COUNTEREXAMPLES are there to the claim\nfor all x,  %s ?", body), cnt, "statement", d, [py.fmt("Domain:  {%s}", ", ".join(py.map(py.str, dom))), py.fmt("P(x):  %s", pt), py.fmt("Q(x):  %s", qt)]);
    }
    if (py.ge(d, 8) && mode < 0.45) {
        // negation of a quantified statement
        quant = py.random.choice(["for all", "there exists"]);
        body = py.random.choice(["P(x)", "not P(x)"]);
        neg_q = quant === "for all" ? "there exists" : "for all";
        neg_b = body === "P(x)" ? "not P(x)" : "P(x)";
        right = py.fmt("%s x,  %s", [neg_q, neg_b], true);
        wrong = [py.fmt("%s x,  %s", [quant, neg_b], true), py.fmt("%s x,  %s", [neg_q, body], true), py.fmt("%s x,  %s", [quant, body], true)];
        group = py.add(wrong, [right]);
        py.random.shuffle(group);
        return PICK(py.fmt("Which is the correct NEGATION of:   %s x,  %s", [quant, body], true), ["1", "2", "3", "4"], group.index(right), "statement", d, Array.from(py.enumerate(group), ([i, g]) => py.fmt("%d)  %s", [i + 1, g], true)));
    }
    quant = py.random.choice(["for all", "there exists"]);
    conn = py.random.choice(["or", "and", "implies"]);
    if (conn === "or") {
        [body, f] = ["P(x) or Q(x)", (x) => py.or(pf(x), () => qf(x))];
    } else if (conn === "and") {
        [body, f] = ["P(x) and Q(x)", (x) => py.and(pf(x), () => qf(x))];
    } else {
        [body, f] = ["P(x) implies Q(x)", (x) => py.or(!py.bool(pf(x)), () => qf(x))];
    }
    val = quant === "for all" ? py.all(Array.from(py.iter(dom), (x) => f(x))) : py.any(Array.from(py.iter(dom), (x) => f(x)));
    return TFP(py.fmt("Is this TRUE?      %s x,  %s", [quant, body], true), val, "statement", d, [py.fmt("Domain:  {%s}", ", ".join(py.map(py.str, dom))), py.fmt("P(x):  %s", pt), py.fmt("Q(x):  %s", qt)]);
}

// ------------------------------------------------------------------
//  arguments: rule shapes with random contents, validity by truth table
// ------------------------------------------------------------------
function _fv(n) {
    return ["v", n];
}

function _fnot(e) {
    return ["not", e];
}

function _fand(a, b) {
    return ["and", a, b];
}

function _for(a, b) {
    return ["or", a, b];
}

function _fimp(a, b) {
    return ["imp", a, b];
}

function _fiff(a, b) {
    return ["iff", a, b];
}

[_sp, _sq, _sr, _ss] = [_fv("p"), _fv("q"), _fv("r"), _fv("s")];
// (premises, conclusion, name) - validity is always recomputed
ARG_FORMS = [[[_fimp(_sp, _sq), _sp], _sq, "modus ponens"], [[_fimp(_sp, _sq), _fnot(_sq)], _fnot(_sp), "modus tollens"], [[_fimp(_sp, _sq), _fimp(_sq, _sr)], _fimp(_sp, _sr), "hypothetical syllogism"], [[_for(_sp, _sq), _fnot(_sp)], _sq, "disjunctive syllogism"], [[_fand(_sp, _sq)], _sp, "simplification"], [[_sp, _sq], _fand(_sp, _sq), "conjunction"], [[_sp], _for(_sp, _sq), "addition"], [[_fimp(_sp, _sq), _fimp(_sr, _ss), _for(_sp, _sr)], _for(_sq, _ss), "constructive dilemma"], [[_fiff(_sp, _sq), _sp], _sq, "biconditional elimination"], [[_fimp(_sp, _sq), _sq], _sp, "affirming the consequent"], [[_fimp(_sp, _sq), _fnot(_sp)], _fnot(_sq), "denying the antecedent"], [[_for(_sp, _sq), _sp], _fnot(_sq), "affirming a disjunct"], [[_fimp(_sp, _sq), _fimp(_sq, _sr)], _fimp(_sr, _sp), "reversed chain"], [[_for(_sp, _sq)], _fand(_sp, _sq), "disjunction is not conjunction"], [[_fimp(_sp, _sq)], _fimp(_sq, _sp), "the converse is not implied"], [[_fimp(_sp, _sq)], _fimp(_fnot(_sp), _fnot(_sq)), "the inverse is not implied"]];

function _f_ev(e, v) {
    let a, b, op;
    op = py.get(e, 0);
    if (op === "v") {
        return py.get(v, py.get(e, 1));
    }
    if (op === "not") {
        return !py.bool(_f_ev(py.get(e, 1), v));
    }
    [a, b] = [_f_ev(py.get(e, 1), v), _f_ev(py.get(e, 2), v)];
    return py.get(py.dict({and: py.and(a, () => b), or: py.or(a, () => b), imp: py.or(!py.bool(a), () => b), iff: py.eq(a, b)}), op);
}

function _f_str(e, top = true) {
    let op, s, sym;
    op = py.get(e, 0);
    if (op === "v") {
        return py.get(e, 1);
    }
    if (op === "not") {
        return py.add("not ", _f_str(py.get(e, 1), false));
    }
    sym = py.get(py.dict({and: "and", or: "or", imp: "->", iff: "<->"}), op);
    s = py.fmt("%s %s %s", [_f_str(py.get(e, 1), false), sym, _f_str(py.get(e, 2), false)], true);
    return py.bool(top) ? s : py.fmt("(%s)", s);
}

function _f_sub(e, m) {
    let inner;
    if (py.get(e, 0) === "v") {
        return m.get(py.get(e, 1), e);
    }
    if (py.get(e, 0) === "not") {
        inner = _f_sub(py.get(e, 1), m);
        return py.get(inner, 0) === "not" ? py.get(inner, 1) : ["not", inner];
    }
    return py.add([py.get(e, 0)], py.tuple(Array.from(py.iter(py.slice(e, 1)), (x) => _f_sub(x, m))));
}

function _f_atoms(e, out = null) {
    let x;
    out = out == null ? py.set() : out;
    if (py.get(e, 0) === "v") {
        out.add(py.get(e, 1));
    } else {
        for (x of py.iter(py.slice(e, 1))) {
            _f_atoms(x, out);
        }
    }
    return out;
}

function _valid(prem, conc) {
    let a, names;
    names = py.sorted(py.set().union(...py.iter(Array.from(py.iter(py.add(prem, [conc])), (e) => _f_atoms(e)))));
    for (a of py.iter(_assignments(names))) {
        if (py.all(Array.from(py.iter(prem), (e) => _f_ev(e, a))) && !py.bool(_f_ev(conc, a))) {
            return false;
        }
    }
    return true;
}

function _sat(prem) {
    // Some assignment makes every premise true (not vacuously valid).
    let names;
    names = py.sorted(py.set().union(...py.iter(Array.from(py.iter(prem), (e) => _f_atoms(e)))));
    return py.any(Array.from(py.iter(_assignments(names)), (a) => py.all(Array.from(py.iter(prem), (e) => _f_ev(e, a)))));
}

function _literal_map(d, compound = false) {
    /*
     * Schema letters -> random literals (or small compounds) over fresh
     * atom names, so every argument reads differently.
     */
    let atoms, e, i, k, m, other;
    atoms = py.random.sample(["A", "B", "P", "Q", "R", "S", "T", "U", "W"], 4);
    m = py.dict();
    for ([i, k] of py.enumerate("pqrs")) {
        e = _fv(py.get(atoms, i));
        if (py.random.random() < (py.ge(d, 6) ? 0.3 : 0.0)) {
            e = _fnot(e);
        }
        if (py.bool(compound) && py.random.random() < 0.35) {
            other = _fv(py.random.choice((() => { const __r = []; for (const x of py.iter(atoms)) if (py.ne(x, py.get(atoms, i))) __r.push(x); return __r; })()));
            e = py.random.choice([_fand, _for])(e, other);
        }
        py.setitem(m, k, e);
    }
    return m;
}

_KINDS_OF = ["wizards", "dragons", "robots", "poets", "pirates", "slimes", "knights", "golems", "owls", "sailors", "chemists", "foxes", "musicians", "ghosts", "gardeners", "mathematicians", "cats", "astronauts", "bakers", "giants", "elves", "painters"];
// categorical syllogisms: (premises, conclusion, valid) over S, M, P
_CATEGORICAL = [[["All {M} are {P}", "All {S} are {M}"], "All {S} are {P}", true], [["No {M} are {P}", "All {S} are {M}"], "No {S} are {P}", true], [["All {M} are {P}", "Some {S} are {M}"], "Some {S} are {P}", true], [["No {M} are {P}", "Some {S} are {M}"], "Some {S} are not {P}", true], [["All {P} are {M}", "No {S} are {M}"], "No {S} are {P}", true], [["No {P} are {M}", "All {S} are {M}"], "No {S} are {P}", true], [["All {P} are {M}", "All {S} are {M}"], "All {S} are {P}", false], [["All {M} are {P}", "No {S} are {M}"], "No {S} are {P}", false], [["Some {S} are {M}", "Some {M} are {P}"], "Some {S} are {P}", false], [["All {S} are {P}"], "All {P} are {S}", false], [["No {S} are {M}", "No {M} are {P}"], "No {S} are {P}", false], [["All {M} are {P}", "Some {M} are {S}"], "All {S} are {P}", false]];

function g_syllogism(d) {
    let M, P, S, _, conc, fill, group, m, name, names, ok, prem, roll, want, wrong;
    if (py.ge(d, 10) && py.random.random() < 0.3) {
        // name the rule or fallacy; plain literals keep the label exact
        [prem, conc, name] = py.unpack(py.random.choice(ARG_FORMS), 3);
        m = _literal_map(d);
        wrong = py.random.sample((() => { const __r = []; for (const [, _, n] of py.iter(ARG_FORMS)) if (py.ne(n, name)) __r.push(n); return __r; })(), 3);
        group = py.add(wrong, [name]);
        py.random.shuffle(group);
        return PICK("Which name describes this argument?", ["1", "2", "3", "4"], group.index(name), "syllogism", d, py.add([py.add("Premises:   ", " ;   ".join(Array.from(py.iter(prem), (e) => _f_str(_f_sub(e, m))))), py.add("Conclusion: ", _f_str(_f_sub(conc, m))), ""], Array.from(py.enumerate(group), ([i, g]) => py.fmt("%d)  %s", [i + 1, g], true))));
    }
    roll = py.random.random();
    if (roll < 0.35) {
        // words, not letters
        [prem, conc, ok] = py.unpack(py.random.choice(_CATEGORICAL), 3);
        [S, M, P] = py.unpack(py.random.sample(_KINDS_OF, 3), 3);
        function fill(s) {
            return s.format(new py.KW({S: S, M: M, P: P}));
        }
        return TFP("Is this argument VALID ?", ok, "syllogism", d, py.add(Array.from(py.iter(prem), (x) => py.add(fill(x), ".")), [py.add(py.add("Therefore:  ", fill(conc)), ".")]), "valid means the conclusion MUST follow");
    }
    if (py.ge(d, 12) && roll < 0.55) {
        // a completely random argument, balanced between valid and not
        want = py.random.random() < 0.5;
        names = py.random.sample(["P", "Q", "R", "S"], 3);
        for (_ of py.range(300)) {
            prem = py.range(py.random.randint(2, 3)).map((_) => _build_tree(names, 1));
            conc = _build_tree(names, 1);
            if (py.eq(_valid(prem, conc), want) && py.bool(_sat(prem)) && !py.any(Array.from(py.iter(prem), (e) => _valid([], e)))) {
                break;
            }
        }
    } else {
        [prem, conc, _] = py.unpack(py.random.choice(ARG_FORMS), 3);
        m = _literal_map(d, py.ge(d, 10));
        [prem, conc] = [Array.from(py.iter(prem), (e) => _f_sub(e, m)), _f_sub(conc, m)];
    }
    return TFP("Is this argument VALID ?", _valid(prem, conc), "syllogism", d, [py.add("Premises:   ", " ;   ".join(Array.from(py.iter(prem), (e) => _f_str(e)))), py.add("Conclusion: ", _f_str(conc))], "valid means the conclusion MUST follow");
}

function _build_tree(names, depth) {
    let e, op;
    if (py.le(depth, 0) || py.random.random() < 0.2) {
        e = _fv(py.random.choice(names));
        return py.random.random() < 0.3 ? _fnot(e) : e;
    }
    op = py.random.choice([_fand, _for, _fimp, _fimp, _fiff]);
    return op(_build_tree(names, py.sub(depth, 1)), _build_tree(names, py.sub(depth, 1)));
}

function g_settheory(d) {
    let A, B, C, U, both, el, hi, lines, mode, n, na, nb, pool, q, sa, sb, sc;
    hi = py.add(9, d);
    A = py.sorted(py.random.sample(py.range(1, py.add(hi, 1)), py.random.randint(3, 5)));
    B = py.sorted(py.random.sample(py.range(1, py.add(hi, 1)), py.random.randint(3, 5)));
    [sa, sb] = [py.set(A), py.set(B)];
    lines = [py.fmt("A = {%s}", ", ".join(py.map(py.str, A))), py.fmt("B = {%s}", ", ".join(py.map(py.str, B)))];
    pool = ["inter", "union", "diff", "card", "subsets", "symdiff"];
    if (py.ge(d, 7)) {
        pool = py.iadd(pool, ["three", "proper", "complement", "cartesian"]);
    }
    if (py.ge(d, 10)) {
        pool = py.iadd(pool, ["incexc", "powerpower", "partition"]);
    }
    mode = py.random.choice(pool);
    if (mode === "inter") {
        return new Problem("How many elements are in  A intersect B ?", py.len(py.bitand(sa, sb)), "settheory", d, lines);
    }
    if (mode === "union") {
        return new Problem("How many elements are in  A union B ?", py.len(py.bitor(sa, sb)), "settheory", d, lines);
    }
    if (mode === "diff") {
        return new Problem("How many elements are in  A \\ B  (A minus B) ?", py.len(py.sub(sa, sb)), "settheory", d, lines);
    }
    if (mode === "symdiff") {
        return new Problem("How many elements are in the symmetric difference of A and B ?", py.len(py.bitxor(sa, sb)), "settheory", d, lines);
    }
    if (mode === "card") {
        el = py.random.randint(1, hi);
        return TFP(py.fmt("Is  %d  an element of  A intersect B ?", el), py.contains(py.bitand(sa, sb), el), "settheory", d, lines);
    }
    if (mode === "subsets") {
        return new Problem("How many subsets does A have ?", py.pow(2, py.len(A)), "settheory", d, py.add(lines, ["a set of n elements has 2^n subsets"]));
    }
    if (mode === "proper") {
        return new Problem("How many PROPER subsets does A have ?", py.pow(2, py.len(A)) - 1, "settheory", d, lines);
    }
    if (mode === "complement") {
        U = py.list(py.range(1, py.add(hi, 1)));
        return new Problem(py.fmt("The universal set is  U = {1, 2, ..., %d}.\nHow many elements are in the complement of A ?", hi), py.len(U) - py.len(sa), "settheory", d, lines);
    }
    if (mode === "cartesian") {
        return new Problem("How many ordered pairs are in  A x B ?", py.mul(py.len(sa), py.len(sb)), "settheory", d, lines, undefined, undefined, undefined, undefined, undefined, "Cartesian product");
    }
    if (mode === "three") {
        C = py.sorted(py.random.sample(py.range(1, py.add(hi, 1)), 4));
        sc = py.set(C);
        lines.append(py.fmt("C = {%s}", ", ".join(py.map(py.str, C))));
        q = py.random.choice([["How many elements are in  (A union B) intersect C ?", py.len(py.bitand(py.bitor(sa, sb), sc))], ["How many elements are in  A intersect B intersect C ?", py.len(py.bitand(py.bitand(sa, sb), sc))], ["How many elements are in  (A \\ B) union C ?", py.len(py.bitor(py.sub(sa, sb), sc))]]);
        return new Problem(py.get(q, 0), py.get(q, 1), "settheory", d, lines);
    }
    if (mode === "incexc") {
        [na, nb] = [py.random.randint(12, 40), py.random.randint(12, 40)];
        both = py.random.randint(3, py.sub(py.min(na, nb), 1));
        return new Problem(py.fmt("A club has %d members who play chess and %d who play go.\n%d members play both.\nHow many members play at least one of the two ?", [na, nb, both], true), py.sub(py.add(na, nb), both), "settheory", d, ["|A union B| = |A| + |B| - |A intersect B|"]);
    }
    if (mode === "partition") {
        n = py.random.randint(4, 7);
        return new Problem(py.fmt("A set has %d elements.\nHow many subsets have EXACTLY 2 elements ?", n), py.floordiv(py.mul(n, n - 1), 2), "settheory", d, ["choose 2 from n"]);
    }
    return new Problem("How many subsets does A have ?", py.pow(2, py.len(A)), "settheory", d, lines);
}

// ==================================================================
//  COMPLEX NUMBERS
// ==================================================================
function _triple(maxc = 60) {
    // A random Pythagorean triple (a, b, c), c <= maxc, legs shuffled.
    let a, b, c, k, m, n;
    while (true) {
        m = py.random.randint(2, 7);
        n = py.random.randint(1, m - 1);
        if (py.mod(m - n, 2) === 0 || py.ne(py.math.gcd(m, n), 1)) {
            continue;
        }
        [a, b, c] = [py.mul(m, m) - py.mul(n, n), py.mul(py.mul(2, m), n), py.mul(m, m) + py.mul(n, n)];
        if (py.gt(c, maxc)) {
            continue;
        }
        k = py.random.randint(1, py.max(1, py.floordiv(maxc, c)));
        [a, b] = py.unpack(py.random.random() < 0.5 ? [a, b] : [b, a], 2);
        return [py.mul(a, k), py.mul(b, k), py.mul(c, k)];
    }
}

function g_complex(d) {
    let _, a, b, c, den, e, h, h1, h2, im_num, k, lhs, m, mode, modes, n, r, re_num, rhs, th, val, which, x, x1, x2, y, y1, y2, z;
    modes = ["mul_re", "mul_im", "mod", "euler", "ipow", "conj", "add"];
    if (py.ge(d, 8)) {
        modes = py.iadd(modes, ["div", "modprod", "demoivre"]);
    }
    if (py.ge(d, 11)) {
        modes = py.iadd(modes, ["roots", "argsum", "square"]);
    }
    mode = py.random.choice(modes);
    [a, b] = [_nz(-6, 8), _nz(-6, 8)];
    [c, e] = [_nz(-6, 8), _nz(-6, 8)];
    if (mode === "mul_re") {
        return new Problem(py.fmt("Real part of  (%d %s i)(%d %s i)  = ?", [a, _s(b), c, _s(e)], true), py.sub(py.mul(a, c), py.mul(b, e)), "complex", d, ["(a+bi)(c+di) = (ac - bd) + (ad + bc)i"]);
    }
    if (mode === "mul_im") {
        return new Problem(py.fmt("Imaginary coefficient of  (%d %s i)(%d %s i)  = ?", [a, _s(b), c, _s(e)], true), py.add(py.mul(a, e), py.mul(b, c)), "complex", d, ["(a+bi)(c+di) = (ac - bd) + (ad + bc)i"]);
    }
    if (mode === "square") {
        which = py.random.choice(["Real part", "Imaginary coefficient"]);
        val = which === "Real part" ? py.sub(py.mul(a, a), py.mul(b, b)) : py.mul(py.mul(2, a), b);
        return new Problem(py.fmt("%s of  (%d %s i)^2  = ?", [which, a, _s(b)], true), val, "complex", d, ["(a+bi)^2 = a^2 - b^2 + 2abi"]);
    }
    if (mode === "mod") {
        [x, y, h] = py.unpack(_triple(py.add(30, py.mul(2, d))), 3);
        [x, y] = [py.mul(x, py.random.choice([1, -1])), py.mul(y, py.random.choice([1, -1]))];
        return new Problem(py.fmt("|%d %s %di|  = ?", [x, py.lt(y, 0) ? "-" : "+", py.abs(y)], true), h, "complex", d, ["|a + bi| = sqrt(a^2 + b^2)"]);
    }
    if (mode === "modprod") {
        [x1, y1, h1] = py.unpack(_triple(30), 3);
        [x2, y2, h2] = py.unpack(_triple(30), 3);
        return new Problem(py.fmt("Let z = %d + %di  and  w = %d + %di.\nFind  |z w|.", [x1, y1, x2, y2], true), py.mul(h1, h2), "complex", d, ["|zw| = |z| |w|"]);
    }
    if (mode === "div") {
        // (a+bi)/(c+di) - choose so one component is whole
        for (_ of py.range(200)) {
            [c, e] = [_nz(-5, 6), _nz(-5, 6)];
            den = py.add(py.mul(c, c), py.mul(e, e));
            [a, b] = [_nz(-9, 9), _nz(-9, 9)];
            re_num = py.add(py.mul(a, c), py.mul(b, e));
            im_num = py.sub(py.mul(b, c), py.mul(a, e));
            if (py.eq(py.mod(re_num, den), 0)) {
                return new Problem(py.fmt("Real part of  (%d %s i) / (%d %s i)  = ?", [a, _s(b), c, _s(e)], true), py.floordiv(re_num, den), "complex", d, ["multiply by the conjugate of the bottom", "the imaginary part is not whole"]);
            }
        }
        return new Problem("|3 + 4i| = ?", 5, "complex", d);
    }
    if (mode === "demoivre") {
        r = py.random.randint(1, 3);
        th = py.mul(py.random.randint(1, 23), 15);
        n = py.random.randint(2, py.eq(r, 1) ? 6 : 4);
        z = py.fmt("cos %d + i sin %d", [th, th], true);
        if (py.eq(r, 1) || py.random.random() < 0.5) {
            lhs = py.eq(r, 1) ? py.fmt("(%s)^%d", [z, n], true) : py.fmt("(%d(%s))^%d", [r, z, n], true);
            rhs = py.eq(r, 1) ? "cos t + i sin t" : py.fmt("%d(cos t + i sin t)", py.pow(r, n));
            return new Problem(py.fmt("%s  =  %s\nwith 0 <= t < 360.   Find t, in degrees.", [lhs, rhs], true), py.mod(py.mul(th, n), 360), "complex", d, ["de Moivre: the angle multiplies by n"]);
        }
        return new Problem(py.fmt("z = %d(cos %d + i sin %d).\nFind  |z^%d|.", [r, th, th, n], true), py.pow(r, n), "complex", d, ["the modulus is raised to the power n"]);
    }
    if (mode === "roots") {
        [n, r] = [py.random.randint(2, 6), py.random.randint(2, 5)];
        return new Problem(py.fmt("Every solution of  z^%d = %d  has the same modulus.\nFind it.", [n, py.pow(r, n)], true), r, "complex", d, ["the nth root of the modulus"]);
    }
    if (mode === "argsum") {
        n = py.random.choice((() => { const __r = []; for (const k of py.range(3, 37)) if (py.mod(360, k) === 0) __r.push(k); return __r; })());
        return new Problem(py.fmt("The %d-th roots of unity are equally spaced on the unit circle.\nWhat is the angle between neighbours, in degrees ?", n), py.floordiv(360, n), "complex", d);
    }
    if (mode === "euler") {
        k = py.random.randint(1, 15);
        if (py.random.random() < 0.5) {
            return PICK(k > 1 ? py.fmt("What is  e^(%d i pi / 2) ?", k) : "What is  e^(i pi / 2) ?", ["1", "i", "-1", "-i"], py.mod(k, 4), "complex", d, ["e^(i x) = cos x + i sin x"]);
        }
        m = _nz(-9, 10);
        return new Problem(py.fmt("e^(%s i pi)  %s %d  =  k.   Find k.", [k === 1 ? "" : k, py.gt(m, 0) ? "+" : "-", py.abs(m)], true), py.add(py.pow(-1, k), m), "complex", d, ["e^(i pi) = -1"]);
    }
    if (mode === "ipow") {
        n = py.random.randint(2, py.add(20, d));
        return PICK(py.fmt("i raised to the power %d  = ?", n), ["1", "i", "-1", "-i"], py.mod(n, 4), "complex", d, ["i^4 = 1, so use n mod 4"]);
    }
    if (mode === "conj") {
        return new Problem(py.fmt("(%d %s i)(%d %s i)  = ?   (this is a real number)", [a, _s(b), a, _s(py.neg(b))], true), py.add(py.mul(a, a), py.mul(b, b)), "complex", d, ["(a+bi)(a-bi) = a^2 + b^2"]);
    }
    which = py.random.choice(["Real", "Imaginary coefficient"]);
    return new Problem(py.fmt("%s of  (%d %s i) + (%d %s i)  = ?", [which, a, _s(b), c, _s(e)], true), which === "Real" ? py.add(a, c) : py.add(b, e), "complex", d);
}

// ==================================================================
//  GEOMETRY  —  2D, 3D, composite solids
// ==================================================================
function g_geometry(d) {
    let L, R, a, ang, b, c, cyl, easy, h, hard, hemi, k, mid, mode, n, num, p, pool, q, r, ri, ro, s, w, what, x, y;
    easy = ["tri", "rect", "circ", "pyth", "poly", "box", "angle"];
    mid = ["cyl", "trap", "sector", "hexagon", "cone", "sphere", "rhombus"];
    hard = ["frustum", "pyramid", "composite", "similar", "annulus", "hemisphere", "prism", "inscribed"];
    pool = py.lt(d, 5) ? easy : py.lt(d, 9) ? py.add(easy, mid) : py.add(mid, hard);
    mode = py.random.choice(pool);
    if (mode === "tri") {
        b = py.mul(py.random.randint(2, py.add(12, d)), 2);
        h = py.random.randint(2, py.add(12, d));
        return new Problem(py.fmt("Area of a triangle, base %d, height %d ?", [b, h], true), py.floordiv(py.mul(b, h), 2), "geometry", d, ["A = (1/2) b h"]);
    }
    if (mode === "rect") {
        [w, h] = [py.random.randint(3, py.add(15, d)), py.random.randint(3, py.add(15, d))];
        if (py.random.random() < 0.5) {
            return new Problem(py.fmt("Area of a rectangle %d by %d ?", [w, h], true), py.mul(w, h), "geometry", d);
        }
        return new Problem(py.fmt("Perimeter of a rectangle %d by %d ?", [w, h], true), py.mul(2, py.add(w, h)), "geometry", d);
    }
    if (mode === "circ") {
        r = py.random.randint(2, py.add(9, d));
        if (py.random.random() < 0.5) {
            return new Problem(py.fmt("A circle of radius %d has area  k x pi.   Find k.", r), py.mul(r, r), "geometry", d, ["A = pi r^2"]);
        }
        return new Problem(py.fmt("A circle of radius %d has circumference  k x pi.  Find k.", r), py.mul(2, r), "geometry", d, ["C = 2 pi r"]);
    }
    if (mode === "pyth") {
        [x, y, h] = py.unpack(_triple(py.add(25, py.mul(3, d))), 3);
        if (py.random.random() < 0.5) {
            return new Problem(py.fmt("Right triangle, legs %d and %d.  Hypotenuse ?", [x, y], true), h, "geometry", d, ["a^2 + b^2 = c^2"]);
        }
        return new Problem(py.fmt("Right triangle, hypotenuse %d, one leg %d.  Other leg ?", [h, x], true), y, "geometry", d, ["a^2 + b^2 = c^2"]);
    }
    if (mode === "poly") {
        n = py.random.randint(3, py.add(14, d));
        return new Problem(py.fmt("Sum of interior angles of a %d-sided polygon, in degrees ?", n), py.mul(py.sub(n, 2), 180), "geometry", d, ["(n - 2) x 180"]);
    }
    if (mode === "angle") {
        n = py.random.choice((() => { const __r = []; for (const k of py.range(3, 73)) if (py.mod(360, k) === 0) __r.push(k); return __r; })());
        return new Problem(py.fmt("Each EXTERIOR angle of a regular %d-gon, in degrees ?", n), py.floordiv(360, n), "geometry", d, ["exterior angles sum to 360"]);
    }
    if (mode === "hexagon") {
        s = py.mul(py.random.randint(1, py.add(6, py.floordiv(d, 2))), 2);
        return new Problem(py.fmt("A REGULAR HEXAGON has side length %d.\nIts area is  k x sqrt(3).   Find k.", s), py.floordiv(py.mul(py.mul(3, s), s), 2), "geometry", d, ["a regular hexagon is six equilateral triangles", "each triangle has area (sqrt(3)/4) s^2"]);
    }
    if (mode === "rhombus") {
        p = py.mul(py.random.randint(2, 10), 2);
        q = py.mul(py.random.randint(2, 10), 2);
        return new Problem(py.fmt("A rhombus has diagonals of length %d and %d.\nFind its area.", [p, q], true), py.floordiv(py.mul(p, q), 2), "geometry", d, ["A = (1/2) d1 d2"]);
    }
    if (mode === "sector") {
        while (true) {
            r = py.random.randint(2, 12);
            ang = py.mul(py.random.randint(1, 35), 10);
            num = py.mul(py.mul(ang, r), r);
            if (py.eq(py.mod(num, 360), 0)) {
                break;
            }
        }
        return new Problem(py.fmt("A sector of a circle has radius %d and angle %d degrees.\nIts area is  k x pi.   Find k.", [r, ang], true), py.floordiv(num, 360), "geometry", d, ["A = (angle / 360) x pi r^2"]);
    }
    if (mode === "annulus") {
        ri = py.random.randint(2, 8);
        ro = ri + py.random.randint(1, 6);
        return new Problem(py.fmt("A ring has outer radius %d and inner radius %d.\nIts area is  k x pi.   Find k.", [ro, ri], true), py.mul(ro, ro) - py.mul(ri, ri), "geometry", d, ["subtract the inner circle"]);
    }
    if (mode === "box") {
        [a, b, c] = py.unpack(py.range(3).map((_) => py.random.randint(2, py.add(9, d))), 3);
        if (py.random.random() < 0.5) {
            return new Problem(py.fmt("Volume of a box %d x %d x %d ?", [a, b, c], true), py.mul(py.mul(a, b), c), "geometry", d);
        }
        return new Problem(py.fmt("Surface area of a box %d x %d x %d ?", [a, b, c], true), py.mul(2, py.add(py.add(py.mul(a, b), py.mul(b, c)), py.mul(a, c))), "geometry", d);
    }
    if (mode === "prism") {
        b = py.mul(py.random.randint(2, 9), 2);
        h = py.random.randint(2, 9);
        L = py.random.randint(3, 14);
        return new Problem(py.fmt("A prism has a triangular cross-section with base %d and height %d.\nIts length is %d.  Find its volume.", [b, h, L], true), py.mul(py.floordiv(py.mul(b, h), 2), L), "geometry", d, ["V = cross-section area x length"]);
    }
    if (mode === "cyl") {
        [r, h] = [py.random.randint(2, py.add(8, d)), py.random.randint(2, py.add(12, d))];
        if (py.random.random() < 0.5) {
            return new Problem(py.fmt("A cylinder has radius %d and height %d.\nIts volume is  k x pi.   Find k.", [r, h], true), py.mul(py.mul(r, r), h), "geometry", d, ["V = pi r^2 h"]);
        }
        return new Problem(py.fmt("A cylinder has radius %d and height %d.\nIts CURVED surface area is  k x pi.   Find k.", [r, h], true), py.mul(py.mul(2, r), h), "geometry", d, ["curved area = 2 pi r h"]);
    }
    if (mode === "cone") {
        [r, h] = [py.random.randint(2, 12), py.random.randint(2, 15)];
        while (py.bool(py.mod(py.mul(py.mul(r, r), h), 3))) {
            h = py.random.randint(2, 15);
        }
        return new Problem(py.fmt("A cone has radius %d and height %d.\nIts volume is  k x pi.   Find k.", [r, h], true), py.floordiv(py.mul(py.mul(r, r), h), 3), "geometry", d, ["V = (1/3) pi r^2 h"]);
    }
    if (mode === "sphere") {
        if (py.random.random() < 0.5) {
            r = py.mul(3, py.random.randint(1, 4));
            return new Problem(py.fmt("A sphere has radius %d.\nIts volume is  k x pi.   Find k.", r), py.floordiv(py.mul(4, py.pow(r, 3)), 3), "geometry", d, ["V = (4/3) pi r^3"]);
        }
        r = py.random.randint(2, 10);
        return new Problem(py.fmt("A sphere has radius %d.\nIts surface area is  k x pi.   Find k.", r), py.mul(py.mul(4, r), r), "geometry", d, ["A = 4 pi r^2"]);
    }
    if (mode === "hemisphere") {
        r = py.mul(3, py.random.randint(1, 4));
        return new Problem(py.fmt("A solid HEMISPHERE has radius %d.\nIts volume is  k x pi.   Find k.", r), py.floordiv(py.mul(2, py.pow(r, 3)), 3), "geometry", d, ["half of (4/3) pi r^3"]);
    }
    if (mode === "pyramid") {
        [s, h] = [py.random.randint(2, 12), py.random.randint(2, 15)];
        while (py.bool(py.mod(py.mul(py.mul(s, s), h), 3))) {
            h = py.random.randint(2, 15);
        }
        return new Problem(py.fmt("A square-based pyramid has base side %d and height %d.\nFind its volume.", [s, h], true), py.floordiv(py.mul(py.mul(s, s), h), 3), "geometry", d, ["V = (1/3) x base area x height"]);
    }
    if (mode === "frustum") {
        h = py.random.choice([3, 6, 9]);
        R = py.random.randint(3, 9);
        r = py.random.randint(1, R - 1);
        k = py.mul(h, py.add(py.add(py.mul(R, R), py.mul(R, r)), py.mul(r, r)));
        if (py.ne(py.mod(k, 3), 0)) {
            h = 3;
            k = py.mul(3, py.add(py.add(py.mul(R, R), py.mul(R, r)), py.mul(r, r)));
        }
        return new Problem(py.fmt("A CONE is cut parallel to its base, leaving a frustum.\nThe two circular faces have radii %d and %d, and the\nfrustum is %d tall.  Its volume is  k x pi.   Find k.", [R, r, h], true), py.floordiv(k, 3), "geometry", d, ["V = (1/3) pi h (R^2 + Rr + r^2)"], undefined, undefined, undefined, undefined, undefined, undefined, py.mul(time_for("geometry", d), 1.25));
    }
    if (mode === "composite") {
        r = py.mul(3, py.random.randint(1, 3));
        h = py.random.randint(3, 12);
        cyl = py.mul(py.mul(r, r), h);
        hemi = py.floordiv(py.mul(2, py.pow(r, 3)), 3);
        return new Problem(py.fmt("A solid is a cylinder of radius %d and height %d,\ntopped by a hemisphere of the same radius.\nIts total volume is  k x pi.   Find k.", [r, h], true), py.add(cyl, hemi), "geometry", d, ["cylinder plus half a sphere"], undefined, undefined, undefined, undefined, undefined, undefined, py.mul(time_for("geometry", d), 1.25));
    }
    if (mode === "similar") {
        k = py.random.randint(2, 5);
        a = py.random.randint(3, 12);
        what = py.random.choice(["area", "volume"]);
        if (what === "area") {
            return new Problem(py.fmt("Two similar shapes have lengths in the ratio 1 : %d.\nThe smaller has area %d.  Find the area of the larger.", [k, a], true), py.mul(py.mul(a, k), k), "geometry", d, ["areas scale with the square of the ratio"]);
        }
        return new Problem(py.fmt("Two similar solids have lengths in the ratio 1 : %d.\nThe smaller has volume %d.  Find the volume of the larger.", [k, a], true), py.mul(a, py.pow(k, 3)), "geometry", d, ["volumes scale with the cube of the ratio"]);
    }
    n = py.random.choice((() => { const __r = []; for (const k of py.range(5, 73)) if (py.mod(360, k) === 0) __r.push(k); return __r; })());
    return new Problem(py.fmt("Each INTERIOR angle of a regular %d-gon, in degrees ?", n), py.floordiv(py.mul(py.sub(n, 2), 180), n), "geometry", d);
}

function g_conic(d) {
    let a, a_, ans, ask, b, b_, big, c, c_, h, k, mode, p, pool, r, small, which, word, x, xv, y, yv;
    pool = ["circ_r", "circ_shift", "para_vertex", "para_focus", "ellipse", "hyperbola", "identify"];
    if (py.ge(d, 9)) {
        pool = py.iadd(pool, ["directrix", "asymptote", "latus", "ecc", "tangent"]);
    }
    mode = py.random.choice(pool);
    if (mode === "circ_r") {
        r = py.random.randint(2, py.add(12, d));
        return new Problem(py.fmt("x^2 + y^2 = %d.      Find the radius.", py.mul(r, r)), r, "conic", d);
    }
    if (mode === "circ_shift") {
        [h, k, r] = [_nz(-8, 9), _nz(-8, 9), py.random.randint(2, 10)];
        ask = py.random.choice(["h + k", "radius", "h", "k"]);
        ans = py.get(py.dict({"h + k": py.add(h, k), radius: r, h: h, k: k}), ask);
        // FIXED: sign formatted directly, no string surgery
        return new Problem(py.fmt("(x %s %d)^2 + (y %s %d)^2 = %d\nFind  %s.", [_sgn(py.neg(h)), py.abs(h), _sgn(py.neg(k)), py.abs(k), py.mul(r, r), ask], true), ans, "conic", d, ["centre is (h, k), radius r"]);
    }
    if (mode === "para_vertex") {
        a = py.random.choice([1, 1, 2, 3]);
        xv = _nz(-7, 8);
        b = py.mul(py.mul(-2, a), xv);
        c = py.random.randint(-9, 9);
        ask = py.random.choice(["x", "y"]);
        yv = py.add(py.add(py.mul(py.mul(a, xv), xv), py.mul(b, xv)), c);
        return new Problem(py.fmt("y = %sx^2 %s %s\nFind the %s-coordinate of the vertex.", [py.ne(a, 1) ? a : "", py.add(_s(b), "x"), _s(c), ask], true), ask === "x" ? xv : yv, "conic", d, ["x = -b / (2a), then substitute"]);
    }
    if (mode === "para_focus") {
        p = py.random.randint(1, 8);
        return new Problem(py.fmt("y^2 = %dx\nThe focus is at (k, 0).   Find k.", py.mul(4, p)), p, "conic", d, ["y^2 = 4px has focus (p, 0)"]);
    }
    if (mode === "directrix") {
        p = py.random.randint(1, 8);
        return new Problem(py.fmt("y^2 = %dx\nThe directrix is the line x = k.   Find k.", py.mul(4, p)), -p, "conic", d, ["the directrix is x = -p"]);
    }
    if (mode === "latus") {
        p = py.random.randint(1, 7);
        return new Problem(py.fmt("y^2 = %dx\nFind the length of the latus rectum.", py.mul(4, p)), py.mul(4, p), "conic", d, ["the latus rectum has length 4p"]);
    }
    if (mode === "ellipse") {
        small = py.random.randint(2, 7);
        big = small + py.random.randint(1, 6);
        ask = py.random.choice(["a + b", "a", "b", "area"]);
        ans = py.get(py.dict({"a + b": big + small, a: big, b: small, area: py.mul(big, small)}), ask);
        word = py.dict({area: "k, where the area is k x pi"}).get(ask, ask);
        return new Problem(py.fmt("x^2/%d + y^2/%d = 1\nFind  %s.", [py.mul(big, big), py.mul(small, small), word], true), ans, "conic", d, ["semi-axes are a and b", "area = pi a b"]);
    }
    if (mode === "ecc") {
        [a_, b_, c_] = py.unpack(_triple(40), 3);
        if (py.random.random() < 0.5) {
            return new Problem(py.fmt("x^2/%d - y^2/%d = 1\nIts eccentricity is  k / %d.  Find k.", [py.mul(a_, a_), py.mul(b_, b_), a_], true), c_, "conic", d, ["e = c / a,  with c^2 = a^2 + b^2"]);
        }
        // ellipse: c^2 = a^2 - b^2, so the hypotenuse is the major semi-axis
        return new Problem(py.fmt("x^2/%d + y^2/%d = 1\nIts eccentricity is  k / %d.  Find k.", [py.mul(c_, c_), py.mul(b_, b_), c_], true), a_, "conic", d, ["e = c / a,  with c^2 = a^2 - b^2"]);
    }
    if (mode === "asymptote") {
        a_ = py.random.randint(2, 8);
        b_ = py.mul(py.random.randint(2, 8), a_);
        return new Problem(py.fmt("x^2/%d - y^2/%d = 1\nThe asymptotes are y = +/- kx.  Find the positive k.", [py.mul(a_, a_), py.mul(b_, b_)], true), py.floordiv(b_, a_), "conic", d, ["slope is b / a"]);
    }
    if (mode === "tangent") {
        [x, y, r] = py.unpack(_triple(30), 3);
        return new Problem(py.fmt("The circle x^2 + y^2 = %d passes through (%d, %d).\nThe tangent there is perpendicular to the radius.\nThe radius has gradient %d/%d, so the tangent has\ngradient -%d/k.   Find k.", [py.mul(r, r), x, y, y, x, x], true), y, "conic", d, ["perpendicular gradients multiply to -1"]);
    }
    if (mode === "hyperbola") {
        [a_, b_, c_] = py.unpack(_triple(40), 3);
        return new Problem(py.fmt("x^2/%d - y^2/%d = 1\nFind c, where c^2 = a^2 + b^2.", [py.mul(a_, a_), py.mul(b_, b_)], true), c_, "conic", d, ["for a hyperbola, c^2 = a^2 + b^2"]);
    }
    which = py.random.randint(0, 3);
    return PICK(py.fmt("Which conic section is this?      %s", _conic_eq(which, d)), ["Circle", "Ellipse", "Parabola", "Hyperbola"], which, "conic", d);
}

function _conic_eq(which, d) {
    /*
     * A random equation of the given conic (0 circle, 1 ellipse,
     * 2 parabola, 3 hyperbola), in one of several written forms.
     */
    let A, B, f, first, h, k, p, q, second, sx, sy, var_;
    [h, k] = [py.random.randint(-5, 5), py.random.randint(-5, 5)];
    [p, q] = py.unpack(py.random.sample(py.range(1, 10), 2), 2);
    sx = py.bool(h) ? py.fmt("(x %s %d)^2", [_sgn(py.neg(h)), py.abs(h)], true) : "x^2";
    sy = py.bool(k) ? py.fmt("(y %s %d)^2", [_sgn(py.neg(k)), py.abs(k)], true) : "y^2";
    if (py.eq(which, 0)) {
        if (py.ge(d, 9) && py.random.random() < 0.5) {
            // expanded general form
            A = py.random.randint(1, 4);
            return py.fmt("%s = %d", [_sum([[A, "x^2"], [A, "y^2"], [py.mul(py.mul(-2, A), h), "x"], [py.mul(py.mul(-2, A), k), "y"]]), py.mul(A, py.sub(py.sub(py.mul(p, p), py.mul(h, h)), py.mul(k, k)))], true);
        }
        return py.fmt("%s + %s = %d", [sx, sy, py.mul(p, p)], true);
    }
    if (py.eq(which, 1)) {
        if (py.random.random() < 0.5) {
            return py.fmt("%s/%d + %s/%d = 1", [sx, py.mul(p, p), sy, py.mul(q, q)], true);
        }
        [A, B] = py.unpack(py.random.sample(py.range(1, 10), 2), 2);
        return py.fmt("%s = %d", [_sum([[A, "x^2"], [B, "y^2"]]), py.mul(py.mul(A, B), py.random.randint(1, 9))], true);
    }
    if (py.eq(which, 2)) {
        f = py.random.choice(["y", "x"]);
        var_ = f === "y" ? "x" : "y";
        return py.fmt("%s = %s", [f, P_str(P_rand(2, -6, 7), var_)], true);
    }
    if (py.random.random() < 0.3) {
        return py.fmt("xy = %d", _nz(-20, 21));
    }
    [first, second] = py.unpack(py.random.random() < 0.5 ? [sx, sy] : [sy, sx], 2);
    return py.fmt("%s/%d - %s/%d = 1", [first, py.mul(p, p), second, py.mul(q, q)], true);
}

// ==================================================================
//  SCIENCE  —  waves, energy, moles
// ==================================================================
function g_waves(d) {
    let I1, L, _, diff, easy, f, f1, f_k, hard, k, ke, lam, mid, mode, n, n1, n2, phi, pool, r1, s1, v;
    easy = ["v", "lam", "T", "f"];
    mid = ["E", "Elam", "string", "period_len"];
    hard = ["snell", "photoelectric", "doppler", "beat", "intensity"];
    pool = py.lt(d, 6) ? easy : py.lt(d, 10) ? py.add(easy, mid) : py.add(mid, hard);
    mode = py.random.choice(pool);
    if (mode === "v") {
        f = py.mul(py.random.randint(2, 40), 10);
        lam = py.random.randint(2, 15);
        return new Problem(py.fmt("A wave has frequency %d Hz and wavelength %d m.\nFind its speed, in m/s.", [f, lam], true), py.mul(f, lam), "waves", d, ["v = f x lambda"]);
    }
    if (mode === "lam") {
        f = py.random.choice([2, 4, 5, 8, 10, 20, 25]);
        v = py.mul(f, py.random.randint(2, 30));
        return new Problem(py.fmt("A wave travels at %d m/s with frequency %d Hz.\nFind its wavelength, in metres.", [v, f], true), py.floordiv(v, f), "waves", d, ["lambda = v / f"]);
    }
    if (mode === "T") {
        f = py.random.choice([2, 4, 5, 8, 10, 20, 25, 50]);
        return new Problem(py.fmt("A wave has frequency %d Hz.\nIts period is  1/k  seconds.   Find k.", f), f, "waves", d, ["T = 1 / f"]);
    }
    if (mode === "f") {
        lam = py.random.randint(380, 750);
        return new Problem(py.fmt("Light of wavelength %d nm travels at  c = 3 x 10^8 m/s.\nIts frequency is  k x 10^12 Hz.\nFind k, to the nearest whole number.", lam), py.div(300000.0, lam), "waves", d, ["f = c / lambda,  1 nm = 10^-9 m"], undefined, undefined, undefined, 0.5);
    }
    if (mode === "E") {
        f_k = py.random.randint(2, 40);
        return new Problem(py.fmt("A photon has frequency %d x 10^14 Hz.\nUsing h = 6.6 x 10^-34 J s,   E = k x 10^-21 J.\nFind k.", f_k), py.mul(66, f_k), "waves", d, ["E = h f"]);
    }
    if (mode === "Elam") {
        lam = py.random.randint(150, 900);
        return new Problem(py.fmt("E = hc / lambda,  with  hc = 1.98 x 10^-25 J m.\nFor lambda = %d nm,   E = k x 10^-21 J.\nFind k, to the nearest whole number.", lam), py.div(198000.0, lam), "waves", d, ["E = h c / lambda,  1 nm = 10^-9 m"], undefined, undefined, undefined, 0.5);
    }
    if (mode === "string") {
        n = py.random.randint(1, 5);
        L = py.random.randint(1, 6);
        v = py.mul(py.mul(2, L), py.random.randint(2, 20));
        return new Problem(py.fmt("A string of length %d m is fixed at both ends.\nWaves travel along it at %d m/s.\nFind the frequency of harmonic number %d, in Hz.", [L, v, n], true), py.floordiv(py.mul(n, v), py.mul(2, L)), "waves", d, ["f = n v / (2 L)"]);
    }
    if (mode === "period_len") {
        n = py.random.randint(1, 4);
        L = py.random.randint(2, 12);
        return new Problem(py.fmt("A string of length %d m vibrates in harmonic %d.\nIts wavelength is  2L/k  metres.   Find k.", [L, n], true), n, "waves", d, ["lambda = 2L / n"]);
    }
    if (mode === "snell") {
        let __brk4 = false;
        for (_ of py.range(100)) {
            n1 = py.random.choice([1.0, 1.0, 1.33, 1.45, 1.5]);
            n2 = py.random.choice([1.2, 1.33, 1.5, 1.6, 1.8, 2.0, 2.4]);
            s1 = py.div(py.random.randint(20, 95), 100.0);
            if (py.lt(n1, n2)) {
                __brk4 = true;
                break;
            }
        }
        if (!__brk4) {
            [n1, n2] = [1.0, 1.5];
        }
        return new Problem(py.fmt("Light passes from a medium of refractive index %.2f\ninto one of index %.2f.  Snell's law says\nn1 sin(t1) = n2 sin(t2).\nIf sin(t1) = %.2f, then sin(t2) = k / 100.\nFind k, to the nearest whole number.", [n1, n2, s1], true), py.div(py.mul(py.mul(100, n1), s1), n2), "waves", d, ["rearrange for sin(t2)"], undefined, undefined, undefined, 0.5);
    }
    if (mode === "photoelectric") {
        phi = py.random.choice([2, 3, 4]);
        ke = py.random.randint(1, 6);
        return new Problem(py.fmt("A metal has work function %d eV.\nA photon of energy %d eV strikes it.\nFind the maximum kinetic energy of the ejected\nelectron, in eV.", [phi, py.add(phi, ke)], true), ke, "waves", d, ["KE max = photon energy - work function"]);
    }
    if (mode === "beat") {
        f1 = py.random.randint(200, 500);
        diff = py.random.randint(2, 12);
        return new Problem(py.fmt("Two tuning forks sound together at %d Hz and %d Hz.\nHow many beats per second are heard ?", [f1, f1 + diff], true), diff, "waves", d, ["beat frequency is the difference"]);
    }
    r1 = py.random.randint(1, 4);
    k = py.random.choice([2, 3]);
    I1 = py.random.choice([36, 64, 100, 144, 400, 900]);
    return new Problem(py.fmt("Intensity falls off with the square of the distance.\nAt %d m the intensity is %d W/m^2.\nFind the intensity at %d m, in W/m^2.", [r1, I1, py.mul(r1, k)], true), py.floordiv(I1, py.mul(k, k)), "waves", d, ["I is proportional to 1 / r^2"]);
}

function g_energy(d) {
    let F, L, _, a, easy, h, hard, inp, k, m, m1, m2, mid, mode, num, out, p, p_in, pct, pool, s, t, tot, v, v1, v2, x;
    easy = ["W", "KE", "PE", "P", "Fnet"];
    mid = ["eff", "drop", "spring", "work_angle"];
    hard = ["momentum", "incline", "power_eff", "collision", "wep"];
    pool = py.lt(d, 6) ? easy : py.lt(d, 10) ? py.add(easy, mid) : py.add(mid, hard);
    mode = py.random.choice(pool);
    if (mode === "W") {
        [F, s] = [py.random.randint(2, 40), py.random.randint(2, 30)];
        return new Problem(py.fmt("A force of %d N moves an object %d m in the same\ndirection.  Find the work done, in joules.", [F, s], true), py.mul(F, s), "energy", d, ["W = F x d"]);
    }
    if (mode === "KE") {
        m = py.mul(py.random.randint(1, 20), 2);
        v = py.random.randint(2, 12);
        return new Problem(py.fmt("An object of mass %d kg moves at %d m/s.\nFind its kinetic energy, in joules.", [m, v], true), py.floordiv(py.mul(py.mul(m, v), v), 2), "energy", d, ["KE = (1/2) m v^2"]);
    }
    if (mode === "PE") {
        [m, h] = [py.random.randint(2, 30), py.random.randint(2, 25)];
        return new Problem(py.fmt("Mass %d kg raised %d m,  g = 10 m/s^2.\nFind the gravitational potential energy, in joules.", [m, h], true), py.mul(py.mul(m, h), 10), "energy", d, ["PE = m g h"]);
    }
    if (mode === "P") {
        t = py.random.randint(2, 12);
        p = py.random.randint(5, 60);
        return new Problem(py.fmt("%d J of work is done in %d s.\nFind the power, in watts.", [py.mul(p, t), t], true), p, "energy", d, ["P = W / t"]);
    }
    if (mode === "Fnet") {
        [m, a] = [py.random.randint(2, 30), py.random.randint(2, 15)];
        return new Problem(py.fmt("Mass %d kg accelerates at %d m/s^2.\nFind the net force, in newtons.", [m, a], true), py.mul(m, a), "energy", d, ["F = m a"]);
    }
    if (mode === "eff") {
        // FIXED: build the input first so the division is exact
        pct = py.random.choice([20, 25, 40, 50, 75, 80]);
        inp = py.mul(py.random.randint(2, 25), 20);
        out = py.floordiv(py.mul(inp, pct), 100);
        if (py.random.random() < 0.5) {
            return new Problem(py.fmt("A machine is %d%% efficient and delivers %d J of\nuseful work.  Find the energy input, in joules.", [pct, out], true), inp, "energy", d, ["efficiency = useful out / total in"]);
        }
        return new Problem(py.fmt("A machine takes in %d J and is %d%% efficient.\nFind the useful work output, in joules.", [inp, pct], true), out, "energy", d, ["out = in x efficiency"]);
    }
    if (mode === "drop") {
        v = py.random.randint(2, 40);
        h = _fmt(py.div(py.mul(v, v), 20.0));
        return new Problem(py.fmt("An object is dropped from %s m with g = 10 m/s^2.\nIgnoring air resistance, find its speed on landing,\nin m/s.", h), v, "energy", d, ["m g h becomes (1/2) m v^2", "the mass cancels"]);
    }
    if (mode === "spring") {
        k = py.mul(py.random.randint(2, 20), 2);
        x = py.random.randint(1, 8);
        return new Problem(py.fmt("A spring of stiffness %d N/m is compressed by %d m.\nFind the elastic potential energy, in joules.", [k, x], true), py.floordiv(py.mul(py.mul(k, x), x), 2), "energy", d, ["E = (1/2) k x^2"]);
    }
    if (mode === "work_angle") {
        F = py.mul(py.random.randint(2, 20), 5);
        s = py.random.randint(2, 20);
        return new Problem(py.fmt("A force of %d N pulls an object %d m, at 60 degrees\nto the direction of motion.  cos(60) = 0.5.\nFind the work done, in joules.", [F, s], true), py.floordiv(py.mul(F, s), 2), "energy", d, ["W = F d cos(theta)"]);
    }
    if (mode === "momentum") {
        m1 = py.random.randint(2, 12);
        v1 = py.random.randint(2, 15);
        m2 = py.random.randint(2, 12);
        tot = py.add(m1, m2);
        num = py.mul(m1, v1);
        if (py.bool(py.mod(num, tot))) {
            [m1, m2, v1] = [2, 2, 8];
            [tot, num] = [4, 16];
        }
        return new Problem(py.fmt("A %d kg object moving at %d m/s collides with a\nstationary %d kg object and they stick together.\nFind their common speed, in m/s.", [m1, v1, m2], true), py.floordiv(num, tot), "energy", d, ["momentum is conserved: m1 v1 = (m1 + m2) v"]);
    }
    if (mode === "incline") {
        m = py.random.randint(2, 20);
        L = py.random.randint(2, 15);
        return new Problem(py.fmt("A %d kg block slides %d m down a slope inclined at\n30 degrees.  sin(30) = 0.5, g = 10 m/s^2.\nFind the work done by gravity, in joules.", [m, L], true), py.floordiv(py.mul(py.mul(m, 10), L), 2), "energy", d, ["vertical drop = L sin(theta)"]);
    }
    if (mode === "power_eff") {
        // build from the answer so every number is whole
        for (_ of py.range(200)) {
            p_in = py.mul(py.random.randint(2, 40), 5);
            t = py.random.randint(2, 10);
            pct = py.random.choice([20, 25, 40, 50, 60, 75, 80]);
            if (py.eq(py.mod(py.mul(py.mul(p_in, t), pct), 100), 0)) {
                break;
            }
        }
        return new Problem(py.fmt("A motor delivers %d J of useful work in %d s\nat %d%% efficiency.\nFind the INPUT power, in watts.", [py.floordiv(py.mul(py.mul(p_in, t), pct), 100), t, pct], true), p_in, "energy", d, ["find the input energy, then divide by time"]);
    }
    m = py.mul(py.random.randint(2, 10), 2);
    v1 = py.random.randint(4, 14);
    v2 = py.random.randint(1, py.sub(v1, 1));
    return new Problem(py.fmt("A %d kg object slows from %d m/s to %d m/s.\nFind the work done on it, in joules (a negative number).", [m, v1, v2], true), py.floordiv(py.mul(m, py.sub(py.mul(v2, v2), py.mul(v1, v1))), 2), "energy", d, ["work-energy theorem: W = change in KE"]);
}

ATOMIC = py.dict({H: 1, C: 12, N: 14, O: 16, Na: 23, Mg: 24, Al: 27, Si: 28, P: 31, S: 32, Cl: 35.5, K: 39, Ca: 40, Fe: 56, Cu: 64, Zn: 65});
COMPOUNDS = ["H2O", "CO2", "NaCl", "CH4", "O2", "N2", "H2", "C6H12O6", "CaCO3", "NH3", "SO2", "HCl", "MgO", "KOH", "H2SO4", "NaOH", "Fe2O3", "CuSO4", "C2H6", "C3H8", "C2H5OH", "HNO3", "KCl", "CaCl2", "Al2O3", "MgCl2", "NaHCO3", "SiO2", "ZnO", "H3PO4", "CO", "NO2", "SO3", "CaO", "Na2CO3", "K2SO4", "C4H10", "CH3COOH", "Mg(OH)2", "Ca(OH)2"];
// balanced equations; any pair of species can be asked about
REACTIONS = ["2 H2 + O2 -> 2 H2O", "N2 + 3 H2 -> 2 NH3", "CH4 + 2 O2 -> CO2 + 2 H2O", "2 Na + Cl2 -> 2 NaCl", "C3H8 + 5 O2 -> 3 CO2 + 4 H2O", "2 C2H6 + 7 O2 -> 4 CO2 + 6 H2O", "CaCO3 -> CaO + CO2", "2 Mg + O2 -> 2 MgO", "4 Fe + 3 O2 -> 2 Fe2O3", "Zn + 2 HCl -> ZnCl2 + H2", "2 Al + 3 Cl2 -> 2 AlCl3", "C6H12O6 + 6 O2 -> 6 CO2 + 6 H2O", "2 KClO3 -> 2 KCl + 3 O2", "N2 + 2 O2 -> 2 NO2", "2 SO2 + O2 -> 2 SO3", "NaOH + HCl -> NaCl + H2O", "H2SO4 + 2 NaOH -> Na2SO4 + 2 H2O", "CaO + H2O -> Ca(OH)2", "2 H2O2 -> 2 H2O + O2", "C2H5OH + 3 O2 -> 2 CO2 + 3 H2O"];

function _formula(f) {
    // 'Ca(OH)2' -> {'Ca': 1, 'O': 2, 'H': 2}
    let ch, e, el, grp, i, j, k, n, stack;
    [stack, i] = [[py.dict()], 0];
    while (py.lt(i, py.len(f))) {
        ch = py.get(f, i);
        if (ch === "(") {
            stack.append(py.dict());
            i = py.iadd(i, 1);
            continue;
        }
        if (ch === ")") {
            i = py.iadd(i, 1);
            [grp, el] = [stack.pop(), null];
        } else {
            j = py.add(i, 1);
            while (py.lt(j, py.len(f)) && py.bool(py.get(f, j).islower())) {
                j = py.iadd(j, 1);
            }
            [el, grp, i] = [py.slice(f, i, j), null, j];
        }
        j = i;
        while (py.lt(j, py.len(f)) && py.get(f, j).isdigit()) {
            j = py.iadd(j, 1);
        }
        [k, i] = [py.int(py.or(py.slice(f, i, j), () => 1)), j];
        for ([e, n] of py.iter(grp != null ? grp.items() : [[el, 1]])) {
            py.setitem(py.get(stack, -1), e, py.add(py.get(stack, -1).get(e, 0), py.mul(n, k)));
        }
    }
    return py.get(stack, 0);
}

function _molar(f) {
    return _q(new Fraction(py.str(py.sum(Array.from(_formula(f).items(), ([e, n]) => py.mul(py.get(ATOMIC, e), n))))));
}

function _reaction(s) {
    // '2 H2 + O2 -> 2 H2O' -> [(2, 'H2'), (1, 'O2')], [(2, 'H2O')]
    let left, right;
    function side(t) {
        let bits, out, part;
        out = [];
        for (part of py.iter(py.split(t, " + "))) {
            bits = py.split(part);
            out.append(py.len(bits) === 2 ? [py.int(py.get(bits, 0)), py.get(bits, 1)] : [1, py.get(bits, 0)]);
        }
        return out;
    }
    [left, right] = py.unpack(py.split(s, " -> "), 2);
    return [side(left), side(right)];
}

function g_moles(d) {
    let A, B, C, M, Md, Ms, V, a, b, c, c2, cands, co, comp, dst, dst_in, easy, el, els, eq, hard, i, j, k, left, mid, mode, n, na, name, nb, pct, pool, right, sp, species, src, src_in, t, theory, v1, x, y;
    name = py.random.choice(COMPOUNDS);
    M = _molar(name);
    easy = ["n", "m", "N", "molar"];
    mid = ["stoich", "mass_pct", "molarity", "atoms"];
    hard = ["limiting", "yield", "stp", "dilute", "empirical", "stoich_mass"];
    pool = py.lt(d, 6) ? easy : py.lt(d, 10) ? py.add(easy, mid) : py.add(mid, hard);
    mode = py.random.choice(pool);
    if (mode === "n") {
        n = py.random.randint(2, 12);
        return new Problem(py.fmt("%s has molar mass %s g/mol.\nHow many moles are in %s g ?", [name, _fmt(M), _fmt(py.mul(n, M))], true), n, "moles", d, ["n = m / M"]);
    }
    if (mode === "m") {
        n = py.mul(py.random.randint(1, 6), M instanceof Fraction ? 2 : 1);
        return new Problem(py.fmt("%s has molar mass %s g/mol.\nWhat is the mass of %d mol, in grams ?", [name, _fmt(M), n], true), _q(py.mul(n, M)), "moles", d, ["m = n x M"]);
    }
    if (mode === "molar") {
        cands = (() => { const __r = []; for (const c of py.iter(COMPOUNDS)) if (py.isint(_molar(c))) __r.push(c); return __r; })();
        name = py.random.choice(cands);
        els = py.sorted(_formula(name));
        return new Problem(py.fmt("Find the molar mass of %s, in g/mol.", name), _molar(name), "moles", d, ["   ".join(Array.from(py.iter(els), (e) => py.fmt("%s = %s", [e, _fmt(py.get(ATOMIC, e))], true)))]);
    }
    if (mode === "N") {
        n = py.random.randint(1, 9);
        if (py.random.random() < 0.5) {
            return new Problem(py.fmt("Avogadro's number is 6 x 10^23 per mole.\nHow many molecules are in %d mol ?\nAnswer as  k x 10^23.", n), py.mul(6, n), "moles", d, ["N = n x N_A"]);
        }
        return new Problem(py.fmt("Avogadro's number is 6 x 10^23 per mole.\n%d x 10^23 molecules is how many moles ?", py.mul(6, n)), n, "moles", d, ["n = N / N_A"]);
    }
    if (mode === "atoms") {
        comp = _formula(name);
        el = py.random.choice(py.sorted(comp));
        n = py.random.randint(1, 5);
        return new Problem(py.fmt("Avogadro's number is 6 x 10^23 per mole.\nHow many %s atoms are in %d mol of %s ?\nAnswer as  k x 10^23.", [el, n, name], true), py.mul(py.mul(6, n), py.get(comp, el)), "moles", d, [py.fmt("count the %s atoms in one formula unit", el)]);
    }
    if (py.contains(["stoich", "stoich_mass", "limiting"], mode)) {
        if (py.ge(d, 12) && mode === "stoich" && py.random.random() < 0.4) {
            // an abstract reaction with random coefficients
            co = py.range(4).map((_) => py.random.randint(1, 5));
            eq = py.fmt("%sA + %sB  ->  %sC + %sD", py.tuple(Array.from(py.iter(co), (c) => py.eq(c, 1) ? "" : py.fmt("%d ", c))));
            [i, j] = py.unpack(py.random.sample(py.range(4), 2), 2);
            sp = "ABCD";
            k = py.random.randint(1, 6);
            return new Problem(py.fmt("%s\nHow many moles of %s go with %d mol of %s ?", [eq, py.get(sp, j), py.mul(py.get(co, i), k), py.get(sp, i)], true), py.mul(py.get(co, j), k), "moles", d, ["use the coefficient ratio"]);
        }
        [left, right] = py.unpack(_reaction(py.random.choice(REACTIONS)), 2);
        eq = py.add(py.add(" + ".join(Array.from(py.iter(left), ([c, f]) => py.gt(c, 1) ? py.fmt("%d %s", [c, f], true) : f)), "  ->  "), " + ".join(Array.from(py.iter(right), ([c, f]) => py.gt(c, 1) ? py.fmt("%d %s", [c, f], true) : f)));
        if (mode === "limiting" && py.len(left) >= 2) {
            [[a, A], [b, B]] = py.unpack(py.slice(left, null, 2), 2);
            [c, C] = py.unpack(py.random.choice(right), 2);
            t = py.random.randint(1, 6);
            if (py.random.random() < 0.5) {
                [na, nb] = [py.mul(a, t), py.add(py.mul(b, t), py.random.randint(1, 5))];
            } else {
                [na, nb] = [py.add(py.mul(a, t), py.random.randint(1, 5)), py.mul(b, t)];
            }
            return new Problem(py.fmt("%s\nYou have %d mol %s and %d mol %s.\nHow many moles of %s can be made ?", [eq, na, A, nb, B, C], true), py.mul(c, t), "moles", d, ["one reactant runs out first"]);
        }
        species = py.add(left, right);
        [[a, src], [b, dst]] = py.unpack(py.random.sample(species, 2), 2);
        k = py.random.randint(1, 8);
        src_in = py.contains(left, [a, src]);
        dst_in = py.contains(left, [b, dst]);
        if (mode === "stoich_mass") {
            [Ms, Md] = [_molar(src), _molar(dst)];
            if (_q(py.mul(py.mul(b, k), Md)) instanceof Fraction) {
                k = py.mul(k, 2);
            }
            return new Problem(py.fmt("%s\n%s g of %s %s.\nWhat mass of %s %s, in grams ?", [eq, _fmt(py.mul(py.mul(a, k), Ms)), src, py.bool(src_in) ? "reacts completely" : "is produced", dst, py.bool(dst_in) ? "reacts" : "is produced"], true), _q(py.mul(py.mul(b, k), Md)), "moles", d, ["grams -> moles -> ratio -> grams", py.fmt("molar masses:  %s = %s,  %s = %s", [src, _fmt(Ms), dst, _fmt(Md)], true)]);
        }
        return new Problem(py.fmt("%s\n%d mol of %s %s.\nHow many moles of %s %s ?", [eq, py.mul(a, k), src, py.bool(src_in) ? "reacts completely" : "is produced", dst, py.bool(dst_in) ? "react" : "are produced"], true), py.mul(b, k), "moles", d, [py.fmt("the %s : %s ratio is %d : %d", [src, dst, a, b], true)]);
    }
    if (mode === "mass_pct") {
        comp = _formula(name);
        el = py.random.choice(py.sorted(comp));
        pct = py.mul(py.div(py.float(py.mul(py.get(ATOMIC, el), py.get(comp, el))), py.float(M)), 100);
        return new Problem(py.fmt("%s has molar mass %s g/mol.\nWhat percentage of its mass is %s ?\nGive the nearest whole number.  (%s = %s)", [name, _fmt(M), el, el, _fmt(py.get(ATOMIC, el))], true), pct, "moles", d, ["mass % = mass of the element / whole x 100"], undefined, undefined, undefined, 0.5);
    }
    if (mode === "molarity") {
        V = py.random.choice([100, 200, 250, 400, 500, 750, 1000, 2000]);
        c = py.random.randint(1, 10);
        n = new Fraction(py.mul(c, V), 1000);
        if (py.ne(n.denominator, 1)) {
            c = py.mul(4, py.random.randint(1, 3));
            n = new Fraction(py.mul(c, V), 1000);
        }
        if (py.ne(n.denominator, 1)) {
            [V, n] = [1000, new Fraction(c)];
        }
        n = _q(n);
        if (py.random.random() < 0.5) {
            return new Problem(py.fmt("%d mol of solute is dissolved to make %d mL.\nFind the concentration, in mol/L.", [n, V], true), c, "moles", d, ["c = n / V,  with V in litres"]);
        }
        return new Problem(py.fmt("How many moles of solute are in %d mL of a\n%d mol/L solution ?", [V, c], true), _q(n), "moles", d, ["n = c x V,  with V in litres"]);
    }
    if (mode === "dilute") {
        c2 = py.random.randint(1, 12);
        k = py.random.choice([2, 3, 4, 5]);
        v1 = py.random.randint(1, 10);
        return new Problem(py.fmt("%d litres of a %d mol/L solution is diluted to\n%d litres.  Find the new concentration, in mol/L.", [v1, py.mul(c2, k), py.mul(v1, k)], true), c2, "moles", d, ["c1 V1 = c2 V2"]);
    }
    if (mode === "stp") {
        n = py.random.randint(1, 12);
        if (py.random.random() < 0.5) {
            return new Problem(py.fmt("At room temperature one mole of gas occupies 24 litres.\nWhat volume do %d moles occupy, in litres ?", n), py.mul(24, n), "moles", d, ["V = n x 24"]);
        }
        return new Problem(py.fmt("At room temperature one mole of gas occupies 24 litres.\nHow many moles are in %d litres of gas ?", py.mul(24, n)), n, "moles", d, ["n = V / 24"]);
    }
    if (mode === "yield") {
        theory = py.mul(py.random.randint(2, 40), 5);
        pct = py.random.choice([20, 25, 40, 50, 60, 75, 80, 90]);
        return new Problem(py.fmt("A reaction should produce %d g but only gives %s g.\nWhat is the percentage yield ?", [theory, _fmt(py.div(py.mul(theory, pct), 100.0))], true), pct, "moles", d, ["yield % = actual / theoretical x 100"]);
    }
    // empirical formula of a hydrocarbon from its carbon mass percentage
    while (true) {
        [x, y] = [py.random.randint(1, 4), py.random.randint(1, 10)];
        if (py.eq(py.math.gcd(x, y), 1) && py.le(y, py.add(py.mul(2, x), 2))) {
            break;
        }
    }
    pct = py.div(py.mul(1200.0, x), py.add(py.mul(12, x), y));
    return new Problem(py.fmt("A hydrocarbon is %.1f%% carbon by mass  (C = 12, H = 1).\nIts empirical formula is  C_x H_y.   Find  x + y.", pct), py.add(x, y), "moles", d, ["assume 100 g, convert each to moles, then divide by the smaller"]);
}

// ==================================================================
//  ANALYSIS FAMILY
// ==================================================================
function g_functions(d) {
    let _, a, ans, ask, b, c, cut, deg, easy, f, fk, fs, g, gk, h, hard, help_, hi_p, inner_f, k, lo_p, mid, mode, n, num, op, p, pool, r, r1, r2, t, test, v, x, x0, y0;
    easy = ["eval", "comp", "ops"];
    mid = ["inv", "piece", "iterate", "comp", "ops"];
    hard = ["domain", "range", "comp3", "invquad", "solvefx", "opsdiv", "piece"];
    pool = py.lt(d, 5) ? easy : py.lt(d, 9) ? py.add(easy, mid) : py.add(mid, hard);
    mode = py.random.choice(pool);
    deg = py.lt(d, 3) ? 1 : py.lt(d, 9) ? 2 : 3;
    help_ = py.lt(d, 12);
    function rp(top = deg, lo = -6, hi = 7) {
        return P_rand(py.random.randint(1, py.max(1, top)), lo, hi);
    }
    if (mode === "eval") {
        [f, k] = [rp(), _nz(-5, 6)];
        return new Problem(py.fmt("f(x) = %s\nFind  f(%d).", [P_str(f), k], true), P_ev(f, k), "functions", d);
    }
    if (py.contains(["comp", "ops", "opsdiv"], mode)) {
        for (_ of py.range(300)) {
            [f, g, k] = [rp(py.min(deg, 2), -5, 6), rp(py.min(deg, 2), -5, 6), _nz(-3, 4)];
            [fk, gk] = [P_ev(f, k), P_ev(g, k)];
            if (mode === "comp") {
                inner_f = py.random.random() < 0.5;
                ans = py.bool(inner_f) ? P_ev(g, fk) : P_ev(f, gk);
                ask = py.mod(py.bool(inner_f) ? "g(f(%d))" : "f(g(%d))", k);
            } else if (mode === "ops") {
                op = py.random.choice(["+", "-", ""]);
                ans = op === "+" ? py.add(fk, gk) : op === "-" ? py.sub(fk, gk) : py.mul(fk, gk);
                ask = py.bool(op) ? py.fmt("(f %s g)(%d)", [op, k], true) : py.fmt("(f g)(%d)", k);
            } else {
                if (py.eq(gk, 0) || py.bool(py.mod(fk, gk))) {
                    continue;
                }
                [ans, ask] = [py.floordiv(fk, gk), py.fmt("(f / g)(%d)", k)];
            }
            if (py.le(py.abs(ans), 3000)) {
                break;
            }
        }
        return new Problem(py.fmt("f(x) = %s,   g(x) = %s\nFind  %s.", [P_str(f), P_str(g), ask], true), ans, "functions", d, py.bool(help_) && mode === "comp" ? ["work from the inside out"] : null);
    }
    if (mode === "comp3") {
        fs = py.range(3).map((_) => P_rand(1, -4, 5));
        k = _nz(-3, 4);
        v = k;
        for (p of py.reversed(fs)) {
            v = P_ev(p, v);
        }
        return new Problem(py.fmt("f(x) = %s,   g(x) = %s,   h(x) = %s\nFind  f(g(h(%d))).", [P_str(py.get(fs, 0)), P_str(py.get(fs, 1)), P_str(py.get(fs, 2)), k], true), v, "functions", d, py.bool(help_) ? ["work from the inside out"] : null);
    }
    if (mode === "iterate") {
        f = [_nz(-5, 6), py.random.choice([2, 3, -2])];
        [n, k] = [py.random.randint(2, 3), _nz(-4, 5)];
        v = k;
        for (_ of py.range(n)) {
            v = P_ev(f, v);
        }
        return new Problem(py.fmt("f(x) = %s\nFind  %s.", [P_str(f), py.add(py.add(py.mul("f(", n), py.str(k)), py.mul(")", n))], true), v, "functions", d);
    }
    if (mode === "inv") {
        [a, b, x0] = [_nz(-6, 7), _nz(-10, 12), _nz(-6, 9)];
        y0 = py.add(py.mul(a, x0), b);
        return new Problem(py.fmt("f(x) = %s\nFind  f inverse of %d.", [P_str([b, a]), y0], true), x0, "functions", d, py.bool(help_) ? [py.fmt("solve f(x) = %d for x", y0)] : null);
    }
    if (mode === "invquad") {
        [a, h, c] = [py.random.randint(1, 3), py.random.randint(-3, 3), _nz(-8, 9)];
        r = py.random.randint(1, 6);
        f = P_add(P_scale(P_mul([py.neg(h), 1], [py.neg(h), 1]), a), [c]);
        return new Problem(py.fmt("f(x) = %s   for x >= %d\nFind  f inverse of %d.", [P_str(f), h, py.add(py.mul(py.mul(a, r), r), c)], true), py.add(h, r), "functions", d, py.bool(help_) ? ["complete the square first"] : null);
    }
    if (mode === "solvefx") {
        if (py.random.random() < 0.5) {
            [a, b] = [_nz(-6, 7), _nz(-9, 10)];
            x = _nz(-8, 9);
            return new Problem(py.fmt("f(x) = %s\nFor which x does  f(x) = %d ?", [P_str([b, a]), py.add(py.mul(a, x), b)], true), x, "functions", d);
        }
        [r1, r2] = py.unpack(py.random.sample(py.range(-6, 8), 2), 2);
        t = py.random.randint(-9, 9);
        f = P_add(P_roots([r1, r2], py.random.choice([1, 1, 2, -1])), [t]);
        ask = py.random.choice(["LARGER", "SMALLER"]);
        return new Problem(py.fmt("f(x) = %s\nf(x) = %d has two solutions.  Find the %s.", [P_str(f), t, ask], true), ask === "LARGER" ? py.max(r1, r2) : py.min(r1, r2), "functions", d);
    }
    if (mode === "domain") {
        if (py.random.random() < 0.5) {
            [r1, r2] = py.unpack(py.random.sample(py.range(-7, 8), 2), 2);
            num = P_rand(py.random.randint(0, 1), -5, 6);
            return new Problem(py.fmt("f(x) = (%s) / (%s)\nf is undefined at two values of x.  What is their SUM ?", [P_str(num), P_str(P_roots([r1, r2]))], true), py.add(r1, r2), "functions", d, py.bool(help_) ? ["the bottom cannot be zero"] : null);
        }
        [a, x0] = [py.random.randint(1, 5), py.random.randint(-9, 9)];
        if (py.random.random() < 0.5) {
            return new Problem(py.fmt("f(x) = sqrt(%s)\nWhat is the SMALLEST x in the domain of f ?", P_str([py.mul(py.neg(a), x0), a])), x0, "functions", d, py.bool(help_) ? ["the square root needs a value >= 0"] : null);
        }
        return new Problem(py.fmt("f(x) = sqrt(%s)\nWhat is the LARGEST x in the domain of f ?", P_str([py.mul(a, x0), py.neg(a)])), x0, "functions", d, py.bool(help_) ? ["the square root needs a value >= 0"] : null);
    }
    if (mode === "range") {
        a = _nz(-3, 4);
        [h, k] = [py.random.randint(-6, 6), py.random.randint(-9, 9)];
        f = P_add(P_scale(P_mul([py.neg(h), 1], [py.neg(h), 1]), a), [k]);
        return new Problem(py.fmt("f(x) = %s\nWhat is the %s value of f ?", [P_str(f), py.gt(a, 0) ? "MINIMUM" : "MAXIMUM"], true), k, "functions", d, py.bool(help_) ? ["complete the square"] : null);
    }
    cut = py.random.randint(-2, 5);
    [lo_p, hi_p] = [rp(2, -5, 6), rp(2, -5, 6)];
    test = py.add(cut, py.random.choice([-2, -1, 0, 1, 2]));
    return new Problem(py.fmt("f(x) = %s        for x < %d\nf(x) = %s        for x >= %d\nFind  f(%d).", [P_str(lo_p), cut, P_str(hi_p), cut, test], true), P_ev(py.lt(test, cut) ? lo_p : hi_p, test), "functions", d);
}

// ------------------------------------------------------------------
//  RELATIONS  —  ordered pairs, domain / range, functions vs relations,
//  one-to-one, inverses, composition, properties, equivalence, counting
// ------------------------------------------------------------------
function _pairs(ps) {
    // {(1,4), (2,5)} - no space inside a pair, so wrapping never splits one.
    return py.add(py.add("{", ", ".join(Array.from(py.iter(ps), (p) => py.fmt("(%d,%d)", p)))), "}");
}

function _func_pairs(n, hi, injective = false) {
    // n pairs with distinct x - always a function.
    let xs, ys;
    xs = py.random.sample(py.range(1, py.add(hi, 1)), n);
    if (py.bool(injective)) {
        ys = py.random.sample(py.range(1, py.add(hi, 1)), n);
    } else {
        ys = py.range(n).map((_) => py.random.randint(1, hi));
    }
    return py.list(py.zip(xs, ys));
}

function _non_func_pairs(n, hi) {
    // A relation in which at least one x maps to two different y.
    let ps, x, y, y2;
    ps = _func_pairs(py.max(2, py.sub(n, 1)), hi);
    [x, y] = py.unpack(py.random.choice(ps), 2);
    y2 = py.add(py.mod(y, hi), 1);
    ps.append([x, y2]);
    py.random.shuffle(ps);
    return ps;
}

function _closure(pairs) {
    let add, s;
    s = py.set(pairs);
    while (true) {
        add = py.sub((() => { const __r = []; for (const [a, b] of py.iter(s)) for (const [c, d2] of py.iter(s)) if (py.eq(b, c)) __r.push([a, d2]); return py.set(__r); })(), s);
        if (!py.bool(add)) {
            return s;
        }
        s = py.bitor(s, add);
    }
}

function _rel_props(rel, base) {
    let anti, refl, sym, trans;
    refl = py.all(Array.from(py.iter(base), (a) => py.contains(rel, [a, a])));
    sym = py.all(Array.from(py.iter(rel), ([a, b]) => py.contains(rel, [b, a])));
    trans = py.all((() => { const __r = []; for (const [a, b] of py.iter(rel)) for (const [c, d2] of py.iter(rel)) if (py.eq(b, c)) __r.push(py.contains(rel, [a, d2])); return __r; })());
    anti = py.all(Array.from(py.iter(rel), ([a, b]) => py.eq(a, b) || !py.contains(rel, [b, a])));
    return py.dict({reflexive: refl, symmetric: sym, transitive: trans, antisymmetric: anti});
}

function _graph_eq(func) {
    // A random equation in x and y. func: must y be a function of x?
    let c, h, k, p, up;
    [c, k] = [py.random.randint(1, 9), py.random.randint(2, 6)];
    p = P_rand(py.random.randint(1, 3), -5, 6);
    // positive somewhere
    up = py.gt(py.get(p, -1), 0) ? p : P_scale(p, -1);
    if (py.bool(func)) {
        return py.random.choice([py.fmt("y = %s", P_str(p)), py.fmt("y = sqrt(%s)", P_str([py.random.randint(-9, 9), _nz(-3, 4)])), py.fmt("y = |%s|", P_str(p)), py.fmt("y = %d / (%s)", [k, P_str([py.neg(c), 1])], true), py.fmt("y^3 = %s", P_str(p)), py.fmt("x = %s", P_str([py.random.randint(-9, 9), _nz(-4, 5)], "y")), py.fmt("x = %s", P_str([py.random.randint(-9, 9), 0, 0, _nz(-3, 4)], "y")), py.fmt("y = %d^x", k), py.fmt("%dy = %s", [k, P_str(p)], true)]);
    }
    h = py.random.randint(-5, 5);
    return py.random.choice([py.fmt("y^2 = %s", P_str(up)), py.fmt("x^2 + y^2 = %d", py.mul(k, k)), py.fmt("x = %s", P_str([py.random.randint(-9, 9), py.random.randint(-5, 5), _nz(-3, 4)], "y")), py.fmt("|y| = %s", P_str(up)), py.fmt("x = %d", _nz(-9, 10)), py.fmt("%s/%d + y^2/%d = 1", [py.bool(h) ? py.fmt("(x %s %d)^2", [_sgn(-h), py.abs(h)], true) : "x^2", py.mul(k, k), py.mul(c, c)], true), py.fmt("x^2 - y^2 = %d", _nz(-9, 10)), py.fmt("x = |%s|", P_str([py.random.randint(-6, 6), 1], "y")), py.fmt("y^4 = %s", P_str(up))]);
}

function _equiv_rule() {
    /*
     * A random rule a ~ b. Returns (domain words, rule text, is it an
     * equivalence relation?) - the answer is checked by brute force.
     */
    let dom, f, k, kind, m, pts, refl, rule, sym, trans;
    m = py.random.randint(2, 9);
    k = py.random.randint(1, 5);
    [dom, pts] = ["integers", py.range(-15, 16)];
    kind = py.random.choice(["diff", "sum", "lin", "close", "le", "lt", "prod", "sqsum", "sq", "div", "digit", "abs", "shift", "big"]);
    if (kind === "diff") {
        [rule, f] = [py.fmt("a - b is a multiple of %d", m), (a, b) => py.eq(py.mod(py.sub(a, b), m), 0)];
    } else if (kind === "sum") {
        [rule, f] = [py.fmt("a + b is a multiple of %d", m), (a, b) => py.eq(py.mod(py.add(a, b), m), 0)];
    } else if (kind === "lin") {
        rule = py.fmt("a + %db is a multiple of %d", [k, m], true);
        f = (a, b) => py.eq(py.mod(py.add(a, py.mul(k, b)), m), 0);
    } else if (kind === "close") {
        [rule, f] = [py.fmt("|a - b| <= %d", k), (a, b) => py.le(py.abs(py.sub(a, b)), k)];
    } else if (kind === "le") {
        [rule, f] = [py.fmt("a <= b + %d", k), (a, b) => py.le(a, py.add(b, k))];
    } else if (kind === "lt") {
        [rule, f] = ["a < b", (a, b) => py.lt(a, b)];
    } else if (kind === "prod") {
        if (py.random.random() < 0.5) {
            [dom, pts] = ["non-zero integers", (() => { const __r = []; for (const x of py.range(-15, 16)) if (py.bool(x)) __r.push(x); return __r; })()];
        }
        [rule, f] = ["a b > 0", (a, b) => py.gt(py.mul(a, b), 0)];
    } else if (kind === "sqsum") {
        [rule, f] = ["a^2 + b^2 is even", (a, b) => py.eq(py.mod(py.add(py.mul(a, a), py.mul(b, b)), 2), 0)];
    } else if (kind === "sq") {
        [rule, f] = ["a^2 = b^2", (a, b) => py.eq(py.mul(a, a), py.mul(b, b))];
    } else if (kind === "div") {
        [dom, pts] = ["positive integers", py.range(1, 31)];
        [rule, f] = ["a divides b", (a, b) => py.eq(py.mod(b, a), 0)];
    } else if (kind === "digit") {
        [dom, pts] = ["positive integers", py.range(1, 61)];
        [rule, f] = ["a and b have the same last digit", (a, b) => py.eq(py.mod(a, 10), py.mod(b, 10))];
    } else if (kind === "abs") {
        rule = py.fmt("|a - %d| = |b - %d|", [k, k], true);
        f = (a, b) => py.eq(py.abs(py.sub(a, k)), py.abs(py.sub(b, k)));
    } else if (kind === "shift") {
        rule = py.fmt("a - b = %d or b - a = %d or a = b", [k, k], true);
        f = (a, b) => py.contains([0, k], py.abs(py.sub(a, b)));
    } else {
        [rule, f] = [py.fmt("a + b > %d", k), (a, b) => py.gt(py.add(a, b), k)];
    }
    pts = py.list(pts);
    refl = py.all(Array.from(py.iter(pts), (a) => f(a, a)));
    sym = py.all((() => { const __r = []; for (const a of py.iter(pts)) for (const b of py.iter(pts)) if (py.bool(f(a, b))) __r.push(f(b, a)); return __r; })());
    trans = py.and(refl, () => py.and(sym, () => py.all((() => { const __r = []; for (const a of py.iter(pts)) for (const b of py.iter(pts)) if (py.bool(f(a, b))) for (const c of py.iter(pts)) if (py.bool(f(b, c))) __r.push(f(a, c)); return __r; })())));
    return [dom, rule, py.and(refl, () => py.and(sym, () => trans))];
}

function g_relations(d) {
    let R, S, a, allp, b, bad, base, call, chain, comp, depth, dom, e, easy, hard, help_, hi, i, inj, is_fn, j, k, kind, m, mid, mode, n, odd, ok, opts, others, pool, prop, ps, q, r, rel, rng, rule, size, spare, top, vals, want_fn, x, xs, y, ys;
    easy = ["isfunc", "domain", "range", "inverse"];
    mid = ["pickfunc", "evalset", "onetoone", "graph"];
    hard = ["props", "count", "equiv", "compose", "pickfunc", "graph"];
    pool = py.lt(d, 5) ? easy : py.lt(d, 9) ? py.add(easy, mid) : py.add(mid, hard);
    mode = py.random.choice(pool);
    n = py.add(py.add(3, py.min(4, py.floordiv(d, 3))), py.floordiv(_over(d), 2));
    hi = py.add(5, d);
    help_ = py.lt(d, 8);
    if (mode === "isfunc") {
        is_fn = py.random.random() < 0.5;
        ps = py.bool(is_fn) ? _func_pairs(n, hi) : _non_func_pairs(n, hi);
        return TFP(py.fmt("R = %s\nR is a function.", _pairs(ps)), is_fn, "relations", d, py.bool(help_) ? ["each x may appear only once"] : null);
    }
    if (mode === "domain") {
        xs = py.range(py.add(n, 1)).map((_) => py.random.randint(1, hi));
        ps = py.sorted(py.set(Array.from(py.iter(xs), (x) => [x, py.random.randint(1, hi)])));
        py.random.shuffle(ps);
        return new Problem(py.fmt("R = %s\nHow many elements are in the DOMAIN of R ?", _pairs(ps)), py.len(py.set(Array.from(py.iter(ps), ([x, _]) => x))), "relations", d, py.bool(help_) ? ["the distinct first coordinates"] : null);
    }
    if (mode === "range") {
        ys = py.range(py.add(n, 1)).map((_) => py.random.randint(1, hi));
        ps = py.sorted(py.set(Array.from(py.iter(ys), (y) => [py.random.randint(1, hi), y])));
        py.random.shuffle(ps);
        rng = py.set(Array.from(py.iter(ps), ([_, y]) => y));
        if (py.lt(d, 4)) {
            return new Problem(py.fmt("R = %s\nHow many elements are in the RANGE of R ?", _pairs(ps)), py.len(rng), "relations", d, ["the distinct second coordinates"]);
        }
        return new Problem(py.fmt("R = %s\nWhat is the SUM of the elements in the range of R ?", _pairs(ps)), py.sum(rng), "relations", d, py.bool(help_) ? ["count each range value once"] : null);
    }
    if (mode === "inverse") {
        ps = _func_pairs(n, hi, true);
        [x, y] = py.unpack(py.random.choice(ps), 2);
        return new Problem(py.fmt("R = %s\nThe inverse of R contains  (%d, ?).\nWhat is  ?", [_pairs(ps), y], true), x, "relations", d, py.bool(help_) ? ["swap every pair"] : null);
    }
    if (mode === "pickfunc") {
        k = py.lt(d, 12) ? 3 : 4;
        want_fn = py.random.random() < 0.6;
        odd = py.bool(want_fn) ? _func_pairs(k, 9) : _non_func_pairs(k, 9);
        others = py.range(3).map((_) => py.bool(want_fn) ? _non_func_pairs(k, 9) : _func_pairs(k, 9));
        opts = py.add(others, [odd]);
        py.random.shuffle(opts);
        q = py.bool(want_fn) ? "Which relation IS a function ?" : "Which relation is NOT a function ?";
        return PICK(q, Array.from(py.iter(opts), (o) => _pairs(o)), opts.index(odd), "relations", d);
    }
    if (mode === "evalset") {
        depth = py.lt(d, 12) ? 2 : 3;
        chain = py.random.sample(py.range(1, py.add(hi, 3)), depth + 1);
        ps = py.list(py.zip(chain, py.slice(chain, 1)));
        spare = (() => { const __r = []; for (const v of py.range(1, py.add(hi, 3))) if (!py.contains(chain, v)) __r.push(v); return __r; })();
        for (x of py.iter(py.random.sample(spare, py.min(py.len(spare), py.max(1, py.sub(n, depth)))))) {
            ps.append([x, py.random.randint(1, hi)]);
        }
        py.random.shuffle(ps);
        call = py.add(py.add(py.mul("f(", depth), py.str(py.get(chain, 0))), py.mul(")", depth));
        return new Problem(py.fmt("f = %s\nFind  %s.", [_pairs(ps), call], true), py.get(chain, -1), "relations", d, py.bool(help_) ? ["work from the inside out"] : null);
    }
    if (mode === "onetoone") {
        inj = py.random.random() < 0.5;
        ps = _func_pairs(n, hi, true);
        if (!py.bool(inj)) {
            [i, j] = py.unpack(py.random.sample(py.range(py.len(ps)), 2), 2);
            py.setitem(ps, j, [py.get(py.get(ps, j), 0), py.get(py.get(ps, i), 1)]);
        }
        return TFP(py.fmt("f = %s\nf is one-to-one.", _pairs(ps)), inj, "relations", d, py.bool(help_) ? ["no two x share a y"] : null);
    }
    if (mode === "graph") {
        if (py.ge(d, 10) && py.random.random() < 0.5) {
            bad = _graph_eq(false);
            opts = [bad];
            while (py.len(opts) < 4) {
                e = _graph_eq(true);
                if (!py.contains(opts, e)) {
                    opts.append(e);
                }
            }
            py.random.shuffle(opts);
            return PICK("Which equation does NOT define y as a function of x ?", opts, opts.index(bad), "relations", d);
        }
        ok = py.random.random() < 0.5;
        return TFP(py.fmt("%s\ny is a function of x.", _graph_eq(ok)), ok, "relations", d, py.bool(help_) ? ["vertical line test"] : null);
    }
    if (mode === "props") {
        base = py.list(py.range(1, py.lt(d, 14) ? 4 : 5));
        prop = py.random.choice(["reflexive", "symmetric", "transitive", "antisymmetric"]);
        allp = (() => { const __r = []; for (const a of py.iter(base)) for (const b of py.iter(base)) __r.push([a, b]); return __r; })();
        rel = py.set(py.random.sample(allp, py.random.randint(2, py.len(base) + 2)));
        if (py.random.random() < 0.5) {
            // nudge toward the property
            if (prop === "reflexive") {
                rel = py.bitor(rel, (() => { const __r = []; for (const a of py.iter(base)) __r.push([a, a]); return py.set(__r); })());
            } else if (prop === "symmetric") {
                rel = py.bitor(rel, (() => { const __r = []; for (const [a, b] of py.iter(rel)) __r.push([b, a]); return py.set(__r); })());
            } else if (prop === "transitive") {
                rel = _closure(rel);
            } else {
                rel = (() => { const __r = []; for (const [a, b] of py.iter(rel)) if (py.le(a, b)) __r.push([a, b]); return py.set(__r); })();
            }
        }
        ok = py.get(_rel_props(rel, base), prop);
        return TFP(py.fmt("A = {%s}\nR = %s\nR is %s on A.", [", ".join(py.map(py.str, base)), _pairs(py.sorted(rel)), prop.upper()], true), ok, "relations", d);
    }
    if (mode === "count") {
        kind = py.random.choice(py.add(["rel", "func", "inj", "relab"], py.ge(d, 13) ? ["refl", "sym"] : []));
        if (kind === "rel") {
            m = py.random.choice([2, 3]);
            return new Problem(py.fmt("How many different relations are there on a set with %d elements ?", m), py.pow(2, py.mul(m, m)), "relations", d, ["a relation is any subset of A x A"]);
        }
        if (kind === "func") {
            [m, k] = [py.random.randint(2, 4), py.random.randint(2, 5)];
            return new Problem(py.fmt("|A| = %d,  |B| = %d.\nHow many functions are there from A to B ?", [m, k], true), py.pow(k, m), "relations", d);
        }
        if (kind === "inj") {
            k = py.random.randint(3, 6);
            m = py.random.randint(2, k);
            return new Problem(py.fmt("|A| = %d,  |B| = %d.\nHow many ONE-TO-ONE functions are there from A to B ?", [m, k], true), py.floordiv(py.math.factorial(k), py.math.factorial(py.sub(k, m))), "relations", d);
        }
        if (kind === "relab") {
            [m, k] = py.unpack(py.random.choice([[2, 2], [2, 3], [2, 4], [3, 3], [2, 5]]), 2);
            return new Problem(py.fmt("|A| = %d,  |B| = %d.\nHow many relations are there from A to B ?", [m, k], true), py.pow(2, py.mul(m, k)), "relations", d);
        }
        m = py.random.choice([2, 3]);
        if (kind === "refl") {
            return new Problem(py.fmt("How many REFLEXIVE relations are there on a set with %d elements ?", m), py.pow(2, py.sub(py.mul(m, m), m)), "relations", d);
        }
        return new Problem(py.fmt("How many SYMMETRIC relations are there on a set with %d elements ?", m), py.pow(2, py.floordiv(py.mul(m, py.add(m, 1)), 2)), "relations", d);
    }
    if (mode === "equiv") {
        if (py.random.random() < 0.5) {
            [dom, rule, ok] = py.unpack(_equiv_rule(), 3);
            return TFP(py.fmt("On the %s,\na ~ b  when  %s.\nThis is an EQUIVALENCE relation.", [dom, rule], true), ok, "relations", d, ["reflexive, symmetric AND transitive"]);
        }
        k = py.random.randint(3, 7);
        top = py.random.randint(py.add(k, 5), py.mul(6, k));
        if (py.random.random() < 0.5) {
            return new Problem(py.fmt("On {1, 2, ..., %d},  a ~ b  when  a - b is a multiple of %d.\nHow many equivalence classes are there ?", [top, k], true), k, "relations", d);
        }
        r = py.random.randint(1, k);
        size = py.len(py.range(r, top + 1, k));
        return new Problem(py.fmt("On {1, 2, ..., %d},  a ~ b  when  a - b is a multiple of %d.\nHow many elements are in the class of %d ?", [top, k, r], true), size, "relations", d);
    }
    // compose: S o R  = first R, then S
    vals = py.list(py.range(1, 6));
    R = py.sorted(py.set(py.range(n).map((_) => [py.random.choice(vals), py.random.choice(vals)])));
    S = py.sorted(py.set(py.range(n).map((_) => [py.random.choice(vals), py.random.choice(vals)])));
    comp = (() => { const __r = []; for (const [a, b] of py.iter(R)) for (const [b2, c] of py.iter(S)) if (py.eq(b, b2)) __r.push([a, c]); return py.set(__r); })();
    if (!py.bool(comp)) {
        [a, b] = py.unpack(py.get(R, 0), 2);
        S.append([b, py.random.choice(vals)]);
        S = py.sorted(py.set(S));
        comp = (() => { const __r = []; for (const [a, b] of py.iter(R)) for (const [b2, c] of py.iter(S)) if (py.eq(b, b2)) __r.push([a, c]); return py.set(__r); })();
    }
    return new Problem(py.fmt("R = %s\nS = %s\nHow many pairs are in  S o R ?", [_pairs(R), _pairs(S)], true), py.len(comp), "relations", d, ["(a, c) is in S o R when (a, b) is in R and (b, c) is in S"]);
}

function _pow_pair(cap = py.pow(10, 6), bmax = 9, nmax = 8, nmin = 2) {
    // A random base and exponent with base^n <= cap.
    let b, n;
    while (true) {
        [b, n] = [py.random.randint(2, bmax), py.random.randint(nmin, nmax)];
        if (py.le(py.pow(b, n), cap)) {
            return [b, n];
        }
    }
}

function g_exponential(d) {
    let _, amt, b, easy, f, g, hard, hl, k, left, lhs, m, m1, m2, mid, mode, n, n0, p, pool, q, r, s, step, t, word, x, yrs;
    easy = ["val", "solve", "simplify"];
    mid = ["growth", "root", "negpow", "simplify3"];
    hard = ["halflife", "compound", "equate", "fracpow"];
    pool = py.lt(d, 5) ? easy : py.lt(d, 9) ? py.add(easy, mid) : py.add(mid, hard);
    mode = py.random.choice(pool);
    if (mode === "val") {
        [b, n] = py.unpack(_pow_pair(py.pow(10, py.add(3, py.floordiv(d, 4))), py.add(5, py.floordiv(d, 3))), 2);
        return new Problem(py.fmt("%d raised to the power %d  = ?", [b, n], true), py.pow(b, n), "exponential", d);
    }
    if (mode === "solve") {
        [b, n] = py.unpack(_pow_pair(py.pow(10, 6), 9), 2);
        return new Problem(py.fmt("%d^x = %d\nFind x.", [b, py.pow(b, n)], true), n, "exponential", d);
    }
    if (py.contains(["simplify", "simplify3"], mode)) {
        b = py.random.randint(2, 9);
        [m, n] = [py.random.randint(2, 12), py.random.randint(2, 12)];
        if (mode === "simplify3") {
            p = py.random.randint(1, py.sub(py.add(m, n), 1));
            return new Problem(py.fmt("%d^%d  x  %d^%d  /  %d^%d  =  %d^k\nFind k.", [b, m, b, n, b, p, b], true), py.sub(py.add(m, n), p), "exponential", d, ["add the powers you multiply, subtract the ones you divide"]);
        }
        if (py.random.random() < 0.5) {
            return new Problem(py.fmt("%d^%d  x  %d^%d  =  %d^k\nFind k.", [b, m, b, n, b], true), py.add(m, n), "exponential", d, ["a^m x a^n = a^(m+n)"]);
        }
        if (py.random.random() < 0.5) {
            return new Problem(py.fmt("(%d^%d)^%d  =  %d^k\nFind k.", [b, m, n, b], true), py.mul(m, n), "exponential", d, ["(a^m)^n = a^(mn)"]);
        }
        m = py.iadd(m, n);
        return new Problem(py.fmt("%d^%d  /  %d^%d  =  %d^k\nFind k.", [b, m, b, n, b], true), py.sub(m, n), "exponential", d, ["a^m / a^n = a^(m-n)"]);
    }
    if (mode === "negpow") {
        [b, n] = py.unpack(_pow_pair(py.pow(10, 5), 9, 5, 1), 2);
        return new Problem(py.fmt("%d^(-%d)  =  1 / k\nFind k.", [b, n], true), py.pow(b, n), "exponential", d, ["a^-n = 1 / a^n"]);
    }
    if (mode === "fracpow") {
        q = py.random.choice([2, 3, 4]);
        p = py.random.choice((() => { const __r = []; for (const k of py.range(1, 6)) if (py.eq(py.math.gcd(k, q), 1) && py.ne(k, q)) __r.push(k); return __r; })());
        r = py.random.randint(2, py.eq(q, 2) ? 6 : py.eq(q, 3) ? 4 : 3);
        if (py.gt(py.pow(r, p), 5000)) {
            p = 1;
        }
        return new Problem(py.fmt("Find  %d^(%d/%d).", [py.pow(r, q), p, q], true), py.pow(r, p), "exponential", d, ["root first, then the power"]);
    }
    if (mode === "growth") {
        n0 = py.random.randint(3, 200);
        [f, word] = py.unpack(py.random.choice([[2, "doubles"], [3, "triples"], [2, "doubles"], [4, "quadruples"]]), 2);
        step = py.random.randint(1, 5);
        t = py.mul(step, py.random.randint(2, py.eq(f, 2) ? 6 : 4));
        return new Problem(py.fmt("A population of %d %s every %s.\nWhat is the population after %d hours ?", [n0, word, step === 1 ? "hour" : py.fmt("%d hours", step), t], true), py.mul(n0, py.pow(f, py.floordiv(t, step))), "exponential", d, [py.fmt("N = N0 x %d^(t / %d)", [f, step], true)]);
    }
    if (mode === "halflife") {
        [left, k] = [py.random.randint(3, 60), py.random.randint(2, 5)];
        hl = py.random.randint(2, 12);
        return new Problem(py.fmt("A sample of %d g has a half-life of %d years.\nHow many grams remain after %d years ?", [py.mul(left, py.pow(2, k)), hl, py.mul(hl, k)], true), left, "exponential", d, ["halve it once per half-life"]);
    }
    if (mode === "compound") {
        for (_ of py.range(200)) {
            p = py.mul(py.random.randint(1, 20), 100);
            r = py.random.choice([5, 10, 20, 25, 50]);
            yrs = py.random.randint(1, 3);
            amt = py.mul(new Fraction(p), py.pow(new Fraction(py.add(100, r), 100), yrs));
            if (py.eq(amt.denominator, 1)) {
                break;
            }
        }
        return new Problem(py.fmt("%d is invested at %d%% interest, compounded yearly.\nWhat is the value after %d years ?", [p, r, yrs], true), _q(amt), "exponential", d, ["multiply by (1 + r) each year"]);
    }
    if (mode === "equate") {
        // (g^m1)^(x + s) = (g^m2)^t   ->   m1 (x + s) = m2 t
        let __brk5 = false;
        for (_ of py.range(200)) {
            g = py.random.choice([2, 3, 5]);
            [m1, m2] = py.unpack(py.random.sample([1, 2, 3, 4], 2), 2);
            [x, s] = [_nz(-6, 7), py.random.randint(-4, 4)];
            if (py.eq(py.mod(py.mul(m1, py.add(x, s)), m2), 0) && py.gt(py.floordiv(py.mul(m1, py.add(x, s)), m2), 0)) {
                __brk5 = true;
                break;
            }
        }
        if (!__brk5) {
            [g, m1, m2, x, s] = [2, 1, 2, 4, 0];
        }
        t = py.floordiv(py.mul(m1, py.add(x, s)), m2);
        lhs = py.bool(s) ? py.fmt("%d^(%s)", [py.pow(g, m1), P_str([s, 1])], true) : py.fmt("%d^x", py.pow(g, m1));
        return new Problem(py.fmt("%s = %d^%d\nFind x.", [lhs, py.pow(g, m2), t], true), x, "exponential", d, [py.fmt("write both sides as powers of %d", g)]);
    }
    p = py.random.randint(2, py.add(12, py.floordiv(d, 2)));
    return new Problem(py.fmt("The cube root of %d  = ?", py.pow(p, 3)), p, "exponential", d);
}

function g_logarithm(d) {
    let _, a, arg, b, c, cap, e, easy, g, hard, k, m, mid, mode, n, pool, x, x0;
    easy = ["basic", "ten", "sum", "inverse"];
    mid = ["power", "solve", "diff", "combine"];
    hard = ["changebase", "combine", "logeq", "ph", "nested"];
    pool = py.lt(d, 5) ? easy : py.lt(d, 9) ? py.add(easy, mid) : py.add(mid, hard);
    mode = py.random.choice(pool);
    b = py.random.randint(2, py.ge(d, 5) ? 10 : 5);
    if (mode === "basic") {
        [_, n] = py.unpack(_pow_pair(py.pow(10, 6), 9, 6, 1), 2);
        n = py.min(n, py.int(py.math.log(py.pow(10, 6), b)));
        return new Problem(py.fmt("log base %d of %d  = ?", [b, py.pow(b, n)], true), n, "logarithm", d, ["log_b(b^n) = n"]);
    }
    if (mode === "ten") {
        k = py.random.randint(-4, 8);
        arg = k >= 0 ? py.fmt("%d", py.pow(10, k)) : py.add(py.add("0.", py.mul("0", -k - 1)), "1");
        return new Problem(py.fmt("log base 10 of %s  = ?", arg), k, "logarithm", d);
    }
    if (mode === "inverse") {
        n = py.random.randint(1, b > 5 ? 4 : 6);
        return new Problem(py.fmt("log base %d of x = %d\nFind x.", [b, n], true), py.pow(b, n), "logarithm", d, ["rewrite as a power"]);
    }
    if (py.contains(["sum", "diff", "combine", "power"], mode)) {
        b = py.random.randint(2, 6);
        cap = py.int(py.math.log(py.pow(10, 5), b));
        [a, c, e] = py.unpack(py.range(3).map((_) => py.random.randint(1, py.floordiv(cap, 2))), 3);
        if (mode === "sum") {
            return new Problem(py.fmt("log base %d of %d  +  log base %d of %d  = ?", [b, py.pow(b, a), b, py.pow(b, c)], true), py.add(a, c), "logarithm", d, ["log(x) + log(y) = log(xy)"]);
        }
        if (mode === "diff") {
            a = py.lt(c, cap) ? py.add(c, py.random.randint(1, py.sub(cap, c))) : c;
            return new Problem(py.fmt("log base %d of %d  -  log base %d of %d  = ?", [b, py.pow(b, a), b, py.pow(b, c)], true), py.sub(a, c), "logarithm", d, ["log(x) - log(y) = log(x/y)"]);
        }
        if (mode === "power") {
            k = py.random.randint(2, 6);
            return new Problem(py.fmt("%d x log base %d of %d  = ?", [k, b, py.pow(b, a)], true), py.mul(k, a), "logarithm", d, ["k log(x) = log(x^k)"]);
        }
        return new Problem(py.fmt("log base %d of %d  +  log base %d of %d  -  log base %d of %d  = ?", [b, py.pow(b, a), b, py.pow(b, c), b, py.pow(b, e)], true), py.sub(py.add(a, c), e), "logarithm", d, ["combine into a single logarithm"]);
    }
    if (mode === "solve") {
        x0 = py.random.randint(2, 30);
        k = py.random.randint(2, 4);
        return new Problem(py.fmt("log(x) + log(%d) = log(%d)\nFind x.", [k, py.mul(k, x0)], true), x0, "logarithm", d, ["log(a) + log(b) = log(ab)"]);
    }
    if (mode === "changebase") {
        g = py.random.choice([2, 3, 5]);
        m = py.random.randint(2, py.eq(g, 2) ? 3 : 2);
        n = py.random.randint(1, py.eq(g, 2) ? 9 : 5);
        return new Problem(py.fmt("log base %d of %d  =  k / %d\nFind k.", [py.pow(g, m), py.pow(g, n), m], true), n, "logarithm", d, ["log_(b^m)(x) = log_b(x) / m"]);
    }
    if (mode === "logeq") {
        b = py.random.randint(2, 6);
        n = py.random.randint(1, b <= 3 ? 4 : 3);
        [a, x] = [_nz(-4, 5), _nz(-9, 10)];
        c = py.sub(py.pow(b, n), py.mul(a, x));
        return new Problem(py.fmt("log base %d of (%s) = %d\nFind x.", [b, P_str([c, a]), n], true), x, "logarithm", d, ["rewrite in exponential form"]);
    }
    if (mode === "nested") {
        b = py.random.randint(2, 3);
        n = py.random.randint(1, b === 2 ? 3 : 2);
        return new Problem(py.fmt("log base %d of ( log base %d of %d )  = ?", [b, b, py.pow(b, py.pow(b, n))], true), n, "logarithm", d, ["work from the inside out"]);
    }
    k = py.random.randint(1, 14);
    if (py.random.random() < 0.5) {
        return new Problem(py.fmt("pH = -log base 10 of the hydrogen ion concentration.\nA solution has concentration 10^(-%d) mol/L.\nFind its pH.", k), k, "logarithm", d);
    }
    return new Problem(py.fmt("pH = -log base 10 of the hydrogen ion concentration.\nA solution has pH %d.  Its concentration is 10^(k) mol/L.\nFind k.", k), -k, "logarithm", d);
}

function g_limits(d) {
    let _, a, ans, b, bot, c, den, easy, h, hard, help_, hi_p, inner, k, left, lo_p, m, mid, mode, n, num, p, pool, r, t, top, x0;
    easy = ["poly", "factor"];
    mid = ["factor", "inf", "std", "conj"];
    hard = ["factor", "inf", "std2", "sided", "seq", "elim", "lhop"];
    pool = py.lt(d, 5) ? easy : py.lt(d, 9) ? py.add(easy, mid) : py.add(mid, hard);
    mode = py.random.choice(pool);
    help_ = py.lt(d, 12);
    if (mode === "poly") {
        p = P_rand(py.random.randint(2, 3), -6, 7);
        k = _nz(-4, 5);
        return new Problem(py.fmt("lim  as x -> %d   of   (%s)   = ?", [k, P_str(p)], true), P_ev(p, k), "limits", d, ["polynomials are continuous - substitute"]);
    }
    if (mode === "factor") {
        // (x - r) hides in the top and the bottom; cancel it, then substitute
        let __brk6 = false;
        for (_ of py.range(300)) {
            r = _nz(-5, 6);
            top = P_rand(py.lt(d, 9) ? 1 : py.random.randint(1, 2), -5, 6);
            bot = py.lt(d, 5) ? [1] : P_rand(1, -4, 5);
            [t, b] = [P_ev(top, r), P_ev(bot, r)];
            if (py.ne(b, 0) && py.eq(py.mod(t, b), 0) && py.ne(t, 0) && py.ne(top, bot)) {
                __brk6 = true;
                break;
            }
        }
        if (!__brk6) {
            [bot, b] = [[1], 1];
        }
        [num, den] = [P_mul([py.neg(r), 1], top), P_mul([py.neg(r), 1], bot)];
        return new Problem(py.fmt("lim  as x -> %d   of   (%s) / (%s)   = ?", [r, P_str(num), P_str(den)], true), py.floordiv(t, b), "limits", d, py.bool(help_) ? [py.fmt("factor out (x %s %d) and cancel", [_sgn(py.neg(r)), py.abs(r)], true)] : null);
    }
    if (mode === "inf") {
        n = py.random.randint(1, 3);
        bot = P_rand(n, -6, 7);
        if (py.random.random() < 0.25) {
            top = n > 1 ? P_rand(py.random.randint(0, n - 1), -9, 10) : [_nz(-9, 10)];
            ans = 0;
        } else {
            ans = _nz(-6, 7);
            top = P_rand(n, -8, 9);
            py.setitem(top, -1, py.mul(ans, py.get(bot, -1)));
        }
        return new Problem(py.fmt("lim  as x -> infinity   of\n(%s) / (%s)   = ?", [P_str(top), P_str(bot)], true), ans, "limits", d, py.bool(help_) ? ["compare the highest powers"] : null);
    }
    if (mode === "conj") {
        b = py.random.randint(2, 9);
        h = py.random.randint(-5, 6);
        c = py.mul(py.mul(2, b), _nz(-3, 4));
        x0 = py.sub(py.mul(b, b), h);
        return new Problem(py.fmt("lim  as x -> %d   of\n%s   = ?", [x0, py.fmt("%s(sqrt(%s) - %d) / (%s)", [py.eq(c, 1) ? "" : py.eq(c, -1) ? "-" : c, P_str([h, 1]), b, P_str([py.neg(x0), 1])], true)], true), py.floordiv(c, py.mul(2, b)), "limits", d, py.bool(help_) ? ["multiply top and bottom by the conjugate"] : null);
    }
    if (py.contains(["std", "std2"], mode)) {
        return _std_limit(d, mode === "std2");
    }
    if (mode === "sided") {
        c = py.random.randint(-3, 4);
        lo_p = P_rand(py.random.randint(1, 2), -5, 6);
        hi_p = P_rand(py.random.randint(1, 2), -5, 6);
        left = py.random.random() < 0.5;
        return new Problem(py.fmt("f(x) = %s        for x < %d\nf(x) = %s        for x >= %d\nFind the %s-hand limit as x -> %d.", [P_str(lo_p), c, P_str(hi_p), c, py.bool(left) ? "LEFT" : "RIGHT", c], true), P_ev(py.bool(left) ? lo_p : hi_p, c), "limits", d, py.bool(help_) ? [py.fmt("approach from %s only", py.bool(left) ? "below" : "above")] : null);
    }
    if (mode === "seq") {
        k = py.random.randint(1, 3);
        bot = P_rand(k, -6, 7);
        ans = _nz(-6, 7);
        top = P_rand(k, -8, 9);
        py.setitem(top, -1, py.mul(ans, py.get(bot, -1)));
        return new Problem(py.fmt("A sequence has nth term\n(%s) / (%s).\nWhat does it approach as n grows without bound ?", [P_str(top, "n"), P_str(bot, "n")], true), ans, "limits", d, py.bool(help_) ? ["divide top and bottom by the highest power of n"] : null);
    }
    if (mode === "elim") {
        [a, b] = [_nz(-4, 5), py.random.randint(1, 5)];
        inner = py.ne(py.abs(a), 1) ? py.fmt("1 %s %d/n", [py.gt(a, 0) ? "+" : "-", py.abs(a)], true) : py.fmt("1 %s 1/n", py.gt(a, 0) ? "+" : "-");
        return new Problem(py.fmt("lim  as n -> infinity   of   (%s)^(%s)\nequals  e^k.   Find k.", [inner, _ax(b, "n")], true), py.mul(a, b), "limits", d, py.bool(help_) ? ["(1 + a/n)^n -> e^a"] : null);
    }
    // lhop: (e^(ax) - 1 - ax) / (m x^2) -> a^2 / (2m)
    let __brk7 = false;
    for (_ of py.range(200)) {
        [a, m] = [_nz(-4, 5), py.random.randint(1, 4)];
        c = py.random.randint(1, 4);
        if (py.eq(py.mod(py.mul(py.mul(c, a), a), py.mul(2, m)), 0)) {
            __brk7 = true;
            break;
        }
    }
    if (!__brk7) {
        [a, m, c] = [2, 1, 1];
    }
    num = py.fmt("%s(%s - 1 %s)", [py.eq(c, 1) ? "" : c, _e(a), py.gt(a, 0) ? py.add("- ", _ax(a)) : py.add("+ ", _ax(py.neg(a)))], true);
    return new Problem(py.fmt("lim  as x -> 0   of   %s / %s   = ?", [num, _br(_sum([[m, "x^2"]]))], true), py.floordiv(py.mul(py.mul(c, a), a), py.mul(2, m)), "limits", d, py.bool(help_) ? ["L'Hopital twice, or the series of e^x"] : null);
}

// small-x behaviour of each building block: atom(ax) ~ a x
_ATOMS1 = ["sin(%s)", "tan(%s)", "(e^(%s) - 1)", "ln(1 + %s)", "arcsin(%s)"];

function _scaled(c, atom) {
    // 2 x 'sin(3x)' -> '2 sin(3x)';  2 x '(e^x - 1)' -> '2(e^x - 1)'.
    if (py.eq(c, 1)) {
        return atom;
    }
    return py.mod(py.get(atom, 0) === "(" ? "%d%s" : "%d %s", [c, atom]);
}

function _br(s) {
    // Bracket anything but a bare x or a single function call.
    if (s === "x" || py.get(s, 0).isalpha() && s.endswith(")") && py.eq(s.count("("), 1)) {
        return s;
    }
    return py.fmt("(%s)", s);
}

function _std_limit(d, hard) {
    // Standard small-x limits, built from interchangeable atoms.
    let _, a, a1, a2, b, bot, c1, c2, k_bot, k_top, m, top, val;
    for (_ of py.range(400)) {
        if (!py.bool(hard)) {
            [a1, a2] = [py.random.randint(1, 9), py.random.randint(1, 9)];
            [c1, c2] = [py.random.randint(1, 4), py.random.randint(1, 4)];
            val = new Fraction(py.mul(c1, a1), py.mul(c2, a2));
            if (py.ne(val.denominator, 1)) {
                continue;
            }
            top = _scaled(c1, py.mod(py.random.choice(_ATOMS1), _ax(a1)));
            if (py.random.random() < 0.3) {
                bot = _ax(py.mul(c2, a2));
            } else {
                bot = _scaled(c2, py.mod(py.random.choice(_ATOMS1), _ax(a2)));
            }
            return new Problem(py.fmt("lim  as x -> 0   of   %s / %s   = ?", [_br(top), _br(bot)], true), _q(val), "limits", d, py.lt(d, 12) ? ["near 0, sin(ax), tan(ax), e^(ax) - 1 and ln(1 + ax) all behave like ax"] : null);
        }
        // second order: 1 - cos(ax) ~ a^2 x^2 / 2, or a product of two atoms
        if (py.random.random() < 0.5) {
            a = py.random.randint(1, 8);
            [top, k_top] = [py.fmt("1 - cos(%s)", _ax(a)), new Fraction(py.mul(a, a), 2)];
        } else {
            [a, b] = [py.random.randint(1, 6), py.random.randint(1, 6)];
            top = py.fmt("%s %s", [py.mod(py.random.choice(_ATOMS1), _ax(a)), py.mod(py.random.choice(_ATOMS1), _ax(b))], true);
            k_top = new Fraction(py.mul(a, b));
        }
        if (py.random.random() < 0.5) {
            m = py.random.randint(1, 6);
            [bot, k_bot] = [_sum([[m, "x^2"]]), m];
        } else {
            b = py.random.randint(1, 6);
            bot = py.add("x ", py.mod(py.random.choice(_ATOMS1), _ax(b)));
            k_bot = b;
        }
        val = py.div(k_top, k_bot);
        if (py.eq(val.denominator, 1) && py.ne(val, 0)) {
            return new Problem(py.fmt("lim  as x -> 0   of   (%s) / (%s)   = ?", [top, bot], true), _q(val), "limits", d, py.lt(d, 12) ? ["1 - cos(ax) behaves like (ax)^2 / 2"] : null);
        }
    }
    return new Problem("lim  as x -> 0   of   sin(6x) / (2x)   = ?", 3, "limits", d);
}

function g_continuity(d) {
    let a, ask, b, c, cont, den, gap, help_, hi_p, lo_p, m, mode, num, p, pool, q, r, roots;
    pool = ["find_a", "tf", "jump"];
    if (py.ge(d, 9)) {
        pool = py.iadd(pool, ["two_unknown", "diffable", "removable", "count"]);
    }
    mode = py.random.choice(pool);
    c = py.random.randint(-3, 5);
    help_ = py.lt(d, 12);
    lo_p = P_rand(py.random.randint(1, 2), -5, 6);
    if (mode === "find_a") {
        hi_p = P_rand(py.random.randint(1, 2), -5, 6);
        a = py.sub(P_ev(lo_p, c), P_ev(hi_p, c));
        return new Problem(py.fmt("f(x) = %s        for x < %d\nf(x) = %s + a    for x >= %d\nFind a so that f is continuous at x = %d.", [P_str(lo_p), c, P_str(hi_p), c, c], true), a, "continuity", d, py.bool(help_) ? [py.fmt("match the two sides at x = %d", c)] : null);
    }
    if (mode === "two_unknown") {
        m = _nz(-5, 6);
        return new Problem(py.fmt("f(x) = %s        for x < %d\nf(x) = %s + b    for x >= %d\nFind b so that f is continuous at x = %d.", [P_str(lo_p), c, _ax(m), c, c], true), py.sub(P_ev(lo_p, c), py.mul(m, c)), "continuity", d, py.bool(help_) ? [py.fmt("set the two expressions equal at x = %d", c)] : null);
    }
    if (mode === "diffable") {
        p = P_rand(py.random.randint(2, 3), -4, 5);
        a = P_ev(P_der(p), c);
        b = py.sub(P_ev(p, c), py.mul(a, c));
        ask = py.random.choice(["a", "b"]);
        return new Problem(py.fmt("f(x) = %s        for x < %d\nf(x) = ax + b      for x >= %d\nf is DIFFERENTIABLE at x = %d.   Find %s.", [P_str(p), c, c, c, ask], true), ask === "a" ? a : b, "continuity", d, py.bool(help_) ? ["values AND gradients must match"] : null);
    }
    if (mode === "removable") {
        r = _nz(-5, 6);
        q = P_rand(py.random.randint(1, 2), -5, 6);
        return new Problem(py.fmt("f(x) = (%s) / (%s)   for x not equal to %d.\nWhat value at x = %d makes f continuous ?", [P_str(P_mul([py.neg(r), 1], q)), P_str([py.neg(r), 1]), r, r], true), P_ev(q, r), "continuity", d, py.bool(help_) ? ["cancel the common factor"] : null);
    }
    if (mode === "count") {
        roots = py.random.sample(py.range(-5, 6), py.random.randint(2, 3));
        den = P_roots(roots);
        if (py.ge(d, 12) && py.random.random() < 0.5) {
            // no real roots
            den = P_mul(den, [py.random.randint(1, 9), 0, 1]);
        }
        num = P_rand(py.random.randint(1, 2), -5, 6);
        return new Problem(py.fmt("f(x) = (%s) / (%s)\nAt how many real values of x is f NOT continuous ?", [P_str(num), P_str(den)], true), py.len(roots), "continuity", d, py.bool(help_) ? ["find where the bottom is zero"] : null);
    }
    hi_p = P_rand(py.random.randint(1, 2), -5, 6);
    gap = py.sub(P_ev(lo_p, c), P_ev(hi_p, c));
    if (mode === "tf") {
        cont = py.random.random() < 0.5;
        hi_p = P_add(hi_p, [py.bool(cont) ? gap : py.add(gap, _nz(-4, 5))]);
        return TFP(py.fmt("Is f continuous at x = %d ?", c), cont, "continuity", d, [py.fmt("f(x) = %s    for x < %d", [P_str(lo_p), c], true), py.fmt("f(x) = %s    for x >= %d", [P_str(hi_p), c], true)]);
    }
    if (py.eq(gap, 0)) {
        hi_p = P_add(hi_p, [_nz(-6, 7)]);
        gap = py.sub(P_ev(lo_p, c), P_ev(hi_p, c));
    }
    return new Problem(py.fmt("f(x) = %s        for x < %d\nf(x) = %s        for x >= %d\nWhat is the SIZE of the jump at x = %d ?", [P_str(lo_p), c, P_str(hi_p), c, c], true), py.abs(gap), "continuity", d);
}

// ------------------------------------------------------------------
//  differentiation: random pieces that are exact at the chosen point
// ------------------------------------------------------------------
_AT_ZERO = ["exp", "sin", "cos", "ln", "pexp", "psin", "pcos"];
_RULE = py.dict({linpow: "chain rule", exp: "chain rule", sin: "chain rule", cos: "chain rule", ln: "chain rule", sqrt: "chain rule", pprod: "product rule", pexp: "product rule", psin: "product rule", pcos: "product rule", quot: "quotient rule"});

function _dpiece(kind, x0, d) {
    /*
     * One random differentiable piece, exact at x0.
     * Returns (text, f(x0), f'(x0), f''(x0)). _AT_ZERO kinds need x0 = 0.
     *
     */
    let D, _, a, aa, b, bb, body, c, cc, ee, lin, n, num, p, pq, q, s, u;
    c = py.random.choice([1, 1, 2, 3, 4, -1, -2, -3]);
    a = py.random.randint(1, py.lt(d, 12) ? 3 : 4);
    if (kind === "linpow") {
        a = _nz(-3, 4);
        n = py.random.randint(2, py.lt(d, 9) ? 3 : 4);
        [u, b] = [1, 1];
        for (_ of py.range(50)) {
            u = _nz(-3, 4);
            b = py.sub(u, py.mul(a, x0));
            if (py.ne(b, 0)) {
                break;
            }
        }
        body = py.fmt("(%s)^%d", [P_str([b, a]), n], true);
        return [_sum([[c, body]]), py.mul(c, py.pow(u, n)), py.mul(py.mul(py.mul(c, n), a), py.pow(u, n - 1)), py.mul(py.mul(py.mul(py.mul(py.mul(c, n), n - 1), a), a), py.pow(u, n - 2))];
    }
    if (kind === "pprod") {
        p = P_rand(1, -5, 6);
        q = P_rand(py.random.randint(1, 2), -5, 6);
        pq = P_mul(p, q);
        return [py.fmt("(%s)(%s)", [P_str(p), P_str(q)], true), P_ev(pq, x0), P_ev(P_der(pq), x0), P_ev(P_der(P_der(pq)), x0)];
    }
    if (kind === "exp") {
        a = _nz(-3, 4);
        return [_sum([[c, _e(a)]]), c, py.mul(c, a), py.mul(py.mul(c, a), a)];
    }
    if (kind === "sin") {
        return [_sum([[c, _trig("sin", a)]]), 0, py.mul(c, a), 0];
    }
    if (kind === "cos") {
        return [_sum([[c, _trig("cos", a)]]), c, 0, py.mul(py.mul(py.neg(c), a), a)];
    }
    if (kind === "ln") {
        return [_sum([[c, py.fmt("ln(%s)", P_str([1, a]))]]), 0, py.mul(c, a), py.mul(py.mul(py.neg(c), a), a)];
    }
    if (py.contains(["pexp", "psin", "pcos"], kind)) {
        [p, q] = [_nz(-4, 5), _nz(-5, 6)];
        lin = py.fmt("(%s)", P_str([q, p]));
        if (kind === "pexp") {
            a = _nz(-3, 4);
            return [py.add(lin, _e(a)), q, py.add(p, py.mul(a, q)), py.add(py.mul(py.mul(2, a), p), py.mul(py.mul(a, a), q))];
        }
        if (kind === "psin") {
            return [py.add(py.add(lin, " "), _trig("sin", a)), 0, py.mul(a, q), py.mul(py.mul(2, a), p)];
        }
        return [py.add(py.add(lin, " "), _trig("cos", a)), q, p, py.mul(py.mul(py.neg(a), a), q)];
    }
    if (kind === "quot") {
        // (ax + b) / (cx + e):  f' = (ae - bc) / (cx + e)^2
        for (_ of py.range(400)) {
            D = py.random.choice([1, -1, 2, -2]);
            cc = py.random.choice([1, 2, -1]);
            ee = py.sub(D, py.mul(cc, x0));
            [aa, bb] = [_nz(-5, 6), py.random.randint(-6, 6)];
            num = py.sub(py.mul(aa, ee), py.mul(bb, cc));
            if (py.eq(num, 0) || py.bool(py.mod(py.add(py.mul(aa, x0), bb), D)) || py.bool(py.mod(num, py.mul(D, D))) || py.bool(py.mod(py.mul(py.mul(2, cc), num), py.pow(D, 3)))) {
                continue;
            }
            return [py.fmt("(%s)/(%s)", [P_str([bb, aa]), P_str([ee, cc])], true), py.floordiv(py.add(py.mul(aa, x0), bb), D), py.floordiv(num, py.mul(D, D)), py.floordiv(py.mul(py.mul(-2, cc), num), py.pow(D, 3))];
        }
        kind = "poly";
    }
    if (kind === "sqrt") {
        s = py.random.randint(1, 4);
        b = py.sub(py.mul(s, s), py.mul(a, x0));
        c = py.mul(py.floordiv(py.mul(2, s), py.math.gcd(a, py.mul(2, s))), py.random.choice([1, 2, -1]));
        return [_sum([[c, py.fmt("sqrt(%s)", P_str([b, a]))]]), py.mul(c, s), _q(new Fraction(py.mul(c, a), py.mul(2, s))), null];
    }
    p = P_rand(py.random.randint(2, py.lt(d, 9) ? 3 : 4), -6, 7);
    return [P_str(p), P_ev(p, x0), P_ev(P_der(p), x0), P_ev(P_der(P_der(p)), x0)];
}

function _dfunc(d, n, kinds, second = false) {
    /*
     * A sum of n distinct random pieces.
     * Returns (text, x0, f(x0), f'(x0), f''(x0), rules used).
     *
     */
    let f0, f1, f2, k, picks, rules, t, texts, v0, v1, v2, x0;
    kinds = (() => { const __r = []; for (const k of py.iter(kinds)) if (!(py.bool(second) && k === "sqrt")) __r.push(k); return __r; })();
    picks = py.random.sample(kinds, py.min(n, py.len(kinds)));
    x0 = py.any(Array.from(py.iter(picks), (k) => py.contains(_AT_ZERO, k))) ? 0 : py.random.randint(-2, 3);
    [texts, f0, f1, f2] = [[], 0, 0, 0];
    for (k of py.iter(picks)) {
        [t, v0, v1, v2] = py.unpack(_dpiece(k, x0, d), 4);
        texts.append(t);
        [f0, f1, f2] = [py.add(f0, v0), py.add(f1, v1), py.add(f2, py.or(v2, () => 0))];
    }
    rules = py.sorted(py.set((() => { const __r = []; for (const k of py.iter(picks)) if (py.contains(_RULE, k)) __r.push(py.get(_RULE, k)); return __r; })()));
    return [_join(texts), x0, _q(f0), _q(f1), _q(f2), rules];
}

function g_calculus(d) {
    let _, easy, f0, f1, f2, hard, help_, k, kinds, m, mid, mode, n, pool, rules, txt, x0;
    easy = ["eval", "eval", "power"];
    mid = ["eval", "eval", "second", "tangent", "product"];
    hard = ["eval", "second", "intercept", "stationary", "optimise", "implicit"];
    pool = py.lt(d, 5) ? easy : py.lt(d, 9) ? py.add(easy, mid) : py.add(mid, hard);
    mode = py.random.choice(pool);
    if (py.lt(d, 5)) {
        [kinds, n] = [["poly", "linpow"], 1];
    } else if (py.lt(d, 9)) {
        [kinds, n] = [["poly", "linpow", "exp", "sin", "cos", "ln", "pprod"], 2];
    } else {
        kinds = ["poly", "linpow", "exp", "sin", "cos", "ln", "pprod", "pexp", "psin", "pcos", "quot", "sqrt"];
        n = py.random.choice([2, 2, 3]);
    }
    help_ = py.lt(d, 12);
    function hint(rules) {
        return py.bool(help_) && py.bool(rules) ? [py.add("uses the ", " and ".join(rules))] : py.bool(help_) ? ["differentiate term by term"] : null;
    }
    if (mode === "power") {
        [k, m, x0] = [_nz(-5, 6), py.random.randint(2, 5), _nz(-2, 3)];
        return new Problem(py.fmt("f(x) = %s\nFind  f'(%d).", [_sum([[k, _xpow(m)]]), x0], true), py.mul(py.mul(k, m), py.pow(x0, py.sub(m, 1))), "calculus", d, ["d/dx of a x^n is a n x^(n-1)"]);
    }
    if (mode === "product") {
        [txt, x0, _, f1, _, rules] = py.unpack(_dfunc(d, 1, ["pprod", "pexp", "psin", "pcos"]), 6);
        return new Problem(py.fmt("f(x) = %s\nFind  f'(%d).", [txt, x0], true), f1, "calculus", d, ["product rule:  (uv)' = u'v + uv'"]);
    }
    if (mode === "second") {
        [txt, x0, _, _, f2, rules] = py.unpack(_dfunc(d, py.max(1, py.sub(n, 1)), kinds, true), 6);
        return new Problem(py.fmt("f(x) = %s\nFind  f''(%d).", [txt, x0], true), f2, "calculus", d, hint(rules));
    }
    if (mode === "tangent") {
        [txt, x0, _, f1, _, rules] = py.unpack(_dfunc(d, n, kinds), 6);
        return new Problem(py.fmt("y = %s\nFind the gradient of the tangent at x = %d.", [txt, x0], true), f1, "calculus", d, hint(rules));
    }
    if (mode === "intercept") {
        [txt, x0, f0, f1, _, rules] = py.unpack(_dfunc(d, n, kinds), 6);
        return new Problem(py.fmt("y = %s\nThe tangent at x = %d is  y = mx + c.\nFind c.", [txt, x0], true), py.sub(f0, py.mul(f1, x0)), "calculus", d, py.bool(help_) ? ["m is the gradient there, and the line passes through the curve's point"] : null);
    }
    if (mode === "stationary") {
        return _stationary(d);
    }
    if (mode === "optimise") {
        return _optimise(d);
    }
    if (mode === "implicit") {
        return _implicit(d);
    }
    [txt, x0, _, f1, _, rules] = py.unpack(_dfunc(d, n, kinds), 6);
    return new Problem(py.fmt("f(x) = %s\nFind  f'(%d).", [txt, x0], true), f1, "calculus", d, hint(rules));
}

function _stationary(d) {
    // A cubic whose stationary points sit on whole numbers.
    let ans, ask, f, k, mn, mx, r1, r2, word;
    [r1, r2] = py.unpack(py.sorted(py.random.sample(py.range(-5, 7), 2)), 2);
    k = py.random.choice([6, 6, 12, -6, -12]);
    f = P_trim([py.random.randint(-9, 9), py.mul(py.mul(k, r1), r2), py.floordiv(py.mul(py.neg(k), py.add(r1, r2)), 2), py.floordiv(k, 3)]);
    [mx, mn] = py.unpack(py.gt(k, 0) ? [r1, r2] : [r2, r1], 2);
    ask = py.random.choice(py.add(["max", "min"], py.ge(d, 12) ? ["maxval", "minval"] : []));
    word = py.get(py.dict({max: "At what x does f have its local MAXIMUM ?", min: "At what x does f have its local MINIMUM ?", maxval: "What is the local MAXIMUM VALUE of f ?", minval: "What is the local MINIMUM VALUE of f ?"}), ask);
    ans = py.get(py.dict({max: mx, min: mn, maxval: P_ev(f, mx), minval: P_ev(f, mn)}), ask);
    return new Problem(py.fmt("f(x) = %s\n%s", [P_str(f), word], true), ans, "calculus", d, py.lt(d, 12) ? ["solve f'(x) = 0, then test each point"] : null);
}

function _optimise(d) {
    let L, P, S, a, c, m, q, t, val, x;
    t = py.random.choice(["rect", "wall", "box", "sum", "profit", "recip"]);
    val = py.random.random() < 0.5;
    if (t === "rect") {
        P = py.mul(py.random.randint(3, 25), 4);
        return new Problem(py.fmt("A rectangle has perimeter %d.\n%s", [P, py.bool(val) ? "What is the MAXIMUM possible area ?" : "What side length gives the MAXIMUM area ?"], true), py.bool(val) ? py.pow(py.floordiv(P, 4), 2) : py.floordiv(P, 4), "calculus", d, ["write area in one variable, then differentiate"]);
    }
    if (t === "wall") {
        L = py.mul(py.random.randint(3, 30), 4);
        return new Problem(py.fmt("%d m of fence encloses a rectangle against a long wall\n(no fence on the wall side).\n%s", [L, py.bool(val) ? "Find the MAXIMUM area, in m^2." : "For the largest area, how long is the side\nparallel to the wall ?"], true), py.bool(val) ? py.floordiv(py.mul(L, L), 8) : py.floordiv(L, 2), "calculus", d, ["area = x (L - 2x)"]);
    }
    if (t === "box") {
        S = py.mul(py.random.randint(2, 10), 6);
        x = py.floordiv(S, 6);
        return new Problem(py.fmt("Squares of side x are cut from the corners of a %d cm\nsquare sheet, and the sides folded into an open box.\n%s", [S, py.bool(val) ? "Find the MAXIMUM volume, in cm^3." : "Which x gives the MAXIMUM volume ?"], true), py.bool(val) ? py.mul(x, py.pow(S - py.mul(2, x), 2)) : x, "calculus", d, ["V = x (S - 2x)^2"]);
    }
    if (t === "sum") {
        S = py.mul(py.random.randint(4, 40), 2);
        return new Problem(py.fmt("Two positive numbers add up to %d.\nWhat is the LARGEST possible product ?", S), py.pow(py.floordiv(S, 2), 2), "calculus", d);
    }
    if (t === "profit") {
        [a, q] = [py.random.randint(1, 5), py.random.randint(3, 30)];
        c = py.random.randint(10, 200);
        return new Problem(py.fmt("Profit  P(q) = %s.\n%s", [P_str([py.neg(c), py.mul(py.mul(2, a), q), py.neg(a)], "q"), py.bool(val) ? "What is the MAXIMUM profit ?" : "How many units q maximise the profit ?"], true), py.bool(val) ? py.sub(py.mul(py.mul(a, q), q), c) : q, "calculus", d, ["set P'(q) = 0"]);
    }
    [m, c] = [py.random.randint(2, 12), py.random.randint(1, 4)];
    return new Problem(py.fmt("For x > 0,  f(x) = %s + %d/x.\n%s", [_ax(c), py.mul(py.mul(c, m), m), py.bool(val) ? "What is the MINIMUM value of f ?" : "At what x is f smallest ?"], true), py.bool(val) ? py.mul(py.mul(2, c), m) : m, "calculus", d, ["set f'(x) = 0"]);
}

function _implicit(d) {
    // A random curve through a whole-number point.
    let A, B, C, D, E, K, _, den, lhs, num, p, q;
    for (_ of py.range(600)) {
        [A, B, C] = [py.random.randint(-3, 4), py.random.randint(-3, 3), py.random.randint(-3, 4)];
        [D, E] = [py.random.randint(-5, 5), py.random.randint(-5, 5)];
        if (py.eq(A, 0) && py.eq(C, 0) || py.eq(B, 0) && py.eq(C, 0) && py.eq(E, 0)) {
            continue;
        }
        [p, q] = [_nz(-3, 4), _nz(-3, 4)];
        [num, den] = [py.neg(py.add(py.add(py.mul(py.mul(2, A), p), py.mul(B, q)), D)), py.add(py.add(py.mul(B, p), py.mul(py.mul(2, C), q)), E)];
        if (py.eq(den, 0) || py.bool(py.mod(num, den))) {
            continue;
        }
        K = py.add(py.add(py.add(py.add(py.mul(py.mul(A, p), p), py.mul(py.mul(B, p), q)), py.mul(py.mul(C, q), q)), py.mul(D, p)), py.mul(E, q));
        lhs = _sum([[A, "x^2"], [B, "xy"], [C, "y^2"], [D, "x"], [E, "y"]]);
        return new Problem(py.fmt("%s = %d\nFind  dy/dx  at the point (%d, %d).", [lhs, K, p, q], true), py.floordiv(num, den), "calculus", d, py.lt(d, 12) ? ["differentiate both sides; y depends on x"] : null);
    }
    return _stationary(d);
}

// ------------------------------------------------------------------
//  integration
// ------------------------------------------------------------------
function _int_poly(deg, lo = -6, hi = 7) {
    // f with an integer antiderivative F (F(0) = 0): returns (f, F).
    let F;
    F = P_trim(py.add(py.add([0], py.range(deg - 1).map((_) => py.random.randint(lo, hi))), [_nz(lo, hi)]));
    return [P_der(F), F];
}

function _min_on(p, lo, hi) {
    // Exact minimum of a polynomial of degree <= 2 on [lo, hi].
    let pts, v;
    pts = [lo, hi];
    if (py.eq(P_deg(p), 2)) {
        v = new Fraction(py.neg(py.get(p, 1)), py.mul(2, py.get(p, 2)));
        if (py.le(lo, v) && py.le(v, hi)) {
            pts.append(v);
        }
    }
    return py.min(Array.from(py.iter(pts), (x) => P_ev(p, x)));
}

function g_integral(d) {
    let F, Fe, _, a, ans, b, c, c1, c2, deg, easy, ep, f, g, h, hard, help_, hi, i, idx, j, k, k2, lo, m, mid, mode, n, names, odd, pool, r1, r2, tmpl, top, tot, txt, u;
    easy = ["poly", "poly", "indef"];
    mid = ["poly", "indef", "trig", "explog", "area"];
    hard = ["between", "sub", "average", "symmetry", "trig", "explog"];
    pool = py.lt(d, 5) ? easy : py.lt(d, 9) ? py.add(easy, mid) : py.add(mid, hard);
    mode = py.random.choice(pool);
    help_ = py.lt(d, 12);
    if (mode === "poly") {
        deg = py.lt(d, 5) ? py.random.randint(1, 2) : py.random.randint(2, py.ge(d, 9) ? 4 : 3);
        [f, F] = py.unpack(_int_poly(deg, -4, 5), 2);
        if (py.lt(d, 5)) {
            [lo, hi] = [0, py.random.randint(1, 5)];
        } else {
            lo = py.random.randint(-3, 2);
            hi = py.min(py.add(lo, py.random.randint(1, 4)), deg >= 4 ? 3 : 5);
        }
        return new Problem(py.fmt("Evaluate   integral from %d to %d  of  %s dx.", [lo, hi, _grp(P_str(f))], true), py.sub(P_ev(F, hi), P_ev(F, lo)), "integral", d, py.lt(d, 8) ? ["raise each power by one, divide by the new power"] : null);
    }
    if (mode === "indef") {
        deg = py.random.randint(2, py.lt(d, 9) ? 3 : 4);
        [f, F] = py.unpack(_int_poly(deg), 2);
        names = _letters(deg);
        tmpl = " + ".join(Array.from(py.enumerate(names), ([i, n]) => py.fmt("%s%s", [n, _xpow(deg - i)], true)));
        idx = py.or((() => { const __r = []; for (const i of py.range(deg)) if (py.ne(py.get(F, deg - i), 0)) __r.push(i); return __r; })(), () => [0]);
        i = py.random.choice(idx);
        return new Problem(py.fmt("integral of  %s dx  =  %s + C\nFind %s.", [_grp(P_str(f)), tmpl, py.get(names, i)], true), py.get(F, py.sub(deg, i)), "integral", d, py.bool(help_) ? ["integrate each term separately"] : null);
    }
    if (mode === "trig") {
        a = py.random.randint(1, 4);
        k = py.random.choice(["sin", "cos", "mix", "mix"]);
        [c1, c2] = [py.mul(a, _nz(-5, 6)), py.mul(a, _nz(-5, 6))];
        if (k === "sin") {
            [txt, top, ans] = [_sum([[c1, _trig("sin", a)]]), _pi_over(a), py.floordiv(py.mul(2, c1), a)];
        } else if (k === "cos") {
            [txt, top, ans] = [_sum([[c1, _trig("cos", a)]]), _pi_over(py.mul(2, a)), py.floordiv(c1, a)];
        } else if (py.random.random() < 0.5) {
            txt = _sum([[c1, _trig("sin", a)], [c2, _trig("cos", a)]]);
            [top, ans] = [_pi_over(py.mul(2, a)), py.floordiv(py.add(c1, c2), a)];
        } else {
            txt = _sum([[c1, _trig("sin", a)], [c2, _trig("cos", a)]]);
            [top, ans] = [_pi_over(a), py.floordiv(py.mul(2, c1), a)];
        }
        return new Problem(py.fmt("Evaluate   integral from 0 to %s  of  %s dx.", [top, _grp(txt)], true), ans, "integral", d, py.bool(help_) ? ["antiderivatives: sin -> -cos/a,  cos -> sin/a"] : null);
    }
    if (mode === "explog") {
        k = py.random.choice(["exp", "recip", "shift"]);
        if (k === "exp") {
            a = py.random.randint(1, 3);
            m = py.random.randint(2, py.lt(a, 3) ? 4 : 3);
            c = py.mul(a, _nz(-4, 5));
            return new Problem(py.fmt("Evaluate   integral from 0 to ln %d  of  %s dx.", [m, _sum([[c, _e(a)]])], true), py.floordiv(py.mul(c, py.sub(py.pow(m, a), 1)), a), "integral", d, py.bool(help_) ? ["e^(a ln m) = m^a"] : null);
        }
        c = _nz(-9, 10);
        j = py.random.randint(0, 2);
        k2 = j + py.random.randint(1, 4);
        function ep(n) {
            return py.eq(n, 0) ? "1" : py.eq(n, 1) ? "e" : py.fmt("e^%d", n);
        }
        if (k === "recip") {
            return new Problem(py.fmt("Evaluate   integral from %s to %s  of  %d/x dx.", [ep(j), ep(k2), c], true), py.mul(c, k2 - j), "integral", d, py.bool(help_) ? ["the antiderivative of 1/x is ln(x)"] : null);
        }
        h = _nz(-4, 5);
        return new Problem(py.fmt("Evaluate   integral from %d to %s  of  %d/(%s) dx.", [py.sub(1, h), _join([ep(k2), py.str(py.neg(h))]), c, P_str([h, 1])], true), py.mul(c, k2), "integral", d, py.bool(help_) ? [py.fmt("the antiderivative is ln|x %s %d|", [_sgn(h), py.abs(h)], true)] : null);
    }
    if (mode === "area") {
        [f, F, lo, hi] = [null, null, 0, 1];
        let __brk8 = false;
        for (_ of py.range(300)) {
            [f, F] = py.unpack(_int_poly(py.random.randint(2, 3), -5, 6), 2);
            lo = py.random.randint(-2, 2);
            hi = py.add(lo, py.random.randint(1, 4));
            if (py.gt(_min_on(f, lo, hi), 0)) {
                __brk8 = true;
                break;
            }
        }
        if (!__brk8) {
            [f, F, lo, hi] = [[3], [0, 3], 0, 4];
        }
        return new Problem(py.fmt("Find the area under  y = %s\nbetween  x = %d  and  x = %d.", [P_str(f), lo, hi], true), py.sub(P_ev(F, hi), P_ev(F, lo)), "integral", d);
    }
    if (mode === "between") {
        for (_ of py.range(300)) {
            r1 = py.random.randint(-4, 3);
            r2 = r1 + py.random.randint(1, 5);
            c = py.random.randint(1, 4);
            if (py.eq(py.mod(py.mul(c, py.pow(r2 - r1, 3)), 6), 0)) {
                break;
            }
        }
        g = P_rand(py.ge(d, 12) ? py.random.choice([1, 1, 2]) : 1, -4, 5);
        f = P_add(g, P_scale(P_mul([-r1, 1], [r2, -1]), c));
        [a, b] = py.unpack(py.random.random() < 0.5 ? [f, g] : [g, f], 2);
        return new Problem(py.fmt("Find the area enclosed between\ny = %s     and     y = %s.", [P_str(a), P_str(b)], true), py.floordiv(py.mul(c, py.pow(r2 - r1, 3)), 6), "integral", d, py.bool(help_) ? ["find where they meet, then integrate the difference"] : null, undefined, undefined, undefined, undefined, undefined, undefined, py.mul(time_for("integral", d), 1.2));
    }
    if (mode === "sub") {
        for (_ of py.range(300)) {
            n = py.random.randint(1, 3);
            lo = py.random.randint(0, 1);
            hi = py.add(lo, py.random.randint(1, 2));
            if (py.random.random() < 0.5) {
                // u = x^2 + k
                k = py.random.randint(1, 4);
                c = py.mul(py.add(n, 1), _nz(-3, 4));
                u = [k, 0, 1];
                txt = py.fmt("%s(%s)^%d", [_ax(py.mul(2, c)), P_str(u), n], true);
                ans = py.mul(new Fraction(c, py.add(n, 1)), py.sub(py.pow(P_ev(u, hi), py.add(n, 1)), py.pow(P_ev(u, lo), py.add(n, 1))));
            } else {
                // u = ax + b
                [a, b] = [py.random.randint(1, 3), _nz(-4, 5)];
                c = py.mul(py.mul(a, py.add(n, 1)), _nz(-2, 3));
                u = [b, a];
                txt = py.fmt("%s(%s)^%d", [py.eq(c, 1) ? "" : py.eq(c, -1) ? "-" : c, P_str(u), n], true);
                ans = py.mul(new Fraction(c, py.mul(a, py.add(n, 1))), py.sub(py.pow(P_ev(u, hi), py.add(n, 1)), py.pow(P_ev(u, lo), py.add(n, 1))));
            }
            if (py.le(py.abs(ans), 4000)) {
                break;
            }
        }
        return new Problem(py.fmt("Evaluate   integral from %d to %d  of  %s dx.", [lo, hi, txt], true), _q(ans), "integral", d, py.bool(help_) ? [py.fmt("substitute u = %s", P_str(u))] : null);
    }
    if (mode === "average") {
        for (_ of py.range(400)) {
            [f, F] = py.unpack(_int_poly(py.random.randint(2, 3), -5, 6), 2);
            lo = py.random.randint(-3, 2);
            hi = py.add(lo, py.random.randint(1, 4));
            tot = py.sub(P_ev(F, hi), P_ev(F, lo));
            if (py.eq(py.mod(tot, py.sub(hi, lo)), 0)) {
                break;
            }
        }
        return new Problem(py.fmt("Find the AVERAGE value of  f(x) = %s\non  [%d, %d].", [P_str(f), lo, hi], true), py.floordiv(tot, py.sub(hi, lo)), "integral", d, py.bool(help_) ? ["average = integral / width"] : null);
    }
    // symmetry: odd terms vanish on [-a, a]
    a = py.random.randint(1, 3);
    Fe = [0, py.random.randint(-6, 6), 0, _nz(-3, 4)];
    odd = [0, _nz(-7, 8), 0, py.random.randint(-4, 4), 0, py.random.choice([0, 0, _nz(-3, 4)])];
    f = P_add(P_der(Fe), odd);
    return new Problem(py.fmt("Evaluate   integral from %d to %d  of  %s dx.", [py.neg(a), a, _grp(P_str(f))], true), py.mul(2, P_ev(Fe, a)), "integral", d, py.bool(help_) ? ["odd powers cancel on a symmetric interval"] : null);
}

// ------------------------------------------------------------------
//  integration by parts: the antiderivative is computed, not looked up
// ------------------------------------------------------------------
function _ibp_exp(P, a) {
    // integral P(x) e^(ax) dx = e^(ax) Q(x) + C.
    let D, Q, k;
    [Q, D, k] = [[0], P, 0];
    while (py.ne(D, [0])) {
        Q = P_add(Q, P_scale(D, new Fraction(py.pow(-1, k), py.pow(a, py.add(k, 1)))));
        [D, k] = [P_der(D), py.add(k, 1)];
    }
    return Q;
}

function _ibp_trig(P, a, fn) {
    // integral P(x) fn(ax) dx = Cc(x) cos(ax) + Ss(x) sin(ax) + C.
    let Cc, D, Ss, f, k;
    [Cc, Ss, D, k] = [[0], [0], P, 0];
    while (py.ne(D, [0])) {
        f = new Fraction(1, py.pow(a, py.add(k, 1)));
        if (fn === "sin") {
            if (py.eq(py.mod(k, 2), 0)) {
                Cc = P_add(Cc, P_scale(D, py.eq(py.mod(py.floordiv(k, 2), 2), 0) ? py.neg(f) : f));
            } else {
                Ss = P_add(Ss, P_scale(D, py.eq(py.mod(py.floordiv(k, 2), 2), 0) ? f : py.neg(f)));
            }
        } else if (py.eq(py.mod(k, 2), 0)) {
            Ss = P_add(Ss, P_scale(D, py.eq(py.mod(py.floordiv(k, 2), 2), 0) ? f : py.neg(f)));
        } else {
            Cc = P_add(Cc, P_scale(D, py.eq(py.mod(py.floordiv(k, 2), 2), 0) ? f : py.neg(f)));
        }
        [D, k] = [P_der(D), py.add(k, 1)];
    }
    return [Cc, Ss];
}

function _ibp_ln(P) {
    // integral P(x) ln(x) dx = R(x) ln(x) - S(x) + C.
    let R;
    R = P_int(P);
    return [R, P_int(py.or(py.slice(R, 1), () => [0]))];
}

function _tmpl(deg, names, low = 0) {
    // ('Ax^2 + Bx + D', [2, 1, 0]) for the powers deg..low.
    let pw;
    pw = py.list(py.range(deg, low - 1, -1));
    return [" + ".join(Array.from(py.zip(names, pw), ([n, p]) => py.fmt("%s%s", [n, _xpow(p)], true))), pw];
}

function _ask_coef(groups) {
    /*
     * groups: [(poly, powers, names)]. Pick one letter, preferring a
     * non-zero coefficient. Returns (letter, value).
     */
    let nz, opts;
    opts = (() => { const __r = []; for (const [p, pws, ns] of py.iter(groups)) for (const [n, pw] of py.zip(ns, pws)) __r.push([n, py.lt(pw, py.len(P_trim(p))) ? py.get(P_trim(p), pw) : 0]); return __r; })();
    nz = (() => { const __r = []; for (const o of py.iter(opts)) if (py.ne(py.get(o, 1), 0)) __r.push(o); return __r; })();
    return py.random.choice(py.or(nz, () => opts));
}

function _ibp_poly(n, scale = 1) {
    // A random polynomial of degree n for a by-parts integrand.
    return P_scale(P_rand(n, -4, 5, 0.4), scale);
}

function g_byparts(d) {
    let A, B, Cc, L, P, Q, R, S, Ss, _, a, ask, b, c, dc, ds, fn, help_, k, m, mode, modes, n, n_max, names, part_c, part_s, pc, pr, ps, pws, tc, tmpl, tr, ts, v;
    n_max = py.lt(d, 9) ? 1 : py.lt(d, 12) ? 2 : 3;
    modes = ["exp", "trig", "trig", "ln", "def"];
    if (py.ge(d, 9)) {
        modes = py.iadd(modes, ["cyclic", "def"]);
    }
    if (py.ge(d, 12)) {
        modes = py.iadd(modes, ["arctan"]);
    }
    mode = py.random.choice(modes);
    n = py.random.randint(1, n_max);
    help_ = py.lt(d, 12);
    function out(txt, ans, hint) {
        return new Problem(txt, _q(ans), "byparts", d, py.bool(help_) ? [hint] : null, undefined, undefined, undefined, undefined, undefined, "integration by parts");
    }
    if (mode === "exp") {
        let __brk9 = false;
        for (_ of py.range(400)) {
            a = py.random.choice([1, 1, 2, 2, 3, -1, -2]);
            P = _ibp_poly(n);
            Q = _ibp_exp(P, a);
            if (py.bool(P_is_int(Q))) {
                __brk9 = true;
                break;
            }
        }
        if (!__brk9) {
            [a, P] = [1, _ibp_poly(n)];
            Q = _ibp_exp(P, a);
        }
        names = _letters(n + 1);
        [tmpl, pws] = py.unpack(_tmpl(n, names), 2);
        [L, v] = py.unpack(_ask_coef([[Q, pws, names]]), 2);
        return out(py.fmt("integral of  %s %s dx\n=  %s(%s) + C\nFind %s.", [_grp(P_str(P)), _e(a), _e(a), tmpl, L], true), v, py.fmt("u = the polynomial,  dv = %s dx", _e(a)));
    }
    if (mode === "trig") {
        fn = py.random.choice(["sin", "cos"]);
        let __brk10 = false;
        for (_ of py.range(400)) {
            a = py.random.choice([1, 1, 2, 2, 3]);
            P = _ibp_poly(n);
            [Cc, Ss] = py.unpack(_ibp_trig(P, a, fn), 2);
            if (py.bool(P_is_int(Cc)) && py.bool(P_is_int(Ss))) {
                __brk10 = true;
                break;
            }
        }
        if (!__brk10) {
            [a, P] = [1, _ibp_poly(n)];
            [Cc, Ss] = py.unpack(_ibp_trig(P, a, fn), 2);
        }
        dc = fn === "sin" ? n : n - 1;
        ds = fn === "sin" ? n - 1 : n;
        names = _letters(dc + ds + 2);
        [tc, pc] = py.unpack(_tmpl(dc, py.slice(names, null, dc + 1)), 2);
        [ts, ps] = py.unpack(_tmpl(ds, py.slice(names, dc + 1)), 2);
        part_c = py.add(py.add(py.bool(dc) ? py.fmt("(%s)", tc) : tc, " "), _trig("cos", a));
        part_s = py.add(py.add(py.bool(ds) ? py.fmt("(%s)", ts) : ts, " "), _trig("sin", a));
        [L, v] = py.unpack(_ask_coef([[Cc, pc, py.slice(names, null, dc + 1)], [Ss, ps, py.slice(names, dc + 1)]]), 2);
        return out(py.fmt("integral of  %s %s dx\n=  %s + %s + C\nFind %s.", [_grp(P_str(P)), _trig(fn, a), part_c, part_s, L], true), v, py.fmt("u = the polynomial,  dv = %s dx", _trig(fn, a)));
    }
    if (mode === "ln") {
        // coefficient of x^i is a multiple of (i + 1)^2, so R and S are whole
        P = P_trim(py.add(py.range(n).map((i) => py.mul(py.random.choice([0, _nz(-3, 4)]), py.pow(i + 1, 2))), [py.mul(_nz(-3, 4), py.pow(n + 1, 2))]));
        [R, S] = py.unpack(_ibp_ln(P), 2);
        names = _letters(py.mul(2, n + 1));
        [tr, pr] = py.unpack(_tmpl(n + 1, py.slice(names, null, n + 1), 1), 2);
        [ts, ps] = py.unpack(_tmpl(n + 1, py.slice(names, n + 1), 1), 2);
        [L, v] = py.unpack(_ask_coef([[R, pr, py.slice(names, null, n + 1)], [S, ps, py.slice(names, n + 1)]]), 2);
        return out(py.fmt("integral of  %s ln(x) dx\n=  (%s) ln(x)  -  (%s) + C\nFind %s.", [_grp(P_str(P)), tr, ts, L], true), v, py.fmt("u = ln(x),  dv = %s dx", _grp(P_str(P))));
    }
    if (mode === "cyclic") {
        [a, b] = [py.random.randint(1, 3), py.random.randint(1, 3)];
        m = _nz(-3, 4);
        c = py.mul(m, py.add(py.mul(a, a), py.mul(b, b)));
        fn = py.random.choice(["sin", "cos"]);
        [A, B] = py.unpack(fn === "sin" ? [py.mul(m, a), py.mul(py.neg(m), b)] : [py.mul(m, b), py.mul(m, a)], 2);
        ask = py.random.choice(["A", "B"]);
        return out(py.fmt("integral of  %s %s dx\n=  %s(A %s + B %s) + C\nFind %s.", [_sum([[c, _e(a)]]), _trig(fn, b), _e(a), _trig("sin", b), _trig("cos", b), ask], true), ask === "A" ? A : B, "by parts twice, then solve for the integral");
    }
    if (mode === "arctan") {
        a = py.random.randint(1, 4);
        c = py.mul(py.mul(2, a), _nz(-3, 4));
        return out(py.fmt("integral of  %s dx\n=  A x arctan(%s)  -  B ln(1 + %s) + C\nFind B.", [_sum([[c, py.fmt("arctan(%s)", _ax(a))]]), _ax(a), _sum([[py.mul(a, a), "x^2"]])], true), py.floordiv(c, py.mul(2, a)), py.fmt("u = arctan(%s),  dv = dx", _ax(a)));
    }
    // definite integrals, evaluated exactly
    k = py.random.choice(py.add(["xsin", "xcos"], py.ge(d, 9) ? ["xln", "xexp"] : []));
    if (k === "xsin") {
        a = py.random.randint(1, 5);
        c = py.mul(a, _nz(-4, 5));
        return out(py.fmt("integral from 0 to pi  of  %s %s dx  =  k pi\nFind k.", [_ax(c), _trig("sin", a)], true), py.floordiv(py.mul(py.pow(-1, py.add(a, 1)), c), a), py.fmt("u = x,  dv = %s dx", _trig("sin", a)));
    }
    if (k === "xcos") {
        a = py.random.choice([1, 3, 5]);
        c = py.mul(py.mul(a, a), _nz(-3, 4));
        return out(py.fmt("integral from 0 to pi  of  %s %s dx  =  k\nFind k.", [_ax(c), _trig("cos", a)], true), py.floordiv(py.mul(-2, c), py.mul(a, a)), py.fmt("u = x,  dv = %s dx", _trig("cos", a)));
    }
    if (k === "xln") {
        m = py.random.randint(1, 3);
        c = py.mul(py.pow(py.add(m, 1), 2), _nz(-3, 4));
        ask = py.random.choice(["A", "B"]);
        return out(py.fmt("integral from 1 to e  of  %s ln(x) dx  =  A e^%d + B\nFind %s.", [_sum([[c, _xpow(m)]]), py.add(m, 1), ask], true), ask === "A" ? py.floordiv(py.mul(c, m), py.pow(py.add(m, 1), 2)) : py.floordiv(c, py.pow(py.add(m, 1), 2)), py.fmt("u = ln(x),  dv = %s dx", _xpow(m)));
    }
    a = py.random.randint(2, 4);
    c = py.mul(py.mul(a, a), _nz(-3, 4));
    ask = py.random.choice(["A", "B"]);
    return out(py.fmt("integral from 0 to 1  of  %s %s dx  =  A e^%d + B\nFind %s.", [_ax(c), _e(a), a, ask], true), ask === "A" ? py.floordiv(py.mul(c, py.sub(a, 1)), py.mul(a, a)) : py.floordiv(c, py.mul(a, a)), py.fmt("u = x,  dv = %s dx", _e(a)));
}

function _C(n, r) {
    if (py.lt(r, 0) || py.gt(r, n)) {
        return 0;
    }
    return py.floordiv(py.math.factorial(n), py.mul(py.math.factorial(r), py.math.factorial(py.sub(n, r))));
}

function g_probability(d) {
    let N, _, a, ans, ask, b, both, cnt, cols, cuts, den, dice, easy, ev, f, faces, fp, good, hard, k, lines, mid, mode, n, p, p1, p2, pays, pick, pool, prev, probs, r, rolls, sens, sick, sides, spec, target, tot, tp, ways, what;
    easy = ["bag", "dice", "coin", "pct", "comp"];
    mid = ["comb", "perm", "twodraw", "atleast"];
    hard = ["binomial", "conditional", "expected", "independent", "bayes"];
    pool = py.lt(d, 5) ? easy : py.lt(d, 9) ? py.add(easy, mid) : py.add(mid, hard);
    mode = py.random.choice(pool);
    if (mode === "bag") {
        cols = py.random.sample(["red", "blue", "green", "white", "black", "yellow"], py.random.randint(2, 3));
        cnt = Array.from(py.iter(cols), (_) => py.random.randint(1, py.add(6, d)));
        pick = py.random.randrange(py.len(cols));
        f = new Fraction(py.get(cnt, pick), py.sum(cnt));
        return new Problem(py.fmt("A bag holds %s balls.\nP(%s) = a / b in lowest terms.   Find b.", [", ".join(Array.from(py.zip(cnt, cols), ([n, c]) => py.fmt("%d %s", [n, c], true))), py.get(cols, pick)], true), f.denominator, "probability", d);
    }
    if (mode === "dice") {
        sides = py.random.choice(py.ge(d, 4) ? [4, 6, 6, 8, 10, 12] : [6]);
        dice = py.ge(d, 7) && py.le(sides, 6) && py.random.random() < 0.4 ? 3 : 2;
        rolls = [[]];
        for (_ of py.range(dice)) {
            rolls = (() => { const __r = []; for (const r of py.iter(rolls)) for (const v of py.range(1, py.add(sides, 1))) __r.push(py.add(r, [v])); return __r; })();
        }
        if (py.ge(d, 6) && py.random.random() < 0.3) {
            target = py.random.choice(py.sorted(py.set(Array.from(py.iter(rolls), (r) => py.math.prod(r)))));
            ways = py.sum((() => { const __r = []; for (const r of py.iter(rolls)) if (py.eq(py.math.prod(r), target)) __r.push(1); return __r; })());
            what = py.fmt("the PRODUCT be %d", target);
        } else {
            target = py.random.randint(dice + 1, py.sub(py.mul(dice, sides), 1));
            ways = py.sum((() => { const __r = []; for (const r of py.iter(rolls)) if (py.eq(py.sum(r), target)) __r.push(1); return __r; })());
            what = py.fmt("the total be %d", target);
        }
        return new Problem(py.fmt("%s fair %d-sided dice are rolled.\nIn how many ways can %s ?", [dice === 2 ? "Two" : "Three", sides, what], true), ways, "probability", d, [py.fmt("%d equally likely outcomes", py.len(rolls))]);
    }
    if (mode === "coin") {
        n = py.random.randint(3, py.add(8, py.floordiv(d, 3)));
        k = py.random.randint(1, py.sub(n, 1));
        return new Problem(py.fmt("A fair coin is flipped %d times.\nIn how many ways can exactly %d heads occur ?", [n, k], true), _C(n, k), "probability", d, ["use combinations"]);
    }
    if (mode === "pct") {
        tot = py.random.choice([20, 25, 40, 50, 100, 200]);
        good = py.floordiv(py.mul(tot, py.random.choice([5, 10, 20, 25, 40, 50, 60, 75])), 100);
        return new Problem(py.fmt("%d of %d items are defective.\nWhat percentage is defective ?", [good, tot], true), py.floordiv(py.mul(good, 100), tot), "probability", d);
    }
    if (mode === "comp") {
        p = py.random.choice([5, 10, 20, 25, 40, 60, 75, 80]);
        return new Problem(py.fmt("P(event) = %d%%.\nWhat is P(not event), as a percentage ?", p), py.sub(100, p), "probability", d);
    }
    if (mode === "perm") {
        n = py.random.randint(4, 8);
        r = py.random.randint(2, py.min(4, n));
        return new Problem(py.fmt("In how many ORDERED ways can %d items be chosen\nfrom %d ?", [r, n], true), py.floordiv(py.math.factorial(n), py.math.factorial(py.sub(n, r))), "probability", d, ["order matters here"]);
    }
    if (mode === "twodraw") {
        r = py.random.randint(3, 8);
        b = py.random.randint(3, 8);
        return new Problem(py.fmt("A bag holds %d red and %d blue balls.\nTwo are drawn without replacement.\nIn how many ways can both be red ?", [r, b], true), _C(r, 2), "probability", d);
    }
    if (mode === "atleast") {
        n = py.random.randint(2, 5);
        return new Problem(py.fmt("A fair coin is flipped %d times.\nIn how many of the %d outcomes is there at least\none head ?", [n, py.pow(2, n)], true), py.sub(py.pow(2, n), 1), "probability", d, ["count the complement instead"]);
    }
    if (mode === "binomial") {
        n = py.random.randint(4, 7);
        k = py.random.randint(1, py.sub(n, 1));
        return new Problem(py.fmt("A fair coin is flipped %d times.\nP(exactly %d heads) = k / %d.   Find k.", [n, k, py.pow(2, n)], true), _C(n, k), "probability", d, ["binomial coefficient over 2^n"]);
    }
    if (mode === "conditional") {
        tot = py.random.choice([20, 30, 40, 50]);
        a = py.random.randint(8, py.sub(tot, 5));
        both = py.random.randint(2, py.sub(a, 1));
        return new Problem(py.fmt("In a group of %d people, %d own a bicycle,\nand %d of those also own a car.\nGiven someone owns a bicycle, P(car) = %d / k.\nFind k.", [tot, a, both, both], true), a, "probability", d, ["conditional probability restricts the sample"]);
    }
    if (mode === "expected") {
        if (py.random.random() < 0.5) {
            faces = py.random.randint(3, 20);
            if (py.bool(py.mod(faces, 2))) {
                return new Problem(py.fmt("A fair %d-sided die (faces 1 to %d) is rolled.\nFind its expected value.", [faces, faces], true), py.floordiv(faces + 1, 2), "probability", d, ["average all the faces"]);
            }
            return new Problem(py.fmt("A fair %d-sided die (faces 1 to %d) is rolled.\nIts expected value is  k / 2.   Find k.", [faces, faces], true), faces + 1, "probability", d, ["average all the faces"]);
        }
        // a game: outcomes with whole-number expected payout
        for (_ of py.range(200)) {
            den = py.random.choice([4, 5, 6, 8, 10]);
            k = py.random.randint(2, 3);
            cuts = py.sorted(py.random.sample(py.range(1, den), k - 1));
            probs = Array.from(py.zip(py.add([0], cuts), py.add(cuts, [den])), ([a, b]) => py.sub(b, a));
            pays = Array.from(py.iter(probs), (_) => py.random.randint(-10, 30));
            ev = new Fraction(py.sum(Array.from(py.zip(probs, pays), ([p, v]) => py.mul(p, v))), den);
            if (py.eq(ev.denominator, 1)) {
                break;
            }
        }
        lines = Array.from(py.zip(probs, pays), ([p, v]) => py.ge(v, 0) ? py.fmt("win %d with probability %d/%d", [v, p, den], true) : py.fmt("lose %d with probability %d/%d", [py.neg(v), p, den], true));
        return new Problem("A game pays out as follows.\nWhat is the expected payout per play ?", _q(ev), "probability", d, lines);
    }
    if (mode === "independent") {
        [p1, p2] = [py.random.randint(2, 9), py.random.randint(2, 9)];
        if (py.random.random() < 0.5) {
            return new Problem(py.fmt("Two independent events have probabilities\n1/%d and 1/%d.\nP(both happen) = 1 / k.   Find k.", [p1, p2], true), py.mul(p1, p2), "probability", d, ["multiply for independence"]);
        }
        f = py.sub(1, py.mul(new Fraction(py.sub(p1, 1), p1), new Fraction(py.sub(p2, 1), p2)));
        return new Problem(py.fmt("Two independent events have probabilities\n1/%d and 1/%d.\nP(at least one happens) = a / b in lowest terms.   Find b.", [p1, p2], true), f.denominator, "probability", d, ["1 - P(neither happens)"]);
    }
    if (mode === "bayes") {
        // a screening test on a population, counts built to be whole
        while (true) {
            N = py.random.choice([200, 400, 500, 1000, 2000, 5000]);
            prev = py.random.choice([1, 2, 4, 5, 10, 20, 25]);
            sens = py.random.choice([60, 70, 75, 80, 90, 95]);
            spec = py.random.choice([80, 90, 95, 98]);
            sick = py.floordiv(py.mul(N, prev), 100);
            if (py.eq(py.mod(py.mul(sick, sens), 100), 0) && py.eq(py.mod(py.mul(py.sub(N, sick), py.sub(100, spec)), 100), 0)) {
                break;
            }
        }
        tp = py.floordiv(py.mul(sick, sens), 100);
        fp = py.floordiv(py.mul(py.sub(N, sick), py.sub(100, spec)), 100);
        if (py.random.random() < 0.5 || py.lt(d, 12)) {
            [ask, ans] = ["TRUE positives", tp];
        } else {
            [ask, ans] = ["positive results in total", py.add(tp, fp)];
        }
        return new Problem(py.fmt("A condition affects %d%% of %d people.\nThe test catches %d%% of those who have it, and wrongly\nflags %d%% of those who do not.\nHow many %s are expected ?", [prev, N, sens, py.sub(100, spec), ask], true), ans, "probability", d, ["work out each group separately"]);
    }
    n = py.random.randint(4, 9);
    r = py.random.randint(2, py.min(4, py.sub(n, 1)));
    return new Problem(py.fmt("In how many ways can %d items be chosen from %d ?", [r, n], true), _C(n, r), "probability", d, ["order does not matter"]);
}

SUITS = ["hearts", "diamonds", "clubs", "spades"];
RANK_NAME = py.dict([[1, "ace"], [11, "jack"], [12, "queen"], [13, "king"]]);
DECK = (() => { const __r = []; for (const s of py.iter(SUITS)) for (const r of py.range(1, 14)) __r.push([r, s]); return __r; })();

function _rank_word(r) {
    // 1 -> 'aces', 7 -> '7s', 12 -> 'queens'.
    return py.add(RANK_NAME.get(r, py.str(r)), "s");
}

function _card_set(d) {
    // A random kind of card: (description, test(rank, suit)).
    let a_f, a_t, b_f, b_t, hi, k, kind, lo, red, s;
    kind = py.random.choice(py.add(["suit", "colour", "rank", "face", "range", "even"], py.ge(d, 6) ? ["or", "and", "not"] : []));
    if (kind === "suit") {
        s = py.random.choice(SUITS);
        return [s, ((__d_s) => (r, x, s = __d_s) => py.eq(x, s))(s)];
    }
    if (kind === "colour") {
        red = py.random.random() < 0.5;
        return [py.bool(red) ? "red cards" : "black cards", ((__d_red) => (r, x, red = __d_red) => py.eq(py.contains(["hearts", "diamonds"], x), red))(red)];
    }
    if (kind === "rank") {
        k = py.random.randint(1, 13);
        return [_rank_word(k), ((__d_k) => (r, x, k = __d_k) => py.eq(r, k))(k)];
    }
    if (kind === "face") {
        return ["face cards (J, Q, K)", (r, x) => py.ge(r, 11)];
    }
    if (kind === "range") {
        lo = py.random.randint(2, 8);
        hi = py.random.randint(lo + 1, 10);
        return [py.fmt("number cards from %d to %d", [lo, hi], true), ((__d_lo, __d_hi) => (r, x, lo = __d_lo, hi = __d_hi) => py.le(lo, r) && py.le(r, hi))(lo, hi)];
    }
    if (kind === "even") {
        return ["even-numbered cards (2 to 10)", (r, x) => py.le(2, r) && py.le(r, 10) && py.eq(py.mod(r, 2), 0)];
    }
    [a_t, a_f] = py.unpack(_card_set(1), 2);
    [b_t, b_f] = py.unpack(_card_set(1), 2);
    while (py.eq(b_t, a_t)) {
        [b_t, b_f] = py.unpack(_card_set(1), 2);
    }
    if (kind === "or") {
        return [py.fmt("cards that are %s OR %s", [a_t, b_t], true), (r, x) => py.or(a_f(r, x), () => b_f(r, x))];
    }
    if (kind === "and") {
        return [py.fmt("cards that are both %s AND %s", [a_t, b_t], true), (r, x) => py.and(a_f(r, x), () => b_f(r, x))];
    }
    return [py.fmt("cards that are NOT %s", a_t), (r, x) => !py.bool(a_f(r, x))];
}

function _count(test) {
    return py.sum((() => { const __r = []; for (const [r, s] of py.iter(DECK)) if (py.bool(test(r, s))) __r.push(1); return __r; })());
}

function g_cards(d) {
    let _, both, bust, desc, easy, f, g_desc, g_test, given, hard, have, k, mid, mode, n, pool, test;
    easy = ["count", "single", "remain"];
    mid = ["pair", "twodraw", "bj", "single"];
    hard = ["hand", "conditional", "bjprob", "ordered", "count"];
    pool = py.lt(d, 5) ? easy : py.lt(d, 9) ? py.add(easy, mid) : py.add(mid, hard);
    mode = py.random.choice(pool);
    for (_ of py.range(50)) {
        [desc, test] = py.unpack(_card_set(d), 2);
        n = _count(test);
        if (py.le(2, n) && py.le(n, 48)) {
            break;
        }
    }
    if (mode === "count") {
        return new Problem(py.fmt("A standard 52-card deck.\nHow many %s are there ?", desc), n, "cards", d);
    }
    if (mode === "single") {
        f = new Fraction(n, 52);
        if (py.random.random() < 0.5) {
            return new Problem(py.fmt("One card is drawn from a standard deck.\nP(%s) = a / b in lowest terms.   Find b.", desc), f.denominator, "cards", d);
        }
        return new Problem(py.fmt("One card is drawn from a standard deck.\nP(%s) = a / b in lowest terms.   Find a.", desc), f.numerator, "cards", d);
    }
    if (mode === "remain") {
        k = py.random.randint(1, py.min(4, n));
        return new Problem(py.fmt("%d cards are drawn and all of them are %s.\nHow many %s remain among the %d cards left ?", [k, desc, desc, py.sub(52, k)], true), py.sub(n, k), "cards", d);
    }
    if (py.contains(["pair", "twodraw"], mode)) {
        return new Problem(py.fmt("Two cards are drawn together from a standard deck.\nIn how many ways can BOTH be %s ?", desc), _C(n, 2), "cards", d, [py.fmt("choose 2 from the %s", desc)]);
    }
    if (mode === "ordered") {
        k = py.min(n, py.random.randint(2, 3));
        return new Problem(py.fmt("%d cards are dealt one at a time.  In how many ORDERED\nways can all of them be %s ?", [k, desc], true), py.floordiv(py.math.factorial(n), py.math.factorial(py.sub(n, k))), "cards", d, ["order matters here"]);
    }
    if (mode === "hand") {
        k = py.random.randint(2, py.le(n, 26) ? 5 : 3);
        return new Problem(py.fmt("How many %d-card hands contain ONLY %s ?", [k, desc], true), _C(n, k), "cards", d, ["order does not matter"], undefined, undefined, undefined, undefined, undefined, undefined, py.mul(time_for("cards", d), 1.2));
    }
    if (mode === "conditional") {
        for (_ of py.range(100)) {
            [g_desc, g_test] = py.unpack(_card_set(1), 2);
            both = py.sum((() => { const __r = []; for (const [r, s] of py.iter(DECK)) if (py.bool(test(r, s)) && py.bool(g_test(r, s))) __r.push(1); return __r; })());
            given = _count(g_test);
            if (py.ne(g_desc, desc) && py.gt(both, 0) && py.gt(given, 0)) {
                break;
            }
        }
        f = new Fraction(both, given);
        return new Problem(py.fmt("A card is drawn.  You are told it is one of the %s.\nP(it is one of the %s) = a / b in lowest terms.\nFind b.", [g_desc, desc], true), f.denominator, "cards", d, ["count only inside the given group"]);
    }
    // blackjack: J, Q, K count 10, ace counts 1
    have = py.random.randint(12, 20);
    bust = py.sum((() => { const __r = []; for (const r of py.range(1, 14)) if (py.gt(py.add(have, py.min(r, 10)), 21)) __r.push(1); return __r; })());
    if (mode === "bjprob") {
        f = new Fraction(py.mul(bust, 4), 52);
        return new Problem(py.fmt("Blackjack.  Your hand totals %d.  J, Q, K count 10\nand an ace counts 1.  P(the next card busts you)\n= a / b in lowest terms.   Find b.", have), f.denominator, "cards", d, ["you bust above 21"]);
    }
    return new Problem(py.fmt("Blackjack.  Your hand totals %d.  J, Q, K count 10\nand an ace counts 1.  How many of the 13 ranks would\ntake you over 21 ?", have), bust, "cards", d, ["you bust above 21"]);
}

function g_pattern(d) {
    let group, k, odd, picks, primes, rule;
    primes = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47];
    rule = py.random.choice(py.add(["even", "square", "mult", "prime"], py.ge(d, 8) ? ["cube", "triangular"] : []));
    if (rule === "even") {
        picks = _distinct(() => py.random.randrange(2, 80, 2), 3);
        odd = py.random.randrange(3, 81, 2);
    } else if (rule === "square") {
        picks = _distinct(() => py.pow(py.random.randint(2, py.add(9, d)), 2), 3);
        odd = py.add(py.pow(py.random.randint(3, 12), 2), py.random.choice([-1, 1, 2]));
    } else if (rule === "cube") {
        picks = _distinct(() => py.pow(py.random.randint(2, 7), 3), 3);
        odd = py.add(py.pow(py.random.randint(2, 7), 3), py.random.choice([-1, 1, 2]));
    } else if (rule === "triangular") {
        picks = _distinct(() => ((n) => py.floordiv(py.mul(n, py.add(n, 1)), 2))(py.random.randint(3, 14)), 3);
        odd = ((n) => py.add(py.floordiv(py.mul(n, py.add(n, 1)), 2), 1))(py.random.randint(3, 14));
    } else if (rule === "mult") {
        k = py.random.choice([3, 4, 6, 7, 9, 11]);
        picks = _distinct(() => py.mul(k, py.random.randint(2, 14)), 3);
        odd = py.add(py.mul(k, py.random.randint(2, 14)), py.random.choice([1, 2, -1]));
    } else {
        picks = py.random.sample(primes, 3);
        odd = py.random.choice((() => { const __r = []; for (const v of py.range(4, 50)) if (!py.contains(primes, v)) __r.push(v); return __r; })());
    }
    while (py.contains(picks, odd)) {
        odd = py.iadd(odd, 1);
    }
    group = py.add(py.list(py.slice(picks, null, 3)), [odd]);
    py.random.shuffle(group);
    return PICK("Which one does NOT belong?", Array.from(py.iter(group), (v) => py.str(v)), group.index(odd), "pattern", d);
}

function g_compare(d) {
    let _, a, b, best, dists, mode, op, q, target, texts, v, vals;
    [vals, texts] = [[], []];
    for (_ of py.range(400)) {
        if (py.len(vals) === 4) {
            break;
        }
        [a, b] = [py.random.randint(3, py.add(9, d)), py.random.randint(3, py.add(9, d))];
        op = py.lt(d, 4) ? py.random.choice(["x", "+"]) : py.random.choice(["x", "x", "+", "-"]);
        v = op === "x" ? py.mul(a, b) : op === "+" ? py.add(a, b) : py.sub(a, b);
        if (py.contains(vals, v)) {
            continue;
        }
        vals.append(v);
        texts.append(py.fmt("%d %s %d", [a, op, b], true));
    }
    while (py.len(vals) < 4) {
        v = py.add(py.add(py.max(vals), py.len(vals)), 3);
        vals.append(v);
        texts.append(py.fmt("%d + %d", [py.sub(v, 1), 1], true));
    }
    mode = py.random.choice(["largest", "smallest", "closest"]);
    if (mode === "closest") {
        target = py.random.choice([40, 60, 80, 100, 120, 150]);
        dists = Array.from(py.iter(vals), (v) => py.abs(py.sub(v, target)));
        if (py.gt(dists.count(py.min(dists)), 1)) {
            mode = "largest";
        } else {
            best = dists.index(py.min(dists));
            return PICK(py.fmt("Which is CLOSEST to %d ?", target), texts, best, "compare", d, undefined, "trust your gut");
        }
    }
    if (mode === "largest") {
        [best, q] = [vals.index(py.max(vals)), "Which is LARGEST?"];
    } else {
        [best, q] = [vals.index(py.min(vals)), "Which is SMALLEST?"];
    }
    return PICK(q, texts, best, "compare", d, undefined, "trust your gut");
}

function g_estimate(d) {
    let a, ans, b, mode, n, p, r, txt;
    mode = py.random.choice(py.add(["mul", "div", "pct"], py.ge(d, 8) ? ["root", "compound"] : []));
    if (mode === "mul") {
        a = py.mul(py.random.randint(18, 60), py.random.choice([1, 10]));
        b = py.random.randint(13, 97);
        [ans, txt] = [py.mul(a, b), py.fmt("Estimate   %d x %d", [a, b], true)];
    } else if (mode === "div") {
        b = py.random.randint(7, 29);
        ans = py.random.randint(20, 400);
        a = py.add(py.mul(b, ans), py.random.randint(0, b - 1));
        txt = py.fmt("Estimate   %d / %d", [a, b], true);
    } else if (mode === "root") {
        n = py.random.randint(200, 9000);
        [ans, txt] = [py.pow(n, 0.5), py.fmt("Estimate   the square root of %d", n)];
    } else if (mode === "compound") {
        p = py.random.randint(200, 2000);
        r = py.random.choice([5, 8, 10, 12]);
        ans = py.mul(p, py.pow(py.add(1, py.div(r, 100.0)), 3));
        txt = py.fmt("Estimate   %d grown by %d%% per year for 3 years", [p, r], true);
    } else {
        p = py.random.choice([15, 22, 35, 43, 62, 78]);
        n = py.random.randint(120, 1800);
        [ans, txt] = [py.div(py.mul(n, p), 100.0), py.fmt("Estimate   %d%% of %d", [p, n], true)];
    }
    return new Problem(txt, ans, "estimate", d, undefined, undefined, undefined, undefined, py.mul(py.abs(ans), 0.12), undefined, "within 12% counts");
}

function g_flash(d) {
    let ans, digits, extra, mode, modes, n, q;
    extra = py.floordiv(py.add(_over(d), 1), 2);
    n = py.add(py.min(9, py.add(3, py.floordiv(d, 2))), extra);
    digits = py.range(n).map((_) => py.random.randint(1, 9));
    modes = py.add(py.add(["recall"], py.ge(d, 3) ? ["sum", "reverse"] : []), py.ge(d, 8) ? ["alternate", "largest"] : []);
    mode = py.random.choice(modes);
    if (mode === "recall") {
        [ans, q] = [py.int("".join(py.map(py.str, digits))), "Type the number you saw."];
    } else if (mode === "sum") {
        [ans, q] = [py.sum(digits), "Sum of the digits you saw?"];
    } else if (mode === "alternate") {
        ans = py.sum(py.slice(digits, null, null, 2));
        q = "Sum of the 1st, 3rd, 5th... digits you saw?";
    } else if (mode === "largest") {
        [ans, q] = [py.max(digits), "What was the LARGEST digit you saw?"];
    } else {
        ans = py.int("".join(py.map(py.str, py.reversed(digits))));
        q = "Type it BACKWARDS.";
    }
    return new Problem(q, ans, "flash", d, undefined, undefined, undefined, undefined, undefined, py.dict({text: " ".join(Array.from(py.iter(digits), (x) => py.str(x))), reveal: py.add(py.max(0.8, py.sub(2.6, py.mul(0.16, d))), py.mul(0.2, extra))}));
}

// ==================================================================
FUNCS = py.dict({arith: g_arith, chain: g_chain, rapid: g_rapid, volley: g_volley, seq: g_seq, algebra: g_algebra, simul: g_simul, matrix: g_matrix, absval: g_absval, logic: g_logic, truth: g_truth, pattern: g_pattern, compare: g_compare, estimate: g_estimate, flash: g_flash, logicprop: g_logicprop, statement: g_statement, syllogism: g_syllogism, settheory: g_settheory, complex: g_complex, geometry: g_geometry, conic: g_conic, waves: g_waves, energy: g_energy, moles: g_moles, functions: g_functions, relations: g_relations, exponential: g_exponential, logarithm: g_logarithm, limits: g_limits, continuity: g_continuity, calculus: g_calculus, integral: g_integral, byparts: g_byparts, probability: g_probability, cards: g_cards});
ALWAYS_CHOICE = ["truth", "pattern", "compare", "logicprop", "statement", "syllogism"];

function _to_choice(p) {
    let a, delta, group, guard, opts, spread;
    // FIXED: never convert a fractional answer - it would corrupt it
    if (py.bool(p.decimals)) {
        return p;
    }
    try {
        a = py.int(py.round(py.float(p.answer)));
    } catch (__e11) {
        py.__lastError = __e11;
        return p;
    }
    if (py.gt(py.abs(a - py.float(p.answer)), 1e-09) || py.gt(py.abs(a), py.pow(10, 7))) {
        return p;
    }
    spread = py.max(2, py.int(py.mul(py.abs(a), 0.18)) + 1);
    [opts, guard] = [py.set([a]), 0];
    while (py.len(opts) < 4 && py.lt(guard, 120)) {
        guard = py.iadd(guard, 1);
        delta = py.mul(py.random.choice([-1, 1]), py.random.randint(1, spread));
        if (py.random.random() < 0.35) {
            delta = py.mul(py.random.choice([-1, 1]), py.random.choice([1, 2, 10]));
        }
        opts.add(py.add(a, delta));
    }
    group = py.slice(py.list(opts), null, 4);
    if (!py.contains(group, a)) {
        py.setitem(group, 0, a);
    }
    py.random.shuffle(group);
    p.mode = "choice";
    p.choices = Array.from(py.iter(group), (v) => py.str(v));
    p.answer_index = group.index(a);
    p.time_limit = py.max(2.5, py.mul(p.time_limit, 0.8));
    return p;
}

function pick_kind(weights) {
    let acc, k, pool, r, tot, w;
    if (!py.bool(weights)) {
        return "arith";
    }
    if (py.contains(weights, ANY_KIND)) {
        return py.random.choice(KINDS);
    }
    [pool, tot] = [[], 0];
    for ([k, w] of weights.items()) {
        if (py.contains(FUNCS, k) && py.gt(w, 0)) {
            pool.append([k, w]);
            tot = py.iadd(tot, w);
        }
    }
    if (!py.bool(pool)) {
        return "arith";
    }
    [r, acc] = [py.random.uniform(0, tot), 0];
    for ([k, w] of py.iter(pool)) {
        acc = py.iadd(acc, w);
        if (py.le(r, acc)) {
            return k;
        }
    }
    return py.get(py.get(pool, -1), 0);
}

function make(kind = null, d = 3, mc_chance = null, force_choice = false) {
    let chance, p;
    d = py.max(1, py.min(MAXD, py.int(d)));
    if (py.eq(kind, ANY_KIND)) {
        kind = py.random.choice(KINDS);
    }
    kind = py.contains(FUNCS, kind) ? kind : py.random.choice(KINDS);
    try {
        p = py.get(FUNCS, kind)(d);
    } catch (__e12) {
        py.__lastError = __e12;
        p = g_arith(d);
    }
    if (p.mode === "type" && py.eq(p.tolerance, 0) && !py.bool(p.flash) && !py.bool(p.parts) && !py.bool(p.matrices) && !py.bool(p.decimals) && !py.contains(ALWAYS_CHOICE, kind)) {
        chance = mc_chance == null ? MC_CHANCE : mc_chance;
        if (py.bool(force_choice) || py.lt(py.random.random(), chance)) {
            p = _to_choice(p);
        }
    }
    return p;
}

// ==================================================================
//  PRACTICE  (Seaside Hotel, Game Bar - Night)
// ==================================================================
// any kind, picked per question
MIX = "mix";
DRILLS = [["drill_add", "add", "a + b"], ["drill_sub", "sub", "a - b"], ["drill_mul", "mul", "a x b"], ["drill_div", "div", "a / b"], ["drill_mix", "mix", "mixed  + - x /"]];
DRILL_OP = (() => { const __r = new PyDict(); for (const [k, op, _] of py.iter(DRILLS)) __r.__setitem__(k, op); return __r; })();
// clock multipliers offered in practice; 0 means no time limit
PRACTICE_TMULS = [0.25, 0.5, 0.75, 1.0, 1.5, 2.0, 3.0, 0];

function practice_label(kind) {
    let _, k, lbl;
    if (py.eq(kind, MIX)) {
        return "Everything (random)";
    }
    for ([k, _, lbl] of py.iter(DRILLS)) {
        if (py.eq(k, kind)) {
            return py.add("Drill:  ", lbl);
        }
    }
    return KIND_LABEL.get(kind, kind);
}

function std_time(kind, d) {
    // The usual clock for one question of this kind, or None for MIX.
    if (py.eq(kind, MIX)) {
        return null;
    }
    if (py.contains(DRILL_OP, kind)) {
        return time_for("drill", d);
    }
    if (kind === "volley") {
        return _volley_per(d);
    }
    return time_for(kind, d);
}

function practice_cfg(raw) {
    /*
     * Normalise a saved practice config, upgrading the pre-v4.6 shape
     * ({"op", "diff", "count", "time"}).
     */
    let count, d, kind, tmul, want;
    raw = py.dict(py.or(raw, () => py.dict()));
    kind = py.or(raw.get("kind"), () => py.add("drill_", py.str(raw.get("op", "add"))));
    if (py.ne(kind, MIX) && !py.contains(DRILL_OP, kind) && !py.contains(FUNCS, kind)) {
        kind = "drill_add";
    }
    d = py.max(1, py.min(MAXD, py.int(raw.get("diff", 3))));
    count = py.max(1, py.int(raw.get("count", 10)));
    if (py.contains(raw, "tmul")) {
        tmul = py.float(py.get(raw, "tmul"));
    } else {
        want = py.div(py.float(raw.get("time", 8.0)), py.or(std_time(kind, d), () => 8.0));
        tmul = py.mink((() => { const __r = []; for (const m of py.iter(PRACTICE_TMULS)) if (py.bool(m)) __r.push(m); return __r; })(), (m) => py.abs(py.sub(m, want)), undefined);
    }
    return py.dict({kind: kind, diff: d, count: count, tmul: tmul});
}

function make_practice(kind, d) {
    if (py.contains(DRILL_OP, kind)) {
        return make_custom(py.get(DRILL_OP, kind), d, std_time(kind, d));
    }
    return make(py.eq(kind, MIX) ? ANY_KIND : kind, d);
}

function make_custom(op, d, seconds) {
    // Practice drill: one simple sum with a chosen clock.
    let a, ans, b, hi, m, txt;
    hi = _hi(d);
    if (op === "mix") {
        op = py.random.choice(["add", "sub", "mul", "div"]);
    }
    if (op === "add") {
        [a, b] = [py.random.randint(2, hi), py.random.randint(2, hi)];
        [txt, ans] = [py.fmt("%d  +  %d  = ?", [a, b], true), py.add(a, b)];
    } else if (op === "sub") {
        [a, b] = [py.random.randint(2, hi), py.random.randint(2, hi)];
        if (py.gt(b, a)) {
            [a, b] = [b, a];
        }
        [txt, ans] = [py.fmt("%d  -  %d  = ?", [a, b], true), py.sub(a, b)];
    } else if (op === "mul") {
        m = py.max(3, py.int(py.mul(hi, 0.35)));
        [a, b] = [py.random.randint(2, m), py.random.randint(2, m)];
        [txt, ans] = [py.fmt("%d  x  %d  = ?", [a, b], true), py.mul(a, b)];
    } else {
        m = py.max(3, py.int(py.mul(hi, 0.3)));
        [b, ans] = [py.random.randint(2, m), py.random.randint(2, m)];
        txt = py.fmt("%d  /  %d  = ?", [py.mul(b, ans), b], true);
    }
    return new Problem(txt, ans, "arith", d, undefined, undefined, undefined, undefined, undefined, undefined, undefined, seconds);
}
});
