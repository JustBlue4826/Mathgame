"""
devtools.py - review helpers (not needed to render the sprites).

  grid_view  : a reference sketch fitted into a sprite canvas with a labelled
               coordinate grid, so shapes can be placed in canvas units.
  overlay    : the reference strokes laid over a rendered sprite (alignment).
  sheet      : contact sheet of sprites.
  silhouette : the manifest's "fill it black" readability test.
  battle     : the sprite composited into a 1120x640 battle-screen mock.
"""
import math
import numpy as np
from PIL import Image, ImageDraw, ImageFont

try:
    FONT = ImageFont.truetype('DejaVuSans.ttf', 12)
    FONT_B = ImageFont.truetype('DejaVuSans-Bold.ttf', 14)
except Exception:  # pragma: no cover
    FONT = FONT_B = ImageFont.load_default()


def _ink(img):
    """Grayscale ink mask (1 = dark stroke) with app toolbars removed."""
    g = np.asarray(img.convert('L'), np.float32) / 255.0
    ink = 1.0 - g
    rows = (ink > 0.5).mean(axis=1)
    ink[rows > 0.6] = 0              # kill dark bars (drawing-app UI strips)
    cols = (ink > 0.5).mean(axis=0)
    ink[:, cols > 0.6] = 0
    return ink


def ref_bbox(path):
    img = Image.open(path)
    ink = _ink(img)
    ys, xs = np.where(ink > 0.45)
    return int(xs.min()), int(ys.min()), int(xs.max()) + 1, int(ys.max()) + 1


def fit(path, W, H, margin=6, flip=False, box=None, bbox=None):
    """Map the sketch's ink bbox into canvas box (x0,y0,x1,y1) keeping aspect.
    Returns (scale, ox, oy, flip, bbox) such that canvas = ref*scale + o."""
    bx0, by0, bx1, by1 = bbox or ref_bbox(path)
    x0, y0, x1, y1 = box or (margin, margin, W - margin, H - margin)
    s = min((x1 - x0) / (bx1 - bx0), (y1 - y0) / (by1 - by0))
    cw, ch = (bx1 - bx0) * s, (by1 - by0) * s
    ox = x0 + ((x1 - x0) - cw) / 2 - bx0 * s
    oy = y0 + ((y1 - y0) - ch) / 2 - by0 * s
    return s, ox, oy, flip, (bx0, by0, bx1, by1)


def ref_layer(path, W, H, k, mapping, color=(230, 40, 60)):
    """The sketch strokes rendered at canvas*k as a coloured RGBA layer."""
    s, ox, oy, flip, _ = mapping
    img = Image.open(path)
    ink = _ink(img)
    im = Image.fromarray((ink * 255).astype(np.uint8), 'L')
    nw, nh = max(1, int(img.width * s * k)), max(1, int(img.height * s * k))
    im = im.resize((nw, nh), Image.LANCZOS)
    if flip:
        im = im.transpose(Image.FLIP_LEFT_RIGHT)
    lay = Image.new('L', (int(W * k), int(H * k)), 0)
    px = int(ox * k) if not flip else int((W - (ox + img.width * s)) * k)
    lay.paste(im, (px, int(oy * k)))
    rgba = Image.new('RGBA', lay.size, color + (0,))
    rgba.putalpha(lay)
    return rgba


def grid_view(path, W, H, out, k=4, margin=6, flip=False, box=None, bbox=None,
              step=10):
    m = fit(path, W, H, margin, flip, box, bbox)
    lay = ref_layer(path, W, H, k, m, color=(20, 20, 30))
    bg = Image.new('RGBA', lay.size, (255, 255, 255, 255))
    d = ImageDraw.Draw(bg)
    for x in range(0, int(W) + 1, step):
        major = x % 50 == 0
        d.line([(x * k, 0), (x * k, H * k)], fill=(120, 170, 255) if major else (215, 228, 255), width=2 if major else 1)
        if major:
            d.text((x * k + 2, 2), str(x), fill=(40, 90, 200), font=FONT)
    for y in range(0, int(H) + 1, step):
        major = y % 50 == 0
        d.line([(0, y * k), (W * k, y * k)], fill=(120, 170, 255) if major else (215, 228, 255), width=2 if major else 1)
        if major:
            d.text((2, y * k + 2), str(y), fill=(40, 90, 200), font=FONT)
    bg.alpha_composite(lay)
    bg.convert('RGB').save(out)
    return m


def overlay(sprite_png, path, out, k=4, mapping=None, margin=6, flip=False,
            box=None, bbox=None):
    spr = Image.open(sprite_png).convert('RGBA')
    W, H = spr.size
    m = mapping or fit(path, W, H, margin, flip, box, bbox)
    base = _checker(W * k, H * k)
    base.alpha_composite(spr.resize((W * k, H * k), Image.LANCZOS))
    lay = ref_layer(path, W, H, k, m)
    base.alpha_composite(lay)
    base.convert('RGB').save(out)


def _checker(w, h, a=(236, 238, 244), b=(214, 218, 228), n=16):
    im = Image.new('RGBA', (w, h), a + (255,))
    d = ImageDraw.Draw(im)
    for y in range(0, h, n):
        for x in range(0, w, n):
            if (x // n + y // n) % 2:
                d.rectangle([x, y, x + n - 1, y + n - 1], fill=b + (255,))
    return im


def silhouette(img):
    a = np.asarray(img.convert('RGBA'))[..., 3]
    out = np.zeros(a.shape + (4,), np.uint8)
    out[..., 3] = np.where(a > 110, 255, 0)
    return Image.fromarray(out, 'RGBA')


def sheet(items, out, k=2, cols=4, bg=(46, 50, 70), label=True, sil=False):
    """items: list of (label, PIL image)."""
    cells = []
    for lab, im in items:
        im = im.convert('RGBA')
        w, h = im.size
        big = im.resize((w * k, h * k), Image.LANCZOS)
        if sil:
            s = silhouette(im).resize((w * k, h * k), Image.NEAREST)
            canvas = Image.new('RGBA', (w * k * 2 + 12, h * k + 22), bg + (255,))
            canvas.alpha_composite(_checker(w * k, h * k), (0, 22))
            canvas.alpha_composite(big, (0, 22))
            wh = Image.new('RGBA', (w * k, h * k), (255, 255, 255, 255))
            wh.alpha_composite(s)
            canvas.alpha_composite(wh, (w * k + 12, 22))
        else:
            canvas = Image.new('RGBA', (w * k, h * k + 22), bg + (255,))
            canvas.alpha_composite(_checker(w * k, h * k), (0, 22))
            canvas.alpha_composite(big, (0, 22))
        if label:
            ImageDraw.Draw(canvas).text((4, 3), '%s  %dx%d' % (lab, w, h), fill=(235, 238, 248), font=FONT_B)
        cells.append(canvas)
    cw = max(c.width for c in cells) + 16
    rows = math.ceil(len(cells) / cols)
    rh = [max(c.height for c in cells[r * cols:(r + 1) * cols]) + 16 for r in range(rows)]
    S = Image.new('RGB', (cw * min(cols, len(cells)) + 16, sum(rh) + 16), bg)
    y = 16
    for r in range(rows):
        x = 16
        for c in cells[r * cols:(r + 1) * cols]:
            S.paste(c, (x, y), c)
            x += cw
        y += rh[r]
    S.save(out)
    return S


def battle(enemies, out, player=None, sky=((120, 170, 230), (210, 230, 250)),
           ground=((90, 130, 90), (60, 90, 70))):
    """enemies: list of PIL images (1 or 2).  Mimics battle.py geometry."""
    W, H = 1120, 640
    bg = Image.new('RGB', (W, H))
    d = ImageDraw.Draw(bg)
    hz = 300
    for y in range(H):
        if y < hz:
            t = y / hz
            c = tuple(int(sky[0][i] + (sky[1][i] - sky[0][i]) * t) for i in range(3))
        else:
            t = (y - hz) / (H - hz)
            c = tuple(int(ground[0][i] + (ground[1][i] - ground[0][i]) * t) for i in range(3))
        d.line([(0, y), (W, y)], fill=c)
    bg = bg.convert('RGBA')
    if player is not None:
        bg.alpha_composite(player.convert('RGBA').resize((170, 195), Image.LANCZOS), (150, 250))
    xs = [822] if len(enemies) == 1 else [712, 936]
    for x, im in zip(xs, enemies):
        im = im.convert('RGBA')
        if len(enemies) == 2:
            im = im.resize((int(im.width * .8), int(im.height * .8)), Image.LANCZOS)
        bg.alpha_composite(im, (x - im.width // 2, 190 - im.height // 2))
        dd = ImageDraw.Draw(bg)
        w = 300 if len(enemies) == 2 else 320
        dd.rounded_rectangle([x - w // 2, 27, x + w // 2, 85], 8, fill=(22, 24, 38), outline=(46, 51, 72), width=2)
        dd.rounded_rectangle([x - w // 2 + 16, 59, x + w // 2 - 16, 71], 4, fill=(196, 120, 255))
    dd = ImageDraw.Draw(bg)
    dd.rounded_rectangle([70, 316, W - 70, 530], 12, fill=(16, 18, 28), outline=(96, 200, 255), width=3)
    dd.rounded_rectangle([26, 24, 346, 112], 8, fill=(22, 24, 38), outline=(46, 51, 72), width=2)
    bg.convert('RGB').save(out)
    return bg
