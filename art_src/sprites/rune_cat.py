"""Rune Cat  -  205 x 185  (ref: rune_cat_ref.png)
The reference is a published drawing-tutorial picture of an Egyptian cat statue,
so the 'faithful' version is an original drawing of the same public-domain
subject (a seated temple cat on a plinth), not a copy of that picture."""
import random
from spritekit import *
import glyphs as G

ID = 'rune_cat'
SIZE = (205, 185)


# ---------------------------------------------------------------- faithful
def faithful(c):
    INK = '#14141a'
    BK, BK_D, BK_L, RIM = '#262732', '#121218', '#4c5064', '#7a86b0'
    GOLD, GOLD_D, GOLD_L = '#e8b84a', '#a87a22', '#fff0b0'
    LAPIS, TURQ = '#2f5fb8', '#3fbfae'
    STONE, STONE_D, STONE_L = '#d8bb84', '#a58552', '#f1dcae'

    # plinth: two stone tiers with a carved band
    low = rect(40, 166, 150, 17)
    body(c, low, STONE, shade=STONE_D, light=STONE_L, sd=(-4, -3), ld=(1.5, 1.5), line=INK, lw=1.5)
    c.stroke(line((44, 174), (186, 174)), STONE_D, 1.2)
    top = rect(32, 157, 166, 10)
    body(c, top, STONE_L, shade=STONE, sd=(-3, -2), line=INK, lw=1.5, grad=False)

    # tail lying along the plinth, curling forward
    tail = taper([(172, 153), (150, 156.5), (122, 157), (104, 155), (97, 149)], 8, 4.5)
    body(c, tail, BK, shade=BK_D, light=BK_L, sd=(-1.5, -1.5), ld=(1, 1), light_a=0.6, line=INK, lw=1.3)

    # haunch + back + chest in one silhouette
    bd = smooth([(64, 66), (84, 50), (96, 64), (122, 88), (150, 108), (168, 128), (174, 146),
                 (166, 157), (140, 158), (114, 157), (100, 157), (90, 140), (80, 112), (66, 98),
                 (60, 82)], t=0.75)
    body(c, bd, BK, shade=BK_D, light=BK_L, rim=RIM, rim_w=1.3, rim_a=0.6,
         sd=(-7, -6), ld=(3, 3), light_a=0.55)
    with c.clip(bd):
        c.stroke(curve((128, 106), (150, 124), (156, 150)), BK_D, 1.4)          # thigh line
        hp = smooth([(104, 157), (112, 149), (126, 150), (130, 157)], t=0.8)    # tucked hind paw
        c.stroke(hp, BK_L, 1.2, a=0.8)
    c.stroke(bd, INK, 1.8)

    # straight foreleg + paw
    leg = poly([(66, 96), (80, 104), (79, 152), (66, 152)])
    body(c, leg, BK, shade=BK_D, light=BK_L, sd=(-3, 0), ld=(1.5, 0), light_a=0.6, line=INK, lw=1.5, grad=False)
    paw = smooth([(58, 158), (60, 150), (72, 148.5), (82, 151), (83, 158)], t=0.7)
    body(c, paw, BK, shade=BK_D, light=BK_L, line=INK, lw=1.4, grad=False)
    for x in (66, 72):
        c.stroke(line((x, 152), (x - 0.5, 157)), BK_L, 0.8)

    # ears, head
    far_ear = poly([(57, 30), (60, 7), (68, 27)])
    body(c, far_ear, BK_D, line=INK, lw=1.3, grad=False)
    head = smooth([(62, 29), (75, 24), (85, 32), (87, 44), (80, 56), (66, 61), (52, 58),
                   (44, 52), (39.5, 46), (43, 40), (52, 33)], t=0.75)
    body(c, head, BK, shade=BK_D, light=BK_L, rim=RIM, rim_w=1.1, rim_a=0.6, sd=(-3, -3), ld=(2, 2), light_a=0.55)
    c.stroke(head, INK, 1.7)
    ear = poly([(66, 27), (75, 2.5), (85, 30)])
    body(c, ear, BK, shade=BK_D, light=BK_L, sd=(-1.5, -1.5), ld=(1, 1), light_a=0.6, line=INK, lw=1.4, grad=False)
    c.fill(poly([(70, 26), (75, 8), (81, 28)]), '#3a2f3a')
    # kohl-lined eye with a gold-green iris
    eye = P().M(51, 39).Q(57, 34, 63, 38).Q(57, 42, 51, 39).Z()
    c.fill(eye, '#c8d870')
    c.fill(ellipse(57, 38.3, 0.9, 2.4), INK)
    c.stroke(eye, INK, 1.1)
    c.stroke(curve((63, 38), (68, 38.5), (72, 37)), INK, 1.1)
    c.fill(circle(41.5, 46.5, 1.0), BK_L)
    c.stroke(curve((41, 50), (45, 52), (50, 51.5)), BK_L, 0.8)
    # gold hoop earring
    c.stroke(circle(81, 32, 4.6), GOLD_D, 2.6)
    c.stroke(circle(81, 32, 4.6), GOLD, 1.6)
    c.fill(circle(79, 28.5, 0.8), GOLD_L)

    # broad collar: bands of gold, lapis and turquoise with a bead fringe
    bands = [(GOLD, 0), (LAPIS, 3.2), (GOLD, 6.4), (TURQ, 9.0), (GOLD, 11.6)]
    for col_, off in bands:
        band = taper([(59, 64 + off), (72, 60 + off), (88, 52 + off * 0.6)], 3.6, 3.6)
        c.fill(band, col_)
        c.stroke(band, INK, 0.7, a=0.8)
    for k in range(7):
        x = 60 + k * 4.3
        y = 79 - k * 1.9
        c.fill(ellipse(x, y, 1.4, 2.2), GOLD)
        c.stroke(ellipse(x, y, 1.4, 2.2), INK, 0.5)


# ---------------------------------------------------------------- edited
RUNES = ['tri', 'bar2', 'fork', 'ring', 'ang', 'cross', 'tri', 'bar2']


def _rune(c, kind, x, y, s, col, w=1.1, a=1.0):
    """Abstract rune marks (no letters)."""
    if kind == 'tri':
        c.stroke(regular(x, y, s, 3, -90), col, w, a=a, join='miter')
    elif kind == 'bar2':
        c.stroke(line((x - s, y - s * 0.4), (x + s, y - s * 0.4)), col, w, a=a)
        c.stroke(line((x - s * 0.6, y + s * 0.5), (x + s * 0.6, y + s * 0.5)), col, w, a=a)
    elif kind == 'fork':
        c.stroke(line((x, y + s), (x, y - s * 0.2)), col, w, a=a)
        c.stroke(line((x, y - s * 0.2), (x - s * 0.7, y - s)), col, w, a=a)
        c.stroke(line((x, y - s * 0.2), (x + s * 0.7, y - s)), col, w, a=a)
    elif kind == 'ring':
        c.stroke(circle(x, y, s * 0.75), col, w, a=a)
        c.fill(circle(x, y, s * 0.2), col, a=a)
    elif kind == 'ang':
        c.stroke(line((x - s * 0.7, y - s), (x + s * 0.5, y), (x - s * 0.7, y + s)), col, w, a=a)
    elif kind == 'cross':
        c.stroke(line((x - s, y), (x + s, y)), col, w, a=a)
        c.stroke(line((x, y - s), (x, y + s)), col, w, a=a)
        c.stroke(circle(x, y, s * 0.45), col, w * 0.8, a=a)


def edited(c):
    INK = '#0d1026'
    F, F_D, F_L, RIM = '#1f2650', '#10142e', '#3d4b8e', '#7a92e8'
    RN, RN_HI = '#5fe6ff', '#e6fdff'
    GOLD, GOLD_D = '#ffcf5a', '#a87a22'
    SL, SL_D, SL_L = '#8f96b2', '#5b617e', '#c3c9de'

    # the floating tablet (3/4 view)
    with c.blurred(8, a=0.5):
        c.fill(ellipse(112, 172, 70, 7), '#5fe6ff')          # its levitation glow
    topf = poly([(30, 150), (180, 146), (196, 158), (44, 163)])
    front = poly([(44, 163), (196, 158), (196, 171.5), (44, 177)])
    side = poly([(30, 150), (44, 163), (44, 177), (30, 163.5)])
    body(c, topf, SL_L, shade=SL, sd=(-3, -2), grad=False)
    body(c, front, SL, shade=SL_D, sd=(-2, -2), grad=False)
    c.fill(side, SL_D)
    texture(c, front, '#2a2e44', a=0.35, cell=1.8, seed=51, op='soft', speck=0.5)
    for i, (x, kind) in enumerate(zip(range(58, 196, 17), ['ring', 'fork', 'tri', 'cross', 'ang', 'bar2', 'ring', 'fork'])):
        with c.glow(1.8, a=0.9, tint=RN):
            _rune(c, kind, x, 168.5 - i * 0.6, 4.2, RN_HI, 1.0)
    for p in (topf, front, side):
        c.stroke(p, INK, 1.5)

    # tail draped over the front edge - covering part of the tablet
    tail = taper([(160, 152), (176, 156), (183.5, 165), (182, 175), (177, 180)], 10, 6)
    body(c, tail, F, shade=F_D, light=F_L, rim=RIM, rim_w=1.0, rim_a=0.6, sd=(-2, -2), ld=(1, 1), light_a=0.6, line=INK, lw=1.4)

    # body: sitting squarely, compact and smug
    bd = smooth([(66, 70), (84, 58), (102, 68), (130, 88), (156, 108), (170, 130), (172, 148),
                 (160, 156), (130, 157), (104, 156), (88, 150), (76, 128), (66, 104), (62, 86)], t=0.75)
    body(c, bd, F, shade=F_D, light=F_L, rim=RIM, rim_w=1.4, rim_a=0.6, sd=(-7, -6), ld=(3, 3), light_a=0.55)
    with c.clip(bd):
        rng = random.Random(6)
        for _ in range(16):                                   # a faint starry sheen
            c.fill(circle(rng.uniform(80, 170), rng.uniform(70, 155), rng.uniform(0.4, 0.9)), '#cfe0ff', a=rng.uniform(0.3, 0.8))
        c.stroke(curve((132, 104), (152, 122), (158, 148)), F_D, 1.4)
    c.stroke(bd, INK, 1.8)
    # runes running down the spine
    spine = curve((92, 58), (112, 70), (134, 88), (154, 106), (166, 126))
    for i, (x, y) in enumerate(dots_along(spine, 13)[:7]):
        with c.glow(2.0, a=1.0, tint=RN):
            _rune(c, RUNES[i % len(RUNES)], x + 1.5, y - 2, 3.4, RN_HI, 1.1)
    # forepaws together
    for x0 in (64, 76):
        leg = rrect(x0, 104, 13, 50, 6)
        body(c, leg, F, shade=F_D, light=F_L, sd=(-3, 0), ld=(1.5, 0), light_a=0.6, line=INK, lw=1.4, grad=False)
        paw = ellipse(x0 + 5.5, 154, 8.5, 4.6)
        body(c, paw, F, shade=F_D, light=F_L, line=INK, lw=1.3, grad=False)

    # head: round, smug
    far_ear = poly([(56, 40), (58, 14), (72, 32)])
    body(c, far_ear, F_D, line=INK, lw=1.3, grad=False)
    head = smooth([(70, 32), (84, 31), (93, 42), (93, 56), (86, 67), (72, 72), (56, 70), (46, 62),
                   (44, 52), (50, 41), (60, 34)], t=0.8)
    body(c, head, F, shade=F_D, light=F_L, rim=RIM, rim_w=1.1, rim_a=0.6, sd=(-3.5, -3.5), ld=(2, 2), light_a=0.6)
    c.stroke(head, INK, 1.7)
    ear = poly([(74, 33), (84, 10), (92, 40)])
    body(c, ear, F, shade=F_D, light=F_L, sd=(-1.5, -1.5), ld=(1, 1), light_a=0.6, line=INK, lw=1.4, grad=False)
    c.fill(poly([(78, 32), (84, 16), (89, 36)]), '#3a3060')
    # half-closed, very pleased golden eyes
    for (x, y) in ((58, 50), (75, 49)):
        eye = P().M(x - 5, y).Q(x, y - 3.2, x + 5, y).Q(x, y + 2.4, x - 5, y).Z()
        c.fill(eye, GOLD)
        c.fill(ellipse(x, y + 0.3, 0.9, 1.8), INK)
        c.stroke(curve((x - 5.5, y + 0.2), (x, y - 3.4), (x + 5.5, y)), INK, 1.6)
    # smug little mouth + nose + whiskers
    c.fill(poly([(63.5, 56.5), (67, 56.5), (65.2, 58.5)]), '#e88aa8')
    c.stroke(curve((60.5, 61), (63, 63), (65.2, 60.5), (67.5, 63), (70, 61)), INK, 1.1)
    for (y0, dy) in ((58.5, -2), (61, 0), (63.5, 2)):
        c.stroke(line((50, y0), (34, y0 + dy * 1.6)), '#c9d4ff', 0.7, a=0.8)
    # gold earring kept from the reference statue
    c.stroke(circle(89, 38, 4), GOLD_D, 2.4)
    c.stroke(circle(89, 38, 4), GOLD, 1.4)
