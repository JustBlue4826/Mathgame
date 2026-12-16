# ============================================================
# scenes.py  --  COMPLETE FILE  (v4.6)
#   every patch from v3.0 through v4.2 folded in
#   v4.6: dropdown-driven practice setup
# ============================================================
import math
import pygame
from settings import *
from assets import load_image, load_anim, icon, font
from ui import (panel, bar, vgrad, shadow, scrollbar, draw_text, wrap_text,
                text_height, fit_text, elide, row_split, draw_matrix,
                MenuList, Tabs, Button, TextInput, ScrollPanel, Toast,
                Dropdown, item_card, draw_stars, drawui, checkmousepos,
                clicked)
from player import (Player, GEAR_SLOTS, ACC_SLOTS, ALL_SLOTS, SLOT_LABEL,
                    SLOT_TYPE)
from records import Records, save_game, wipe_save
from problems import KINDS, KIND_LABEL, KIND_BLURB, ARITH_HI
import problems
import items as I
import materials as MAT
import crafting as CR
import entities
import fx
from battle import Battle, practice_reward

class Scene:
    def handle(self, e):
        pass

    def update(self, dt):
        pass

    def draw(self, s):
        pass


def backdrop(s, title=None, sub=None, off=(0, 0)):
    ox, oy = off
    vgrad(s, (0, 0, SCREEN_W, SCREEN_H), (18, 19, 30), (10, 11, 18))
    for i in range(-2, SCREEN_W // 46 + 3):
        x = i * 46 + ox * 0.5
        pygame.draw.line(s, (22, 24, 36), (x, 0), (x - 200, SCREEN_H), 1)
    if title:
        draw_text(s, title, PAD + ox * 0.3, 26 + oy * 0.3, 27, ACCENT, bold=True)
    if sub:
        draw_text(s, sub, PAD + ox * 0.3, 60 + oy * 0.3, 15, GREY)


def gold_chip(s, x, y, amount):
    r = pygame.Rect(x, y, 150, 34)
    panel(s, r, (24, 26, 38), LINE, radius=8)
    pygame.draw.circle(s, GOLD_COL, (r.x + 20, r.centery), 8)
    draw_text(s, "{:,}".format(int(amount)), r.right - 14, r.centery, 17,
              GOLD_COL, right=True)
    return r


# =================================================================
class MenuScene(Scene):
    def __init__(self, g):
        self.g = g
        self.t = 0.0
        self.toast = Toast()
        self.px = fx.Parallax()
        self.logo = load_image("%s/logo.png" % SPECUI_DIR, (400, 116),
                               label="LOGO 400x116", color=(38, 33, 66))
        self.art = load_anim(PORTRAIT_DIR, "mascot_idle", (RIGHT_W, 470), fps=5,
                             color=(34, 32, 58))
        p = g.player
        self.menu = MenuList([
            {"label": "PLAY", "img": "btn_play",
             "action": lambda: g.goto(SelectionScene(g), "slide"),
             "note": "%d stages" % len(entities.STAGES)},
            {"label": "INVENTORY", "img": "btn_inventory",
             "action": lambda: g.goto(InventoryScene(g), "zoom"),
             "note": "%d items" % sum(v for v in p.inventory.values() if v > 0)},
            {"label": "SHOP", "img": "btn_shop",
             "action": lambda: g.goto(ShopScene(g), "zoom")},
            {"label": "CRAFT", "img": "btn_craft",
             "action": lambda: g.goto(CraftScene(g), "zoom"),
             "note": "%d mats" % p.material_count()},
            {"label": "RECORDS", "img": "btn_records",
             "action": lambda: g.goto(RecordsScene(g), "zoom"),
             "note": "%dW / %dL" % (g.records.wins, g.records.losses)},
            {"label": "SETTINGS", "img": "btn_settings",
             "action": lambda: g.goto(SettingsScene(g), "zoom")},
            {"label": "QUIT", "img": "btn_quit", "action": g.quit},
        ], PAD, 252, w=LEFT_W - 40, h=50, gap=10, view_h=SCREEN_H - 252 - 46)

    def handle(self, e):
        self.menu.handle(e)

    def update(self, dt):
        self.t += dt
        self.px.update(dt)
        self.art.update(dt)
        self.menu.update(dt)
        self.toast.update(dt)

    def draw(self, s):
        backdrop(s, off=self.px.at(-0.35))
        lo = self.px.i(1.25)
        s.blit(self.logo, (PAD + lo[0], 46 + lo[1]))
        mo = self.px.i(0.95)
        draw_text(s, "train arithmetic, intuition and pattern sense",
                  PAD + 4 + mo[0], 46 + 116 + 22 + mo[1], 15, GREY)
        self.menu.offset = self.px.i(0.55)
        self.menu.draw(s)
        draw_text(s, VERSION, SCREEN_W - PAD, SCREEN_H - 24, 14, DIM, right=True)
        ro = self.px.i(0.75)
        rp = pygame.Rect(RIGHT_X + ro[0], 56 + ro[1], RIGHT_W, SCREEN_H - 112)
        shadow(s, rp, margin=18, radius=16, alpha=120)
        panel(s, rp, (20, 22, 34), LINE, radius=14)
        ao = self.px.i(1.7)
        prev = s.get_clip()
        s.set_clip(rp)
        s.blit(self.art.image(), (rp.x + ao[0], rp.y + 6 + ao[1]))
        s.set_clip(prev)
        co = self.px.i(1.15)
        card = pygame.Rect(rp.x + 14 + co[0] - ro[0],
                           rp.bottom - 150 + co[1] - ro[1], rp.w - 28, 136)
        shadow(s, card, margin=12, radius=12, alpha=130, drop=6)
        panel(s, card, (26, 28, 42), ACCENT2, radius=10)
        p, r = self.g.player, self.g.records
        draw_text(s, p.name, card.x + 18, card.y + 24, 22, WHITE, bold=True,
                  midleft=True)
        draw_text(s, "Lv.%d" % p.level, card.right - 18, card.y + 24, 20, ACCENT,
                  right=True)
        bar(s, (card.x + 18, card.y + 44, card.w - 36, 10),
            p.xp / max(1, p.xp_next), XP_FG)
        stats = [("Gold", "{:,}".format(p.gold)),
                 ("Record", "%dW / %dL" % (r.wins, r.losses)),
                 ("Accuracy", "%.0f%%" % r.acc()),
                 ("Materials", str(p.material_count()))]
        for i, (a, b) in enumerate(stats):
            cx = card.x + 18 + (i % 2) * (card.w // 2 - 6)
            cy = card.y + 68 + (i // 2) * 30
            draw_text(s, a, cx, cy, 13, GREY)
            draw_text(s, b, cx, cy + 15, 16, WHITE)
        self.toast.draw(s)


# =================================================================
class SelectionScene(Scene):
    SP = 70
    ROW_Y = 316
    DIFF_BLOCK = 132

    def __init__(self, g):
        self.g = g
        self.stages = entities.STAGES
        self.i = 0
        self.off = 0.0
        self.toast = Toast()
        self.diff_buttons = []
        self._preview_cache = {}

    def stage(self):
        return self.stages[self.i]

    def diff_idx(self):
        return self.g.player.diff_for(self.stage()["id"])

    def unlocked(self, st):
        if st.get("special"):
            return True
        prev = entities.prev_stage_id(st["id"])
        if prev is None:
            return True
        return self.g.records.clears.get(prev, 0) > 0

    def scroll(self, d):
        self.i = (self.i + d) % len(self.stages)
        self.off += d

    def set_diff(self, idx):
        st = self.stage()
        if st.get("special"):
            return
        self.g.player.set_diff(st["id"], idx)
        self.g.save()
        self.toast.show("%s difficulty set for %s"
                        % (DIFFS[idx]["name"], st["name"]), DIFFS[idx]["col"])

    def enter(self):
        st = self.stage()
        if st.get("special") == "practice":
            self.g.goto(PracticeScene(self.g, st), "slide")
            return
        if self.unlocked(st):
            self.g.goto(BattleScene(self.g, st, self.diff_idx()), "battle")

    def preview(self, st):
        if st["id"] not in self._preview_cache:
            self._preview_cache[st["id"]] = load_image(
                "%s/%s.png" % (PREVIEW_DIR, st["id"]), (RIGHT_W - 28, 200),
                label=st["name"], color=(30, 30, 52))
        return self._preview_cache[st["id"]]

    def handle(self, e):
        if e.type == pygame.MOUSEWHEEL:
            self.scroll(-1 if e.y > 0 else 1)
        elif e.type == pygame.KEYDOWN:
            if e.key in (pygame.K_UP, pygame.K_w):
                self.scroll(-1)
            elif e.key in (pygame.K_DOWN, pygame.K_s):
                self.scroll(1)
            elif pygame.K_1 <= e.key <= pygame.K_4:
                self.set_diff(e.key - pygame.K_1)
            elif e.key in (pygame.K_RETURN, pygame.K_KP_ENTER, pygame.K_SPACE):
                self.enter()
            elif e.key == pygame.K_ESCAPE:
                self.g.goto(MenuScene(self.g), "slide_back")
        elif e.type == pygame.MOUSEBUTTONUP and e.button == 1:
            for k, b in enumerate(self.diff_buttons):
                if b.clicked(e):
                    self.set_diff(k)
                    return
            if clicked("selbackbtn", e):
                self.g.goto(MenuScene(self.g), "slide_back")
            elif clicked("selgobtn", e):
                self.enter()
            elif clicked("selrow", e):
                self.enter()

    def update(self, dt):
        self.off += (0 - self.off) * min(1.0, dt * 12)
        if abs(self.off) < 0.002:
            self.off = 0.0
        self.toast.update(dt)

    def draw(self, s):
        backdrop(s, "SELECT STAGE",
                 "scroll / arrows  -  1-4 difficulty  -  Enter to begin")
        n = len(self.stages)
        for k in range(-3, 4):
            idx = (self.i + k) % n
            st = self.stages[idx]
            y = self.ROW_Y + (k + self.off) * self.SP
            if y < 116 or y > SCREEN_H - 120:
                continue
            mid = (k == 0)
            r = pygame.Rect(PAD, 0, LEFT_W - (0 if mid else 44), 60 if mid else 50)
            r.centery = int(y)
            lock = not self.unlocked(st)
            if mid:
                Button("selrow", r.x, r.y, r.w, r.h, "", enabled=not lock,
                       img="btn_stage", selected=True).draw(s)
                pygame.draw.rect(s, ACCENT if not lock else GREY,
                                 (r.x, r.y + 8, 5, r.h - 16), border_radius=3)
            else:
                panel(s, r, PANEL, LINE)
            tag = "**" if st.get("special") else "%02d" % idx
            draw_text(s, tag, r.x + 20, r.centery, 15, DIM, midleft=True)
            if st.get("special"):
                right_txt, right_col = "PRACTICE", ACCENT2
            elif lock:
                right_txt, right_col = "LOCKED", GREY
            else:
                di = self.g.player.diff_for(st["id"])
                right_txt, right_col = DIFFS[di]["name"], DIFFS[di]["col"]
            name_x = r.x + 58
            avail = row_split(r.right - name_x, right_txt, 13, pad=10)
            name = st["name"] if not lock else "? ? ?"
            fit_text(s, name, name_x, r.centery, avail, 20 if mid else 17,
                     DIM if lock else WHITE, midleft=True)
            draw_text(s, right_txt, r.right - 18, r.centery, 13, right_col,
                      right=True)
        drawui(s, PAD, 18, 150, 44, "selbackbtn", "< BACK", size=17,
               img="btn_back")

        st = self.stage()
        lock = not self.unlocked(st)
        special = bool(st.get("special"))
        rp = pygame.Rect(RIGHT_X, 56, RIGHT_W, SCREEN_H - 112)
        shadow(s, rp, margin=16, radius=16, alpha=118)
        panel(s, rp, (20, 22, 34), LINE, radius=14)
        s.blit(self.preview(st), (rp.x + 14, rp.y + 14))

        tx = rp.x + 18
        tw = rp.w - 36
        floor = rp.bottom - self.DIFF_BLOCK
        y = rp.y + 226
        y = wrap_text(s, st["name"] if not lock else "LOCKED STAGE", tx, y, tw,
                      22, WHITE if not lock else GREY, gap=2, bold=True,
                      max_lines=2, max_y=floor)
        y += 4

        if lock:
            prev = entities.prev_stage_id(st["id"])
            pname = entities.stage_by_id(prev)["name"] if prev else "-"
            wrap_text(s, "Clear  %s  to unlock." % pname, tx, y, tw, 16, WARN,
                      max_lines=2, max_y=floor)
        else:
            y = wrap_text(s, st["desc"], tx, y, tw, 13, GREY, max_lines=3,
                          max_y=floor)
            y += 6
            # ---- TWO-COLUMN INFO BLOCK  (uses the right-hand space) ----
            gap = 14
            cw = (tw - gap) // 2
            lx = tx
            rx = tx + cw + gap
            ly = ry = y

            def block(x, w, yy, label, value, col, lines=3):
                if yy + 16 > floor:
                    return yy
                draw_text(s, label, x, yy, 11, DIM)
                yy += 14
                yy = wrap_text(s, value, x, yy, w, 12, col, gap=1,
                               max_lines=lines, max_y=floor)
                return yy + 6

            skills = ("Every question type, your choice" if special
                      else "  ".join(KIND_LABEL[k] for k in st["skills"]))
            ly = block(lx, cw, ly, "TRAINS", skills, ACCENT2, 3)
            drops = "  ".join(MAT.FAMILIES[f][0] for f in st.get("drops", []))
            ry = block(rx, cw, ry, "DROPS", drops or "none", STAR_COL[3], 3)

            zid = st.get("zone")
            if zid:
                ry = block(rx, cw, ry, "ZONE", entities.zone_label(zid),
                           WHITE, 2)
            waves = st.get("waves", 2)
            ry = block(rx, cw, ry, "WAVES", "%d encounter%s"
                       % (waves, "" if waves == 1 else "s"), WHITE, 1)
            boss = st.get("boss")
            if boss:
                ry = block(rx, cw, ry, "FINAL",
                           entities.ENEMY_DATA[boss]["name"], WARN, 2)

            ly = block(lx, cw, ly, "ENEMIES", entities.roster_detail(st),
                       WHITE, 5)

            y = max(ly, ry)
            if y + 18 <= floor:
                lv = "Recommended Lv.%d" % st["rec_level"]
                cl = "cleared x%d" % self.g.records.clears.get(st["id"], 0)
                draw_text(s, lv, tx, y, 13,
                          GOOD if self.g.player.level >= st["rec_level"] else WARN,
                          max_w=row_split(tw, cl, 13))
                draw_text(s, cl, rp.right - 18, y + 6, 13, GREY, right=True)

        self.diff_buttons = []
        if special:
            draw_text(s, "PRACTICE MODE", tx, rp.bottom - 112, 13, ACCENT2)
            wrap_text(s, "Any question type, difficulty 1-20. No materials, "
                         "and it does not count toward clears.",
                      tx, rp.bottom - 94, tw, 13, GREY, max_lines=3)
        else:
            cur = self.diff_idx()
            draw_text(s, "DIFFICULTY", tx, rp.bottom - 122, 13, ACCENT2)
            bw = (tw - 3 * 8) // 4
            for k, D in enumerate(DIFFS):
                b = Button("diff%d" % k, tx + k * (bw + 8), rp.bottom - 102,
                           bw, 40, D["name"], size=14, accent=D["col"],
                           selected=(k == cur), enabled=not lock,
                           img="btn_diff_%s" % D["key"])
                b.draw(s)
                self.diff_buttons.append(b)
            D = DIFFS[cur]
            note = D["blurb"]
            if cur >= 3:
                note = "Punishing. Some answers are NOT whole numbers."
            wrap_text(s, note, tx, rp.bottom - 54, tw, 12, GREY, max_lines=1)
            draw_text(s, "gold x%.2f   xp x%.2f   drops x%.2f   clock x%.2f"
                      % (D["gold"], D["xp"], D["drop"], D["time"]),
                      tx, rp.bottom - 32, 12, D["col"], max_w=tw)
        drawui(s, SCREEN_W - PAD - 170, 18, 170, 44, "selgobtn",
               "SET UP  >" if special else "BEGIN  >", size=18,
               enabled=not lock, img="btn_begin")
        self.toast.draw(s)

# =================================================================
class _GridScene(Scene):
    """Shared chrome for Shop / Inventory / Craft."""
    COLS, CW, CH, CGAP = 3, 168, 152, 13

    def __init__(self, g, title, categories):
        self.g = g
        self.title = title
        self.toast = Toast()
        self.tabs = Tabs(categories, PAD, GRID_TOP, w=TAB_W, h=40, gap=5)
        gx = PAD + TAB_W + 26
        gw = self.COLS * (self.CW + self.CGAP) - self.CGAP
        self.grid = pygame.Rect(gx, GRID_TOP, gw, GRID_BOT - GRID_TOP)
        self.back = self.grid.inflate(CAT_MARGIN * 2, CAT_MARGIN * 2)
        dx = self.back.right + 12
        self.detail_rect = pygame.Rect(dx, GRID_TOP, SCREEN_W - PAD - dx,
                                       GRID_BOT - GRID_TOP)
        self.act_h = 44
        body_h = self.detail_rect.h - 8 - (self.act_h + 6) * 3 - 6
        self.detail = ScrollPanel((self.detail_rect.x + 6, self.detail_rect.y + 8,
                                   self.detail_rect.w - 12, body_h), 2600)
        self.sy = 0.0
        self.sy_t = 0.0
        self.sel = None
        self.buttons = []
        self._ids = []
        self.refresh()

    # ---- overridable ----
    def ids(self):
        return []

    def entry(self, key):
        return I.lookup(key)

    def icon_for(self, key):
        return icon(key)

    def on_action(self, name):
        pass

    def actions(self):
        return []

    def detail_body(self, buf, w):
        return 0

    def custom_panel(self):
        return False

    def draw_custom(self, s):
        pass

    def keep_selection(self):
        """True when the selection is NOT driven by the card grid."""
        return self.custom_panel()

    # ---- machinery ----
    def refresh(self):
        self._ids = self.ids()
        if not self.keep_selection():
            if self.sel not in self._ids:
                self.sel = self._ids[0] if self._ids else None
        self.sy = self.sy_t = 0.0

    def rows(self):
        return max(1, (len(self._ids) + self.COLS - 1) // self.COLS)

    def content_h(self):
        return self.rows() * (self.CH + self.CGAP) - self.CGAP

    def max_scroll(self):
        return max(0.0, self.content_h() - self.grid.h)

    def card_name(self, k):
        return "%s:card:%s" % (self.title, self._ids[k])

    def cell(self, k):
        r, c = divmod(k, self.COLS)
        return pygame.Rect(self.grid.x + c * (self.CW + self.CGAP),
                           int(round(self.grid.y + r * (self.CH + self.CGAP)
                                     - self.sy)),
                           self.CW, self.CH)

    def handle(self, e):
        if e.type == pygame.KEYDOWN and e.key == pygame.K_ESCAPE:
            self.g.goto(MenuScene(self.g), "zoom_out")
            return
        if self.detail.handle(e):
            return
        if self.tabs.handle(e):
            self.detail.scroll = self.detail.scroll_t = 0.0
            self.refresh()
            return
        if e.type == pygame.MOUSEWHEEL and self.back.collidepoint(
                pygame.mouse.get_pos()):
            self.sy_t = max(0.0, min(self.max_scroll(), self.sy_t - e.y * 58))
            return
        if e.type == pygame.MOUSEBUTTONUP and e.button == 1:
            if clicked("gridback", e):
                self.g.goto(MenuScene(self.g), "zoom_out")
                return
            for b in self.buttons:
                if b.clicked(e):
                    self.on_action(b.name)
                    return
            if self.grid.collidepoint(e.pos) and not self.custom_panel():
                for k in range(len(self._ids)):
                    if clicked(self.card_name(k), e):
                        self.sel = self._ids[k]
                        self.detail.scroll_t = 0.0
                        return

    def update(self, dt):
        self.toast.update(dt)
        self.tabs.update(dt)
        self.sy_t = max(0.0, min(self.max_scroll(), self.sy_t))
        self.sy += (self.sy_t - self.sy) * min(1.0, dt * 14)
        if abs(self.sy_t - self.sy) < 0.25:
            self.sy = self.sy_t
        self.detail.update(dt)

    def draw_chrome(self, s):
        backdrop(s)
        pygame.draw.rect(s, (22, 24, 36), (0, 0, SCREEN_W, 76))
        pygame.draw.line(s, LINE, (0, 76), (SCREEN_W, 76), 2)
        drawui(s, PAD, SCREEN_H - 62, 54, 40, "gridback", "<", size=22,
               img="btn_back")
        gold_r = gold_chip(s, SCREEN_W - PAD - 150, 21, self.g.player.gold)
        fit_text(s, self.title, PAD + 74, 38, gold_r.x - (PAD + 74) - 20,
                 26, WHITE, bold=True, midleft=True)
        self.tabs.draw(s)

    def draw_grid(self, s, sub_fn, dim_fn=None, badge_fn=None):
        shadow(s, self.back, margin=SHADOW_MARGIN, radius=18, alpha=125, drop=6)
        panel(s, self.back, CAT_BG, LINE, radius=16)
        if self.custom_panel():
            self.draw_custom(s)
            return
        if not self._ids:
            draw_text(s, "nothing in this category", self.back.centerx,
                      self.back.centery, 17, DIM, center=True)
            return
        prev = s.get_clip()
        s.set_clip(self.grid)
        for k, key in enumerate(self._ids):
            c = self.cell(k)
            if c.bottom < self.grid.y - 4 or c.y > self.grid.bottom + 4:
                continue
            it = self.entry(key)
            item_card(s, c, self.icon_for(key), it["name"], sub_fn(key),
                      selected=(key == self.sel),
                      dimmed=dim_fn(key) if dim_fn else False,
                      badge=badge_fn(key) if badge_fn else None,
                      star=it.get("star", 1),
                      key=self.card_name(k), clip=self.grid)
        s.set_clip(prev)
        fade = pygame.Surface((self.grid.w, CAT_MARGIN), pygame.SRCALPHA)
        for i in range(CAT_MARGIN):
            a = int(255 * (1.0 - i / float(CAT_MARGIN)))
            fade.fill(CAT_BG + (a,), (0, i, self.grid.w, 1))
        if self.sy > 0.5:
            s.blit(fade, (self.grid.x, self.grid.y))
        if self.sy < self.max_scroll() - 0.5:
            s.blit(pygame.transform.flip(fade, False, True),
                   (self.grid.x, self.grid.bottom - CAT_MARGIN))
        scrollbar(s, (self.back.right + 4, self.grid.y, 5, self.grid.h),
                  self.grid.h / float(max(1, self.content_h())),
                  (self.sy / self.max_scroll()) if self.max_scroll() else 0.0)

    def draw_detail(self, s):
        d = self.detail_rect
        shadow(s, d, margin=SHADOW_MARGIN, radius=18, alpha=125, drop=6)
        panel(s, d, (20, 22, 34), LINE, radius=14)
        acts = self.actions() if self.sel else []
        self.buttons = []
        by = d.bottom - 10 - len(acts) * (self.act_h + 6)
        for i, (key, label, en) in enumerate(acts):
            b = Button(key, d.x + 10, by + i * (self.act_h + 6), d.w - 20,
                       self.act_h, label, enabled=en, size=15, img="btn_action")
            b.draw(s)
            self.buttons.append(b)
        # the scroll viewport shrinks to whatever the buttons leave behind
        avail = (by - 6) - (d.y + 8) if acts else (d.h - 16)
        self.detail.rect.h = max(60, avail)
        if not self.sel:
            draw_text(s, "nothing selected", d.centerx, d.y + 60, 16, DIM,
                      center=True)
            return
        buf = self.detail.begin()
        used = self.detail_body(buf, self.detail.rect.w - 28)
        self.detail.end(used)
        self.detail.blit(s)

    def star_head(self, buf, cx, y, star):
        if star >= 5:
            draw_text(buf, "SPECIAL", cx, y, 14, STAR_COL[5], center=True)
        else:
            draw_stars(buf, cx - star * 9, y, star, 7)
        return y + 24

    def item_detail_body(self, buf, w, key):
        it = self.entry(key)
        cx = self.detail.rect.w // 2
        big = pygame.transform.smoothscale(self.icon_for(key), (84, 84))
        buf.blit(big, big.get_rect(center=(cx, 54)))
        y = 104
        y = wrap_text(buf, it["name"], 14, y, w, 17, WHITE, gap=2, bold=True,
                      max_lines=3)
        y += 6
        y = self.star_head(buf, cx, y, it.get("star", 1))
        draw_text(buf, TYPE_NAME.get(it["type"], it["type"]).upper(), cx, y, 12,
                  ACCENT2, center=True)
        y += 22
        for k, v in it.get("stats", {}).items():
            draw_text(buf, I.stat_line(k, v), 14, y, 15, GOOD, max_w=w)
            y += 22
        y += 6
        y = wrap_text(buf, it.get("desc", ""), 14, y, w, 14, GREY)
        y += 10
        have = self.g.player.count(key)
        if have:
            draw_text(buf, "Owned:  %d" % have, 14, y, 15, ACCENT2)
            y += 24
        sl = self.g.player.slot_of(key)
        if sl:
            draw_text(buf, "Equipped:  %s" % SLOT_LABEL[sl], 14, y, 15, ACCENT)
            y += 24
        return y

# =================================================================
class ShopScene(_GridScene):
    def __init__(self, g):
        _GridScene.__init__(self, g, "SHOP", I.SHOP_CATEGORIES)
        self.toast.show("Materials buy and sell at the same price - "
                        "gold and materials convert freely.")

    def is_mat_tab(self):
        return self.tabs.key == "material"

    def ids(self):
        cat = self.tabs.key
        if cat == "material":
            return MAT.shop_ids()
        return [i for i in I.SHOP_STOCK
                if (cat == "all" or I.get(i)["type"] == cat)]

    def price_of(self, key):
        if I.is_material(key):
            return MAT.price_of(key)
        return I.get(key)["price"]

    def sell_price(self, key):
        return int(self.price_of(key) * SELL_RATE)

    def _sub(self, key):
        if not I.is_material(key):
            it = I.get(key)
            p = self.g.player
            if it["type"] != "consumable" and (p.count(key) or p.is_equipped(key)):
                return "OWNED"
        return "{:,}g".format(self.price_of(key))

    def _dim(self, key):
        return self.g.player.gold < self.price_of(key)

    def _badge(self, key):
        n = self.g.player.count(key)
        return ("x%d" % n) if n else None

    def buy(self, qty=1):
        key = self.sel
        if not key:
            return
        it = I.lookup(key)
        p = self.g.player
        price = self.price_of(key)
        if not I.is_material(key) and it["type"] != "consumable" \
                and (p.count(key) or p.is_equipped(key)):
            self.toast.show("You already own %s." % it["name"], WARN)
            return
        n = 0
        for _ in range(qty):
            if p.gold < price:
                break
            p.gold -= price
            p.add_item(key)
            n += 1
        if n == 0:
            self.toast.show("Not enough gold for %s." % it["name"], BAD)
            return
        msg = "Purchased %s x%d." % (it["name"], n)
        if it["type"] in ("weapon", "gear", "accessory"):
            p.equip(key)
            msg += "  Equipped."
        self.toast.show(msg, GOOD)
        self.g.save()

    def sell(self, qty=1):
        key = self.sel
        p = self.g.player
        if not key or not I.is_material(key):
            return
        have = p.count(key)
        if have <= 0:
            self.toast.show("You have none to sell.", WARN)
            return
        n = min(qty, have)
        price = self.sell_price(key)
        p.remove_item(key, n)
        p.gold += price * n
        self.toast.show("Sold %s x%d for %sg."
                        % (I.lookup(key)["name"], n, "{:,}".format(price * n)),
                        GOOD)
        self.g.save()
        self.refresh()

    def actions(self):
        key = self.sel
        it = I.lookup(key)
        p = self.g.player
        price = self.price_of(key)
        mat = I.is_material(key)
        stackable = mat or it["type"] == "consumable"
        owned = (not stackable and (p.count(key) or p.is_equipped(key)))
        label = "OWNED" if owned else "BUY   %sg" % "{:,}".format(price)
        out = [("buy", label, p.gold >= price and not owned)]
        if mat:
            have = p.count(key)
            out.append(("buy10", "BUY x10   %sg" % "{:,}".format(price * 10),
                        p.gold >= price * 10))
            out.append(("sell", "SELL   %sg" % "{:,}".format(self.sell_price(key)),
                        have > 0))
            out.append(("sell10", "SELL x10   %sg"
                        % "{:,}".format(self.sell_price(key) * 10), have >= 10))
        elif stackable:
            out.append(("buy10", "BUY x10   %sg" % "{:,}".format(price * 10),
                        p.gold >= price * 10))
            out.append(("inv", "OPEN INVENTORY", True))
        else:
            out.append(("inv", "OPEN INVENTORY", True))
        return out

    def on_action(self, name):
        if name == "buy":
            self.buy(1)
        elif name == "buy10":
            self.buy(10)
        elif name == "sell":
            self.sell(1)
        elif name == "sell10":
            self.sell(10)
        elif name == "inv":
            self.g.goto(InventoryScene(self.g))

    def detail_body(self, buf, w):
        y = self.item_detail_body(buf, w, self.sel)
        if I.is_material(self.sel):
            m = MAT.get(self.sel)
            fam = MAT.FAMILIES.get(m["family"])
            if fam:
                draw_text(buf, "FAMILY:  %s" % fam[0], 14, y, 13, ACCENT2,
                          max_w=w)
                y += 22
            draw_text(buf, "Sells for  %sg"
                      % "{:,}".format(self.sell_price(self.sel)), 14, y, 13,
                      GOLD_COL)
            y += 22
        return y

    def handle(self, e):
        if e.type == pygame.KEYDOWN and e.key in (pygame.K_RETURN,
                                                  pygame.K_KP_ENTER):
            self.buy(1)
            return
        _GridScene.handle(self, e)

    def draw(self, s):
        self.draw_chrome(s)
        self.draw_grid(s, self._sub, self._dim, self._badge)
        if self.is_mat_tab():
            box = pygame.Rect(PAD, self.tabs.bottom() + 12, TAB_W, 158)
            panel(s, box, (20, 22, 34), LINE, radius=10)
            draw_text(s, "MATERIAL PRICES", box.x + 12, box.y + 14, 12,
                      ACCENT2, midleft=True)
            for i in range(1, 6):
                y = box.y + 34 + (i - 1) * 20
                draw_text(s, STAR_NAME[i], box.x + 12, y, 12, STAR_COL[i])
                pv = MAT.MATERIAL_PRICE_K * (i ** 3)
                if i >= 5:
                    pv *= MAT.SPECIAL_MARKUP
                draw_text(s, "{:,}g".format(int(pv)), box.right - 12, y + 6,
                          12, GOLD_COL, right=True)
            draw_text(s, "buy and sell are the same price", box.x + 12,
                      box.bottom - 18, 11, DIM, max_w=box.w - 24)
        self.draw_detail(s)
        self.toast.draw(s)

# =================================================================
class InventoryScene(_GridScene):
    def __init__(self, g):
        self.pslot = None
        self._last_click = (None, 0)
        self.slot_buttons = []
        _GridScene.__init__(self, g, "INVENTORY", I.INV_CATEGORIES)
        self.pslot = "weapon"
        self.sel = g.player.weapon
        self.toast.show("Click a slot to preview it. Double-click to jump.")

    def custom_panel(self):
        return self.tabs.key == "profile"

    def ids(self):
        if self.tabs.key == "profile":
            return []
        return self.g.player.owned(self.tabs.key)

    def _sub(self, key):
        p = self.g.player
        if not I.is_material(key) and p.is_equipped(key):
            return "EQUIPPED"
        n = p.count(key)
        return ("x%d" % n) if n else "-"

    def _badge(self, key):
        return "E" if (not I.is_material(key)
                       and self.g.player.is_equipped(key)) else None

    # ---------- profile page ----------
    def draw_custom(self, s):
        p = self.g.player
        b = self.grid
        left = pygame.Rect(b.x, b.y, int(b.w * 0.46), b.h)
        draw_text(s, "PLAYER", left.x + 4, left.y + 6, 13, ACCENT2)
        rows = [
            ("Level", str(p.level)),
            ("XP", "%d / %d" % (p.xp, p.xp_next)),
            ("HP", "%d / %d" % (p.hp, p.max_hp)),
            ("Base ATK", "%d" % p.base_atk),
            ("Total ATK", "%d" % p.atk),
            ("Base DEF", "%d" % p.base_dfn),
            ("Total DEF", "%d" % p.dfn),
            ("Crit", "%d%%  (base %d%%)" % (int(p.crit_bonus * 100),
                                            int(p.base_crit * 100))),
            ("Time bonus", "+%.1fs" % p.time_bonus),
            ("Gold bonus", "+%d%%" % int((p.gold_mult - 1) * 100)),
            ("XP bonus", "+%d%%" % int((p.xp_mult - 1) * 100)),
            ("Item drop", "+%d%%" % int(p.drop_bonus * 100)),
        ]
        y = left.y + 30
        for a, v in rows:
            lw = row_split(left.w - 12, v, 15)
            draw_text(s, a, left.x + 6, y, 14, GREY, max_w=lw)
            draw_text(s, v, left.right - 6, y + 7, 15, WHITE, right=True)
            y += 25
        bar(s, (left.x + 6, y + 4, left.w - 12, 12),
            p.xp / max(1, p.xp_next), XP_FG)

        right = pygame.Rect(left.right + 12, b.y, b.right - left.right - 12, b.h)
        draw_text(s, "EQUIPPED", right.x + 4, right.y + 6, 13, ACCENT2)
        self.slot_buttons = []
        sh = 54
        for i, slot in enumerate(ALL_SLOTS):
            r = pygame.Rect(right.x + 4, right.y + 30 + i * (sh + 6),
                            right.w - 8, sh)
            iid = getattr(p, slot, None)
            nm = I.get(iid)["name"] if iid else "- empty -"
            picked = (self.pslot == slot)
            bt = Button("slot_%s" % slot, r.x, r.y, r.w, r.h, "",
                        img="btn_card", selected=picked)
            bt.draw(s)
            self.slot_buttons.append((slot, bt))
            draw_text(s, SLOT_LABEL[slot], r.x + 12, r.y + 13, 12, GREY)
            st = I.get(iid).get("star", 1) if iid else 0
            star_w = 34 if st >= 5 else (st * 16 + 8)
            fit_text(s, nm, r.x + 12, r.y + 34, r.w - 24 - star_w, 15,
                     WHITE if iid else DIM, midleft=True)
            if iid:
                if st >= 5:
                    draw_text(s, "SP", r.right - 14, r.centery, 12, STAR_COL[5],
                              right=True)
                else:
                    draw_stars(s, r.right - 14 - st * 16, r.centery, st, 6)

    def handle(self, e):
        if self.custom_panel() and e.type == pygame.MOUSEBUTTONUP \
                and e.button == 1:
            for slot, bt in self.slot_buttons:
                if not bt.clicked(e):
                    continue
                iid = getattr(self.g.player, slot, None)
                now = pygame.time.get_ticks()
                last_slot, last_t = self._last_click
                if last_slot == slot and (now - last_t) < DOUBLE_CLICK_MS:
                    self.tabs.key = SLOT_TYPE[slot]
                    self.refresh()
                    if iid and iid in self._ids:
                        self.sel = iid
                    self.detail.scroll_t = 0.0
                    self._last_click = (None, 0)
                else:
                    self.pslot = slot
                    self.sel = iid
                    self.detail.scroll_t = 0.0
                    self._last_click = (slot, now)
                return
        _GridScene.handle(self, e)

    # ---------- actions ----------
    def use(self):
        key = self.sel
        p = self.g.player
        it = I.get(key)
        ef = it.get("effect", {})
        if p.count(key) <= 0:
            return
        if ef.get("heal") or ef.get("fullheal"):
            if p.hp >= p.max_hp:
                self.toast.show("Already at full HP.", WARN)
                return
            p.remove_item(key)
            got = p.heal(p.max_hp if ef.get("fullheal") else ef["heal"])
            self.toast.show("Recovered %d HP." % got, GOOD)
        elif ef.get("prep"):
            p.remove_item(key)
            p.queue_prep(ef["prep"], ef["amount"])
            self.toast.show("%s prepared for your next battle." % it["name"], GOOD)
        else:
            self.toast.show("That one can only be used in battle.", WARN)
            return
        self.g.save()
        self.refresh()

    def actions(self):
        key = self.sel
        p = self.g.player
        if self.custom_panel():
            if not key:
                return []
            out = []
            if self.pslot and self.pslot != "weapon":
                out.append(("unequip", "UNEQUIP", True))
            out.append(("jump", "VIEW ALL %s"
                        % TYPE_NAME.get(I.get(key)["type"], "").upper(), True))
            out.append(("shop", "GO TO SHOP", True))
            return out
        if I.is_material(key):
            return [("craft", "OPEN CRAFTING", True),
                    ("shop", "GO TO SHOP", True)]
        it = I.get(key)
        t = it["type"]
        out = []
        if t == "consumable":
            ef = it.get("effect", {})
            ok = bool(ef.get("heal") or ef.get("fullheal") or ef.get("prep"))
            out.append(("use", "USE" if ok else "BATTLE ONLY", ok))
        elif t == "weapon":
            out.append(("equip", "EQUIP", p.weapon != key))
        elif t == "gear":
            for n, sl in enumerate(GEAR_SLOTS):
                out.append(("eq_%s" % sl, "GEAR SLOT %d" % (n + 1),
                            getattr(p, sl) != key))
        else:
            for n, sl in enumerate(ACC_SLOTS):
                out.append(("eq_%s" % sl, "ACCESSORY %d" % (n + 1),
                            getattr(p, sl) != key))
        if len(out) < 3:
            out.append(("shop", "GO TO SHOP", True))
        return out

    def on_action(self, name):
        p = self.g.player
        if name == "use":
            self.use()
        elif name == "equip":
            p.equip(self.sel)
            self.toast.show("Equipped %s." % I.get(self.sel)["name"], GOOD)
            self.g.save()
        elif name.startswith("eq_"):
            sl = name[3:]
            p.equip(self.sel, sl)
            self.toast.show("%s -> %s." % (I.get(self.sel)["name"],
                                           SLOT_LABEL[sl]), GOOD)
            self.g.save()
        elif name == "unequip":
            nm = I.get(self.sel)["name"]
            if p.unequip(self.pslot):
                self.toast.show("Unequipped %s." % nm, WARN)
                self.sel = None
                self.g.save()
        elif name == "jump":
            self.tabs.key = SLOT_TYPE.get(self.pslot,
                                          I.get(self.sel)["type"])
            keep = self.sel
            self.refresh()
            if keep in self._ids:
                self.sel = keep
            self.detail.scroll_t = 0.0
        elif name == "shop":
            self.g.goto(ShopScene(self.g))
        elif name == "craft":
            self.g.goto(CraftScene(self.g))

    def detail_body(self, buf, w):
        if not self.sel:
            return 0
        y = self.item_detail_body(buf, w, self.sel)
        if I.is_material(self.sel):
            m = MAT.get(self.sel)
            fam = MAT.FAMILIES.get(m["family"])
            if fam:
                draw_text(buf, "FAMILY:  %s" % fam[0], 14, y, 13, ACCENT2,
                          max_w=w)
                y += 22
                for t, mid in enumerate(fam[1]):
                    c = ACCENT if mid == self.sel else GREY
                    cnt = "x%d" % self.g.player.count(mid)
                    lw = row_split(w, cnt, 13)
                    draw_text(buf, "%d*  %s" % (t + 1, MAT.MATERIALS[mid]["name"]),
                              14, y, 13, c, max_w=lw)
                    draw_text(buf, cnt, w + 8, y + 7, 13, c, right=True)
                    y += 19
        return y

    def draw(self, s):
        self.draw_chrome(s)
        self.draw_grid(s, self._sub, None, self._badge)
        if not self.custom_panel():
            p = self.g.player
            eq = pygame.Rect(PAD, self.tabs.bottom() + 12, TAB_W, 178)
            panel(s, eq, (20, 22, 34), LINE, radius=10)
            draw_text(s, "EQUIPPED", eq.x + 12, eq.y + 14, 12, ACCENT2,
                      midleft=True)
            for i, slot in enumerate(ALL_SLOTS):
                y = eq.y + 28 + i * 24
                iid = getattr(p, slot, None)
                draw_text(s, SLOT_LABEL[slot][:9], eq.x + 12, y, 11, GREY)
                nm = I.get(iid)["name"] if iid else "-"
                fit_text(s, nm, eq.right - 12, y + 6, eq.w - 74, 11,
                         WHITE if iid else DIM, right=True)
            draw_text(s, "ATK %d  DEF %d  HP %d" % (p.atk, p.dfn, p.max_hp),
                      eq.x + 12, eq.bottom - 20, 12, ACCENT, max_w=eq.w - 24)
        self.draw_detail(s)
        self.toast.draw(s)

# =================================================================
class CraftScene(_GridScene):

    def __init__(self, g):

        _GridScene.__init__(self, g, "CRAFTING", CR.CATEGORIES)

        self.toast.show("Three of a tier makes one of the next.")


    def ids(self):

        return [r["id"] for r in CR.by_cat(self.tabs.key)]


    def recipe(self, rid=None):

        return CR.get(rid or self.sel)


    def entry(self, rid):

        r = CR.get(rid)

        return I.lookup(r["out"]) if r else I._MISSING


    def icon_for(self, rid):

        r = CR.get(rid)

        return icon(r["out"]) if r else icon("btn_default")


    def locked(self, rid):

        return not CR.is_unlocked(self.g.records, CR.get(rid))


    def _sub(self, rid):

        if self.locked(rid):

            return "LOCKED"

        r = CR.get(rid)

        return "READY" if CR.can_craft(self.g.player, r) else "{:,}g".format(r["gold"])


    def _dim(self, rid):

        return self.locked(rid) or not CR.can_craft(self.g.player, CR.get(rid))


    def _badge(self, rid):

        r = CR.get(rid)

        n = self.g.player.count(r["out"])

        return ("x%d" % n) if n else None


    def actions(self):

        r = self.recipe()

        if self.locked(r["id"]):

            return [("none", "RECIPE LOCKED", False),

                    ("inv", "OPEN INVENTORY", True)]

        ok = CR.can_craft(self.g.player, r)

        mb = CR.max_batch(self.g.player, r)

        return [("craft", "CRAFT" if ok else "MISSING MATERIALS", ok),

                ("craft5", "CRAFT x5", ok and mb >= 5),

                ("inv", "OPEN INVENTORY", True)]


    def on_action(self, name):

        if name == "inv":

            self.g.goto(InventoryScene(self.g))

            return

        if name == "none":

            return

        r = self.recipe()

        if self.locked(r["id"]):

            self.toast.show("You have not unlocked this recipe yet.", WARN)

            return

        times = 5 if name == "craft5" else 1

        made = 0

        for _ in range(times):

            if CR.do_craft(self.g.player, r):

                made += r["qty"]

        if made:

            self.toast.show("Crafted %s x%d." % (I.lookup(r["out"])["name"], made),

                            GOOD)

            self.g.save()

            self.refresh()

        else:

            self.toast.show("Missing materials or gold.", BAD)


    def detail_body(self, buf, w):

        r = self.recipe()

        p = self.g.player

        out = I.lookup(r["out"])

        cx = self.detail.rect.w // 2

        big = pygame.transform.smoothscale(icon(r["out"]), (84, 84))

        buf.blit(big, big.get_rect(center=(cx, 54)))

        y = 104

        nm = "%s  x%d" % (out["name"], r["qty"])

        sz = 17 if len(nm) <= 24 else (14 if len(nm) <= 32 else 12)

        draw_text(buf, nm, cx, y, sz, WHITE, center=True, bold=True)

        y += 24

        y = self.star_head(buf, cx, y, out.get("star", 1))

        if self.locked(r["id"]):

            st = entities.stage_by_id(r["unlock"])

            draw_text(buf, "LOCKED  -  clear %s" % (st["name"] if st else "?"),

                      14, y, 13, WARN)

            y += 24

        if r["note"]:

            y = wrap_text(buf, r["note"], 14, y, w, 13, GREY)

        y += 8

        draw_text(buf, "REQUIRES", 14, y, 13, ACCENT2)

        y += 22

        for mid, q in sorted(r["need"].items(),

                             key=lambda t: -I.lookup(t[0]).get("star", 1)):

            have = p.count(mid)

            col = GOOD if have >= q else BAD

            cnt = "%d / %d" % (have, q)
            draw_text(buf, I.lookup(mid)["name"], 14, y, 13, WHITE,
                      max_w=row_split(w, cnt, 13))
            draw_text(buf, cnt, w + 8, y + 6, 13, col, right=True)

            y += 20

        y += 6

        col = GOOD if p.gold >= r["gold"] else BAD

        draw_text(buf, "Gold cost:  %s" % "{:,}".format(r["gold"]), 14, y, 14, col)

        y += 24

        draw_text(buf, "Can make:  %d" % CR.max_batch(p, r), 14, y, 14, ACCENT2)

        y += 26

        for k, v in out.get("stats", {}).items():

            draw_text(buf, I.stat_line(k, v), 14, y, 14, GOOD)

            y += 21

        y += 4

        y = wrap_text(buf, out.get("desc", ""), 14, y, w, 13, GREY)

        return y + 12


    def draw(self, s):

        self.draw_chrome(s)

        self.draw_grid(s, self._sub, self._dim, self._badge)

        p = self.g.player

        box = pygame.Rect(PAD, self.tabs.bottom() + 12, TAB_W, 164)

        panel(s, box, (20, 22, 34), LINE, radius=10)

        draw_text(s, "MATERIALS", box.x + 12, box.y + 14, 12, ACCENT2,

                  midleft=True)

        counts = {1: 0, 2: 0, 3: 0, 4: 0, 5: 0}

        for mid in p.materials():

            counts[MAT.MATERIALS[mid]["star"]] += p.count(mid)

        for i in range(1, 6):

            y = box.y + 34 + (i - 1) * 24

            draw_text(s, STAR_NAME[i], box.x + 12, y, 12, STAR_COL[i])

            draw_text(s, str(counts[i]), box.right - 12, y + 6, 13, WHITE,

                      right=True)

        self.draw_detail(s)

        self.toast.draw(s)


# =================================================================
class BattleScene(Scene):
    def __init__(self, g, stage, diff_idx=1, custom=None):
        self.g = g
        self.stage = stage
        self.diff_idx = diff_idx
        self.custom = custom
        self.b = Battle(g, stage, diff_idx, custom)

    def intro_card(self):
        """What the battle transition's title card shows."""
        if self.b.practice:
            c = self.b.custom
            return {"kicker": "PRACTICE", "col": ACCENT2,
                    "title": problems.practice_label(c["kind"]),
                    "sub": "Level %d   -   %d questions" % (c["diff"],
                                                           c["count"])}
        D = DIFFS[self.diff_idx]
        n = len(self.b.waves)
        return {"kicker": "BATTLE START", "col": D["col"],
                "title": self.stage["name"],
                "sub": "%s   -   %d wave%s" % (D["name"], n,
                                                "" if n == 1 else "s")}

    def handle(self, e):
        self.b.handle(e)

    def update(self, dt):
        if self.b.update(dt) != "done":
            return
        g, r, p = self.g, self.g.records, self.g.player
        D = DIFFS[self.diff_idx]
        lv = 0
        if self.b.practice:

            gold, xp = practice_reward(self.b.right_count, self.b.custom)

            p.gold += gold

            lv = p.gain_xp(xp)

            r.gold_earned += gold

            self.b.gold_won, self.b.xp_won = gold, xp

            self.b.drops = {}
        elif self.b.result == "win":
            r.battles += 1
            r.wins += 1
            r.clears[self.stage["id"]] = r.clears.get(self.stage["id"], 0) + 1
            gold = int(self.b.gold_won * p.gold_mult * D["gold"])
            p.gold += gold
            r.gold_earned += gold
            self.b.gold_won = gold
            self.b.xp_won = int(self.b.xp_won * p.xp_mult * D["xp"])
            lv = p.gain_xp(self.b.xp_won)
            for mid, q in self.b.drops.items():
                p.add_item(mid, q)
        elif self.b.result == "fled":
            r.fled += 1
            self.b.gold_won = self.b.xp_won = 0
            self.b.drops = {}
        else:
            r.battles += 1
            r.losses += 1
            p.hp = max(1, p.max_hp // 3)
            self.b.gold_won = self.b.xp_won = 0
            self.b.drops = {}
        p.reset_battle_buffs()
        g.save()
        g.goto(ResultScene(g, self.b, self.stage, lv, self.diff_idx), "fade_black")

    def draw(self, s):
        self.b.draw(s)


# =================================================================
class ResultScene(Scene):
    def __init__(self, g, b, stage, levels, diff_idx=1):
        self.g, self.b, self.stage, self.levels = g, b, stage, levels
        self.diff_idx = diff_idx
        won = (b.result == "win")
        practice = getattr(b, "practice", False)
        rows = []
        if practice:
            rows.append({"label": "GO AGAIN", "img": "btn_row",
                         "action": lambda: g.goto(PracticeScene(g, stage),
                                                  "slide_back")})
        else:
            rows.append({"label": "RETRY STAGE", "img": "btn_row",
                         "action": lambda: g.goto(BattleScene(g, stage, diff_idx),
                                                  "battle")})
        rows += [
            {"label": "STAGE SELECT", "img": "btn_row",
             "action": lambda: g.goto(SelectionScene(g), "slide_back")},
            {"label": "CRAFT", "img": "btn_craft",
             "action": lambda: g.goto(CraftScene(g), "zoom")},
            {"label": "SHOP", "img": "btn_shop",
             "action": lambda: g.goto(ShopScene(g), "zoom")},
            {"label": "MAIN MENU", "img": "btn_row",
             "action": lambda: g.goto(MenuScene(g), "slide_back")},
        ]
        self.menu = MenuList(rows, PAD, 352, w=LEFT_W - 40, h=44, gap=8, size=18,
                             view_h=SCREEN_H - 352 - 30)
        if practice:
            self.title = "SESSION OVER"
            self.col = ACCENT2
        else:
            self.title = "VICTORY" if won else ("ESCAPED" if b.result == "fled"
                                                else "DEFEAT")
            self.col = GOOD if won else (ACCENT2 if b.result == "fled" else BAD)

    def handle(self, e):
        self.menu.handle(e)

    def update(self, dt):
        self.menu.update(dt)

    def draw(self, s):
        backdrop(s)
        practice = getattr(self.b, "practice", False)
        D = DIFFS[self.diff_idx]
        draw_text(s, self.title, PAD, 46, 52, self.col, bold=True)
        sub = self.stage["name"] if practice else "%s   -   %s" % (self.stage["name"],
                                                                   D["name"])
        draw_text(s, sub, PAD + 4, 106, 16, ACCENT2 if practice else D["col"])
        r = pygame.Rect(PAD, 138, LEFT_W - 40, 158)
        panel(s, r, PANEL, LINE)
        if practice:
            acc = (self.b.right_count / float(max(1, self.b.asked))) * 100.0
            rows = [("Answered", str(self.b.asked)),
                    ("Correct", str(self.b.right_count)),
                    ("Accuracy", "%.0f%%" % acc),
                    ("Gold earned", "+%d" % self.b.gold_won),
                    ("XP earned", "+%d" % self.b.xp_won)]
        else:
            rows = [("Gold earned", "+%d" % self.b.gold_won),
                    ("XP earned", "+%d" % self.b.xp_won),
                    ("Damage dealt", str(self.b.dmg_dealt)),
                    ("Damage taken", str(self.b.dmg_taken)),
                    ("Best streak", str(self.g.records.best_streak))]
        for k, (a, b) in enumerate(rows):
            draw_text(s, a, r.x + 22, r.y + 16 + k * 27, 16, GREY)
            draw_text(s, b, r.right - 22, r.y + 24 + k * 27, 16, WHITE, right=True)
        if self.levels:
            draw_text(s, "LEVEL UP!  Current Lv.%d" % self.g.player.level,
                      PAD, 304, 18, ACCENT, bold=True)
        if self.b.drops:
            draw_text(s, "MATERIALS RECOVERED", PAD, 328, 13, ACCENT2)
        self.menu.draw(s)
        rp = pygame.Rect(RIGHT_X, 56, RIGHT_W, SCREEN_H - 112)
        shadow(s, rp, margin=16, radius=16, alpha=118)
        panel(s, rp, (20, 22, 34), LINE, radius=14)
        y = rp.y + 18
        if self.b.drops:
            draw_text(s, "DROPS", rp.x + 20, y, 14, ACCENT2)
            y += 26
            for mid, q in sorted(self.b.drops.items(),
                                 key=lambda t: -MAT.MATERIALS[t[0]]["star"]):
                m = MAT.MATERIALS[mid]
                s.blit(pygame.transform.smoothscale(icon(mid), (30, 30)),
                       (rp.x + 20, y - 6))
                draw_text(s, m["name"][:26], rp.x + 58, y + 8, 14, WHITE,
                          midleft=True)
                draw_text(s, "x%d" % q, rp.right - 20, y + 8, 15,
                          STAR_COL[m["star"]], right=True)
                y += 34
            y += 8
        draw_text(s, "THIS RUN", rp.x + 20, y, 14, ACCENT2)
        y += 26
        rec = self.g.records
        for k in KINDS:
            d = rec.kinds.get(k, {"seen": 0, "correct": 0})
            if d["seen"] == 0 or y > rp.bottom - 56:
                continue
            draw_text(s, KIND_LABEL[k], rp.x + 20, y, 13, WHITE, max_w=148)
            bar(s, (rp.x + 176, y + 1, 140, 10), d["correct"] / d["seen"], GOOD)
            draw_text(s, "%.0f%%" % (d["correct"] / d["seen"] * 100),
                      rp.right - 20, y + 6, 12, GREY, right=True)
            y += 23
        w = rec.weakest()
        if w:
            draw_text(s, "Weakest: %s" % w, rp.x + 20, rp.bottom - 34, 15, WARN)


# =================================================================
class RecordsScene(Scene):
    def __init__(self, g):
        self.g = g

    def handle(self, e):
        if (e.type == pygame.KEYDOWN and e.key in (pygame.K_ESCAPE, pygame.K_RETURN)) \
           or clicked("recback", e):
            self.g.goto(MenuScene(self.g), "zoom_out")

    def draw(self, s):
        backdrop(s, "RECORDS", "every problem you have ever seen")
        r, p = self.g.records, self.g.player
        left = pygame.Rect(PAD, 100, LEFT_W - 30, 372)
        panel(s, left, PANEL, LINE)
        rows = [("Battles", r.battles), ("Wins", r.wins), ("Losses", r.losses),
                ("Fled", r.fled), ("Win rate", "%.0f%%" % r.win_rate()),
                ("Problems", "%d / %d" % (r.correct, r.seen)),
                ("Accuracy", "%.1f%%" % r.acc()),
                ("Avg time", "%.2fs" % r.avg_time()),
                ("Fastest", "%.2fs" % r.fastest if r.fastest else "-"),
                ("Best streak", r.best_streak), ("Best combo", r.best_combo),
                ("Damage dealt", r.damage_dealt), ("Damage taken", r.damage_taken),
                ("Gold earned", r.gold_earned)]
        for k, (a, b) in enumerate(rows):
            draw_text(s, a, left.x + 20, left.y + 14 + k * 25, 16, GREY)
            draw_text(s, str(b), left.right - 20, left.y + 22 + k * 25, 16, WHITE,
                      right=True)
        draw_text(s, "Lv.%d    %d XP to next" % (p.level, p.xp_next - p.xp),
                  PAD, 484, 16, GREY)
        bar(s, (PAD, 508, LEFT_W - 30, 14), p.xp / max(1, p.xp_next), XP_FG)
        rp = pygame.Rect(RIGHT_X, 100, RIGHT_W, 436)
        panel(s, rp, PANEL, LINE)
        draw_text(s, "SKILL BREAKDOWN", rp.x + 20, rp.y + 12, 15, ACCENT2)
        cols = 3
        colw = (rp.w - 40) // cols
        per = (len(KINDS) + cols - 1) // cols
        for k, kind in enumerate(KINDS):
            c, row = divmod(k, per)
            x = rp.x + 20 + c * colw
            y = rp.y + 40 + row * 33
            if y > rp.bottom - 24:
                continue
            dd = r.kinds.get(kind, {"seen": 0, "correct": 0})
            draw_text(s, KIND_LABEL[kind][:17], x, y, 12, WHITE)
            bar(s, (x, y + 15, colw - 26, 8),
                (dd["correct"] / dd["seen"]) if dd["seen"] else 0, GOOD)
            draw_text(s, str(dd["seen"]), x + colw - 26, y + 6, 10, DIM, right=True)
        w = r.weakest()
        if w:
            draw_text(s, "Focus next on:  %s" % w, RIGHT_X, 548, 17, WARN)
        drawui(s, PAD, 18, 150, 44, "recback", "< BACK", size=17, img="btn_back")


# =================================================================
class SettingsScene(Scene):
    LABELS = {0.8: "HARD  (less time)", 1.0: "NORMAL", 1.3: "RELAXED  (more time)"}
    ORDER = [0.8, 1.0, 1.3]
    MCL = {0.0: "OFF", 0.22: "SOMETIMES", 0.45: "OFTEN"}
    MCO = [0.0, 0.22, 0.45]
    TRL = {1.0: "SMOOTH", 0.55: "FAST", 0.0: "OFF"}
    TRO = [1.0, 0.55, 0.0]

    def __init__(self, g):
        self.g = g
        self.toast = Toast()
        self.editing = False
        self.field = TextInput((PAD, 0, LEFT_W - 40, 52), maxlen=14, size=24,
                               mode="alpha")
        self.field.text = g.player.name
        self.build()

    def build(self):
        g = self.g
        self.menu = MenuList([
            {"label": "Player name", "note": g.player.name, "action": self.edit_name},
            {"label": "Global time scale", "note": self.LABELS[g.time_scale],
             "action": self.cycle_time},
            {"label": "Multiple choice", "note": self.MCL[g.mc_chance],
             "action": self.cycle_mc},
            {"label": "Transitions", "note": self.TRL.get(g.trans_scale, "SMOOTH"),
             "action": self.cycle_trans},
            {"label": "Restore HP to full", "note": "free, between battles",
             "action": self.rest},
            {"label": "ERASE SAVE", "note": "cannot be undone", "action": self.erase},
            {"label": "< BACK", "img": "btn_back",
             "action": lambda: g.goto(MenuScene(g), "zoom_out")},
        ], PAD, 120, w=LEFT_W - 40, h=50, gap=10, view_h=SCREEN_H - 120 - 60)

    def edit_name(self):
        self.editing = True
        self.field.text = self.g.player.name
        self.toast.show("Type a new name. Enter confirms, Esc cancels.", ACCENT)

    def cycle_time(self):
        i = self.ORDER.index(self.g.time_scale)
        self.g.time_scale = self.ORDER[(i + 1) % len(self.ORDER)]
        self.g.save()
        self.build()

    def cycle_mc(self):
        i = self.MCO.index(self.g.mc_chance)
        self.g.mc_chance = self.MCO[(i + 1) % len(self.MCO)]
        problems.MC_CHANCE = self.g.mc_chance
        self.g.save()
        self.build()

    def cycle_trans(self):
        i = self.TRO.index(self.g.trans_scale) if self.g.trans_scale in \
            self.TRO else 0
        self.g.trans_scale = self.TRO[(i + 1) % len(self.TRO)]
        self.g.save()
        self.build()

    def rest(self):
        self.g.player.full_heal()
        self.toast.show("HP restored.", GOOD)
        self.g.save()

    def erase(self):
        wipe_save()
        self.g.player = Player()
        self.g.records = Records()
        self.toast.show("Save erased. Fresh start.", WARN)
        self.build()

    def handle(self, e):
        if self.editing:
            r = self.field.handle(e)
            if r == "submit":
                nm = self.field.text.strip() or "Solver"
                self.g.player.name = nm
                self.editing = False
                self.toast.show("Name set to %s." % nm, GOOD)
                self.g.save()
                self.build()
            elif r == "cancel":
                self.editing = False
            return
        if e.type == pygame.KEYDOWN and e.key == pygame.K_ESCAPE:
            self.g.goto(MenuScene(self.g), "zoom_out")
        else:
            self.menu.handle(e)

    def update(self, dt):
        self.field.update(dt)
        self.menu.update(dt)
        self.toast.update(dt)

    def draw(self, s):
        backdrop(s, "SETTINGS", "tune the pressure to match the day")
        self.menu.draw(s)
        rp = pygame.Rect(RIGHT_X, 100, RIGHT_W, SCREEN_H - 170)
        shadow(s, rp, margin=16, radius=16, alpha=118)
        panel(s, rp, (20, 22, 34), LINE, radius=14)
        if self.editing:
            draw_text(s, "ENTER YOUR NAME", rp.x + 20, rp.y + 24, 15, ACCENT2)
            self.field.rect.topleft = (rp.x + 20, rp.y + 56)
            self.field.rect.w = rp.w - 40
            self.field.draw(s, placeholder="Solver")
            draw_text(s, "letters, numbers, spaces  -  14 max",
                      rp.x + 20, rp.y + 124, 14, DIM)
        else:
            draw_text(s, "CURRENT PROFILE", rp.x + 20, rp.y + 24, 15, ACCENT2)
            p = self.g.player
            info = [("Name", p.name), ("Level", p.level),
                    ("Weapon", I.get(p.weapon)["name"]),
                    ("Gear 1", I.get(p.gear1)["name"]),
                    ("Gear 2", I.get(p.gear2)["name"]),
                    ("Accessory 1", I.get(p.acc1)["name"] if p.acc1 else "-"),
                    ("Accessory 2", I.get(p.acc2)["name"] if p.acc2 else "-"),
                    ("Accessory 3", I.get(p.acc3)["name"] if p.acc3 else "-"),
                    ("Time bonus", "+%.1fs" % p.time_bonus),
                    ("Materials held", p.material_count()),
                    ("Prep buffs", ", ".join(b["kind"] for b in p.pending) or "none")]
            for i, (a, b) in enumerate(info):
                draw_text(s, a, rp.x + 20, rp.y + 58 + i * 30, 13, GREY)
                draw_text(s, str(b), rp.x + 20, rp.y + 73 + i * 30, 16, WHITE)
            wrap_text(s, "Global time scale multiplies every clock on top of the "
                         "per-stage difficulty you pick in stage select.",
                      rp.x + 20, rp.bottom - 72, rp.w - 40, 14, DIM)
        self.toast.draw(s)


# =================================================================
def fmt_secs(t):
    """17 -> '17s', 4.5 -> '4.5s', 150 -> '2m 30s' (rounded to read well)."""
    if t < 10:
        v = round(t * 2) / 2.0
        return ("%.1fs" % v).replace(".0s", "s")
    if t < 60:
        return "%ds" % round(t)
    if t >= 3600:
        h, m = divmod(int(round(t / 60.0)), 60)
        return "%dh" % h if m == 0 else "%dh %02dm" % (h, m)
    step = 5 if t < 180 else (15 if t < 600 else 30)
    m, sec = divmod(int(round(t / float(step)) * step), 60)
    return "%dm" % m if sec == 0 else "%dm %02ds" % (m, sec)


class PracticeScene(Scene):
    """
    Seaside Hotel (Game Bar, Night) - custom drill setup.
    Four dropdowns (type, difficulty, count, clock) and a START button.
    The clock choices are worked out from the chosen type's usual clock.
    """
    FIELD_Y, FIELD_STEP, FIELD_H = 112, 78, 46
    TIERS = [(3, "warm-up"), (6, "easy"), (9, "steady"), (12, "hard"),
             (15, "master"), (20, "beyond master")]

    def __init__(self, g, stage):
        self.g = g
        self.stage = stage
        self.toast = Toast()
        self.art = load_image("%s/%s.png" % (PREVIEW_DIR, stage["id"]),
                              (RIGHT_W - 28, 200), label=stage["name"],
                              color=(34, 28, 56))
        cfg = problems.practice_cfg(g.practice)
        w = LEFT_W - 40
        y = [self.FIELD_Y + k * self.FIELD_STEP for k in range(4)]
        self.dd_kind = Dropdown((PAD, y[0], w, self.FIELD_H), [], cfg["kind"],
                                max_rows=12)
        self.dd_diff = Dropdown((PAD, y[1], w, self.FIELD_H), [], cfg["diff"],
                                max_rows=11)
        self.dd_count = Dropdown((PAD, y[2], w, self.FIELD_H), [], cfg["count"])
        self.dd_time = Dropdown((PAD, y[3], w, self.FIELD_H), [], cfg["tmul"])
        if cfg["count"] not in PRACTICE_COUNTS:
            self.dd_count.value = min(PRACTICE_COUNTS,
                                      key=lambda n: abs(n - cfg["count"]))
        self.fields = [("QUESTION TYPE", self.dd_kind),
                       ("DIFFICULTY", self.dd_diff),
                       ("QUESTIONS", self.dd_count),
                       ("TIME PER QUESTION", self.dd_time)]
        self.focus = 0
        self.start_y = y[3] + self.FIELD_H + 30
        self.refresh()

    # ---- current settings ----------------------------------------
    @property
    def kind(self):
        return self.dd_kind.value

    @property
    def diff(self):
        return self.dd_diff.value

    @property
    def count(self):
        return self.dd_count.value

    @property
    def tmul(self):
        return self.dd_time.value

    def cfg(self):
        return {"kind": self.kind, "diff": self.diff, "count": self.count,
                "tmul": self.tmul}

    def std(self, kind=None):
        return problems.std_time(kind or self.kind, self.diff)

    def clock_text(self):
        if not self.tmul:
            return "no limit"
        st = self.std()
        if st is None:
            return "x%g the usual clock" % self.tmul
        return "%s each" % fmt_secs(max(1.5, st * self.tmul))

    def total_text(self, n):
        st = self.std()
        if not self.tmul or st is None:
            return ""
        return "up to %s" % fmt_secs(n * max(1.5, st * self.tmul))

    def tier(self, lv):
        return next(name for top, name in self.TIERS if lv <= top)

    # ---- rows (rebuilt whenever anything changes) ------------------
    def refresh(self):
        kinds = [(problems.MIX, problems.practice_label(problems.MIX),
                  "%d types" % len(KINDS)),
                 (None, "Quick drills")]
        for k, _, _ in problems.DRILLS:
            kinds.append((k, problems.practice_label(k),
                          "~" + fmt_secs(self.std(k))))
        for title, ks in problems.KIND_GROUPS:
            kinds.append((None, title))
            for k in ks:
                kinds.append((k, KIND_LABEL[k], "~" + fmt_secs(self.std(k))))
        self.dd_kind.set_rows(kinds)

        sums = self.kind in problems.DRILL_OP or self.kind == "arith"
        diffs = [(None, "Stage range")]
        for lv in range(1, problems.MAXD + 1):
            if lv == problems.STAGE_MAXD + 1:
                diffs.append((None, "Practice only"))
            note = self.tier(lv)
            if sums:
                note = "up to {:,}".format(ARITH_HI[lv])
            elif lv >= problems.FRACD:
                note += ", fractions"
            diffs.append((lv, "Level %d" % lv, note))
        self.dd_diff.set_rows(diffs)

        self.dd_count.set_rows([(n, "%d questions" % n, self.total_text(n))
                                for n in PRACTICE_COUNTS])

        st = self.std()
        times = []
        for m in problems.PRACTICE_TMULS:
            if not m:
                times.append((0, "No time limit", "pays the least"))
            elif st is None:
                times.append((m, "Usual clock" if m == 1 else
                              "x%g the usual clock" % m, "varies by type"))
            else:
                times.append((m, fmt_secs(max(1.5, st * m)),
                              "usual" if m == 1 else "x%g" % m))
        self.dd_time.set_rows(times)

    # ---- actions ---------------------------------------------------
    def open_dd(self):
        return next((dd for _, dd in self.fields if dd.open), None)

    def save_cfg(self):
        self.g.practice = self.cfg()
        self.g.save()

    def start(self):
        self.save_cfg()
        self.g.goto(BattleScene(self.g, self.stage, 1, custom=self.cfg()),
                    "battle")

    def back(self):
        self.save_cfg()
        self.g.goto(SelectionScene(self.g), "slide_back")

    def handle(self, e):
        dd = self.open_dd()
        if dd is not None:                    # an open list is modal
            if dd.handle(e) == "changed":
                self.refresh()
            return
        for k, (_, dd) in enumerate(self.fields):
            if dd.handle(e):
                self.focus = k
                return
        if e.type == pygame.MOUSEMOTION:
            for k, (_, dd) in enumerate(self.fields):
                if dd.rect.collidepoint(e.pos):
                    self.focus = k
        elif e.type == pygame.MOUSEBUTTONUP and e.button == 1:
            if clicked("prstart", e):
                self.start()
            elif clicked("prback", e):
                self.back()
        elif e.type == pygame.KEYDOWN:
            dd = self.fields[self.focus][1]
            if e.key == pygame.K_ESCAPE:
                self.back()
            elif e.key in (pygame.K_RETURN, pygame.K_KP_ENTER):
                self.start()
            elif e.key in (pygame.K_UP, pygame.K_w):
                self.focus = (self.focus - 1) % len(self.fields)
            elif e.key in (pygame.K_DOWN, pygame.K_s, pygame.K_TAB):
                self.focus = (self.focus + 1) % len(self.fields)
            elif e.key in (pygame.K_LEFT, pygame.K_a):
                if dd.step(-1):
                    self.refresh()
            elif e.key in (pygame.K_RIGHT, pygame.K_d):
                if dd.step(1):
                    self.refresh()
            elif e.key == pygame.K_SPACE:
                dd.open_list()

    def update(self, dt):
        for _, dd in self.fields:
            dd.update(dt)
        self.toast.update(dt)

    def draw(self, s):
        backdrop(s, "PRACTICE  -  GAME BAR, NIGHT",
                 "pick anything to drill, then press START (or Enter)")
        for k, (label, dd) in enumerate(self.fields):
            dd.focus = (k == self.focus)
            draw_text(s, label, PAD + 2, dd.rect.y - 19, 12,
                      ACCENT2 if dd.focus else DIM)
            dd.draw(s)
        Button("prstart", PAD, self.start_y, LEFT_W - 40, 56, "START  >",
               size=22, accent=GOOD, img="btn_begin").draw(s)
        draw_text(s, "arrows: pick and change   -   space: open list   -   "
                     "Esc: back", PAD + 2, self.start_y + 70, 12, DIM,
                  max_w=LEFT_W - 40)
        drawui(s, PAD, 18, 150, 44, "prback", "< BACK", size=17,
               img="btn_back")

        rp = pygame.Rect(RIGHT_X, 56, RIGHT_W, SCREEN_H - 112)
        shadow(s, rp, margin=16, radius=16, alpha=118)
        panel(s, rp, (20, 22, 34), LINE, radius=14)
        s.blit(self.art, (rp.x + 14, rp.y + 14))
        tx, tw = rp.x + 18, rp.w - 36
        y = rp.y + 226
        title = problems.practice_label(self.kind)
        fit_text(s, title, tx, y + 12, tw, 22, WHITE, bold=True, midleft=True)
        y += 30
        if self.kind == problems.MIX:
            blurb = "A random type every question, from all %d." % len(KINDS)
        elif self.kind in problems.DRILL_OP:
            blurb = "Plain sums at speed. Numbers grow with the level."
        else:
            blurb = "Trains %s." % KIND_BLURB[self.kind]
        y = wrap_text(s, blurb, tx, y, tw, 14, ACCENT2, max_lines=2)
        y += 4
        y = wrap_text(s, "The Game Console has one bar per question. Each "
                         "correct answer knocks one off; a wrong one costs "
                         "you 3 HP. Questions follow each other with no "
                         "button presses. Esc ends early.",
                      tx, y, tw, 13, GREY, max_lines=4)
        y += 8
        lv_note = self.tier(self.diff)
        rows = [("Difficulty", "Level %d of %d   (%s)"
                 % (self.diff, problems.MAXD, lv_note)),
                ("Questions", str(self.count)),
                ("Clock", self.clock_text())]
        tot = self.total_text(self.count)
        if tot:
            rows.append(("Session", tot))
        for a, b in rows:
            if y > rp.bottom - 56:
                break
            draw_text(s, a, tx, y, 13, GREY)
            draw_text(s, b, rp.right - 18, y + 7, 15, WHITE, right=True,
                      max_w=tw - 90)
            y += 24
        draw_text(s, "Gold and XP only. No materials, and it never counts as "
                     "a clear.", tx, rp.bottom - 30, 13, WARN, max_w=tw)
        dd = self.open_dd()
        if dd is not None:
            dd.draw_overlay(s)
        self.toast.draw(s)