# ============================================================
# ui.py  --  FULL REPLACEMENT  (v4.6)
#   image-backed buttons · release-to-activate · eased press
#   smooth scrolling · drop shadows · parallax-aware offsets
#   layered hit-testing · dropdowns
# ============================================================
import math
import random
import pygame
from settings import *
from assets import font, button_image

# ---- widget registry / shared pointer state ----------------------
_reg = {}            # name -> {"rect": Rect, "frame": int, "layer": int}
_state = {}          # name -> {"scale","pressed","hover"}
_down_name = None
_released_name = None
_frame = 0
_uid = [0]


def _next_uid(tag):
    _uid[0] += 1
    return "%s#%d" % (tag, _uid[0])


def begin_frame():
    """Called once per frame by Game before anything draws."""
    global _frame
    _frame += 1
    if _frame % 120 == 0:
        dead = [k for k, v in _reg.items() if _frame - v["frame"] > 240]
        for k in dead:
            _reg.pop(k, None)
            _state.pop(k, None)


def _st(name):
    s = _state.get(name)
    if s is None:
        s = {"scale": 1.0, "pressed": False, "hover": 0.0}
        _state[name] = s
    return s


def _register(name, rect, layer=0):
    """layer > 0 sits above everything at layer 0 (overlays, dropdowns)."""
    r = _reg.get(name)
    if r is None:
        _reg[name] = {"rect": pygame.Rect(rect), "frame": _frame, "layer": layer}
    else:
        r["rect"] = pygame.Rect(rect)
        r["frame"] = _frame
        r["layer"] = layer


def _unregister(prefix):
    """Forget every widget whose name starts with prefix (closed overlays)."""
    for k in [k for k in _reg if k.startswith(prefix)]:
        _reg.pop(k, None)


def _hit_name(pos):
    """Top-most live widget under pos: highest layer, then most recent."""
    best, bkey = None, None
    for name, r in _reg.items():
        if _frame - r["frame"] > 3:
            continue
        key = (r.get("layer", 0), r["frame"])
        if (bkey is None or key >= bkey) and r["rect"].collidepoint(pos):
            best, bkey = name, key
    return best


def feed(e):
    """Game feeds EVERY event here before the scene sees it."""
    global _down_name, _released_name
    if e.type == pygame.MOUSEBUTTONDOWN and e.button == 1:
        _released_name = None
        _down_name = _hit_name(e.pos)
        if _down_name:
            _st(_down_name)["pressed"] = True
    elif e.type == pygame.MOUSEBUTTONUP and e.button == 1:
        _released_name = _down_name
        for s in _state.values():
            s["pressed"] = False
        _down_name = None


def update_widgets(dt):
    """
    Ease every button toward its target look: sunk while held, lit while
    hovered. Exponential approach, so it settles without ringing.
    """
    dt = min(dt, 0.05)
    hot = _hit_name(pygame.mouse.get_pos())
    kp = 1.0 - math.exp(-BTN_PRESS_EASE * dt)
    kh = 1.0 - math.exp(-BTN_HOVER_EASE * dt)
    for name, s in _state.items():
        target = BTN_PRESS_SCALE if s["pressed"] else 1.0
        s["scale"] += (target - s["scale"]) * kp
        s["hover"] += ((1.0 if name == hot else 0.0) - s["hover"]) * kh


def clicked(name, e):
    """
    TRUE only when the mouse is RELEASED on `name` AND the press began
    on `name`. Dragging in from elsewhere never activates anything.
    """
    if e.type != pygame.MOUSEBUTTONUP or e.button != 1:
        return False
    if _released_name != name:
        return False
    r = _reg.get(name)
    return bool(r and r["rect"].collidepoint(e.pos))


def is_pressed(name):
    return _st(name)["pressed"]


def scale_of(name):
    return _st(name)["scale"]


def hover_of(name):
    return _st(name)["hover"]


# ---- drawing primitives ------------------------------------------
def _rgb(c):
    c = tuple(c)
    return c[:3] if len(c) >= 3 else (255, 255, 255)


def draw_text(surf, text, x, y, size=20, col=WHITE, center=False, right=False,
              midleft=False, bold=False, alpha=255):
    f = font(max(6, int(size)), bold)
    t = f.render(str(text), True, _rgb(col))
    if alpha < 255:
        t.set_alpha(alpha)
    r = t.get_rect()
    if center:
        r.center = (x, y)
    elif right:
        r.midright = (x, y)
    elif midleft:
        r.midleft = (x, y)
    else:
        r.topleft = (x, y)
    surf.blit(t, r)
    return r


def elide(text, size, max_w, bold=False):
    """Trim with an ellipsis until it fits max_w."""
    f = font(max(6, int(size)), bold)
    t = str(text)
    if f.size(t)[0] <= max_w:
        return t
    while t and f.size(t + "...")[0] > max_w:
        t = t[:-1]
    return (t + "...") if t else "..."


def draw_text(surf, text, x, y, size=20, col=WHITE, center=False, right=False,
              midleft=False, bold=False, alpha=255, max_w=None):
    """max_w auto-elides. Nothing can silently run past its budget."""
    size = max(6, int(size))
    t = str(text)
    if max_w is not None:
        t = elide(t, size, max_w, bold)
    f = font(size, bold)
    surf_t = f.render(t, True, _rgb(col))
    if alpha < 255:
        surf_t.set_alpha(alpha)
    r = surf_t.get_rect()
    if center:
        r.center = (x, y)
    elif right:
        r.midright = (x, y)
    elif midleft:
        r.midleft = (x, y)
    else:
        r.topleft = (x, y)
    surf.blit(surf_t, r)
    return r


def fit_text(surf, text, x, y, max_w, size=20, col=WHITE, min_size=None,
             bold=False, center=False, right=False, midleft=False,
             alpha=255):
    """Shrink the font until it fits, then elide as a last resort."""
    min_size = TEXT_MIN_SIZE if min_size is None else min_size
    s = max(6, int(size))
    t = str(text)
    while s > min_size and font(s, bold).size(t)[0] > max_w:
        s -= 1
    return draw_text(surf, t, x, y, s, col, center=center, right=right,
                     midleft=midleft, bold=bold, alpha=alpha, max_w=max_w)


def _wrap_lines(text, width, size, bold=False):
    """Split into drawable lines. Honours explicit \\n and long words."""
    f = font(max(6, int(size)), bold)
    out = []
    for para in str(text).replace("\r", "").split("\n"):
        para = para.strip()
        if not para:
            out.append("")
            continue
        line = ""
        for w in para.split(" "):
            if not w:
                continue
            test = (line + " " + w).strip()
            if f.size(test)[0] <= width or not line:
                line = test
                continue
            out.append(line)
            # a single word wider than the box gets hard-broken
            while f.size(w)[0] > width and len(w) > 1:
                cut = len(w)
                while cut > 1 and f.size(w[:cut])[0] > width:
                    cut -= 1
                out.append(w[:cut])
                w = w[cut:]
            line = w
        if line:
            out.append(line)
    return out


def wrap_text(surf, text, x, y, width, size=18, col=WHITE, gap=5,
              max_lines=99, bold=False, max_y=None):
    """
    Returns the TRUE bottom y of what was drawn, so callers can chain
    safely. max_y hard-stops drawing before a boundary.
    """
    size = max(6, int(size))
    f = font(size, bold)
    lh = f.get_height() + gap
    lines = _wrap_lines(text, width, size, bold)
    if len(lines) > max_lines:
        lines = lines[:max_lines]
        if lines:
            lines[-1] = elide(lines[-1] + " ...", size, width, bold)
    yy = y
    for ln in lines:
        if max_y is not None and yy + f.get_height() > max_y:
            break
        if ln:
            surf.blit(f.render(ln, True, _rgb(col)), (x, yy))
        yy += lh
    return yy


def text_height(text, width, size=18, gap=5, max_lines=99, bold=False):
    """Measure a wrapped block WITHOUT drawing it. Use it to reserve space."""
    size = max(6, int(size))
    n = min(max_lines, len(_wrap_lines(text, width, size, bold)))
    return n * (font(size, bold).get_height() + gap)


def row_split(total_w, right_text, right_size, pad=14, bold=False):
    """Width budget for a left label sharing a row with a right label."""
    rw = font(max(6, int(right_size)), bold).size(str(right_text))[0]
    return max(24, total_w - rw - pad * 2)


def panel(surf, rect, col=PANEL, border=LINE, radius=10, width=2):
    pygame.draw.rect(surf, _rgb(col), rect, border_radius=radius)
    if width and border:
        pygame.draw.rect(surf, _rgb(border), rect, width, border_radius=radius)


_shadow_cache = {}


def shadow(surf, rect, margin=SHADOW_MARGIN, radius=18, alpha=118, drop=5):
    """Soft translucent rounded shadow sitting UNDER a panel."""
    r = pygame.Rect(rect).inflate(margin * 2, margin * 2)
    r.y += drop
    key = (r.w, r.h, radius, alpha, margin)
    s = _shadow_cache.get(key)
    if s is None:
        s = pygame.Surface((r.w, r.h), pygame.SRCALPHA)
        layers = max(3, margin // 3)
        for i in range(layers):
            f = i / float(layers)
            pad = int(margin * f)
            a = int(alpha * (1.0 - f) / layers * 2.6)
            if a <= 0:
                continue
            pygame.draw.rect(s, (0, 0, 0, a),
                             pygame.Rect(pad, pad, r.w - pad * 2, r.h - pad * 2),
                             border_radius=radius + margin - pad)
        _shadow_cache[key] = s
    surf.blit(s, r)


def bar(surf, rect, frac, fg, bg=(38, 40, 54), border=LINE, radius=6):
    frac = max(0.0, min(1.0, frac))
    rect = pygame.Rect(rect)
    pygame.draw.rect(surf, _rgb(bg), rect, border_radius=radius)
    inner = pygame.Rect(rect.x, rect.y, int(rect.w * frac), rect.h)
    if inner.w > 3:
        pygame.draw.rect(surf, _rgb(fg), inner, border_radius=radius)
    pygame.draw.rect(surf, _rgb(border), rect, 2, border_radius=radius)


def vgrad(surf, rect, top, bottom):
    r = pygame.Rect(rect)
    for i in range(r.h):
        f = i / max(1, r.h - 1)
        c = (int(top[0] + (bottom[0] - top[0]) * f),
             int(top[1] + (bottom[1] - top[1]) * f),
             int(top[2] + (bottom[2] - top[2]) * f))
        pygame.draw.line(surf, c, (r.x, r.y + i), (r.right, r.y + i))


def scrollbar(surf, track, frac_visible, frac_pos):
    if frac_visible >= 1.0:
        return
    t = pygame.Rect(track)
    pygame.draw.rect(surf, (30, 32, 46), t, border_radius=3)
    h = max(28, int(t.h * frac_visible))
    y = t.y + int((t.h - h) * max(0.0, min(1.0, frac_pos)))
    pygame.draw.rect(surf, GREY, (t.x, y, t.w, h), border_radius=3)


def star_poly(cx, cy, r):
    pts = []
    for i in range(10):
        ang = -math.pi / 2 + i * math.pi / 5
        rad = r if i % 2 == 0 else r * 0.44
        pts.append((cx + rad * math.cos(ang), cy + rad * math.sin(ang)))
    return pts


def draw_stars(surf, x, y, n, size=7, gap=4, special=False):
    col = STAR_COL.get(5 if special else n, GREY)
    if special:
        d = size + 2
        pygame.draw.polygon(surf, col, [(x + d, y - d), (x + 2 * d, y),
                                        (x + d, y + d), (x, y)])
        draw_text(surf, "SPECIAL", x + 2 * d + 8, y, 12, col, midleft=True)
        return
    for i in range(n):
        cx = x + size + i * (size * 2 + gap - 4)
        pygame.draw.polygon(surf, col, star_poly(cx, y, size))


# ------------------------------------------------------------------
def _btn_face(surf, rect, name, img_id, enabled, accent, bgcolor, selected):
    """Image if one exists, otherwise the procedural panel."""
    s = _st(name)
    state = "press" if s["pressed"] else ("hover" if s["hover"] > .5 else "idle")
    im = button_image(img_id, (rect.w, rect.h), state) if enabled else None
    if im is not None:
        if s["hover"] > 0.02 and state == "idle":
            im = im.copy()
            im.fill((int(26 * s["hover"]), int(26 * s["hover"]),
                     int(26 * s["hover"]), 0), special_flags=pygame.BLEND_RGB_ADD)
        surf.blit(im, rect)
        if selected:
            pygame.draw.rect(surf, _rgb(accent), rect, 3, border_radius=10)
        return True
    h = s["hover"]
    if not enabled:
        c, bd = (34, 35, 44), LINE
    elif selected or s["pressed"]:
        c, bd = PANEL_HI, accent
    else:
        c = (int(bgcolor[0] + (PANEL_HI[0] - bgcolor[0]) * h),
             int(bgcolor[1] + (PANEL_HI[1] - bgcolor[1]) * h),
             int(bgcolor[2] + (PANEL_HI[2] - bgcolor[2]) * h))
        bd = (int(LINE[0] + (accent[0] - LINE[0]) * h),
              int(LINE[1] + (accent[1] - LINE[1]) * h),
              int(LINE[2] + (accent[2] - LINE[2]) * h))
    panel(surf, rect, c, bd, radius=10, width=3 if selected else 2)
    return False


class Button:
    """
    Immediate-mode friendly: rebuilt every frame, but its press/hover
    state lives in the module registry keyed by `name`.
    """

    def __init__(self, name, x, y, w, h, text="", bottom_left=False,
                 enabled=True, txtcolor=WHITE, bgcolor=PANEL, size=20,
                 accent=ACCENT, selected=False, img=None, offset=(0, 0)):
        if bottom_left:
            y = SCREEN_H - y - h
        self.name = name
        self.rect = pygame.Rect(x, y, w, h)
        self.text, self.enabled = text, enabled
        self.txtcolor, self.bgcolor, self.size = txtcolor, bgcolor, size
        self.accent, self.selected = accent, selected
        self.img = img or name
        self.offset = offset
        if enabled:
            _register(name, self.rect)
        self.hover = _st(name)["hover"] > 0.5

    def hit(self, pos):
        return self.enabled and self.rect.collidepoint(pos)

    def clicked(self, e):
        return self.enabled and clicked(self.name, e)

    def update(self, mouse=None):     # legacy no-op, animation is global
        return self

    def draw(self, surf):
        sc = _st(self.name)["scale"] if self.enabled else 1.0
        r = self.rect.move(self.offset)
        dw, dh = int(r.w * (sc - 1.0)), int(r.h * (sc - 1.0))
        r = r.inflate(dw, dh)
        _btn_face(surf, r, self.name, self.img, self.enabled, self.accent,
                  self.bgcolor, self.selected)
        # label size is FIXED - scaling it made the text jitter as the
        # press eased through integer font sizes
        draw_text(surf, self.text, r.centerx, r.centery, self.size,
                  self.txtcolor if self.enabled else DIM, center=True)


def drawui(surf, x, y, width, height, name, text="", txtcolor=WHITE,
           bgcolor=PANEL, enabled=True, size=20, img=None, offset=(0, 0)):
    """Your original signature. Origin = BOTTOM-LEFT corner."""
    b = Button(name, x, y, width, height, text, bottom_left=True,
               enabled=enabled, txtcolor=txtcolor, bgcolor=bgcolor, size=size,
               img=img, offset=offset)
    b.draw(surf)
    return b


def checkmousepos(name, pos=None):
    """Legacy hover/containment test. Use clicked() for activation."""
    r = _reg.get(name)
    return bool(r and r["rect"].collidepoint(pos or pygame.mouse.get_pos()))


# ------------------------------------------------------------------
class MenuList:
    """Vertical nav. Rows are real buttons: image, press, release-click."""

    def __init__(self, items, x, y, w=380, h=54, gap=12, size=22, view_h=None,
                 tag="menu"):
        self.items = items
        self.x, self.y, self.w, self.h = x, y, w, h
        self.gap, self.size = gap, size
        self.view_h = view_h
        self.scroll = 0.0
        self.scroll_t = 0.0
        self.i = 0
        self.offset = (0, 0)           # parallax, visual only
        self.key = _next_uid(tag)
        self._rects = []
        self._down_i = None
        self._snap()

    def name_of(self, k):
        return "%s:%d" % (self.key, k)

    def total_h(self):
        return len(self.items) * (self.h + self.gap) - self.gap

    def viewport(self):
        return self.view_h if self.view_h else self.total_h()

    def max_scroll(self):
        return max(0.0, self.total_h() - self.viewport())

    def layout(self):
        self._rects = [pygame.Rect(self.x,
                                   int(self.y + k * (self.h + self.gap) - self.scroll),
                                   self.w, self.h)
                       for k in range(len(self.items))]
        return self._rects

    def ensure_visible(self):
        if not self.view_h:
            return
        top = self.i * (self.h + self.gap)
        bot = top + self.h
        if top - self.scroll_t < 0:
            self.scroll_t = top
        elif bot - self.scroll_t > self.view_h:
            self.scroll_t = bot - self.view_h
        self.scroll_t = max(0.0, min(self.max_scroll(), self.scroll_t))

    def _snap(self):
        for _ in range(len(self.items)):
            if self.items[self.i].get("enabled", True):
                return
            self.i = (self.i + 1) % len(self.items)

    def move(self, d):
        for _ in range(len(self.items)):
            self.i = (self.i + d) % len(self.items)
            if self.items[self.i].get("enabled", True):
                break
        self.ensure_visible()

    def activate(self):
        it = self.items[self.i]
        if it.get("enabled", True) and it.get("action"):
            it["action"]()

    def update(self, dt):
        self.scroll += (self.scroll_t - self.scroll) * min(1.0, dt * 15)
        if abs(self.scroll_t - self.scroll) < 0.4:
            self.scroll = self.scroll_t

    def handle(self, e):
        self.layout()
        if e.type == pygame.KEYDOWN:
            if e.key in (pygame.K_UP, pygame.K_w):
                self.move(-1)
            elif e.key in (pygame.K_DOWN, pygame.K_s):
                self.move(1)
            elif e.key in (pygame.K_RETURN, pygame.K_KP_ENTER, pygame.K_SPACE):
                self.activate()
        elif e.type == pygame.MOUSEWHEEL and self.view_h:
            self.scroll_t = max(0.0, min(self.max_scroll(),
                                         self.scroll_t - e.y * 64))
        elif e.type == pygame.MOUSEMOTION:
            for k, r in enumerate(self._rects):
                if r.collidepoint(e.pos) and self.items[k].get("enabled", True):
                    self.i = k
        elif e.type == pygame.MOUSEBUTTONUP and e.button == 1:
            for k, it in enumerate(self.items):
                if it.get("enabled", True) and clicked(self.name_of(k), e):
                    self.i = k
                    self.activate()
                    break

    def draw(self, s):

        self.layout()

        ox, oy = self.offset

        clip = None

        if self.view_h:

            clip = s.get_clip()

            s.set_clip(pygame.Rect(self.x - 10 + ox, self.y + oy,

                                   self.w + 24, self.view_h))

        for k, it in enumerate(self.items):

            r = self._rects[k]

            if self.view_h and (r.bottom < self.y - 8

                                or r.y > self.y + self.view_h + 8):

                continue

            en = it.get("enabled", True)

            name = self.name_of(k)

            if en:

                _register(name, r)

            sel = (k == self.i and en)

            sc = _st(name)["scale"] if en else 1.0

            dr = r.move(ox, oy)

            dr = dr.inflate(int(dr.w * (sc - 1.0)), int(dr.h * (sc - 1.0)))

            _btn_face(s, dr, name, it.get("img", "btn_row"), en, ACCENT,

                      PANEL, sel)

            if sel:

                pygame.draw.rect(s, ACCENT, (dr.x, dr.y + 8, 5, dr.h - 16),

                                 border_radius=3)

            draw_text(s, it["label"], dr.x + 22, dr.centery, self.size,

                      WHITE if en else DIM, midleft=True)

            if it.get("note"):

                draw_text(s, it["note"], dr.right - 18, dr.centery, 15,

                          ACCENT2 if en else DIM, right=True)

        if clip is not None:

            s.set_clip(clip)

        if self.view_h and self.max_scroll() > 0:

            scrollbar(s, (self.x + self.w + 10 + ox, self.y + oy, 5, self.view_h),

                      self.viewport() / float(self.total_h()),

                      self.scroll / self.max_scroll())


# ------------------------------------------------------------------
class Tabs:
    """Category sidebar. self.key is the SELECTED CATEGORY (not a uid)."""

    def __init__(self, items, x, y, w=TAB_W, h=42, gap=5, size=17, tag="tab"):
        self.items = items
        self.x, self.y, self.w, self.h, self.gap, self.size = x, y, w, h, gap, size
        self.uid = _next_uid(tag)
        self.key = items[0][0]
        self.sel_y = float(y)
        self._rects = []

    def name_of(self, k):
        return "%s:%d" % (self.uid, k)

    def layout(self):
        self._rects = [pygame.Rect(self.x, self.y + k * (self.h + self.gap),
                                   self.w, self.h)
                       for k in range(len(self.items))]
        return self._rects

    def bottom(self):
        return self.y + len(self.items) * (self.h + self.gap)

    def index(self):
        for i, (k, _) in enumerate(self.items):
            if k == self.key:
                return i
        return 0

    def update(self, dt):
        t = self.y + self.index() * (self.h + self.gap)
        self.sel_y += (t - self.sel_y) * min(1.0, dt * 16)

    def handle(self, e):
        self.layout()
        if e.type == pygame.MOUSEBUTTONUP and e.button == 1:
            for k in range(len(self.items)):
                if clicked(self.name_of(k), e):
                    self.key = self.items[k][0]
                    return True
        elif e.type == pygame.KEYDOWN and e.key in (pygame.K_q, pygame.K_e,
                                                    pygame.K_TAB):
            d = -1 if e.key == pygame.K_q else 1
            self.key = self.items[(self.index() + d) % len(self.items)][0]
            return True
        return False

    def draw(self, s):

        self.layout()

        marker = pygame.Rect(self.x - 6, int(self.sel_y) + 6, 4, self.h - 12)

        pygame.draw.rect(s, ACCENT, marker, border_radius=2)

        for k, (key, label) in enumerate(self.items):

            r = self._rects[k]

            name = self.name_of(k)

            _register(name, r)

            sel = (key == self.key)

            sc = _st(name)["scale"]

            dr = r.inflate(int(r.w * (sc - 1.0)), int(r.h * (sc - 1.0)))

            _btn_face(s, dr, name, "btn_tab", True, ACCENT,

                      PANEL_HI if sel else DARK2, sel)

            draw_text(s, label, dr.x + 18, dr.centery, self.size,

                      WHITE if sel else GREY, midleft=True)

# ------------------------------------------------------------------
class ScrollPanel:
    """Off-screen content buffer with a smooth scrolled viewport."""

    def __init__(self, rect, content_h=1600):
        self.rect = pygame.Rect(rect)
        self.buf = pygame.Surface((self.rect.w, content_h), pygame.SRCALPHA)
        self.content_h = content_h
        self.used_h = 0
        self.scroll = 0.0
        self.scroll_t = 0.0

    def begin(self):
        self.buf.fill((0, 0, 0, 0))
        return self.buf

    def end(self, used_h):
        self.used_h = max(0, used_h)

    def max_scroll(self):
        return max(0.0, self.used_h - self.rect.h)

    def update(self, dt):
        self.scroll_t = max(0.0, min(self.max_scroll(), self.scroll_t))
        self.scroll += (self.scroll_t - self.scroll) * min(1.0, dt * 15)

    def handle(self, e):
        if e.type == pygame.MOUSEWHEEL and self.rect.collidepoint(
                pygame.mouse.get_pos()):
            self.scroll_t = max(0.0, min(self.max_scroll(),
                                         self.scroll_t - e.y * 58))
            return True
        if e.type == pygame.KEYDOWN and self.max_scroll() > 0:
            if e.key == pygame.K_PAGEDOWN:
                self.scroll_t = min(self.max_scroll(),
                                    self.scroll_t + self.rect.h * 0.8)
                return True
            if e.key == pygame.K_PAGEUP:
                self.scroll_t = max(0.0, self.scroll_t - self.rect.h * 0.8)
                return True
        return False

    def blit(self, s):
        self.scroll = max(0.0, min(self.max_scroll(), self.scroll))
        s.blit(self.buf, self.rect, pygame.Rect(0, int(self.scroll),
                                                self.rect.w, self.rect.h))
        if self.max_scroll() > 0:
            scrollbar(s, (self.rect.right - 8, self.rect.y + 6, 5,
                          self.rect.h - 12),
                      self.rect.h / float(max(1, self.used_h)),
                      self.scroll / self.max_scroll())


# ------------------------------------------------------------------
class Dropdown:
    """
    A field that opens a scrollable pick-list over everything else.

    rows: (value, label, note) for a choice, or (None, title) for a group
    header. While open, the list sits on overlay layers, so nothing under
    it can be hovered or clicked; send it every event until it closes.
    Draw the field with draw(), and the list LAST with draw_overlay().

    handle() returns False (not ours), True (consumed) or "changed".
    """
    ROW_H = 34
    HDR_H = 28
    PAD_IN = 6

    def __init__(self, rect, rows, value, size=18, max_rows=10, tag="dd"):
        self.rect = pygame.Rect(rect)
        self.size, self.max_rows = size, max_rows
        self.key = _next_uid(tag)
        self.open = False
        self.focus = False              # keyboard focus, set by the scene
        self.hi = 0                     # highlighted row while open
        self.scroll = self.scroll_t = 0.0
        self.value = value
        self.set_rows(rows)

    # ---- data --------------------------------------------------------
    def set_rows(self, rows, value=None):
        self.rows = []
        for r in rows:
            if r[0] is None:
                self.rows.append({"hdr": True, "label": r[1]})
            else:
                self.rows.append({"hdr": False, "value": r[0], "label": r[1],
                                  "note": r[2] if len(r) > 2 else ""})
        if value is not None:
            self.value = value
        if self.index_of(self.value) is None:
            first = [r["value"] for r in self.rows if not r["hdr"]]
            if first:
                self.value = first[0]

    def index_of(self, value):
        for i, r in enumerate(self.rows):
            if not r["hdr"] and r["value"] == value:
                return i
        return None

    def current(self):
        return self.rows[self.index_of(self.value)]

    def step(self, d):
        """Select the previous / next choice without opening the list."""
        i = self._next_choice(self.index_of(self.value), d)
        if i is None:
            return False
        self.value = self.rows[i]["value"]
        return True

    def _next_choice(self, i, d):
        j = i + d
        while 0 <= j < len(self.rows):
            if not self.rows[j]["hdr"]:
                return j
            j += d
        return None

    # ---- geometry ----------------------------------------------------
    def _layout(self):
        out, y = [], 0
        for r in self.rows:
            h = self.HDR_H if r["hdr"] else self.ROW_H
            out.append((y, h))
            y += h
        return out, y

    def _view_h(self):
        return min(self._layout()[1], self.max_rows * self.ROW_H)

    def list_rect(self):
        view = self._view_h() + self.PAD_IN * 2
        below = SCREEN_H - 12 - self.rect.bottom - 4
        above = self.rect.y - 12 - 4
        if view > below and above > below:
            view = min(view, above)
            return pygame.Rect(self.rect.x, self.rect.y - 4 - view,
                               self.rect.w, view)
        return pygame.Rect(self.rect.x, self.rect.bottom + 4, self.rect.w,
                           min(view, below))

    def _inner(self):
        return self.list_rect().inflate(-4, -self.PAD_IN * 2)

    def _max_scroll(self):
        return max(0.0, self._layout()[1] - self._inner().h)

    def _row_name(self, i):
        return "%s:row%d" % (self.key, i)

    def _row_at(self, pos):
        inner = self._inner()
        if not inner.collidepoint(pos):
            return None
        y = pos[1] - inner.y + self.scroll
        for i, (ry, h) in enumerate(self._layout()[0]):
            if ry <= y < ry + h:
                return None if self.rows[i]["hdr"] else i
        return None

    def _ensure_visible(self, i):
        lay, _ = self._layout()
        top, h = lay[i]
        if i > 0 and self.rows[i - 1]["hdr"]:       # keep its header in view
            top = lay[i - 1][0]
        view = self._inner().h
        if top < self.scroll_t:
            self.scroll_t = top
        elif lay[i][0] + h > self.scroll_t + view:
            self.scroll_t = lay[i][0] + h - view
        self.scroll_t = max(0.0, min(self._max_scroll(), self.scroll_t))

    # ---- open / close ------------------------------------------------
    def open_list(self):
        self.open = True
        self.hi = self.index_of(self.value)
        lay, _ = self._layout()
        # open with the current choice in the middle of the list
        self.scroll_t = lay[self.hi][0] - (self._inner().h - self.ROW_H) / 2.0
        self.scroll_t = max(0.0, min(self._max_scroll(), self.scroll_t))
        self.scroll = self.scroll_t

    def close(self):
        self.open = False
        _unregister(self.key + ":")

    def _pick(self, i):
        if i is None or self.rows[i]["hdr"]:
            return True
        old = self.value
        self.value = self.rows[i]["value"]
        self.close()
        return "changed" if self.value != old else True

    def _move(self, d):
        j = self._next_choice(self.hi, d)
        if j is not None:
            self.hi = j
            self._ensure_visible(j)

    # ---- events ------------------------------------------------------
    def handle(self, e):
        if not self.open:
            if e.type == pygame.MOUSEBUTTONUP and e.button == 1 \
                    and clicked(self.key, e):
                self.open_list()
                return True
            return False
        if e.type == pygame.MOUSEWHEEL:
            self.scroll_t = max(0.0, min(self._max_scroll(),
                                         self.scroll_t - e.y * self.ROW_H * 1.5))
        elif e.type == pygame.MOUSEMOTION:
            i = self._row_at(e.pos)
            if i is not None:
                self.hi = i
        elif e.type == pygame.MOUSEBUTTONUP and e.button == 1:
            for i, r in enumerate(self.rows):
                if not r["hdr"] and clicked(self._row_name(i), e):
                    return self._pick(i)
            if clicked(self.key, e) or clicked(self.key + ":veil", e):
                self.close()
        elif e.type == pygame.KEYDOWN:
            page = max(1, self.max_rows - 1)
            if e.key == pygame.K_ESCAPE:
                self.close()
            elif e.key in (pygame.K_RETURN, pygame.K_KP_ENTER, pygame.K_SPACE):
                return self._pick(self.hi)
            elif e.key == pygame.K_UP:
                self._move(-1)
            elif e.key == pygame.K_DOWN:
                self._move(1)
            elif e.key == pygame.K_PAGEUP:
                for _ in range(page):
                    self._move(-1)
            elif e.key == pygame.K_PAGEDOWN:
                for _ in range(page):
                    self._move(1)
            elif e.key == pygame.K_HOME:
                self.hi = self._next_choice(-1, 1)
                self._ensure_visible(self.hi)
            elif e.key == pygame.K_END:
                self.hi = self._next_choice(len(self.rows), -1)
                self._ensure_visible(self.hi)
            elif e.unicode and e.unicode.isalnum():
                # type a letter to jump to the next choice starting with it
                ch, n = e.unicode.lower(), len(self.rows)
                for k in range(1, n + 1):
                    j = (self.hi + k) % n
                    r = self.rows[j]
                    if not r["hdr"] and r["label"].lower().startswith(ch):
                        self.hi = j
                        self._ensure_visible(j)
                        break
        return True

    def update(self, dt):
        self.scroll += (self.scroll_t - self.scroll) * min(1.0, dt * 18)
        if abs(self.scroll_t - self.scroll) < 0.4:
            self.scroll = self.scroll_t

    # ---- drawing -----------------------------------------------------
    def draw(self, s):
        _register(self.key, self.rect, 2 if self.open else 0)
        sc = _st(self.key)["scale"]
        r = self.rect.inflate(int(self.rect.w * (sc - 1.0)),
                              int(self.rect.h * (sc - 1.0)))
        _btn_face(s, r, self.key, "btn_dropdown", True,
                  ACCENT2 if self.open else ACCENT, PANEL,
                  self.open or self.focus)
        cur = self.current()
        # chevron: down when closed, up when open
        cx, cy, k = r.right - 22, r.centery, 6
        pts = ([(cx - k, cy - 3), (cx + k, cy - 3), (cx, cy + 4)]
               if not self.open else
               [(cx - k, cy + 3), (cx + k, cy + 3), (cx, cy - 4)])
        pygame.draw.polygon(s, ACCENT2 if (self.open or self.focus) else GREY,
                            pts)
        right = r.right - 44
        if cur["note"]:
            nr = draw_text(s, cur["note"], right, cy, 14, ACCENT2, right=True,
                           max_w=r.w // 2 - 20)
            right = nr.x - 12
        fit_text(s, cur["label"], r.x + 18, cy, right - r.x - 18, self.size,
                 WHITE, midleft=True)

    def draw_overlay(self, s):
        if not self.open:
            return
        _register(self.key + ":veil", (0, 0, SCREEN_W, SCREEN_H), 1)
        lr = self.list_rect()
        inner = self._inner()
        shadow(s, lr, margin=14, radius=14, alpha=150, drop=6)
        panel(s, lr, (24, 26, 40), ACCENT2, radius=10)
        prev = s.get_clip()
        s.set_clip(inner)
        lay, total = self._layout()
        for i, (ry, h) in enumerate(lay):
            y = int(inner.y + ry - self.scroll)
            if y + h < inner.y or y > inner.bottom:
                continue
            row = self.rows[i]
            rr = pygame.Rect(inner.x, y, inner.w, h)
            if row["hdr"]:
                t = draw_text(s, row["label"].upper(), rr.x + 14,
                              rr.centery + 3, 12, ACCENT2, midleft=True)
                pygame.draw.line(s, LINE, (t.right + 10, t.centery),
                                 (rr.right - 14, t.centery), 1)
                continue
            vis = rr.clip(inner)
            if vis.h > 4:
                _register(self._row_name(i), vis, 2)
            on = (row["value"] == self.value)
            if i == self.hi:
                pygame.draw.rect(s, PANEL_HI, rr.inflate(-8, -4),
                                 border_radius=7)
            if on:
                pygame.draw.rect(s, ACCENT, (rr.x + 8, rr.y + 9, 4, h - 18),
                                 border_radius=2)
            right = rr.right - 16
            if row["note"]:
                nr = draw_text(s, row["note"], right, rr.centery, 13,
                               ACCENT2 if i == self.hi else GREY, right=True,
                               max_w=rr.w // 2 - 16)
                right = nr.x - 10
            fit_text(s, row["label"], rr.x + 22, rr.centery, right - rr.x - 22,
                     16, ACCENT if on else (WHITE if i == self.hi
                                            else (206, 210, 224)),
                     midleft=True)
        s.set_clip(prev)
        if total > inner.h:
            scrollbar(s, (lr.right - 9, inner.y + 2, 4, inner.h - 4),
                      inner.h / float(total),
                      self.scroll / max(1.0, self._max_scroll()))


# ------------------------------------------------------------------
class Toast:
    def __init__(self):
        self.text = ""
        self.col = ACCENT2
        self.life = 0.0

    def show(self, text, col=ACCENT2, life=2.6):
        self.text, self.col, self.life = text, col, life

    def update(self, dt):
        self.life = max(0.0, self.life - dt)

    def draw(self, s):
        if self.life <= 0 or not self.text:
            return
        f = font(17)
        w = f.size(self.text)[0] + 44
        r = pygame.Rect(0, 0, min(w, SCREEN_W - 80), 46)
        r.center = (SCREEN_W // 2, SCREEN_H - 64)
        a = min(1.0, self.life / 0.45)
        shadow(s, r, margin=10, radius=12, alpha=int(90 * a), drop=4)
        srf = pygame.Surface((r.w, r.h), pygame.SRCALPHA)
        pygame.draw.rect(srf, (18, 20, 32, int(240 * a)), srf.get_rect(),
                         border_radius=11)
        pygame.draw.rect(srf, _rgb(self.col) + (int(255 * a),), srf.get_rect(), 2,
                         border_radius=11)
        s.blit(srf, r)
        draw_text(s, self.text, r.centerx, r.centery, 17, self.col, center=True,
                  alpha=int(255 * a))


# ------------------------------------------------------------------
class TextInput:
    NUM = "0123456789-./"
    ALPHA = ("abcdefghijklmnopqrstuvwxyz"
             "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789 _-")

    def __init__(self, rect, maxlen=14, size=34, mode="num"):
        self.rect = pygame.Rect(rect)
        self.text = ""
        self.maxlen, self.size = maxlen, size
        self.allowed = self.NUM if mode == "num" else self.ALPHA
        self.blink = 0.0
        self.shake = 0.0
        self.flash = None
        self.active = True

    def clear(self):
        self.text = ""

    def handle(self, e):
        if e.type != pygame.KEYDOWN or not self.active:
            return None
        if e.key in (pygame.K_RETURN, pygame.K_KP_ENTER):
            return "submit"
        if e.key == pygame.K_ESCAPE:
            return "cancel"
        if e.key == pygame.K_BACKSPACE:
            self.text = self.text[:-1]
            return None
        if e.key == pygame.K_DELETE:
            self.text = ""
            return None
        ch = e.unicode
        if ch and ch in self.allowed and len(self.text) < self.maxlen:
            self.text += ch
        return None

    def wrong(self):
        self.shake = 0.35
        self.flash = [BAD, 0.5]

    def right(self):
        self.flash = [GOOD, 0.5]

    def update(self, dt):
        self.blink = (self.blink + dt) % 1.0
        self.shake = max(0.0, self.shake - dt)
        if self.flash:
            self.flash[1] -= dt
            if self.flash[1] <= 0:
                self.flash = None

    def draw(self, s, placeholder=""):
        r = self.rect.copy()
        if self.shake > 0:
            r.x += int(random.uniform(-8, 8) * (self.shake / 0.35))
        border = self.flash[0] if self.flash else (ACCENT2 if self.active else LINE)
        panel(s, r, (20, 22, 34), border, radius=9, width=3)
        shown = self.text if self.text else placeholder
        draw_text(s, shown, r.centerx, r.centery, self.size,
                  WHITE if self.text else DIM, center=True)
        if self.active and self.blink < 0.5:
            w = font(self.size).size(self.text)[0]
            cx = r.centerx + w // 2 + 5
            pygame.draw.line(s, ACCENT, (cx, r.centery - 15), (cx, r.centery + 15), 2)


# ------------------------------------------------------------------
class ChoiceRow:
    def __init__(self, choices, y, w=232, h=56, gap=14):
        self.choices = choices
        n = len(choices)
        total = n * w + (n - 1) * gap
        x0 = (SCREEN_W - total) // 2
        self.rects = [pygame.Rect(x0 + i * (w + gap), y, w, h) for i in range(n)]
        self.key = _next_uid("choice")
        self.sel = 0
        self.locked = None

    def name_of(self, i):
        return "%s:%d" % (self.key, i)

    def handle(self, e):
        if self.locked is not None:
            return None
        if e.type == pygame.KEYDOWN:
            if e.key in (pygame.K_LEFT, pygame.K_a):
                self.sel = (self.sel - 1) % len(self.choices)
            elif e.key in (pygame.K_RIGHT, pygame.K_d):
                self.sel = (self.sel + 1) % len(self.choices)
            elif e.key in (pygame.K_RETURN, pygame.K_KP_ENTER, pygame.K_SPACE):
                return self.sel
            elif pygame.K_1 <= e.key <= pygame.K_9:
                i = e.key - pygame.K_1
                if i < len(self.choices):
                    self.sel = i
                    return i
        elif e.type == pygame.MOUSEMOTION:
            for i, r in enumerate(self.rects):
                if r.collidepoint(e.pos):
                    self.sel = i
        elif e.type == pygame.MOUSEBUTTONUP and e.button == 1:
            for i in range(len(self.choices)):
                if clicked(self.name_of(i), e):
                    return i
        return None

    def draw(self, s):

        for i, r in enumerate(self.rects):

            name = self.name_of(i)

            _register(name, r)

            sc = _st(name)["scale"]

            dr = r.inflate(int(r.w * (sc - 1.0)), int(r.h * (sc - 1.0)))

            col, bd, sel = PANEL, LINE, False

            if self.locked is not None:

                li, ok = self.locked

                if i == li:

                    col, bd = ((40, 70, 52), GOOD) if ok else ((70, 34, 44), BAD)

            elif i == self.sel:

                col, bd, sel = PANEL_HI, ACCENT, True

            _btn_face(s, dr, name, "btn_choice", True, bd, col, sel)

            draw_text(s, "%d" % (i + 1), dr.x + 12, dr.y + 8, 14, DIM)

            txt = str(self.choices[i])

            size = 24 if len(txt) <= 10 else (19 if len(txt) <= 16 else 15)

            draw_text(s, txt, dr.centerx, dr.centery + 3, size, WHITE,

                      center=True)


# ------------------------------------------------------------------
class FloatText:
    def __init__(self, text, x, y, col=WHITE, size=28, life=1.0, vy=-70):
        self.text, self.x, self.y = text, x, y
        self.col, self.size = col, size
        self.life = self.max_life = life
        self.vy = vy

    def update(self, dt):
        self.y += self.vy * dt
        self.vy += 62 * dt
        self.life -= dt
        return self.life > 0

    def draw(self, s):
        a = max(0.0, min(1.0, self.life / self.max_life))
        t = font(self.size, True).render(str(self.text), True, _rgb(self.col))
        t.set_alpha(int(255 * a))
        s.blit(t, t.get_rect(center=(int(self.x), int(self.y))))


# ------------------------------------------------------------------
def item_card(s, rect, img, name, sub, sub_col=GOLD_COL, selected=False,

              dimmed=False, badge=None, star=1, key=None, clip=None):

    """Cards are buttons: they register, light up and sink when held."""

    if key:

        hit = rect if clip is None else rect.clip(clip)

        if hit.h >= 14 and hit.w >= 14:

            _register(key, hit)

        sc = _st(key)["scale"]

        hv = _st(key)["hover"]

    else:

        sc, hv = 1.0, 0.0

    dr = rect.inflate(int(rect.w * (sc - 1.0)), int(rect.h * (sc - 1.0)))

    scol = STAR_COL.get(star, LINE)

    bd = ACCENT if selected else (scol if hv < .5 else ACCENT2)

    _btn_face(s, dr, key or "card", "btn_card", True, bd,

              PANEL_HI if selected else (PANEL if hv > .5 else DARK2), selected)

    ir = img.get_rect(center=(dr.centerx, dr.y + 44))

    if dimmed:

        img = img.copy()

        img.set_alpha(90)

    s.blit(img, ir)

    nm = name if len(name) <= 19 else name[:18] + "."

    draw_text(s, nm, dr.centerx, dr.y + 88, 13,

              WHITE if not dimmed else DIM, center=True)

    if star >= 5:

        draw_text(s, "SPECIAL", dr.centerx, dr.y + 108, 12, STAR_COL[5],

                  center=True)

    else:

        draw_stars(s, dr.centerx - (star * 9), dr.y + 110, star, 6)

    draw_text(s, sub, dr.centerx, dr.y + 124, 14, sub_col, center=True)

    if badge:

        br = pygame.Rect(dr.right - 46, dr.y + 6, 40, 20)

        panel(s, br, (18, 20, 30), ACCENT2, radius=6)

        draw_text(s, badge, br.centerx, br.centery, 13, ACCENT2, center=True)



def draw_matrix(surf, cx, cy, rows, size=22, col=WHITE, name=None,

                bracket=ACCENT2):

    """

    Real square-bracket matrix notation, drawn with line segments.

    Returns the full bounding Rect (label included).

    """

    f = font(size, True)

    cells = [[str(v) for v in r] for r in rows]

    cw = max(f.size(v)[0] for r in cells for v in r) + 16

    ch = f.get_height() + 4

    ncol = len(cells[0])

    nrow = len(cells)

    gw, gh = cw * ncol, ch * nrow

    arm = max(6, size // 3)

    pad = 6

    body_w = gw + (arm + pad) * 2

    lab_w = (f.size(name + " =")[0] + 10) if name else 0

    total_w = lab_w + body_w

    x0 = int(cx - total_w // 2)

    y0 = int(cy - gh // 2)

    if name:

        draw_text(surf, name + " =", x0, cy, size, ACCENT2, midleft=True)

    bx = x0 + lab_w

    top, bot = y0 - pad, y0 + gh + pad

    t = max(2, size // 11)

    pygame.draw.lines(surf, bracket, False,

                      [(bx + arm, top), (bx, top), (bx, bot),

                       (bx + arm, bot)], t)

    rx = bx + body_w

    pygame.draw.lines(surf, bracket, False,

                      [(rx - arm, top), (rx, top), (rx, bot),

                       (rx - arm, bot)], t)

    gx = bx + arm + pad

    for r, row in enumerate(cells):

        for c, v in enumerate(row):

            draw_text(surf, v, gx + c * cw + cw // 2,

                      y0 + r * ch + ch // 2, size, col, center=True)

    return pygame.Rect(x0, top, total_w, bot - top)


def wrap_lines(text, width, size=18, bold=False):
    """Public access to the line splitter, for measuring."""
    return _wrap_lines(text, width, max(6, int(size)), bold)


def block_height(text, width, size=18, gap=4, bold=False, max_lines=99):
    size = max(6, int(size))
    n = min(max_lines, len(_wrap_lines(text, width, size, bold)))
    return n * (font(size, bold).get_height() + gap)


def wrap_center(surf, text, cx, y, width, size=18, col=WHITE, gap=4,
                bold=False, max_lines=99, alpha=255):
    """Centre-aligned wrapped text. Returns the true bottom y."""
    size = max(6, int(size))
    f = font(size, bold)
    lines = _wrap_lines(text, width, size, bold)
    if len(lines) > max_lines:
        lines = lines[:max_lines]
        if lines:
            lines[-1] = elide(lines[-1] + " ...", size, width, bold)
    for ln in lines:
        if ln:
            t = f.render(ln, True, _rgb(col))
            if alpha < 255:
                t.set_alpha(alpha)
            surf.blit(t, t.get_rect(midtop=(int(cx), int(y))))
        y += f.get_height() + gap
    return y