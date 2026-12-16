# ============================================================
# assets.py  --  loading, placeholders, animation
# ============================================================
import os
import pygame
from settings import *
_img_cache = {}
_font_cache = {}
def ensure_dirs():
    for d in (ASSET_DIR, SPECUI_DIR, ITEM_DIR, ENTITY_DIR, BG_DIR, FX_DIR,
              PORTRAIT_DIR, PREVIEW_DIR, BUTTON_DIR):
        os.makedirs(d, exist_ok=True)
def font(size, bold=False):
    key = (size, bold)
    if key not in _font_cache:
        if FONT_NAME and os.path.exists(FONT_NAME):
            f = pygame.font.Font(FONT_NAME, size)
        else:
            f = pygame.font.SysFont(
                "consolas,dejavusansmono,menlo,monospace", size, bold=bold)
        _font_cache[key] = f
    return _font_cache[key]
def make_placeholder(size, label, color=PLACEHOLDER_COL):
    w, h = max(8, int(size[0])), max(8, int(size[1]))
    s = pygame.Surface((w, h), pygame.SRCALPHA)
    s.fill((color[0], color[1], color[2], 232))
    for k in range(-h, w, 20):
        pygame.draw.line(s, (255, 255, 255, 20), (k, 0), (k + h, h), 2)
    pygame.draw.rect(s, (255, 255, 255, 64), (0, 0, w, h), 2)
    f = font(max(9, min(16, h // 7)))
    t = f.render(str(label)[:24], True, (255, 255, 255))
    if t.get_width() < w - 6:
        s.blit(t, (w // 2 - t.get_width() // 2, h // 2 - t.get_height() // 2))
    return s
def load_image(path, size=None, label=None, color=PLACEHOLDER_COL):
    key = (path, size)
    if key in _img_cache:
        return _img_cache[key]
    img = None
    if os.path.exists(path):
        try:
            img = pygame.image.load(path).convert_alpha()
            if size:
                img = pygame.transform.smoothscale(img, (int(size[0]), int(size[1])))
        except Exception:
            img = None
    if img is None:
        nice = label or os.path.splitext(os.path.basename(path))[0]
        img = make_placeholder(size or (96, 96), nice, color)
    _img_cache[key] = img
    return img
def icon(name, size=(52, 52)):
    return load_image("%s/%s.png" % (ITEM_DIR, name), size, label=name[:8],
                      color=(46, 44, 72))
class Animation:
    def __init__(self, frames, fps=8, loop=True):
        self.frames = frames if frames else [make_placeholder((96, 96), "?")]
        self.fps, self.loop = fps, loop
        self.t, self.i, self.done = 0.0, 0, False
    def reset(self):
        self.t, self.i, self.done = 0.0, 0, False
    def update(self, dt):
        if self.done or len(self.frames) <= 1:
            return
        self.t += dt
        step = int(self.t * self.fps)
        if step:
            self.t -= step / self.fps
            self.i += step
            if self.i >= len(self.frames):
                if self.loop:
                    self.i %= len(self.frames)
                else:
                    self.i = len(self.frames) - 1
                    self.done = True
    def image(self):
        return self.frames[self.i]
def load_anim(folder, name, size, fps=8, loop=True, color=PLACEHOLDER_COL):
    """name_0.png,name_1.png... -> animated | name.png -> static | else placeholder"""
    frames, i = [], 0
    while True:
        p = os.path.join(folder, "%s_%d.png" % (name, i))
        if os.path.exists(p):
            frames.append(load_image(p, size))
            i += 1
        else:
            break
    if not frames:
        p = os.path.join(folder, "%s.png" % name)
        frames = [load_image(p, size, label=name, color=color)]
    return Animation(frames, fps, loop)


_btn_missing = set()
def button_image(img_id, size, state="idle"):
    """
    Looks for, in order:
        buttons/<id>_press.png      (state == 'press')
        buttons/<id>_hover.png      (state == 'hover')
        buttons/<id>.png
        buttons/btn_default_<state>.png
        buttons/btn_default.png
    Returns None if nothing exists -> caller draws the procedural look.
    """
    if not img_id:
        img_id = "btn_default"
    names = []
    if state != "idle":
        names.append("%s_%s" % (img_id, state))
    names.append(img_id)
    if img_id != "btn_default":
        if state != "idle":
            names.append("btn_default_%s" % state)
        names.append("btn_default")
    for nm in names:
        key = (nm, tuple(size))
        if key in _btn_missing:
            continue
        p = os.path.join(BUTTON_DIR, nm + ".png")
        if os.path.exists(p):
            ck = ("BTN::" + p, tuple(size))
            if ck in _img_cache:
                return _img_cache[ck]
            try:
                im = pygame.image.load(p).convert_alpha()
                im = pygame.transform.smoothscale(im, (int(size[0]), int(size[1])))
                _img_cache[ck] = im
                return im
            except Exception:
                pass
        _btn_missing.add(key)
    return None