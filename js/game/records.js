// ============================================================
// records.js -- ported from records.py
// ============================================================
defineModule("records", function (__M) {
"use strict";
let SAVE_FILE, KINDS, KIND_LABEL;
py.exports(__M, {
    SAVE_FILE: [() => SAVE_FILE, (v) => { SAVE_FILE = v; }],
    KINDS: [() => KINDS, (v) => { KINDS = v; }],
    KIND_LABEL: [() => KIND_LABEL, (v) => { KIND_LABEL = v; }],
    Records: [() => Records, null],
    save_game: [() => save_game, null],
    load_game: [() => load_game, null],
    wipe_save: [() => wipe_save, null],
});

// ============================================================
// records.py
// ============================================================
({ SAVE_FILE } = requireModule("settings"));
({ KINDS, KIND_LABEL } = requireModule("problems"));

class Records extends PyObject {
    __init__() {
        const self = this;
        self.battles = 0;
        self.wins = 0;
        self.losses = 0;
        self.fled = 0;
        self.seen = 0;
        self.correct = 0;
        self.streak = 0;
        self.best_streak = 0;
        self.total_time = 0.0;
        self.fastest = null;
        self.damage_dealt = 0;
        self.damage_taken = 0;
        self.gold_earned = 0;
        self.best_combo = 0;
        self.kinds = (() => { const __r = new PyDict(); for (const k of py.iter(KINDS)) __r.__setitem__(k, py.dict({seen: 0, correct: 0, time: 0.0})); return __r; })();
        self.clears = py.dict();
    }

    migrate() {
        const self = this;
        let k;
        if (!(self.kinds instanceof PyDict)) {
            self.kinds = py.dict();
        }
        for (k of py.iter(KINDS)) {
            self.kinds.setdefault(k, py.dict({seen: 0, correct: 0, time: 0.0}));
        }
        if (!(self.clears instanceof PyDict)) {
            self.clears = py.dict();
        }
    }

    log_problem(kind, correct, elapsed) {
        const self = this;
        let r;
        self.migrate();
        self.seen += 1;
        self.total_time = py.iadd(self.total_time, elapsed);
        r = py.get(self.kinds, kind);
        py.setitem(r, "seen", py.iadd(py.get(r, "seen"), 1));
        py.setitem(r, "time", py.iadd(py.get(r, "time"), elapsed));
        if (py.bool(correct)) {
            self.correct += 1;
            py.setitem(r, "correct", py.iadd(py.get(r, "correct"), 1));
            self.streak += 1;
            self.best_streak = py.max(self.best_streak, self.streak);
            if (self.fastest == null || py.lt(elapsed, self.fastest)) {
                self.fastest = elapsed;
            }
        } else {
            self.streak = 0;
        }
    }

    acc(kind = null) {
        const self = this;
        let r;
        self.migrate();
        if (py.bool(kind)) {
            r = py.get(self.kinds, kind);
            return py.bool(py.get(r, "seen")) ? py.get(r, "correct") / py.get(r, "seen") * 100.0 : 0.0;
        }
        return py.bool(self.seen) ? self.correct / self.seen * 100.0 : 0.0;
    }

    avg_time(kind = null) {
        const self = this;
        let r;
        self.migrate();
        if (py.bool(kind)) {
            r = py.get(self.kinds, kind);
            return py.bool(py.get(r, "seen")) ? py.get(r, "time") / py.get(r, "seen") : 0.0;
        }
        return py.bool(self.seen) ? self.total_time / self.seen : 0.0;
    }

    win_rate() {
        const self = this;
        return py.bool(self.battles) ? self.wins / self.battles * 100.0 : 0.0;
    }

    weakest() {
        const self = this;
        let a, k, pool;
        self.migrate();
        pool = (() => { const __r = []; for (const k of py.iter(KINDS)) if (py.get(py.get(self.kinds, k), "seen") >= 4) __r.push([k, self.acc(k)]); return __r; })();
        if (!py.bool(pool)) {
            return null;
        }
        [k, a] = py.unpack(py.mink(pool, (t) => py.get(t, 1), undefined), 2);
        return py.fmt("%s (%.0f%%)", [py.get(KIND_LABEL, k), a], true);
    }

    to_dict() {
        const self = this;
        return py.dict(py.vars(self));
    }

    from_dict(d) {
        const self = this;
        let k, v;
        for ([k, v] of d.items()) {
            py.setattr(self, k, v);
        }
        self.migrate();
    }
}

function save_game(player, records, opts = null) {
    let ex, f;
    try {
        const __ctx1 = py.open(SAVE_FILE, "w");
        f = __ctx1.__enter__();
        try {
            py.json.dump(py.dict({player: player.to_dict(), records: records.to_dict(), opts: py.or(opts, () => py.dict())}), f, 1);
        } finally {
            __ctx1.__exit__();
        }
    } catch (__e2) {
        py.__lastError = __e2;
        ex = __e2;
        py.print("[save failed]", ex);
    }
}

function load_game(player, records) {
    let d, ex, f;
    if (!py.bool(py.os.path.exists(SAVE_FILE))) {
        return py.dict();
    }
    try {
        const __ctx3 = py.open(SAVE_FILE);
        f = __ctx3.__enter__();
        try {
            d = py.json.load(f);
        } finally {
            __ctx3.__exit__();
        }
        player.from_dict(d.get("player", py.dict()));
        records.from_dict(d.get("records", py.dict()));
        return d.get("opts", py.dict());
    } catch (__e4) {
        py.__lastError = __e4;
        ex = __e4;
        py.print("[load failed]", ex);
        return py.dict();
    }
}

function wipe_save() {
    if (py.bool(py.os.path.exists(SAVE_FILE))) {
        py.os.remove(SAVE_FILE);
    }
}
});
