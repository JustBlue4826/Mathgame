# ============================================================
# problems.py  --  FULL REPLACEMENT  (v4.7)
#   36 question kinds · syllogisms · 3x3 and non-square matrices
#   real matrix inverses · fractional answers on Master
#   relations · difficulty 1-20 (stages still capped at 15)
#   v4.7: no fixed question banks - expressions are composed at random
#   (expression toolkit) and every answer is computed from them
# ============================================================
import random
import math
from fractions import Fraction

MAXD = 20                   # top of the difficulty scale (practice reaches it)
STAGE_MAXD = 15             # stage battles stay capped here for now
FRACD = 12                  # non-integer answers possible at or above this

KINDS = [
    "arith", "chain", "rapid", "volley", "seq", "algebra", "simul",
    "matrix", "absval", "logic", "truth", "pattern", "compare",
    "estimate", "flash",
    "logicprop", "statement", "syllogism", "settheory", "complex",
    "geometry", "conic", "waves", "energy", "moles", "functions",
    "relations", "exponential", "logarithm", "limits", "continuity",
    "calculus", "integral", "byparts", "probability", "cards",
]

# how the practice picker groups the kinds (every kind appears once)
KIND_GROUPS = [
    ("Speed & Arithmetic", ["arith", "chain", "rapid", "volley", "compare",
                            "estimate", "flash"]),
    ("Algebra & Number", ["seq", "algebra", "simul", "absval", "logic",
                          "pattern", "matrix", "complex"]),
    ("Logic & Sets", ["truth", "logicprop", "statement", "syllogism",
                      "settheory"]),
    ("Functions & Relations", ["functions", "relations", "exponential",
                               "logarithm"]),
    ("Calculus", ["limits", "continuity", "calculus", "integral", "byparts"]),
    ("Geometry & Science", ["geometry", "conic", "waves", "energy", "moles"]),
    ("Probability", ["probability", "cards"]),
]

KIND_LABEL = {
    "arith": "Arithmetic", "chain": "Order of Ops", "rapid": "Rapid Chain",
    "volley": "Volley", "seq": "Sequences", "algebra": "Algebra",
    "simul": "Simultaneous", "matrix": "Matrices", "absval": "Absolute Value",
    "logic": "Number Logic", "truth": "Logic Statements", "pattern": "Pattern ID",
    "compare": "Quick Compare", "estimate": "Estimation", "flash": "Memory Flash",
    "logicprop": "Propositional Logic", "statement": "Quantified Statements",
    "syllogism": "Syllogisms", "settheory": "Set Theory",
    "complex": "Complex Numbers", "geometry": "Geometry",
    "conic": "Conic Sections", "waves": "Waves", "energy": "Work & Energy",
    "moles": "Moles & Formulae", "functions": "Functions",
    "relations": "Relations",
    "exponential": "Exponentials", "logarithm": "Logarithms",
    "limits": "Limits", "continuity": "Continuity",
    "calculus": "Differentiation", "integral": "Integration",
    "byparts": "Integration by Parts", "probability": "Probability",
    "cards": "Card Probability",
}

KIND_BLURB = {
    "arith": "raw calculation speed", "chain": "operator precedence",
    "rapid": "memory under pressure", "volley": "sustained speed",
    "seq": "extrapolating a rule", "algebra": "symbol manipulation",
    "simul": "multi-step planning", "matrix": "structured computation",
    "absval": "case reasoning", "logic": "divisibility & factors",
    "truth": "validity of claims", "pattern": "spotting the outlier",
    "compare": "numeric intuition", "estimate": "approximation",
    "flash": "short-term recall", "logicprop": "truth tables & implication",
    "statement": "for-all and there-exists", "syllogism": "valid argument form",
    "settheory": "unions & intersections", "complex": "the imaginary axis",
    "geometry": "shape, area and volume", "conic": "circles and curves",
    "waves": "frequency and energy", "energy": "force, work and power",
    "moles": "chemical quantities", "functions": "mappings and inverses",
    "relations": "pairs, domains and properties",
    "exponential": "growth", "logarithm": "scale and orders",
    "limits": "approaching a value", "continuity": "unbroken behaviour",
    "calculus": "rates of change", "integral": "accumulated area",
    "byparts": "the product integral", "probability": "likelihood",
    "cards": "decks and hands",
}

# (base_seconds, seconds_removed_per_difficulty, floor)
TIME_PROFILE = {
    "arith": (18.0, 0.20, 8.0), "chain": (28.0, 0.30, 12.0),
    "rapid": (10.0, 0.10, 5.2), "volley": (10.0, 0.10, 5.0),
    "seq": (34.0, 0.35, 14.0), "algebra": (38.0, 0.35, 15.0),
    "simul": (72.0, 0.70, 30.0), "matrix": (66.0, 0.55, 26.0),
    "absval": (28.0, 0.25, 11.0), "logic": (30.0, 0.28, 12.0),
    "truth": (32.0, 0.28, 15.0), "pattern": (26.0, 0.25, 11.0),
    "compare": (13.0, 0.12, 6.0), "estimate": (24.0, 0.22, 10.0),
    "flash": (20.0, 0.20, 10.0),
    "logicprop": (95.0, 1.2, 45.0), "statement": (125.0, 1.6, 60.0),
    "syllogism": (110.0, 1.4, 52.0), "settheory": (105.0, 1.4, 50.0),
    "complex": (135.0, 1.8, 65.0), "geometry": (140.0, 1.6, 66.0),
    "conic": (165.0, 2.2, 80.0), "waves": (150.0, 1.8, 70.0),
    "energy": (140.0, 1.7, 66.0), "moles": (150.0, 1.8, 70.0),
    "functions": (125.0, 1.6, 60.0), "relations": (105.0, 1.4, 50.0),
    "exponential": (115.0, 1.4, 55.0),
    "logarithm": (115.0, 1.4, 55.0), "limits": (195.0, 2.6, 95.0),
    "continuity": (195.0, 2.6, 95.0), "calculus": (255.0, 3.4, 125.0),
    "integral": (315.0, 4.2, 155.0), "byparts": (430.0, 6.0, 205.0),
    "probability": (135.0, 1.7, 65.0), "cards": (125.0, 1.6, 60.0),
    "drill": (10.0, 0.25, 4.0),          # practice-only plain sums
}

# number range per difficulty; 16-20 exist only in practice for now
ARITH_HI = [0, 10, 14, 20, 30, 45, 70, 100, 150, 250, 400,
            520, 640, 780, 900, 1100,
            1300, 1600, 2000, 2500, 3000]
MC_CHANCE = 0.22
TF = ["TRUE", "FALSE"]
ANY_KIND = "__all__"


# ==================================================================
#  UTILITIES
# ==================================================================
def time_for(kind, d):
    base, per, floor = TIME_PROFILE.get(kind, (30.0, 0.5, 12.0))
    return max(floor, base - per * d)


def parse_num(s):
    s = str(s).strip().replace(" ", "").replace(",", "")
    if not s or s in ("-", ".", "/", "+"):
        return None
    try:
        if "/" in s:
            a, b = s.split("/", 1)
            return float(a) / float(b)
        return float(s)
    except Exception:
        return None


def _s(n):
    return "+ %d" % n if n >= 0 else "- %d" % abs(n)


def _sgn(n):
    return "-" if n < 0 else "+"


def _coef(c, var):
    if c == 1:
        return var
    if c == -1:
        return "-" + var
    return "%d%s" % (c, var)


def _hi(d):
    return ARITH_HI[min(max(int(d), 1), len(ARITH_HI) - 1)]


def _over(d):
    """Levels above the stage cap. Lets capped generators keep growing
    past 15 without changing anything at 1-15."""
    return max(0, int(d) - STAGE_MAXD)


def frac_ok(d):
    """Master-tier difficulties may produce non-integer answers."""
    return d >= FRACD


def _nz(lo, hi):
    """Random non-zero integer in range."""
    v = 0
    while v == 0:
        v = random.randint(lo, hi)
    return v


def _fmt(v):
    """Format a numeric answer for display."""
    f = float(v)
    if abs(f - round(f)) < 1e-9:
        return str(int(round(f)))
    return ("%.3f" % f).rstrip("0").rstrip(".")


def _distinct(fn, n, tries=200):
    """Collect n distinct values from a generator function."""
    out = []
    for _ in range(tries):
        v = fn()
        if v not in out:
            out.append(v)
            if len(out) == n:
                break
    while len(out) < n:
        out.append((out[-1] if out else 0) + len(out) + 1)
    return out


# ==================================================================
#  EXPRESSION TOOLKIT
#  Polynomials and elementary pieces that the generators combine at
#  random, so an expression is built fresh for every question instead of
#  being picked from a list, and its answer is computed from it.
#  A polynomial is a list of coefficients, lowest power first:
#  [3, 0, -2] is 3 - 2x^2. Coefficients are int or Fraction.
# ==================================================================
def _q(v):
    """Fraction -> int when it is whole."""
    if isinstance(v, Fraction) and v.denominator == 1:
        return int(v)
    return v


def P_trim(p):
    p = [_q(c) for c in p]
    while len(p) > 1 and p[-1] == 0:
        p.pop()
    return p or [0]


def P_add(p, q):
    n = max(len(p), len(q))
    return P_trim([(p[i] if i < len(p) else 0) + (q[i] if i < len(q) else 0)
                   for i in range(n)])


def P_scale(p, k):
    return P_trim([c * k for c in p])


def P_mul(p, q):
    out = [0] * (len(p) + len(q) - 1)
    for i, a in enumerate(p):
        for j, b in enumerate(q):
            out[i + j] += a * b
    return P_trim(out)


def P_pow(p, n):
    out = [1]
    for _ in range(n):
        out = P_mul(out, p)
    return out


def P_der(p):
    return P_trim([i * p[i] for i in range(1, len(p))] or [0])


def P_int(p):
    """Antiderivative with zero constant term."""
    return P_trim([0] + [Fraction(c) / (i + 1) for i, c in enumerate(p)])


def P_ev(p, x):
    v = 0
    for c in reversed(p):
        v = v * x + c
    return _q(v)


def P_deg(p):
    return len(P_trim(p)) - 1


def P_roots(roots, lead=1):
    """lead * (x - r1)(x - r2)..."""
    out = [lead]
    for r in roots:
        out = P_mul(out, [-r, 1])
    return out


def P_rand(deg, lo=-6, hi=7, sparse=0.25):
    """Random integer polynomial of exactly this degree."""
    low = [random.randint(lo, hi) if random.random() > sparse else 0
           for _ in range(deg)]
    return P_trim(low + [_nz(lo, hi)])


def P_is_int(p):
    return all(isinstance(_q(c), int) for c in p)


# ---- formatting ---------------------------------------------------
_FN_WORDS = ("sin", "cos", "tan", "ln", "sqrt", "arc", "log")


def _num(v):
    v = _q(v)
    if isinstance(v, Fraction):
        return "%d/%d" % (v.numerator, v.denominator)
    return str(v)


def _term(c, body):
    """|c| times body, without the sign."""
    m = abs(_q(c))
    if body == "":
        return _num(m)
    if m == 1:
        return body
    if isinstance(m, Fraction):
        return "(%s)%s" % (_num(m), body)
    sep = " " if body.startswith(_FN_WORDS) else ""
    return _num(m) + sep + body


def _sum(parts):
    """[(coef, body), ...] -> '3x^2 - x + 4'. body '' is a constant."""
    out = ""
    for c, body in parts:
        if c == 0:
            continue
        t = _term(c, body)
        if not out:
            out = ("-" if c < 0 else "") + t
        else:
            out += (" - " if c < 0 else " + ") + t
    return out or "0"


def _xpow(n, var="x"):
    return "" if n == 0 else (var if n == 1 else "%s^%d" % (var, n))


def P_str(p, var="x"):
    p = P_trim(p)
    return _sum([(p[i], _xpow(i, var)) for i in range(len(p) - 1, -1, -1)])


def _ax(a, var="x"):
    """2 -> '2x', 1 -> 'x', -1 -> '-x'."""
    return _sum([(a, var)])


def _grp(s):
    """Bracket an expression that has more than one term."""
    return "(%s)" % s if (" + " in s or " - " in s) else s


def _join(texts):
    """Add signed expressions: ['x^2', '-3 sin(x)'] -> 'x^2 - 3 sin(x)'."""
    out = ""
    for t in texts:
        if not out:
            out = t
        elif t.startswith("-"):
            out += " - " + t[1:]
        else:
            out += " + " + t
    return out


def _e(a):
    return "e^x" if a == 1 else "e^(%s)" % _ax(a)


def _trig(fn, a):
    return "%s(%s)" % (fn, _ax(a))


def _pi_over(n):
    return "pi" if n == 1 else "pi/%d" % n


def _letters(n):
    """Coefficient names that never clash with the constant C."""
    return ["A", "B", "D", "E", "G", "H", "J", "K"][:n]


class Problem:
    def __init__(self, prompt, answer, kind, difficulty, lines=None,
                 mode="type", choices=None, answer_index=0, tolerance=0.0,
                 flash=None, hint="", time_limit=None, decimals=False):
        self.prompt = prompt
        self.answer = answer
        self.kind = kind
        self.difficulty = difficulty
        self.lines = lines or []
        self.mode = mode
        self.choices = choices or []
        self.answer_index = answer_index
        self.tolerance = float(tolerance)
        self.flash = flash
        self.hint = hint
        self.decimals = decimals
        self.parts = []
        self.per_part = 0.0
        self.matrices = []
        if decimals and self.tolerance <= 0:
            self.tolerance = 0.011
        self.time_limit = float(time_limit) if time_limit \
            else time_for(kind, difficulty)

    def check(self, text):
        v = parse_num(text)
        if v is None:
            return False
        return abs(v - float(self.answer)) <= self.tolerance + 1e-6

    def check_choice(self, i):
        return i == self.answer_index

    def answer_text(self):
        if self.mode == "choice":
            return str(self.choices[self.answer_index])
        return _fmt(self.answer)


def TFP(prompt, is_true, kind, d, lines=None, hint=""):
    return Problem(prompt, None, kind, d, lines=lines, mode="choice",
                   choices=TF, answer_index=0 if is_true else 1, hint=hint)


def PICK(prompt, options, correct_index, kind, d, lines=None, hint=""):
    return Problem(prompt, None, kind, d, lines=lines, mode="choice",
                   choices=options, answer_index=correct_index, hint=hint)


def MX(name, rows):
    return {"name": name, "rows": [list(r) for r in rows]}


# ==================================================================
#  CORE ARITHMETIC FAMILY
# ==================================================================
def g_arith(d):
    hi = _hi(d)
    if d >= 9 and random.random() < 0.30:
        # three-term mixed, or a power
        if random.random() < 0.5:
            a = random.randint(2, max(3, hi // 9))
            n = random.choice([2, 2, 3] + ([4] if d >= 12 else []))
            b = random.randint(2, hi // 3)
            return Problem("%d^%d  +  %d  = ?" % (a, n, b), a ** n + b,
                           "arith", d, hint="powers first")
        a, b, c = (random.randint(2, hi // 2) for _ in range(3))
        return Problem("%d  +  %d  -  %d  = ?" % (a, b, c), a + b - c,
                       "arith", d)
    ops = ["+", "-"] + (["*"] if d >= 2 else []) + (["/"] if d >= 4 else [])
    op = random.choice(ops)
    if op == "+":
        a, b = random.randint(2, hi), random.randint(2, hi)
        ans = a + b
    elif op == "-":
        a, b = random.randint(2, hi), random.randint(2, hi)
        if d < 4 and b > a:
            a, b = b, a
        ans = a - b
    elif op == "*":
        m = max(3, int(hi * 0.35))
        a, b = random.randint(2, m), random.randint(2, m)
        ans = a * b
    else:
        m = max(3, int(hi * 0.30))
        b, ans = random.randint(2, m), random.randint(2, m)
        a = b * ans
    sym = {"+": "+", "-": "-", "*": "x", "/": "/"}[op]
    return Problem("%d  %s  %d  = ?" % (a, sym, b), ans, "arith", d)


def g_chain(d):
    hi = max(4, int(_hi(d) * 0.40))
    a, b = random.randint(2, hi), random.randint(2, hi)
    c = random.randint(2, max(3, hi // 2))
    e = random.randint(2, max(3, hi // 3))
    simple = {
        "a+b*c": (a + b * c, "%d  +  %d x %d  = ?" % (a, b, c)),
        "(a+b)*c": ((a + b) * c, "(%d + %d)  x  %d  = ?" % (a, b, c)),
        "a*b-c": (a * b - c, "%d x %d  -  %d  = ?" % (a, b, c)),
        "a*(b-c)": (a * (b - c), "%d  x  (%d - %d)  = ?" % (a, b, c)),
        "a+b-c": (a + b - c, "%d  +  %d  -  %d  = ?" % (a, b, c)),
        "a*b+a*c": (a * b + a * c, "%d x %d  +  %d x %d  = ?" % (a, b, a, c)),
        "(a-b)*c+a": ((a - b) * c + a, "(%d - %d)  x  %d  +  %d  = ?"
                      % (a, b, c, a)),
    }
    hard = {
        "nest": (a * (b + c * e), "%d  x  (%d + %d x %d)  = ?" % (a, b, c, e)),
        "twogrp": ((a + b) * (c + e), "(%d + %d)  x  (%d + %d)  = ?"
                   % (a, b, c, e)),
        "sqterm": (a * a + b * c, "%d^2  +  %d x %d  = ?" % (a, b, c)),
        "divmix": (a * b + (c * e) // c, "%d x %d  +  (%d x %d) / %d  = ?"
                   % (a, b, c, e, c)),
        "deep": (((a + b) * c) - e * 2, "((%d + %d) x %d)  -  %d x 2  = ?"
                 % (a, b, c, e)),
    }
    tbl = simple if d < 7 else (hard if random.random() < 0.62 else simple)
    ans, txt = tbl[random.choice(list(tbl))]
    return Problem(txt, ans, "chain", d,
                   lines=["powers, then x and /, then + and -"])


def g_rapid(d):
    steps = 3 + min(4, d // 3) + (_over(d) + 1) // 2
    cur = random.randint(3, 9)
    expr = str(cur)
    for _ in range(steps):
        pool = ["+", "-", "x"] + (["/"] if d >= 4 else [])
        op = random.choice(pool)
        if op == "/":
            divs = [k for k in (2, 3, 4, 5) if cur and cur % k == 0]
            if not divs:
                op = "+"
            else:
                v = random.choice(divs)
                cur //= v
                expr = "(%s / %d)" % (expr, v)
                continue
        if op == "-" and cur < 6:
            op = "+"
        if op == "+":
            v = random.randint(2, 8 + d)
            cur += v
        elif op == "-":
            v = random.randint(2, min(8 + d, cur - 1))
            cur -= v
        else:
            v = random.choice([2, 3] + ([4] if d >= 5 else []))
            cur *= v
        expr = "(%s %s %d)" % (expr, op, v)
    if expr.startswith("(") and expr.endswith(")"):
        depth, outer = 0, True
        for i, ch in enumerate(expr):
            if ch == "(":
                depth += 1
            elif ch == ")":
                depth -= 1
                if depth == 0 and i < len(expr) - 1:
                    outer = False
                    break
        if outer:
            expr = expr[1:-1]
    return Problem(expr + "  = ?", cur, "rapid", d,
                   lines=["innermost bracket first"], hint="GO FAST")


def _volley_per(d):
    """Seconds for EACH part of a volley."""
    return max(2.4, 6.0 - 0.22 * d)


def g_volley(d):
    n = max(3, min(7, 3 + d // 2)) + (_over(d) + 1) // 2
    hi = 9 + 4 * d
    parts = []
    for _ in range(n):
        a, b = random.randint(2, hi), random.randint(2, hi)
        r = random.random()
        if d >= 6 and r < 0.25:
            x, y = random.randint(2, 6 + d // 2), random.randint(2, 6 + d // 2)
            parts.append({"prompt": "%d  x  %d  = ?" % (x, y), "answer": x * y})
        elif d >= 3 and r < 0.55:
            if b > a:
                a, b = b, a
            parts.append({"prompt": "%d  -  %d  = ?" % (a, b), "answer": a - b})
        else:
            parts.append({"prompt": "%d  +  %d  = ?" % (a, b), "answer": a + b})
    per = _volley_per(d)
    p = Problem("VOLLEY   -   %d in a row" % n, 0, "volley", d,
                lines=["answer each one, Enter fires the next"],
                hint="KEEP UP", time_limit=per)
    p.parts = parts
    p.per_part = per
    return p


def g_seq(d):
    pool = ["arith", "geom", "fib"]
    if d >= 4:
        pool += ["quad", "alt"]
    if d >= 6:
        pool += ["diff2", "mixed"]
    if d >= 9:
        pool += ["recur", "prodsum", "cube"]
    t = random.choice(pool)
    if t == "arith":
        s, st = random.randint(1, 12), random.randint(2, 4 + d)
        terms = [s + st * i for i in range(6)]
    elif t == "geom":
        s = random.randint(1, 4)
        r = random.choice([2, 2, 3] + ([4] if d >= 5 else []))
        terms = [s * (r ** i) for i in range(6)]
    elif t == "fib":
        a, b = random.randint(1, 5), random.randint(2, 8)
        terms = [a, b]
        for _ in range(4):
            terms.append(terms[-1] + terms[-2])
    elif t == "quad":
        c, k = random.randint(0, 6), random.randint(1, 3)
        terms = [k * (i + 1) ** 2 + c for i in range(6)]
    elif t == "cube":
        k = random.randint(1, 2)
        c = random.randint(0, 5)
        terms = [k * (i + 1) ** 3 + c for i in range(6)]
    elif t == "diff2":
        start, step, inc = (random.randint(2, 9), random.randint(1, 4),
                            random.randint(1, 3))
        terms, cur, st = [start], start, step
        for _ in range(5):
            cur += st
            st += inc
            terms.append(cur)
    elif t == "recur":
        a = random.randint(1, 4)
        m = random.choice([2, 3])
        add = random.randint(1, 6)
        terms = [a]
        for _ in range(5):
            terms.append(terms[-1] * m + add)
    elif t == "prodsum":
        a, b = random.randint(1, 4), random.randint(2, 5)
        terms = [a, b]
        for _ in range(4):
            terms.append(terms[-1] * terms[-2] % 1000 if d >= 12
                         else terms[-1] + terms[-2] * 2)
    elif t == "mixed":
        s, add = random.randint(2, 9), random.randint(2, 7)
        terms = [s]
        for i in range(5):
            terms.append(terms[-1] * 2 if i % 2 == 0 else terms[-1] + add)
    else:
        s = random.randint(2, 9)
        st = random.randint(2, 7)
        terms = [s + st * i if i % 2 == 0 else -(s + st * i) for i in range(6)]
    ask_term = d >= 8 and random.random() < 0.30
    if ask_term:
        k = random.randint(7, 9)
        if t == "arith":
            st = terms[1] - terms[0]
            ans = terms[0] + st * (k - 1)
        elif t == "geom":
            r = terms[1] // terms[0]
            ans = terms[0] * r ** (k - 1)
        else:
            ask_term = False
        if ask_term:
            return Problem("%s,  ...\nFind term number %d."
                           % (",  ".join(str(x) for x in terms[:5]), k),
                           ans, "seq", d, lines=["find the rule first"])
    return Problem("%s,   ?" % ",  ".join(str(x) for x in terms[:5]),
                   terms[5], "seq", d)


def g_algebra(d):
    if d >= 9 and random.random() < 0.35:
        # quadratic with integer roots
        r1, r2 = _nz(-8, 9), _nz(-8, 9)
        b, c = -(r1 + r2), r1 * r2
        ask = random.choice(["larger", "smaller", "sum", "product"])
        ans = {"larger": max(r1, r2), "smaller": min(r1, r2),
               "sum": r1 + r2, "product": r1 * r2}[ask]
        word = {"larger": "the LARGER root", "smaller": "the SMALLER root",
                "sum": "the SUM of the roots",
                "product": "the PRODUCT of the roots"}[ask]
        return Problem("x^2 %s %s = 0\nFind %s." % (_s(b) + "x", _s(c), word),
                       ans, "algebra", d, lines=["factorise, or use -b/2a"])
    if d >= 11 and random.random() < 0.30:
        # rational equation, answer may be fractional on Master
        a, b = random.randint(2, 7), random.randint(2, 9)
        c = random.randint(2, 7)
        e = random.randint(1, 12)
        val = Fraction(e - b, a - c) if a != c else Fraction(1)
        if a == c:
            a += 1
            val = Fraction(e - b, a - c)
        dec = frac_ok(d) and val.denominator != 1
        if not dec:
            x = random.randint(-9, 12)
            return Problem("%s %s = %s %s        x = ?"
                           % (_coef(a, "x"), _s(b), _coef(c, "x"),
                              _s((a - c) * x + b)), x, "algebra", d)
        return Problem("%s %s = %s %s        x = ?"
                       % (_coef(a, "x"), _s(b), _coef(c, "x"), _s(e)),
                       float(val), "algebra", d, decimals=True,
                       lines=["the answer is not a whole number",
                              "give 2 decimal places"])
    x = random.randint(1, 12) if d < 5 else random.randint(-9, 12)
    if d < 6:
        a, b = random.randint(2, 3 + d), random.randint(-12, 12)
        return Problem("%s %s = %d        x = ?"
                       % (_coef(a, "x"), _s(b), a * x + b), x, "algebra", d)
    if d >= 8 and random.random() < 0.35:
        a = random.randint(2, 6)
        b = random.randint(1, 9)
        c = random.randint(2, 5)
        return Problem("%d(%s %s) = %d        x = ?"
                       % (a, _coef(c, "x"), _s(b), a * (c * x + b)),
                       x, "algebra", d, lines=["expand the bracket first"])
    a = random.randint(3, 5 + d // 2)
    a2 = random.randint(1, a - 1)
    b = random.randint(-12, 12)
    return Problem("%s %s = %s %s        x = ?"
                   % (_coef(a, "x"), _s(b), _coef(a2, "x"),
                      _s((a - a2) * x + b)), x, "algebra", d)


def g_simul(d):
    if d >= 8 and random.random() < (0.30 if d < 11 else 0.55):
        return _simul3(d)
    x, y = random.randint(-6, 9), random.randint(-6, 9)
    lim = 2 + d // 3
    a1 = b1 = a2 = b2 = 1
    for _ in range(80):
        a1, b1 = random.randint(1, lim), random.randint(1, lim)
        a2, b2 = random.randint(1, lim), random.randint(1, lim)
        if d >= 6:
            b1 *= random.choice([1, -1])
            a2 *= random.choice([1, -1])
        if a1 * b2 - a2 * b1 != 0:
            break
    ask = random.choice(["x", "y", "x + y", "x - y"] if d >= 7
                        else ["x", "y", "x + y"])
    ans = {"x": x, "y": y, "x + y": x + y, "x - y": x - y}[ask]
    lines = ["%s %sy = %d" % (_coef(a1, "x"), _s(b1), a1 * x + b1 * y),
             "%s %sy = %d" % (_coef(a2, "x"), _s(b2), a2 * x + b2 * y)]
    return Problem("Find  %s" % ask, ans, "simul", d, lines=lines,
                   hint="eliminate one variable")


def _simul3(d):
    x, y, z = (random.randint(-5, 7) for _ in range(3))
    lim = 2 + d // 4
    rows = []
    for _ in range(3):
        a = _nz(-lim, lim)
        b = _nz(-lim, lim)
        c = _nz(-lim, lim)
        rows.append((a, b, c))
    # guarantee a non-singular system
    det = (rows[0][0] * (rows[1][1] * rows[2][2] - rows[1][2] * rows[2][1])
           - rows[0][1] * (rows[1][0] * rows[2][2] - rows[1][2] * rows[2][0])
           + rows[0][2] * (rows[1][0] * rows[2][1] - rows[1][1] * rows[2][0]))
    if det == 0:
        rows[0] = (rows[0][0] + 1, rows[0][1], rows[0][2] + 2)
    lines = []
    for a, b, c in rows:
        rhs = a * x + b * y + c * z
        lines.append("%s %sy %sz = %d" % (_coef(a, "x"), _s(b), _s(c), rhs))
    ask = random.choice(["x", "y", "z", "x + y + z"])
    ans = {"x": x, "y": y, "z": z, "x + y + z": x + y + z}[ask]
    return Problem("Three equations, three unknowns.\nFind  %s" % ask,
                   ans, "simul", d, lines=lines,
                   hint="eliminate z first", time_limit=time_for("simul", d) * 1.5)


# ==================================================================
#  MATRICES  —  2x2, 3x3, non-square, real inverses
# ==================================================================
def _rand_mat(r, c, lo, hi):
    return [[random.randint(lo, hi) for _ in range(c)] for _ in range(r)]


def _det2(m):
    return m[0][0] * m[1][1] - m[0][1] * m[1][0]


def _det3(m):
    return (m[0][0] * (m[1][1] * m[2][2] - m[1][2] * m[2][1])
            - m[0][1] * (m[1][0] * m[2][2] - m[1][2] * m[2][0])
            + m[0][2] * (m[1][0] * m[2][1] - m[1][1] * m[2][0]))


def _mul(a, b):
    n, m, p = len(a), len(b), len(b[0])
    return [[sum(a[i][k] * b[k][j] for k in range(m)) for j in range(p)]
            for i in range(n)]


def g_matrix(d):
    if d >= 11 and random.random() < 0.38:
        return _matrix_big(d)
    lo, hi = (-4, 8) if d >= 4 else (1, 7)
    A = _rand_mat(2, 2, lo, hi)
    B = _rand_mat(2, 2, lo, hi)
    pool = ["det", "trace", "add"]
    if d >= 3:
        pool += ["scal", "mul"]
    if d >= 6:
        pool += ["det", "mul", "inv", "adj"]
    if d >= 9:
        pool += ["inv", "power", "solve"]
    mode = random.choice(pool)

    if mode == "det":
        p = Problem("det(A) = ?", _det2(A), "matrix", d,
                    lines=["ad - bc"])
        p.matrices = [MX("A", A)]
        return p
    if mode == "trace":
        p = Problem("trace(A) = ?", A[0][0] + A[1][1], "matrix", d)
        p.matrices = [MX("A", A)]
        return p
    if mode == "add":
        k = random.choice([1, 1, 2, -1])
        r, c = random.randint(0, 1), random.randint(0, 1)
        if k == 1:
            p = Problem("Entry of  A + B  at row %d, column %d = ?"
                        % (r + 1, c + 1), A[r][c] + B[r][c], "matrix", d)
        else:
            p = Problem("Entry of  A %s %dB  at row %d, column %d = ?"
                        % ("+" if k > 0 else "-", abs(k), r + 1, c + 1),
                        A[r][c] + k * B[r][c], "matrix", d)
        p.matrices = [MX("A", A), MX("B", B)]
        return p
    if mode == "scal":
        k = random.randint(2, 5)
        r, c = random.randint(0, 1), random.randint(0, 1)
        p = Problem("Entry of  %dA  at row %d, column %d = ?"
                    % (k, r + 1, c + 1), k * A[r][c], "matrix", d)
        p.matrices = [MX("A", A)]
        return p
    if mode == "adj":
        r, c = random.randint(0, 1), random.randint(0, 1)
        adj = [[A[1][1], -A[0][1]], [-A[1][0], A[0][0]]]
        p = Problem("The adjugate of A is the matrix of cofactors, transposed.\n"
                    "Entry of  adj(A)  at row %d, column %d = ?" % (r + 1, c + 1),
                    adj[r][c], "matrix", d,
                    lines=["swap a and d, negate b and c"])
        p.matrices = [MX("A", A)]
        return p
    if mode == "inv":
        return _matrix_inverse(d)
    if mode == "power":
        A = _rand_mat(2, 2, 1, 5)
        A2 = _mul(A, A)
        r, c = random.randint(0, 1), random.randint(0, 1)
        p = Problem("Entry of  A^2  at row %d, column %d = ?" % (r + 1, c + 1),
                    A2[r][c], "matrix", d, lines=["A^2 means A times A"])
        p.matrices = [MX("A", A)]
        return p
    if mode == "solve":
        x, y = random.randint(-5, 8), random.randint(-5, 8)
        A = _rand_mat(2, 2, 1, 5)
        while _det2(A) == 0:
            A = _rand_mat(2, 2, 1, 5)
        b = [A[0][0] * x + A[0][1] * y, A[1][0] * x + A[1][1] * y]
        ask = random.choice(["x", "y"])
        p = Problem("A times the column vector (x, y) equals (%d, %d).\nFind %s."
                    % (b[0], b[1], ask), x if ask == "x" else y, "matrix", d,
                    lines=["this is a 2x2 system in disguise"])
        p.matrices = [MX("A", A)]
        return p
    A = _rand_mat(2, 2, 1, 6)
    B = _rand_mat(2, 2, 1, 6)
    C = _mul(A, B)
    r, c = random.randint(0, 1), random.randint(0, 1)
    p = Problem("Entry of  A x B  at row %d, column %d = ?" % (r + 1, c + 1),
                C[r][c], "matrix", d, lines=["row of A dotted with column of B"])
    p.matrices = [MX("A", A), MX("B", B)]
    return p


def _matrix_inverse(d):
    """
    A real inverse question. The determinant is deliberately NOT 1, so
    the player must divide by it - but the requested entry is chosen to
    land on a whole number.
    """
    for _ in range(300):
        A = _rand_mat(2, 2, -6, 8)
        det = _det2(A)
        if det in (0, 1, -1) or abs(det) > 12:
            continue
        adj = [[A[1][1], -A[0][1]], [-A[1][0], A[0][0]]]
        good = [(r, c) for r in range(2) for c in range(2)
                if adj[r][c] % det == 0]
        if not good:
            continue
        r, c = random.choice(good)
        p = Problem("Find the entry of  A inverse  at row %d, column %d."
                    % (r + 1, c + 1), adj[r][c] // det, "matrix", d,
                    lines=["A inverse = (1 / det A) x adj(A)",
                           "other entries may be fractions - this one is not"],
                    hint="divide by the determinant")
        p.matrices = [MX("A", A)]
        return p
    A = _rand_mat(2, 2, 1, 6)
    p = Problem("det(A) = ?", _det2(A), "matrix", d)
    p.matrices = [MX("A", A)]
    return p


def _matrix_big(d):
    """3x3 and non-square work, for the late-game matrix stages."""
    mode = random.choice(["det3", "mul23", "dim", "trace3", "mul33", "rowcol"])
    if mode == "det3":
        A = _rand_mat(3, 3, -3, 6)
        p = Problem("det(A) = ?", _det3(A), "matrix", d,
                    lines=["expand along the first row"],
                    time_limit=time_for("matrix", d) * 1.4)
        p.matrices = [MX("A", A)]
        return p
    if mode == "trace3":
        A = _rand_mat(3, 3, -4, 9)
        p = Problem("trace(A) = ?", A[0][0] + A[1][1] + A[2][2], "matrix", d,
                    lines=["sum of the leading diagonal"])
        p.matrices = [MX("A", A)]
        return p
    if mode == "mul23":
        A = _rand_mat(2, 3, -3, 6)
        B = _rand_mat(3, 2, -3, 6)
        C = _mul(A, B)
        r, c = random.randint(0, 1), random.randint(0, 1)
        p = Problem("A is 2x3 and B is 3x2, so A x B is 2x2.\n"
                    "Entry of  A x B  at row %d, column %d = ?" % (r + 1, c + 1),
                    C[r][c], "matrix", d,
                    lines=["three products per entry"],
                    time_limit=time_for("matrix", d) * 1.3)
        p.matrices = [MX("A", A), MX("B", B)]
        return p
    if mode == "mul33":
        A = _rand_mat(3, 3, 1, 5)
        B = _rand_mat(3, 3, 1, 5)
        C = _mul(A, B)
        r, c = random.randint(0, 2), random.randint(0, 2)
        p = Problem("Entry of  A x B  at row %d, column %d = ?" % (r + 1, c + 1),
                    C[r][c], "matrix", d,
                    time_limit=time_for("matrix", d) * 1.3)
        p.matrices = [MX("A", A), MX("B", B)]
        return p
    if mode == "rowcol":
        A = _rand_mat(3, 4, -3, 7)
        which = random.choice(["row", "col"])
        if which == "row":
            r = random.randint(0, 2)
            p = Problem("Sum of row %d of A = ?" % (r + 1), sum(A[r]),
                        "matrix", d)
        else:
            c = random.randint(0, 3)
            p = Problem("Sum of column %d of A = ?" % (c + 1),
                        sum(A[r][c] for r in range(3)), "matrix", d)
        p.matrices = [MX("A", A)]
        return p
    r1, c1 = random.choice([(2, 3), (3, 2), (3, 4), (4, 3), (2, 4)])
    c2 = random.choice([2, 3, 4])
    A = _rand_mat(r1, c1, 1, 5)
    B = _rand_mat(c1, c2, 1, 5)
    ask = random.choice(["rows", "cols", "entries"])
    ans = {"rows": r1, "cols": c2, "entries": r1 * c2}[ask]
    word = {"rows": "How many ROWS does A x B have?",
            "cols": "How many COLUMNS does A x B have?",
            "entries": "How many entries does A x B have in total?"}[ask]
    p = Problem("A is %dx%d and B is %dx%d.\n%s" % (r1, c1, c1, c2, word),
                ans, "matrix", d,
                lines=["(m x n) times (n x p) gives (m x p)"])
    p.matrices = [MX("A", A), MX("B", B)]
    return p


def g_absval(d):
    modes = ["eval"]
    if d >= 3:
        modes += ["solve", "count"]
    if d >= 8:
        modes += ["nested", "ineq"]
    mode = random.choice(modes)
    if mode == "eval":
        a, b = random.randint(-15 - d, 20 + d), random.randint(-15 - d, 20 + d)
        c = random.randint(-12, 12)
        if d >= 5:
            k = random.randint(2, 4)
            return Problem("|%d - %d|  -  %d|%d|  = ?" % (a, b, k, c),
                           abs(a - b) - k * abs(c), "absval", d)
        return Problem("|%d - %d|  +  |%d|  = ?" % (a, b, c),
                       abs(a - b) + abs(c), "absval", d)
    if mode == "nested":
        a, b, c = (random.randint(-12, 15) for _ in range(3))
        return Problem("| |%d - %d| - %d |  = ?" % (a, b, c),
                       abs(abs(a - b) - c), "absval", d,
                       lines=["innermost absolute value first"])
    if mode == "ineq":
        a = random.randint(-6, 9)
        b = random.randint(2, 9 + d)
        lo, hi = a - b, a + b
        return Problem("How many INTEGERS x satisfy  |x %s %d| < %d ?"
                       % (_sgn(-a), abs(a), b), 2 * b - 1, "absval", d,
                       lines=["the solution is an open interval"])
    if mode == "solve":
        a, b = random.randint(-9, 12), random.randint(1, 9 + d)
        want = random.choice(["larger", "smaller", "sum", "product"])
        ans = {"larger": a + b, "smaller": a - b, "sum": 2 * a,
               "product": (a + b) * (a - b)}[want]
        word = {"larger": "the LARGER solution",
                "smaller": "the SMALLER solution",
                "sum": "the SUM of the two solutions",
                "product": "the PRODUCT of the two solutions"}[want]
        return Problem("|x %s %d| = %d\nGive %s."
                       % (_sgn(-a), abs(a), b, word), ans, "absval", d)
    n = random.randint(3, 9 + d)
    return Problem("How many integers x satisfy  |x| <= %d ?" % n,
                   2 * n + 1, "absval", d)


def g_logic(d):
    pool = ["mod", "count", "gcd", "lcm", "digits"]
    if d >= 7:
        pool += ["divisors", "modpow", "lastdigit"]
    if d >= 10:
        pool += ["crt", "totient"]
    t = random.choice(pool)
    if t == "mod":
        a, b = random.randint(40, 60 + 90 * d), random.randint(3, 9 + d)
        return Problem("Remainder of %d / %d = ?" % (a, b), a % b, "logic", d)
    if t == "count":
        k = random.choice([3, 4, 6, 7, 8, 9, 11])
        n = random.choice([50, 100, 150, 200, 300, 500])
        return Problem("Multiples of %d from 1 to %d ?" % (k, n), n // k,
                       "logic", d)
    if t == "gcd":
        a, b = (random.randint(12, 40 + 20 * d) for _ in range(2))
        return Problem("GCD(%d, %d) = ?" % (a, b), math.gcd(a, b), "logic", d)
    if t == "lcm":
        a, b = (random.randint(4, 12 + d) for _ in range(2))
        return Problem("LCM(%d, %d) = ?" % (a, b), a * b // math.gcd(a, b),
                       "logic", d)
    if t == "divisors":
        n = 1
        while n < 24:
            n = (2 ** random.randint(0, 4) * 3 ** random.randint(0, 2)
                 * 5 ** random.randint(0, 1) * 7 ** random.randint(0, 1))
        cnt = sum(1 for k in range(1, n + 1) if n % k == 0)
        return Problem("How many positive divisors does %d have ?" % n, cnt,
                       "logic", d, lines=["use the prime factorisation"])
    if t == "modpow":
        a = random.randint(2, 9)
        e = random.randint(5, 30)
        m = random.choice([5, 7, 9, 10, 11, 13])
        return Problem("Find the remainder when %d^%d is divided by %d."
                       % (a, e, m), pow(a, e, m), "logic", d,
                       lines=["look for a repeating cycle"])
    if t == "lastdigit":
        a = random.randint(2, 19)
        e = random.randint(8, 60)
        return Problem("What is the LAST DIGIT of %d^%d ?" % (a, e),
                       pow(a, e, 10), "logic", d,
                       lines=["last digits repeat in a short cycle"])
    if t == "crt":
        m1, m2 = 2, 2
        while math.gcd(m1, m2) != 1:
            m1, m2 = random.randint(3, 9), random.randint(4, 11)
        r1, r2 = random.randint(0, m1 - 1), random.randint(0, m2 - 1)
        n = 0
        for k in range(m1 * m2):
            if k % m1 == r1 and k % m2 == r2:
                n = k
                break
        return Problem("Find the SMALLEST non-negative integer n with\n"
                       "n mod %d = %d   and   n mod %d = %d."
                       % (m1, r1, m2, r2), n, "logic", d)
    if t == "totient":
        n = random.randint(9, 30 + 3 * d)
        cnt = sum(1 for k in range(1, n) if math.gcd(k, n) == 1)
        return Problem("How many integers from 1 to %d are coprime with %d ?"
                       % (n - 1, n), cnt, "logic", d,
                       lines=["coprime means gcd equals 1"])
    n = random.randint(100, 10 ** (2 + min(d // 2, 4)))
    return Problem("Sum the digits of %d" % n, sum(int(c) for c in str(n)),
                   "logic", d)


# ==================================================================
#  LOGIC FAMILY  —  rebuilt from scratch
# ==================================================================
# ------------------------------------------------------------------
#  claims: random statements whose truth is computed, never stored
# ------------------------------------------------------------------
def _isprime(n):
    return n > 1 and all(n % k for k in range(2, int(n ** 0.5) + 1))


def _not_div(lo, hi, b):
    """A number in [lo, hi] that b does NOT divide."""
    for _ in range(100):
        a = random.randint(lo, hi)
        if a % b:
            return a
    return b * random.randint(2, 6) + 1


def _cl_divides(want):
    b = random.randint(2, 12)
    a = b * random.randint(2, 6) if want else _not_div(b + 1, 72, b)
    form = random.choice(["If n is divisible by %d, then n is divisible by %d.",
                          "Every multiple of %d is also a multiple of %d."])
    return form % (a, b), a % b == 0


def _cl_both(want):
    a, b = random.sample(range(2, 13), 2)
    lcm = a * b // math.gcd(a, b)
    divs = [k for k in range(2, lcm + 1) if lcm % k == 0 and k not in (a, b)]
    if want and divs:
        c = random.choice(divs)
    else:
        c = next((k for k in random.sample(range(4, 61), 57) if lcm % k), 7)
    return ("If n is a multiple of both %d and %d,\nthen n is a multiple of %d."
            % (a, b, c)), lcm % c == 0


def _cl_consec_sum(want):
    k = random.choice([3, 5, 7, 9] if want else [2, 4, 6, 8])
    return ("The sum of any %d consecutive integers is divisible by %d."
            % (k, k)), k % 2 == 1


def _cl_consec_prod(want):
    k = random.randint(2, 5)
    f = math.factorial(k)
    divs = [m for m in range(2, f + 1) if f % m == 0]
    m = random.choice(divs) if want else \
        next((m for m in random.sample(range(5, 61), 56) if f % m), 7)
    return ("The product of any %d consecutive integers is divisible by %d."
            % (k, m)), f % m == 0


def _cl_poly_div(want):
    for _ in range(80):
        e = random.randint(2, 5)
        k = random.randint(1, 4)
        form = random.choice(["pow", "lin", "triple"])
        if form == "pow":
            txt, f = "n^%d - n" % e, (lambda n, e=e: n ** e - n)
        elif form == "lin":
            txt, f = "n^2 + %dn" % k if k > 1 else "n^2 + n", \
                (lambda n, k=k: n * n + k * n)
        else:
            txt, f = "n(n + 1)(n + %d)" % (k + 1), \
                (lambda n, k=k: n * (n + 1) * (n + k + 1))
        m = random.randint(2, 12)
        ok = all(f(n) % m == 0 for n in range(m))
        if ok == want:
            return "For every integer n,  %s  is divisible by %d." % (txt, m), ok
    return "For every integer n,  n^2 - n  is divisible by 2.", True


def _cl_square(want):
    a = random.randint(0, 9) if want or random.random() < 0.6 \
        else random.randint(-5, -1)
    b = random.randint(0, a * a) if (want and a >= 0) else \
        random.randint(max(0, a * a + 1), a * a + 30)
    return "For real x:  if x > %d, then x^2 > %d." % (a, b), \
        a >= 0 and a * a >= b


def _cl_prime(want):
    if want:
        p = random.choice([n for n in range(11, 400) if _isprime(n)])
    else:   # composites with no small factor are the convincing ones
        p = random.choice([n for n in range(49, 400, 2)
                           if not _isprime(n) and n % 3 and n % 5])
    return "%d is a prime number." % p, _isprime(p)


def _cl_series(want):
    n = random.randint(3, 20)
    if random.random() < 0.5:
        s = n * n
        txt = "The sum of the first %d odd numbers is %d."
    else:
        s = n * (n + 1) // 2
        txt = "1 + 2 + 3 + ... + %d  =  %d."
    shown = s if want else s + random.choice([-2, -1, 1, 2, n])
    return txt % (n, shown), shown == s


def _cl_roots(want):
    r = random.randint(2, 12)
    if want:
        return "For real a:  if a^3 = %d, then a = %d." % (r ** 3, r), True
    if random.random() < 0.5:
        return "For real a:  if a^2 = %d, then a = %d." % (r * r, r), False
    return "For real a:  if a^3 = %d, then a = %d." % (r ** 3, r + 1), False


def _cl_parity(want):
    k = random.randint(2, 5)
    kind = random.choice(["odd", "even"])
    op = random.choice(["sum", "product"])
    if op == "sum":
        real = "odd" if (kind == "odd" and k % 2) else "even"
    else:
        real = kind
    claim = real if want else ("odd" if real == "even" else "even")
    words = {2: "two", 3: "three", 4: "four", 5: "five"}
    return ("The %s of any %s %s numbers is %s."
            % (op, words[k], kind, claim)), claim == real


def _cl_abs(want):
    a, b = random.randint(-6, 9), random.randint(1, 8)
    lo, hi = a - b, a + b
    if not want:
        if random.random() < 0.5:
            lo += random.randint(1, 2)
        else:
            hi -= random.randint(1, 2)
    elif random.random() < 0.3:
        lo -= 1
    return ("If |x %s %d| < %d, then %d < x < %d."
            % (_sgn(-a), abs(a), b, lo, hi)), lo <= a - b and hi >= a + b


def _cl_remainder(want):
    m = random.choice([2, 4, 6, 8, 10, 12]) if want or random.random() < 0.5 \
        else random.choice([3, 5, 7, 9, 11])
    r = random.randint(0, m - 1)
    par = "even" if r % 2 == 0 else "odd"
    if not want and m % 2 == 0:
        par = "odd" if par == "even" else "even"
    ok = m % 2 == 0 and (r % 2 == 0) == (par == "even")
    return ("Every integer that leaves remainder %d when divided by %d\n"
            "is %s." % (r, m, par)), ok


def _cl_gcd(want):
    g = random.randint(2, 12)
    a, b = (g * k for k in random.sample(range(2, 13), 2))
    real = math.gcd(a, b)
    if random.random() < 0.5:
        shown = real if want else random.choice([real * 2, max(2, real // 2),
                                                 real + 1])
        return "gcd(%d, %d) = %d." % (a, b, shown), shown == real
    lcm = a * b // real
    shown = lcm if want else random.choice([a * b, lcm * 2, lcm + real])
    return "lcm(%d, %d) = %d." % (a, b, shown), shown == lcm


def _cl_lowest(want):
    for _ in range(100):
        a, b = random.randint(2, 60), random.randint(61, 150)
        if (math.gcd(a, b) == 1) == want:
            break
    return "%d/%d is already in lowest terms." % (a, b), math.gcd(a, b) == 1


def _cl_polygon(want):
    n = random.randint(3, 20)
    s = (n - 2) * 180
    shown = s if want else s + random.choice([-180, 180, 360])
    return ("The interior angles of a polygon with %d sides\nadd up to %d "
            "degrees." % (n, shown)), shown == s


def _cl_subsets(want):
    n = random.randint(2, 9)
    real = 2 ** n
    shown = real if want else random.choice([2 * n, n * n, real - 1, real * 2])
    if shown == real:
        shown += 1 if not want else 0
    return "A set with %d elements has exactly %d subsets." % (n, shown), \
        shown == real


def _cl_powers(want):
    b, m, n = random.randint(2, 9), random.randint(2, 6), random.randint(3, 7)
    if random.random() < 0.5:
        shown = m * n if want else m + n
        return "(%d^%d)^%d  =  %d^%d" % (b, m, n, b, shown), shown == m * n
    shown = m + n if want else m * n
    return "%d^%d  x  %d^%d  =  %d^%d" % (b, m, b, n, b, shown), shown == m + n


def _cl_roots_mul(want):
    a, b = random.randint(2, 30), random.randint(2, 30)
    if want:
        return "sqrt(%d) x sqrt(%d)  =  sqrt(%d)" % (a, b, a * b), True
    return "sqrt(%d) + sqrt(%d)  =  sqrt(%d)" % (a, b, a + b), False


def _cl_scale(want):
    k = random.randint(2, 9) * (1 if want else -1)
    return "For real a and b:  if a > b, then %da > %db." % (k, k), k > 0


_CLAIMS_EASY = [_cl_divides, _cl_series, _cl_parity, _cl_polygon, _cl_prime,
                _cl_gcd, _cl_powers, _cl_scale]
_CLAIMS_HARD = _CLAIMS_EASY + [_cl_both, _cl_consec_sum, _cl_consec_prod,
                               _cl_poly_div, _cl_square, _cl_roots, _cl_abs,
                               _cl_remainder, _cl_lowest, _cl_subsets,
                               _cl_roots_mul]


def _claim(d, want, avoid=()):
    pool = _CLAIMS_EASY if d < 6 else _CLAIMS_HARD
    for _ in range(60):
        maker = random.choice(pool)
        if maker in avoid:
            continue
        text, ok = maker(want)
        if ok == want:
            return text, ok, maker
    return text, ok, maker


def g_truth(d):
    if d < 4 or random.random() < 0.45:
        text, ok, _ = _claim(d, random.random() < 0.5)
        return TFP("Is this statement ALWAYS true?", ok, "truth", d,
                   lines=text.split("\n"))
    find_true = random.random() < 0.5
    right, _, mk = _claim(d, find_true)
    wrongs, used = [], [mk]
    while len(wrongs) < 3:
        t, _, m2 = _claim(d, not find_true, used)
        used.append(m2)
        if t not in wrongs:
            wrongs.append(t)
    group = wrongs + [right]
    random.shuffle(group)
    q = "Which one is ALWAYS true?" if find_true else \
        "Which one is NOT always true?"
    return PICK(q, ["1", "2", "3", "4"], group.index(right), "truth", d,
                lines=["%d)  %s" % (i + 1, s.replace("\n", " "))
                       for i, s in enumerate(group)])


def _prop_leaf(names):
    n = random.choice(names)
    if random.random() < 0.28:
        return ("NOT " + n, (lambda v, n=n: not v[n]))
    return (n, (lambda v, n=n: v[n]))


def _prop_tree(depth, names):
    if depth <= 0 or random.random() < 0.22:
        return _prop_leaf(names)
    at, af = _prop_tree(depth - 1, names)
    bt, bf = _prop_tree(depth - 1, names)
    op = random.choice(["AND", "OR", "->", "->", "<->"])
    if op == "AND":
        return ("(%s AND %s)" % (at, bt), lambda v: af(v) and bf(v))
    if op == "OR":
        return ("(%s OR %s)" % (at, bt), lambda v: af(v) or bf(v))
    if op == "->":
        return ("(%s -> %s)" % (at, bt), lambda v: (not af(v)) or bf(v))
    return ("(%s <-> %s)" % (at, bt), lambda v: af(v) == bf(v))


def _assignments(names):
    out = []
    for mask in range(1 << len(names)):
        out.append({n: bool(mask >> i & 1) for i, n in enumerate(names)})
    return out


def _build_expr(names, depth):
    """Return a NON-CONSTANT expression - never a tautology or a contradiction."""
    for _ in range(60):
        txt, fn = _prop_tree(depth, names)
        vals = [fn(a) for a in _assignments(names)]
        if any(vals) and not all(vals):
            if txt.startswith("(") and txt.endswith(")"):
                depth_c, outer = 0, True
                for i, ch in enumerate(txt):
                    if ch == "(":
                        depth_c += 1
                    elif ch == ")":
                        depth_c -= 1
                        if depth_c == 0 and i < len(txt) - 1:
                            outer = False
                            break
                if outer:
                    txt = txt[1:-1]
            return txt, fn
    return ("P -> Q", lambda v: (not v["P"]) or v["Q"])


def g_logicprop(d):
    names = ["P", "Q"] if d < 6 else (["P", "Q", "R"] if random.random() < 0.75
                                      else ["P", "Q"])
    depth = 1 if d < 5 else (2 if d < 10 else random.choice([2, 2, 3]))
    txt, fn = _build_expr(names, depth)
    mode = random.random()

    if d >= 7 and mode < 0.22:
        # how many assignments satisfy it
        n = sum(1 for a in _assignments(names) if fn(a))
        return Problem("How many of the %d possible truth assignments make\n"
                       "this expression TRUE ?" % (2 ** len(names)), n,
                       "logicprop", d, lines=[txt],
                       hint="build the truth table")
    if d >= 9 and mode < 0.36:
        # equivalence between two expressions
        t2, f2 = _build_expr(names, depth)
        same = all(fn(a) == f2(a) for a in _assignments(names))
        return TFP("Are these two expressions LOGICALLY EQUIVALENT ?", same,
                   "logicprop", d, lines=[txt, t2])
    if d >= 6 and mode < 0.50:
        # partial information
        assign = random.choice(_assignments(names))
        known = random.sample(names, len(names) - 1)
        lines = ["%s is %s" % (n, TF[0 if assign[n] else 1]) for n in known]
        rest = [n for n in names if n not in known][0]
        outs = set()
        for a in _assignments(names):
            if all(a[n] == assign[n] for n in known):
                outs.add(fn(a))
        if len(outs) == 1:
            val = outs.pop()
            lines.append("(%s is unknown)" % rest)
            return TFP("Can you still determine the value?  If so, is it TRUE?",
                       val, "logicprop", d, lines=[txt] + lines)
    assign = random.choice(_assignments(names))
    given = ",   ".join("%s is %s" % (n, TF[0 if assign[n] else 1])
                        for n in names)
    return TFP("What is the truth value of      %s" % txt, fn(assign),
               "logicprop", d, lines=[given])


def _rand_pred(dom):
    """A random predicate on whole numbers, with its numbers drawn fresh."""
    lo, hi = min(dom), max(dom)
    kind = random.choice(["parity", "gt", "lt", "mult", "prime", "sq_gt",
                          "shift", "divides", "square", "rem", "linear"])
    if kind == "parity":
        odd = random.random() < 0.5
        return ("x is %s" % ("odd" if odd else "even"),
                lambda x, o=odd: x % 2 == (1 if o else 0))
    if kind == "gt":
        k = random.randint(lo, hi)
        return "x > %d" % k, (lambda x, k=k: x > k)
    if kind == "lt":
        k = random.randint(lo, hi)
        return "x < %d" % k, (lambda x, k=k: x < k)
    if kind == "mult":
        m = random.randint(2, 5)
        return "x is a multiple of %d" % m, (lambda x, m=m: x % m == 0)
    if kind == "prime":
        return "x is prime", (lambda x: x > 1 and all(
            x % k for k in range(2, int(x ** .5) + 1)))
    if kind == "sq_gt":
        k = random.randint(lo * lo, hi * hi)
        return "x squared > %d" % k, (lambda x, k=k: x * x > k)
    if kind == "shift":
        a, m = random.randint(1, 5), random.randint(2, 5)
        return ("x + %d is a multiple of %d" % (a, m),
                lambda x, a=a, m=m: (x + a) % m == 0)
    if kind == "divides":
        n = random.choice([12, 18, 20, 24, 30, 36, 40, 42, 48, 60])
        return "x divides %d" % n, (lambda x, n=n: x != 0 and n % x == 0)
    if kind == "square":
        return "x is a perfect square", (lambda x: x >= 0 and
                                         int(x ** .5) ** 2 == x)
    if kind == "rem":
        m = random.randint(3, 6)
        r = random.randint(0, m - 1)
        return ("x leaves remainder %d when divided by %d" % (r, m),
                lambda x, r=r, m=m: x % m == r)
    a, b = random.randint(2, 5), random.randint(-5, 5)
    t = random.randint(a * lo + b, a * hi + b)
    return "%s > %d" % (P_str([b, a]), t), (lambda x, a=a, b=b, t=t:
                                            a * x + b > t)


def g_statement(d):
    n = random.choice([4, 5, 5, 6, 7, 8])
    start = random.randint(1, 6) if d >= 5 else 1
    dom = list(range(start, start + n))
    pt, pf = _rand_pred(dom)
    qt, qf = _rand_pred(dom)
    while qt == pt:
        qt, qf = _rand_pred(dom)
    mode = random.random()

    if d >= 9 and mode < 0.25:
        # count the counterexamples
        conn = random.choice(["or", "and", "implies"])
        if conn == "or":
            body, f = "P(x) or Q(x)", lambda x: pf(x) or qf(x)
        elif conn == "and":
            body, f = "P(x) and Q(x)", lambda x: pf(x) and qf(x)
        else:
            body, f = "P(x) implies Q(x)", lambda x: (not pf(x)) or qf(x)
        cnt = sum(1 for x in dom if not f(x))
        return Problem("How many COUNTEREXAMPLES are there to the claim\n"
                       "for all x,  %s ?" % body, cnt, "statement", d,
                       lines=["Domain:  {%s}" % ", ".join(map(str, dom)),
                              "P(x):  %s" % pt, "Q(x):  %s" % qt])
    if d >= 8 and mode < 0.45:
        # negation of a quantified statement
        quant = random.choice(["for all", "there exists"])
        body = random.choice(["P(x)", "not P(x)"])
        neg_q = "there exists" if quant == "for all" else "for all"
        neg_b = "not P(x)" if body == "P(x)" else "P(x)"
        right = "%s x,  %s" % (neg_q, neg_b)
        wrong = ["%s x,  %s" % (quant, neg_b),
                 "%s x,  %s" % (neg_q, body),
                 "%s x,  %s" % (quant, body)]
        group = wrong + [right]
        random.shuffle(group)
        return PICK("Which is the correct NEGATION of:   %s x,  %s"
                    % (quant, body), ["1", "2", "3", "4"], group.index(right),
                    "statement", d,
                    lines=["%d)  %s" % (i + 1, g) for i, g in enumerate(group)])
    quant = random.choice(["for all", "there exists"])
    conn = random.choice(["or", "and", "implies"])
    if conn == "or":
        body, f = "P(x) or Q(x)", lambda x: pf(x) or qf(x)
    elif conn == "and":
        body, f = "P(x) and Q(x)", lambda x: pf(x) and qf(x)
    else:
        body, f = "P(x) implies Q(x)", lambda x: (not pf(x)) or qf(x)
    val = all(f(x) for x in dom) if quant == "for all" else any(f(x) for x in dom)
    return TFP("Is this TRUE?      %s x,  %s" % (quant, body), val,
               "statement", d,
               lines=["Domain:  {%s}" % ", ".join(map(str, dom)),
                      "P(x):  %s" % pt, "Q(x):  %s" % qt])


# ------------------------------------------------------------------
#  arguments: rule shapes with random contents, validity by truth table
# ------------------------------------------------------------------
def _fv(n):
    return ("v", n)


def _fnot(e):
    return ("not", e)


def _fand(a, b):
    return ("and", a, b)


def _for(a, b):
    return ("or", a, b)


def _fimp(a, b):
    return ("imp", a, b)


def _fiff(a, b):
    return ("iff", a, b)


_sp, _sq, _sr, _ss = _fv("p"), _fv("q"), _fv("r"), _fv("s")
# (premises, conclusion, name) - validity is always recomputed
ARG_FORMS = [
    ([_fimp(_sp, _sq), _sp], _sq, "modus ponens"),
    ([_fimp(_sp, _sq), _fnot(_sq)], _fnot(_sp), "modus tollens"),
    ([_fimp(_sp, _sq), _fimp(_sq, _sr)], _fimp(_sp, _sr), "hypothetical syllogism"),
    ([_for(_sp, _sq), _fnot(_sp)], _sq, "disjunctive syllogism"),
    ([_fand(_sp, _sq)], _sp, "simplification"),
    ([_sp, _sq], _fand(_sp, _sq), "conjunction"),
    ([_sp], _for(_sp, _sq), "addition"),
    ([_fimp(_sp, _sq), _fimp(_sr, _ss), _for(_sp, _sr)], _for(_sq, _ss),
     "constructive dilemma"),
    ([_fiff(_sp, _sq), _sp], _sq, "biconditional elimination"),
    ([_fimp(_sp, _sq), _sq], _sp, "affirming the consequent"),
    ([_fimp(_sp, _sq), _fnot(_sp)], _fnot(_sq), "denying the antecedent"),
    ([_for(_sp, _sq), _sp], _fnot(_sq), "affirming a disjunct"),
    ([_fimp(_sp, _sq), _fimp(_sq, _sr)], _fimp(_sr, _sp), "reversed chain"),
    ([_for(_sp, _sq)], _fand(_sp, _sq), "disjunction is not conjunction"),
    ([_fimp(_sp, _sq)], _fimp(_sq, _sp), "the converse is not implied"),
    ([_fimp(_sp, _sq)], _fimp(_fnot(_sp), _fnot(_sq)), "the inverse is not implied"),
]


def _f_ev(e, v):
    op = e[0]
    if op == "v":
        return v[e[1]]
    if op == "not":
        return not _f_ev(e[1], v)
    a, b = _f_ev(e[1], v), _f_ev(e[2], v)
    return {"and": a and b, "or": a or b, "imp": (not a) or b,
            "iff": a == b}[op]


def _f_str(e, top=True):
    op = e[0]
    if op == "v":
        return e[1]
    if op == "not":
        return "not " + _f_str(e[1], False)
    sym = {"and": "and", "or": "or", "imp": "->", "iff": "<->"}[op]
    s = "%s %s %s" % (_f_str(e[1], False), sym, _f_str(e[2], False))
    return s if top else "(%s)" % s


def _f_sub(e, m):
    if e[0] == "v":
        return m.get(e[1], e)
    if e[0] == "not":
        inner = _f_sub(e[1], m)
        return inner[1] if inner[0] == "not" else ("not", inner)
    return (e[0],) + tuple(_f_sub(x, m) for x in e[1:])


def _f_atoms(e, out=None):
    out = set() if out is None else out
    if e[0] == "v":
        out.add(e[1])
    else:
        for x in e[1:]:
            _f_atoms(x, out)
    return out


def _valid(prem, conc):
    names = sorted(set().union(*[_f_atoms(e) for e in prem + [conc]]))
    for a in _assignments(names):
        if all(_f_ev(e, a) for e in prem) and not _f_ev(conc, a):
            return False
    return True


def _sat(prem):
    """Some assignment makes every premise true (not vacuously valid)."""
    names = sorted(set().union(*[_f_atoms(e) for e in prem]))
    return any(all(_f_ev(e, a) for e in prem) for a in _assignments(names))


def _literal_map(d, compound=False):
    """Schema letters -> random literals (or small compounds) over fresh
    atom names, so every argument reads differently."""
    atoms = random.sample(["A", "B", "P", "Q", "R", "S", "T", "U", "W"], 4)
    m = {}
    for i, k in enumerate("pqrs"):
        e = _fv(atoms[i])
        if random.random() < (0.3 if d >= 6 else 0.0):
            e = _fnot(e)
        if compound and random.random() < 0.35:
            other = _fv(random.choice([x for x in atoms if x != atoms[i]]))
            e = random.choice([_fand, _for])(e, other)
        m[k] = e
    return m


_KINDS_OF = ["wizards", "dragons", "robots", "poets", "pirates", "slimes",
             "knights", "golems", "owls", "sailors", "chemists", "foxes",
             "musicians", "ghosts", "gardeners", "mathematicians", "cats",
             "astronauts", "bakers", "giants", "elves", "painters"]
# categorical syllogisms: (premises, conclusion, valid) over S, M, P
_CATEGORICAL = [
    (["All {M} are {P}", "All {S} are {M}"], "All {S} are {P}", True),
    (["No {M} are {P}", "All {S} are {M}"], "No {S} are {P}", True),
    (["All {M} are {P}", "Some {S} are {M}"], "Some {S} are {P}", True),
    (["No {M} are {P}", "Some {S} are {M}"], "Some {S} are not {P}", True),
    (["All {P} are {M}", "No {S} are {M}"], "No {S} are {P}", True),
    (["No {P} are {M}", "All {S} are {M}"], "No {S} are {P}", True),
    (["All {P} are {M}", "All {S} are {M}"], "All {S} are {P}", False),
    (["All {M} are {P}", "No {S} are {M}"], "No {S} are {P}", False),
    (["Some {S} are {M}", "Some {M} are {P}"], "Some {S} are {P}", False),
    (["All {S} are {P}"], "All {P} are {S}", False),
    (["No {S} are {M}", "No {M} are {P}"], "No {S} are {P}", False),
    (["All {M} are {P}", "Some {M} are {S}"], "All {S} are {P}", False),
]


def g_syllogism(d):
    if d >= 10 and random.random() < 0.30:
        # name the rule or fallacy; plain literals keep the label exact
        prem, conc, name = random.choice(ARG_FORMS)
        m = _literal_map(d)
        wrong = random.sample([n for _, _, n in ARG_FORMS if n != name], 3)
        group = wrong + [name]
        random.shuffle(group)
        return PICK("Which name describes this argument?",
                    ["1", "2", "3", "4"], group.index(name), "syllogism", d,
                    lines=["Premises:   " + " ;   ".join(
                        _f_str(_f_sub(e, m)) for e in prem),
                        "Conclusion: " + _f_str(_f_sub(conc, m)), ""] +
                    ["%d)  %s" % (i + 1, g) for i, g in enumerate(group)])
    roll = random.random()
    if roll < 0.35:
        # words, not letters
        prem, conc, ok = random.choice(_CATEGORICAL)
        S, M, P = random.sample(_KINDS_OF, 3)

        def fill(s):
            return s.format(S=S, M=M, P=P)
        return TFP("Is this argument VALID ?", ok, "syllogism", d,
                   lines=[fill(x) + "." for x in prem] +
                   ["Therefore:  " + fill(conc) + "."],
                   hint="valid means the conclusion MUST follow")
    if d >= 12 and roll < 0.55:
        # a completely random argument, balanced between valid and not
        want = random.random() < 0.5
        names = random.sample(["P", "Q", "R", "S"], 3)
        for _ in range(300):
            prem = [_build_tree(names, 1) for _ in range(random.randint(2, 3))]
            conc = _build_tree(names, 1)
            if _valid(prem, conc) == want and _sat(prem) and not any(
                    _valid([], e) for e in prem):
                break
    else:
        prem, conc, _ = random.choice(ARG_FORMS)
        m = _literal_map(d, compound=d >= 10)
        prem, conc = [_f_sub(e, m) for e in prem], _f_sub(conc, m)
    return TFP("Is this argument VALID ?", _valid(prem, conc), "syllogism", d,
               lines=["Premises:   " + " ;   ".join(_f_str(e) for e in prem),
                      "Conclusion: " + _f_str(conc)],
               hint="valid means the conclusion MUST follow")


def _build_tree(names, depth):
    if depth <= 0 or random.random() < 0.2:
        e = _fv(random.choice(names))
        return _fnot(e) if random.random() < 0.3 else e
    op = random.choice([_fand, _for, _fimp, _fimp, _fiff])
    return op(_build_tree(names, depth - 1), _build_tree(names, depth - 1))


def g_settheory(d):
    hi = 9 + d
    A = sorted(random.sample(range(1, hi + 1), random.randint(3, 5)))
    B = sorted(random.sample(range(1, hi + 1), random.randint(3, 5)))
    sa, sb = set(A), set(B)
    lines = ["A = {%s}" % ", ".join(map(str, A)),
             "B = {%s}" % ", ".join(map(str, B))]
    pool = ["inter", "union", "diff", "card", "subsets", "symdiff"]
    if d >= 7:
        pool += ["three", "proper", "complement", "cartesian"]
    if d >= 10:
        pool += ["incexc", "powerpower", "partition"]
    mode = random.choice(pool)
    if mode == "inter":
        return Problem("How many elements are in  A intersect B ?",
                       len(sa & sb), "settheory", d, lines=lines)
    if mode == "union":
        return Problem("How many elements are in  A union B ?",
                       len(sa | sb), "settheory", d, lines=lines)
    if mode == "diff":
        return Problem("How many elements are in  A \\ B  (A minus B) ?",
                       len(sa - sb), "settheory", d, lines=lines)
    if mode == "symdiff":
        return Problem("How many elements are in the symmetric difference "
                       "of A and B ?", len(sa ^ sb), "settheory", d, lines=lines)
    if mode == "card":
        el = random.randint(1, hi)
        return TFP("Is  %d  an element of  A intersect B ?" % el,
                   el in (sa & sb), "settheory", d, lines=lines)
    if mode == "subsets":
        return Problem("How many subsets does A have ?", 2 ** len(A),
                       "settheory", d, lines=lines + ["a set of n elements "
                                                      "has 2^n subsets"])
    if mode == "proper":
        return Problem("How many PROPER subsets does A have ?",
                       2 ** len(A) - 1, "settheory", d, lines=lines)
    if mode == "complement":
        U = list(range(1, hi + 1))
        return Problem("The universal set is  U = {1, 2, ..., %d}.\n"
                       "How many elements are in the complement of A ?" % hi,
                       len(U) - len(sa), "settheory", d, lines=lines)
    if mode == "cartesian":
        return Problem("How many ordered pairs are in  A x B ?",
                       len(sa) * len(sb), "settheory", d, lines=lines,
                       hint="Cartesian product")
    if mode == "three":
        C = sorted(random.sample(range(1, hi + 1), 4))
        sc = set(C)
        lines.append("C = {%s}" % ", ".join(map(str, C)))
        q = random.choice([
            ("How many elements are in  (A union B) intersect C ?",
             len((sa | sb) & sc)),
            ("How many elements are in  A intersect B intersect C ?",
             len(sa & sb & sc)),
            ("How many elements are in  (A \\ B) union C ?", len((sa - sb) | sc)),
        ])
        return Problem(q[0], q[1], "settheory", d, lines=lines)
    if mode == "incexc":
        na, nb = random.randint(12, 40), random.randint(12, 40)
        both = random.randint(3, min(na, nb) - 1)
        return Problem("A club has %d members who play chess and %d who play go.\n"
                       "%d members play both.\n"
                       "How many members play at least one of the two ?"
                       % (na, nb, both), na + nb - both, "settheory", d,
                       lines=["|A union B| = |A| + |B| - |A intersect B|"])
    if mode == "partition":
        n = random.randint(4, 7)
        return Problem("A set has %d elements.\n"
                       "How many subsets have EXACTLY 2 elements ?" % n,
                       n * (n - 1) // 2, "settheory", d,
                       lines=["choose 2 from n"])
    return Problem("How many subsets does A have ?", 2 ** len(A),
                   "settheory", d, lines=lines)


# ==================================================================
#  COMPLEX NUMBERS
# ==================================================================
def _triple(maxc=60):
    """A random Pythagorean triple (a, b, c), c <= maxc, legs shuffled."""
    while True:
        m = random.randint(2, 7)
        n = random.randint(1, m - 1)
        if (m - n) % 2 == 0 or math.gcd(m, n) != 1:
            continue
        a, b, c = m * m - n * n, 2 * m * n, m * m + n * n
        if c > maxc:
            continue
        k = random.randint(1, max(1, maxc // c))
        a, b = (a, b) if random.random() < 0.5 else (b, a)
        return a * k, b * k, c * k


def g_complex(d):
    modes = ["mul_re", "mul_im", "mod", "euler", "ipow", "conj", "add"]
    if d >= 8:
        modes += ["div", "modprod", "demoivre"]
    if d >= 11:
        modes += ["roots", "argsum", "square"]
    mode = random.choice(modes)
    a, b = _nz(-6, 8), _nz(-6, 8)
    c, e = _nz(-6, 8), _nz(-6, 8)
    if mode == "mul_re":
        return Problem("Real part of  (%d %s i)(%d %s i)  = ?"
                       % (a, _s(b), c, _s(e)), a * c - b * e, "complex", d,
                       lines=["(a+bi)(c+di) = (ac - bd) + (ad + bc)i"])
    if mode == "mul_im":
        return Problem("Imaginary coefficient of  (%d %s i)(%d %s i)  = ?"
                       % (a, _s(b), c, _s(e)), a * e + b * c, "complex", d,
                       lines=["(a+bi)(c+di) = (ac - bd) + (ad + bc)i"])
    if mode == "square":
        which = random.choice(["Real part", "Imaginary coefficient"])
        val = a * a - b * b if which == "Real part" else 2 * a * b
        return Problem("%s of  (%d %s i)^2  = ?" % (which, a, _s(b)), val,
                       "complex", d, lines=["(a+bi)^2 = a^2 - b^2 + 2abi"])
    if mode == "mod":
        x, y, h = _triple(30 + 2 * d)
        x, y = x * random.choice([1, -1]), y * random.choice([1, -1])
        return Problem("|%d %s %di|  = ?" % (x, "-" if y < 0 else "+", abs(y)),
                       h, "complex", d,
                       lines=["|a + bi| = sqrt(a^2 + b^2)"])
    if mode == "modprod":
        x1, y1, h1 = _triple(30)
        x2, y2, h2 = _triple(30)
        return Problem("Let z = %d + %di  and  w = %d + %di.\nFind  |z w|."
                       % (x1, y1, x2, y2), h1 * h2, "complex", d,
                       lines=["|zw| = |z| |w|"])
    if mode == "div":
        # (a+bi)/(c+di) - choose so one component is whole
        for _ in range(200):
            c, e = _nz(-5, 6), _nz(-5, 6)
            den = c * c + e * e
            a, b = _nz(-9, 9), _nz(-9, 9)
            re_num = a * c + b * e
            im_num = b * c - a * e
            if re_num % den == 0:
                return Problem("Real part of  (%d %s i) / (%d %s i)  = ?"
                               % (a, _s(b), c, _s(e)), re_num // den,
                               "complex", d,
                               lines=["multiply by the conjugate of the bottom",
                                      "the imaginary part is not whole"])
        return Problem("|3 + 4i| = ?", 5, "complex", d)
    if mode == "demoivre":
        r = random.randint(1, 3)
        th = random.randint(1, 23) * 15
        n = random.randint(2, 6 if r == 1 else 4)
        z = "cos %d + i sin %d" % (th, th)
        if r == 1 or random.random() < 0.5:
            lhs = "(%s)^%d" % (z, n) if r == 1 else "(%d(%s))^%d" % (r, z, n)
            rhs = "cos t + i sin t" if r == 1 else \
                "%d(cos t + i sin t)" % r ** n
            return Problem("%s  =  %s\nwith 0 <= t < 360.   Find t, in degrees."
                           % (lhs, rhs), th * n % 360, "complex", d,
                           lines=["de Moivre: the angle multiplies by n"])
        return Problem("z = %d(cos %d + i sin %d).\nFind  |z^%d|."
                       % (r, th, th, n), r ** n, "complex", d,
                       lines=["the modulus is raised to the power n"])
    if mode == "roots":
        n, r = random.randint(2, 6), random.randint(2, 5)
        return Problem("Every solution of  z^%d = %d  has the same modulus.\n"
                       "Find it." % (n, r ** n), r, "complex", d,
                       lines=["the nth root of the modulus"])
    if mode == "argsum":
        n = random.choice([k for k in range(3, 37) if 360 % k == 0])
        return Problem("The %d-th roots of unity are equally spaced on the "
                       "unit circle.\nWhat is the angle between neighbours, "
                       "in degrees ?" % n, 360 // n, "complex", d)
    if mode == "euler":
        k = random.randint(1, 15)
        if random.random() < 0.5:
            return PICK("What is  e^(%d i pi / 2) ?" % k if k > 1
                        else "What is  e^(i pi / 2) ?",
                        ["1", "i", "-1", "-i"], k % 4, "complex", d,
                        lines=["e^(i x) = cos x + i sin x"])
        m = _nz(-9, 10)
        return Problem("e^(%s i pi)  %s %d  =  k.   Find k."
                       % ("" if k == 1 else k, "+" if m > 0 else "-", abs(m)),
                       (-1) ** k + m, "complex", d,
                       lines=["e^(i pi) = -1"])
    if mode == "ipow":
        n = random.randint(2, 20 + d)
        return PICK("i raised to the power %d  = ?" % n,
                    ["1", "i", "-1", "-i"], n % 4, "complex", d,
                    lines=["i^4 = 1, so use n mod 4"])
    if mode == "conj":
        return Problem("(%d %s i)(%d %s i)  = ?   (this is a real number)"
                       % (a, _s(b), a, _s(-b)), a * a + b * b, "complex", d,
                       lines=["(a+bi)(a-bi) = a^2 + b^2"])
    which = random.choice(["Real", "Imaginary coefficient"])
    return Problem("%s of  (%d %s i) + (%d %s i)  = ?"
                   % (which, a, _s(b), c, _s(e)),
                   a + c if which == "Real" else b + e, "complex", d)


# ==================================================================
#  GEOMETRY  —  2D, 3D, composite solids
# ==================================================================
def g_geometry(d):
    easy = ["tri", "rect", "circ", "pyth", "poly", "box", "angle"]
    mid = ["cyl", "trap", "sector", "hexagon", "cone", "sphere", "rhombus"]
    hard = ["frustum", "pyramid", "composite", "similar", "annulus",
            "hemisphere", "prism", "inscribed"]
    pool = easy if d < 5 else (easy + mid if d < 9 else mid + hard)
    mode = random.choice(pool)

    if mode == "tri":
        b = random.randint(2, 12 + d) * 2
        h = random.randint(2, 12 + d)
        return Problem("Area of a triangle, base %d, height %d ?" % (b, h),
                       b * h // 2, "geometry", d, lines=["A = (1/2) b h"])
    if mode == "rect":
        w, h = random.randint(3, 15 + d), random.randint(3, 15 + d)
        if random.random() < .5:
            return Problem("Area of a rectangle %d by %d ?" % (w, h), w * h,
                           "geometry", d)
        return Problem("Perimeter of a rectangle %d by %d ?" % (w, h),
                       2 * (w + h), "geometry", d)
    if mode == "circ":
        r = random.randint(2, 9 + d)
        if random.random() < .5:
            return Problem("A circle of radius %d has area  k x pi.   Find k."
                           % r, r * r, "geometry", d, lines=["A = pi r^2"])
        return Problem("A circle of radius %d has circumference  k x pi.  "
                       "Find k." % r, 2 * r, "geometry", d, lines=["C = 2 pi r"])
    if mode == "pyth":
        x, y, h = _triple(25 + 3 * d)
        if random.random() < .5:
            return Problem("Right triangle, legs %d and %d.  Hypotenuse ?"
                           % (x, y), h, "geometry", d, lines=["a^2 + b^2 = c^2"])
        return Problem("Right triangle, hypotenuse %d, one leg %d.  Other leg ?"
                       % (h, x), y, "geometry", d, lines=["a^2 + b^2 = c^2"])
    if mode == "poly":
        n = random.randint(3, 14 + d)
        return Problem("Sum of interior angles of a %d-sided polygon, "
                       "in degrees ?" % n, (n - 2) * 180, "geometry", d,
                       lines=["(n - 2) x 180"])
    if mode == "angle":
        n = random.choice([k for k in range(3, 73) if 360 % k == 0])
        return Problem("Each EXTERIOR angle of a regular %d-gon, in degrees ?"
                       % n, 360 // n, "geometry", d,
                       lines=["exterior angles sum to 360"])
    if mode == "hexagon":
        s = random.randint(1, 6 + d // 2) * 2
        return Problem("A REGULAR HEXAGON has side length %d.\n"
                       "Its area is  k x sqrt(3).   Find k." % s,
                       3 * s * s // 2, "geometry", d,
                       lines=["a regular hexagon is six equilateral triangles",
                              "each triangle has area (sqrt(3)/4) s^2"])
    if mode == "rhombus":
        p = random.randint(2, 10) * 2
        q = random.randint(2, 10) * 2
        return Problem("A rhombus has diagonals of length %d and %d.\n"
                       "Find its area." % (p, q), p * q // 2, "geometry", d,
                       lines=["A = (1/2) d1 d2"])
    if mode == "sector":
        while True:
            r = random.randint(2, 12)
            ang = random.randint(1, 35) * 10
            num = ang * r * r
            if num % 360 == 0:
                break
        return Problem("A sector of a circle has radius %d and angle %d degrees.\n"
                       "Its area is  k x pi.   Find k." % (r, ang),
                       num // 360, "geometry", d,
                       lines=["A = (angle / 360) x pi r^2"])
    if mode == "annulus":
        ri = random.randint(2, 8)
        ro = ri + random.randint(1, 6)
        return Problem("A ring has outer radius %d and inner radius %d.\n"
                       "Its area is  k x pi.   Find k." % (ro, ri),
                       ro * ro - ri * ri, "geometry", d,
                       lines=["subtract the inner circle"])
    if mode == "box":
        a, b, c = (random.randint(2, 9 + d) for _ in range(3))
        if random.random() < .5:
            return Problem("Volume of a box %d x %d x %d ?" % (a, b, c),
                           a * b * c, "geometry", d)
        return Problem("Surface area of a box %d x %d x %d ?" % (a, b, c),
                       2 * (a * b + b * c + a * c), "geometry", d)
    if mode == "prism":
        b = random.randint(2, 9) * 2
        h = random.randint(2, 9)
        L = random.randint(3, 14)
        return Problem("A prism has a triangular cross-section with base %d "
                       "and height %d.\nIts length is %d.  Find its volume."
                       % (b, h, L), (b * h // 2) * L, "geometry", d,
                       lines=["V = cross-section area x length"])
    if mode == "cyl":
        r, h = random.randint(2, 8 + d), random.randint(2, 12 + d)
        if random.random() < 0.5:
            return Problem("A cylinder has radius %d and height %d.\n"
                           "Its volume is  k x pi.   Find k." % (r, h),
                           r * r * h, "geometry", d, lines=["V = pi r^2 h"])
        return Problem("A cylinder has radius %d and height %d.\n"
                       "Its CURVED surface area is  k x pi.   Find k." % (r, h),
                       2 * r * h, "geometry", d, lines=["curved area = 2 pi r h"])
    if mode == "cone":
        r, h = random.randint(2, 12), random.randint(2, 15)
        while (r * r * h) % 3:
            h = random.randint(2, 15)
        return Problem("A cone has radius %d and height %d.\n"
                       "Its volume is  k x pi.   Find k." % (r, h),
                       r * r * h // 3, "geometry", d,
                       lines=["V = (1/3) pi r^2 h"])
    if mode == "sphere":
        if random.random() < 0.5:
            r = 3 * random.randint(1, 4)
            return Problem("A sphere has radius %d.\n"
                           "Its volume is  k x pi.   Find k." % r,
                           4 * r ** 3 // 3, "geometry", d,
                           lines=["V = (4/3) pi r^3"])
        r = random.randint(2, 10)
        return Problem("A sphere has radius %d.\n"
                       "Its surface area is  k x pi.   Find k." % r,
                       4 * r * r, "geometry", d, lines=["A = 4 pi r^2"])
    if mode == "hemisphere":
        r = 3 * random.randint(1, 4)
        return Problem("A solid HEMISPHERE has radius %d.\n"
                       "Its volume is  k x pi.   Find k." % r,
                       2 * r ** 3 // 3, "geometry", d,
                       lines=["half of (4/3) pi r^3"])
    if mode == "pyramid":
        s, h = random.randint(2, 12), random.randint(2, 15)
        while (s * s * h) % 3:
            h = random.randint(2, 15)
        return Problem("A square-based pyramid has base side %d and height %d.\n"
                       "Find its volume." % (s, h), s * s * h // 3,
                       "geometry", d, lines=["V = (1/3) x base area x height"])
    if mode == "frustum":
        h = random.choice([3, 6, 9])
        R = random.randint(3, 9)
        r = random.randint(1, R - 1)
        k = h * (R * R + R * r + r * r)
        if k % 3 != 0:
            h = 3
            k = 3 * (R * R + R * r + r * r)
        return Problem("A CONE is cut parallel to its base, leaving a frustum.\n"
                       "The two circular faces have radii %d and %d, and the\n"
                       "frustum is %d tall.  Its volume is  k x pi.   Find k."
                       % (R, r, h), k // 3, "geometry", d,
                       lines=["V = (1/3) pi h (R^2 + Rr + r^2)"],
                       time_limit=time_for("geometry", d) * 1.25)
    if mode == "composite":
        r = 3 * random.randint(1, 3)
        h = random.randint(3, 12)
        cyl = r * r * h
        hemi = 2 * r ** 3 // 3
        return Problem("A solid is a cylinder of radius %d and height %d,\n"
                       "topped by a hemisphere of the same radius.\n"
                       "Its total volume is  k x pi.   Find k." % (r, h),
                       cyl + hemi, "geometry", d,
                       lines=["cylinder plus half a sphere"],
                       time_limit=time_for("geometry", d) * 1.25)
    if mode == "similar":
        k = random.randint(2, 5)
        a = random.randint(3, 12)
        what = random.choice(["area", "volume"])
        if what == "area":
            return Problem("Two similar shapes have lengths in the ratio 1 : %d.\n"
                           "The smaller has area %d.  Find the area of the larger."
                           % (k, a), a * k * k, "geometry", d,
                           lines=["areas scale with the square of the ratio"])
        return Problem("Two similar solids have lengths in the ratio 1 : %d.\n"
                       "The smaller has volume %d.  Find the volume of the larger."
                       % (k, a), a * k ** 3, "geometry", d,
                       lines=["volumes scale with the cube of the ratio"])
    n = random.choice([k for k in range(5, 73) if 360 % k == 0])
    return Problem("Each INTERIOR angle of a regular %d-gon, in degrees ?" % n,
                   (n - 2) * 180 // n, "geometry", d)


def g_conic(d):
    pool = ["circ_r", "circ_shift", "para_vertex", "para_focus", "ellipse",
            "hyperbola", "identify"]
    if d >= 9:
        pool += ["directrix", "asymptote", "latus", "ecc", "tangent"]
    mode = random.choice(pool)
    if mode == "circ_r":
        r = random.randint(2, 12 + d)
        return Problem("x^2 + y^2 = %d.      Find the radius." % (r * r), r,
                       "conic", d)
    if mode == "circ_shift":
        h, k, r = _nz(-8, 9), _nz(-8, 9), random.randint(2, 10)
        ask = random.choice(["h + k", "radius", "h", "k"])
        ans = {"h + k": h + k, "radius": r, "h": h, "k": k}[ask]
        # FIXED: sign formatted directly, no string surgery
        return Problem("(x %s %d)^2 + (y %s %d)^2 = %d\nFind  %s."
                       % (_sgn(-h), abs(h), _sgn(-k), abs(k), r * r, ask),
                       ans, "conic", d, lines=["centre is (h, k), radius r"])
    if mode == "para_vertex":
        a = random.choice([1, 1, 2, 3])
        xv = _nz(-7, 8)
        b = -2 * a * xv
        c = random.randint(-9, 9)
        ask = random.choice(["x", "y"])
        yv = a * xv * xv + b * xv + c
        return Problem("y = %sx^2 %s %s\nFind the %s-coordinate of the vertex."
                       % (a if a != 1 else "", _s(b) + "x", _s(c), ask),
                       xv if ask == "x" else yv, "conic", d,
                       lines=["x = -b / (2a), then substitute"])
    if mode == "para_focus":
        p = random.randint(1, 8)
        return Problem("y^2 = %dx\nThe focus is at (k, 0).   Find k." % (4 * p),
                       p, "conic", d, lines=["y^2 = 4px has focus (p, 0)"])
    if mode == "directrix":
        p = random.randint(1, 8)
        return Problem("y^2 = %dx\nThe directrix is the line x = k.   Find k."
                       % (4 * p), -p, "conic", d,
                       lines=["the directrix is x = -p"])
    if mode == "latus":
        p = random.randint(1, 7)
        return Problem("y^2 = %dx\nFind the length of the latus rectum." % (4 * p),
                       4 * p, "conic", d,
                       lines=["the latus rectum has length 4p"])
    if mode == "ellipse":
        small = random.randint(2, 7)
        big = small + random.randint(1, 6)
        ask = random.choice(["a + b", "a", "b", "area"])
        ans = {"a + b": big + small, "a": big, "b": small,
               "area": big * small}[ask]
        word = {"area": "k, where the area is k x pi"}.get(ask, ask)
        return Problem("x^2/%d + y^2/%d = 1\nFind  %s."
                       % (big * big, small * small, word), ans, "conic", d,
                       lines=["semi-axes are a and b", "area = pi a b"])
    if mode == "ecc":
        a_, b_, c_ = _triple(40)
        if random.random() < 0.5:
            return Problem("x^2/%d - y^2/%d = 1\nIts eccentricity is  k / %d.  "
                           "Find k." % (a_ * a_, b_ * b_, a_), c_, "conic", d,
                           lines=["e = c / a,  with c^2 = a^2 + b^2"])
        # ellipse: c^2 = a^2 - b^2, so the hypotenuse is the major semi-axis
        return Problem("x^2/%d + y^2/%d = 1\nIts eccentricity is  k / %d.  "
                       "Find k." % (c_ * c_, b_ * b_, c_), a_, "conic", d,
                       lines=["e = c / a,  with c^2 = a^2 - b^2"])
    if mode == "asymptote":
        a_ = random.randint(2, 8)
        b_ = random.randint(2, 8) * a_
        return Problem("x^2/%d - y^2/%d = 1\nThe asymptotes are y = +/- kx.  "
                       "Find the positive k." % (a_ * a_, b_ * b_),
                       b_ // a_, "conic", d, lines=["slope is b / a"])
    if mode == "tangent":
        x, y, r = _triple(30)
        return Problem("The circle x^2 + y^2 = %d passes through (%d, %d).\n"
                       "The tangent there is perpendicular to the radius.\n"
                       "The radius has gradient %d/%d, so the tangent has\n"
                       "gradient -%d/k.   Find k." % (r * r, x, y, y, x, x),
                       y, "conic", d, lines=["perpendicular gradients "
                                             "multiply to -1"])
    if mode == "hyperbola":
        a_, b_, c_ = _triple(40)
        return Problem("x^2/%d - y^2/%d = 1\nFind c, where c^2 = a^2 + b^2."
                       % (a_ * a_, b_ * b_), c_, "conic", d,
                       lines=["for a hyperbola, c^2 = a^2 + b^2"])
    which = random.randint(0, 3)
    return PICK("Which conic section is this?      %s" % _conic_eq(which, d),
                ["Circle", "Ellipse", "Parabola", "Hyperbola"], which,
                "conic", d)


def _conic_eq(which, d):
    """A random equation of the given conic (0 circle, 1 ellipse,
    2 parabola, 3 hyperbola), in one of several written forms."""
    h, k = random.randint(-5, 5), random.randint(-5, 5)
    p, q = random.sample(range(1, 10), 2)
    sx = "(x %s %d)^2" % (_sgn(-h), abs(h)) if h else "x^2"
    sy = "(y %s %d)^2" % (_sgn(-k), abs(k)) if k else "y^2"
    if which == 0:
        if d >= 9 and random.random() < 0.5:     # expanded general form
            A = random.randint(1, 4)
            return "%s = %d" % (_sum([(A, "x^2"), (A, "y^2"), (-2 * A * h, "x"),
                                      (-2 * A * k, "y")]),
                                A * (p * p - h * h - k * k))
        return "%s + %s = %d" % (sx, sy, p * p)
    if which == 1:
        if random.random() < 0.5:
            return "%s/%d + %s/%d = 1" % (sx, p * p, sy, q * q)
        A, B = random.sample(range(1, 10), 2)
        return "%s = %d" % (_sum([(A, "x^2"), (B, "y^2")]), A * B * random.randint(1, 9))
    if which == 2:
        f = random.choice(["y", "x"])
        var = "x" if f == "y" else "y"
        return "%s = %s" % (f, P_str(P_rand(2, -6, 7), var))
    if random.random() < 0.3:
        return "xy = %d" % _nz(-20, 21)
    first, second = (sx, sy) if random.random() < 0.5 else (sy, sx)
    return "%s/%d - %s/%d = 1" % (first, p * p, second, q * q)


# ==================================================================
#  SCIENCE  —  waves, energy, moles
# ==================================================================
def g_waves(d):
    easy = ["v", "lam", "T", "f"]
    mid = ["E", "Elam", "string", "period_len"]
    hard = ["snell", "photoelectric", "doppler", "beat", "intensity"]
    pool = easy if d < 6 else (easy + mid if d < 10 else mid + hard)
    mode = random.choice(pool)

    if mode == "v":
        f = random.randint(2, 40) * 10
        lam = random.randint(2, 15)
        return Problem("A wave has frequency %d Hz and wavelength %d m.\n"
                       "Find its speed, in m/s." % (f, lam), f * lam,
                       "waves", d, lines=["v = f x lambda"])
    if mode == "lam":
        f = random.choice([2, 4, 5, 8, 10, 20, 25])
        v = f * random.randint(2, 30)
        return Problem("A wave travels at %d m/s with frequency %d Hz.\n"
                       "Find its wavelength, in metres." % (v, f), v // f,
                       "waves", d, lines=["lambda = v / f"])
    if mode == "T":
        f = random.choice([2, 4, 5, 8, 10, 20, 25, 50])
        return Problem("A wave has frequency %d Hz.\n"
                       "Its period is  1/k  seconds.   Find k." % f, f,
                       "waves", d, lines=["T = 1 / f"])
    if mode == "f":
        lam = random.randint(380, 750)
        return Problem("Light of wavelength %d nm travels at  c = 3 x 10^8 m/s.\n"
                       "Its frequency is  k x 10^12 Hz.\n"
                       "Find k, to the nearest whole number." % lam,
                       300000.0 / lam, "waves", d, tolerance=0.5,
                       lines=["f = c / lambda,  1 nm = 10^-9 m"])
    if mode == "E":
        f_k = random.randint(2, 40)
        return Problem("A photon has frequency %d x 10^14 Hz.\n"
                       "Using h = 6.6 x 10^-34 J s,   E = k x 10^-21 J.\n"
                       "Find k." % f_k, 66 * f_k, "waves", d,
                       lines=["E = h f"])
    if mode == "Elam":
        lam = random.randint(150, 900)
        return Problem("E = hc / lambda,  with  hc = 1.98 x 10^-25 J m.\n"
                       "For lambda = %d nm,   E = k x 10^-21 J.\n"
                       "Find k, to the nearest whole number." % lam,
                       198000.0 / lam, "waves", d, tolerance=0.5,
                       lines=["E = h c / lambda,  1 nm = 10^-9 m"])
    if mode == "string":
        n = random.randint(1, 5)
        L = random.randint(1, 6)
        v = 2 * L * random.randint(2, 20)
        return Problem("A string of length %d m is fixed at both ends.\n"
                       "Waves travel along it at %d m/s.\n"
                       "Find the frequency of harmonic number %d, in Hz."
                       % (L, v, n), n * v // (2 * L), "waves", d,
                       lines=["f = n v / (2 L)"])
    if mode == "period_len":
        n = random.randint(1, 4)
        L = random.randint(2, 12)
        return Problem("A string of length %d m vibrates in harmonic %d.\n"
                       "Its wavelength is  2L/k  metres.   Find k."
                       % (L, n), n, "waves", d,
                       lines=["lambda = 2L / n"])
    if mode == "snell":
        for _ in range(100):
            n1 = random.choice([1.00, 1.00, 1.33, 1.45, 1.50])
            n2 = random.choice([1.20, 1.33, 1.50, 1.60, 1.80, 2.00, 2.40])
            s1 = random.randint(20, 95) / 100.0
            if n1 < n2:
                break
        else:
            n1, n2 = 1.00, 1.50
        return Problem("Light passes from a medium of refractive index %.2f\n"
                       "into one of index %.2f.  Snell's law says\n"
                       "n1 sin(t1) = n2 sin(t2).\n"
                       "If sin(t1) = %.2f, then sin(t2) = k / 100.\n"
                       "Find k, to the nearest whole number." % (n1, n2, s1),
                       100 * n1 * s1 / n2, "waves", d, tolerance=0.5,
                       lines=["rearrange for sin(t2)"])
    if mode == "photoelectric":
        phi = random.choice([2, 3, 4])
        ke = random.randint(1, 6)
        return Problem("A metal has work function %d eV.\n"
                       "A photon of energy %d eV strikes it.\n"
                       "Find the maximum kinetic energy of the ejected\n"
                       "electron, in eV." % (phi, phi + ke), ke, "waves", d,
                       lines=["KE max = photon energy - work function"])
    if mode == "beat":
        f1 = random.randint(200, 500)
        diff = random.randint(2, 12)
        return Problem("Two tuning forks sound together at %d Hz and %d Hz.\n"
                       "How many beats per second are heard ?"
                       % (f1, f1 + diff), diff, "waves", d,
                       lines=["beat frequency is the difference"])
    r1 = random.randint(1, 4)
    k = random.choice([2, 3])
    I1 = random.choice([36, 64, 100, 144, 400, 900])
    return Problem("Intensity falls off with the square of the distance.\n"
                   "At %d m the intensity is %d W/m^2.\n"
                   "Find the intensity at %d m, in W/m^2."
                   % (r1, I1, r1 * k), I1 // (k * k), "waves", d,
                   lines=["I is proportional to 1 / r^2"])


def g_energy(d):
    easy = ["W", "KE", "PE", "P", "Fnet"]
    mid = ["eff", "drop", "spring", "work_angle"]
    hard = ["momentum", "incline", "power_eff", "collision", "wep"]
    pool = easy if d < 6 else (easy + mid if d < 10 else mid + hard)
    mode = random.choice(pool)

    if mode == "W":
        F, s = random.randint(2, 40), random.randint(2, 30)
        return Problem("A force of %d N moves an object %d m in the same\n"
                       "direction.  Find the work done, in joules." % (F, s),
                       F * s, "energy", d, lines=["W = F x d"])
    if mode == "KE":
        m = random.randint(1, 20) * 2
        v = random.randint(2, 12)
        return Problem("An object of mass %d kg moves at %d m/s.\n"
                       "Find its kinetic energy, in joules." % (m, v),
                       m * v * v // 2, "energy", d, lines=["KE = (1/2) m v^2"])
    if mode == "PE":
        m, h = random.randint(2, 30), random.randint(2, 25)
        return Problem("Mass %d kg raised %d m,  g = 10 m/s^2.\n"
                       "Find the gravitational potential energy, in joules."
                       % (m, h), m * h * 10, "energy", d, lines=["PE = m g h"])
    if mode == "P":
        t = random.randint(2, 12)
        p = random.randint(5, 60)
        return Problem("%d J of work is done in %d s.\n"
                       "Find the power, in watts." % (p * t, t), p, "energy", d,
                       lines=["P = W / t"])
    if mode == "Fnet":
        m, a = random.randint(2, 30), random.randint(2, 15)
        return Problem("Mass %d kg accelerates at %d m/s^2.\n"
                       "Find the net force, in newtons." % (m, a), m * a,
                       "energy", d, lines=["F = m a"])
    if mode == "eff":
        # FIXED: build the input first so the division is exact
        pct = random.choice([20, 25, 40, 50, 75, 80])
        inp = random.randint(2, 25) * 20
        out = inp * pct // 100
        if random.random() < 0.5:
            return Problem("A machine is %d%% efficient and delivers %d J of\n"
                           "useful work.  Find the energy input, in joules."
                           % (pct, out), inp, "energy", d,
                           lines=["efficiency = useful out / total in"])
        return Problem("A machine takes in %d J and is %d%% efficient.\n"
                       "Find the useful work output, in joules." % (inp, pct),
                       out, "energy", d, lines=["out = in x efficiency"])
    if mode == "drop":
        v = random.randint(2, 40)
        h = _fmt(v * v / 20.0)
        return Problem("An object is dropped from %s m with g = 10 m/s^2.\n"
                       "Ignoring air resistance, find its speed on landing,\n"
                       "in m/s." % h, v, "energy", d,
                       lines=["m g h becomes (1/2) m v^2", "the mass cancels"])
    if mode == "spring":
        k = random.randint(2, 20) * 2
        x = random.randint(1, 8)
        return Problem("A spring of stiffness %d N/m is compressed by %d m.\n"
                       "Find the elastic potential energy, in joules." % (k, x),
                       k * x * x // 2, "energy", d, lines=["E = (1/2) k x^2"])
    if mode == "work_angle":
        F = random.randint(2, 20) * 5
        s = random.randint(2, 20)
        return Problem("A force of %d N pulls an object %d m, at 60 degrees\n"
                       "to the direction of motion.  cos(60) = 0.5.\n"
                       "Find the work done, in joules." % (F, s), F * s // 2,
                       "energy", d, lines=["W = F d cos(theta)"])
    if mode == "momentum":
        m1 = random.randint(2, 12)
        v1 = random.randint(2, 15)
        m2 = random.randint(2, 12)
        tot = m1 + m2
        num = m1 * v1
        if num % tot:
            m1, m2, v1 = 2, 2, 8
            tot, num = 4, 16
        return Problem("A %d kg object moving at %d m/s collides with a\n"
                       "stationary %d kg object and they stick together.\n"
                       "Find their common speed, in m/s." % (m1, v1, m2),
                       num // tot, "energy", d,
                       lines=["momentum is conserved: m1 v1 = (m1 + m2) v"])
    if mode == "incline":
        m = random.randint(2, 20)
        L = random.randint(2, 15)
        return Problem("A %d kg block slides %d m down a slope inclined at\n"
                       "30 degrees.  sin(30) = 0.5, g = 10 m/s^2.\n"
                       "Find the work done by gravity, in joules." % (m, L),
                       m * 10 * L // 2, "energy", d,
                       lines=["vertical drop = L sin(theta)"])
    if mode == "power_eff":
        # build from the answer so every number is whole
        for _ in range(200):
            p_in = random.randint(2, 40) * 5
            t = random.randint(2, 10)
            pct = random.choice([20, 25, 40, 50, 60, 75, 80])
            if (p_in * t * pct) % 100 == 0:
                break
        return Problem("A motor delivers %d J of useful work in %d s\n"
                       "at %d%% efficiency.\n"
                       "Find the INPUT power, in watts."
                       % (p_in * t * pct // 100, t, pct), p_in, "energy", d,
                       lines=["find the input energy, then divide by time"])
    m = random.randint(2, 10) * 2
    v1 = random.randint(4, 14)
    v2 = random.randint(1, v1 - 1)
    return Problem("A %d kg object slows from %d m/s to %d m/s.\n"
                   "Find the work done on it, in joules (a negative number)."
                   % (m, v1, v2), m * (v2 * v2 - v1 * v1) // 2, "energy", d,
                   lines=["work-energy theorem: W = change in KE"])


ATOMIC = {"H": 1, "C": 12, "N": 14, "O": 16, "Na": 23, "Mg": 24, "Al": 27,
          "Si": 28, "P": 31, "S": 32, "Cl": 35.5, "K": 39, "Ca": 40,
          "Fe": 56, "Cu": 64, "Zn": 65}
COMPOUNDS = ["H2O", "CO2", "NaCl", "CH4", "O2", "N2", "H2", "C6H12O6",
             "CaCO3", "NH3", "SO2", "HCl", "MgO", "KOH", "H2SO4", "NaOH",
             "Fe2O3", "CuSO4", "C2H6", "C3H8", "C2H5OH", "HNO3", "KCl",
             "CaCl2", "Al2O3", "MgCl2", "NaHCO3", "SiO2", "ZnO", "H3PO4",
             "CO", "NO2", "SO3", "CaO", "Na2CO3", "K2SO4", "C4H10",
             "CH3COOH", "Mg(OH)2", "Ca(OH)2"]
# balanced equations; any pair of species can be asked about
REACTIONS = [
    "2 H2 + O2 -> 2 H2O", "N2 + 3 H2 -> 2 NH3", "CH4 + 2 O2 -> CO2 + 2 H2O",
    "2 Na + Cl2 -> 2 NaCl", "C3H8 + 5 O2 -> 3 CO2 + 4 H2O",
    "2 C2H6 + 7 O2 -> 4 CO2 + 6 H2O", "CaCO3 -> CaO + CO2",
    "2 Mg + O2 -> 2 MgO", "4 Fe + 3 O2 -> 2 Fe2O3",
    "Zn + 2 HCl -> ZnCl2 + H2", "2 Al + 3 Cl2 -> 2 AlCl3",
    "C6H12O6 + 6 O2 -> 6 CO2 + 6 H2O", "2 KClO3 -> 2 KCl + 3 O2",
    "N2 + 2 O2 -> 2 NO2", "2 SO2 + O2 -> 2 SO3", "NaOH + HCl -> NaCl + H2O",
    "H2SO4 + 2 NaOH -> Na2SO4 + 2 H2O", "CaO + H2O -> Ca(OH)2",
    "2 H2O2 -> 2 H2O + O2", "C2H5OH + 3 O2 -> 2 CO2 + 3 H2O",
]


def _formula(f):
    """'Ca(OH)2' -> {'Ca': 1, 'O': 2, 'H': 2}"""
    stack, i = [{}], 0
    while i < len(f):
        ch = f[i]
        if ch == "(":
            stack.append({})
            i += 1
            continue
        if ch == ")":
            i += 1
            grp, el = stack.pop(), None
        else:
            j = i + 1
            while j < len(f) and f[j].islower():
                j += 1
            el, grp, i = f[i:j], None, j
        j = i
        while j < len(f) and f[j].isdigit():
            j += 1
        k, i = int(f[i:j] or 1), j
        for e, n in (grp.items() if grp is not None else [(el, 1)]):
            stack[-1][e] = stack[-1].get(e, 0) + n * k
    return stack[0]


def _molar(f):
    return _q(Fraction(str(sum(ATOMIC[e] * n
                               for e, n in _formula(f).items()))))


def _reaction(s):
    """'2 H2 + O2 -> 2 H2O' -> [(2, 'H2'), (1, 'O2')], [(2, 'H2O')]"""
    def side(t):
        out = []
        for part in t.split(" + "):
            bits = part.split()
            out.append((int(bits[0]), bits[1]) if len(bits) == 2
                       else (1, bits[0]))
        return out
    left, right = s.split(" -> ")
    return side(left), side(right)


def g_moles(d):
    name = random.choice(COMPOUNDS)
    M = _molar(name)
    easy = ["n", "m", "N", "molar"]
    mid = ["stoich", "mass_pct", "molarity", "atoms"]
    hard = ["limiting", "yield", "stp", "dilute", "empirical", "stoich_mass"]
    pool = easy if d < 6 else (easy + mid if d < 10 else mid + hard)
    mode = random.choice(pool)

    if mode == "n":
        n = random.randint(2, 12)
        return Problem("%s has molar mass %s g/mol.\n"
                       "How many moles are in %s g ?" % (name, _fmt(M), _fmt(n * M)),
                       n, "moles", d, lines=["n = m / M"])
    if mode == "m":
        n = random.randint(1, 6) * (2 if isinstance(M, Fraction) else 1)
        return Problem("%s has molar mass %s g/mol.\n"
                       "What is the mass of %d mol, in grams ?"
                       % (name, _fmt(M), n), _q(n * M), "moles", d,
                       lines=["m = n x M"])
    if mode == "molar":
        cands = [c for c in COMPOUNDS if isinstance(_molar(c), int)]
        name = random.choice(cands)
        els = sorted(_formula(name))
        return Problem("Find the molar mass of %s, in g/mol." % name,
                       _molar(name), "moles", d,
                       lines=["   ".join("%s = %s" % (e, _fmt(ATOMIC[e]))
                                      for e in els)])
    if mode == "N":
        n = random.randint(1, 9)
        if random.random() < 0.5:
            return Problem("Avogadro's number is 6 x 10^23 per mole.\n"
                           "How many molecules are in %d mol ?\n"
                           "Answer as  k x 10^23." % n, 6 * n, "moles", d,
                           lines=["N = n x N_A"])
        return Problem("Avogadro's number is 6 x 10^23 per mole.\n"
                       "%d x 10^23 molecules is how many moles ?" % (6 * n),
                       n, "moles", d, lines=["n = N / N_A"])
    if mode == "atoms":
        comp = _formula(name)
        el = random.choice(sorted(comp))
        n = random.randint(1, 5)
        return Problem("Avogadro's number is 6 x 10^23 per mole.\n"
                       "How many %s atoms are in %d mol of %s ?\n"
                       "Answer as  k x 10^23." % (el, n, name),
                       6 * n * comp[el], "moles", d,
                       lines=["count the %s atoms in one formula unit" % el])
    if mode in ("stoich", "stoich_mass", "limiting"):
        if d >= 12 and mode == "stoich" and random.random() < 0.4:
            # an abstract reaction with random coefficients
            co = [random.randint(1, 5) for _ in range(4)]
            eq = "%sA + %sB  ->  %sC + %sD" % tuple("" if c == 1 else "%d " % c
                                                      for c in co)
            i, j = random.sample(range(4), 2)
            sp = "ABCD"
            k = random.randint(1, 6)
            return Problem("%s\nHow many moles of %s go with %d mol of %s ?"
                           % (eq, sp[j], co[i] * k, sp[i]), co[j] * k, "moles",
                           d, lines=["use the coefficient ratio"])
        left, right = _reaction(random.choice(REACTIONS))
        eq = " + ".join(("%d %s" % (c, f)) if c > 1 else f
                        for c, f in left) + "  ->  " + \
            " + ".join(("%d %s" % (c, f)) if c > 1 else f for c, f in right)
        if mode == "limiting" and len(left) >= 2:
            (a, A), (b, B) = left[:2]
            c, C = random.choice(right)
            t = random.randint(1, 6)
            if random.random() < 0.5:
                na, nb = a * t, b * t + random.randint(1, 5)
            else:
                na, nb = a * t + random.randint(1, 5), b * t
            return Problem("%s\nYou have %d mol %s and %d mol %s.\n"
                           "How many moles of %s can be made ?"
                           % (eq, na, A, nb, B, C), c * t, "moles", d,
                           lines=["one reactant runs out first"])
        species = left + right
        (a, src), (b, dst) = random.sample(species, 2)
        k = random.randint(1, 8)
        src_in = (a, src) in left
        dst_in = (b, dst) in left
        if mode == "stoich_mass":
            Ms, Md = _molar(src), _molar(dst)
            if isinstance(_q(b * k * Md), Fraction):
                k *= 2
            return Problem("%s\n%s g of %s %s.\nWhat mass of %s %s, in grams ?"
                           % (eq, _fmt(a * k * Ms), src,
                              "reacts completely" if src_in else "is produced",
                              dst, "reacts" if dst_in else "is produced"),
                           _q(b * k * Md), "moles", d,
                           lines=["grams -> moles -> ratio -> grams",
                                  "molar masses:  %s = %s,  %s = %s"
                                  % (src, _fmt(Ms), dst, _fmt(Md))])
        return Problem("%s\n%d mol of %s %s.\nHow many moles of %s %s ?"
                       % (eq, a * k, src,
                          "reacts completely" if src_in else "is produced",
                          dst, "react" if dst_in else "are produced"),
                       b * k, "moles", d,
                       lines=["the %s : %s ratio is %d : %d" % (src, dst, a, b)])
    if mode == "mass_pct":
        comp = _formula(name)
        el = random.choice(sorted(comp))
        pct = float(ATOMIC[el] * comp[el]) / float(M) * 100
        return Problem("%s has molar mass %s g/mol.\n"
                       "What percentage of its mass is %s ?\n"
                       "Give the nearest whole number.  (%s = %s)"
                       % (name, _fmt(M), el, el, _fmt(ATOMIC[el])), pct,
                       "moles", d, tolerance=0.5,
                       lines=["mass % = mass of the element / whole x 100"])
    if mode == "molarity":
        V = random.choice([100, 200, 250, 400, 500, 750, 1000, 2000])
        c = random.randint(1, 10)
        n = Fraction(c * V, 1000)
        if n.denominator != 1:
            c = 4 * random.randint(1, 3)
            n = Fraction(c * V, 1000)
        if n.denominator != 1:
            V, n = 1000, Fraction(c)
        n = _q(n)
        if random.random() < 0.5:
            return Problem("%d mol of solute is dissolved to make %d mL.\n"
                           "Find the concentration, in mol/L." % (n, V), c,
                           "moles", d, lines=["c = n / V,  with V in litres"])
        return Problem("How many moles of solute are in %d mL of a\n"
                       "%d mol/L solution ?" % (V, c), _q(n), "moles", d,
                       lines=["n = c x V,  with V in litres"])
    if mode == "dilute":
        c2 = random.randint(1, 12)
        k = random.choice([2, 3, 4, 5])
        v1 = random.randint(1, 10)
        return Problem("%d litres of a %d mol/L solution is diluted to\n"
                       "%d litres.  Find the new concentration, in mol/L."
                       % (v1, c2 * k, v1 * k), c2, "moles", d,
                       lines=["c1 V1 = c2 V2"])
    if mode == "stp":
        n = random.randint(1, 12)
        if random.random() < 0.5:
            return Problem("At room temperature one mole of gas occupies "
                           "24 litres.\nWhat volume do %d moles occupy, in "
                           "litres ?" % n, 24 * n, "moles", d,
                           lines=["V = n x 24"])
        return Problem("At room temperature one mole of gas occupies "
                       "24 litres.\nHow many moles are in %d litres of gas ?"
                       % (24 * n), n, "moles", d, lines=["n = V / 24"])
    if mode == "yield":
        theory = random.randint(2, 40) * 5
        pct = random.choice([20, 25, 40, 50, 60, 75, 80, 90])
        return Problem("A reaction should produce %d g but only gives %s g.\n"
                       "What is the percentage yield ?"
                       % (theory, _fmt(theory * pct / 100.0)), pct, "moles", d,
                       lines=["yield % = actual / theoretical x 100"])
    # empirical formula of a hydrocarbon from its carbon mass percentage
    while True:
        x, y = random.randint(1, 4), random.randint(1, 10)
        if math.gcd(x, y) == 1 and y <= 2 * x + 2:
            break
    pct = 1200.0 * x / (12 * x + y)
    return Problem("A hydrocarbon is %.1f%% carbon by mass  (C = 12, H = 1).\n"
                   "Its empirical formula is  C_x H_y.   Find  x + y." % pct,
                   x + y, "moles", d,
                   lines=["assume 100 g, convert each to moles, "
                          "then divide by the smaller"])


# ==================================================================
#  ANALYSIS FAMILY
# ==================================================================
def g_functions(d):
    easy = ["eval", "comp", "ops"]
    mid = ["inv", "piece", "iterate", "comp", "ops"]
    hard = ["domain", "range", "comp3", "invquad", "solvefx", "opsdiv",
            "piece"]
    pool = easy if d < 5 else (easy + mid if d < 9 else mid + hard)
    mode = random.choice(pool)
    deg = 1 if d < 3 else (2 if d < 9 else 3)
    help_ = d < 12

    def rp(top=deg, lo=-6, hi=7):
        return P_rand(random.randint(1, max(1, top)), lo, hi)

    if mode == "eval":
        f, k = rp(), _nz(-5, 6)
        return Problem("f(x) = %s\nFind  f(%d)." % (P_str(f), k), P_ev(f, k),
                       "functions", d)
    if mode in ("comp", "ops", "opsdiv"):
        for _ in range(300):
            f, g, k = rp(min(deg, 2), -5, 6), rp(min(deg, 2), -5, 6), \
                _nz(-3, 4)
            fk, gk = P_ev(f, k), P_ev(g, k)
            if mode == "comp":
                inner_f = random.random() < 0.5
                ans = P_ev(g, fk) if inner_f else P_ev(f, gk)
                ask = ("g(f(%d))" if inner_f else "f(g(%d))") % k
            elif mode == "ops":
                op = random.choice(["+", "-", ""])
                ans = fk + gk if op == "+" else (fk - gk if op == "-"
                                                 else fk * gk)
                ask = "(f %s g)(%d)" % (op, k) if op else "(f g)(%d)" % k
            else:
                if gk == 0 or fk % gk:
                    continue
                ans, ask = fk // gk, "(f / g)(%d)" % k
            if abs(ans) <= 3000:
                break
        return Problem("f(x) = %s,   g(x) = %s\nFind  %s."
                       % (P_str(f), P_str(g), ask), ans, "functions", d,
                       lines=["work from the inside out"]
                       if (help_ and mode == "comp") else None)
    if mode == "comp3":
        fs = [P_rand(1, -4, 5) for _ in range(3)]
        k = _nz(-3, 4)
        v = k
        for p in reversed(fs):
            v = P_ev(p, v)
        return Problem("f(x) = %s,   g(x) = %s,   h(x) = %s\n"
                       "Find  f(g(h(%d)))." % (P_str(fs[0]), P_str(fs[1]),
                                               P_str(fs[2]), k), v,
                       "functions", d,
                       lines=["work from the inside out"] if help_ else None)
    if mode == "iterate":
        f = [_nz(-5, 6), random.choice([2, 3, -2])]
        n, k = random.randint(2, 3), _nz(-4, 5)
        v = k
        for _ in range(n):
            v = P_ev(f, v)
        return Problem("f(x) = %s\nFind  %s." % (P_str(f), "f(" * n + str(k)
                                                 + ")" * n), v, "functions", d)
    if mode == "inv":
        a, b, x0 = _nz(-6, 7), _nz(-10, 12), _nz(-6, 9)
        y0 = a * x0 + b
        return Problem("f(x) = %s\nFind  f inverse of %d." % (P_str([b, a]), y0),
                       x0, "functions", d,
                       lines=["solve f(x) = %d for x" % y0] if help_ else None)
    if mode == "invquad":
        a, h, c = random.randint(1, 3), random.randint(-3, 3), _nz(-8, 9)
        r = random.randint(1, 6)
        f = P_add(P_scale(P_mul([-h, 1], [-h, 1]), a), [c])
        return Problem("f(x) = %s   for x >= %d\nFind  f inverse of %d."
                       % (P_str(f), h, a * r * r + c), h + r, "functions", d,
                       lines=["complete the square first"] if help_ else None)
    if mode == "solvefx":
        if random.random() < 0.5:
            a, b = _nz(-6, 7), _nz(-9, 10)
            x = _nz(-8, 9)
            return Problem("f(x) = %s\nFor which x does  f(x) = %d ?"
                           % (P_str([b, a]), a * x + b), x, "functions", d)
        r1, r2 = random.sample(range(-6, 8), 2)
        t = random.randint(-9, 9)
        f = P_add(P_roots([r1, r2], random.choice([1, 1, 2, -1])), [t])
        ask = random.choice(["LARGER", "SMALLER"])
        return Problem("f(x) = %s\nf(x) = %d has two solutions.  Find the %s."
                       % (P_str(f), t, ask), max(r1, r2) if ask == "LARGER"
                       else min(r1, r2), "functions", d)
    if mode == "domain":
        if random.random() < 0.5:
            r1, r2 = random.sample(range(-7, 8), 2)
            num = P_rand(random.randint(0, 1), -5, 6)
            return Problem("f(x) = (%s) / (%s)\nf is undefined at two values "
                           "of x.  What is their SUM ?"
                           % (P_str(num), P_str(P_roots([r1, r2]))), r1 + r2,
                           "functions", d,
                           lines=["the bottom cannot be zero"] if help_ else None)
        a, x0 = random.randint(1, 5), random.randint(-9, 9)
        if random.random() < 0.5:
            return Problem("f(x) = sqrt(%s)\nWhat is the SMALLEST x in the "
                           "domain of f ?" % P_str([-a * x0, a]), x0,
                           "functions", d,
                           lines=["the square root needs a value >= 0"]
                           if help_ else None)
        return Problem("f(x) = sqrt(%s)\nWhat is the LARGEST x in the "
                       "domain of f ?" % P_str([a * x0, -a]), x0, "functions", d,
                       lines=["the square root needs a value >= 0"]
                       if help_ else None)
    if mode == "range":
        a = _nz(-3, 4)
        h, k = random.randint(-6, 6), random.randint(-9, 9)
        f = P_add(P_scale(P_mul([-h, 1], [-h, 1]), a), [k])
        return Problem("f(x) = %s\nWhat is the %s value of f ?"
                       % (P_str(f), "MINIMUM" if a > 0 else "MAXIMUM"), k,
                       "functions", d,
                       lines=["complete the square"] if help_ else None)
    cut = random.randint(-2, 5)
    lo_p, hi_p = rp(2, -5, 6), rp(2, -5, 6)
    test = cut + random.choice([-2, -1, 0, 1, 2])
    return Problem("f(x) = %s        for x < %d\n"
                   "f(x) = %s        for x >= %d\nFind  f(%d)."
                   % (P_str(lo_p), cut, P_str(hi_p), cut, test),
                   P_ev(lo_p if test < cut else hi_p, test), "functions", d)


# ------------------------------------------------------------------
#  RELATIONS  —  ordered pairs, domain / range, functions vs relations,
#  one-to-one, inverses, composition, properties, equivalence, counting
# ------------------------------------------------------------------
def _pairs(ps):
    """{(1,4), (2,5)} - no space inside a pair, so wrapping never splits one."""
    return "{" + ", ".join("(%d,%d)" % p for p in ps) + "}"


def _func_pairs(n, hi, injective=False):
    """n pairs with distinct x - always a function."""
    xs = random.sample(range(1, hi + 1), n)
    if injective:
        ys = random.sample(range(1, hi + 1), n)
    else:
        ys = [random.randint(1, hi) for _ in range(n)]
    return list(zip(xs, ys))


def _non_func_pairs(n, hi):
    """A relation in which at least one x maps to two different y."""
    ps = _func_pairs(max(2, n - 1), hi)
    x, y = random.choice(ps)
    y2 = y % hi + 1
    ps.append((x, y2))
    random.shuffle(ps)
    return ps


def _closure(pairs):
    s = set(pairs)
    while True:
        add = {(a, d2) for (a, b) in s for (c, d2) in s if b == c} - s
        if not add:
            return s
        s |= add


def _rel_props(rel, base):
    refl = all((a, a) in rel for a in base)
    sym = all((b, a) in rel for (a, b) in rel)
    trans = all((a, d2) in rel for (a, b) in rel for (c, d2) in rel if b == c)
    anti = all(a == b or (b, a) not in rel for (a, b) in rel)
    return {"reflexive": refl, "symmetric": sym, "transitive": trans,
            "antisymmetric": anti}


def _graph_eq(func):
    """A random equation in x and y. func: must y be a function of x?"""
    c, k = random.randint(1, 9), random.randint(2, 6)
    p = P_rand(random.randint(1, 3), -5, 6)
    up = p if p[-1] > 0 else P_scale(p, -1)      # positive somewhere
    if func:
        return random.choice([
            "y = %s" % P_str(p),
            "y = sqrt(%s)" % P_str([random.randint(-9, 9), _nz(-3, 4)]),
            "y = |%s|" % P_str(p),
            "y = %d / (%s)" % (k, P_str([-c, 1])),
            "y^3 = %s" % P_str(p),
            "x = %s" % P_str([random.randint(-9, 9), _nz(-4, 5)], "y"),
            "x = %s" % P_str([random.randint(-9, 9), 0, 0, _nz(-3, 4)], "y"),
            "y = %d^x" % k,
            "%dy = %s" % (k, P_str(p)),
        ])
    h = random.randint(-5, 5)
    return random.choice([
        "y^2 = %s" % P_str(up),
        "x^2 + y^2 = %d" % (k * k),
        "x = %s" % P_str([random.randint(-9, 9), random.randint(-5, 5),
                          _nz(-3, 4)], "y"),
        "|y| = %s" % P_str(up),
        "x = %d" % _nz(-9, 10),
        "%s/%d + y^2/%d = 1" % ("(x %s %d)^2" % (_sgn(-h), abs(h)) if h
                                else "x^2", k * k, c * c),
        "x^2 - y^2 = %d" % _nz(-9, 10),
        "x = |%s|" % P_str([random.randint(-6, 6), 1], "y"),
        "y^4 = %s" % P_str(up),
    ])


def _equiv_rule():
    """A random rule a ~ b. Returns (domain words, rule text, is it an
    equivalence relation?) - the answer is checked by brute force."""
    m = random.randint(2, 9)
    k = random.randint(1, 5)
    dom, pts = "integers", range(-15, 16)
    kind = random.choice(["diff", "sum", "lin", "close", "le", "lt", "prod",
                          "sqsum", "sq", "div", "digit", "abs", "shift",
                          "big"])
    if kind == "diff":
        rule, f = "a - b is a multiple of %d" % m, lambda a, b: (a - b) % m == 0
    elif kind == "sum":
        rule, f = "a + b is a multiple of %d" % m, lambda a, b: (a + b) % m == 0
    elif kind == "lin":
        rule = "a + %db is a multiple of %d" % (k, m)
        f = lambda a, b: (a + k * b) % m == 0
    elif kind == "close":
        rule, f = "|a - b| <= %d" % k, lambda a, b: abs(a - b) <= k
    elif kind == "le":
        rule, f = "a <= b + %d" % k, lambda a, b: a <= b + k
    elif kind == "lt":
        rule, f = "a < b", lambda a, b: a < b
    elif kind == "prod":
        if random.random() < 0.5:
            dom, pts = "non-zero integers", [x for x in range(-15, 16) if x]
        rule, f = "a b > 0", lambda a, b: a * b > 0
    elif kind == "sqsum":
        rule, f = "a^2 + b^2 is even", lambda a, b: (a * a + b * b) % 2 == 0
    elif kind == "sq":
        rule, f = "a^2 = b^2", lambda a, b: a * a == b * b
    elif kind == "div":
        dom, pts = "positive integers", range(1, 31)
        rule, f = "a divides b", lambda a, b: b % a == 0
    elif kind == "digit":
        dom, pts = "positive integers", range(1, 61)
        rule, f = "a and b have the same last digit", \
            lambda a, b: a % 10 == b % 10
    elif kind == "abs":
        rule = "|a - %d| = |b - %d|" % (k, k)
        f = lambda a, b: abs(a - k) == abs(b - k)
    elif kind == "shift":
        rule = "a - b = %d or b - a = %d or a = b" % (k, k)
        f = lambda a, b: abs(a - b) in (0, k)
    else:
        rule, f = "a + b > %d" % k, lambda a, b: a + b > k
    pts = list(pts)
    refl = all(f(a, a) for a in pts)
    sym = all(f(b, a) for a in pts for b in pts if f(a, b))
    trans = refl and sym and all(f(a, c) for a in pts for b in pts if f(a, b)
                                 for c in pts if f(b, c))
    return dom, rule, refl and sym and trans


def g_relations(d):
    easy = ["isfunc", "domain", "range", "inverse"]
    mid = ["pickfunc", "evalset", "onetoone", "graph"]
    hard = ["props", "count", "equiv", "compose", "pickfunc", "graph"]
    pool = easy if d < 5 else (easy + mid if d < 9 else mid + hard)
    mode = random.choice(pool)
    n = 3 + min(4, d // 3) + _over(d) // 2
    hi = 5 + d
    help_ = d < 8

    if mode == "isfunc":
        is_fn = random.random() < 0.5
        ps = _func_pairs(n, hi) if is_fn else _non_func_pairs(n, hi)
        return TFP("R = %s\nR is a function." % _pairs(ps), is_fn,
                   "relations", d,
                   lines=["each x may appear only once"] if help_ else None)
    if mode == "domain":
        xs = [random.randint(1, hi) for _ in range(n + 1)]
        ps = sorted(set((x, random.randint(1, hi)) for x in xs))
        random.shuffle(ps)
        return Problem("R = %s\nHow many elements are in the DOMAIN of R ?"
                       % _pairs(ps), len(set(x for x, _ in ps)),
                       "relations", d,
                       lines=["the distinct first coordinates"] if help_ else None)
    if mode == "range":
        ys = [random.randint(1, hi) for _ in range(n + 1)]
        ps = sorted(set((random.randint(1, hi), y) for y in ys))
        random.shuffle(ps)
        rng = set(y for _, y in ps)
        if d < 4:
            return Problem("R = %s\nHow many elements are in the RANGE of R ?"
                           % _pairs(ps), len(rng), "relations", d,
                           lines=["the distinct second coordinates"])
        return Problem("R = %s\nWhat is the SUM of the elements in the "
                       "range of R ?" % _pairs(ps), sum(rng), "relations", d,
                       lines=["count each range value once"] if help_ else None)
    if mode == "inverse":
        ps = _func_pairs(n, hi, injective=True)
        x, y = random.choice(ps)
        return Problem("R = %s\nThe inverse of R contains  (%d, ?).\n"
                       "What is  ?" % (_pairs(ps), y), x, "relations", d,
                       lines=["swap every pair"] if help_ else None)
    if mode == "pickfunc":
        k = 3 if d < 12 else 4
        want_fn = random.random() < 0.6
        odd = _func_pairs(k, 9) if want_fn else _non_func_pairs(k, 9)
        others = [(_non_func_pairs(k, 9) if want_fn else _func_pairs(k, 9))
                  for _ in range(3)]
        opts = others + [odd]
        random.shuffle(opts)
        q = ("Which relation IS a function ?" if want_fn
             else "Which relation is NOT a function ?")
        return PICK(q, [_pairs(o) for o in opts], opts.index(odd),
                    "relations", d)
    if mode == "evalset":
        depth = 2 if d < 12 else 3
        chain = random.sample(range(1, hi + 3), depth + 1)
        ps = list(zip(chain, chain[1:]))
        spare = [v for v in range(1, hi + 3) if v not in chain]
        for x in random.sample(spare, min(len(spare), max(1, n - depth))):
            ps.append((x, random.randint(1, hi)))
        random.shuffle(ps)
        call = "f(" * depth + str(chain[0]) + ")" * depth
        return Problem("f = %s\nFind  %s." % (_pairs(ps), call), chain[-1],
                       "relations", d,
                       lines=["work from the inside out"] if help_ else None)
    if mode == "onetoone":
        inj = random.random() < 0.5
        ps = _func_pairs(n, hi, injective=True)
        if not inj:
            i, j = random.sample(range(len(ps)), 2)
            ps[j] = (ps[j][0], ps[i][1])
        return TFP("f = %s\nf is one-to-one." % _pairs(ps), inj,
                   "relations", d,
                   lines=["no two x share a y"] if help_ else None)
    if mode == "graph":
        if d >= 10 and random.random() < 0.5:
            bad = _graph_eq(False)
            opts = [bad]
            while len(opts) < 4:
                e = _graph_eq(True)
                if e not in opts:
                    opts.append(e)
            random.shuffle(opts)
            return PICK("Which equation does NOT define y as a function of x ?",
                        opts, opts.index(bad), "relations", d)
        ok = random.random() < 0.5
        return TFP("%s\ny is a function of x." % _graph_eq(ok), ok,
                   "relations", d,
                   lines=["vertical line test"] if help_ else None)
    if mode == "props":
        base = list(range(1, 4 if d < 14 else 5))
        prop = random.choice(["reflexive", "symmetric", "transitive",
                              "antisymmetric"])
        allp = [(a, b) for a in base for b in base]
        rel = set(random.sample(allp, random.randint(2, len(base) + 2)))
        if random.random() < 0.5:           # nudge toward the property
            if prop == "reflexive":
                rel |= {(a, a) for a in base}
            elif prop == "symmetric":
                rel |= {(b, a) for (a, b) in rel}
            elif prop == "transitive":
                rel = _closure(rel)
            else:
                rel = {(a, b) for (a, b) in rel if a <= b}
        ok = _rel_props(rel, base)[prop]
        return TFP("A = {%s}\nR = %s\nR is %s on A."
                   % (", ".join(map(str, base)), _pairs(sorted(rel)), prop.upper()),
                   ok, "relations", d)
    if mode == "count":
        kind = random.choice(["rel", "func", "inj", "relab"] +
                             (["refl", "sym"] if d >= 13 else []))
        if kind == "rel":
            m = random.choice([2, 3])
            return Problem("How many different relations are there on a set "
                           "with %d elements ?" % m, 2 ** (m * m), "relations", d,
                           lines=["a relation is any subset of A x A"])
        if kind == "func":
            m, k = random.randint(2, 4), random.randint(2, 5)
            return Problem("|A| = %d,  |B| = %d.\nHow many functions are there "
                           "from A to B ?" % (m, k), k ** m, "relations", d)
        if kind == "inj":
            k = random.randint(3, 6)
            m = random.randint(2, k)
            return Problem("|A| = %d,  |B| = %d.\nHow many ONE-TO-ONE functions "
                           "are there from A to B ?" % (m, k),
                           math.factorial(k) // math.factorial(k - m),
                           "relations", d)
        if kind == "relab":
            m, k = random.choice([(2, 2), (2, 3), (2, 4), (3, 3), (2, 5)])
            return Problem("|A| = %d,  |B| = %d.\nHow many relations are there "
                           "from A to B ?" % (m, k), 2 ** (m * k), "relations", d)
        m = random.choice([2, 3])
        if kind == "refl":
            return Problem("How many REFLEXIVE relations are there on a set "
                           "with %d elements ?" % m, 2 ** (m * m - m),
                           "relations", d)
        return Problem("How many SYMMETRIC relations are there on a set "
                       "with %d elements ?" % m, 2 ** (m * (m + 1) // 2),
                       "relations", d)
    if mode == "equiv":
        if random.random() < 0.5:
            dom, rule, ok = _equiv_rule()
            return TFP("On the %s,\na ~ b  when  %s.\n"
                       "This is an EQUIVALENCE relation." % (dom, rule), ok,
                       "relations", d,
                       lines=["reflexive, symmetric AND transitive"])
        k = random.randint(3, 7)
        top = random.randint(k + 5, 6 * k)
        if random.random() < 0.5:
            return Problem("On {1, 2, ..., %d},  a ~ b  when  a - b is a "
                           "multiple of %d.\nHow many equivalence classes are "
                           "there ?" % (top, k), k, "relations", d)
        r = random.randint(1, k)
        size = len(range(r, top + 1, k))
        return Problem("On {1, 2, ..., %d},  a ~ b  when  a - b is a "
                       "multiple of %d.\nHow many elements are in the class "
                       "of %d ?" % (top, k, r), size, "relations", d)
    # compose: S o R  = first R, then S
    vals = list(range(1, 6))
    R = sorted(set((random.choice(vals), random.choice(vals))
                   for _ in range(n)))
    S = sorted(set((random.choice(vals), random.choice(vals))
                   for _ in range(n)))
    comp = {(a, c) for (a, b) in R for (b2, c) in S if b == b2}
    if not comp:
        a, b = R[0]
        S.append((b, random.choice(vals)))
        S = sorted(set(S))
        comp = {(a, c) for (a, b) in R for (b2, c) in S if b == b2}
    return Problem("R = %s\nS = %s\nHow many pairs are in  S o R ?"
                   % (_pairs(R), _pairs(S)), len(comp), "relations", d,
                   lines=["(a, c) is in S o R when (a, b) is in R and (b, c) "
                          "is in S"])


def _pow_pair(cap=10 ** 6, bmax=9, nmax=8, nmin=2):
    """A random base and exponent with base^n <= cap."""
    while True:
        b, n = random.randint(2, bmax), random.randint(nmin, nmax)
        if b ** n <= cap:
            return b, n


def g_exponential(d):
    easy = ["val", "solve", "simplify"]
    mid = ["growth", "root", "negpow", "simplify3"]
    hard = ["halflife", "compound", "equate", "fracpow"]
    pool = easy if d < 5 else (easy + mid if d < 9 else mid + hard)
    mode = random.choice(pool)
    if mode == "val":
        b, n = _pow_pair(10 ** (3 + d // 4), 5 + d // 3)
        return Problem("%d raised to the power %d  = ?" % (b, n), b ** n,
                       "exponential", d)
    if mode == "solve":
        b, n = _pow_pair(10 ** 6, 9)
        return Problem("%d^x = %d\nFind x." % (b, b ** n), n, "exponential", d)
    if mode in ("simplify", "simplify3"):
        b = random.randint(2, 9)
        m, n = random.randint(2, 12), random.randint(2, 12)
        if mode == "simplify3":
            p = random.randint(1, m + n - 1)
            return Problem("%d^%d  x  %d^%d  /  %d^%d  =  %d^k\nFind k."
                           % (b, m, b, n, b, p, b), m + n - p, "exponential", d,
                           lines=["add the powers you multiply, subtract the "
                                  "ones you divide"])
        if random.random() < .5:
            return Problem("%d^%d  x  %d^%d  =  %d^k\nFind k."
                           % (b, m, b, n, b), m + n, "exponential", d,
                           lines=["a^m x a^n = a^(m+n)"])
        if random.random() < .5:
            return Problem("(%d^%d)^%d  =  %d^k\nFind k." % (b, m, n, b), m * n,
                           "exponential", d, lines=["(a^m)^n = a^(mn)"])
        m += n
        return Problem("%d^%d  /  %d^%d  =  %d^k\nFind k."
                       % (b, m, b, n, b), m - n, "exponential", d,
                       lines=["a^m / a^n = a^(m-n)"])
    if mode == "negpow":
        b, n = _pow_pair(10 ** 5, 9, 5, 1)
        return Problem("%d^(-%d)  =  1 / k\nFind k." % (b, n), b ** n,
                       "exponential", d, lines=["a^-n = 1 / a^n"])
    if mode == "fracpow":
        q = random.choice([2, 3, 4])
        p = random.choice([k for k in range(1, 6) if math.gcd(k, q) == 1
                           and k != q])
        r = random.randint(2, 6 if q == 2 else (4 if q == 3 else 3))
        if r ** p > 5000:
            p = 1
        return Problem("Find  %d^(%d/%d)." % (r ** q, p, q), r ** p,
                       "exponential", d,
                       lines=["root first, then the power"])
    if mode == "growth":
        n0 = random.randint(3, 200)
        f, word = random.choice([(2, "doubles"), (3, "triples"),
                                 (2, "doubles"), (4, "quadruples")])
        step = random.randint(1, 5)
        t = step * random.randint(2, 6 if f == 2 else 4)
        return Problem("A population of %d %s every %s.\n"
                       "What is the population after %d hours ?"
                       % (n0, word, "hour" if step == 1 else "%d hours" % step,
                          t), n0 * f ** (t // step), "exponential", d,
                       lines=["N = N0 x %d^(t / %d)" % (f, step)])
    if mode == "halflife":
        left, k = random.randint(3, 60), random.randint(2, 5)
        hl = random.randint(2, 12)
        return Problem("A sample of %d g has a half-life of %d years.\n"
                       "How many grams remain after %d years ?"
                       % (left * 2 ** k, hl, hl * k), left, "exponential", d,
                       lines=["halve it once per half-life"])
    if mode == "compound":
        for _ in range(200):
            p = random.randint(1, 20) * 100
            r = random.choice([5, 10, 20, 25, 50])
            yrs = random.randint(1, 3)
            amt = Fraction(p) * Fraction(100 + r, 100) ** yrs
            if amt.denominator == 1:
                break
        return Problem("%d is invested at %d%% interest, compounded yearly.\n"
                       "What is the value after %d years ?" % (p, r, yrs),
                       _q(amt), "exponential", d,
                       lines=["multiply by (1 + r) each year"])
    if mode == "equate":
        # (g^m1)^(x + s) = (g^m2)^t   ->   m1 (x + s) = m2 t
        for _ in range(200):
            g = random.choice([2, 3, 5])
            m1, m2 = random.sample([1, 2, 3, 4], 2)
            x, s = _nz(-6, 7), random.randint(-4, 4)
            if (m1 * (x + s)) % m2 == 0 and m1 * (x + s) // m2 > 0:
                break
        else:
            g, m1, m2, x, s = 2, 1, 2, 4, 0
        t = m1 * (x + s) // m2
        lhs = "%d^(%s)" % (g ** m1, P_str([s, 1])) if s else "%d^x" % g ** m1
        return Problem("%s = %d^%d\nFind x." % (lhs, g ** m2, t), x,
                       "exponential", d,
                       lines=["write both sides as powers of %d" % g])
    p = random.randint(2, 12 + d // 2)
    return Problem("The cube root of %d  = ?" % p ** 3, p, "exponential", d)


def g_logarithm(d):
    easy = ["basic", "ten", "sum", "inverse"]
    mid = ["power", "solve", "diff", "combine"]
    hard = ["changebase", "combine", "logeq", "ph", "nested"]
    pool = easy if d < 5 else (easy + mid if d < 9 else mid + hard)
    mode = random.choice(pool)
    b = random.randint(2, 10 if d >= 5 else 5)
    if mode == "basic":
        _, n = _pow_pair(10 ** 6, 9, 6, 1)
        n = min(n, int(math.log(10 ** 6, b)))
        return Problem("log base %d of %d  = ?" % (b, b ** n), n,
                       "logarithm", d, lines=["log_b(b^n) = n"])
    if mode == "ten":
        k = random.randint(-4, 8)
        arg = ("%d" % 10 ** k) if k >= 0 else ("0." + "0" * (-k - 1) + "1")
        return Problem("log base 10 of %s  = ?" % arg, k, "logarithm", d)
    if mode == "inverse":
        n = random.randint(1, 4 if b > 5 else 6)
        return Problem("log base %d of x = %d\nFind x." % (b, n), b ** n,
                       "logarithm", d, lines=["rewrite as a power"])
    if mode in ("sum", "diff", "combine", "power"):
        b = random.randint(2, 6)
        cap = int(math.log(10 ** 5, b))
        a, c, e = (random.randint(1, cap // 2) for _ in range(3))
        if mode == "sum":
            return Problem("log base %d of %d  +  log base %d of %d  = ?"
                           % (b, b ** a, b, b ** c), a + c, "logarithm", d,
                           lines=["log(x) + log(y) = log(xy)"])
        if mode == "diff":
            a = c + random.randint(1, cap - c) if c < cap else c
            return Problem("log base %d of %d  -  log base %d of %d  = ?"
                           % (b, b ** a, b, b ** c), a - c, "logarithm", d,
                           lines=["log(x) - log(y) = log(x/y)"])
        if mode == "power":
            k = random.randint(2, 6)
            return Problem("%d x log base %d of %d  = ?" % (k, b, b ** a), k * a,
                           "logarithm", d, lines=["k log(x) = log(x^k)"])
        return Problem("log base %d of %d  +  log base %d of %d  -  "
                       "log base %d of %d  = ?"
                       % (b, b ** a, b, b ** c, b, b ** e), a + c - e,
                       "logarithm", d,
                       lines=["combine into a single logarithm"])
    if mode == "solve":
        x0 = random.randint(2, 30)
        k = random.randint(2, 4)
        return Problem("log(x) + log(%d) = log(%d)\nFind x." % (k, k * x0), x0,
                       "logarithm", d, lines=["log(a) + log(b) = log(ab)"])
    if mode == "changebase":
        g = random.choice([2, 3, 5])
        m = random.randint(2, 3 if g == 2 else 2)
        n = random.randint(1, 9 if g == 2 else 5)
        return Problem("log base %d of %d  =  k / %d\nFind k."
                       % (g ** m, g ** n, m), n, "logarithm", d,
                       lines=["log_(b^m)(x) = log_b(x) / m"])
    if mode == "logeq":
        b = random.randint(2, 6)
        n = random.randint(1, 4 if b <= 3 else 3)
        a, x = _nz(-4, 5), _nz(-9, 10)
        c = b ** n - a * x
        return Problem("log base %d of (%s) = %d\nFind x."
                       % (b, P_str([c, a]), n), x, "logarithm", d,
                       lines=["rewrite in exponential form"])
    if mode == "nested":
        b = random.randint(2, 3)
        n = random.randint(1, 3 if b == 2 else 2)
        return Problem("log base %d of ( log base %d of %d )  = ?"
                       % (b, b, b ** (b ** n)), n, "logarithm", d,
                       lines=["work from the inside out"])
    k = random.randint(1, 14)
    if random.random() < 0.5:
        return Problem("pH = -log base 10 of the hydrogen ion concentration.\n"
                       "A solution has concentration 10^(-%d) mol/L.\n"
                       "Find its pH." % k, k, "logarithm", d)
    return Problem("pH = -log base 10 of the hydrogen ion concentration.\n"
                   "A solution has pH %d.  Its concentration is 10^(k) mol/L.\n"
                   "Find k." % k, -k, "logarithm", d)


def g_limits(d):
    easy = ["poly", "factor"]
    mid = ["factor", "inf", "std", "conj"]
    hard = ["factor", "inf", "std2", "sided", "seq", "elim", "lhop"]
    pool = easy if d < 5 else (easy + mid if d < 9 else mid + hard)
    mode = random.choice(pool)
    help_ = d < 12
    if mode == "poly":
        p = P_rand(random.randint(2, 3), -6, 7)
        k = _nz(-4, 5)
        return Problem("lim  as x -> %d   of   (%s)   = ?" % (k, P_str(p)),
                       P_ev(p, k), "limits", d,
                       lines=["polynomials are continuous - substitute"])
    if mode == "factor":
        # (x - r) hides in the top and the bottom; cancel it, then substitute
        for _ in range(300):
            r = _nz(-5, 6)
            top = P_rand(1 if d < 9 else random.randint(1, 2), -5, 6)
            bot = [1] if d < 5 else P_rand(1, -4, 5)
            t, b = P_ev(top, r), P_ev(bot, r)
            if b != 0 and t % b == 0 and t != 0 and top != bot:
                break
        else:
            bot, b = [1], 1
        num, den = P_mul([-r, 1], top), P_mul([-r, 1], bot)
        return Problem("lim  as x -> %d   of   (%s) / (%s)   = ?"
                       % (r, P_str(num), P_str(den)), t // b, "limits", d,
                       lines=["factor out (x %s %d) and cancel"
                              % (_sgn(-r), abs(r))] if help_ else None)
    if mode == "inf":
        n = random.randint(1, 3)
        bot = P_rand(n, -6, 7)
        if random.random() < 0.25:
            top = P_rand(random.randint(0, n - 1), -9, 10) if n > 1 \
                else [_nz(-9, 10)]
            ans = 0
        else:
            ans = _nz(-6, 7)
            top = P_rand(n, -8, 9)
            top[-1] = ans * bot[-1]
        return Problem("lim  as x -> infinity   of\n(%s) / (%s)   = ?"
                       % (P_str(top), P_str(bot)), ans, "limits", d,
                       lines=["compare the highest powers"] if help_ else None)
    if mode == "conj":
        b = random.randint(2, 9)
        h = random.randint(-5, 6)
        c = 2 * b * _nz(-3, 4)
        x0 = b * b - h
        return Problem("lim  as x -> %d   of\n%s   = ?"
                       % (x0, "%s(sqrt(%s) - %d) / (%s)"
                          % ("" if c == 1 else ("-" if c == -1 else c),
                             P_str([h, 1]), b, P_str([-x0, 1]))),
                       c // (2 * b), "limits", d,
                       lines=["multiply top and bottom by the conjugate"]
                       if help_ else None)
    if mode in ("std", "std2"):
        return _std_limit(d, mode == "std2")
    if mode == "sided":
        c = random.randint(-3, 4)
        lo_p = P_rand(random.randint(1, 2), -5, 6)
        hi_p = P_rand(random.randint(1, 2), -5, 6)
        left = random.random() < 0.5
        return Problem("f(x) = %s        for x < %d\n"
                       "f(x) = %s        for x >= %d\n"
                       "Find the %s-hand limit as x -> %d."
                       % (P_str(lo_p), c, P_str(hi_p), c,
                          "LEFT" if left else "RIGHT", c),
                       P_ev(lo_p if left else hi_p, c), "limits", d,
                       lines=["approach from %s only"
                              % ("below" if left else "above")]
                       if help_ else None)
    if mode == "seq":
        k = random.randint(1, 3)
        bot = P_rand(k, -6, 7)
        ans = _nz(-6, 7)
        top = P_rand(k, -8, 9)
        top[-1] = ans * bot[-1]
        return Problem("A sequence has nth term\n(%s) / (%s).\n"
                       "What does it approach as n grows without bound ?"
                       % (P_str(top, "n"), P_str(bot, "n")), ans, "limits", d,
                       lines=["divide top and bottom by the highest power of n"]
                       if help_ else None)
    if mode == "elim":
        a, b = _nz(-4, 5), random.randint(1, 5)
        inner = "1 %s %d/n" % ("+" if a > 0 else "-", abs(a)) if abs(a) != 1 \
            else "1 %s 1/n" % ("+" if a > 0 else "-")
        return Problem("lim  as n -> infinity   of   (%s)^(%s)\n"
                       "equals  e^k.   Find k." % (inner, _ax(b, "n")), a * b,
                       "limits", d,
                       lines=["(1 + a/n)^n -> e^a"] if help_ else None)
    # lhop: (e^(ax) - 1 - ax) / (m x^2) -> a^2 / (2m)
    for _ in range(200):
        a, m = _nz(-4, 5), random.randint(1, 4)
        c = random.randint(1, 4)
        if (c * a * a) % (2 * m) == 0:
            break
    else:
        a, m, c = 2, 1, 1
    num ="%s(%s - 1 %s)" % ("" if c == 1 else c, _e(a),
                             ("- " + _ax(a)) if a > 0 else ("+ " + _ax(-a)))
    return Problem("lim  as x -> 0   of   %s / %s   = ?"
                   % (num, _br(_sum([(m, "x^2")]))), (c * a * a) // (2 * m),
                   "limits", d,
                   lines=["L'Hopital twice, or the series of e^x"]
                   if help_ else None)


# small-x behaviour of each building block: atom(ax) ~ a x
_ATOMS1 = ["sin(%s)", "tan(%s)", "(e^(%s) - 1)", "ln(1 + %s)", "arcsin(%s)"]


def _scaled(c, atom):
    """2 x 'sin(3x)' -> '2 sin(3x)';  2 x '(e^x - 1)' -> '2(e^x - 1)'."""
    if c == 1:
        return atom
    return ("%d%s" if atom[0] == "(" else "%d %s") % (c, atom)


def _br(s):
    """Bracket anything but a bare x or a single function call."""
    if s == "x" or (s[0].isalpha() and s.endswith(")") and s.count("(") == 1):
        return s
    return "(%s)" % s


def _std_limit(d, hard):
    """Standard small-x limits, built from interchangeable atoms."""
    for _ in range(400):
        if not hard:
            a1, a2 = random.randint(1, 9), random.randint(1, 9)
            c1, c2 = random.randint(1, 4), random.randint(1, 4)
            val = Fraction(c1 * a1, c2 * a2)
            if val.denominator != 1:
                continue
            top = _scaled(c1, random.choice(_ATOMS1) % _ax(a1))
            if random.random() < 0.3:
                bot = _ax(c2 * a2)
            else:
                bot = _scaled(c2, random.choice(_ATOMS1) % _ax(a2))
            return Problem("lim  as x -> 0   of   %s / %s   = ?"
                           % (_br(top), _br(bot)),
                           _q(val), "limits", d,
                           lines=["near 0, sin(ax), tan(ax), e^(ax) - 1 and "
                                  "ln(1 + ax) all behave like ax"]
                           if d < 12 else None)
        # second order: 1 - cos(ax) ~ a^2 x^2 / 2, or a product of two atoms
        if random.random() < 0.5:
            a = random.randint(1, 8)
            top, k_top = "1 - cos(%s)" % _ax(a), Fraction(a * a, 2)
        else:
            a, b = random.randint(1, 6), random.randint(1, 6)
            top = "%s %s" % (random.choice(_ATOMS1) % _ax(a),
                             random.choice(_ATOMS1) % _ax(b))
            k_top = Fraction(a * b)
        if random.random() < 0.5:
            m = random.randint(1, 6)
            bot, k_bot = _sum([(m, "x^2")]), m
        else:
            b = random.randint(1, 6)
            bot = "x " + random.choice(_ATOMS1) % _ax(b)
            k_bot = b
        val = k_top / k_bot
        if val.denominator == 1 and val != 0:
            return Problem("lim  as x -> 0   of   (%s) / (%s)   = ?" % (top, bot),
                           _q(val), "limits", d,
                           lines=["1 - cos(ax) behaves like (ax)^2 / 2"]
                           if d < 12 else None)
    return Problem("lim  as x -> 0   of   sin(6x) / (2x)   = ?", 3, "limits", d)


def g_continuity(d):
    pool = ["find_a", "tf", "jump"]
    if d >= 9:
        pool += ["two_unknown", "diffable", "removable", "count"]
    mode = random.choice(pool)
    c = random.randint(-3, 5)
    help_ = d < 12
    lo_p = P_rand(random.randint(1, 2), -5, 6)
    if mode == "find_a":
        hi_p = P_rand(random.randint(1, 2), -5, 6)
        a = P_ev(lo_p, c) - P_ev(hi_p, c)
        return Problem("f(x) = %s        for x < %d\n"
                       "f(x) = %s + a    for x >= %d\n"
                       "Find a so that f is continuous at x = %d."
                       % (P_str(lo_p), c, P_str(hi_p), c, c), a,
                       "continuity", d,
                       lines=["match the two sides at x = %d" % c]
                       if help_ else None)
    if mode == "two_unknown":
        m = _nz(-5, 6)
        return Problem("f(x) = %s        for x < %d\n"
                       "f(x) = %s + b    for x >= %d\n"
                       "Find b so that f is continuous at x = %d."
                       % (P_str(lo_p), c, _ax(m), c, c),
                       P_ev(lo_p, c) - m * c, "continuity", d,
                       lines=["set the two expressions equal at x = %d" % c]
                       if help_ else None)
    if mode == "diffable":
        p = P_rand(random.randint(2, 3), -4, 5)
        a = P_ev(P_der(p), c)
        b = P_ev(p, c) - a * c
        ask = random.choice(["a", "b"])
        return Problem("f(x) = %s        for x < %d\n"
                       "f(x) = ax + b      for x >= %d\n"
                       "f is DIFFERENTIABLE at x = %d.   Find %s."
                       % (P_str(p), c, c, c, ask), a if ask == "a" else b,
                       "continuity", d,
                       lines=["values AND gradients must match"]
                       if help_ else None)
    if mode == "removable":
        r = _nz(-5, 6)
        q = P_rand(random.randint(1, 2), -5, 6)
        return Problem("f(x) = (%s) / (%s)   for x not equal to %d.\n"
                       "What value at x = %d makes f continuous ?"
                       % (P_str(P_mul([-r, 1], q)), P_str([-r, 1]), r, r),
                       P_ev(q, r), "continuity", d,
                       lines=["cancel the common factor"] if help_ else None)
    if mode == "count":
        roots = random.sample(range(-5, 6), random.randint(2, 3))
        den = P_roots(roots)
        if d >= 12 and random.random() < 0.5:
            den = P_mul(den, [random.randint(1, 9), 0, 1])   # no real roots
        num = P_rand(random.randint(1, 2), -5, 6)
        return Problem("f(x) = (%s) / (%s)\n"
                       "At how many real values of x is f NOT continuous ?"
                       % (P_str(num), P_str(den)), len(roots),
                       "continuity", d,
                       lines=["find where the bottom is zero"]
                       if help_ else None)
    hi_p = P_rand(random.randint(1, 2), -5, 6)
    gap = P_ev(lo_p, c) - P_ev(hi_p, c)
    if mode == "tf":
        cont = random.random() < 0.5
        hi_p = P_add(hi_p, [gap if cont else gap + _nz(-4, 5)])
        return TFP("Is f continuous at x = %d ?" % c, cont, "continuity", d,
                   lines=["f(x) = %s    for x < %d" % (P_str(lo_p), c),
                          "f(x) = %s    for x >= %d" % (P_str(hi_p), c)])
    if gap == 0:
        hi_p = P_add(hi_p, [_nz(-6, 7)])
        gap = P_ev(lo_p, c) - P_ev(hi_p, c)
    return Problem("f(x) = %s        for x < %d\n"
                   "f(x) = %s        for x >= %d\n"
                   "What is the SIZE of the jump at x = %d ?"
                   % (P_str(lo_p), c, P_str(hi_p), c, c), abs(gap),
                   "continuity", d)


# ------------------------------------------------------------------
#  differentiation: random pieces that are exact at the chosen point
# ------------------------------------------------------------------
_AT_ZERO = ("exp", "sin", "cos", "ln", "pexp", "psin", "pcos")
_RULE = {"linpow": "chain rule", "exp": "chain rule", "sin": "chain rule",
         "cos": "chain rule", "ln": "chain rule", "sqrt": "chain rule",
         "pprod": "product rule", "pexp": "product rule",
         "psin": "product rule", "pcos": "product rule",
         "quot": "quotient rule"}


def _dpiece(kind, x0, d):
    """
    One random differentiable piece, exact at x0.
    Returns (text, f(x0), f'(x0), f''(x0)). _AT_ZERO kinds need x0 = 0.
    """
    c = random.choice([1, 1, 2, 3, 4, -1, -2, -3])
    a = random.randint(1, 3 if d < 12 else 4)
    if kind == "linpow":
        a = _nz(-3, 4)
        n = random.randint(2, 3 if d < 9 else 4)
        u, b = 1, 1
        for _ in range(50):
            u = _nz(-3, 4)
            b = u - a * x0
            if b != 0:
                break
        body = "(%s)^%d" % (P_str([b, a]), n)
        return (_sum([(c, body)]), c * u ** n, c * n * a * u ** (n - 1),
                c * n * (n - 1) * a * a * u ** (n - 2))
    if kind == "pprod":
        p = P_rand(1, -5, 6)
        q = P_rand(random.randint(1, 2), -5, 6)
        pq = P_mul(p, q)
        return ("(%s)(%s)" % (P_str(p), P_str(q)), P_ev(pq, x0),
                P_ev(P_der(pq), x0), P_ev(P_der(P_der(pq)), x0))
    if kind == "exp":
        a = _nz(-3, 4)
        return (_sum([(c, _e(a))]), c, c * a, c * a * a)
    if kind == "sin":
        return (_sum([(c, _trig("sin", a))]), 0, c * a, 0)
    if kind == "cos":
        return (_sum([(c, _trig("cos", a))]), c, 0, -c * a * a)
    if kind == "ln":
        return (_sum([(c, "ln(%s)" % P_str([1, a]))]), 0, c * a, -c * a * a)
    if kind in ("pexp", "psin", "pcos"):
        p, q = _nz(-4, 5), _nz(-5, 6)
        lin = "(%s)" % P_str([q, p])
        if kind == "pexp":
            a = _nz(-3, 4)
            return (lin + _e(a), q, p + a * q, 2 * a * p + a * a * q)
        if kind == "psin":
            return (lin + " " + _trig("sin", a), 0, a * q, 2 * a * p)
        return (lin + " " + _trig("cos", a), q, p, -a * a * q)
    if kind == "quot":
        # (ax + b) / (cx + e):  f' = (ae - bc) / (cx + e)^2
        for _ in range(400):
            D = random.choice([1, -1, 2, -2])
            cc = random.choice([1, 2, -1])
            ee = D - cc * x0
            aa, bb = _nz(-5, 6), random.randint(-6, 6)
            num = aa * ee - bb * cc
            if num == 0 or (aa * x0 + bb) % D or num % (D * D) \
                    or (2 * cc * num) % (D ** 3):
                continue
            return ("(%s)/(%s)" % (P_str([bb, aa]), P_str([ee, cc])),
                    (aa * x0 + bb) // D, num // (D * D),
                    -2 * cc * num // (D ** 3))
        kind = "poly"
    if kind == "sqrt":
        s = random.randint(1, 4)
        b = s * s - a * x0
        c = (2 * s // math.gcd(a, 2 * s)) * random.choice([1, 2, -1])
        return (_sum([(c, "sqrt(%s)" % P_str([b, a]))]), c * s,
                _q(Fraction(c * a, 2 * s)), None)
    p = P_rand(random.randint(2, 3 if d < 9 else 4), -6, 7)
    return (P_str(p), P_ev(p, x0), P_ev(P_der(p), x0),
            P_ev(P_der(P_der(p)), x0))


def _dfunc(d, n, kinds, second=False):
    """
    A sum of n distinct random pieces.
    Returns (text, x0, f(x0), f'(x0), f''(x0), rules used).
    """
    kinds = [k for k in kinds if not (second and k == "sqrt")]
    picks = random.sample(kinds, min(n, len(kinds)))
    x0 = 0 if any(k in _AT_ZERO for k in picks) else random.randint(-2, 3)
    texts, f0, f1, f2 = [], 0, 0, 0
    for k in picks:
        t, v0, v1, v2 = _dpiece(k, x0, d)
        texts.append(t)
        f0, f1, f2 = f0 + v0, f1 + v1, f2 + (v2 or 0)
    rules = sorted(set(_RULE[k] for k in picks if k in _RULE))
    return _join(texts), x0, _q(f0), _q(f1), _q(f2), rules


def g_calculus(d):
    easy = ["eval", "eval", "power"]
    mid = ["eval", "eval", "second", "tangent", "product"]
    hard = ["eval", "second", "intercept", "stationary", "optimise",
            "implicit"]
    pool = easy if d < 5 else (easy + mid if d < 9 else mid + hard)
    mode = random.choice(pool)
    if d < 5:
        kinds, n = ["poly", "linpow"], 1
    elif d < 9:
        kinds, n = ["poly", "linpow", "exp", "sin", "cos", "ln", "pprod"], 2
    else:
        kinds = ["poly", "linpow", "exp", "sin", "cos", "ln", "pprod",
                 "pexp", "psin", "pcos", "quot", "sqrt"]
        n = random.choice([2, 2, 3])
    help_ = d < 12

    def hint(rules):
        return ["uses the " + " and ".join(rules)] if (help_ and rules) \
            else (["differentiate term by term"] if help_ else None)

    if mode == "power":
        k, m, x0 = _nz(-5, 6), random.randint(2, 5), _nz(-2, 3)
        return Problem("f(x) = %s\nFind  f'(%d)." % (_sum([(k, _xpow(m))]), x0),
                       k * m * x0 ** (m - 1), "calculus", d,
                       lines=["d/dx of a x^n is a n x^(n-1)"])
    if mode == "product":
        txt, x0, _, f1, _, rules = _dfunc(d, 1, ["pprod", "pexp", "psin",
                                                 "pcos"])
        return Problem("f(x) = %s\nFind  f'(%d)." % (txt, x0), f1,
                       "calculus", d,
                       lines=["product rule:  (uv)' = u'v + uv'"])
    if mode == "second":
        txt, x0, _, _, f2, rules = _dfunc(d, max(1, n - 1), kinds, second=True)
        return Problem("f(x) = %s\nFind  f''(%d)." % (txt, x0), f2,
                       "calculus", d, lines=hint(rules))
    if mode == "tangent":
        txt, x0, _, f1, _, rules = _dfunc(d, n, kinds)
        return Problem("y = %s\nFind the gradient of the tangent at x = %d."
                       % (txt, x0), f1, "calculus", d, lines=hint(rules))
    if mode == "intercept":
        txt, x0, f0, f1, _, rules = _dfunc(d, n, kinds)
        return Problem("y = %s\nThe tangent at x = %d is  y = mx + c.\n"
                       "Find c." % (txt, x0), f0 - f1 * x0, "calculus", d,
                       lines=["m is the gradient there, and the line passes "
                              "through the curve's point"] if help_ else None)
    if mode == "stationary":
        return _stationary(d)
    if mode == "optimise":
        return _optimise(d)
    if mode == "implicit":
        return _implicit(d)
    txt, x0, _, f1, _, rules = _dfunc(d, n, kinds)
    return Problem("f(x) = %s\nFind  f'(%d)." % (txt, x0), f1, "calculus", d,
                   lines=hint(rules))


def _stationary(d):
    """A cubic whose stationary points sit on whole numbers."""
    r1, r2 = sorted(random.sample(range(-5, 7), 2))
    k = random.choice([6, 6, 12, -6, -12])
    f = P_trim([random.randint(-9, 9), k * r1 * r2, -k * (r1 + r2) // 2,
                k // 3])
    mx, mn = (r1, r2) if k > 0 else (r2, r1)
    ask = random.choice(["max", "min"] + (["maxval", "minval"] if d >= 12
                                          else []))
    word = {"max": "At what x does f have its local MAXIMUM ?",
            "min": "At what x does f have its local MINIMUM ?",
            "maxval": "What is the local MAXIMUM VALUE of f ?",
            "minval": "What is the local MINIMUM VALUE of f ?"}[ask]
    ans = {"max": mx, "min": mn, "maxval": P_ev(f, mx),
           "minval": P_ev(f, mn)}[ask]
    return Problem("f(x) = %s\n%s" % (P_str(f), word), ans, "calculus", d,
                   lines=["solve f'(x) = 0, then test each point"]
                   if d < 12 else None)


def _optimise(d):
    t = random.choice(["rect", "wall", "box", "sum", "profit", "recip"])
    val = random.random() < 0.5
    if t == "rect":
        P = random.randint(3, 25) * 4
        return Problem("A rectangle has perimeter %d.\n%s" % (
            P, "What is the MAXIMUM possible area ?" if val
            else "What side length gives the MAXIMUM area ?"),
            (P // 4) ** 2 if val else P // 4, "calculus", d,
            lines=["write area in one variable, then differentiate"])
    if t == "wall":
        L = random.randint(3, 30) * 4
        return Problem("%d m of fence encloses a rectangle against a long wall\n"
                       "(no fence on the wall side).\n%s" % (
                           L, "Find the MAXIMUM area, in m^2." if val else
                           "For the largest area, how long is the side\n"
                           "parallel to the wall ?"),
                       L * L // 8 if val else L // 2, "calculus", d,
                       lines=["area = x (L - 2x)"])
    if t == "box":
        S = random.randint(2, 10) * 6
        x = S // 6
        return Problem("Squares of side x are cut from the corners of a %d cm\n"
                       "square sheet, and the sides folded into an open box.\n"
                       "%s" % (S, "Find the MAXIMUM volume, in cm^3." if val
                               else "Which x gives the MAXIMUM volume ?"),
                       x * (S - 2 * x) ** 2 if val else x, "calculus", d,
                       lines=["V = x (S - 2x)^2"])
    if t == "sum":
        S = random.randint(4, 40) * 2
        return Problem("Two positive numbers add up to %d.\n"
                       "What is the LARGEST possible product ?" % S,
                       (S // 2) ** 2, "calculus", d)
    if t == "profit":
        a, q = random.randint(1, 5), random.randint(3, 30)
        c = random.randint(10, 200)
        return Problem("Profit  P(q) = %s.\n%s" % (
            P_str([-c, 2 * a * q, -a], "q"),
            "What is the MAXIMUM profit ?" if val
            else "How many units q maximise the profit ?"),
            a * q * q - c if val else q, "calculus", d,
            lines=["set P'(q) = 0"])
    m, c = random.randint(2, 12), random.randint(1, 4)
    return Problem("For x > 0,  f(x) = %s + %d/x.\n%s" % (
        _ax(c), c * m * m, "What is the MINIMUM value of f ?" if val
        else "At what x is f smallest ?"),
        2 * c * m if val else m, "calculus", d, lines=["set f'(x) = 0"])


def _implicit(d):
    """A random curve through a whole-number point."""
    for _ in range(600):
        A, B, C = random.randint(-3, 4), random.randint(-3, 3), \
            random.randint(-3, 4)
        D, E = random.randint(-5, 5), random.randint(-5, 5)
        if (A == 0 and C == 0) or (B == 0 and C == 0 and E == 0):
            continue
        p, q = _nz(-3, 4), _nz(-3, 4)
        num, den = -(2 * A * p + B * q + D), B * p + 2 * C * q + E
        if den == 0 or num % den:
            continue
        K = A * p * p + B * p * q + C * q * q + D * p + E * q
        lhs = _sum([(A, "x^2"), (B, "xy"), (C, "y^2"), (D, "x"), (E, "y")])
        return Problem("%s = %d\nFind  dy/dx  at the point (%d, %d)."
                       % (lhs, K, p, q), num // den, "calculus", d,
                       lines=["differentiate both sides; y depends on x"]
                       if d < 12 else None)
    return _stationary(d)


# ------------------------------------------------------------------
#  integration
# ------------------------------------------------------------------
def _int_poly(deg, lo=-6, hi=7):
    """f with an integer antiderivative F (F(0) = 0): returns (f, F)."""
    F = P_trim([0] + [random.randint(lo, hi) for _ in range(deg - 1)]
               + [_nz(lo, hi)])
    return P_der(F), F


def _min_on(p, lo, hi):
    """Exact minimum of a polynomial of degree <= 2 on [lo, hi]."""
    pts = [lo, hi]
    if P_deg(p) == 2:
        v = Fraction(-p[1], 2 * p[2])
        if lo <= v <= hi:
            pts.append(v)
    return min(P_ev(p, x) for x in pts)


def g_integral(d):
    easy = ["poly", "poly", "indef"]
    mid = ["poly", "indef", "trig", "explog", "area"]
    hard = ["between", "sub", "average", "symmetry", "trig", "explog"]
    pool = easy if d < 5 else (easy + mid if d < 9 else mid + hard)
    mode = random.choice(pool)
    help_ = d < 12
    if mode == "poly":
        deg = random.randint(1, 2) if d < 5 else random.randint(2, 4 if d >= 9
                                                                else 3)
        f, F = _int_poly(deg, -4, 5)
        if d < 5:
            lo, hi = 0, random.randint(1, 5)
        else:
            lo = random.randint(-3, 2)
            hi = min(lo + random.randint(1, 4), 3 if deg >= 4 else 5)
        return Problem("Evaluate   integral from %d to %d  of  %s dx."
                       % (lo, hi, _grp(P_str(f))), P_ev(F, hi) - P_ev(F, lo),
                       "integral", d,
                       lines=["raise each power by one, divide by the new "
                              "power"] if d < 8 else None)
    if mode == "indef":
        deg = random.randint(2, 3 if d < 9 else 4)
        f, F = _int_poly(deg)
        names = _letters(deg)
        tmpl = " + ".join("%s%s" % (n, _xpow(deg - i))
                          for i, n in enumerate(names))
        idx = [i for i in range(deg) if F[deg - i] != 0] or [0]
        i = random.choice(idx)
        return Problem("integral of  %s dx  =  %s + C\nFind %s."
                       % (_grp(P_str(f)), tmpl, names[i]), F[deg - i],
                       "integral", d,
                       lines=["integrate each term separately"]
                       if help_ else None)
    if mode == "trig":
        a = random.randint(1, 4)
        k = random.choice(["sin", "cos", "mix", "mix"])
        c1, c2 = a * _nz(-5, 6), a * _nz(-5, 6)
        if k == "sin":
            txt, top, ans = _sum([(c1, _trig("sin", a))]), _pi_over(a), \
                2 * c1 // a
        elif k == "cos":
            txt, top, ans = _sum([(c1, _trig("cos", a))]), _pi_over(2 * a), \
                c1 // a
        elif random.random() < 0.5:
            txt = _sum([(c1, _trig("sin", a)), (c2, _trig("cos", a))])
            top, ans = _pi_over(2 * a), (c1 + c2) // a
        else:
            txt = _sum([(c1, _trig("sin", a)), (c2, _trig("cos", a))])
            top, ans = _pi_over(a), 2 * c1 // a
        return Problem("Evaluate   integral from 0 to %s  of  %s dx."
                       % (top, _grp(txt)), ans, "integral", d,
                       lines=["antiderivatives: sin -> -cos/a,  cos -> sin/a"]
                       if help_ else None)
    if mode == "explog":
        k = random.choice(["exp", "recip", "shift"])
        if k == "exp":
            a = random.randint(1, 3)
            m = random.randint(2, 4 if a < 3 else 3)
            c = a * _nz(-4, 5)
            return Problem("Evaluate   integral from 0 to ln %d  of  %s dx."
                           % (m, _sum([(c, _e(a))])), c * (m ** a - 1) // a,
                           "integral", d,
                           lines=["e^(a ln m) = m^a"] if help_ else None)
        c = _nz(-9, 10)
        j = random.randint(0, 2)
        k2 = j + random.randint(1, 4)

        def ep(n):
            return "1" if n == 0 else ("e" if n == 1 else "e^%d" % n)
        if k == "recip":
            return Problem("Evaluate   integral from %s to %s  of  %d/x dx."
                           % (ep(j), ep(k2), c), c * (k2 - j), "integral", d,
                           lines=["the antiderivative of 1/x is ln(x)"]
                           if help_ else None)
        h = _nz(-4, 5)
        return Problem("Evaluate   integral from %d to %s  of  %d/(%s) dx."
                       % (1 - h, _join([ep(k2), str(-h)]), c, P_str([h, 1])),
                       c * k2, "integral", d,
                       lines=["the antiderivative is ln|x %s %d|"
                              % (_sgn(h), abs(h))] if help_ else None)
    if mode == "area":
        f, F, lo, hi = None, None, 0, 1
        for _ in range(300):
            f, F = _int_poly(random.randint(2, 3), -5, 6)
            lo = random.randint(-2, 2)
            hi = lo + random.randint(1, 4)
            if _min_on(f, lo, hi) > 0:
                break
        else:
            f, F, lo, hi = [3], [0, 3], 0, 4
        return Problem("Find the area under  y = %s\nbetween  x = %d  and  "
                       "x = %d." % (P_str(f), lo, hi),
                       P_ev(F, hi) - P_ev(F, lo), "integral", d)
    if mode == "between":
        for _ in range(300):
            r1 = random.randint(-4, 3)
            r2 = r1 + random.randint(1, 5)
            c = random.randint(1, 4)
            if (c * (r2 - r1) ** 3) % 6 == 0:
                break
        g = P_rand(random.choice([1, 1, 2]) if d >= 12 else 1, -4, 5)
        f = P_add(g, P_scale(P_mul([-r1, 1], [r2, -1]), c))
        a, b = (f, g) if random.random() < 0.5 else (g, f)
        return Problem("Find the area enclosed between\n"
                       "y = %s     and     y = %s." % (P_str(a), P_str(b)),
                       c * (r2 - r1) ** 3 // 6, "integral", d,
                       lines=["find where they meet, then integrate the "
                              "difference"] if help_ else None,
                       time_limit=time_for("integral", d) * 1.2)
    if mode == "sub":
        for _ in range(300):
            n = random.randint(1, 3)
            lo = random.randint(0, 1)
            hi = lo + random.randint(1, 2)
            if random.random() < 0.5:           # u = x^2 + k
                k = random.randint(1, 4)
                c = (n + 1) * _nz(-3, 4)
                u = [k, 0, 1]
                txt = "%s(%s)^%d" % (_ax(2 * c), P_str(u), n)
                ans = Fraction(c, n + 1) * (P_ev(u, hi) ** (n + 1)
                                            - P_ev(u, lo) ** (n + 1))
            else:                               # u = ax + b
                a, b = random.randint(1, 3), _nz(-4, 5)
                c = a * (n + 1) * _nz(-2, 3)
                u = [b, a]
                txt = "%s(%s)^%d" % ("" if c == 1 else ("-" if c == -1 else c),
                                     P_str(u), n)
                ans = Fraction(c, a * (n + 1)) * (P_ev(u, hi) ** (n + 1)
                                                  - P_ev(u, lo) ** (n + 1))
            if abs(ans) <= 4000:
                break
        return Problem("Evaluate   integral from %d to %d  of  %s dx."
                       % (lo, hi, txt), _q(ans), "integral", d,
                       lines=["substitute u = %s" % P_str(u)]
                       if help_ else None)
    if mode == "average":
        for _ in range(400):
            f, F = _int_poly(random.randint(2, 3), -5, 6)
            lo = random.randint(-3, 2)
            hi = lo + random.randint(1, 4)
            tot = P_ev(F, hi) - P_ev(F, lo)
            if tot % (hi - lo) == 0:
                break
        return Problem("Find the AVERAGE value of  f(x) = %s\non  [%d, %d]."
                       % (P_str(f), lo, hi), tot // (hi - lo), "integral", d,
                       lines=["average = integral / width"] if help_ else None)
    # symmetry: odd terms vanish on [-a, a]
    a = random.randint(1, 3)
    Fe = [0, random.randint(-6, 6), 0, _nz(-3, 4)]
    odd = [0, _nz(-7, 8), 0, random.randint(-4, 4), 0,
           random.choice([0, 0, _nz(-3, 4)])]
    f = P_add(P_der(Fe), odd)
    return Problem("Evaluate   integral from %d to %d  of  %s dx."
                   % (-a, a, _grp(P_str(f))), 2 * P_ev(Fe, a), "integral", d,
                   lines=["odd powers cancel on a symmetric interval"]
                   if help_ else None)


# ------------------------------------------------------------------
#  integration by parts: the antiderivative is computed, not looked up
# ------------------------------------------------------------------
def _ibp_exp(P, a):
    """integral P(x) e^(ax) dx = e^(ax) Q(x) + C."""
    Q, D, k = [0], P, 0
    while D != [0]:
        Q = P_add(Q, P_scale(D, Fraction((-1) ** k, a ** (k + 1))))
        D, k = P_der(D), k + 1
    return Q


def _ibp_trig(P, a, fn):
    """integral P(x) fn(ax) dx = Cc(x) cos(ax) + Ss(x) sin(ax) + C."""
    Cc, Ss, D, k = [0], [0], P, 0
    while D != [0]:
        f = Fraction(1, a ** (k + 1))
        if fn == "sin":
            if k % 2 == 0:
                Cc = P_add(Cc, P_scale(D, -f if (k // 2) % 2 == 0 else f))
            else:
                Ss = P_add(Ss, P_scale(D, f if (k // 2) % 2 == 0 else -f))
        else:
            if k % 2 == 0:
                Ss = P_add(Ss, P_scale(D, f if (k // 2) % 2 == 0 else -f))
            else:
                Cc = P_add(Cc, P_scale(D, f if (k // 2) % 2 == 0 else -f))
        D, k = P_der(D), k + 1
    return Cc, Ss


def _ibp_ln(P):
    """integral P(x) ln(x) dx = R(x) ln(x) - S(x) + C."""
    R = P_int(P)
    return R, P_int(R[1:] or [0])


def _tmpl(deg, names, low=0):
    """('Ax^2 + Bx + D', [2, 1, 0]) for the powers deg..low."""
    pw = list(range(deg, low - 1, -1))
    return " + ".join("%s%s" % (n, _xpow(p)) for n, p in zip(names, pw)), pw


def _ask_coef(groups):
    """groups: [(poly, powers, names)]. Pick one letter, preferring a
    non-zero coefficient. Returns (letter, value)."""
    opts = [(n, P_trim(p)[pw] if pw < len(P_trim(p)) else 0)
            for p, pws, ns in groups for n, pw in zip(ns, pws)]
    nz = [o for o in opts if o[1] != 0]
    return random.choice(nz or opts)


def _ibp_poly(n, scale=1):
    """A random polynomial of degree n for a by-parts integrand."""
    return P_scale(P_rand(n, -4, 5, sparse=0.4), scale)


def g_byparts(d):
    n_max = 1 if d < 9 else (2 if d < 12 else 3)
    modes = ["exp", "trig", "trig", "ln", "def"]
    if d >= 9:
        modes += ["cyclic", "def"]
    if d >= 12:
        modes += ["arctan"]
    mode = random.choice(modes)
    n = random.randint(1, n_max)
    help_ = d < 12

    def out(txt, ans, hint):
        return Problem(txt, _q(ans), "byparts", d,
                       lines=[hint] if help_ else None,
                       hint="integration by parts")

    if mode == "exp":
        for _ in range(400):
            a = random.choice([1, 1, 2, 2, 3, -1, -2])
            P = _ibp_poly(n)
            Q = _ibp_exp(P, a)
            if P_is_int(Q):
                break
        else:
            a, P = 1, _ibp_poly(n)
            Q = _ibp_exp(P, a)
        names = _letters(n + 1)
        tmpl, pws = _tmpl(n, names)
        L, v = _ask_coef([(Q, pws, names)])
        return out("integral of  %s %s dx\n=  %s(%s) + C\nFind %s."
                   % (_grp(P_str(P)), _e(a), _e(a), tmpl, L), v,
                   "u = the polynomial,  dv = %s dx" % _e(a))
    if mode == "trig":
        fn = random.choice(["sin", "cos"])
        for _ in range(400):
            a = random.choice([1, 1, 2, 2, 3])
            P = _ibp_poly(n)
            Cc, Ss = _ibp_trig(P, a, fn)
            if P_is_int(Cc) and P_is_int(Ss):
                break
        else:
            a, P = 1, _ibp_poly(n)
            Cc, Ss = _ibp_trig(P, a, fn)
        dc = n if fn == "sin" else n - 1
        ds = n - 1 if fn == "sin" else n
        names = _letters(dc + ds + 2)
        tc, pc = _tmpl(dc, names[:dc + 1])
        ts, ps = _tmpl(ds, names[dc + 1:])
        part_c = ("(%s)" % tc if dc else tc) + " " + _trig("cos", a)
        part_s = ("(%s)" % ts if ds else ts) + " " + _trig("sin", a)
        L, v = _ask_coef([(Cc, pc, names[:dc + 1]), (Ss, ps, names[dc + 1:])])
        return out("integral of  %s %s dx\n=  %s + %s + C\nFind %s."
                   % (_grp(P_str(P)), _trig(fn, a), part_c, part_s, L), v,
                   "u = the polynomial,  dv = %s dx" % _trig(fn, a))
    if mode == "ln":
        # coefficient of x^i is a multiple of (i + 1)^2, so R and S are whole
        P = P_trim([random.choice([0, _nz(-3, 4)]) * (i + 1) ** 2
                    for i in range(n)] + [_nz(-3, 4) * (n + 1) ** 2])
        R, S = _ibp_ln(P)
        names = _letters(2 * (n + 1))
        tr, pr = _tmpl(n + 1, names[:n + 1], 1)
        ts, ps = _tmpl(n + 1, names[n + 1:], 1)
        L, v = _ask_coef([(R, pr, names[:n + 1]), (S, ps, names[n + 1:])])
        return out("integral of  %s ln(x) dx\n=  (%s) ln(x)  -  (%s) + C\n"
                   "Find %s." % (_grp(P_str(P)), tr, ts, L), v,
                   "u = ln(x),  dv = %s dx" % _grp(P_str(P)))
    if mode == "cyclic":
        a, b = random.randint(1, 3), random.randint(1, 3)
        m = _nz(-3, 4)
        c = m * (a * a + b * b)
        fn = random.choice(["sin", "cos"])
        A, B = (m * a, -m * b) if fn == "sin" else (m * b, m * a)
        ask = random.choice(["A", "B"])
        return out("integral of  %s %s dx\n=  %s(A %s + B %s) + C\nFind %s."
                   % (_sum([(c, _e(a))]), _trig(fn, b), _e(a),
                      _trig("sin", b), _trig("cos", b), ask),
                   A if ask == "A" else B,
                   "by parts twice, then solve for the integral")
    if mode == "arctan":
        a = random.randint(1, 4)
        c = 2 * a * _nz(-3, 4)
        return out("integral of  %s dx\n=  A x arctan(%s)  -  B ln(1 + %s) + C\n"
                   "Find B." % (_sum([(c, "arctan(%s)" % _ax(a))]), _ax(a),
                                _sum([(a * a, "x^2")])), c // (2 * a),
                   "u = arctan(%s),  dv = dx" % _ax(a))
    # definite integrals, evaluated exactly
    k = random.choice(["xsin", "xcos"] + (["xln", "xexp"] if d >= 9 else []))
    if k == "xsin":
        a = random.randint(1, 5)
        c = a * _nz(-4, 5)
        return out("integral from 0 to pi  of  %s %s dx  =  k pi\nFind k."
                   % (_ax(c), _trig("sin", a)), (-1) ** (a + 1) * c // a,
                   "u = x,  dv = %s dx" % _trig("sin", a))
    if k == "xcos":
        a = random.choice([1, 3, 5])
        c = a * a * _nz(-3, 4)
        return out("integral from 0 to pi  of  %s %s dx  =  k\nFind k."
                   % (_ax(c), _trig("cos", a)), -2 * c // (a * a),
                   "u = x,  dv = %s dx" % _trig("cos", a))
    if k == "xln":
        m = random.randint(1, 3)
        c = (m + 1) ** 2 * _nz(-3, 4)
        ask = random.choice(["A", "B"])
        return out("integral from 1 to e  of  %s ln(x) dx  =  A e^%d + B\n"
                   "Find %s." % (_sum([(c, _xpow(m))]), m + 1, ask),
                   c * m // (m + 1) ** 2 if ask == "A" else c // (m + 1) ** 2,
                   "u = ln(x),  dv = %s dx" % _xpow(m))
    a = random.randint(2, 4)
    c = a * a * _nz(-3, 4)
    ask = random.choice(["A", "B"])
    return out("integral from 0 to 1  of  %s %s dx  =  A e^%d + B\nFind %s."
               % (_ax(c), _e(a), a, ask),
               c * (a - 1) // (a * a) if ask == "A" else c // (a * a),
               "u = x,  dv = %s dx" % _e(a))


def _C(n, r):
    if r < 0 or r > n:
        return 0
    return math.factorial(n) // (math.factorial(r) * math.factorial(n - r))


def g_probability(d):
    easy = ["bag", "dice", "coin", "pct", "comp"]
    mid = ["comb", "perm", "twodraw", "atleast"]
    hard = ["binomial", "conditional", "expected", "independent", "bayes"]
    pool = easy if d < 5 else (easy + mid if d < 9 else mid + hard)
    mode = random.choice(pool)
    if mode == "bag":
        cols = random.sample(["red", "blue", "green", "white", "black",
                              "yellow"], random.randint(2, 3))
        cnt = [random.randint(1, 6 + d) for _ in cols]
        pick = random.randrange(len(cols))
        f = Fraction(cnt[pick], sum(cnt))
        return Problem("A bag holds %s balls.\n"
                       "P(%s) = a / b in lowest terms.   Find b."
                       % (", ".join("%d %s" % (n, c) for n, c in zip(cnt, cols)),
                          cols[pick]), f.denominator, "probability", d)
    if mode == "dice":
        sides = random.choice([4, 6, 6, 8, 10, 12] if d >= 4 else [6])
        dice = 3 if (d >= 7 and sides <= 6 and random.random() < 0.4) else 2
        rolls = [()]
        for _ in range(dice):
            rolls = [r + (v,) for r in rolls for v in range(1, sides + 1)]
        if d >= 6 and random.random() < 0.3:
            target = random.choice(sorted(set(math.prod(r) for r in rolls)))
            ways = sum(1 for r in rolls if math.prod(r) == target)
            what = "the PRODUCT be %d" % target
        else:
            target = random.randint(dice + 1, dice * sides - 1)
            ways = sum(1 for r in rolls if sum(r) == target)
            what = "the total be %d" % target
        return Problem("%s fair %d-sided dice are rolled.\n"
                       "In how many ways can %s ?"
                       % ("Two" if dice == 2 else "Three", sides, what), ways,
                       "probability", d,
                       lines=["%d equally likely outcomes" % len(rolls)])
    if mode == "coin":
        n = random.randint(3, 8 + d // 3)
        k = random.randint(1, n - 1)
        return Problem("A fair coin is flipped %d times.\n"
                       "In how many ways can exactly %d heads occur ?" % (n, k),
                       _C(n, k), "probability", d, lines=["use combinations"])
    if mode == "pct":
        tot = random.choice([20, 25, 40, 50, 100, 200])
        good = tot * random.choice([5, 10, 20, 25, 40, 50, 60, 75]) // 100
        return Problem("%d of %d items are defective.\n"
                       "What percentage is defective ?" % (good, tot),
                       good * 100 // tot, "probability", d)
    if mode == "comp":
        p = random.choice([5, 10, 20, 25, 40, 60, 75, 80])
        return Problem("P(event) = %d%%.\n"
                       "What is P(not event), as a percentage ?" % p, 100 - p,
                       "probability", d)
    if mode == "perm":
        n = random.randint(4, 8)
        r = random.randint(2, min(4, n))
        return Problem("In how many ORDERED ways can %d items be chosen\n"
                       "from %d ?" % (r, n),
                       math.factorial(n) // math.factorial(n - r),
                       "probability", d, lines=["order matters here"])
    if mode == "twodraw":
        r = random.randint(3, 8)
        b = random.randint(3, 8)
        return Problem("A bag holds %d red and %d blue balls.\n"
                       "Two are drawn without replacement.\n"
                       "In how many ways can both be red ?" % (r, b),
                       _C(r, 2), "probability", d)
    if mode == "atleast":
        n = random.randint(2, 5)
        return Problem("A fair coin is flipped %d times.\n"
                       "In how many of the %d outcomes is there at least\n"
                       "one head ?" % (n, 2 ** n), 2 ** n - 1, "probability", d,
                       lines=["count the complement instead"])
    if mode == "binomial":
        n = random.randint(4, 7)
        k = random.randint(1, n - 1)
        return Problem("A fair coin is flipped %d times.\n"
                       "P(exactly %d heads) = k / %d.   Find k."
                       % (n, k, 2 ** n), _C(n, k), "probability", d,
                       lines=["binomial coefficient over 2^n"])
    if mode == "conditional":
        tot = random.choice([20, 30, 40, 50])
        a = random.randint(8, tot - 5)
        both = random.randint(2, a - 1)
        return Problem("In a group of %d people, %d own a bicycle,\n"
                       "and %d of those also own a car.\n"
                       "Given someone owns a bicycle, P(car) = %d / k.\n"
                       "Find k." % (tot, a, both, both), a, "probability", d,
                       lines=["conditional probability restricts the sample"])
    if mode == "expected":
        if random.random() < 0.5:
            faces = random.randint(3, 20)
            if faces % 2:
                return Problem("A fair %d-sided die (faces 1 to %d) is rolled.\n"
                               "Find its expected value." % (faces, faces),
                               (faces + 1) // 2, "probability", d,
                               lines=["average all the faces"])
            return Problem("A fair %d-sided die (faces 1 to %d) is rolled.\n"
                           "Its expected value is  k / 2.   Find k."
                           % (faces, faces), faces + 1, "probability", d,
                           lines=["average all the faces"])
        # a game: outcomes with whole-number expected payout
        for _ in range(200):
            den = random.choice([4, 5, 6, 8, 10])
            k = random.randint(2, 3)
            cuts = sorted(random.sample(range(1, den), k - 1))
            probs = [b - a for a, b in zip([0] + cuts, cuts + [den])]
            pays = [random.randint(-10, 30) for _ in probs]
            ev = Fraction(sum(p * v for p, v in zip(probs, pays)), den)
            if ev.denominator == 1:
                break
        lines = ["win %d with probability %d/%d" % (v, p, den) if v >= 0 else
                 "lose %d with probability %d/%d" % (-v, p, den)
                 for p, v in zip(probs, pays)]
        return Problem("A game pays out as follows.\n"
                       "What is the expected payout per play ?", _q(ev),
                       "probability", d, lines=lines)
    if mode == "independent":
        p1, p2 = random.randint(2, 9), random.randint(2, 9)
        if random.random() < 0.5:
            return Problem("Two independent events have probabilities\n"
                           "1/%d and 1/%d.\n"
                           "P(both happen) = 1 / k.   Find k." % (p1, p2),
                           p1 * p2, "probability", d,
                           lines=["multiply for independence"])
        f = 1 - Fraction(p1 - 1, p1) * Fraction(p2 - 1, p2)
        return Problem("Two independent events have probabilities\n"
                       "1/%d and 1/%d.\nP(at least one happens) = a / b in "
                       "lowest terms.   Find b." % (p1, p2), f.denominator,
                       "probability", d,
                       lines=["1 - P(neither happens)"])
    if mode == "bayes":
        # a screening test on a population, counts built to be whole
        while True:
            N = random.choice([200, 400, 500, 1000, 2000, 5000])
            prev = random.choice([1, 2, 4, 5, 10, 20, 25])
            sens = random.choice([60, 70, 75, 80, 90, 95])
            spec = random.choice([80, 90, 95, 98])
            sick = N * prev // 100
            if (sick * sens) % 100 == 0 and \
                    ((N - sick) * (100 - spec)) % 100 == 0:
                break
        tp = sick * sens // 100
        fp = (N - sick) * (100 - spec) // 100
        if random.random() < 0.5 or d < 12:
            ask, ans = "TRUE positives", tp
        else:
            ask, ans = "positive results in total", tp + fp
        return Problem("A condition affects %d%% of %d people.\n"
                       "The test catches %d%% of those who have it, and wrongly\n"
                       "flags %d%% of those who do not.\n"
                       "How many %s are expected ?"
                       % (prev, N, sens, 100 - spec, ask), ans, "probability",
                       d, lines=["work out each group separately"])
    n = random.randint(4, 9)
    r = random.randint(2, min(4, n - 1))
    return Problem("In how many ways can %d items be chosen from %d ?" % (r, n),
                   _C(n, r), "probability", d, lines=["order does not matter"])


SUITS = ["hearts", "diamonds", "clubs", "spades"]
RANK_NAME = {1: "ace", 11: "jack", 12: "queen", 13: "king"}
DECK = [(r, s) for s in SUITS for r in range(1, 14)]


def _rank_word(r):
    """1 -> 'aces', 7 -> '7s', 12 -> 'queens'."""
    return RANK_NAME.get(r, str(r)) + "s"


def _card_set(d):
    """A random kind of card: (description, test(rank, suit))."""
    kind = random.choice(["suit", "colour", "rank", "face", "range", "even"]
                         + (["or", "and", "not"] if d >= 6 else []))
    if kind == "suit":
        s = random.choice(SUITS)
        return s, (lambda r, x, s=s: x == s)
    if kind == "colour":
        red = random.random() < 0.5
        return ("red cards" if red else "black cards",
                lambda r, x, red=red: (x in ("hearts", "diamonds")) == red)
    if kind == "rank":
        k = random.randint(1, 13)
        return _rank_word(k), (lambda r, x, k=k: r == k)
    if kind == "face":
        return "face cards (J, Q, K)", (lambda r, x: r >= 11)
    if kind == "range":
        lo = random.randint(2, 8)
        hi = random.randint(lo + 1, 10)
        return ("number cards from %d to %d" % (lo, hi),
                lambda r, x, lo=lo, hi=hi: lo <= r <= hi)
    if kind == "even":
        return "even-numbered cards (2 to 10)", (lambda r, x: 2 <= r <= 10
                                                 and r % 2 == 0)
    a_t, a_f = _card_set(1)
    b_t, b_f = _card_set(1)
    while b_t == a_t:
        b_t, b_f = _card_set(1)
    if kind == "or":
        return ("cards that are %s OR %s" % (a_t, b_t),
                lambda r, x: a_f(r, x) or b_f(r, x))
    if kind == "and":
        return ("cards that are both %s AND %s" % (a_t, b_t),
                lambda r, x: a_f(r, x) and b_f(r, x))
    return "cards that are NOT %s" % a_t, (lambda r, x: not a_f(r, x))


def _count(test):
    return sum(1 for r, s in DECK if test(r, s))


def g_cards(d):
    easy = ["count", "single", "remain"]
    mid = ["pair", "twodraw", "bj", "single"]
    hard = ["hand", "conditional", "bjprob", "ordered", "count"]
    pool = easy if d < 5 else (easy + mid if d < 9 else mid + hard)
    mode = random.choice(pool)
    for _ in range(50):
        desc, test = _card_set(d)
        n = _count(test)
        if 2 <= n <= 48:
            break
    if mode == "count":
        return Problem("A standard 52-card deck.\nHow many %s are there ?" % desc,
                       n, "cards", d)
    if mode == "single":
        f = Fraction(n, 52)
        if random.random() < 0.5:
            return Problem("One card is drawn from a standard deck.\n"
                           "P(%s) = a / b in lowest terms.   Find b."
                           % desc, f.denominator, "cards", d)
        return Problem("One card is drawn from a standard deck.\n"
                       "P(%s) = a / b in lowest terms.   Find a." % desc,
                       f.numerator, "cards", d)
    if mode == "remain":
        k = random.randint(1, min(4, n))
        return Problem("%d cards are drawn and all of them are %s.\n"
                       "How many %s remain among the %d cards left ?"
                       % (k, desc, desc, 52 - k), n - k, "cards", d)
    if mode in ("pair", "twodraw"):
        return Problem("Two cards are drawn together from a standard deck.\n"
                       "In how many ways can BOTH be %s ?" % desc, _C(n, 2),
                       "cards", d, lines=["choose 2 from the %s" % desc])
    if mode == "ordered":
        k = min(n, random.randint(2, 3))
        return Problem("%d cards are dealt one at a time.  In how many ORDERED\n"
                       "ways can all of them be %s ?" % (k, desc),
                       math.factorial(n) // math.factorial(n - k), "cards", d,
                       lines=["order matters here"])
    if mode == "hand":
        k = random.randint(2, 5 if n <= 26 else 3)
        return Problem("How many %d-card hands contain ONLY %s ?" % (k, desc),
                       _C(n, k), "cards", d, lines=["order does not matter"],
                       time_limit=time_for("cards", d) * 1.2)
    if mode == "conditional":
        for _ in range(100):
            g_desc, g_test = _card_set(1)
            both = sum(1 for r, s in DECK if test(r, s) and g_test(r, s))
            given = _count(g_test)
            if g_desc != desc and both > 0 and given > 0:
                break
        f = Fraction(both, given)
        return Problem("A card is drawn.  You are told it is one of the %s.\n"
                       "P(it is one of the %s) = a / b in lowest terms.\n"
                       "Find b." % (g_desc, desc), f.denominator, "cards", d,
                       lines=["count only inside the given group"])
    # blackjack: J, Q, K count 10, ace counts 1
    have = random.randint(12, 20)
    bust = sum(1 for r in range(1, 14) if have + min(r, 10) > 21)
    if mode == "bjprob":
        f = Fraction(bust * 4, 52)
        return Problem("Blackjack.  Your hand totals %d.  J, Q, K count 10\n"
                       "and an ace counts 1.  P(the next card busts you)\n"
                       "= a / b in lowest terms.   Find b." % have,
                       f.denominator, "cards", d, lines=["you bust above 21"])
    return Problem("Blackjack.  Your hand totals %d.  J, Q, K count 10\n"
                   "and an ace counts 1.  How many of the 13 ranks would\n"
                   "take you over 21 ?" % have, bust, "cards", d,
                   lines=["you bust above 21"])


def g_pattern(d):
    primes = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47]
    rule = random.choice(["even", "square", "mult", "prime"] +
                         (["cube", "triangular"] if d >= 8 else []))
    if rule == "even":
        picks = _distinct(lambda: random.randrange(2, 80, 2), 3)
        odd = random.randrange(3, 81, 2)
    elif rule == "square":
        picks = _distinct(lambda: random.randint(2, 9 + d) ** 2, 3)
        odd = random.randint(3, 12) ** 2 + random.choice([-1, 1, 2])
    elif rule == "cube":
        picks = _distinct(lambda: random.randint(2, 7) ** 3, 3)
        odd = random.randint(2, 7) ** 3 + random.choice([-1, 1, 2])
    elif rule == "triangular":
        picks = _distinct(lambda: (lambda n: n * (n + 1) // 2)(
            random.randint(3, 14)), 3)
        odd = (lambda n: n * (n + 1) // 2 + 1)(random.randint(3, 14))
    elif rule == "mult":
        k = random.choice([3, 4, 6, 7, 9, 11])
        picks = _distinct(lambda: k * random.randint(2, 14), 3)
        odd = k * random.randint(2, 14) + random.choice([1, 2, -1])
    else:
        picks = random.sample(primes, 3)
        odd = random.choice([v for v in range(4, 50) if v not in primes])
    while odd in picks:
        odd += 1
    group = list(picks[:3]) + [odd]
    random.shuffle(group)
    return PICK("Which one does NOT belong?", [str(v) for v in group],
                group.index(odd), "pattern", d)


def g_compare(d):
    vals, texts = [], []
    for _ in range(400):
        if len(vals) == 4:
            break
        a, b = random.randint(3, 9 + d), random.randint(3, 9 + d)
        op = random.choice(["x", "+"]) if d < 4 else \
            random.choice(["x", "x", "+", "-"])
        v = a * b if op == "x" else (a + b if op == "+" else a - b)
        if v in vals:
            continue
        vals.append(v)
        texts.append("%d %s %d" % (a, op, b))
    while len(vals) < 4:
        v = max(vals) + len(vals) + 3
        vals.append(v)
        texts.append("%d + %d" % (v - 1, 1))
    mode = random.choice(["largest", "smallest", "closest"])
    if mode == "closest":
        target = random.choice([40, 60, 80, 100, 120, 150])
        dists = [abs(v - target) for v in vals]
        if dists.count(min(dists)) > 1:
            mode = "largest"
        else:
            best = dists.index(min(dists))
            return PICK("Which is CLOSEST to %d ?" % target, texts, best,
                        "compare", d, hint="trust your gut")
    if mode == "largest":
        best, q = vals.index(max(vals)), "Which is LARGEST?"
    else:
        best, q = vals.index(min(vals)), "Which is SMALLEST?"
    return PICK(q, texts, best, "compare", d, hint="trust your gut")


def g_estimate(d):
    mode = random.choice(["mul", "div", "pct"] +
                         (["root", "compound"] if d >= 8 else []))
    if mode == "mul":
        a = random.randint(18, 60) * random.choice([1, 10])
        b = random.randint(13, 97)
        ans, txt = a * b, "Estimate   %d x %d" % (a, b)
    elif mode == "div":
        b = random.randint(7, 29)
        ans = random.randint(20, 400)
        a = b * ans + random.randint(0, b - 1)
        txt = "Estimate   %d / %d" % (a, b)
    elif mode == "root":
        n = random.randint(200, 9000)
        ans, txt = n ** 0.5, "Estimate   the square root of %d" % n
    elif mode == "compound":
        p = random.randint(200, 2000)
        r = random.choice([5, 8, 10, 12])
        ans = p * (1 + r / 100.0) ** 3
        txt = "Estimate   %d grown by %d%% per year for 3 years" % (p, r)
    else:
        p = random.choice([15, 22, 35, 43, 62, 78])
        n = random.randint(120, 1800)
        ans, txt = n * p / 100.0, "Estimate   %d%% of %d" % (p, n)
    return Problem(txt, ans, "estimate", d, tolerance=abs(ans) * 0.12,
                   hint="within 12% counts")


def g_flash(d):
    extra = (_over(d) + 1) // 2
    n = min(9, 3 + d // 2) + extra
    digits = [random.randint(1, 9) for _ in range(n)]
    modes = ["recall"] + (["sum", "reverse"] if d >= 3 else []) \
        + (["alternate", "largest"] if d >= 8 else [])
    mode = random.choice(modes)
    if mode == "recall":
        ans, q = int("".join(map(str, digits))), "Type the number you saw."
    elif mode == "sum":
        ans, q = sum(digits), "Sum of the digits you saw?"
    elif mode == "alternate":
        ans = sum(digits[::2])
        q = "Sum of the 1st, 3rd, 5th... digits you saw?"
    elif mode == "largest":
        ans, q = max(digits), "What was the LARGEST digit you saw?"
    else:
        ans = int("".join(map(str, reversed(digits))))
        q = "Type it BACKWARDS."
    return Problem(q, ans, "flash", d,
                   flash={"text": " ".join(str(x) for x in digits),
                          "reveal": max(0.8, 2.6 - 0.16 * d) + 0.2 * extra})


# ==================================================================
FUNCS = {
    "arith": g_arith, "chain": g_chain, "rapid": g_rapid, "volley": g_volley,
    "seq": g_seq, "algebra": g_algebra, "simul": g_simul, "matrix": g_matrix,
    "absval": g_absval, "logic": g_logic, "truth": g_truth,
    "pattern": g_pattern, "compare": g_compare, "estimate": g_estimate,
    "flash": g_flash, "logicprop": g_logicprop, "statement": g_statement,
    "syllogism": g_syllogism, "settheory": g_settheory, "complex": g_complex,
    "geometry": g_geometry, "conic": g_conic, "waves": g_waves,
    "energy": g_energy, "moles": g_moles, "functions": g_functions,
    "relations": g_relations, "exponential": g_exponential, "logarithm": g_logarithm, "limits": g_limits,
    "continuity": g_continuity, "calculus": g_calculus, "integral": g_integral,
    "byparts": g_byparts, "probability": g_probability, "cards": g_cards,
}

ALWAYS_CHOICE = ("truth", "pattern", "compare", "logicprop", "statement",
                 "syllogism")


def _to_choice(p):
    # FIXED: never convert a fractional answer - it would corrupt it
    if p.decimals:
        return p
    try:
        a = int(round(float(p.answer)))
    except Exception:
        return p
    if abs(a - float(p.answer)) > 1e-9 or abs(a) > 10 ** 7:
        return p
    spread = max(2, int(abs(a) * 0.18) + 1)
    opts, guard = {a}, 0
    while len(opts) < 4 and guard < 120:
        guard += 1
        delta = random.choice([-1, 1]) * random.randint(1, spread)
        if random.random() < 0.35:
            delta = random.choice([-1, 1]) * random.choice([1, 2, 10])
        opts.add(a + delta)
    group = list(opts)[:4]
    if a not in group:
        group[0] = a
    random.shuffle(group)
    p.mode = "choice"
    p.choices = [str(v) for v in group]
    p.answer_index = group.index(a)
    p.time_limit = max(2.5, p.time_limit * 0.80)
    return p


def pick_kind(weights):
    if not weights:
        return "arith"
    if ANY_KIND in weights:
        return random.choice(KINDS)
    pool, tot = [], 0
    for k, w in weights.items():
        if k in FUNCS and w > 0:
            pool.append((k, w))
            tot += w
    if not pool:
        return "arith"
    r, acc = random.uniform(0, tot), 0
    for k, w in pool:
        acc += w
        if r <= acc:
            return k
    return pool[-1][0]


def make(kind=None, d=3, mc_chance=None, force_choice=False):
    d = max(1, min(MAXD, int(d)))
    if kind == ANY_KIND:
        kind = random.choice(KINDS)
    kind = kind if kind in FUNCS else random.choice(KINDS)
    try:
        p = FUNCS[kind](d)
    except Exception:
        p = g_arith(d)
    if p.mode == "type" and p.tolerance == 0 and not p.flash and not p.parts \
            and not p.matrices and not p.decimals and kind not in ALWAYS_CHOICE:
        chance = MC_CHANCE if mc_chance is None else mc_chance
        if force_choice or random.random() < chance:
            p = _to_choice(p)
    return p


# ==================================================================
#  PRACTICE  (Seaside Hotel, Game Bar - Night)
# ==================================================================
MIX = "mix"                                  # any kind, picked per question
DRILLS = [("drill_add", "add", "a + b"), ("drill_sub", "sub", "a - b"),
          ("drill_mul", "mul", "a x b"), ("drill_div", "div", "a / b"),
          ("drill_mix", "mix", "mixed  + - x /")]
DRILL_OP = {k: op for k, op, _ in DRILLS}
# clock multipliers offered in practice; 0 means no time limit
PRACTICE_TMULS = [0.25, 0.5, 0.75, 1.0, 1.5, 2.0, 3.0, 0]


def practice_label(kind):
    if kind == MIX:
        return "Everything (random)"
    for k, _, lbl in DRILLS:
        if k == kind:
            return "Drill:  " + lbl
    return KIND_LABEL.get(kind, kind)


def std_time(kind, d):
    """The usual clock for one question of this kind, or None for MIX."""
    if kind == MIX:
        return None
    if kind in DRILL_OP:
        return time_for("drill", d)
    if kind == "volley":
        return _volley_per(d)
    return time_for(kind, d)


def practice_cfg(raw):
    """Normalise a saved practice config, upgrading the pre-v4.6 shape
    ({"op", "diff", "count", "time"})."""
    raw = dict(raw or {})
    kind = raw.get("kind") or "drill_" + str(raw.get("op", "add"))
    if kind != MIX and kind not in DRILL_OP and kind not in FUNCS:
        kind = "drill_add"
    d = max(1, min(MAXD, int(raw.get("diff", 3))))
    count = max(1, int(raw.get("count", 10)))
    if "tmul" in raw:
        tmul = float(raw["tmul"])
    else:
        want = float(raw.get("time", 8.0)) / (std_time(kind, d) or 8.0)
        tmul = min([m for m in PRACTICE_TMULS if m],
                   key=lambda m: abs(m - want))
    return {"kind": kind, "diff": d, "count": count, "tmul": tmul}


def make_practice(kind, d):
    if kind in DRILL_OP:
        return make_custom(DRILL_OP[kind], d, std_time(kind, d))
    return make(ANY_KIND if kind == MIX else kind, d)


def make_custom(op, d, seconds):
    """Practice drill: one simple sum with a chosen clock."""
    hi = _hi(d)
    if op == "mix":
        op = random.choice(["add", "sub", "mul", "div"])
    if op == "add":
        a, b = random.randint(2, hi), random.randint(2, hi)
        txt, ans = "%d  +  %d  = ?" % (a, b), a + b
    elif op == "sub":
        a, b = random.randint(2, hi), random.randint(2, hi)
        if b > a:
            a, b = b, a
        txt, ans = "%d  -  %d  = ?" % (a, b), a - b
    elif op == "mul":
        m = max(3, int(hi * 0.35))
        a, b = random.randint(2, m), random.randint(2, m)
        txt, ans = "%d  x  %d  = ?" % (a, b), a * b
    else:
        m = max(3, int(hi * 0.30))
        b, ans = random.randint(2, m), random.randint(2, m)
        txt = "%d  /  %d  = ?" % (b * ans, b)
    return Problem(txt, ans, "arith", d, time_limit=seconds)