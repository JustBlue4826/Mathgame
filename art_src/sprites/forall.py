"""For All  -  200 x 215  (ref: forall_ref.PNG)   [pair: forsome]"""
from spritekit import *

ID = 'forall'
SIZE = (200, 215)

HOOD = [(100, 5), (155.5, 133), (152, 138.5), (100, 26), (44.5, 133), (40.5, 131.5)]
HOOD_FILL = [(100, 5), (155.5, 133), (152, 138.5), (139.5, 110), (57, 110), (44.5, 133), (40.5, 131.5)]
BODY = [(57, 102), (139.5, 102.5), (138.5, 135), (136, 167), (106, 168), (91, 165), (57, 172), (56.5, 135)]


def _eyes(c, ink, white='#ffffff', pupil='#22264a', lid=None):
    for (x0, x1, top, bot, px) in ((66, 97, 117, 127, 82), (107, 133, 119.5, 129.5, 122)):
        eye = P().M(x0, (top + bot) / 2).C(x0 + 8, top - 3, x1 - 8, top - 1, x1, (top + bot) / 2 + 1) \
                 .C(x1 - 8, bot + 1, x0 + 8, bot + 1, x0, (top + bot) / 2).Z()
        c.fill(eye, white)
        with c.clip(eye):
            c.fill(ellipse(px, (top + bot) / 2 + 1, 3.6, 5.6), pupil)
            c.fill(circle(px - 1.2, (top + bot) / 2 - 1, 1.0), '#ffffff')
            if lid:
                c.fill(rect(x0 - 2, top - 6, x1 - x0 + 4, 7.5), lid)       # heavy upper lid
        c.stroke(eye, ink, 1.3)
        c.stroke(line((x0 + 1, top + 0.8), (x1 - 1, top + 1.8)), ink, 1.4)


def faithful(c):
    INK = '#181a33'
    IND, IND_D, IND_L = '#3b3f8f', '#262968', '#5a60c0'
    HD, HD_D = '#6a6fd0', '#4a4fa8'
    inner = poly(HOOD_FILL)
    body(c, inner, lighten(HD, .1), shade=HD_D, sd=(-5, -4), line=INK, lw=1.6, grad=False)
    hood = poly(HOOD)
    body(c, hood, HD, shade=HD_D, sd=(-4, -3), line=INK, lw=1.4, grad=False)
    for (x0, x1) in ((67, 89), (106, 130)):
        lg = rect(x0, 160, x1 - x0, 41)
        body(c, lg, IND, shade=IND_D, sd=(-3, 0), line=INK, lw=1.5, grad=False)
    bd = poly(BODY)
    body(c, bd, IND, shade=IND_D, light=IND_L, sd=(-6, -5), ld=(3, 3), light_a=0.5)
    c.stroke(bd, INK, 1.7, join='miter')
    _eyes(c, INK, lid=IND)
    c.fill(ellipse(100, 150.5, 4, 1.3), INK)


def edited(c):
    INK = '#14163a'
    IND, IND_D, IND_L = '#363b92', '#1f2263', '#5960c8'
    MASK, LIGHT, LIGHT_HI = '#eef2ff', '#7fd8ff', '#effbff'

    # a row of identical lit tokens behind
    for x in (14, 34, 166, 186):
        with c.glow(2.6, a=0.9, tint=LIGHT):
            c.fill(circle(x, 150, 6.5), Rad(x - 1.5, 148.5, 7, (0, LIGHT_HI), (0.6, LIGHT), (1, '#2f8fd8')))
        c.stroke(circle(x, 150, 6.5), INK, 1.1)

    inner = smooth(HOOD_FILL, t=0.12)
    body(c, inner, Lin(60, 5, 150, 140, (0, '#5a60c8'), (1, '#2a2e80')), shade='#1d2060', sd=(-5, -4), line=INK, lw=1.6)
    hood = smooth(HOOD, t=0.15)
    body(c, hood, Lin(60, 5, 150, 140, (0, '#7f86e8'), (1, '#3a3fa0')), shade='#2a2e80', sd=(-4, -3), line=INK, lw=1.4)
    with c.clip(hood):
        c.stroke(line((100, 12), (48, 130)), '#c9d0ff', 1.0, a=0.6)
        c.stroke(line((100, 12), (152, 134)), '#c9d0ff', 1.0, a=0.6)
    # the inverted triangle of light hovering within the hood
    with c.glow(3.2, a=1.0, tint=LIGHT):
        c.stroke(regular(100, 66, 15, 3, 90), LIGHT_HI, 2.0, join='miter')
        c.fill(regular(100, 66, 6, 3, 90), LIGHT_HI, a=0.9)

    for (x0, x1) in ((68, 89), (106, 129)):
        lg = rect(x0, 160, x1 - x0, 41)
        body(c, lg, IND_D, shade='#14164a', sd=(-3, 0), line=INK, lw=1.5, grad=False)
        c.fill(rrect(x0 - 2, 196, x1 - x0 + 4, 7, 2.5), '#1a1c48')
        c.stroke(rrect(x0 - 2, 196, x1 - x0 + 4, 7, 2.5), INK, 1.2)
    bd = smooth(BODY, t=0.15)
    body(c, bd, IND, shade=IND_D, light=IND_L, sd=(-6, -5), ld=(3, 3), light_a=0.5, line=INK, lw=1.7)
    with c.clip(bd):
        c.stroke(line((57, 104), (139.5, 104.5)), LIGHT, 1.4, a=0.8)
        c.stroke(line((98, 140), (98, 172)), IND_D, 1.4)
    # luminous mask
    mask = rrect(62, 109, 74, 28, 9)
    with c.glow(3, a=0.7, tint=LIGHT):
        c.fill(mask, Lin(62, 109, 136, 137, (0, '#ffffff'), (1, '#cfe4ff')))
    c.stroke(mask, INK, 1.3)
    _eyes(c, INK, white='#ffffff', pupil='#2a3a8a', lid='#e3ecff')
    c.fill(ellipse(99.5, 146.5, 4, 1.2), INK)
    # arms folded across the robe
    for side in (-1, 1):
        sl = smooth([(98 + side * 38, 140), (98 + side * 30, 156), (98 - side * 8, 160),
                     (98 - side * 10, 153), (98 + side * 22, 148)], t=0.6)
        body(c, sl, IND_L if side < 0 else IND, shade=IND_D, sd=(-2, -2), line=INK, lw=1.3)
