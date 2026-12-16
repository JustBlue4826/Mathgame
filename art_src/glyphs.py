"""
glyphs.py - hand-built vector math glyphs (no fonts, so renders are identical
on every machine).  Each glyph lives in a unit box (0..1, y down) and is a list
of stroke paths plus optional filled dots.

    draw(c, 'pi', cx, cy, size, color, w)      -> stroked glyph centred at cx,cy
    path('sigma', cx, cy, size, rot)           -> the stroke path (for glows etc.)

Manifest text rule: only ever draw ISOLATED single glyphs.
"""
from spritekit import P, ellipse, circle


def _pi():
    bar = P().M(0.10, 0.36).C(0.16, 0.24, 0.30, 0.27, 0.50, 0.27).C(0.68, 0.27, 0.80, 0.25, 0.92, 0.22)
    left = P().M(0.38, 0.28).C(0.38, 0.50, 0.34, 0.70, 0.24, 0.84)
    right = P().M(0.66, 0.28).C(0.63, 0.50, 0.63, 0.70, 0.68, 0.80).C(0.72, 0.86, 0.80, 0.86, 0.86, 0.79)
    return [bar, left, right], []


def _div():
    return [P().M(0.14, 0.50).L(0.86, 0.50)], [(0.50, 0.22, 0.075), (0.50, 0.78, 0.075)]


def _times():
    return [P().M(0.22, 0.22).L(0.78, 0.78), P().M(0.78, 0.22).L(0.22, 0.78)], []


def _plus():
    return [P().M(0.50, 0.14).L(0.50, 0.86), P().M(0.14, 0.50).L(0.86, 0.50)], []


def _minus():
    return [P().M(0.14, 0.50).L(0.86, 0.50)], []


def _mp():   # minus-plus (bar over a plus)
    return [P().M(0.16, 0.14).L(0.84, 0.14), P().M(0.50, 0.36).L(0.50, 0.90),
            P().M(0.16, 0.63).L(0.84, 0.63)], []


def _sigma():
    return [P().M(0.82, 0.24).L(0.82, 0.14).L(0.18, 0.14).L(0.56, 0.50)
            .L(0.18, 0.86).L(0.82, 0.86).L(0.82, 0.76)], []


def _two():
    return [P().M(0.22, 0.30).C(0.24, 0.12, 0.50, 0.08, 0.64, 0.12)
            .C(0.82, 0.18, 0.82, 0.40, 0.68, 0.52).C(0.52, 0.64, 0.30, 0.74, 0.20, 0.86)
            .L(0.82, 0.86)], []


def _three():
    return [P().M(0.22, 0.20).C(0.36, 0.10, 0.62, 0.08, 0.72, 0.20)
            .C(0.80, 0.32, 0.70, 0.46, 0.46, 0.48),
            P().M(0.46, 0.48).C(0.74, 0.48, 0.84, 0.62, 0.78, 0.76)
            .C(0.70, 0.90, 0.40, 0.92, 0.20, 0.80)], []


def _five():
    return [P().M(0.76, 0.14).L(0.32, 0.14).L(0.27, 0.46)
            .C(0.46, 0.38, 0.72, 0.40, 0.78, 0.58).C(0.84, 0.80, 0.62, 0.92, 0.44, 0.90)
            .C(0.34, 0.89, 0.26, 0.85, 0.20, 0.79)], []


def _seven():
    return [P().M(0.20, 0.14).L(0.80, 0.14).C(0.64, 0.36, 0.52, 0.58, 0.44, 0.88)], []


def _forall():
    return [P().M(0.14, 0.14).L(0.50, 0.88).L(0.86, 0.14), P().M(0.30, 0.47).L(0.70, 0.47)], []


def _exists():
    return [P().M(0.22, 0.14).L(0.80, 0.14).L(0.80, 0.86).L(0.22, 0.86), P().M(0.32, 0.50).L(0.80, 0.50)], []


def _empty():
    return [ellipse(0.50, 0.50, 0.28, 0.32), P().M(0.26, 0.88).L(0.74, 0.12)], []


def _otimes():
    return [circle(0.5, 0.5, 0.36), P().M(0.25, 0.25).L(0.75, 0.75), P().M(0.75, 0.25).L(0.25, 0.75)], []


def _i():
    return [P().M(0.50, 0.40).L(0.50, 0.86)], [(0.50, 0.18, 0.08)]


def _inf():
    return [P().M(0.50, 0.50).C(0.62, 0.30, 0.90, 0.30, 0.90, 0.50)
            .C(0.90, 0.70, 0.62, 0.70, 0.50, 0.50)
            .C(0.38, 0.30, 0.10, 0.30, 0.10, 0.50)
            .C(0.10, 0.70, 0.38, 0.70, 0.50, 0.50)], []


def _x_small():
    return [P().M(0.28, 0.30).L(0.72, 0.80), P().M(0.72, 0.30).L(0.28, 0.80)], []


def _in():
    return [P().M(0.80, 0.18).L(0.50, 0.18).C(0.30, 0.18, 0.18, 0.32, 0.18, 0.50)
            .C(0.18, 0.68, 0.30, 0.82, 0.50, 0.82).L(0.80, 0.82), P().M(0.20, 0.50).L(0.74, 0.50)], []


def _delta():
    return [P().M(0.50, 0.14).L(0.86, 0.84).L(0.14, 0.84).Z()], []


def _caret():
    return [P().M(0.22, 0.70).L(0.50, 0.32).L(0.78, 0.70)], []


GLYPHS = {
    'pi': _pi, 'div': _div, 'times': _times, 'x': _x_small, 'plus': _plus,
    'minus': _minus, 'mp': _mp, 'sigma': _sigma, '2': _two, '3': _three,
    '5': _five, '7': _seven, 'forall': _forall, 'exists': _exists,
    'empty': _empty, 'otimes': _otimes, 'i': _i, 'inf': _inf, 'in': _in,
    'delta': _delta, 'caret': _caret,
}


def parts(name, cx, cy, size, rot=0.0, sx=1.0):
    strokes, dots = GLYPHS[name]()
    out_s = [s.move(-0.5, -0.5).scale(size * sx, size).rotate(rot).move(cx, cy) for s in strokes]
    out_d = []
    for (x, y, r) in dots:
        d = circle(x, y, r).move(-0.5, -0.5).scale(size * sx, size).rotate(rot).move(cx, cy)
        out_d.append(d)
    return out_s, out_d


def path(name, cx, cy, size, rot=0.0, sx=1.0):
    s, d = parts(name, cx, cy, size, rot, sx)
    p = P()
    for q in s + d:
        p = p + q
    return p


def draw(c, name, cx, cy, size, color, w, rot=0.0, a=1.0, sx=1.0, join='round'):
    s, d = parts(name, cx, cy, size, rot, sx)
    for q in s:
        c.stroke(q, color, w, a=a, join=join)
    for q in d:
        c.fill(q, color, a=a)
