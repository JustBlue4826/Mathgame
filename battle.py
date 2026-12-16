# ============================================================
# battle.py  --  FULL REPLACEMENT  (v4.6)
#   duel mechanic · auto-fitting problem box · zone waves
#   practice: any kind, levels 1-20, clock multiplier, no menu between Qs
# ============================================================
import random
import pygame
from settings import *
from assets import load_anim, load_image, font
from ui import (panel, bar, draw_text, wrap_text, wrap_center, wrap_lines,
                block_height, fit_text, draw_matrix, Button, TextInput,
                ChoiceRow, FloatText, MenuList, clicked, _register)
import problems
import entities
import materials as MAT
import items as I
from transitions import ease_in, ease_out

BOX = pygame.Rect(70, 316, SCREEN_W - 140, 214)
ANSWER_Y = 546
SOLO_X = 822
DUO_X = (712, 936)
PLAYER_ANCHOR = (252, 330)

OP_MULT = {"add": 1.00, "sub": 1.00, "mul": 1.35, "div": 1.35, "mix": 1.60}
UNTIMED = 24 * 3600.0          # practice "no limit" clock; still measures time


def practice_reward(correct, cfg):
    """
    Gold and XP for a practice session (cfg from problems.practice_cfg).
    Higher levels, heavier question types and tighter clocks pay more;
    an untimed session pays the least.
    """
    kind, tmul = cfg["kind"], cfg["tmul"]
    speed = max(0.5, min(3.0, 1.0 / tmul)) if tmul else 0.4
    rng = 1.0 + 0.18 * (max(1, int(cfg["diff"])) - 1)
    if kind in problems.DRILL_OP:
        weight = OP_MULT.get(problems.DRILL_OP[kind], 1.0)
    elif kind == problems.MIX:
        weight = OP_MULT["mix"]
    else:   # long-clock kinds are worth more per answer
        weight = max(1.0, min(4.5, (problems.time_for(kind, 5) / 18.0) ** 0.5))
    gold = int(correct * 1.5 * rng * speed * weight)
    xp = int(correct * 1.2 * rng * speed * weight)
    return max(1, gold), max(1, xp)


class Beam:
    def __init__(self, a, b, col, life=0.40, w0=18):
        self.a = (float(a[0]), float(a[1]))
        self.b = (float(b[0]), float(b[1]))
        self.col = tuple(col)[:3]
        self.t = 0.0
        self.life = life
        self.w0 = w0

    def update(self, dt):
        self.t += dt
        return self.t < self.life

    def draw(self, layer):
        p = max(0.0, min(1.0, self.t / self.life))
        k = (1.0 - p) ** 1.6
        w = max(1, int(self.w0 * k))
        a = int(250 * k)
        if a < 5:
            return
        if w > 3:
            pygame.draw.line(layer, self.col + (int(a * 0.30),),
                             self.a, self.b, w + 12)
            pygame.draw.line(layer, self.col + (int(a * 0.55),),
                             self.a, self.b, w + 5)
        pygame.draw.line(layer, self.col + (a,), self.a, self.b, w)
        pygame.draw.line(layer, (255, 255, 255, int(a * 0.85)),
                         self.a, self.b, max(1, w // 3))
        pygame.draw.circle(layer, (255, 255, 255, a),
                           (int(self.b[0]), int(self.b[1])), max(2, w // 2))


class Battle:
    def __init__(self, game, stage, diff_idx=1, custom=None):
        self.g = game
        self.stage = stage
        self.practice = bool(custom)
        self.custom = problems.practice_cfg(custom) if custom else None
        self.diff_idx = max(0, min(3, int(diff_idx)))
        self.D = DIFFS[self.diff_idx]

        plan = entities.build_waves(stage)
        self.waves = []
        for entry in plan:
            ids = entry if isinstance(entry, (list, tuple)) else [entry]
            grp = []
            for eid in ids:
                en = entities.make(eid)
                if not self.practice:
                    en.max_hp = max(8, int(en.max_hp * self.D["hp"]))
                    en.atk = max(1, int(en.atk * self.D["atk"]))
                    en.diff = max(1, min(problems.STAGE_MAXD,
                                         en.diff + self.D["doff"]))
                en.hp = en.max_hp
                grp.append(en)
            self.waves.append(grp)
        if self.practice:
            con = self.waves[0][0]
            con.max_hp = con.hp = self.custom["count"]
            con.dfn = 0
        self.wave = 0
        self.group = self.waves[0]
        self.target = 0

        self.bg = load_image("%s/%s.png" % (BG_DIR, stage.get("bg", "bg_default")),
                             (SCREEN_W, SCREEN_H), label=stage["name"],
                             color=(24, 26, 42))
        self.p_anim = load_anim(ENTITY_DIR, "player_idle", (170, 195), fps=6)
        self.fx_hit = load_anim(FX_DIR, "impact", (220, 220), fps=16, loop=False)
        self.fx_hit.done = True
        self._load_group_anims()

        self.inp = TextInput((SCREEN_W // 2 - 180, ANSWER_Y, 360, 58))
        self.choice = None
        self.floats = []
        self.beams = []
        self.fxlayer = pygame.Surface((SCREEN_W, SCREEN_H), pygame.SRCALPHA)
        self.shake = 0.0
        self.flash_screen = 0.0
        self.lock = 0.0

        self.phase = "intro"
        self.t, self.dur = 0.0, 1.1
        self.msg = ("%s boots up." % self.group[0].name if self.practice
                    else "%s appears!   [%s]" % (self._group_names(),
                                                 self.D["name"]))
        self.prob = None
        self.timer = self.limit = 1.0
        self.reveal = 0.0
        self.guard = False
        self.pending_move = None
        self.attacker = None
        self.item_menu = None
        self.result = None
        self.gold_won = self.xp_won = 0
        self.dmg_dealt = self.dmg_taken = 0
        self.drops = {}
        self.buttons = []
        self.asked = 0
        self.right_count = 0
        self.part_i = 0
        self.part_hits = 0
        # duel state
        self.duel_on = False
        self.rival_t = 0.0
        self.rival_ok = False
        self.rival_elapsed = 0.0
        self.rival_done = False

        self.g.player.reset_battle_buffs()
        if not self.practice:
            self.g.player.apply_prep()

    # ---------------- group helpers ----------------
    def _group_names(self):
        return " & ".join(e.name for e in self.group)

    def living(self):
        return [e for e in self.group if e.alive()]

    def enemy(self):
        if not self.group:
            return None
        if 0 <= self.target < len(self.group) and self.group[self.target].alive():
            return self.group[self.target]
        alive = self.living()
        if alive:
            self.target = self.group.index(alive[0])
            return alive[0]
        return self.group[0]

    def is_duel(self):
        en = self.enemy()
        return bool(en and getattr(en, "duel", False)) and not self.practice

    def cycle_target(self, d=1):
        alive = [i for i, e in enumerate(self.group) if e.alive()]
        if len(alive) < 2:
            return
        cur = alive.index(self.target) if self.target in alive else 0
        self.target = alive[(cur + d) % len(alive)]

    def _load_group_anims(self):
        n = len(self.group)
        self.anims, self.hurt, self.ex, self.etx = [], [], [], []
        for i, en in enumerate(self.group):
            sc = en.scale if n == 1 else (int(en.scale[0] * .80),
                                          int(en.scale[1] * .80))
            self.anims.append(load_anim(ENTITY_DIR, en.sprite + "_idle", sc,
                                        fps=en.fps))
            self.hurt.append(0.0)
            self.etx.append(SOLO_X if n == 1 else DUO_X[i])
            self.ex.append(SCREEN_W + 260 + i * 120)
        self.target = 0

    def set_phase(self, name, dur=0.0, msg=None):
        self.phase, self.t, self.dur = name, 0.0, dur
        if msg is not None:
            self.msg = msg

    def pop(self, text, x, y, col=WHITE, size=30):
        self.floats.append(FloatText(text, x, y, col, size))

    def beam_to_enemy(self, i):
        self.beams.append(Beam(PLAYER_ANCHOR, (self.etx[i], 190),
                               (96, 236, 255), life=0.40, w0=18))

    def beam_to_player(self, i):
        self.beams.append(Beam((self.etx[i], 190), PLAYER_ANCHOR,
                               (255, 72, 88), life=0.40, w0=18))

    def clock_for(self, seconds):
        if self.practice:
            tm = self.custom["tmul"]
            return max(1.5, seconds * tm) if tm else UNTIMED
        return max(2.0, seconds * self.g.time_scale * self.D["time"]
                   + self.g.player.time_bonus)

    def untimed(self):
        return self.practice and not self.custom["tmul"]

    def _difficulty(self, base):
        pl = self.g.player
        d = base - (pl.easy_amt if pl.easy_charges > 0 else 0)
        return max(1, min(problems.STAGE_MAXD, d))

    def is_volley(self):
        return bool(self.prob and self.prob.parts)

    # ---------------- problem setup ----------------
    def _new_problem(self, kind, diff, force_choice=False):
        pl = self.g.player
        if self.practice:
            self.prob = problems.make_practice(self.custom["kind"],
                                               self.custom["diff"])
        else:
            self.prob = problems.make(kind, self._difficulty(diff),
                                      force_choice=force_choice)
        p = self.prob
        self.part_i = self.part_hits = 0
        self.limit = self.clock_for(p.per_part if p.parts else p.time_limit)
        self.timer = self.limit
        self.reveal = p.flash["reveal"] if p.flash else 0.0
        self.inp.clear()
        self.choice = ChoiceRow(p.choices, ANSWER_Y) if p.mode == "choice" else None
        if pl.time_charges > 0:
            pl.time_charges -= 1
            if pl.time_charges == 0:
                pl.time_item = 0.0
        if pl.easy_charges > 0:
            pl.easy_charges -= 1
            if pl.easy_charges == 0:
                pl.easy_amt = 0

    def start_attack(self):
        en = self.enemy()
        self._new_problem(problems.pick_kind(en.kinds), en.diff,
                          force_choice=en.force_choice)
        self.asked += 1
        if self.is_duel():
            self.duel_on = True
            self.rival_done = False
            self.rival_elapsed = 0.0
            self.rival_t = self.limit * random.uniform(0.42, 0.90)
            self.rival_ok = random.random() < min(0.88, 0.58 + 0.025 * en.diff)
            self.set_phase("solve", msg="Same problem. Fastest correct answer "
                                        "lands the blow.")
            return
        self.duel_on = False
        head = ("Question %d of %d." % (self.asked, self.custom["count"])
                if self.practice else "Solve it. Faster = harder hit.")
        self.set_phase("solve", msg=head)

    def start_defend(self):
        mv = self.pending_move
        src = self.attacker or self.enemy()
        self._new_problem(mv["kind"], mv.get("diff", src.diff),
                          force_choice=src.force_choice)
        base = self.prob.per_part if self.prob.parts else self.prob.time_limit
        self.limit = self.clock_for(base) * 0.85 + (2.0 if self.guard else 0.0)
        self.timer = self.limit
        self.set_phase("defend", msg="Answer to dodge!")

    # ---------------- submission ----------------
    def submit(self, correct=None, timed_out=False, chosen=None):
        if self.is_volley():
            self._submit_volley(timed_out)
            return
        p = self.prob
        elapsed = max(0.0, self.limit - self.timer)
        if correct is None:
            if timed_out:
                correct = False
            elif p.mode == "choice":
                correct = p.check_choice(chosen)
            else:
                correct = p.check(self.inp.text)
        if self.choice is not None and chosen is not None:
            self.choice.locked = (chosen, correct)
        self.g.records.log_problem(p.kind, correct, elapsed)
        frac = max(0.0, self.timer / self.limit) if self.limit else 0.0
        if self.duel_on:
            self._resolve_duel_player(correct, frac, p)
        elif self.phase == "solve":
            self._resolve_attack(correct, frac, p)
        else:
            self._resolve_defend(correct, frac, p)

    def _submit_volley(self, timed_out=False):
        p = self.prob
        part = p.parts[self.part_i]
        elapsed = max(0.0, self.limit - self.timer)
        v = problems.parse_num(self.inp.text)
        ok = (not timed_out) and v is not None and abs(v - part["answer"]) < 1e-6
        self.g.records.log_problem("volley", ok, elapsed)
        if ok:
            self.part_hits += 1
            self.inp.right()
            self.pop("+", SCREEN_W // 2 + 150, ANSWER_Y - 10, GOOD, 22)
        else:
            self.inp.wrong()
            self.pop(str(part["answer"]), SCREEN_W // 2 + 150, ANSWER_Y - 10,
                     BAD, 20)
        self.part_i += 1
        self.inp.clear()
        if self.part_i < len(p.parts):
            self.timer = self.limit
            return
        ratio = self.part_hits / float(len(p.parts))
        lbl = "%d/%d" % (self.part_hits, len(p.parts))
        if self.phase == "solve":
            self._resolve_attack(ratio > 0, ratio * 0.85, p, power=ratio,
                                 label=lbl + " landed")
        else:
            self._resolve_defend(ratio >= 0.5, ratio, p,
                                 dmg_mult=max(0.0, 1.0 - 0.85 * ratio),
                                 label=lbl + " blocked")

    # ---------------- damage maths ----------------
    def _player_damage(self, frac, p, power=1.0):
        pl = self.g.player
        en = self.enemy()
        spd = 0.82 + 0.48 * frac
        combo = 1.0 + (0.05 + pl.combo_bonus) * min(pl.combo, 10)
        base = pl.atk * random.uniform(0.94, 1.08)
        dmg = base * spd * combo * (1 + 0.05 * p.difficulty) * power - en.dfn
        cc = 0.04 + 0.18 * frac + pl.crit_bonus
        crit = random.random() < cc
        if crit:
            dmg *= 1.55
        if pl.power_next:
            dmg *= 2.0
            pl.power_next = False
        return max(1, int(dmg)), crit

    # ---------------- resolution ----------------
    def _resolve_attack(self, correct, frac, p, power=1.0, label=None):
        pl = self.g.player
        en = self.enemy()
        ti = self.group.index(en)
        if correct:
            self.right_count += 1
            self.inp.right()
            pl.combo += 1
            self.g.records.best_combo = max(self.g.records.best_combo, pl.combo)
            if self.practice:
                dmg, crit = 1, False
            else:
                dmg, crit = self._player_damage(frac, p, power)
            en.hp = max(0, en.hp - dmg)
            self.dmg_dealt += dmg
            self.g.records.damage_dealt += dmg
            self.hurt[ti] = 0.45
            self.shake = 0.30 if crit else 0.16
            self.beam_to_enemy(ti)
            self.fx_hit.reset()
            self.fx_hit.done = False
            self.pop("CRIT %d!" % dmg if crit else str(dmg), self.etx[ti], 210,
                     ACCENT if crit else WHITE, 40 if crit else 34)
            if pl.combo > 1:
                self.pop("x%d combo" % pl.combo, self.etx[ti], 272, ACCENT2, 20)
            msg = ("Correct.   %d / %d so far." % (self.right_count, self.asked)
                   if self.practice
                   else "Direct hit on %s!  %d damage." % (en.name, dmg))
            if label:
                msg = "%s   -   %s" % (label, msg)
        else:
            self.inp.wrong()
            pl.combo = 0
            self.pop("MISS", self.etx[ti], 230, BAD, 32)
            msg = label or ("Missed.  Answer was  %s" % p.answer_text())
            if self.practice:
                pl.hp = max(1, pl.hp - 3)
                msg = "Wrong.  Answer was  %s" % p.answer_text()
        self.set_phase("resolve", 1.25, msg)

    # ---------------- the duel ----------------
    def _resolve_duel_player(self, correct, frac, p):
        """The player finished first."""
        pl = self.g.player
        en = self.enemy()
        ti = self.group.index(en)
        self.duel_on = False
        if correct:
            self.right_count += 1
            self.inp.right()
            pl.combo += 1
            self.g.records.best_combo = max(self.g.records.best_combo, pl.combo)
            dmg, crit = self._player_damage(frac, p)
            en.hp = max(0, en.hp - dmg)
            self.dmg_dealt += dmg
            self.g.records.damage_dealt += dmg
            self.hurt[ti] = 0.45
            self.shake = 0.30 if crit else 0.16
            self.beam_to_enemy(ti)
            self.fx_hit.reset()
            self.fx_hit.done = False
            self.pop("CRIT %d!" % dmg if crit else str(dmg), self.etx[ti], 210,
                     ACCENT if crit else WHITE, 40 if crit else 34)
            self.set_phase("resolve", 1.35,
                           "You answered first.   %d damage to %s."
                           % (dmg, en.name))
            return
        # wrong: the player hurts themselves for half
        self.inp.wrong()
        pl.combo = 0
        dmg, _ = self._player_damage(frac, p)
        self_hit = max(1, int(dmg * 0.5) - int(pl.dfn * 0.25))
        if pl.shield:
            pl.shield, self_hit = False, 0
        if self_hit >= pl.hp and pl.has_revive:
            pl.revive_used = True
            self_hit = pl.hp - 1
        pl.hp = max(0, pl.hp - self_hit)
        self.dmg_taken += self_hit
        self.g.records.damage_taken += self_hit
        self.shake = 0.28
        self.flash_screen = 0.22
        self.pop("-%d" % self_hit, PLAYER_ANCHOR[0] + 40, 300, BAD, 34)
        self.set_phase("resolve", 1.35,
                       "Wrong, and you committed to it.  %d damage to "
                       "yourself.\nThe answer was  %s."
                       % (self_hit, p.answer_text()))

    def _rival_resolves(self):
        """The dweller finished first."""
        pl = self.g.player
        en = self.enemy()
        ti = self.group.index(en)
        self.duel_on = False
        self.rival_done = True
        mv = random.choice(en.moves)
        raw = mv["dmg"] * self.D["atk"] + en.atk * 0.5
        self.g.records.log_problem(self.prob.kind, False,
                                  max(0.0, self.limit - self.timer))
        if self.rival_ok:
            taken = max(0, int(raw - pl.dfn * 0.45))
            if pl.shield and taken > 0:
                pl.shield, taken = False, 0
            if taken >= pl.hp and pl.has_revive:
                pl.revive_used = True
                taken = pl.hp - 1
                self.pop("REVIVE", PLAYER_ANCHOR[0] + 40, 300, ACCENT, 34)
            pl.hp = max(0, pl.hp - taken)
            pl.combo = 0
            self.dmg_taken += taken
            self.g.records.damage_taken += taken
            self.beam_to_player(ti)
            self.shake = 0.28
            self.flash_screen = 0.25
            self.pop("-%d" % taken, PLAYER_ANCHOR[0] + 40, 300, BAD, 34)
            self.set_phase("dmg", 1.35,
                           "%s answered first, and answered correctly.\n"
                           "%s uses %s.   %d damage."
                           % (en.name, en.name, mv["name"], taken))
            return
        # the rival was wrong - it hurts itself for half
        self_hit = max(1, int(raw * 0.5))
        en.hp = max(0, en.hp - self_hit)
        self.dmg_dealt += self_hit
        self.g.records.damage_dealt += self_hit
        self.hurt[ti] = 0.45
        self.shake = 0.20
        self.pop(str(self_hit), self.etx[ti], 210, ACCENT2, 32)
        self.set_phase("dmg", 1.35,
                       "%s answered first - and got it wrong.\n"
                       "It takes %d damage from its own certainty."
                       % (en.name, self_hit))

    def _resolve_defend(self, correct, frac, p, dmg_mult=None, label=None):
        pl = self.g.player
        mv = self.pending_move
        src = self.attacker or self.enemy()
        si = self.group.index(src) if src in self.group else 0
        raw = mv["dmg"] * self.D["atk"] + src.atk * 0.5
        if dmg_mult is not None:
            taken, verb = raw * dmg_mult, (label or "Partially blocked.")
        elif correct:
            self.inp.right()
            taken = raw * max(0.0, 0.40 - 0.38 * frac)
            verb = "Dodged cleanly!" if taken < 1 else "Grazed."
        else:
            self.inp.wrong()
            taken = raw
            verb = "Hit!  Answer was  %s" % p.answer_text()
        if self.guard:
            taken *= 0.5
        taken = max(0, int(taken - pl.dfn * 0.45))
        if pl.shield and taken > 0:
            pl.shield, taken = False, 0
            verb = "Paper Ward absorbed it!"
        self.guard = False
        if taken >= pl.hp and pl.has_revive:
            pl.revive_used = True
            taken = pl.hp - 1
            verb = "Phoenix flares - you survive on 1 HP!"
            self.pop("REVIVE", PLAYER_ANCHOR[0] + 40, 300, ACCENT, 34)
        pl.hp = max(0, pl.hp - taken)
        self.dmg_taken += taken
        self.g.records.damage_taken += taken
        if taken > 0:
            self.beam_to_player(si)
            self.shake = 0.28
            self.flash_screen = 0.25
            self.pop("-%d" % taken, PLAYER_ANCHOR[0] + 40, 300, BAD, 34)
        else:
            self.pop("0", PLAYER_ANCHOR[0] + 40, 300, GOOD, 30)
        self.set_phase("dmg", 1.25, verb)

    # ---------------- flow ----------------
    def _roll_drops(self):
        if self.practice:
            return
        idx = entities.stage_index(self.stage["id"])
        d = MAT.roll_drops(self.stage.get("drops", []), idx, self.diff_idx,
                           total_stages=len(entities.STAGES),
                           drop_bonus=self.g.player.drop_bonus)
        for mid, q in d.items():
            self.drops[mid] = self.drops.get(mid, 0) + q
        for en in self.group:
            for mid, chance in getattr(en, "rare_drops", []):
                if random.random() < chance:
                    self.drops[mid] = self.drops.get(mid, 0) + 1

    def advance(self):
        pl = self.g.player
        for en in self.group:
            if not en.alive() and not getattr(en, "_counted", False):
                en._counted = True
                self.gold_won += en.gold
                self.xp_won += en.xp
        if not self.living():
            self._roll_drops()
            self.wave += 1
            if self.wave >= len(self.waves):
                self.result = "win"
                self.set_phase("win", 2.2, "Stage cleared!")
            else:
                self.group = self.waves[self.wave]
                self._load_group_anims()
                self.set_phase("intro", 1.1,
                               "%s steps forward!" % self._group_names())
            return
        if pl.hp <= 0:
            self.result = "lose"
            self.set_phase("lose", 2.2, "You black out...")
            return
        if self.practice:
            # drills flow straight on: no menu between questions
            if self.asked >= self.custom["count"]:
                self.result = "win"
                self.set_phase("win", 1.6, "Session complete.")
            else:
                self.start_attack()
            return
        if not self.group[self.target].alive():
            alive = self.living()
            self.target = self.group.index(alive[0])
        self.set_phase("menu", msg="Your move.")

    def enemy_turn(self):
        alive = self.living()
        if not alive:
            self.advance()
            return
        self.attacker = random.choice(alive)
        self.pending_move = random.choice(self.attacker.moves)
        self.set_phase("tele", 1.0, "%s uses %s!"
                       % (self.attacker.name, self.pending_move["name"]))

    # ---------------- items ----------------
    def open_items(self):
        pl = self.g.player
        rows = []
        for iid in pl.consumables("battle"):
            it = I.get(iid)
            rows.append({"label": "%s   x%d" % (it["name"], pl.count(iid)),
                         "note": it["desc"][:40],
                         "action": (lambda i=iid: self.use_item(i))})
        rows.append({"label": "< Back", "action": self.close_items})
        self.item_menu = MenuList(rows, SCREEN_W // 2 - 320, 140, w=640, h=44,
                                  gap=8, size=18, view_h=360)

    def close_items(self):
        self.item_menu = None

    def use_item(self, iid):
        pl = self.g.player
        it = I.get(iid)
        if not pl.remove_item(iid):
            return
        self.close_items()
        ef = it.get("effect", {})
        if ef.get("heal"):
            got = pl.heal(ef["heal"])
            self.pop("+%d HP" % got, PLAYER_ANCHOR[0] + 40, 300, GOOD, 32)
            self.set_phase("resolve", 0.95,
                           "Used %s. Recovered %d HP." % (it["name"], got))
        elif ef.get("fullheal"):
            got = pl.heal(pl.max_hp)
            self.pop("+%d HP" % got, PLAYER_ANCHOR[0] + 40, 300, GOOD, 32)
            self.set_phase("resolve", 0.95, "Fully restored.")
        elif ef.get("time"):
            pl.time_item = ef["time"]
            pl.time_charges = ef.get("charges", 3)
            self.set_phase("resolve", 0.95, "Hourglass: +%.0fs for %d problems."
                           % (ef["time"], pl.time_charges))
        elif ef.get("easy"):
            pl.easy_amt = ef["easy"]
            pl.easy_charges = ef.get("charges", 3)
            self.set_phase("resolve", 0.95,
                           "Clarity: next %d problems are easier." % pl.easy_charges)
        elif ef.get("power"):
            pl.power_next = True
            self.set_phase("resolve", 0.95, "Lucky Chalk: next hit is doubled.")
        elif ef.get("shield"):
            pl.shield = True
            self.set_phase("resolve", 0.95, "Paper Ward raised.")
        elif ef.get("combo"):
            pl.combo = max(pl.combo, ef["combo"])
            self.set_phase("resolve", 0.95,
                           "Adrenaline! Combo set to x%d." % pl.combo)
        elif ef.get("skip"):
            en = self.enemy()
            self._new_problem(problems.pick_kind(en.kinds), en.diff)
            self.limit = self.timer = 1.0
            self.phase = "solve"
            self.duel_on = False
            if self.is_volley():
                self.part_hits = self.part_i = len(self.prob.parts)
                self._resolve_attack(True, 0.85, self.prob, 1.0,
                                     "Eraser: perfect volley")
            else:
                self.submit(correct=True)

    def flee(self):
        if self.practice or random.random() < 0.55:
            self.result = "fled"
            self.set_phase("lose", 1.3, "You step away.")
        else:
            self.set_phase("resolve", 0.95, "Couldn't escape!")

    # ---------------- events ----------------
    def handle(self, e):
        if self.item_menu:
            if e.type == pygame.KEYDOWN and e.key == pygame.K_ESCAPE:
                self.close_items()
            else:
                self.item_menu.handle(e)
            return
        if (self.practice and e.type == pygame.KEYDOWN
                and e.key == pygame.K_ESCAPE
                and self.phase not in ("win", "lose")):
            self.flee()                      # end the drill early
            return
        if e.type == pygame.KEYDOWN and e.key == pygame.K_TAB:
            self.cycle_target(1)
            return
        if e.type == pygame.MOUSEBUTTONUP and e.button == 1 and len(self.group) > 1:
            for i, en in enumerate(self.group):
                if en.alive() and clicked("etarget%d" % i, e):
                    self.target = i
                    return
        if self.phase == "menu":
            if e.type == pygame.KEYDOWN:
                if e.key in (pygame.K_1, pygame.K_a):
                    self.start_attack()
                elif e.key in (pygame.K_2, pygame.K_i):
                    self.open_items()
                elif e.key in (pygame.K_3, pygame.K_g):
                    if self.is_duel():
                        return
                    self.guard = True
                    self.set_phase("resolve", 0.75,
                                   "You brace. (+2s to dodge, half damage)")
                elif e.key in (pygame.K_4, pygame.K_f, pygame.K_ESCAPE):
                    self.flee()
            elif e.type == pygame.MOUSEBUTTONUP and e.button == 1:
                for b in self.buttons:
                    if b.clicked(e):
                        if b.name == "atkbtn":
                            self.start_attack()
                        elif b.name == "itemsbtn":
                            self.open_items()
                        elif b.name == "guardbtn":
                            self.guard = True
                            self.set_phase("resolve", 0.75,
                                           "You brace. (+2s to dodge, "
                                           "half damage)")
                        else:
                            self.flee()
                        break
        elif self.phase in ("solve", "defend"):
            if self.reveal > 0 or self.lock > 0:
                return
            if self.choice is not None:
                pick = self.choice.handle(e)
                if pick is not None:
                    self.lock = 0.45
                    self.submit(chosen=pick)
            else:
                if self.inp.handle(e) == "submit":
                    self.submit()

    # ---------------- update ----------------
    def update(self, dt):
        self.t += dt
        self.lock = max(0.0, self.lock - dt)
        self.shake = max(0.0, self.shake - dt)
        self.flash_screen = max(0.0, self.flash_screen - dt)
        self.p_anim.update(dt)
        self.fx_hit.update(dt)
        self.inp.update(dt)
        if self.item_menu:
            self.item_menu.update(dt)
        for i in range(len(self.group)):
            self.anims[i].update(dt)
            self.hurt[i] = max(0.0, self.hurt[i] - dt)
            self.ex[i] += (self.etx[i] - self.ex[i]) * min(1.0, dt * 6)
        self.floats = [f for f in self.floats if f.update(dt)]
        self.beams = [b for b in self.beams if b.update(dt)]

        if self.phase == "intro" and self.t >= self.dur:
            if self.practice:
                self.start_attack()
            else:
                self.set_phase("menu", msg="Your move.")
        elif self.phase in ("solve", "defend"):
            if self.reveal > 0:
                self.reveal -= dt
            elif self.lock <= 0:
                self.timer -= dt
                if self.duel_on and not self.rival_done:
                    self.rival_elapsed += dt
                    if self.rival_elapsed >= self.rival_t:
                        self._rival_resolves()
                        return None
                if self.timer <= 0:
                    self.timer = 0
                    self.submit(timed_out=True)
        elif self.phase == "resolve" and self.t >= self.dur:
            if not self.living():
                self.advance()
            elif self.practice or self.is_duel():
                self.advance()
            else:
                self.enemy_turn()
        elif self.phase == "tele" and self.t >= self.dur:
            self.start_defend()
        elif self.phase == "dmg" and self.t >= self.dur:
            self.advance()
        elif self.phase in ("win", "lose") and self.t >= self.dur:
            return "done"
        return None

    # ---------------- draw ----------------
    def draw(self, s):
        ox = oy = 0
        if self.shake > 0:
            ox = int(random.uniform(-9, 9) * (self.shake / 0.3))
            oy = int(random.uniform(-6, 6) * (self.shake / 0.3))
        s.blit(self.bg, (ox, oy))
        s.blit(self.p_anim.image(), (150 + ox, 250 + oy))

        multi = len(self.group) > 1
        for i, en in enumerate(self.group):
            im = self.anims[i].image()
            r = im.get_rect(center=(int(self.ex[i]) + ox, 190 + oy))
            if en.alive() and multi:
                _register("etarget%d" % i, r)
            if not en.alive():
                gone = im.copy()
                gone.set_alpha(55)
                s.blit(gone, r)
            elif self.hurt[i] > 0 and int(self.hurt[i] * 24) % 2 == 0:
                t = im.copy()
                t.fill((255, 120, 120, 0), special_flags=pygame.BLEND_RGB_ADD)
                s.blit(t, r)
            else:
                s.blit(im, r)
            if not self.fx_hit.done and i == self.target:
                f = self.fx_hit.image()
                s.blit(f, f.get_rect(center=r.center))
            npr = pygame.Rect(0, 0, 300 if multi else 320, 58)
            npr.center = (int(self.ex[i]), 56)
            sel = (i == self.target and en.alive())
            panel(s, npr, (22, 24, 38), ACCENT if (sel and multi) else LINE,
                  width=3 if (sel and multi) else 2)
            fit_text(s, en.name if en.alive() else "%s - down" % en.name,
                     npr.centerx, npr.y + 16, npr.w - 24, 17 if multi else 19,
                     WHITE if en.alive() else DIM, center=True)
            bar(s, (npr.x + 16, npr.y + 32, npr.w - 32, 12),
                en.hp / max(1, en.max_hp), EN_HP_FG)
            if sel and multi:
                draw_text(s, "v", npr.centerx, npr.bottom + 12, 20, ACCENT,
                          center=True)

        if self.beams:
            self.fxlayer.fill((0, 0, 0, 0))
            for b in self.beams:
                b.draw(self.fxlayer)
            s.blit(self.fxlayer, (0, 0))

        if len(self.waves) > 1:
            draw_text(s, "Wave %d/%d" % (self.wave + 1, len(self.waves)),
                      SCREEN_W - 26, 22, 15, ACCENT2, right=True)
        if multi:
            draw_text(s, "TAB or click to switch target", SCREEN_W - 26, 44, 13,
                      GREY, right=True)

        pl = self.g.player
        panel(s, (26, 24, 320, 88), (22, 24, 38), LINE)
        draw_text(s, "%s   Lv.%d" % (pl.name, pl.level), 44, 40, 19, WHITE,
                  midleft=True)
        draw_text(s, "%d / %d" % (pl.hp, pl.max_hp), 330, 42, 16, WHITE,
                  right=True)
        bar(s, (44, 60, 286, 14), pl.hp / max(1, pl.max_hp), HP_FG)
        draw_text(s, "ATK %d    DEF %d" % (pl.atk, pl.dfn), 44, 88, 14, GREY,
                  midleft=True)
        draw_text(s, "PRACTICE" if self.practice else self.D["name"], 330, 88,
                  14, ACCENT2 if self.practice else self.D["col"], right=True)
        if pl.combo > 1:
            draw_text(s, "COMBO x%d" % pl.combo, 330, 66, 16, ACCENT, right=True)
        tags = []
        if pl.shield:
            tags.append("WARD")
        if pl.power_next:
            tags.append("CHALK")
        if pl.time_charges:
            tags.append("+%.0fs x%d" % (pl.time_item, pl.time_charges))
        if pl.easy_charges:
            tags.append("CLARITY x%d" % pl.easy_charges)
        if pl.has_revive:
            tags.append("PHOENIX")
        if tags:
            draw_text(s, "   ".join(tags), 26, 128, 15, ACCENT2, midleft=True)

        panel(s, BOX, (16, 18, 28), ACCENT2, radius=12, width=3)
        if self.phase in ("solve", "defend"):
            self._draw_problem(s)
        else:
            wrap_text(s, self.msg, BOX.x + 28, BOX.y + 24, BOX.w - 56, 21,
                      WHITE, max_lines=3, max_y=BOX.y + 110)
            if self.phase == "intro":
                q = self.group[0].quip
                if q:
                    wrap_text(s, q, BOX.x + 28, BOX.y + 114, BOX.w - 56, 16,
                              GREY, max_lines=3, max_y=BOX.bottom - 12)
            if self.phase == "menu":
                self._draw_actions(s)

        for f in self.floats:
            f.draw(s)
        self._draw_wave_banner(s)

        if self.item_menu:
            veil = pygame.Surface((SCREEN_W, SCREEN_H), pygame.SRCALPHA)
            veil.fill((0, 0, 0, 180))
            s.blit(veil, (0, 0))
            draw_text(s, "ITEMS", SCREEN_W // 2, 108, 26, ACCENT, center=True)
            self.item_menu.draw(s)
            draw_text(s, "Esc to cancel", SCREEN_W // 2, SCREEN_H - 36, 16,
                      GREY, center=True)

        if self.flash_screen > 0:
            v = pygame.Surface((SCREEN_W, SCREEN_H), pygame.SRCALPHA)
            v.fill((255, 60, 80, int(90 * (self.flash_screen / 0.25))))
            s.blit(v, (0, 0))

        if self.phase in ("win", "lose"):
            self._draw_outcome(s)

    # ---- in-battle transitions ----------------------------------
    def _draw_wave_banner(self, s):
        """A band sweeps across while the next wave steps forward."""
        if self.phase != "intro" or self.wave == 0 or self.practice:
            return
        p = self.t / max(0.01, self.dur)
        if p < 0.22:
            x = SCREEN_W * (1 - ease_out(p / 0.22))
        elif p > 0.78:
            x = -SCREEN_W * ease_in((p - 0.78) / 0.22)
        else:
            x = 0
        last = self.wave == len(self.waves) - 1
        col = WARN if last else ACCENT2
        band = pygame.Rect(int(x), 232, SCREEN_W, 66)
        veil = pygame.Surface(band.size, pygame.SRCALPHA)
        veil.fill((10, 11, 18, 215))
        s.blit(veil, band)
        pygame.draw.line(s, col, band.topleft, band.topright, 2)
        pygame.draw.line(s, col, band.bottomleft, band.bottomright, 2)
        draw_text(s, "FINAL WAVE" if last else "WAVE %d / %d"
                  % (self.wave + 1, len(self.waves)), band.centerx,
                  band.centery - 11, 26, col, center=True, bold=True)
        fit_text(s, self._group_names(), band.centerx, band.centery + 18,
                 SCREEN_W - 120, 15, WHITE, center=True)

    def _draw_outcome(self, s):
        """VICTORY / DEFEAT: the veil fades up and the word settles in."""
        k = ease_out(self.t / 0.35)
        v = pygame.Surface((SCREEN_W, SCREEN_H), pygame.SRCALPHA)
        v.fill((0, 0, 0, int(155 * k)))
        s.blit(v, (0, 0))
        big = {"win": "VICTORY", "fled": "ESCAPED"}.get(self.result, "DEFEAT")
        col = {"win": GOOD, "fled": ACCENT2}.get(self.result, BAD)
        if self.practice:
            big = "SESSION OVER" if self.result == "win" else "STOPPED"
            col = ACCENT2
        # rendered once, then scaled: animating the font size would load
        # the big font at dozens of sizes
        img = font(62, True).render(big, True, col)
        sc = 1.45 - 0.45 * k
        img = pygame.transform.smoothscale(
            img, (int(img.get_width() * sc), int(img.get_height() * sc)))
        img.set_alpha(int(255 * min(1.0, self.t / 0.18)))
        s.blit(img, img.get_rect(center=(SCREEN_W // 2, SCREEN_H // 2)))
        w = int(SCREEN_W * 0.5 * k)
        if w > 4:
            y = SCREEN_H // 2 + 46
            pygame.draw.line(s, col, (SCREEN_W // 2 - w // 2, y),
                             (SCREEN_W // 2 + w // 2, y), 2)

    # ---------------- the auto-fitting problem box ----------------
    def _draw_problem(self, s):
        p = self.prob
        head = "ATTACK" if self.phase == "solve" else "DODGE"
        hc = ACCENT if self.phase == "solve" else BAD
        if self.duel_on:
            head, hc = "DUEL", DUEL_COL
        tail = problems.KIND_LABEL.get(p.kind, p.kind)
        if self.phase == "solve" and len(self.group) > 1:
            tail += "    ->  %s" % self.enemy().name
        draw_text(s, "%s   -   %s" % (head, tail), BOX.x + 28, BOX.y + 18, 15,
                  hc, midleft=True, max_w=BOX.w - 260)
        if p.hint:
            draw_text(s, p.hint, BOX.right - 28, BOX.y + 18, 14, WARN,
                      right=True, max_w=210)

        if self.reveal > 0:
            draw_text(s, p.flash["text"], SCREEN_W // 2, BOX.y + 86, 48,
                      ACCENT2, center=True, bold=True)
            draw_text(s, "memorise...", SCREEN_W // 2, BOX.y + 140, 16, GREY,
                      center=True)
            return

        top = BOX.y + 40
        bottom = BOX.bottom - (54 if self.duel_on else 40)
        width = BOX.w - 90
        cx = SCREEN_W // 2

        if self.is_volley():
            n = len(p.parts)
            draw_text(s, "VOLLEY   %d of %d" % (self.part_i + 1, n), cx,
                      top + 4, 16, ACCENT2, center=True)
            pw, pg = 22, 8
            x0 = cx - (n * pw + (n - 1) * pg) // 2
            for i in range(n):
                r = pygame.Rect(x0 + i * (pw + pg), top + 24, pw, 8)
                c = (GOOD if i < self.part_hits else BAD) if i < self.part_i \
                    else (ACCENT if i == self.part_i else (48, 52, 70))
                pygame.draw.rect(s, c, r, border_radius=4)
            draw_text(s, p.parts[self.part_i]["prompt"], cx, top + 74, 40,
                      WHITE, center=True, bold=True)
        else:
            mat_h = 0
            if p.matrices:
                nm = len(p.matrices)
                rows_max = max(len(m["rows"]) for m in p.matrices)
                msz = 21 if nm == 1 else (19 if rows_max <= 2 else 16)
                if rows_max >= 3:
                    msz = min(msz, 16)
                mat_h = rows_max * (msz + 10) + 26
                slot = BOX.w // (nm + 1)
                for i, m in enumerate(p.matrices):
                    draw_matrix(s, BOX.x + slot * (i + 1), top + mat_h // 2,
                                m["rows"], size=msz, name=m["name"])
            self._fit_text_block(s, p, cx, top + mat_h, bottom, width)

        # ---- clocks ----
        if self.untimed():
            spent = max(0.0, self.limit - self.timer)
            tt = ("%.0fm %02.0fs" % (spent // 60, spent % 60)
                  if spent >= 60 else "%.0fs" % spent)
            draw_text(s, "no time limit    %s" % tt, BOX.right - 28,
                      BOX.bottom - 24, 15, ACCENT2, right=True)
        else:
            frac = self.timer / self.limit if self.limit else 0
            col = GOOD if frac > 0.5 else (WARN if frac > 0.22 else BAD)
            by = BOX.bottom - 30
            if self.duel_on:
                by = BOX.bottom - 44
                rf = 1.0 - max(0.0, min(1.0, self.rival_elapsed /
                                        max(0.01, self.rival_t)))
                bar(s, (BOX.x + 28, BOX.bottom - 24, BOX.w - 56, 10), rf,
                    DUEL_COL)
                draw_text(s, "%s is solving it too" % self.enemy().name,
                          BOX.x + 28, BOX.bottom - 38, 12, DUEL_COL,
                          midleft=True, max_w=BOX.w - 200)
            bar(s, (BOX.x + 28, by, BOX.w - 56, 14), frac, col)
            tt = ("%.0fm %02.0fs" % (self.timer // 60, self.timer % 60)
                  if self.timer >= 60 else "%.1fs" % self.timer)
            draw_text(s, tt, BOX.right - 28, by - 14, 16, col, right=True)

        tail = "   -   Esc ends the drill" if self.practice else ""
        if self.choice is not None:
            self.choice.draw(s)
            draw_text(s, "press 1-%d  or click%s" % (len(p.choices), tail), cx,
                      SCREEN_H - 16, 14, GREY, center=True)
        else:
            self.inp.draw(s)
            hint = ("type answer   -   Enter submits"
                    if not p.decimals
                    else "answer is NOT whole   -   2 decimal places")
            draw_text(s, hint + tail, cx, SCREEN_H - 16, 14,
                      WARN if p.decimals else GREY, center=True)

    def _fit_text_block(self, s, p, cx, top, bottom, width):
        """
        Shrink the prompt and its hint lines until the whole block fits
        between top and bottom. Nothing can overflow the box.
        """
        avail = max(40, bottom - top)
        rows = [(str(p.prompt), 28, WHITE, True, 8)]
        for ln in p.lines[:6]:
            rows.append((ln, 18, ACCENT2, False, 3))
        scale = 1.0
        for _ in range(12):
            total = 0
            for txt, sz, _c, bold, pad in rows:
                total += block_height(txt, width, max(11, int(sz * scale)),
                                      gap=4, bold=bold) + pad
            if total <= avail:
                break
            scale *= 0.90
        y = top + max(0, (avail - self._measure(rows, width, scale)) // 2)
        for txt, sz, col, bold, pad in rows:
            y = wrap_center(s, txt, cx, y, width, max(11, int(sz * scale)),
                            col, gap=4, bold=bold)
            y += pad

    @staticmethod
    def _measure(rows, width, scale):
        total = 0
        for txt, sz, _c, bold, pad in rows:
            total += block_height(txt, width, max(11, int(sz * scale)),
                                  gap=4, bold=bold) + pad
        return total

    def _draw_actions(self, s):
        pl = self.g.player
        duel = self.is_duel()
        rows = [("atkbtn", "1  ANSWER" if (self.practice or duel) else "1  ATTACK",
                 True),
                ("itemsbtn", "2  ITEMS", len(pl.consumables("battle")) > 0),
                ("guardbtn", "3  GUARD", not self.practice and not duel),
                ("fleebtn", "4  QUIT" if self.practice else "4  FLEE", True)]
        imgs = {"atkbtn": "btn_attack", "itemsbtn": "btn_items",
                "guardbtn": "btn_guard", "fleebtn": "btn_flee"}
        self.buttons = []
        w, h, gap = 218, 54, 16
        total = len(rows) * w + (len(rows) - 1) * gap
        x0 = (SCREEN_W - total) // 2
        for k, (name, text, en) in enumerate(rows):
            b = Button(name, x0 + k * (w + gap), SCREEN_H - 78, w, h, text,
                       enabled=en, size=19, img=imgs[name])
            b.draw(s)
            self.buttons.append(b)