# ============================================================
# records.py
# ============================================================
import json
import os
from settings import SAVE_FILE
from problems import KINDS, KIND_LABEL


class Records:
    def __init__(self):
        self.battles = 0
        self.wins = 0
        self.losses = 0
        self.fled = 0
        self.seen = 0
        self.correct = 0
        self.streak = 0
        self.best_streak = 0
        self.total_time = 0.0
        self.fastest = None
        self.damage_dealt = 0
        self.damage_taken = 0
        self.gold_earned = 0
        self.best_combo = 0
        self.kinds = {k: {"seen": 0, "correct": 0, "time": 0.0} for k in KINDS}
        self.clears = {}

    def migrate(self):
        if not isinstance(self.kinds, dict):
            self.kinds = {}
        for k in KINDS:
            self.kinds.setdefault(k, {"seen": 0, "correct": 0, "time": 0.0})
        if not isinstance(self.clears, dict):
            self.clears = {}

    def log_problem(self, kind, correct, elapsed):
        self.migrate()
        self.seen += 1
        self.total_time += elapsed
        r = self.kinds[kind]
        r["seen"] += 1
        r["time"] += elapsed
        if correct:
            self.correct += 1
            r["correct"] += 1
            self.streak += 1
            self.best_streak = max(self.best_streak, self.streak)
            if self.fastest is None or elapsed < self.fastest:
                self.fastest = elapsed
        else:
            self.streak = 0

    def acc(self, kind=None):
        self.migrate()
        if kind:
            r = self.kinds[kind]
            return (r["correct"] / r["seen"] * 100.0) if r["seen"] else 0.0
        return (self.correct / self.seen * 100.0) if self.seen else 0.0

    def avg_time(self, kind=None):
        self.migrate()
        if kind:
            r = self.kinds[kind]
            return (r["time"] / r["seen"]) if r["seen"] else 0.0
        return (self.total_time / self.seen) if self.seen else 0.0

    def win_rate(self):
        return (self.wins / self.battles * 100.0) if self.battles else 0.0

    def weakest(self):
        self.migrate()
        pool = [(k, self.acc(k)) for k in KINDS if self.kinds[k]["seen"] >= 4]
        if not pool:
            return None
        k, a = min(pool, key=lambda t: t[1])
        return "%s (%.0f%%)" % (KIND_LABEL[k], a)

    def to_dict(self):
        return dict(self.__dict__)

    def from_dict(self, d):
        for k, v in d.items():
            setattr(self, k, v)
        self.migrate()


def save_game(player, records, opts=None):
    try:
        with open(SAVE_FILE, "w") as f:
            json.dump({"player": player.to_dict(),
                       "records": records.to_dict(),
                       "opts": opts or {}}, f, indent=1)
    except Exception as ex:
        print("[save failed]", ex)


def load_game(player, records):
    if not os.path.exists(SAVE_FILE):
        return {}
    try:
        with open(SAVE_FILE) as f:
            d = json.load(f)
        player.from_dict(d.get("player", {}))
        records.from_dict(d.get("records", {}))
        return d.get("opts", {})
    except Exception as ex:
        print("[load failed]", ex)
        return {}


def wipe_save():
    if os.path.exists(SAVE_FILE):
        os.remove(SAVE_FILE)