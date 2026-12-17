// ============================================================
// py.js  --  the small Python runtime the game code is written against
//
//   The game was ported from Python. Instead of hand-rewriting every
//   Python habit, the JS keeps the same shape and leans on this file:
//     * PyDict / PySet   dicts and sets that accept tuple and int keys
//     * Fraction         exact rational numbers (problems.py needs them)
//     * py.add/py.eq/... operators that behave like Python's
//     * py.random        a copy of CPython's random module (same numbers
//                        for the same seed, which is how the port is tested)
//     * py.fmt           "%d / %s / %.2f" string formatting
//     * list / str methods (append, startswith, join...) on the
//       built-in prototypes, so game code reads like the original
// ============================================================
"use strict";

// ---- modules ------------------------------------------------------
const __modules = {};

function defineModule(name, factory) {
    __modules[name] = { factory: factory, ns: null };
}

function requireModule(name) {
    const m = __modules[name];
    if (!m) throw new Error("No module named " + name);
    if (m.ns === null) {
        m.ns = {};
        m.factory(m.ns);
    }
    return m.ns;
}

const py = {};

// Live module exports: other modules can read (and assign) module globals.
py.exports = function (ns, table) {
    for (const name of Object.keys(table)) {
        const [get, set] = table[name];
        const desc = { get: get, enumerable: true, configurable: true };
        if (set) desc.set = set;
        Object.defineProperty(ns, name, desc);
    }
};

// ---- errors -------------------------------------------------------
class PyException extends Error {
    constructor(msg) {
        super(msg === undefined ? "" : String(msg));
        this.name = this.constructor.name;
    }
}
class ValueError extends PyException {}
class KeyError extends PyException {}
class IndexError extends PyException {}
class ZeroDivisionError extends PyException {}
class PyTypeError extends PyException {}
class AttributeError extends PyException {}
class AssertionError_ extends PyException {}
py.Exception = PyException;
py.ValueError = ValueError;
py.KeyError = KeyError;
py.IndexError = IndexError;
py.ZeroDivisionError = ZeroDivisionError;
py.TypeError = PyTypeError;
py.AttributeError = AttributeError;

py.assert = function (cond, msg) {
    if (!py.bool(cond)) throw new AssertionError_(msg);
};

// ---- objects ------------------------------------------------------
// Every ported class extends this. new X(a, b) runs X.__init__(a, b),
// so subclasses can call super.__init__() at any point, like Python.
class PyObject {
    constructor(...args) {
        this.__init__(...args);
    }
    __init__() {}
}

// hashable key for PyDict / PySet
function hkey(k) {
    if (k === null || k === undefined) return null;
    const t = typeof k;
    if (t === "number") return k === 0 ? 0 : k;
    if (t === "bigint") return "\u0004" + k;
    if (t === "string") return k;
    if (t === "boolean") return k ? 1 : 0;
    if (k instanceof Fraction) return k.d === 1n ? Number(k.n) : "\u0002" + k.n + "/" + k.d;
    if (Array.isArray(k)) return "\u0001" + k.map(hkeyStr).join("\u0003");
    return k;          // objects: identity
}
function hkeyStr(k) {
    const h = hkey(k);
    if (typeof h === "string") return "s" + h;
    if (typeof h === "number") return "n" + h;
    if (h === null) return "z";
    return "o" + objId(h);
}
const __ids = new WeakMap();
let __nextId = 1;
function objId(o) {
    let id = __ids.get(o);
    if (id === undefined) {
        id = __nextId++;
        __ids.set(o, id);
    }
    return id;
}

class PyDict {
    constructor(init) {
        this._m = new Map();
        if (init === undefined || init === null) return;
        if (init instanceof PyDict) {
            for (const [hk, kv] of init._m) this._m.set(hk, [kv[0], kv[1]]);
        } else if (Array.isArray(init)) {
            for (const pair of init) this.__setitem__(pair[0], pair[1]);
        } else {
            for (const k of Object.keys(init)) this.__setitem__(k, init[k]);
        }
    }
    __getitem__(k) {
        const e = this._m.get(hkey(k));
        if (e === undefined) throw new KeyError(py.repr(k));
        return e[1];
    }
    __setitem__(k, v) {
        const h = hkey(k);
        const e = this._m.get(h);
        if (e) e[1] = v;
        else this._m.set(h, [k, v]);
    }
    __delitem__(k) {
        if (!this._m.delete(hkey(k))) throw new KeyError(py.repr(k));
    }
    has(k) { return this._m.has(hkey(k)); }
    get(k, d) {
        const e = this._m.get(hkey(k));
        return e === undefined ? (d === undefined ? null : d) : e[1];
    }
    setdefault(k, d) {
        const h = hkey(k);
        const e = this._m.get(h);
        if (e) return e[1];
        const v = d === undefined ? null : d;
        this._m.set(h, [k, v]);
        return v;
    }
    pop(k, d) {
        const h = hkey(k);
        const e = this._m.get(h);
        if (e === undefined) {
            if (d === undefined) throw new KeyError(py.repr(k));
            return d;
        }
        this._m.delete(h);
        return e[1];
    }
    keys() { return Array.from(this._m.values(), (e) => e[0]); }
    values() { return Array.from(this._m.values(), (e) => e[1]); }
    items() { return Array.from(this._m.values(), (e) => [e[0], e[1]]); }
    update(other) {
        if (other instanceof PyDict) {
            for (const [k, v] of other.items()) this.__setitem__(k, v);
        } else if (Array.isArray(other)) {
            for (const [k, v] of other) this.__setitem__(k, v);
        } else if (other) {
            for (const k of Object.keys(other)) this.__setitem__(k, other[k]);
        }
    }
    copy() { return new PyDict(this); }
    clear() { this._m.clear(); }
    get size() { return this._m.size; }
    [Symbol.iterator]() { return this.keys()[Symbol.iterator](); }
    toJSON() {
        const o = {};
        for (const [k, v] of this.items()) o[String(k)] = v;
        return o;
    }
}

class PySet {
    constructor(init) {
        this._m = new Map();
        if (init !== undefined && init !== null) {
            for (const x of py.iter(init)) this.add(x);
        }
    }
    add(x) { const h = hkey(x); if (!this._m.has(h)) this._m.set(h, x); }
    has(x) { return this._m.has(hkey(x)); }
    discard(x) { this._m.delete(hkey(x)); }
    remove(x) { if (!this._m.delete(hkey(x))) throw new KeyError(py.repr(x)); }
    pop() {
        for (const [h, v] of this._m) { this._m.delete(h); return v; }
        throw new KeyError("pop from an empty set");
    }
    clear() { this._m.clear(); }
    copy() { return new PySet(this); }
    get size() { return this._m.size; }
    update(...its) { for (const it of its) for (const x of py.iter(it)) this.add(x); }
    union(...its) { const s = this.copy(); s.update(...its); return s; }
    intersection(other) {
        const o = other instanceof PySet ? other : new PySet(other);
        const s = new PySet();
        for (const x of this) if (o.has(x)) s.add(x);
        return s;
    }
    difference(other) {
        const o = other instanceof PySet ? other : new PySet(other);
        const s = new PySet();
        for (const x of this) if (!o.has(x)) s.add(x);
        return s;
    }
    symmetric_difference(other) {
        const o = other instanceof PySet ? other : new PySet(other);
        const s = this.difference(o);
        for (const x of o) if (!this.has(x)) s.add(x);
        return s;
    }
    issubset(other) {
        const o = other instanceof PySet ? other : new PySet(other);
        for (const x of this) if (!o.has(x)) return false;
        return true;
    }
    issuperset(other) { return new PySet(other).issubset(this); }
    [Symbol.iterator]() { return this._m.values(); }
}

// Python range, lazy (so random.sample(range(10**6), 3) stays cheap)
class PyRange {
    constructor(start, stop, step) {
        this.start = start; this.stop = stop; this.step = step;
        const n = step > 0 ? Math.ceil((stop - start) / step) : Math.ceil((start - stop) / -step);
        this.length = Math.max(0, n);
    }
    at(i) {
        if (i < 0) i += this.length;
        if (i < 0 || i >= this.length) throw new IndexError("range object index out of range");
        return this.start + i * this.step;
    }
    *[Symbol.iterator]() {
        const { start, step, length } = this;
        for (let i = 0; i < length; i++) yield start + i * step;
    }
    includes(x) {
        if (typeof x !== "number" || !Number.isInteger(x)) return false;
        const k = (x - this.start) / this.step;
        return Number.isInteger(k) && k >= 0 && k < this.length;
    }
    map(fn) { return Array.from(this, fn); }
}

// ---- Fraction (exact, BigInt based) -------------------------------
function bgcd(a, b) {
    if (a < 0n) a = -a;
    if (b < 0n) b = -b;
    while (b) { const t = a % b; a = b; b = t; }
    return a;
}

class Fraction {
    constructor(a, b) {
        let n, d;
        if (b === undefined || b === null) {
            if (a instanceof Fraction) { n = a.n; d = a.d; }
            else if (typeof a === "number") {
                if (Number.isInteger(a)) { n = BigInt(a); d = 1n; }
                else { [n, d] = floatToRatio(a); }
            } else if (typeof a === "string") { [n, d] = parseFractionStr(a); }
            else if (typeof a === "bigint") { n = a; d = 1n; }
            else if (typeof a === "boolean") { n = a ? 1n : 0n; d = 1n; }
            else { n = 0n; d = 1n; }
        } else {
            const fa = a instanceof Fraction ? a : new Fraction(a);
            const fb = b instanceof Fraction ? b : new Fraction(b);
            n = fa.n * fb.d;
            d = fa.d * fb.n;
        }
        if (d === 0n) throw new ZeroDivisionError("Fraction(" + n + ", 0)");
        if (d < 0n) { n = -n; d = -d; }
        const g = bgcd(n, d);
        if (g > 1n) { n /= g; d /= g; }
        this.n = n;
        this.d = d;
    }
    static _raw(n, d) {
        const f = Object.create(Fraction.prototype);
        if (d < 0n) { n = -n; d = -d; }
        const g = bgcd(n, d);
        if (g > 1n) { n /= g; d /= g; }
        f.n = n; f.d = d;
        return f;
    }
    get numerator() { return Number(this.n); }
    get denominator() { return Number(this.d); }
    valueOf() { return Number(this.n) / Number(this.d); }
    toFloat() {
        // accurate even for huge numerators / denominators
        const n = this.n, d = this.d;
        if ((n < 0n ? -n : n) < 9007199254740992n && d < 9007199254740992n) return Number(n) / Number(d);
        const shift = 64n;
        return Number((n << shift) / d) / 18446744073709551616;
    }
    toString() { return this.d === 1n ? String(this.n) : this.n + "/" + this.d; }
    limit_denominator(maxd) {
        // CPython's algorithm
        maxd = BigInt(maxd === undefined ? 1000000 : maxd);
        if (this.d <= maxd) return Fraction._raw(this.n, this.d);
        let p0 = 0n, q0 = 1n, p1 = 1n, q1 = 0n, n = this.n, d = this.d;
        for (;;) {
            const a = floorDivBig(n, d);
            const q2 = q0 + a * q1;
            if (q2 > maxd) break;
            [p0, q0, p1, q1] = [p1, q1, p0 + a * p1, q2];
            [n, d] = [d, n - a * d];
        }
        const k = (maxd - q0) / q1;
        const b1 = Fraction._raw(p0 + k * p1, q0 + k * q1);
        const b2 = Fraction._raw(p1, q1);
        const d1 = py.abs(py.sub(b2, this)), d2 = py.abs(py.sub(b1, this));
        return py.le(d1, d2) ? b2 : b1;
    }
}
function floorDivBig(a, b) {
    let q = a / b;
    if ((a % b !== 0n) && ((a < 0n) !== (b < 0n))) q -= 1n;
    return q;
}
function floatToRatio(x) {
    if (!isFinite(x)) throw new ValueError("cannot convert " + x + " to Fraction");
    // exact binary value of the double
    let d = 1n;
    let m = x;
    let e = 0;
    while (!Number.isInteger(m)) { m *= 2; e++; }
    let n = BigInt(m);
    d = 1n << BigInt(e);
    return [n, d];
}
function parseFractionStr(s) {
    s = s.trim();
    let m = /^([+-]?\d+)\s*\/\s*([+-]?\d+)$/.exec(s);
    if (m) return [BigInt(m[1]), BigInt(m[2])];
    m = /^([+-]?)(\d*)(?:\.(\d*))?(?:[eE]([+-]?\d+))?$/.exec(s);
    if (!m || (m[2] === "" && (m[3] === undefined || m[3] === ""))) {
        throw new ValueError("Invalid literal for Fraction: " + py.repr(s));
    }
    const sign = m[1] === "-" ? -1n : 1n;
    const ip = m[2] || "0", fp = m[3] || "";
    let n = BigInt(ip + fp) * sign;
    let d = 10n ** BigInt(fp.length);
    if (m[4]) {
        const ex = parseInt(m[4], 10);
        if (ex >= 0) n *= 10n ** BigInt(ex);
        else d *= 10n ** BigInt(-ex);
    }
    return [n, d];
}

// ---- truthiness ---------------------------------------------------
py.bool = function (x) {
    if (x === null || x === undefined || x === false) return false;
    if (x === true) return true;
    const t = typeof x;
    if (t === "number") return x !== 0;          // NaN is truthy in Python
    if (t === "bigint") return x !== 0n;
    if (t === "string") return x.length > 0;
    if (t === "function") return true;
    if (Array.isArray(x)) return x.length > 0;
    if (x instanceof PyDict || x instanceof PySet) return x.size > 0;
    if (x instanceof Fraction) return x.n !== 0n;
    if (x instanceof PyRange) return x.length > 0;
    if (typeof x.__bool__ === "function") return x.__bool__();
    if (typeof x.__len__ === "function") return x.__len__() > 0;
    return true;
};
// Python "a or b" / "a and b" return one of the operands
py.or = function (a, bThunk) { return py.bool(a) ? a : bThunk(); };
py.and = function (a, bThunk) { return py.bool(a) ? bThunk() : a; };

// ---- numbers ------------------------------------------------------
// Python ints have no size limit. Ints beyond 2**53 become BigInt here,
// and drop back to plain numbers as soon as they fit again.
const MAXS = BigInt(Number.MAX_SAFE_INTEGER);
function norm(b) { return (b >= -MAXS && b <= MAXS) ? Number(b) : b; }
function isBig(x) { return typeof x === "bigint"; }
function toBig(x) { return typeof x === "bigint" ? x : BigInt(x); }
function isNum(x) { return typeof x === "number" || typeof x === "boolean"; }
function toFrac(x) { return x instanceof Fraction ? x : (isBig(x) ? Fraction._raw(x, 1n) : new Fraction(+x)); }
function isIntLike(x) { return typeof x === "boolean" || typeof x === "bigint" || (typeof x === "number" && Number.isInteger(x)); }
// both ints (one of them big): exact BigInt maths. Otherwise null.
function bigPair(a, b) {
    if ((isBig(a) || isBig(b)) && isIntLike(a) && isIntLike(b)) {
        return [toBig(typeof a === "boolean" ? +a : a), toBig(typeof b === "boolean" ? +b : b)];
    }
    return null;
}
function bigToFloat(x) { return typeof x === "bigint" ? Number(x) : +x; }
py.norm = norm;
// Fraction meets a float -> the result is a float (Python does the same)
function fracPair(a, b) {
    const af = a instanceof Fraction, bf = b instanceof Fraction;
    if ((af || isIntLike(a)) && (bf || isIntLike(b))) return [toFrac(a), toFrac(b)];
    return null;
}

py.add = function (a, b) {
    const ta = typeof a;
    if (ta === "number" && typeof b === "number") {
        const r = a + b;
        if (r > 9007199254740991 || r < -9007199254740991) {
            if (Number.isInteger(a) && Number.isInteger(b)) return norm(BigInt(a) + BigInt(b));
        }
        return r;
    }
    const bp = bigPair(a, b);
    if (bp) return norm(bp[0] + bp[1]);
    if (isBig(a) && typeof b === "number") return Number(a) + b;
    if (isBig(b) && typeof a === "number") return a + Number(b);
    if (ta === "string") {
        if (typeof b !== "string") throw new PyTypeError("can only concatenate str (not \"" + typeName(b) + "\") to str");
        return a + b;
    }
    if (Array.isArray(a) && Array.isArray(b)) return a.concat(b);
    if (a instanceof Fraction || b instanceof Fraction) {
        const p = fracPair(a, b);
        if (p) return Fraction._raw(p[0].n * p[1].d + p[1].n * p[0].d, p[0].d * p[1].d);
        return py.float(a) + py.float(b);
    }
    if (isNum(a) && isNum(b)) return (+a) + (+b);
    throw new PyTypeError("unsupported operand type(s) for +: " + typeName(a) + " and " + typeName(b));
};
py.iadd = function (a, b) {
    // a += b mutates lists in place, like Python
    if (Array.isArray(a) && !Object.isFrozen(a)) {
        for (const x of py.iter(b)) a.push(x);
        return a;
    }
    return py.add(a, b);
};
py.sub = function (a, b) {
    if (typeof a === "number" && typeof b === "number") {
        const r = a - b;
        if ((r > 9007199254740991 || r < -9007199254740991) && Number.isInteger(a) && Number.isInteger(b)) {
            return norm(BigInt(a) - BigInt(b));
        }
        return r;
    }
    const bp = bigPair(a, b);
    if (bp) return norm(bp[0] - bp[1]);
    if (isBig(a) || isBig(b)) {
        if (!(a instanceof Fraction) && !(b instanceof Fraction) && !(a instanceof PySet)) return bigToFloat(a) - bigToFloat(b);
    }
    if (a instanceof PySet) return a.difference(b);
    if (a instanceof Fraction || b instanceof Fraction) {
        const p = fracPair(a, b);
        if (p) return Fraction._raw(p[0].n * p[1].d - p[1].n * p[0].d, p[0].d * p[1].d);
        return py.float(a) - py.float(b);
    }
    if (isNum(a) && isNum(b)) return (+a) - (+b);
    throw new PyTypeError("unsupported operand type(s) for -: " + typeName(a) + " and " + typeName(b));
};
function repeatSeq(seq, n) {
    n = Math.max(0, Math.trunc(+n));
    if (typeof seq === "string") return seq.repeat(n);
    const out = [];
    for (let i = 0; i < n; i++) for (const x of seq) out.push(x);
    return out;
}
py.mul = function (a, b) {
    if (typeof a === "number" && typeof b === "number") {
        const r = a * b;
        if ((r > 9007199254740991 || r < -9007199254740991) && Number.isInteger(a) && Number.isInteger(b)) {
            return norm(BigInt(a) * BigInt(b));
        }
        return r;
    }
    const bp = bigPair(a, b);
    if (bp) return norm(bp[0] * bp[1]);
    if ((isBig(a) && typeof b === "number") || (isBig(b) && typeof a === "number")) return bigToFloat(a) * bigToFloat(b);
    if (typeof a === "string" || Array.isArray(a)) return repeatSeq(a, b);
    if (typeof b === "string" || Array.isArray(b)) return repeatSeq(b, a);
    if (a instanceof Fraction || b instanceof Fraction) {
        const p = fracPair(a, b);
        if (p) return Fraction._raw(p[0].n * p[1].n, p[0].d * p[1].d);
        return py.float(a) * py.float(b);
    }
    if (isNum(a) && isNum(b)) return (+a) * (+b);
    throw new PyTypeError("unsupported operand type(s) for *: " + typeName(a) + " and " + typeName(b));
};
py.div = function (a, b) {
    if (typeof a === "number" && typeof b === "number") {
        if (b === 0) throw new ZeroDivisionError("division by zero");
        return a / b;
    }
    if ((isBig(a) || isBig(b)) && !(a instanceof Fraction) && !(b instanceof Fraction)) {
        if (bigToFloat(b) === 0) throw new ZeroDivisionError("division by zero");
        const bp = bigPair(a, b);
        if (bp) return new Fraction(bp[0], bp[1]).toFloat();
        return bigToFloat(a) / bigToFloat(b);
    }
    if (a instanceof Fraction || b instanceof Fraction) {
        const p = fracPair(a, b);
        if (p) {
            if (p[1].n === 0n) throw new ZeroDivisionError("division by zero");
            return Fraction._raw(p[0].n * p[1].d, p[0].d * p[1].n);
        }
        const fb = py.float(b);
        if (fb === 0) throw new ZeroDivisionError("division by zero");
        return py.float(a) / fb;
    }
    if (isNum(a) && isNum(b)) {
        if (+b === 0) throw new ZeroDivisionError("division by zero");
        return (+a) / (+b);
    }
    throw new PyTypeError("unsupported operand type(s) for /: " + typeName(a) + " and " + typeName(b));
};
py.floordiv = function (a, b) {
    if (typeof a === "number" && typeof b === "number") {
        if (b === 0) throw new ZeroDivisionError("integer division or modulo by zero");
        return Math.floor(a / b);
    }
    const bp = bigPair(a, b);
    if (bp) {
        if (bp[1] === 0n) throw new ZeroDivisionError("integer division or modulo by zero");
        return norm(floorDivBig(bp[0], bp[1]));
    }
    if (a instanceof Fraction || b instanceof Fraction) {
        const p = fracPair(a, b);
        if (p) {
            if (p[1].n === 0n) throw new ZeroDivisionError("division by zero");
            return Number(floorDivBig(p[0].n * p[1].d, p[0].d * p[1].n));
        }
        return Math.floor(py.float(a) / py.float(b));
    }
    return Math.floor((+a) / (+b));
};
py.mod = function (a, b) {
    if (typeof a === "string") return py.fmt(a, b);
    const bp = bigPair(a, b);
    if (bp) {
        if (bp[1] === 0n) throw new ZeroDivisionError("integer division or modulo by zero");
        return norm(bp[0] - floorDivBig(bp[0], bp[1]) * bp[1]);
    }
    if (typeof a === "number" && typeof b === "number") {
        if (b === 0) throw new ZeroDivisionError("integer division or modulo by zero");
        const r = a % b;
        return (r !== 0 && (r < 0) !== (b < 0)) ? r + b : r;
    }
    if (a instanceof Fraction || b instanceof Fraction) {
        const p = fracPair(a, b);
        if (p) {
            const q = floorDivBig(p[0].n * p[1].d, p[0].d * p[1].n);
            return py.sub(p[0], py.mul(p[1], Number(q)));
        }
        return py.mod(py.float(a), py.float(b));
    }
    return py.mod(+a, +b);
};
py.neg = function (a) {
    if (a instanceof Fraction) return Fraction._raw(-a.n, a.d);
    if (isBig(a)) return norm(-a);
    return -a;
};
py.pos = function (a) { return a; };
py.pow = function (a, b) {
    if (a instanceof Fraction) {
        if (isIntLike(b)) {
            const e = BigInt(+b);
            if (e >= 0n) return Fraction._raw(a.n ** e, a.d ** e);
            if (a.n === 0n) throw new ZeroDivisionError("Fraction(0, 1) cannot be raised to a negative power");
            return Fraction._raw(a.d ** -e, a.n ** -e);
        }
        return Math.pow(a.toFloat(), py.float(b));
    }
    if (b instanceof Fraction) return Math.pow(+a, b.toFloat());
    if (isIntLike(a) && isIntLike(b) && b < 0) {
        if (+a === 0) throw new ZeroDivisionError("0.0 cannot be raised to a negative power");
        return Math.pow(+a, +b);
    }
    if (isIntLike(a) && isIntLike(b)) {
        if (!isBig(a) && !isBig(b)) {
            const r = Math.pow(+a, +b);
            if (Math.abs(r) <= Number.MAX_SAFE_INTEGER) return r;
        }
        return norm(toBig(isBig(a) ? a : +a) ** toBig(isBig(b) ? b : +b));
    }
    if (isBig(a) || isBig(b)) return Math.pow(bigToFloat(a), bigToFloat(b));
    if (+a < 0 && !Number.isInteger(+b)) throw new ValueError("math domain error");
    return Math.pow(+a, +b);
};

// ---- comparison ---------------------------------------------------
function typeName(x) {
    if (x === null || x === undefined) return "NoneType";
    if (typeof x === "number") return Number.isInteger(x) ? "int" : "float";
    if (typeof x === "bigint") return "int";
    if (typeof x === "string") return "str";
    if (typeof x === "boolean") return "bool";
    if (Array.isArray(x)) return "list";
    if (x instanceof PyDict) return "dict";
    if (x instanceof PySet) return "set";
    if (x instanceof Fraction) return "Fraction";
    return (x.constructor && x.constructor.name) || "object";
}
py.typeName = typeName;

py.eq = function (a, b) {
    if (a === b) return true;
    if (a === null || a === undefined) return b === null || b === undefined;
    if (b === null || b === undefined) return false;
    if (isBig(a) || isBig(b)) {
        if (a instanceof Fraction || b instanceof Fraction) return py.eq(toFrac(a), toFrac(b));
        const bp = bigPair(a, b);
        if (bp) return bp[0] === bp[1];
        return bigToFloat(a) === bigToFloat(b);
    }
    const ta = typeof a, tb = typeof b;
    if ((ta === "number" || ta === "boolean") && (tb === "number" || tb === "boolean")) return +a === +b;
    if (a instanceof Fraction || b instanceof Fraction) {
        if (a instanceof Fraction && b instanceof Fraction) return a.n === b.n && a.d === b.d;
        const f = a instanceof Fraction ? a : b, o = a instanceof Fraction ? b : a;
        if (typeof o === "number" || typeof o === "boolean") {
            if (isIntLike(o)) return f.d === 1n && f.n === BigInt(+o);
            return f.toFloat() === o;
        }
        return false;
    }
    if (Array.isArray(a) && Array.isArray(b)) {
        if (a.length !== b.length) return false;
        for (let i = 0; i < a.length; i++) if (!py.eq(a[i], b[i])) return false;
        return true;
    }
    if (a instanceof PyDict && b instanceof PyDict) {
        if (a.size !== b.size) return false;
        for (const [k, v] of a.items()) {
            if (!b.has(k) || !py.eq(v, b.get(k))) return false;
        }
        return true;
    }
    if (a instanceof PySet && b instanceof PySet) {
        return a.size === b.size && a.issubset(b);
    }
    if (typeof a.__eq__ === "function") return a.__eq__(b);
    return false;
};
py.ne = function (a, b) { return !py.eq(a, b); };

py.cmp = function (a, b) {
    const ta = typeof a, tb = typeof b;
    if ((ta === "bigint" || tb === "bigint") && !(a instanceof Fraction) && !(b instanceof Fraction)) {
        const bp = bigPair(a, b);
        if (bp) return bp[0] < bp[1] ? -1 : (bp[0] > bp[1] ? 1 : 0);
        const fa = bigToFloat(a), fb = bigToFloat(b);
        return fa < fb ? -1 : (fa > fb ? 1 : 0);
    }
    if ((ta === "number" || ta === "boolean") && (tb === "number" || tb === "boolean")) {
        return (+a < +b) ? -1 : (+a > +b ? 1 : 0);
    }
    if (ta === "string" && tb === "string") return a < b ? -1 : (a > b ? 1 : 0);
    if (a instanceof Fraction || b instanceof Fraction) {
        const p = fracPair(a, b);
        if (p) {
            const l = p[0].n * p[1].d, r = p[1].n * p[0].d;
            return l < r ? -1 : (l > r ? 1 : 0);
        }
        const fa = py.float(a), fb = py.float(b);
        return fa < fb ? -1 : (fa > fb ? 1 : 0);
    }
    if (Array.isArray(a) && Array.isArray(b)) {
        const n = Math.min(a.length, b.length);
        for (let i = 0; i < n; i++) {
            if (!py.eq(a[i], b[i])) return py.cmp(a[i], b[i]);
        }
        return a.length - b.length < 0 ? -1 : (a.length > b.length ? 1 : 0);
    }
    if (a instanceof PySet && b instanceof PySet) {
        // subset ordering, enough for sorting sets of sets
        if (py.eq(a, b)) return 0;
        return a.issubset(b) ? -1 : 1;
    }
    throw new PyTypeError("'<' not supported between instances of '" + typeName(a) + "' and '" + typeName(b) + "'");
};
py.lt = (a, b) => py.cmp(a, b) < 0;
py.le = (a, b) => py.cmp(a, b) <= 0;
py.gt = (a, b) => py.cmp(a, b) > 0;
py.ge = (a, b) => py.cmp(a, b) >= 0;

py.contains = function (container, item) {
    if (container === null || container === undefined) throw new PyTypeError("argument of type 'NoneType' is not iterable");
    if (typeof container === "string") return container.includes(item);
    if (Array.isArray(container)) {
        for (const x of container) if (py.eq(x, item)) return true;
        return false;
    }
    if (container instanceof PyDict || container instanceof PySet) return container.has(item);
    if (container instanceof PyRange) return container.includes(item);
    for (const x of py.iter(container)) if (py.eq(x, item)) return true;
    return false;
};

// ---- containers ---------------------------------------------------
py.iter = function (x) {
    if (x === null || x === undefined) throw new PyTypeError("'NoneType' object is not iterable");
    if (Array.isArray(x) || typeof x === "string") return x;
    if (x instanceof PyDict) return x.keys();
    if (typeof x[Symbol.iterator] === "function") return x;
    throw new PyTypeError("'" + typeName(x) + "' object is not iterable");
};

py.len = function (x) {
    if (typeof x === "string" || Array.isArray(x)) return x.length;
    if (x instanceof PyDict || x instanceof PySet) return x.size;
    if (x instanceof PyRange) return x.length;
    if (x && typeof x.__len__ === "function") return x.__len__();
    if (x && typeof x.length === "number") return x.length;
    throw new PyTypeError("object of type '" + typeName(x) + "' has no len()");
};

function normIndex(x, i) {
    const n = x.length;
    let j = i;
    if (j < 0) j += n;
    if (j < 0 || j >= n || !Number.isInteger(j)) throw new IndexError((typeof x === "string" ? "string" : "list") + " index out of range");
    return j;
}

py.get = function (x, k) {
    if (Array.isArray(x) || typeof x === "string") {
        if (typeof k === "boolean") k = +k;
        return x[normIndex(x, k)];
    }
    if (x instanceof PyDict) return x.__getitem__(k);
    if (x instanceof PyRange) return x.at(k);
    if (x === null || x === undefined) throw new PyTypeError("'NoneType' object is not subscriptable");
    if (typeof x.__getitem__ === "function") return x.__getitem__(k);
    return x[k];
};
py.setitem = function (x, k, v) {
    if (Array.isArray(x)) { x[normIndex(x, k)] = v; return; }
    if (x instanceof PyDict) { x.__setitem__(k, v); return; }
    if (typeof x.__setitem__ === "function") { x.__setitem__(k, v); return; }
    x[k] = v;
};
py.delitem = function (x, k) {
    if (Array.isArray(x)) { x.splice(normIndex(x, k), 1); return; }
    if (x instanceof PyDict) { x.__delitem__(k); return; }
    delete x[k];
};

function sliceIdx(n, lo, hi, step) {
    step = step === undefined || step === null ? 1 : step;
    if (step === 0) throw new ValueError("slice step cannot be zero");
    if (step > 0) {
        lo = lo === undefined || lo === null ? 0 : (lo < 0 ? Math.max(0, lo + n) : Math.min(lo, n));
        hi = hi === undefined || hi === null ? n : (hi < 0 ? Math.max(0, hi + n) : Math.min(hi, n));
    } else {
        lo = lo === undefined || lo === null ? n - 1 : (lo < 0 ? Math.max(-1, lo + n) : Math.min(lo, n - 1));
        hi = hi === undefined || hi === null ? -1 : (hi < 0 ? Math.max(-1, hi + n) : Math.min(hi, n - 1));
    }
    return [lo, hi, step];
}
py.slice = function (x, lo, hi, step) {
    if (x instanceof PyRange) x = Array.from(x);
    const [a, b, s] = sliceIdx(x.length, lo, hi, step);
    if (s === 1) return x.slice(a, Math.max(a, b));
    const out = [];
    if (s > 0) for (let i = a; i < b; i += s) out.push(x[i]);
    else for (let i = a; i > b; i += s) out.push(x[i]);
    return typeof x === "string" ? out.join("") : out;
};

py.unpack = function (x, n) {
    let arr = Array.isArray(x) ? x : Array.from(py.iter(x));
    if (n !== undefined && arr.length !== n) {
        throw new ValueError(arr.length > n ? "too many values to unpack (expected " + n + ")"
            : "not enough values to unpack (expected " + n + ", got " + arr.length + ")");
    }
    return arr;
};
// a, *rest, b = x   ->  py.unpack_star(x, 1, 1) gives [a, rest, b]
py.unpack_star = function (x, before, after) {
    const arr = Array.from(py.iter(x));
    if (arr.length < before + after) throw new ValueError("not enough values to unpack");
    return arr.slice(0, before).concat([arr.slice(before, arr.length - after)], arr.slice(arr.length - after));
};

// ---- builtins -----------------------------------------------------
py.range = function (a, b, s) {
    if (b === undefined) { b = a; a = 0; }
    if (s === undefined) s = 1;
    if (s === 0) throw new ValueError("range() arg 3 must not be zero");
    return new PyRange(+a, +b, +s);
};
py.enumerate = function* (x, start) {
    let i = start === undefined ? 0 : start;
    for (const v of py.iter(x)) yield [i++, v];
};
py.zip = function (...its) {
    const arrs = its.map((it) => Array.from(py.iter(it)));
    const n = arrs.length ? Math.min(...arrs.map((a) => a.length)) : 0;
    const out = [];
    for (let i = 0; i < n; i++) out.push(arrs.map((a) => a[i]));
    return out;
};
py.reversed = function (x) { return Array.from(py.iter(x)).reverse(); };
py.list = function (x) { return x === undefined ? [] : Array.from(py.iter(x)); };
// tuples are frozen arrays, so "%s %s" % tuple(...) knows to unpack them
py.tuple = function (x) { return Object.freeze(x === undefined ? [] : Array.from(py.iter(x))); };
py.dict = function (x) { return new PyDict(x); };
py.set = function (x) { return new PySet(x); };
py.sorted = function (x, key, reverse) {
    const arr = Array.from(py.iter(x));
    py.sort(arr, key, reverse);
    return arr;
};
// stable, and reverse keeps equal items in their original order (like Python)
py.sort = function (arr, key, reverse) {
    let cmp;
    if (key) {
        const keyed = arr.map((v, i) => [key(v), v]);
        cmp = reverse ? (p, q) => py.cmp(q[0], p[0]) : (p, q) => py.cmp(p[0], q[0]);
        keyed.sort(cmp);
        for (let i = 0; i < arr.length; i++) arr[i] = keyed[i][1];
        return null;
    }
    cmp = reverse ? (p, q) => py.cmp(q, p) : (p, q) => py.cmp(p, q);
    arr.sort(cmp);
    return null;
};
function minmax(args, key, dflt, sign, name) {
    let items = args.length === 1 ? Array.from(py.iter(args[0])) : args;
    if (!items.length) {
        if (dflt !== undefined) return dflt;
        throw new ValueError(name + "() arg is an empty sequence");
    }
    let best = items[0], bk = key ? key(best) : best;
    for (let i = 1; i < items.length; i++) {
        const v = items[i], k = key ? key(v) : v;
        if (sign * py.cmp(k, bk) > 0) { best = v; bk = k; }
    }
    return best;
}
// max(a, b, ...) / max(iterable)  -- py.maxk(iterable, key, default) for keyword forms
py.max = function (...args) { return minmax(args, null, undefined, 1, "max"); };
py.min = function (...args) { return minmax(args, null, undefined, -1, "min"); };
py.maxk = function (it, key, dflt) { return minmax([it], key, dflt, 1, "max"); };
py.mink = function (it, key, dflt) { return minmax([it], key, dflt, -1, "min"); };
py.sum = function (it, start) {
    let total = start === undefined ? 0 : start;
    let comp = 0, useComp = false;
    for (const x of py.iter(it)) {
        if (typeof total === "number" && typeof x === "number") {
            if (!useComp && !Number.isInteger(x)) useComp = true;
            if (useComp) {
                // Neumaier summation, as CPython 3.12+ does for floats
                const t = total + x;
                if (Math.abs(total) >= Math.abs(x)) comp += (total - t) + x;
                else comp += (x - t) + total;
                total = t;
            } else {
                total += x;
            }
        } else {
            if (useComp) { total += comp; comp = 0; useComp = false; }
            total = py.add(total, x);
        }
    }
    return useComp ? total + comp : total;
};
py.abs = function (x) {
    if (x instanceof Fraction) return Fraction._raw(x.n < 0n ? -x.n : x.n, x.d);
    if (isBig(x)) return x < 0n ? -x : x;
    return Math.abs(x);
};
py.all = function (it) { for (const x of py.iter(it)) if (!py.bool(x)) return false; return true; };
py.any = function (it) { for (const x of py.iter(it)) if (py.bool(x)) return true; return false; };
py.map = function (fn, ...its) {
    if (its.length === 1) return Array.from(py.iter(its[0]), (x) => fn(x));
    return py.zip(...its).map((args) => fn(...args));
};
py.filter = function (fn, it) {
    return Array.from(py.iter(it)).filter((x) => (fn === null ? py.bool(x) : py.bool(fn(x))));
};
py.divmod = function (a, b) { return [py.floordiv(a, b), py.mod(a, b)]; };
py.chr = (n) => String.fromCodePoint(n);
py.ord = (c) => c.codePointAt(0);
py.callable = (f) => typeof f === "function";
py.print = function (...args) { console.log(args.map((a) => py.str(a)).join(" ")); };
py.id = objId;

py.int = function (x, base) {
    if (isBig(x)) return x;
    if (typeof x === "number") {
        if (!isFinite(x)) throw new ValueError("cannot convert float " + x + " to integer");
        return Math.trunc(x) || 0;
    }
    if (typeof x === "boolean") return +x;
    if (x instanceof Fraction) {
        const q = x.n / x.d;          // BigInt division truncates toward zero
        return norm(q);
    }
    if (typeof x === "string") {
        const s = x.trim().replace(/_/g, "");
        const b = base === undefined ? 10 : base;
        const re = b === 10 ? /^[+-]?\d+$/ : /^[+-]?[0-9a-z]+$/i;
        if (!re.test(s)) throw new ValueError("invalid literal for int() with base " + b + ": " + py.repr(x));
        const v = parseInt(s, b);
        if (isNaN(v)) throw new ValueError("invalid literal for int() with base " + b + ": " + py.repr(x));
        return v;
    }
    if (x && typeof x.__int__ === "function") return x.__int__();
    throw new PyTypeError("int() argument must be a string or a number, not '" + typeName(x) + "'");
};
py.float = function (x) {
    if (typeof x === "number") return x;
    if (isBig(x)) return Number(x);
    if (typeof x === "boolean") return +x;
    if (x instanceof Fraction) return x.toFloat();
    if (typeof x === "string") {
        const s = x.trim().replace(/_/g, "").toLowerCase();
        if (s === "inf" || s === "+inf" || s === "infinity" || s === "+infinity") return Infinity;
        if (s === "-inf" || s === "-infinity") return -Infinity;
        if (s === "nan" || s === "+nan" || s === "-nan") return NaN;
        if (!/^[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?$/.test(s)) {
            throw new ValueError("could not convert string to float: " + py.repr(x));
        }
        return parseFloat(s);
    }
    throw new PyTypeError("float() argument must be a string or a real number, not '" + typeName(x) + "'");
};

// exact decimal digits of a double, so ties can be detected
function exactFixed(x, digits) {
    return Math.abs(x).toFixed(Math.min(100, digits));
}
// Python-style fixed formatting: round half to even on exact ties
function toFixedPy(x, prec) {
    if (!isFinite(x)) return x > 0 ? "inf" : (x < 0 ? "-inf" : "nan");
    if (Math.abs(x) >= 1e21) return BigInt(Math.round(x)).toString() + (prec > 0 ? "." + "0".repeat(prec) : "");
    let s = x.toFixed(prec);
    const ex = exactFixed(x, prec + 30);
    const dot = ex.indexOf(".");
    const tail = ex.slice(dot + 1 + prec);
    if (/^50*$/.test(tail)) {
        // exact tie: JS rounded away from zero; Python rounds to even
        const kept = ex.slice(0, dot + 1 + prec).replace(".", "");
        const lastDigit = +kept[kept.length - 1];
        if (lastDigit % 2 === 0) {
            const trunc = ex.slice(0, prec > 0 ? dot + 1 + prec : dot);
            s = (x < 0 ? "-" : "") + trunc;
        }
    }
    if (/^-0(\.0*)?$/.test(s)) s = s;         // Python keeps "-0.00" for small negatives
    return s;
}
py.round = function (x, nd) {
    if (x instanceof Fraction) {
        if (nd === undefined || nd === null) {
            // banker's rounding of an exact rational
            const fl = floorDivBig(x.n, x.d);
            const rem = Fraction._raw(x.n - fl * x.d, x.d);
            const c = py.cmp(rem, new Fraction(1, 2));
            if (c < 0) return Number(fl);
            if (c > 0) return Number(fl + 1n);
            return Number(fl % 2n === 0n ? fl : fl + 1n);
        }
        const scale = 10n ** BigInt(Math.abs(nd));
        const scaled = nd >= 0 ? Fraction._raw(x.n * scale, x.d) : Fraction._raw(x.n, x.d * scale);
        const r = BigInt(py.round(scaled));
        return nd >= 0 ? Fraction._raw(r, scale) : Fraction._raw(r * scale, 1n);
    }
    x = +x;
    if (nd === undefined || nd === null) {
        if (!isFinite(x)) throw new ValueError("cannot convert float to integer");
        const f = Math.floor(x), diff = x - f;
        if (diff > 0.5) return f + 1;
        if (diff < 0.5) return f;
        return f % 2 === 0 ? f : f + 1;
    }
    if (Number.isInteger(x) && nd >= 0) return x;
    if (nd >= 0) return parseFloat(toFixedPy(x, nd));
    const p = Math.pow(10, -nd);
    return py.round(x / p) * p;
};

// repr of a float, Python style (1e-05, 1e+16, 0.1)
function floatRepr(x) {
    if (Number.isNaN(x)) return "nan";
    if (x === Infinity) return "inf";
    if (x === -Infinity) return "-inf";
    if (Number.isInteger(x) && Math.abs(x) < 1e16) return String(x);
    const ax = Math.abs(x);
    if (ax !== 0 && (ax < 1e-4 || ax >= 1e16)) {
        let s = x.toExponential();          // shortest digits
        s = s.replace(/e([+-])(\d)$/, "e$10$2");
        return s;
    }
    return String(x);
}
py.str = function (x) {
    if (x === null || x === undefined) return "None";
    if (typeof x === "string") return x;
    if (typeof x === "number") return floatRepr(x);
    if (typeof x === "bigint") return x.toString();
    if (typeof x === "boolean") return x ? "True" : "False";
    if (x instanceof Fraction) return x.toString();
    if (typeof x.__str__ === "function") return x.__str__();
    return py.repr(x);
};
py.repr = function (x) {
    if (typeof x === "string") {
        const q = x.includes("'") && !x.includes('"') ? '"' : "'";
        return q + x.replace(/\\/g, "\\\\").replace(/\n/g, "\\n").replace(new RegExp(q, "g"), "\\" + q) + q;
    }
    if (Array.isArray(x)) return "[" + x.map(py.repr).join(", ") + "]";
    if (x instanceof PyDict) return "{" + x.items().map(([k, v]) => py.repr(k) + ": " + py.repr(v)).join(", ") + "}";
    if (x instanceof PySet) return x.size ? "{" + Array.from(x, py.repr).join(", ") + "}" : "set()";
    if (x instanceof Fraction) return "Fraction(" + x.n + ", " + x.d + ")";
    if (x instanceof PyRange) return "range(" + x.start + ", " + x.stop + (x.step !== 1 ? ", " + x.step : "") + ")";
    if (x !== null && typeof x === "object") {
        if (typeof x.__repr__ === "function") return x.__repr__();
        return "<" + typeName(x) + " object>";
    }
    return py.str(x);
};

py.isint = (x) => (typeof x === "number" && Number.isInteger(x)) || typeof x === "boolean" || typeof x === "bigint";
py.getattr = function (o, name, dflt) {
    if (o !== null && o !== undefined && name in Object(o)) {
        const v = o[name];
        return typeof v === "function" ? v.bind(o) : v;
    }
    if (dflt !== undefined) return dflt;
    throw new AttributeError("'" + typeName(o) + "' object has no attribute '" + name + "'");
};
py.setattr = function (o, name, v) { o[name] = v; };
py.hasattr = function (o, name) { return o !== null && o !== undefined && name in Object(o); };

// ---- string formatting -------------------------------------------
function padStr(s, width, left, zero) {
    if (s.length >= width) return s;
    if (zero) {
        const neg = /^[+\- ]/.test(s) ? s[0] : "";
        return neg + "0".repeat(width - s.length) + s.slice(neg.length);
    }
    return left ? s + " ".repeat(width - s.length) : " ".repeat(width - s.length) + s;
}
// toExponential with Python's round-half-even on exact ties
function toExpPy(x, prec) {
    let s = x.toExponential(prec);
    if (!isFinite(x) || x === 0) return s;
    const ex = Math.abs(x).toExponential(Math.min(100, prec + 30));
    const [mant, e] = ex.split("e");
    const digits = mant.replace(".", "");
    const tail = digits.slice(prec + 1);
    if (/^50*$/.test(tail) && (+digits[prec]) % 2 === 0) {
        const kept = digits.slice(0, prec + 1);
        s = (x < 0 ? "-" : "") + kept[0] + (prec > 0 ? "." + kept.slice(1) : "") + "e" + e;
    }
    return s;
}
function expFmt(x, prec, upper) {
    let s = toExpPy(x, prec);
    s = s.replace(/e([+-])(\d)$/, "e$10$2");
    return upper ? s.toUpperCase() : s;
}
function genFmt(x, prec, alt, upper) {
    // %g: Python rules
    if (!isFinite(x)) return py.str(x);
    if (prec === 0) prec = 1;
    if (x === 0) return "0";
    const e = Math.floor(Math.log10(Math.abs(x)));
    let exp = parseInt(toExpPy(x, prec - 1).split("e")[1], 10);
    let s;
    if (exp < -4 || exp >= prec) {
        s = toExpPy(x, prec - 1);
        let [m, ex] = s.split("e");
        if (!alt && m.includes(".")) m = m.replace(/\.?0+$/, "");
        const sign = ex[0] === "-" ? "-" : "+";
        let digits = ex.replace(/^[+-]/, "");
        if (digits.length < 2) digits = "0" + digits;
        s = m + "e" + sign + digits;
    } else {
        s = toFixedPy(x, Math.max(0, prec - 1 - exp));
        if (!alt && s.includes(".")) s = s.replace(/\.?0+$/, "");
    }
    void e;
    return upper ? s.toUpperCase() : s;
}
function numArg(v) { return v instanceof Fraction ? v.toFloat() : (typeof v === "bigint" ? Number(v) : +v); }
function fmtOne(conv, flags, width, prec, v) {
    let s;
    const left = flags.includes("-"), zero = flags.includes("0") && !left;
    const plus = flags.includes("+"), space = flags.includes(" ");
    switch (conv) {
        case "s": s = py.str(v); if (prec !== null) s = s.slice(0, prec); return padStr(s, width, left, false);
        case "r": s = py.repr(v); return padStr(s, width, left, false);
        case "c": s = typeof v === "number" ? String.fromCodePoint(v) : String(v); return padStr(s, width, left, false);
        case "d": case "i": case "u": {
            const n = isBig(v) ? v : py.int(v instanceof Fraction ? v : numArg(v));
            s = String(n < 0 ? -n : n);
            if (prec !== null) s = s.padStart(prec, "0");
            s = (n < 0 ? "-" : plus ? "+" : space ? " " : "") + s;
            return padStr(s, width, left, zero);
        }
        case "x": case "X": case "o": {
            const n = py.int(numArg(v));
            s = Math.abs(n).toString(conv === "o" ? 8 : 16);
            if (conv === "X") s = s.toUpperCase();
            if (flags.includes("#")) s = (conv === "o" ? "0o" : conv === "x" ? "0x" : "0X") + s;
            s = (n < 0 ? "-" : plus ? "+" : "") + s;
            return padStr(s, width, left, zero);
        }
        case "f": case "F": {
            const x = numArg(v);
            s = toFixedPy(x, prec === null ? 6 : prec);
            if (x >= 0 && !s.startsWith("-")) s = (plus ? "+" : space ? " " : "") + s;
            return padStr(s, width, left, zero);
        }
        case "e": case "E": {
            const x = numArg(v);
            s = expFmt(x, prec === null ? 6 : prec, conv === "E");
            if (x >= 0) s = (plus ? "+" : space ? " " : "") + s;
            return padStr(s, width, left, zero);
        }
        case "g": case "G": {
            const x = numArg(v);
            s = genFmt(x, prec === null ? 6 : prec, flags.includes("#"), conv === "G");
            if (x >= 0) s = (plus ? "+" : space ? " " : "") + s;
            return padStr(s, width, left, zero);
        }
    }
    throw new ValueError("unsupported format character '" + conv + "'");
}
// "fmt" % args.  isTuple: the right side was written as a tuple literal
py.fmt = function (fmt, args, isTuple) {
    const re = /%(\(\w+\))?([-+ #0]*)(\*|\d+)?(?:\.(\*|\d+))?([diouxXeEfFgGcrs%])/g;
    let list;
    let mapping = null;
    if (isTuple) list = args;
    else if (args instanceof PyDict) { mapping = args; list = [args]; }
    else if (Array.isArray(args)) {
        // a tuple held in a variable: Python unpacks tuples, not lists.
        // tuple() results are frozen; otherwise go by the number of fields
        let count = 0;
        fmt.replace(re, (m, key, f, w, p, c) => { if (c !== "%") count++; return m; });
        list = (Object.isFrozen(args) || (count === args.length && count !== 1)) ? args : [args];
    } else list = [args];
    let i = 0;
    const out = fmt.replace(re, (m, key, flags, width, prec, conv) => {
        if (conv === "%") return "%";
        let w = 0, p = null;
        if (width === "*") w = list[i++];
        else if (width) w = parseInt(width, 10);
        if (prec === "*") p = list[i++];
        else if (prec !== undefined) p = parseInt(prec, 10);
        let v;
        if (key) v = mapping.__getitem__(key.slice(1, -1));
        else {
            if (i >= list.length) throw new PyTypeError("not enough arguments for format string");
            v = list[i++];
        }
        return fmtOne(conv, flags || "", w, p, v);
    });
    if (!mapping && i < list.length) throw new PyTypeError("not all arguments converted during string formatting");
    return out;
};
// a fixed tuple marker so py.fmt(s, t) knows a stored value is a tuple
py.tup = function (...xs) { return Object.freeze(xs); };

// str.format mini language
function formatSpec(v, spec) {
    if (!spec) return py.str(v);
    const m = /^(?:(.)?([<>=^]))?([+\- ])?(#)?(0)?(\d+)?([,_])?(?:\.(\d+))?([bcdeEfFgGnosxX%])?$/.exec(spec);
    if (!m) throw new ValueError("Invalid format specifier '" + spec + "'");
    let [, fill, align, sign, alt, zero, width, group, prec, type] = m;
    width = width ? parseInt(width, 10) : 0;
    prec = prec !== undefined ? parseInt(prec, 10) : null;
    let s;
    const isNumV = typeof v === "number" || v instanceof Fraction || typeof v === "boolean";
    if (!type) type = isNumV ? (py.isint(v) ? "d" : (prec !== null ? "g" : "")) : "s";
    if (type === "s") { s = py.str(v); if (prec !== null) s = s.slice(0, prec); }
    else if (type === "") { s = py.str(v); }
    else if (type === "%") { s = toFixedPy(numArg(v) * 100, prec === null ? 6 : prec) + "%"; }
    else if (type === "d" || type === "n") { s = String(Math.abs(py.int(v))); }
    else if (type === "f" || type === "F") { s = toFixedPy(Math.abs(numArg(v)), prec === null ? 6 : prec); }
    else if (type === "e" || type === "E") { s = expFmt(Math.abs(numArg(v)), prec === null ? 6 : prec, type === "E"); }
    else if (type === "g" || type === "G") { s = genFmt(Math.abs(numArg(v)), prec === null ? 6 : prec, !!alt, type === "G"); }
    else if (type === "x" || type === "X" || type === "o" || type === "b") {
        s = Math.abs(py.int(v)).toString(type === "o" ? 8 : type === "b" ? 2 : 16);
        if (type === "X") s = s.toUpperCase();
    } else if (type === "c") { s = String.fromCodePoint(v); }
    let neg = false;
    if (isNumV && type !== "s" && type !== "c" && type !== "") {
        neg = numArg(v) < 0 || Object.is(numArg(v), -0) && type !== "d";
        if (group) {
            const [ip, fp] = s.split(".");
            s = ip.replace(/\B(?=(\d{3})+(?!\d))/g, group) + (fp !== undefined ? "." + fp : "");
        }
        const sg = neg ? "-" : (sign === "+" ? "+" : sign === " " ? " " : "");
        if (zero && !align) { fill = "0"; align = "="; }
        if (align === "=") {
            const f = fill || " ";
            const body = s;
            s = sg + (body.length + sg.length < width ? f.repeat(width - body.length - sg.length) : "") + body;
            return s;
        }
        s = sg + s;
    }
    const f = fill || " ";
    if (s.length < width) {
        const padn = width - s.length;
        const a = align || (isNumV && type !== "s" ? ">" : "<");
        if (a === "<") s = s + f.repeat(padn);
        else if (a === ">") s = f.repeat(padn) + s;
        else if (a === "^") s = f.repeat(Math.floor(padn / 2)) + s + f.repeat(padn - Math.floor(padn / 2));
    }
    return s;
}
py.formatSpec = formatSpec;

// ---- prototype helpers (Python method names) -----------------------
function def(proto, name, fn) {
    Object.defineProperty(proto, name, { value: fn, writable: true, configurable: true, enumerable: false });
}
// lists
def(Array.prototype, "append", function (x) { this.push(x); return null; });
def(Array.prototype, "extend", function (it) { for (const x of py.iter(it)) this.push(x); return null; });
def(Array.prototype, "insert", function (i, x) {
    const n = this.length;
    if (i < 0) i = Math.max(0, i + n);
    this.splice(Math.min(i, n), 0, x);
    return null;
});
def(Array.prototype, "remove", function (x) {
    for (let i = 0; i < this.length; i++) {
        if (py.eq(this[i], x)) { this.splice(i, 1); return null; }
    }
    throw new ValueError("list.remove(x): x not in list");
});
def(Array.prototype, "index", function (x, start) {
    for (let i = start || 0; i < this.length; i++) if (py.eq(this[i], x)) return i;
    throw new ValueError(py.repr(x) + " is not in list");
});
def(Array.prototype, "count", function (x) {
    let c = 0;
    for (const v of this) if (py.eq(v, x)) c++;
    return c;
});
def(Array.prototype, "copy", function () { return this.slice(); });
def(Array.prototype, "clear", function () { this.length = 0; return null; });
const __arrPop = Array.prototype.pop;
def(Array.prototype, "pop", function (i) {
    if (!this.length) throw new IndexError("pop from empty list");
    if (i === undefined || i === -1 || i === this.length - 1) return __arrPop.call(this);
    return this.splice(normIndex(this, i), 1)[0];
});
// strings
def(String.prototype, "startswith", function (p, start) {
    const s = start ? this.slice(start) : String(this);
    if (Array.isArray(p)) return p.some((q) => s.startsWith(q));
    return s.startsWith(p);
});
def(String.prototype, "endswith", function (p) {
    const s = String(this);
    if (Array.isArray(p)) return p.some((q) => s.endsWith(q));
    return s.endsWith(p);
});
def(String.prototype, "upper", function () { return this.toUpperCase(); });
def(String.prototype, "lower", function () { return this.toLowerCase(); });
function stripChars(s, chars, l, r) {
    if (chars === undefined || chars === null) {
        if (l) s = s.replace(/^\s+/, "");
        if (r) s = s.replace(/\s+$/, "");
        return s;
    }
    let a = 0, b = s.length;
    if (l) while (a < b && chars.includes(s[a])) a++;
    if (r) while (b > a && chars.includes(s[b - 1])) b--;
    return s.slice(a, b);
}
def(String.prototype, "strip", function (c) { return stripChars(String(this), c, true, true); });
def(String.prototype, "lstrip", function (c) { return stripChars(String(this), c, true, false); });
def(String.prototype, "rstrip", function (c) { return stripChars(String(this), c, false, true); });
def(String.prototype, "join", function (it) {
    const parts = Array.from(py.iter(it));
    for (const p of parts) if (typeof p !== "string") throw new PyTypeError("sequence item: expected str instance, " + typeName(p) + " found");
    return parts.join(String(this));
});
def(String.prototype, "isalnum", function () { return /^[\p{L}\p{N}]+$/u.test(this); });
def(String.prototype, "isalpha", function () { return /^\p{L}+$/u.test(this); });
def(String.prototype, "isdigit", function () { return /^\d+$/.test(this); });
def(String.prototype, "isnumeric", function () { return /^\p{N}+$/u.test(this); });
def(String.prototype, "isspace", function () { return /^\s+$/.test(this); });
def(String.prototype, "isupper", function () { return /\p{Lu}/u.test(this) && !/\p{Ll}/u.test(this); });
def(String.prototype, "islower", function () { return /\p{Ll}/u.test(this) && !/\p{Lu}/u.test(this); });
def(String.prototype, "count", function (sub) {
    if (!sub.length) return this.length + 1;
    let c = 0, i = 0;
    for (;;) { const j = this.indexOf(sub, i); if (j < 0) return c; c++; i = j + sub.length; }
});
def(String.prototype, "find", function (sub, start) { return this.indexOf(sub, start || 0); });
def(String.prototype, "rfind", function (sub) { return this.lastIndexOf(sub); });
def(String.prototype, "index", function (sub, start) {
    const i = this.indexOf(sub, start || 0);
    if (i < 0) throw new ValueError("substring not found");
    return i;
});
def(String.prototype, "title", function () {
    return this.toLowerCase().replace(/(^|[^\p{L}])(\p{L})/gu, (m, a, b) => a + b.toUpperCase());
});
def(String.prototype, "capitalize", function () {
    return this.length ? this[0].toUpperCase() + this.slice(1).toLowerCase() : "";
});
def(String.prototype, "zfill", function (w) { return padStr(String(this), w, false, true); });
def(String.prototype, "ljust", function (w, f) { const s = String(this); return s.length >= w ? s : s + (f || " ").repeat(w - s.length); });
def(String.prototype, "rjust", function (w, f) { const s = String(this); return s.length >= w ? s : (f || " ").repeat(w - s.length) + s; });
def(String.prototype, "center", function (w, f) {
    const s = String(this);
    if (s.length >= w) return s;
    const n = w - s.length, l = Math.floor(n / 2) + (n & w & 1);
    return (f || " ").repeat(l) + s + (f || " ").repeat(n - l);
});
def(String.prototype, "format", function (...args) {
    let auto = 0;
    let kw = null;
    if (args.length && args[args.length - 1] instanceof py.KW) kw = args.pop();
    return String(this).replace(/\{\{|\}\}|\{([^{}:!]*)(?:!([rs]))?(?::([^{}]*))?\}/g, (m, field, conv, spec) => {
        if (m === "{{") return "{";
        if (m === "}}") return "}";
        let v;
        if (field === "") v = args[auto++];
        else if (/^\d+$/.test(field)) v = args[+field];
        else v = kw ? kw[field] : undefined;
        if (conv === "r") v = py.repr(v);
        return formatSpec(v, spec || "");
    });
});
py.split = function (s, sep, maxsplit) {
    if (maxsplit === undefined || maxsplit === null) maxsplit = -1;
    if (sep === undefined || sep === null) {
        const parts = s.trim().split(/\s+/).filter((x) => x.length);
        if (maxsplit < 0 || parts.length <= maxsplit + 1) return parts;
        // re-split keeping the remainder intact
        const out = [];
        let rest = s.replace(/^\s+/, "");
        for (let i = 0; i < maxsplit; i++) {
            const m = /\s+/.exec(rest);
            if (!m) break;
            out.push(rest.slice(0, m.index));
            rest = rest.slice(m.index + m[0].length);
        }
        out.push(rest);
        return out;
    }
    const parts = s.split(sep);
    if (maxsplit < 0 || parts.length <= maxsplit + 1) return parts;
    return parts.slice(0, maxsplit).concat([parts.slice(maxsplit).join(sep)]);
};
// keyword arguments for the few calls that take them as a bag (str.format)
py.KW = class KW {
    constructor(o) { Object.assign(this, o); }
};

// ---- math -------------------------------------------------------
py.math = {
    pi: Math.PI, e: Math.E, tau: 2 * Math.PI, inf: Infinity, nan: NaN,
    sqrt(x) {
        x = numArg(x);
        if (x < 0) throw new ValueError("math domain error");
        return Math.sqrt(x);
    },
    isqrt(n) {
        if (n < 0) throw new ValueError("isqrt() argument must be nonnegative");
        let r = Math.floor(Math.sqrt(n));
        while (r * r > n) r--;
        while ((r + 1) * (r + 1) <= n) r++;
        return r;
    },
    floor(x) { return x instanceof Fraction ? Number(floorDivBig(x.n, x.d)) : Math.floor(x); },
    ceil(x) { return x instanceof Fraction ? -Number(floorDivBig(-x.n, x.d)) : Math.ceil(x); },
    trunc(x) { return py.int(x); },
    fabs(x) { return Math.abs(numArg(x)); },
    exp(x) { return Math.exp(numArg(x)); },
    log(x, b) {
        x = numArg(x);
        if (x <= 0) throw new ValueError("math domain error");
        if (b === undefined) return Math.log(x);
        return Math.log(x) / Math.log(numArg(b));
    },
    log2(x) { if (x <= 0) throw new ValueError("math domain error"); return Math.log2(numArg(x)); },
    log10(x) { if (x <= 0) throw new ValueError("math domain error"); return Math.log10(numArg(x)); },
    sin: (x) => Math.sin(numArg(x)), cos: (x) => Math.cos(numArg(x)), tan: (x) => Math.tan(numArg(x)),
    asin: (x) => Math.asin(numArg(x)), acos: (x) => Math.acos(numArg(x)), atan: (x) => Math.atan(numArg(x)),
    atan2: (y, x) => Math.atan2(numArg(y), numArg(x)),
    sinh: (x) => Math.sinh(numArg(x)), cosh: (x) => Math.cosh(numArg(x)), tanh: (x) => Math.tanh(numArg(x)),
    hypot: (...a) => Math.hypot(...a.map(numArg)),
    degrees: (x) => numArg(x) * 180 / Math.PI,
    radians: (x) => numArg(x) * Math.PI / 180,
    copysign: (a, b) => Math.abs(a) * (b < 0 || Object.is(b, -0) ? -1 : 1),
    isclose(a, b, rel_tol, abs_tol) {
        rel_tol = rel_tol === undefined ? 1e-9 : rel_tol;
        abs_tol = abs_tol === undefined ? 0 : abs_tol;
        a = numArg(a); b = numArg(b);
        return Math.abs(a - b) <= Math.max(rel_tol * Math.max(Math.abs(a), Math.abs(b)), abs_tol);
    },
    gcd(...xs) {
        let g = 0;
        for (let x of xs) {
            x = Math.abs(x);
            let a = g, b = x;
            while (b) { const t = a % b; a = b; b = t; }
            g = a;
        }
        return g;
    },
    lcm(...xs) {
        let l = 1;
        for (const x of xs) {
            if (x === 0) return 0;
            l = Math.abs(l * x) / py.math.gcd(l, x);
        }
        return l;
    },
    factorial(n) {
        if (n < 0 || !Number.isInteger(n)) throw new ValueError("factorial() not defined for negative values");
        let r = 1n;
        for (let i = 2n; i <= BigInt(n); i++) r *= i;
        return norm(r);
    },
    comb(n, k) {
        if (k < 0 || k > n) return 0;
        let r = 1n;
        k = Math.min(k, n - k);
        for (let i = 0; i < k; i++) r = r * BigInt(n - i) / BigInt(i + 1);
        return norm(r);
    },
    perm(n, k) {
        if (k === undefined) k = n;
        if (k < 0 || k > n) return 0;
        let r = 1n;
        for (let i = 0; i < k; i++) r *= BigInt(n - i);
        return norm(r);
    },
    prod(it, start) {
        let r = start === undefined ? 1 : start;
        for (const x of py.iter(it)) r = py.mul(r, x);
        return r;
    },
    fsum(it) {
        // exact-ish: Shewchuk partials, as CPython
        const partials = [];
        for (let x of py.iter(it)) {
            x = numArg(x);
            let i = 0;
            for (let y of partials) {
                if (Math.abs(x) < Math.abs(y)) [x, y] = [y, x];
                const hi = x + y, lo = y - (hi - x);
                if (lo) partials[i++] = lo;
                x = hi;
            }
            partials.length = i;
            partials.push(x);
        }
        return partials.reduce((a, b) => a + b, 0);
    },
};

// ---- random: CPython's Mersenne Twister, bit for bit ---------------
class MT19937 {
    constructor() {
        this.mt = new Uint32Array(624);
        this.mti = 625;
    }
    initGenrand(s) {
        const mt = this.mt;
        mt[0] = s >>> 0;
        for (let i = 1; i < 624; i++) {
            const p = mt[i - 1] ^ (mt[i - 1] >>> 30);
            mt[i] = (Math.imul(1812433253, p) + i) >>> 0;
        }
        this.mti = 624;
    }
    initByArray(key) {
        const mt = this.mt;
        this.initGenrand(19650218);
        let i = 1, j = 0;
        const n = 624, kl = key.length;
        for (let k = Math.max(n, kl); k > 0; k--) {
            const p = mt[i - 1] ^ (mt[i - 1] >>> 30);
            mt[i] = ((mt[i] ^ Math.imul(p, 1664525)) + key[j] + j) >>> 0;
            i++; j++;
            if (i >= n) { mt[0] = mt[n - 1]; i = 1; }
            if (j >= kl) j = 0;
        }
        for (let k = n - 1; k > 0; k--) {
            const p = mt[i - 1] ^ (mt[i - 1] >>> 30);
            mt[i] = ((mt[i] ^ Math.imul(p, 1566083941)) - i) >>> 0;
            i++;
            if (i >= n) { mt[0] = mt[n - 1]; i = 1; }
        }
        mt[0] = 0x80000000;
        this.mti = 624;
    }
    genrand() {
        const mt = this.mt;
        let y;
        if (this.mti >= 624) {
            let kk;
            for (kk = 0; kk < 624 - 397; kk++) {
                y = (mt[kk] & 0x80000000) | (mt[kk + 1] & 0x7fffffff);
                mt[kk] = mt[kk + 397] ^ (y >>> 1) ^ ((y & 1) ? 0x9908b0df : 0);
            }
            for (; kk < 623; kk++) {
                y = (mt[kk] & 0x80000000) | (mt[kk + 1] & 0x7fffffff);
                mt[kk] = mt[kk + (397 - 624)] ^ (y >>> 1) ^ ((y & 1) ? 0x9908b0df : 0);
            }
            y = (mt[623] & 0x80000000) | (mt[0] & 0x7fffffff);
            mt[623] = mt[396] ^ (y >>> 1) ^ ((y & 1) ? 0x9908b0df : 0);
            this.mti = 0;
        }
        y = mt[this.mti++];
        y ^= (y >>> 11);
        y ^= (y << 7) & 0x9d2c5680;
        y ^= (y << 15) & 0xefc60000;
        y ^= (y >>> 18);
        return y >>> 0;
    }
}

class PyRandom {
    constructor(seed) {
        this.gen = new MT19937();
        this.seed(seed);
    }
    seed(a) {
        if (a === undefined || a === null) {
            const key = new Uint32Array(8);
            if (typeof crypto !== "undefined" && crypto.getRandomValues) crypto.getRandomValues(key);
            else for (let i = 0; i < 8; i++) key[i] = (Math.random() * 4294967296) >>> 0;
            this.gen.initByArray(Array.from(key));
            return;
        }
        let n = BigInt(Math.abs(Math.trunc(a)));
        const key = [];
        if (n === 0n) key.push(0);
        while (n > 0n) { key.push(Number(n & 0xffffffffn)); n >>= 32n; }
        this.gen.initByArray(key);
    }
    random() {
        const a = this.gen.genrand() >>> 5, b = this.gen.genrand() >>> 6;
        return (a * 67108864 + b) / 9007199254740992;
    }
    getrandbits(k) {
        if (k <= 0) return 0;
        if (k <= 32) return this.gen.genrand() >>> (32 - k);
        // little-endian 32-bit words, top word trimmed
        let r = 0n, shift = 0n, left = k;
        while (left > 0) {
            let w = this.gen.genrand();
            if (left < 32) w >>>= (32 - left);
            r |= BigInt(w) << shift;
            shift += 32n;
            left -= 32;
        }
        return Number(r);
    }
    _randbelow(n) {
        if (n <= 0) return 0;
        const k = bitLength(n);
        let r = this.getrandbits(k);
        while (r >= n) r = this.getrandbits(k);
        return r;
    }
    randrange(start, stop, step) {
        start = py.int(start);
        if (stop === undefined || stop === null) {
            if (start > 0) return this._randbelow(start);
            throw new ValueError("empty range for randrange()");
        }
        stop = py.int(stop);
        step = step === undefined ? 1 : py.int(step);
        const width = stop - start;
        if (step === 1) {
            if (width > 0) return start + this._randbelow(width);
            throw new ValueError("empty range in randrange(" + start + ", " + stop + ")");
        }
        let n;
        if (step > 0) n = Math.floor((width + step - 1) / step);
        else if (step < 0) n = Math.floor((width + step + 1) / step);
        else throw new ValueError("zero step for randrange()");
        if (n <= 0) throw new ValueError("empty range for randrange()");
        return start + step * this._randbelow(n);
    }
    randint(a, b) { return this.randrange(a, py.int(b) + 1); }
    choice(seq) {
        const n = py.len(seq);
        if (!n) throw new IndexError("Cannot choose from an empty sequence");
        return py.get(seq, this._randbelow(n));
    }
    shuffle(x) {
        for (let i = x.length - 1; i > 0; i--) {
            const j = this._randbelow(i + 1);
            const t = x[i]; x[i] = x[j]; x[j] = t;
        }
        return null;
    }
    sample(population, k) {
        if (population instanceof PySet || population instanceof PyDict) {
            throw new PyTypeError("Population must be a sequence.  For dicts or sets, use sorted(d).");
        }
        const n = py.len(population);
        if (k < 0 || k > n) throw new ValueError("Sample larger than population or is negative");
        const result = new Array(k);
        let setsize = 21;
        if (k > 5) setsize += Math.pow(4, Math.ceil(Math.log(k * 3) / Math.log(4)));
        if (n <= setsize) {
            const pool = Array.from(py.iter(population));
            for (let i = 0; i < k; i++) {
                const j = this._randbelow(n - i);
                result[i] = pool[j];
                pool[j] = pool[n - i - 1];
            }
        } else {
            const selected = new Set();
            for (let i = 0; i < k; i++) {
                let j = this._randbelow(n);
                while (selected.has(j)) j = this._randbelow(n);
                selected.add(j);
                result[i] = py.get(population, j);
            }
        }
        return result;
    }
    uniform(a, b) { return a + (b - a) * this.random(); }
    gauss(mu, sigma) {
        // not bit-identical to CPython; only used for visuals if at all
        let u = 0, v = 0;
        while (u === 0) u = this.random();
        while (v === 0) v = this.random();
        return mu + sigma * Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
    }
    choices(population, weights, cum_weights, k) {
        k = k === undefined ? 1 : k;
        const n = py.len(population);
        if (weights === undefined || weights === null) {
            if (cum_weights === undefined || cum_weights === null) {
                const out = [];
                for (let i = 0; i < k; i++) out.push(py.get(population, Math.floor(this.random() * n)));
                return out;
            }
        } else {
            cum_weights = [];
            let acc = 0;
            for (const w of weights) { acc += numArg(w); cum_weights.push(acc); }
        }
        const total = cum_weights[cum_weights.length - 1];
        const out = [];
        for (let i = 0; i < k; i++) {
            const r = this.random() * total;
            // bisect_right
            let lo = 0, hi = n - 1;
            while (lo < hi) { const mid = (lo + hi) >> 1; if (r < cum_weights[mid]) hi = mid; else lo = mid + 1; }
            out.push(py.get(population, lo));
        }
        return out;
    }
}
function bitLength(n) {
    if (n < 4294967296) return 32 - Math.clz32(n);
    return BigInt(n).toString(2).length;
}
py.Random = PyRandom;
py.random = new PyRandom();
// module-style access: random.randint(...) etc.
for (const name of ["seed", "random", "getrandbits", "randrange", "randint", "choice", "shuffle",
    "sample", "uniform", "gauss", "choices"]) {
    const inst = py.random;
    const fn = PyRandom.prototype[name];
    inst[name] = fn.bind(inst);
}

// ---- os / sys / json / file IO over localStorage -------------------
const __storePrefix = "mathgame:";
function storeGet(path) {
    try { return localStorage.getItem(__storePrefix + normPath(path)); } catch (e) { return null; }
}
function storeSet(path, text) {
    try { localStorage.setItem(__storePrefix + normPath(path), text); } catch (e) { /* storage full or blocked */ }
}
function storeDel(path) {
    try { localStorage.removeItem(__storePrefix + normPath(path)); } catch (e) { /* ignore */ }
}
function normPath(p) { return String(p).replace(/\\/g, "/").replace(/^\.\//, ""); }
py.assetFiles = new Set();      // filled by the loader with the files under assets/
py.os = {
    path: {
        exists(p) { const n = normPath(p); return py.assetFiles.has(n) || storeGet(n) !== null; },
        isfile(p) { return py.os.path.exists(p); },
        isdir() { return false; },
        join(...parts) { return parts.join("/").replace(/\/+/g, "/"); },
        dirname(p) { const s = normPath(p); const i = s.lastIndexOf("/"); return i < 0 ? "" : s.slice(0, i); },
        basename(p) { const s = normPath(p); return s.slice(s.lastIndexOf("/") + 1); },
        abspath(p) { return normPath(p); },
        splitext(p) {
            const s = String(p);
            const slash = s.lastIndexOf("/");
            const dot = s.lastIndexOf(".");
            if (dot <= slash + 1) return [s, ""];
            return [s.slice(0, dot), s.slice(dot)];
        },
    },
    makedirs() { return null; },
    remove(p) { storeDel(p); return null; },
    listdir() { return []; },
    chdir() { return null; },
    getcwd() { return "."; },
    environ: new PyDict(),
};
py.sys = { platform: "web", argv: [], exit() { return null; } };

function toPyData(v) {
    if (Array.isArray(v)) return v.map(toPyData);
    if (v !== null && typeof v === "object") {
        const d = new PyDict();
        for (const k of Object.keys(v)) d.__setitem__(k, toPyData(v[k]));
        return d;
    }
    return v;
}
function fromPyData(v) {
    if (v instanceof PyDict) {
        const o = {};
        for (const [k, x] of v.items()) {
            if (typeof k !== "string" && typeof k !== "number" && typeof k !== "boolean" && k !== null) {
                throw new PyTypeError("keys must be str, int, float, bool or None, not " + typeName(k));
            }
            o[k === null ? "null" : (typeof k === "boolean" ? (k ? "true" : "false") : String(k))] = fromPyData(x);
        }
        return o;
    }
    if (Array.isArray(v)) return v.map(fromPyData);
    if (v instanceof PySet) throw new PyTypeError("Object of type set is not JSON serializable");
    if (v instanceof Fraction) throw new PyTypeError("Object of type Fraction is not JSON serializable");
    if (typeof v === "number" && !isFinite(v)) return null;
    return v;
}
// json.dumps with Python's default separators (", " and ": ")
function jsonPy(v, indent, sortKeys, level) {
    if (v === null || v === undefined) return "null";
    if (typeof v === "boolean") return v ? "true" : "false";
    if (typeof v === "number") {
        if (!isFinite(v)) return Number.isNaN(v) ? "NaN" : (v > 0 ? "Infinity" : "-Infinity");
        return floatRepr(v);
    }
    if (typeof v === "bigint") return v.toString();
    if (typeof v === "string") return JSON.stringify(v).replace(/[\u007f-\uffff]/g, (c) => "\\u" + c.charCodeAt(0).toString(16).padStart(4, "0"));
    const nl = indent ? "\n" + " ".repeat(indent * (level + 1)) : "";
    const end = indent ? "\n" + " ".repeat(indent * level) : "";
    const sep = indent ? "," : ", ";
    if (Array.isArray(v)) {
        if (!v.length) return "[]";
        return "[" + nl + v.map((x) => jsonPy(x, indent, sortKeys, level + 1)).join(sep + nl) + end + "]";
    }
    if (v instanceof PyDict) {
        let items = v.items().map(([k, x]) => [k === null ? "null" : (typeof k === "boolean" ? (k ? "true" : "false") : py.str(k)), x]);
        if (!items.length) return "{}";
        if (sortKeys) items.sort((a, b) => (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0));
        return "{" + nl + items.map(([k, x]) => jsonPy(k, 0, false, 0) + ": " + jsonPy(x, indent, sortKeys, level + 1)).join(sep + nl) + end + "}";
    }
    if (v instanceof PySet) throw new PyTypeError("Object of type set is not JSON serializable");
    if (v instanceof Fraction) throw new PyTypeError("Object of type Fraction is not JSON serializable");
    return jsonPy(fromPyData(v), indent, sortKeys, level);
}
py.json = {
    dumps(v, indent, sort_keys) { return jsonPy(v, indent || 0, !!sort_keys, 0); },
    loads(s) { return toPyData(JSON.parse(s)); },
    dump(v, f, indent, sort_keys) { f.write(py.json.dumps(v, indent, sort_keys)); return null; },
    load(f) { return py.json.loads(f.read()); },
};

class PyFile {
    constructor(path, mode) {
        this.path = path;
        this.mode = mode || "r";
        this.buf = "";
        if (this.mode.startsWith("r")) {
            const t = storeGet(path);
            if (t === null) {
                const e = new PyException("No such file or directory: " + py.repr(path));
                e.name = "FileNotFoundError";
                throw e;
            }
            this.buf = t;
        } else if (this.mode.startsWith("a")) {
            this.buf = storeGet(path) || "";
        }
    }
    read() { return this.buf; }
    write(s) { this.buf += s; return s.length; }
    close() {
        if (!this.mode.startsWith("r")) storeSet(this.path, this.buf);
        return null;
    }
    __enter__() { return this; }
    __exit__() { this.close(); return null; }
}
py.open = function (path, mode) { return new PyFile(path, mode); };

py.traceback = {
    print_exc(limit, file) {
        const e = py.__lastError;
        const text = e ? (e.stack || String(e)) : "";
        if (file && file.write) file.write(text);
        else console.error(text);
        return null;
    },
};
py.ctypes = {};
py.time = {
    time: () => Date.now() / 1000,
    perf_counter: () => performance.now() / 1000,
};

// globals for generated code
globalThis.py = py;
globalThis.PyObject = PyObject;
globalThis.PyDict = PyDict;
globalThis.PySet = PySet;
globalThis.Fraction = Fraction;
globalThis.defineModule = defineModule;
globalThis.requireModule = requireModule;
if (typeof module !== "undefined") module.exports = { py, PyObject, PyDict, PySet, Fraction, defineModule, requireModule };

// ---- extras used by the generated code ------------------------------
py.classattr = function (cls, name, value) {
    Object.defineProperty(cls, name, { value: value, writable: true, configurable: true });
    Object.defineProperty(cls.prototype, name, { value: value, writable: true, configurable: true });
};
py.next = function (it, dflt) {
    for (const x of py.iter(it)) return x;
    if (dflt !== undefined) return dflt;
    throw new py.Exception("StopIteration");
};
const __pow2 = py.pow;
py.pow = function (a, b, m) {
    if (m === undefined || m === null) return __pow2(a, b);
    let base = BigInt(a) % BigInt(m), e = BigInt(b), mod = BigInt(m), r = 1n;
    if (base < 0n) base += mod;
    while (e > 0n) { if (e & 1n) r = r * base % mod; base = base * base % mod; e >>= 1n; }
    return Number(r);
};
py.bitor = (a, b) => (a instanceof PySet ? a.union(b) : (a | b));
py.bitand = (a, b) => (a instanceof PySet ? a.intersection(b) : (a & b));
py.bitxor = (a, b) => (a instanceof PySet ? a.symmetric_difference(b) : (a ^ b));
py.lshift = (a, b) => a * Math.pow(2, b);
py.rshift = (a, b) => Math.floor(a / Math.pow(2, b));

// obj.__dict__ / vars(obj): the instance attributes, as a dict
py.vars = function (o) {
    const d = new PyDict();
    for (const k of Object.keys(o)) d.__setitem__(k, o[k]);
    return d;
};

// run a module as the program's entry point (__name__ == "__main__")
py.runMain = function (name) {
    const m = __modules[name];
    m.ns = { __name__: "__main__" };
    m.factory(m.ns);
    return m.ns;
};

// obj.method used as a value: Python hands out a bound method
py.bound = function (o, name) {
    const v = o[name];
    return typeof v === "function" ? v.bind(o) : v;
};
