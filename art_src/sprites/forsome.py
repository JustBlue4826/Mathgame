"""For Some  -  200 x 215  (ref: forsome_ref.PNG)   [pair: forall]"""
from spritekit import *

ID = 'forsome'
SIZE = (200, 215)

BLOCK = [(10, 27), (30, 26.5), (35, 112), (82, 117), (82, 21), (100, 18), (100.5, 109),
         (164, 110), (165, 18), (180, 18), (181.5, 175), (11, 174)]
PUDDLE = [(6, 172), (13, 184), (40, 191), (100, 189), (150, 188.5), (180, 189.5), (193, 180),
          (190, 168), (181, 165), (100, 172), (20, 168)]


def _eyes(c, ink, white='#ffffff', pupil='#3a2a10', lid=None):
    for (x0, x1, top, bot, px) in ((41, 73, 133, 145.5, 56), (92, 118, 132, 146, 105)):
        eye = P().M(x0, (top + bot) / 2).C(x0 + 8, top - 2, x1 - 8, top - 1, x1, (top + bot) / 2) \
                 .C(x1 - 8, bot + 1, x0 + 8, bot + 1, x0, (top + bot) / 2).Z()
        c.fill(eye, white)
        with c.clip(eye):
            c.fill(ellipse(px, (top + bot) / 2 + 1, 3.6, 6), pupil)
            c.fill(circle(px - 1.2, (top + bot) / 2 - 1, 1.0), '#ffffff')
            if lid:
                c.fill(rect(x0 - 2, top - 6, x1 - x0 + 4, 7.2), lid)
        c.stroke(eye, ink, 1.3)
        c.stroke(line((x0 + 1, top + 1.2), (x1 - 1, top + 1.2)), ink, 1.4)


def faithful(c):
    INK = '#2a1d0c'
    G, G_D, G_L = '#e7b955', '#b8862e', '#ffe08f'
    pud = smooth(PUDDLE, t=0.8)
    body(c, pud, '#f2cf7a', shade='#c79a3e', sd=(-3, -3), line=INK, lw=1.5, grad=False)
    blk = poly(BLOCK)
    body(c, blk, G, shade=G_D, light=G_L, sd=(-6, -5), ld=(3, 3), light_a=0.5)
    c.stroke(blk, INK, 1.7)
    _eyes(c, INK, lid=G)
    c.stroke(line((92, 166), (107.5, 160)), INK, 1.5)


def edited(c):
    INK = '#14163a'
    IND, IND_D, IND_L = '#363b92', '#1f2263', '#5960c8'
    GOLD, GOLD_HI, GOLD_D = '#ffc85a', '#fff1c4', '#b8862e'

    # the row behind: only ONE lit
    for i, x in enumerate((14, 34, 166, 186)):
        tok = circle(x, 150, 6.5)
        if i == 2:
            with c.glow(2.8, a=1.0, tint=GOLD):
                c.fill(tok, Rad(x - 1.5, 148.5, 7, (0, GOLD_HI), (0.6, GOLD), (1, '#d88a20')))
        else:
            c.fill(tok, '#2a2d5a')
        c.stroke(tok, INK, 1.1)

    pud = smooth(PUDDLE, t=0.8)
    body(c, pud, IND_D, shade='#12143e', light=IND, sd=(-3, -3), ld=(2, 2), light_a=0.5, line=INK, lw=1.5)
    with c.clip(pud):
        c.stroke(curve((20, 182), (100, 186), (180, 182)), GOLD, 1.2, a=0.6)
    blk = smooth(BLOCK, t=0.12)
    body(c, blk, IND, shade=IND_D, light=IND_L, sd=(-6, -5), ld=(3, 3), light_a=0.5, line=INK, lw=1.7)
    with c.clip(blk):
        # gold trim on the three spires and the hem
        for (x0, x1) in ((10, 30), (82, 100), (165, 180)):
            c.fill(rect(x0, 15, x1 - x0, 8), GOLD)
            c.stroke(line((x0, 23), (x1, 23)), GOLD_D, 1.0)
        c.stroke(line((11, 168), (181, 168)), GOLD, 2.0)
    for (x, y) in ((20, 22), (91, 15), (172.5, 15)):
        with c.glow(2.4, a=1.0, tint=GOLD):
            c.fill(circle(x, y - 3, 2.6), GOLD_HI)
    # the same luminous mask, a little smug
    mask = rrect(35, 125, 92, 28, 9)
    with c.glow(3, a=0.7, tint=GOLD):
        c.fill(mask, Lin(35, 125, 127, 153, (0, '#ffffff'), (1, '#ffeec8')))
    c.stroke(mask, INK, 1.3)
    _eyes(c, INK, white='#ffffff', pupil='#5a3a08', lid='#fff2d8')
    c.stroke(curve((90, 162), (100, 160.5), (108, 156.5)), INK, 1.6)
    # relaxed arm offering a single token
    arm = limb([(140, 140), (152, 150), (166, 148), (176, 140)], [11, 10, 9, 8])
    body(c, arm, IND_L, shade=IND_D, sd=(-2, -2), line=INK, lw=1.3)
    hand = smooth([(172, 136), (181, 133), (186, 138), (182, 143), (174, 143)], t=0.8)
    body(c, hand, '#eef2ff', shade='#b8c4e8', line=INK, lw=1.1, grad=False)
    with c.glow(3.4, a=1.0, tint=GOLD):
        c.fill(circle(181, 125, 6), Rad(179.5, 123.5, 6.5, (0, GOLD_HI), (0.6, GOLD), (1, '#d88a20')))
    c.stroke(circle(181, 125, 6), INK, 1.0)
