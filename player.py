# ============================================================
# player.py  --  FULL REPLACEMENT  (v4.3)
#   1 weapon · 2 gear · 3 accessories · percentage stats
# ============================================================
import items as I

GEAR_SLOTS = ("gear1", "gear2")
ACC_SLOTS = ("acc1", "acc2", "acc3")
ALL_SLOTS = ("weapon",) + GEAR_SLOTS + ACC_SLOTS
SLOT_LABEL = {"weapon": "Weapon", "gear1": "Gear 1", "gear2": "Gear 2",
              "acc1": "Accessory 1", "acc2": "Accessory 2",
              "acc3": "Accessory 3"}
SLOT_TYPE = {"weapon": "weapon", "gear1": "gear", "gear2": "gear",
             "acc1": "accessory", "acc2": "accessory", "acc3": "accessory"}


class Player:
    def __init__(self, name="Solver"):
        self.name = name
        self.level = 1
        self.xp = 0
        self.xp_next = 24
        self.base_max_hp = 36
        self.hp = 36
        self.base_atk = 7
        self.base_dfn = 2
        self.base_crit = 0.0
        self.gold = 40
        self.inventory = {}
        self.weapon = "pencil"
        self.gear1 = "hoodie"
        self.gear2 = None
        self.acc1 = None
        self.acc2 = None
        self.acc3 = None
        self.stage_diff = {}
        self.pending = []
        # battle-scoped
        self.combo = 0
        self.time_item = 0.0
        self.time_charges = 0
        self.easy_amt = 0
        self.easy_charges = 0
        self.power_next = False
        self.shield = False
        self.revive_used = False
        self.batk_mult = 1.0
        self.btime = 0.0
        self.bgold = 0.0
        self.bdrop = 0.0

    # ---------------- gear ----------------
    def gear_ids(self):
        return [getattr(self, s) for s in ALL_SLOTS if getattr(self, s, None)]

    def slot_of(self, iid):
        for s in ALL_SLOTS:
            if getattr(self, s, None) == iid:
                return s
        return None

    def gear_stat(self, key):
        t = 0.0
        for g in self.gear_ids():
            t += I.get(g).get("stats", {}).get(key, 0)
        return t

    @property
    def atk(self):
        flat = self.base_atk + self.gear_stat("atk")
        return max(1, int(flat * (1.0 + self.gear_stat("atkp")) * self.batk_mult))

    @property
    def dfn(self):
        flat = self.base_dfn + self.gear_stat("dfn")
        return int(flat * (1.0 + self.gear_stat("dfnp")))

    @property
    def max_hp(self):
        flat = self.base_max_hp + self.gear_stat("hp")
        return max(1, int(flat * (1.0 + self.gear_stat("hpp"))))

    @property
    def time_bonus(self):
        return self.gear_stat("time") + self.btime + (
            self.time_item if self.time_charges > 0 else 0.0)

    @property
    def crit_bonus(self):
        return self.base_crit + self.gear_stat("crit")

    @property
    def combo_bonus(self):
        return self.gear_stat("combo")

    @property
    def gold_mult(self):
        return 1.0 + self.gear_stat("gold") + self.bgold

    @property
    def xp_mult(self):
        return 1.0 + self.gear_stat("xp")

    @property
    def drop_bonus(self):
        return self.gear_stat("drop") + self.bdrop

    @property
    def has_revive(self):
        return self.gear_stat("revive") > 0 and not self.revive_used

    def equip(self, iid, slot=None):
        """slot may be an explicit slot key, else the first free/valid one."""
        t = I.get(iid).get("type")
        if t == "weapon":
            self.weapon = iid
        elif t in ("gear", "accessory"):
            pool = GEAR_SLOTS if t == "gear" else ACC_SLOTS
            if slot in pool:
                target = slot
            else:
                target = None
                for s in pool:
                    if getattr(self, s) is None:
                        target = s
                        break
                if target is None:
                    target = pool[0]
            for s in pool:
                if s != target and getattr(self, s) == iid:
                    setattr(self, s, None)
            setattr(self, target, iid)
        self.hp = min(self.hp, self.max_hp)

    def unequip(self, slot):
        """Weapon cannot be emptied - you always hold something."""
        if slot in GEAR_SLOTS or slot in ACC_SLOTS:
            setattr(self, slot, None)
            self.hp = min(self.hp, self.max_hp)
            return True
        return False

    def is_equipped(self, iid):
        return iid in self.gear_ids()

    # ---------------- inventory ----------------
    def add_item(self, iid, n=1):
        self.inventory[iid] = self.inventory.get(iid, 0) + n

    def count(self, iid):
        return self.inventory.get(iid, 0)

    def remove_item(self, iid, n=1):
        if self.count(iid) >= n:
            self.inventory[iid] -= n
            if self.inventory[iid] <= 0:
                del self.inventory[iid]
            return True
        return False

    def materials(self):
        import materials as M
        return M.sorted_ids([m for m, n in self.inventory.items()
                             if n > 0 and m in M.MATERIALS])

    def material_count(self):
        import materials as M
        return sum(n for m, n in self.inventory.items()
                   if m in M.MATERIALS and n > 0)

    def owned(self, cat="all"):
        import materials as M
        if cat == "material":
            return self.materials()
        out = []
        for iid, n in self.inventory.items():
            if n <= 0 or iid in M.MATERIALS or iid not in I.ITEMS:
                continue
            if cat == "all" or I.get(iid)["type"] == cat:
                out.append(iid)
        for g in self.gear_ids():
            if g and g not in out and (cat == "all" or I.get(g)["type"] == cat):
                out.append(g)
        return sorted(set(out),
                      key=lambda i: (I._TYPE_ORDER.get(I.get(i)["type"], 9),
                                     I.get(i).get("star", 1),
                                     I.get(i)["name"]))

    def consumables(self, where="battle"):
        out = []
        for iid, n in self.inventory.items():
            it = I.get(iid)
            if n > 0 and it.get("type") == "consumable":
                u = it.get("use", "both")
                if u == "both" or u == where:
                    out.append(iid)
        return out

    # ---------------- progression ----------------
    def gain_xp(self, n):

        """

        Slower ATK growth so weapons stay meaningful all game.

        Was +2 ATK / +1 DEF / +6 HP every level, which out-scaled

        every shop item by Act II.

        """

        self.xp += int(n)

        ups = 0

        while self.xp >= self.xp_next:

            self.xp -= self.xp_next

            self.level += 1

            ups += 1

            self.base_atk += 1

            self.base_max_hp += 8

            if self.level % 2 == 0:

                self.base_dfn += 1

            if self.level % 10 == 0:

                self.base_crit = round(self.base_crit + 0.01, 4)

            self.xp_next = int(self.xp_next * 1.42) + 8

            self.hp = self.max_hp

        return ups

    def heal(self, n):
        before = self.hp
        self.hp = min(self.max_hp, self.hp + int(n))
        return self.hp - before

    def full_heal(self):
        self.hp = self.max_hp

    # ---------------- buffs ----------------
    def diff_for(self, stage_id):
        return int(self.stage_diff.get(stage_id, 1))

    def set_diff(self, stage_id, idx):
        self.stage_diff[stage_id] = max(0, min(3, int(idx)))

    def queue_prep(self, kind, amount):
        self.pending = [p for p in self.pending if p["kind"] != kind]
        self.pending.append({"kind": kind, "amount": amount})

    def apply_prep(self):
        self.batk_mult, self.btime, self.bgold, self.bdrop = 1.0, 0.0, 0.0, 0.0
        for p in self.pending:
            k, a = p["kind"], p["amount"]
            if k == "atk":
                self.batk_mult += a
            elif k == "time":
                self.btime += a
            elif k == "gold":
                self.bgold += a
            elif k == "drop":
                self.bdrop += a
        self.pending = []

    def reset_battle_buffs(self):
        self.combo = 0
        self.time_item = 0.0
        self.time_charges = 0
        self.easy_amt = 0
        self.easy_charges = 0
        self.power_next = False
        self.shield = False
        self.revive_used = False
        self.batk_mult = 1.0
        self.btime = 0.0
        self.bgold = 0.0
        self.bdrop = 0.0

    # ---------------- save ----------------
    def to_dict(self):
        return dict(self.__dict__)

    def from_dict(self, d):
        # --- migrate pre-v4.3 saves ---
        if "armor" in d and "gear1" not in d:
            d["gear1"] = d.get("armor") or "hoodie"
        if "charm1" in d and "acc1" not in d:
            d["acc1"] = d.get("charm1")
        if "charm2" in d and "acc2" not in d:
            d["acc2"] = d.get("charm2")
        for k, v in d.items():
            if hasattr(self, k):
                setattr(self, k, v)
        if not isinstance(self.inventory, dict):
            self.inventory = {}
        if not isinstance(self.pending, list):
            self.pending = []
        if not isinstance(self.stage_diff, dict):
            self.stage_diff = {}
        for s in ALL_SLOTS:
            v = getattr(self, s, None)
            if v is not None and v not in I.ITEMS:
                setattr(self, s, None)
        if not self.weapon:
            self.weapon = "pencil"
        self.hp = min(self.hp, self.max_hp)