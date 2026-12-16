"""
spritekit.py - the drawing toolkit behind every code-drawn sprite.

Everything is drawn in FINAL-PIXEL coordinates (a 170x150 sprite is drawn on
a 0..170 x 0..150 plane with float precision) while the real surface is
SS times larger.  save() averages the SS x SS blocks in linear light, which
gives clean anti-aliasing (the manifest's "draw at 4x, downscale smooth").

Requires: pycairo, numpy, Pillow  (scipy optional, only makes blurs faster)
"""
import math
import colorsys
from contextlib import contextmanager

import numpy as np
import cairo
from PIL import Image, ImageFilter

try:                                    # optional, faster / float blur
    from scipy.ndimage import gaussian_filter as _gauss
except Exception:                       # pragma: no cover
    _gauss = None

SS = 4                                  # supersampling factor
KAPPA = 0.5522847498                    # bezier circle constant

# =====================================================================
#  COLOUR
# =====================================================================
def col(c):
    """'#rrggbb' / '#rrggbbaa' / (r,g,b[,a]) in 0..1  ->  (r,g,b,a) floats."""
    if isinstance(c, str):
        h = c.lstrip('#')
        if len(h) == 3:
            h = ''.join(ch * 2 for ch in h)
        r, g, b = (int(h[i:i + 2], 16) / 255.0 for i in (0, 2, 4))
        a = int(h[6:8], 16) / 255.0 if len(h) == 8 else 1.0
        return (r, g, b, a)
    c = tuple(float(v) for v in c)
    return c if len(c) == 4 else (c[0], c[1], c[2], 1.0)


def mix(a, b, t):
    a, b = col(a), col(b)
    return tuple(a[i] + (b[i] - a[i]) * t for i in range(4))


def lighten(c, t):
    c = col(c)
    return mix(c, (1, 1, 1, c[3]), t)


def darken(c, t, toward=(0.04, 0.05, 0.11)):
    c = col(c)
    return mix(c, (toward[0], toward[1], toward[2], c[3]), t)


def alpha(c, a):
    c = col(c)
    return (c[0], c[1], c[2], a)


def hsv(c, dh=0.0, ds=0.0, dv=0.0):
    """Shift hue (turns), saturation and value of a colour."""
    r, g, b, a = col(c)
    h, s, v = colorsys.rgb_to_hsv(r, g, b)
    r, g, b = colorsys.hsv_to_rgb((h + dh) % 1.0, min(1, max(0, s + ds)),
                                  min(1, max(0, v + dv)))
    return (r, g, b, a)


# =====================================================================
#  GRADIENTS
# =====================================================================
class Lin:
    """Linear gradient. stops: (offset, colour) pairs."""
    def __init__(self, x0, y0, x1, y1, *stops):
        self.a = (x0, y0, x1, y1)
        self.stops = stops

    def pattern(self):
        p = cairo.LinearGradient(*self.a)
        for o, c in self.stops:
            p.add_color_stop_rgba(o, *col(c))
        return p


class Rad:
    """Radial gradient centred (cx,cy) radius r; optional focus fx,fy,fr."""
    def __init__(self, cx, cy, r, *stops, fx=None, fy=None, fr=0.0):
        self.a = (cx if fx is None else fx, cy if fy is None else fy, fr,
                  cx, cy, r)
        self.stops = stops

    def pattern(self):
        p = cairo.RadialGradient(*self.a)
        for o, c in self.stops:
            p.add_color_stop_rgba(o, *col(c))
        return p


# =====================================================================
#  PATHS  (pure data -> exact, transformable, reusable)
# =====================================================================
class P:
    """A vector path: list of ('M',x,y) ('L',x,y) ('C',x1,y1,x2,y2,x,y) ('Z',)."""
    def __init__(self, cmds=None):
        self.cmds = list(cmds) if cmds else []

    # -- builders ------------------------------------------------------
    def M(self, x, y):
        self.cmds.append(('M', x, y)); return self

    def L(self, x, y):
        self.cmds.append(('L', x, y)); return self

    def C(self, x1, y1, x2, y2, x, y):
        self.cmds.append(('C', x1, y1, x2, y2, x, y)); return self

    def Q(self, x1, y1, x, y):
        x0, y0 = self.last()
        return self.C(x0 + 2 / 3 * (x1 - x0), y0 + 2 / 3 * (y1 - y0),
                      x + 2 / 3 * (x1 - x), y + 2 / 3 * (y1 - y), x, y)

    def Z(self):
        self.cmds.append(('Z',)); return self

    def last(self):
        for c in reversed(self.cmds):
            if c[0] in 'ML':
                return c[1], c[2]
            if c[0] == 'C':
                return c[5], c[6]
        return 0.0, 0.0

    def arc(self, cx, cy, rx, ry, a0, a1, connect=True):
        """Elliptical arc from angle a0 to a1 (degrees, y down, cw positive)."""
        a0, a1 = math.radians(a0), math.radians(a1)
        n = max(1, int(math.ceil(abs(a1 - a0) / (math.pi / 2) - 1e-9)))
        da = (a1 - a0) / n
        k = 4 / 3 * math.tan(da / 4)
        x, y = cx + rx * math.cos(a0), cy + ry * math.sin(a0)
        if connect and self.cmds:
            self.L(x, y)
        else:
            self.M(x, y)
        a = a0
        for _ in range(n):
            b = a + da
            x1 = cx + rx * (math.cos(a) - k * math.sin(a))
            y1 = cy + ry * (math.sin(a) + k * math.cos(a))
            x2 = cx + rx * (math.cos(b) + k * math.sin(b))
            y2 = cy + ry * (math.sin(b) - k * math.cos(b))
            self.C(x1, y1, x2, y2, cx + rx * math.cos(b), cy + ry * math.sin(b))
            a = b
        return self

    def __add__(self, other):
        return P(self.cmds + other.cmds)

    # -- transforms ------------------------------------------------------
    def tf(self, a, b, c, d, e, f):
        """Affine: x' = a x + c y + e ; y' = b x + d y + f."""
        out = []
        for cmd in self.cmds:
            if cmd[0] == 'Z':
                out.append(cmd); continue
            pts = cmd[1:]
            np_ = []
            for i in range(0, len(pts), 2):
                x, y = pts[i], pts[i + 1]
                np_ += [a * x + c * y + e, b * x + d * y + f]
            out.append((cmd[0], *np_))
        return P(out)

    def move(self, dx, dy):
        return self.tf(1, 0, 0, 1, dx, dy)

    def scale(self, sx, sy=None, ox=0.0, oy=0.0):
        sy = sx if sy is None else sy
        return self.tf(sx, 0, 0, sy, ox - sx * ox, oy - sy * oy)

    def rotate(self, deg, ox=0.0, oy=0.0):
        r = math.radians(deg)
        cs, sn = math.cos(r), math.sin(r)
        return self.tf(cs, sn, -sn, cs, ox - cs * ox + sn * oy,
                       oy - sn * ox - cs * oy)

    def flipx(self, axis):
        return self.tf(-1, 0, 0, 1, 2 * axis, 0)

    def flipy(self, axis):
        return self.tf(1, 0, 0, -1, 0, 2 * axis)

    def skewx(self, k, oy=0.0):
        return self.tf(1, 0, k, 1, -k * oy, 0)

    # -- output ----------------------------------------------------------
    def apply(self, ctx):
        ctx.new_path()
        for cmd in self.cmds:
            t = cmd[0]
            if t == 'M':
                ctx.move_to(cmd[1], cmd[2])
            elif t == 'L':
                ctx.line_to(cmd[1], cmd[2])
            elif t == 'C':
                ctx.curve_to(*cmd[1:])
            else:
                ctx.close_path()

    def points(self, steps=16):
        """Flatten into a list of subpaths (each a list of (x,y))."""
        subs, cur, start = [], [], None
        px = py = 0.0
        for cmd in self.cmds:
            t = cmd[0]
            if t == 'M':
                if cur:
                    subs.append(cur)
                cur = [(cmd[1], cmd[2])]
                px, py = cmd[1], cmd[2]
                start = (px, py)
            elif t == 'L':
                cur.append((cmd[1], cmd[2])); px, py = cmd[1], cmd[2]
            elif t == 'C':
                x1, y1, x2, y2, x, y = cmd[1:]
                for i in range(1, steps + 1):
                    u = i / steps
                    m = 1 - u
                    cur.append((m * m * m * px + 3 * m * m * u * x1 + 3 * m * u * u * x2 + u * u * u * x,
                                m * m * m * py + 3 * m * m * u * y1 + 3 * m * u * u * y2 + u * u * u * y))
                px, py = x, y
            elif t == 'Z' and start:
                cur.append(start)
        if cur:
            subs.append(cur)
        return subs

    def bbox(self):
        pts = [p for s in self.points(8) for p in s]
        xs, ys = [p[0] for p in pts], [p[1] for p in pts]
        return min(xs), min(ys), max(xs), max(ys)


# ---- path constructors ---------------------------------------------------
def ellipse(cx, cy, rx, ry=None, rot=0.0):
    ry = rx if ry is None else ry
    kx, ky = rx * KAPPA, ry * KAPPA
    p = (P().M(cx + rx, cy)
         .C(cx + rx, cy + ky, cx + kx, cy + ry, cx, cy + ry)
         .C(cx - kx, cy + ry, cx - rx, cy + ky, cx - rx, cy)
         .C(cx - rx, cy - ky, cx - kx, cy - ry, cx, cy - ry)
         .C(cx + kx, cy - ry, cx + rx, cy - ky, cx + rx, cy).Z())
    return p.rotate(rot, cx, cy) if rot else p


def circle(cx, cy, r):
    return ellipse(cx, cy, r, r)


def rect(x, y, w, h):
    return P().M(x, y).L(x + w, y).L(x + w, y + h).L(x, y + h).Z()


def rrect(x, y, w, h, r):
    r = min(r, w / 2, h / 2)
    k = r * (1 - KAPPA)
    return (P().M(x + r, y).L(x + w - r, y).C(x + w - k, y, x + w, y + k, x + w, y + r)
            .L(x + w, y + h - r).C(x + w, y + h - k, x + w - k, y + h, x + w - r, y + h)
            .L(x + r, y + h).C(x + k, y + h, x, y + h - k, x, y + h - r)
            .L(x, y + r).C(x, y + k, x + k, y, x + r, y).Z())


def poly(pts, closed=True):
    p = P().M(*pts[0])
    for q in pts[1:]:
        p.L(*q)
    return p.Z() if closed else p


def smooth(pts, closed=True, t=1.0):
    """Catmull-Rom spline through pts (tension t: 0 = straight, 1 = round)."""
    n = len(pts)
    if n < 3:
        return poly(pts, closed)
    p = P().M(*pts[0])
    rng = range(n) if closed else range(n - 1)
    for i in rng:
        p0 = pts[(i - 1) % n] if (closed or i > 0) else pts[0]
        p1 = pts[i]
        p2 = pts[(i + 1) % n]
        p3 = pts[(i + 2) % n] if (closed or i + 2 < n) else pts[n - 1]
        c1 = (p1[0] + (p2[0] - p0[0]) * t / 6, p1[1] + (p2[1] - p0[1]) * t / 6)
        c2 = (p2[0] - (p3[0] - p1[0]) * t / 6, p2[1] - (p3[1] - p1[1]) * t / 6)
        p.C(c1[0], c1[1], c2[0], c2[1], p2[0], p2[1])
    return p.Z() if closed else p


def star(cx, cy, ro, ri, n=5, rot=-90.0):
    pts = []
    for i in range(2 * n):
        r = ro if i % 2 == 0 else ri
        a = math.radians(rot + i * 180.0 / n)
        pts.append((cx + r * math.cos(a), cy + r * math.sin(a)))
    return poly(pts)


def regular(cx, cy, r, n, rot=-90.0):
    return poly([(cx + r * math.cos(math.radians(rot + i * 360.0 / n)),
                  cy + r * math.sin(math.radians(rot + i * 360.0 / n)))
                 for i in range(n)])


def line(*pts):
    return poly(pts, closed=False)


def curve(*pts, t=1.0):
    """Open smooth curve through pts."""
    return smooth(list(pts), closed=False, t=t)


def ring(cx, cy, r_out, r_in, ry_scale=1.0):
    """Annulus (use rule='evenodd')."""
    return ellipse(cx, cy, r_out, r_out * ry_scale) + ellipse(cx, cy, r_in, r_in * ry_scale)


def crescent(ox, oy, r, ix, iy, ir):
    """Closed crescent: circle (ox,oy,r) minus circle (ix,iy,ir).
    The two circles must intersect."""
    dx, dy = ix - ox, iy - oy
    d = math.hypot(dx, dy)
    a = (r * r - ir * ir + d * d) / (2 * d)
    h = math.sqrt(max(0.0, r * r - a * a))
    ux, uy = dx / d, dy / d
    mx, my = ox + a * ux, oy + a * uy
    p1 = (mx - h * uy, my + h * ux)
    p2 = (mx + h * uy, my - h * ux)
    ao1 = math.degrees(math.atan2(p1[1] - oy, p1[0] - ox))
    ao2 = math.degrees(math.atan2(p2[1] - oy, p2[0] - ox))
    ai1 = math.degrees(math.atan2(p1[1] - iy, p1[0] - ix))
    ai2 = math.degrees(math.atan2(p2[1] - iy, p2[0] - ix))
    phi = math.degrees(math.atan2(dy, dx))

    def sweep(a0, a1, avoid):
        """Angles a0->a1 going the way that does NOT pass `avoid`."""
        def norm(x):
            return (x + 360) % 360
        cw = norm(a1 - a0)                 # clockwise span (y down)
        rel = norm(avoid - a0)
        return (a0, a0 + cw) if rel > cw else (a0, a0 - (360 - cw))

    o0, o1 = sweep(ao1, ao2, phi)       # outer arc: p1 -> p2 away from the bite
    i0, i1 = sweep(ai2, ai1, phi)       # inner arc: p2 -> p1, the part inside O
    p = P()
    p.arc(ox, oy, r, r, o0, o1, connect=False)
    p.arc(ix, iy, ir, ir, i0, i1)
    return p.Z()


def _resample(pts, n):
    """Resample a polyline to n points evenly by arc length."""
    d = [0.0]
    for i in range(1, len(pts)):
        d.append(d[-1] + math.dist(pts[i - 1], pts[i]))
    total = d[-1] or 1.0
    out, j = [], 0
    for k in range(n):
        s = total * k / (n - 1)
        while j < len(d) - 2 and d[j + 1] < s:
            j += 1
        seg = (d[j + 1] - d[j]) or 1.0
        u = (s - d[j]) / seg
        out.append((pts[j][0] + (pts[j + 1][0] - pts[j][0]) * u,
                    pts[j][1] + (pts[j + 1][1] - pts[j][1]) * u))
    return out


def taper(spine, w0, w1=0.0, wfun=None, n=48, cap0=True, cap1=False, t=1.0):
    """
    Variable-width ribbon along a smooth spine (list of points).
    width goes w0 -> w1 (or wfun(u) for u in 0..1).  Returns a closed path.
    Great for tails, hair locks, tendrils, feathers, flames.
    """
    pts = smooth(spine, closed=False, t=t).points(24)[0] if len(spine) > 2 else list(spine)
    pts = _resample(pts, n)
    left, right = [], []
    for i, (x, y) in enumerate(pts):
        u = i / (n - 1)
        w = wfun(u) if wfun else w0 + (w1 - w0) * u
        a = pts[max(0, i - 1)]
        b = pts[min(n - 1, i + 1)]
        dx, dy = b[0] - a[0], b[1] - a[1]
        L = math.hypot(dx, dy) or 1.0
        nx, ny = -dy / L, dx / L
        left.append((x + nx * w / 2, y + ny * w / 2))
        right.append((x - nx * w / 2, y - ny * w / 2))
    p = P().M(*left[0])
    for q in left[1:]:
        p.L(*q)
    if cap1 and w1 > 0.2:
        ex, ey = pts[-1]
        p.L(*right[-1])
    for q in reversed(right):
        p.L(*q)
    return p.Z()


def limb(spine, widths, n=56, t=1.0):
    """Like taper() but with a width per spine point (muscles, joints)."""
    ws = list(widths)
    d = [0.0]
    for i in range(1, len(spine)):
        d.append(d[-1] + math.dist(spine[i - 1], spine[i]))
    tot = d[-1] or 1.0
    us = [v / tot for v in d]

    def wf(u):
        for i in range(len(us) - 1):
            if u <= us[i + 1]:
                k = (u - us[i]) / ((us[i + 1] - us[i]) or 1)
                k = k * k * (3 - 2 * k)                  # smoothstep between joints
                return ws[i] + (ws[i + 1] - ws[i]) * k
        return ws[-1]
    return taper(spine, ws[0], ws[-1], wfun=wf, n=n, t=t)


def capsule(x0, y0, x1, y1, r0, r1=None):
    """Rounded limb segment between two points (radii r0 -> r1)."""
    r1 = r0 if r1 is None else r1
    a = math.atan2(y1 - y0, x1 - x0)
    d = math.degrees(a)
    p = P()
    p.arc(x0, y0, r0, r0, d + 90, d + 270, connect=False)
    p.arc(x1, y1, r1, r1, d - 90, d + 90)
    return p.Z()


# =====================================================================
#  CANVAS
# =====================================================================
def _surf_to_array(surf):
    surf.flush()
    h, w, s = surf.get_height(), surf.get_width(), surf.get_stride()
    a = np.ndarray((h, s), np.uint8, surf.get_data())[:, :w * 4]
    return a.reshape(h, w, 4).astype(np.float32) / 255.0


def _array_to_surf(arr):
    u8 = np.ascontiguousarray(np.clip(arr * 255.0 + 0.5, 0, 255).astype(np.uint8))
    h, w = u8.shape[:2]
    surf = cairo.ImageSurface.create_for_data(u8, cairo.FORMAT_ARGB32, w, h, w * 4)
    return surf, u8


def _blur(arr, sigma):
    if sigma <= 0.01:
        return arr
    if _gauss is not None:
        return _gauss(arr, sigma=(sigma, sigma, 0), mode='constant')
    out = np.empty_like(arr)
    for ch in range(arr.shape[2]):
        im = Image.fromarray(np.clip(arr[..., ch] * 255, 0, 255).astype(np.uint8), 'L')
        out[..., ch] = np.asarray(im.filter(ImageFilter.GaussianBlur(sigma)),
                                  np.float32) / 255.0
    return out


def _srgb_to_lin(x):
    return np.where(x <= 0.04045, x / 12.92, ((x + 0.055) / 1.055) ** 2.4)


def _lin_to_srgb(x):
    return np.where(x <= 0.0031308, x * 12.92, 1.055 * np.power(x, 1 / 2.4) - 0.055)


OPS = {
    'over': cairo.OPERATOR_OVER, 'add': cairo.OPERATOR_ADD,
    'screen': cairo.OPERATOR_SCREEN, 'multiply': cairo.OPERATOR_MULTIPLY,
    'overlay': cairo.OPERATOR_OVERLAY, 'soft': cairo.OPERATOR_SOFT_LIGHT,
    'erase': cairo.OPERATOR_DEST_OUT, 'atop': cairo.OPERATOR_ATOP,
    'in': cairo.OPERATOR_IN, 'dest_in': cairo.OPERATOR_DEST_IN,
    'lighten': cairo.OPERATOR_LIGHTEN, 'darken': cairo.OPERATOR_DARKEN,
    'color_dodge': cairo.OPERATOR_COLOR_DODGE, 'hard': cairo.OPERATOR_HARD_LIGHT,
    'hue': cairo.OPERATOR_HSL_HUE, 'color': cairo.OPERATOR_HSL_COLOR,
}


def _op(o):
    return OPS[o] if isinstance(o, str) else o


class Canvas:
    def __init__(self, w, h, ss=SS):
        self.w, self.h, self.ss = w, h, ss
        self.W, self.H = int(round(w * ss)), int(round(h * ss))
        self.surface = cairo.ImageSurface(cairo.FORMAT_ARGB32, self.W, self.H)
        self.ctx = self._mkctx(self.surface)

    def _mkctx(self, surf):
        ctx = cairo.Context(surf)
        ctx.scale(self.ss, self.ss)
        ctx.set_antialias(cairo.ANTIALIAS_BEST)
        ctx.set_line_cap(cairo.LINE_CAP_ROUND)
        ctx.set_line_join(cairo.LINE_JOIN_ROUND)
        return ctx

    # -- sources --------------------------------------------------------
    @staticmethod
    def _src(ctx, paint):
        if isinstance(paint, (Lin, Rad)):
            ctx.set_source(paint.pattern())
        else:
            ctx.set_source_rgba(*col(paint))

    # -- primitives -------------------------------------------------------
    def fill(self, path, paint, a=1.0, op=None, rule='winding'):
        ctx = self.ctx
        ctx.save()
        if op:
            ctx.set_operator(_op(op))
        path.apply(ctx)
        ctx.set_fill_rule(cairo.FILL_RULE_EVEN_ODD if rule == 'evenodd'
                          else cairo.FILL_RULE_WINDING)
        self._src(ctx, paint)
        if a >= 0.999:
            ctx.fill()
        else:
            ctx.clip()
            ctx.paint_with_alpha(a)
        ctx.restore()

    def stroke(self, path, paint, w=1.0, a=1.0, cap='round', join='round',
               dash=None, op=None):
        ctx = self.ctx
        ctx.save()
        if op:
            ctx.set_operator(_op(op))
        ctx.set_line_width(w)
        ctx.set_line_cap({'round': cairo.LINE_CAP_ROUND, 'butt': cairo.LINE_CAP_BUTT,
                          'square': cairo.LINE_CAP_SQUARE}[cap])
        ctx.set_line_join({'round': cairo.LINE_JOIN_ROUND, 'miter': cairo.LINE_JOIN_MITER,
                           'bevel': cairo.LINE_JOIN_BEVEL}[join])
        if dash:
            ctx.set_dash(dash)
        if a >= 0.999:
            path.apply(ctx)
            self._src(ctx, paint)
            ctx.stroke()
        else:
            ctx.push_group()
            path.apply(ctx)
            self._src(ctx, paint)
            ctx.stroke()
            ctx.pop_group_to_source()
            ctx.paint_with_alpha(a)
        ctx.restore()

    def paint(self, paint, a=1.0, op=None):
        ctx = self.ctx
        ctx.save()
        if op:
            ctx.set_operator(_op(op))
        self._src(ctx, paint)
        ctx.paint_with_alpha(a)
        ctx.restore()

    # -- state helpers ----------------------------------------------------
    @contextmanager
    def clip(self, path, rule='winding'):
        ctx = self.ctx
        ctx.save()
        path.apply(ctx)
        ctx.set_fill_rule(cairo.FILL_RULE_EVEN_ODD if rule == 'evenodd'
                          else cairo.FILL_RULE_WINDING)
        ctx.clip()
        try:
            yield
        finally:
            ctx.restore()

    @contextmanager
    def layer(self, a=1.0, op=None):
        """Draw into a temporary group, then composite with alpha / operator."""
        ctx = self.ctx
        ctx.push_group()
        try:
            yield
        finally:
            ctx.pop_group_to_source()
            ctx.save()
            if op:
                ctx.set_operator(_op(op))
            ctx.paint_with_alpha(a)
            ctx.restore()

    @contextmanager
    def transform(self, a=1, b=0, c=0, d=1, e=0, f=0):
        ctx = self.ctx
        ctx.save()
        ctx.transform(cairo.Matrix(a, b, c, d, e, f))
        try:
            yield
        finally:
            ctx.restore()

    @contextmanager
    def offscreen(self):
        surf = cairo.ImageSurface(cairo.FORMAT_ARGB32, self.W, self.H)
        old = self.ctx
        self.ctx = self._mkctx(surf)
        self.ctx.set_matrix(old.get_matrix())       # keep any active transform
        try:
            yield surf
        finally:
            self.ctx = old

    def _blit(self, surf, op='over', a=1.0):
        ctx = self.ctx
        ctx.save()
        ctx.identity_matrix()
        ctx.set_source_surface(surf, 0, 0)
        ctx.set_operator(_op(op))
        ctx.paint_with_alpha(a)
        ctx.restore()

    @contextmanager
    def blurred(self, r, op='over', a=1.0, keep=False, tint=None, gain=1.0):
        """Everything drawn inside is blurred by r px (final scale) then
        composited.  keep=True also lays the crisp drawing on top."""
        with self.offscreen() as surf:
            yield
        arr = _surf_to_array(surf)
        crisp = arr
        if tint is not None:
            t = col(tint)
            arr = arr.copy()
            al = arr[..., 3]
            arr[..., 0], arr[..., 1], arr[..., 2] = t[2] * al, t[1] * al, t[0] * al
        b = np.clip(_blur(arr, r * self.ss) * gain, 0, 1)
        s2, keep_alive = _array_to_surf(b)
        self._blit(s2, op, a)
        if keep:
            s3, keep_alive2 = _array_to_surf(crisp)
            self._blit(s3, 'over', 1.0)

    @contextmanager
    def glow(self, r=4.0, a=0.9, keep=True, tint=None, gain=1.0, op='add'):
        """Bloom: blurred additive halo + the crisp drawing."""
        with self.blurred(r, op=op, a=a, keep=keep, tint=tint, gain=gain):
            yield

    # -- output -----------------------------------------------------------
    def array(self):
        """Down-sampled straight-alpha RGBA uint8 array (h, w, 4)."""
        arr = _surf_to_array(self.surface)              # premult BGRA
        ss = self.ss
        h, w = self.H // ss, self.W // ss
        arr = arr[:h * ss, :w * ss]
        a = arr[..., 3:4]
        straight = np.where(a > 1e-6, arr[..., :3] / np.maximum(a, 1e-6), 0.0)
        lin = _srgb_to_lin(np.clip(straight, 0, 1)) * a
        lin = lin.reshape(h, ss, w, ss, 3).mean(axis=(1, 3))
        ad = a.reshape(h, ss, w, ss, 1).mean(axis=(1, 3))
        out = np.where(ad > 1e-6, lin / np.maximum(ad, 1e-6), 0.0)
        out = _lin_to_srgb(np.clip(out, 0, 1))
        rgba = np.concatenate([out[..., ::-1], ad], axis=2)  # BGR->RGB
        return np.clip(rgba * 255 + 0.5, 0, 255).astype(np.uint8)

    def image(self):
        return Image.fromarray(self.array(), 'RGBA')

    def save(self, path):
        img = self.image()
        if img.size != (int(self.w), int(self.h)):
            raise ValueError('size mismatch %s vs %s' % (img.size, (self.w, self.h)))
        img.save(path, optimize=True)
        return img


# =====================================================================
#  SHADING HELPERS  (key light from the UPPER LEFT, per the manifest)
# =====================================================================
def crescent_fill(c, path, paint, dx, dy, a=1.0, soft=0.0):
    """Fill the part of `path` NOT covered by `path` moved by (dx,dy).
    dx,dy toward the light -> shadow crescent on the far side."""
    with c.clip(path):
        if soft > 0:
            with c.blurred(soft, a=a):
                c.fill(path, paint)
                c.fill(path.move(dx, dy), (0, 0, 0, 1), op='erase')
        else:
            with c.layer(a):
                c.fill(path, paint)
                c.fill(path.move(dx, dy), (0, 0, 0, 1), op='erase')


def body(c, path, base, shade=None, light=None, line=None, lw=2.0,
         sd=(-5, -5), ld=(4, 4), soft=0.0, shade_a=1.0, light_a=0.8,
         rim=None, rim_w=1.5, rim_a=0.7, grad=True, grad_amt=0.12, bbox=None):
    """
    The workhorse: a cel-shaded volume.
      base  : main colour (or a Lin/Rad paint)
      shade : shadow colour, crescent on the lower-right (sd = shift toward light)
      light : highlight colour, crescent on the upper-left
      rim   : thin bounce-light band hugging the lower-right edge
      line  : outline colour (drawn last)
    """
    if grad and not isinstance(base, (Lin, Rad)):
        x0, y0, x1, y1 = bbox or path.bbox()
        paint = Lin(x0, y0, x1, y1, (0, lighten(base, grad_amt)), (1, darken(base, grad_amt)))
    else:
        paint = base
    c.fill(path, paint)
    if shade is not None:
        crescent_fill(c, path, shade, sd[0], sd[1], a=shade_a, soft=soft)
    if rim is not None:
        crescent_fill(c, path, rim, -rim_w, -rim_w, a=rim_a)
    if light is not None:
        crescent_fill(c, path, light, ld[0], ld[1], a=light_a, soft=soft * 0.6)
    if line is not None:
        c.stroke(path, line, lw)


def spec(c, x, y, rx, ry=None, rot=-35, color=(1, 1, 1, 1), a=0.9):
    """Specular highlight blob."""
    c.fill(ellipse(x, y, rx, ry if ry else rx * 0.55, rot), color, a=a)


def sparkle(c, x, y, r, color=(1, 1, 1, 1), a=1.0, thin=0.16, rot=0):
    """Four-point twinkle."""
    c.fill(star(x, y, r, r * thin, 4, rot - 90), color, a=a)


def noise(w, h, cell, seed=0, octaves=3):
    """Smooth value noise in [0,1], shape (h, w)."""
    rng = np.random.default_rng(seed)
    out = np.zeros((h, w), np.float32)
    amp, tot = 1.0, 0.0
    for o in range(octaves):
        cs = max(1.0, cell / (2 ** o))
        gw, gh = int(w / cs) + 3, int(h / cs) + 3
        g = (rng.random((gh, gw)) * 255).astype(np.uint8)
        im = Image.fromarray(g, 'L').resize((int(gw * cs), int(gh * cs)), Image.BICUBIC)
        a = np.asarray(im, np.float32)[:h, :w] / 255.0
        if a.shape != (h, w):
            a = np.pad(a, ((0, h - a.shape[0]), (0, w - a.shape[1])), mode='edge')
        out += a * amp
        tot += amp
        amp *= 0.5
    return out / tot


def texture(c, path, color, a=0.25, cell=6.0, seed=0, op='soft', octaves=3,
            contrast=1.6, speck=0.0):
    """Paint a noise texture of `color` inside `path` (blend op)."""
    n = noise(c.W, c.H, cell * c.ss, seed, octaves)
    n = np.clip((n - 0.5) * contrast + 0.5, 0, 1)
    if speck > 0:
        rng = np.random.default_rng(seed + 7)
        n = np.maximum(n, (rng.random(n.shape) < speck / (c.ss * c.ss)).astype(np.float32))
    t = col(color)
    arr = np.zeros((c.H, c.W, 4), np.float32)
    arr[..., 3] = n
    arr[..., 0], arr[..., 1], arr[..., 2] = t[2] * n, t[1] * n, t[0] * n
    surf, keep = _array_to_surf(arr)
    with c.clip(path):
        c._blit(surf, op, a)


def dots_along(path, spacing):
    """Evenly spaced points along a path (first subpath)."""
    pts = path.points(32)[0]
    d = [0.0]
    for i in range(1, len(pts)):
        d.append(d[-1] + math.dist(pts[i - 1], pts[i]))
    n = max(2, int(d[-1] / spacing) + 1)
    return _resample(pts, n)


def lerp(a, b, t):
    return a + (b - a) * t


def lerp2(p, q, t):
    return (p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t)


def polar(cx, cy, r, deg):
    return (cx + r * math.cos(math.radians(deg)), cy + r * math.sin(math.radians(deg)))
