# ============================================================
# entities.py  --  FULL REPLACEMENT  (v4.5)
#   roaming zone rosters · 2 new enemies · Sparkling Seaside
#   Cave Dweller duel flag
# ============================================================
import random


class Enemy:
    def __init__(self, data):
        self.id = data["id"]
        self.name = data["name"]
        self.max_hp = data["hp"]
        self.hp = data["hp"]
        self.atk = data["atk"]
        self.dfn = data.get("dfn", 0)
        self.gold = data.get("gold", 8)
        self.xp = data.get("xp", 6)
        self.diff = data.get("diff", 2)
        self.kinds = data.get("kinds", {"arith": 1})
        self.moves = data.get("moves", [{"name": "Strike", "dmg": 6,
                                         "kind": "arith", "diff": 2}])
        self.sprite = data.get("sprite", data["id"])
        self.scale = tuple(data.get("scale", (180, 180)))
        self.quip = data.get("quip", "")
        self.fps = data.get("fps", 6)
        self.force_choice = data.get("force_choice", False)
        self.duel = data.get("duel", False)
        self.rare_drops = list(data.get("rare_drops", []))
        self.future = data.get("future", "")
        self.special = data.get("special", "")

    def alive(self):
        return self.hp > 0


def E(id, name, hp, atk, dfn, gold, xp, diff, scale, kinds, quip, moves,
      future="", special="", force_choice=False, rare_drops=None, duel=False):
    return dict(id=id, name=name, hp=hp, atk=atk, dfn=dfn, gold=gold, xp=xp,
                diff=diff, scale=scale, kinds=kinds, quip=quip, moves=moves,
                future=future, special=special, force_choice=force_choice,
                rare_drops=rare_drops or [], duel=duel)


def MV(name, dmg, kind, diff):
    return {"name": name, "dmg": dmg, "kind": kind, "diff": diff}


ANY = "__all__"

ENEMY_DATA = {d["id"]: d for d in [

    # ===================== ACT I =====================
    E("slime_pi", "Pi Slime", 48, 6, 0, 14, 12, 1, (170, 150),
      {"arith": 5, "compare": 1}, "It jiggles at 3.14 Hz.",
      [MV("Digit Splash", 7, "arith", 1)]),

    E("abacus_bat", "Abacus Bat", 62, 8, 1, 19, 17, 2, (180, 150),
      {"arith": 3, "chain": 2, "flash": 1}, "Clicks beads as it flaps.",
      [MV("Bead Volley", 9, "arith", 2), MV("Echo Count", 11, "flash", 2)]),

    E("calc_slime", "Calculation Slime", 70, 9, 1, 22, 20, 2, (150, 140),
      {"rapid": 4, "volley": 3, "arith": 2}, "It works faster than it thinks.",
      [MV("Quick Split", 9, "rapid", 2), MV("Overflow", 11, "volley", 2)]),

    E("glyph_hound", "Glyph Hound", 95, 11, 2, 28, 26, 3, (190, 160),
      {"pattern": 4, "compare": 3, "logic": 1}, "It hunts by shape, not scent.",
      [MV("Mark Bite", 12, "pattern", 3), MV("Scent Cut", 14, "compare", 3)]),

    E("prime_wisp", "Prime Wisp", 105, 11, 3, 31, 29, 3, (150, 175),
      {"logic": 4, "pattern": 2, "arith": 1}, "Indivisible. Mostly.",
      [MV("Factor Lance", 13, "logic", 3), MV("Sieve Burst", 15, "pattern", 3)]),

    E("sum_serpent", "Sum Serpent", 135, 13, 4, 38, 35, 4, (220, 160),
      {"seq": 4, "chain": 3}, "Each coil larger than the last.",
      [MV("Coil Chain", 15, "chain", 4), MV("Next Coil", 17, "seq", 4)]),

    E("sequent", "The Sequent", 155, 14, 4, 45, 42, 4, (190, 190),
      {"seq": 5, "chain": 2, "algebra": 1}, "It knows what comes next.",
      [MV("Next Term", 16, "seq", 4), MV("Recursion", 19, "chain", 4)]),

    E("echo_wraith", "Echo Wraith", 175, 15, 3, 48, 45, 5, (170, 200),
      {"flash": 5, "rapid": 2}, "Repeats what you have already forgotten.",
      [MV("Afterimage", 17, "flash", 5), MV("Reverb", 20, "rapid", 5)]),

    E("mirror_shade", "Mirror Shade", 195, 16, 5, 52, 48, 5, (185, 195),
      {"absval": 5, "logic": 2}, "Distance only. Never direction.",
      [MV("Reflect", 18, "absval", 5), MV("Magnitude", 21, "absval", 5)]),

    E("golem_x", "Golem X", 235, 17, 6, 62, 58, 5, (210, 210),
      {"algebra": 5, "chain": 2, "logic": 1}, "Solve for it before it solves you.",
      [MV("Substitute", 19, "algebra", 5), MV("Isolate", 23, "chain", 5)]),

    E("twin_root", "Twin Root", 265, 18, 6, 74, 70, 6, (230, 190),
      {"simul": 5, "algebra": 2}, "Two problems wearing one body.",
      [MV("Elimination", 21, "simul", 6), MV("Substitution", 25, "algebra", 6)]),

    E("matrix_weaver", "Matrix Weaver", 300, 19, 7, 84, 80, 6, (225, 215),
      {"matrix": 5, "algebra": 2}, "It arranges you into rows.",
      [MV("Row Reduce", 23, "matrix", 6), MV("Determinant", 27, "matrix", 6)]),

    E("quartz_sentry", "Quartz Sentry", 330, 20, 9, 90, 86, 7, (215, 230),
      {"matrix": 4, "geometry": 3, "algebra": 2}, "Geometry given a duty.",
      [MV("Lattice Slam", 24, "matrix", 7), MV("Rigid Proof", 28, "geometry", 7)]),

    E("sophist", "The Sophist", 360, 21, 7, 96, 92, 7, (195, 215),
      {"truth": 3, "logicprop": 3, "syllogism": 3},
      "Every word of it is almost true.",
      [MV("False Premise", 25, "syllogism", 7),
       MV("Equivocate", 29, "logicprop", 7)]),

    E("paradox", "Paradox", 400, 22, 8, 110, 105, 8, (225, 225),
      {"logicprop": 4, "syllogism": 3, "truth": 2},
      "This enemy does not exist.",
      [MV("Self Reference", 27, "logicprop", 8),
       MV("Contradiction", 31, "syllogism", 8)]),

    E("chrono_moth", "Chrono Moth", 380, 23, 5, 102, 98, 8, (210, 180),
      {"rapid": 4, "volley": 3, "compare": 3}, "It eats the seconds you need.",
      [MV("Wingbeat", 26, "rapid", 8), MV("Dust Blink", 30, "volley", 8)]),

    E("mirage_fox", "Mirage Fox", 400, 23, 6, 108, 104, 8, (215, 180),
      {"estimate": 5, "flash": 3, "pattern": 2},
      "Never quite the number you expect.",
      [MV("Blur Step", 26, "estimate", 8), MV("Nine Tails", 31, "flash", 8)]),

    E("equilibrium", "Equilibrium", 620, 26, 11, 185, 180, 9, (250, 250),
      {"simul": 4, "matrix": 4, "algebra": 3}, "Both sides. Always balanced.",
      [MV("Balance", 31, "simul", 9), MV("Transpose", 35, "matrix", 9),
       MV("Collapse Row", 39, "algebra", 9)]),

    E("archon", "Archon of Proof", 780, 29, 12, 260, 265, 9, (250, 250),
      {"algebra": 3, "seq": 3, "logicprop": 2, "syllogism": 2, "chain": 2,
       "simul": 2}, "QED, it says. Prematurely.",
      [MV("Lemma Strike", 32, "algebra", 9), MV("Induction", 36, "seq", 9),
       MV("Reductio", 41, "syllogism", 9)]),

    E("null", "Null", 1100, 34, 15, 560, 560, 10, (270, 270),
      {"flash": 2, "estimate": 2, "pattern": 2, "algebra": 2, "seq": 2,
       "simul": 2, "matrix": 2, "truth": 2, "rapid": 2, "volley": 2},
      "It is the absence of an answer. It is not the end.",
      [MV("Divide by Zero", 37, "rapid", 10), MV("Undefined", 42, "truth", 10),
       MV("Erasure", 47, "matrix", 10)]),

    # ===================== ACT II =====================
    E("illusory_goat", "Illusory Goat", 620, 34, 14, 275, 270, 9, (200, 185),
      {"geometry": 4, "pattern": 2, "compare": 2},
      "It stands on a ledge that is not there.",
      [MV("Phantom Horn", 36, "geometry", 9),
       MV("False Footing", 40, "compare", 9)]),

    E("complex_bird", "Complex Bird", 680, 36, 15, 300, 295, 10, (215, 180),
      {"complex": 5, "algebra": 2},
      "Its shadow falls on an axis you cannot see.",
      [MV("Imaginary Dive", 38, "complex", 10),
       MV("Conjugate", 42, "complex", 10)]),

    E("ice_spirit", "Complex Ice Spirit", 740, 38, 17, 325, 320, 10, (200, 225),
      {"complex": 5, "absval": 2, "geometry": 1},
      "Real on the surface. Imaginary all the way down.",
      [MV("Argand Frost", 40, "complex", 10),
       MV("Euler Bloom", 44, "complex", 11)]),

    # ===================== ACT III =====================
    E("circ_slime", "Circular Slime", 820, 40, 17, 350, 345, 10, (185, 165),
      {"conic": 5, "geometry": 2}, "Perfectly round. Suspiciously so.",
      [MV("Radius Roll", 42, "conic", 10), MV("Full Turn", 46, "geometry", 10)]),

    E("ellip_slime", "Ellipsoid Slime", 880, 42, 18, 375, 370, 10, (200, 165),
      {"conic": 5, "geometry": 2}, "Two centres, one grudge.",
      [MV("Focus Lash", 43, "conic", 10), MV("Eccentric", 47, "conic", 11)]),

    E("para_slime", "Parabolic Slime", 940, 43, 18, 395, 390, 10, (195, 180),
      {"conic": 5, "algebra": 2}, "Everything it throws comes back down.",
      [MV("Vertex Drop", 44, "conic", 10), MV("Directrix", 48, "conic", 11)]),

    E("hyper_slime", "Hyperbolic Twin Slime", 1050, 46, 20, 440, 435, 10,
      (230, 175), {"conic": 5, "absval": 2},
      "Two halves that will never meet.",
      [MV("Asymptote", 47, "conic", 11), MV("Branch Split", 51, "absval", 10)]),

    E("div_chloro", "Division Chloroplant", 900, 42, 21, 390, 385, 10, (205, 215),
      {"logicprop": 4, "syllogism": 2, "moles": 2},
      "It splits itself evenly. Always evenly.",
      [MV("Mitosis", 43, "logicprop", 10), MV("Remainder Root", 47, "moles", 10)]),

    E("synth_gymno", "Synthetic Gymnoplant", 960, 44, 22, 410, 405, 10, (215, 220),
      {"logicprop": 4, "moles": 4}, "Grown in a lab that no longer exists.",
      [MV("Photolysis", 45, "logicprop", 10), MV("Reagent Burst", 49, "moles", 10)]),

    E("sand_eagle", "Sand Eagle of Energy", 1000, 47, 19, 430, 425, 10, (235, 195),
      {"energy": 5, "estimate": 2}, "It climbs on nothing but stored height.",
      [MV("Potential Dive", 48, "energy", 10), MV("Kinetic Rush", 52, "energy", 11)]),

    E("sand_worm", "Sand Worm of Force", 1100, 49, 22, 460, 455, 10, (250, 190),
      {"energy": 5, "arith": 2}, "Mass times acceleration, given teeth.",
      [MV("Normal Force", 50, "energy", 10), MV("Friction Coil", 55, "energy", 11)]),

    E("boole_pede", "Boole's Centipede", 1080, 48, 21, 455, 450, 10, (245, 180),
      {"logicprop": 5, "syllogism": 3}, "Every segment is a yes or a no.",
      [MV("And Gate", 49, "logicprop", 10), MV("Or Gate", 53, "syllogism", 11)]),

    E("forall", "For All", 980, 46, 22, 440, 435, 10, (200, 215),
      {"statement": 5, "syllogism": 3}, "No exceptions. It insists.",
      [MV("Universal Claim", 47, "statement", 10),
       MV("No Counterexample", 51, "syllogism", 11)]),

    E("forsome", "For Some", 980, 46, 20, 440, 435, 10, (200, 215),
      {"statement": 5, "logicprop": 3}, "One example is enough for it.",
      [MV("Witness", 47, "statement", 10),
       MV("Existential Cut", 51, "logicprop", 10)]),

    E("rune_cat", "Rune Cat", 1150, 50, 22, 480, 475, 10, (205, 185),
      {"settheory": 5, "flash": 2}, "It sits on the symbol you needed.",
      [MV("Glyph Swipe", 51, "settheory", 9), MV("Nine Marks", 55, "settheory", 10)]),

    # ===================== ACT IV =====================
    E("getter", "Getter", 1250, 52, 24, 500, 495, 10, (205, 215),
      {"settheory": 6, "logicprop": 2}, "It takes only what already belongs.",
      [MV("Retrieve", 53, "settheory", 11), MV("Membership", 57, "settheory", 12)]),

    E("setter", "Setter", 1250, 52, 24, 500, 495, 10, (205, 215),
      {"settheory": 6, "statement": 2}, "It decides what belongs at all.",
      [MV("Assign", 53, "settheory", 11), MV("Union Strike", 57, "settheory", 12)]),

    E("set_guard", "Guardian of Set", 1400, 55, 27, 545, 540, 10, (235, 240),
      {"settheory": 5, "statement": 3, "syllogism": 2},
      "It admits you, or it does not.",
      [MV("Intersect", 56, "settheory", 11), MV("Complement", 60, "settheory", 12),
       MV("Empty Set", 64, "statement", 11)]),

    E("set_fury", "The Fury of Set", 2600, 66, 32, 1500, 1500, 10, (285, 285),
      {"settheory": 5, "statement": 3, "logicprop": 3, "syllogism": 2},
      "BOSS. Everything that was ever excluded, returning at once.",
      [MV("Power Set", 68, "settheory", 12),
       MV("Disjoint Rend", 73, "settheory", 13),
       MV("Cardinality", 78, "statement", 12)]),

    # ===================== ACT V =====================
    E("ghost_bird", "Ghost Bird", 1550, 57, 25, 580, 575, 10, (215, 190),
      {"matrix": 6, "flash": 2}, "You hear it after it has already gone.",
      [MV("Row Cry", 58, "matrix", 10), MV("Column Fade", 62, "matrix", 11)]),

    E("phantom_human", "Phantom Humanoid", 1650, 59, 27, 615, 610, 10, (210, 230),
      {"matrix": 6, "flash": 2}, "It walks the route you were going to take.",
      [MV("Transpose Step", 60, "matrix", 11), MV("Minor Grasp", 64, "matrix", 12)]),

    E("achro_human", "Boole's City Dweller", 1750, 61, 29, 650, 645, 10, (215, 235),
      {"logicprop": 5, "syllogism": 3},
      "A citizen of a city with only two colours.",
      [MV("Binary Verdict", 62, "logicprop", 11),
       MV("Exclusive Or", 67, "syllogism", 12)]),

    E("void_scallop", "Void Scallop", 1800, 62, 30, 670, 665, 10, (200, 185),
      {"settheory": 4, "matrix": 3, "absval": 2},
      "It opens onto nothing and closes again.",
      [MV("Hinge Snap", 63, "matrix", 11), MV("Null Filter", 68, "settheory", 11)]),

    E("void_worm", "Void Worm", 3400, 72, 34, 1750, 1750, 10, (290, 290),
      {"arith": 3, "matrix": 4, "logarithm": 4},
      "BOSS. It bores a hole through the colour of things.",
      [MV("Devour Hue", 74, "matrix", 12), MV("Grey Tide", 79, "logarithm", 11),
       MV("Unmake", 85, "arith", 13)]),

    E("light_stinger", "Lightspeed Stinger", 1900, 64, 25, 690, 685, 10, (215, 185),
      {"waves": 6, "rapid": 2}, "By the time you read this it has struck twice.",
      [MV("C Strike", 65, "waves", 10), MV("Photon Volley", 70, "waves", 11)]),

    E("geo_small", "Small Geometric Construct", 1950, 64, 31, 710, 705, 10,
      (200, 200), {"geometry": 6, "pattern": 2},
      "A theorem that decided to stand up.",
      [MV("Edge Cut", 65, "geometry", 10), MV("Vertex Jab", 70, "geometry", 11)]),

    E("geo_large", "Large Geometric Construct", 2300, 69, 36, 810, 805, 10,
      (270, 270), {"geometry": 6, "conic": 2}, "Proof at architectural scale.",
      [MV("Solid Angle", 71, "geometry", 12), MV("Tessellate", 76, "conic", 11)]),

    # ===================== ACT VI =====================
    E("cave_dweller", "Relativistic Cave Dweller", 2400, 70, 32, 1150, 1150, 10,
      (225, 225), {ANY: 1},
      "It solves the SAME problem you do. Whoever finishes first "
      "strikes. Whoever is wrong strikes themselves.",
      [MV("Time Dilation", 70, ANY, 10), MV("Length Contraction", 76, ANY, 11),
       MV("Simultaneity", 83, ANY, 12)],
      future="limits / relativity", special="duel",
      rare_drops=[("sp_quint", 0.01)], duel=True),

    E("tyranno", "Tyrannocculus Calculans", 2500, 73, 33, 860, 855, 10, (275, 250),
      {"limits": 6, "algebra": 2},
      "It computes a trajectory. The trajectory is you.",
      [MV("Rate of Change", 74, "limits", 9), MV("Tangent Bite", 79, "limits", 10)]),

    E("brachio", "Brachiosaurus Exponens", 2700, 72, 37, 900, 895, 10, (290, 275),
      {"exponential": 6, "seq": 2}, "It grows faster than you can plan for.",
      [MV("Doubling Step", 73, "exponential", 9),
       MV("Growth Curve", 78, "exponential", 10)]),

    E("nautilus", "Nautilus", 2400, 70, 39, 870, 865, 10, (225, 215),
      {"arith": 6, "chain": 2}, "A spiral that keeps its own proportions.",
      [MV("Golden Coil", 71, "arith", 12), MV("Chamber Seal", 76, "chain", 11)],
      force_choice=True),

    E("coelacanth", "Coelacanth", 2500, 73, 36, 900, 895, 10, (240, 200),
      {"arith": 4, "seq": 4}, "It has not needed to change. Not once.",
      [MV("Deep Lunge", 74, "arith", 12), MV("Old Current", 79, "seq", 11)],
      force_choice=True),

    # ===================== ACT VII =====================
    E("tribal_person", "Tribal Person", 2800, 74, 34, 930, 925, 10, (205, 225),
      {"logicprop": 4, "syllogism": 3}, "Counts in a base you have not met.",
      [MV("Tally Spear", 75, "logicprop", 11),
       MV("Rapid Count", 80, "syllogism", 12)]),

    E("tribal_phil", "Tribal Philosopher", 2950, 77, 36, 980, 975, 10, (210, 230),
      {"syllogism": 4, "statement": 3, "logicprop": 3},
      "Asks you a question you cannot un-hear.",
      [MV("First Principle", 78, "statement", 12),
       MV("Long Argument", 83, "syllogism", 13)]),

    E("log_gar", "Logarithmic Gar", 3100, 78, 35, 1010, 1005, 10, (255, 190),
      {"logarithm": 6, "exponential": 2}, "Every scale on it is one order smaller.",
      [MV("Base Change", 79, "logarithm", 11),
       MV("Decade Snap", 84, "logarithm", 12)]),

    E("seawise_hunter", "Seawise Hunter", 3250, 80, 36, 1040, 1035, 10, (215, 230),
      {"waves": 6, "estimate": 2}, "Reads the water faster than the water moves.",
      [MV("Harpoon Read", 81, "waves", 11), MV("Tide Judgement", 86, "waves", 12)]),

    E("bio_fish", "Bioluminous Fish", 3300, 79, 34, 1060, 1055, 10, (225, 185),
      {"waves": 4, "functions": 4, "exponential": 2},
      "It answers the water with light, and the water answers back.",
      [MV("Cold Flare", 80, "waves", 11), MV("Bloom Pulse", 85, "functions", 12)],
      future="waves and functions (LIVE)"),

    E("sailor", "Conniving Sailor", 3400, 82, 33, 1100, 1095, 10, (210, 235),
      {"probability": 5, "cards": 3, "estimate": 2},
      "Offers you a wager you are almost certain to win.",
      [MV("Loaded Odds", 83, "probability", 12), MV("Short Change", 88, "cards", 12),
       MV("Tall Tale", 93, "estimate", 11)],
      future="probability (LIVE)"),

    E("temple_guard", "Temple Guardian", 3500, 82, 42, 1090, 1085, 10, (245, 250),
      {"geometry": 5, "matrix": 3}, "It has guarded a door that no longer opens.",
      [MV("Pillar Fall", 83, "geometry", 12), MV("Old Oath", 88, "matrix", 12)]),

    E("small_levi", "Small Leviathan", 3800, 84, 40, 1150, 1145, 10, (280, 245),
      {"seq": 4, "matrix": 3, "geometry": 2},
      "Small only by the standards of its family.",
      [MV("Undertow", 85, "seq", 12), MV("Crush Depth", 90, "matrix", 12)]),

    E("abyss_levi", "Abyssal Leviathan", 6800, 96, 46, 3200, 3200, 10, (290, 290),
      {"arith": 1, "chain": 1, "seq": 1, "algebra": 1, "simul": 1, "matrix": 2,
       "absval": 1, "logicprop": 2, "statement": 1, "syllogism": 1,
       "settheory": 2, "complex": 1, "geometry": 2, "conic": 1, "waves": 2,
       "energy": 1, "functions": 1, "relations": 1, "exponential": 1,
       "logarithm": 1,
       "limits": 1, "rapid": 1, "volley": 1},
      "BOSS. The auditorium was built around it, not for it.",
      [MV("Sounding Call", 98, "waves", 12), MV("Abyssal Coil", 105, "matrix", 13),
       MV("Pressure Wave", 112, "settheory", 12)]),

    E("transformer", "Transformer", 4100, 87, 43, 1230, 1225, 10, (260, 260),
      {"matrix": 8, "simul": 2}, "It does not move you. It re-bases you.",
      [MV("Rotation", 88, "matrix", 13), MV("Shear", 93, "simul", 12),
       MV("Reflection", 99, "matrix", 14)]),

    E("vector_creature", "Vector's Formless Creature", 4300, 89, 41, 1280, 1275,
      10, (265, 235), {"matrix": 6, "absval": 2, "geometry": 2},
      "All magnitude, no agreed-upon shape.",
      [MV("Dot Lunge", 90, "absval", 12), MV("Cross Sweep", 96, "matrix", 14)]),

    # ===================== ACT VIII-IX =====================
    E("beach_jelly", "Beach Jellyfish", 4500, 88, 39, 1330, 1325, 10, (205, 225),
      {"functions": 6, "relations": 3, "flash": 2}, "Beautiful. Do not touch it.",
      [MV("Drift Sting", 89, "functions", 11), MV("Bloom", 95, "functions", 12)]),

    E("beach_sala", "Beach Salamander", 4700, 90, 41, 1380, 1375, 10, (230, 195),
      {"exponential": 6, "rapid": 2}, "Warm rock, cold intent.",
      [MV("Sun Dash", 91, "exponential", 11),
       MV("Tail Volley", 97, "exponential", 12)]),

    E("petty_thief", "Petty Thief", 4600, 89, 38, 1350, 1345, 10, (200, 225),
      {"limits": 6, "rapid": 2}, "Takes small things, quickly.",
      [MV("Snatch", 90, "limits", 12), MV("Pocket Dip", 96, "limits", 13)]),

    E("troublemaker", "Troublemaker", 4900, 92, 41, 1420, 1415, 10, (205, 230),
      {"byparts": 8}, "Starts things. Rarely finishes them.",
      [MV("Shove", 93, "byparts", 10), MV("Stir Up", 99, "byparts", 11)]),

    E("street_thug", "Street Thug", 5100, 94, 43, 1480, 1475, 10, (215, 235),
      {"limits": 6, "rapid": 2}, "No technique. Considerable commitment.",
      [MV("Haymaker", 95, "limits", 11), MV("Combination", 101, "limits", 12)]),

    E("street_gangster", "Street Gangster", 5600, 98, 46, 1620, 1615, 10,
      (225, 245), {"integral": 7, "calculus": 2},
      "Runs the block. Counts every coin on it.",
      [MV("Protection", 99, "integral", 11), MV("Crew Rush", 106, "integral", 12),
       MV("Last Word", 113, "calculus", 12)]),

    E("covert_ops", "Covert Ops. Personnel", 6000, 101, 47, 1740, 1735, 10,
      (215, 240), {"waves": 5, "probability": 4, "rapid": 1},
      "Nobody saw them arrive. Nobody will see them leave.",
      [MV("Signal Intercept", 102, "waves", 12),
       MV("Risk Assessment", 109, "probability", 11)]),

    E("party_tryhard", "Party Games Tryhard", 6200, 103, 45, 1800, 1795, 10,
      (210, 240), {"volley": 5, "probability": 4, "rapid": 2},
      "Takes the bar's trivia night extremely seriously.",
      [MV("Buzzer Mash", 104, "volley", 12),
       MV("Odds Call", 111, "probability", 11)]),

    E("blackjack_table", "Blackjack Table", 6600, 106, 52, 1900, 1895, 10,
      (275, 210), {"cards": 7, "probability": 2},
      "The house does not gamble. It waits.",
      [MV("Deal", 107, "cards", 11), MV("Hit or Stand", 114, "cards", 12)]),

    E("casino_cheater", "Casino Cheater", 7200, 111, 50, 2100, 2095, 10,
      (225, 245), {"cards": 6, "probability": 4},
      "Counts better than you. That is the problem.",
      [MV("Marked Deck", 112, "cards", 13),
       MV("Second Deal", 119, "probability", 13),
       MV("Count the Shoe", 127, "cards", 14)]),

    E("game_console", "Game Console", 10, 4, 0, 2, 2, 1, (240, 190),
      {"arith": 1}, "SPECIAL. Set your own rules and drill against it.",
      [MV("Buzz", 4, "arith", 1)], special="practice_target"),
]}


# ================================================================
#  ZONES  —  enemies roam within an act instead of being pinned
#  A nested list is a pair that always appears TOGETHER on screen.
# ================================================================
ZONES = {
    "grove":   ("Grove and Belfry",
                ["slime_pi", "abacus_bat", "calc_slime"]),
    "hollow":  ("Hollows and Stair",
                ["glyph_hound", "prime_wisp", "sum_serpent", "sequent",
                 "calc_slime"]),
    "town":    ("Town and Gate",
                ["sequent", "golem_x", "mirror_shade", "echo_wraith",
                 "twin_root"]),
    "vault":   ("Vault and Court",
                ["matrix_weaver", "quartz_sentry", "sophist", "paradox"]),
    "dunes":   ("Dunes and Athenaeum",
                ["chrono_moth", "mirage_fox", "paradox", "mirror_shade"]),
    "void":    ("The Null Space",
                ["equilibrium", "paradox", "matrix_weaver"]),
    "riemann": ("Mt. Riemann",
                ["illusory_goat", "complex_bird", "ice_spirit"]),
    "ruins":   ("Ancient City Ruins",
                ["ice_spirit", "circ_slime", "ellip_slime", "para_slime",
                 "hyper_slime", "achro_human", "div_chloro", "synth_gymno"]),
    "desert":  ("The Desert Quarter",
                ["sand_eagle", "sand_worm", "hyper_slime"]),
    "sector":  ("The Railway Sectors",
                ["boole_pede", ["forall", "forsome"], "rune_cat",
                 "achro_human"]),
    "temple":  ("The Temple of Set",
                ["rune_cat", ["getter", "setter"], "set_guard"]),
    "colour":  ("Glass, Silence and Colour",
                ["ghost_bird", "phantom_human", "void_scallop", "achro_human",
                 "light_stinger"]),
    "constr":  ("The Constructs",
                ["geo_small", "geo_large", "light_stinger", "void_scallop"]),
    "fossil":  ("Deep Time",
                ["tyranno", "brachio", "nautilus", "coelacanth"]),
    "shore":   ("Ancient Shores",
                ["nautilus", "coelacanth", "log_gar", "bio_fish"]),
    "islands": ("The Marchinbar Islands",
                ["tribal_person", "tribal_phil", "sailor", "seawise_hunter"]),
    "sea":     ("The Open Sea",
                ["log_gar", "seawise_hunter", "sailor", "bio_fish",
                 "small_levi"]),
    "usea":    ("The Undersea Temple",
                ["temple_guard", "small_levi", "log_gar"]),
    "distort": ("The Sea of Distortion",
                ["transformer", "vector_creature", "small_levi"]),
    "sparkle": ("The Sparkling Coast",
                ["bio_fish", "beach_jelly", "sailor", "beach_sala"]),
    "coast":   ("The Trinity Coast",
                ["beach_jelly", "beach_sala", "coelacanth", "bio_fish"]),
    "street":  ("The Seaside Streets",
                ["street_thug", "street_gangster", "petty_thief",
                 "troublemaker"]),
    "hotel":   ("The Seaside Hotel",
                ["covert_ops", "party_tryhard", "troublemaker",
                 "street_gangster"]),
    "casino":  ("The Casino Floor",
                ["blackjack_table", "casino_cheater", "covert_ops"]),
}


def zone_label(key):
    z = ZONES.get(key)
    return z[0] if z else "Unknown"


def zone_pool(key):
    z = ZONES.get(key)
    return list(z[1]) if z else []


# ================================================================
#  STAGES
# ================================================================
def S(id, name, unlock, rec, desc, enemies, skills, drops, special=None,
      zone=None, boss=None, waves=2):
    return dict(id=id, name=name, unlock=unlock, rec_level=rec, bg="bg_" + id,
                desc=desc, enemies=enemies, skills=skills, drops=drops,
                special=special, zone=zone, boss=boss, waves=waves)


STAGES = [
    S("gamebar_night", "Seaside Hotel (Game Bar, Night)", 0, 1,
      "PRACTICE. Choose any question type, a difficulty from 1 to 20, the "
      "question count and the clock, then drill the Game Console.",
      ["game_console"], ["arith"], [], special="practice"),

    # ---------------- ACT I ----------------
    S("grove", "Natural Grove", 0, 1,
      "Gentle sums under quiet trees. A place to find your rhythm.",
      ["slime_pi"], ["arith", "volley"], ["penny", "prob"],
      zone="grove", waves=1),
    S("belfry", "Abacus Belfry", 1, 2,
      "Clicking beads in the dark. Two foes, back to back.",
      ["slime_pi", "abacus_bat"], ["arith", "chain", "flash"],
      ["marchin", "vector"], zone="grove", waves=2),
    S("warrens", "Tally Warrens", 2, 3,
      "Everything here moves before you finish thinking.",
      ["calc_slime", "abacus_bat"], ["rapid", "volley", "compare"],
      ["prob", "chroma"], zone="grove", waves=2),
    S("hollow", "Prime Hollows", 4, 4,
      "Indivisible things drift between the stones.",
      ["glyph_hound", "prime_wisp"], ["logic", "pattern", "compare"],
      ["nimrud", "penny"], zone="hollow", waves=2),
    S("spiral", "Spiraling Staircase", 6, 5,
      "Every step follows a rule. Find it before the stair finds you.",
      ["sum_serpent", "sequent"], ["seq", "chain"], ["vector", "star"],
      zone="hollow", waves=2),
    S("towncenter", "Town Center", 8, 6,
      "Traders, notice boards, and a great deal of unresolved algebra.",
      ["sequent", "golem_x"], ["algebra", "chain"], ["achro", "marchin"],
      zone="town", waves=2),
    S("townmarket", "Town Market", 10, 7,
      "Everything is priced in absolutes. Nobody haggles down.",
      ["mirror_shade", "echo_wraith"], ["absval", "flash"], ["winni", "chroma"],
      zone="town", waves=2),
    S("citygate", "City Gate", 13, 8,
      "Two gatekeepers, two conditions. Satisfy both or turn back.",
      ["twin_root", "golem_x"], ["simul", "algebra"], ["vector", "principia"],
      zone="town", waves=3),
    S("vault", "Lattice Vault", 16, 9,
      "Rows and columns, sealed for a reason.",
      ["matrix_weaver", "quartz_sentry"], ["matrix", "geometry"],
      ["achro", "anti"], zone="vault", waves=2),
    S("court", "The Sophist's Court", 19, 11,
      "Arguments that sound correct. Most of them are not.",
      ["sophist", "paradox"], ["truth", "logicprop", "syllogism"],
      ["principia", "magic"], zone="vault", waves=2),
    S("dunes", "Mirage Dunes", 22, 12,
      "Trust your gut. Precision will simply be too slow out here.",
      ["chrono_moth", "mirage_fox"], ["estimate", "rapid", "volley"],
      ["prob", "star"], zone="dunes", waves=2),
    S("athenaeum", "The Athenaeum", 26, 14,
      "BOSS - Archon of Proof. Everything you have learned, at once.",
      ["paradox", "archon"], ["algebra", "seq", "syllogism", "simul"],
      ["magic", "nimrud", "principia"], zone="dunes", boss="archon", waves=2),
    S("void", "The Null Space", 32, 17,
      "Null waits here. Beating it does not end anything - it opens the road.",
      ["equilibrium", "null"], ["simul", "matrix", "rapid", "truth"],
      ["anti", "winni", "star", "achro"], zone="void", boss="null", waves=2),

    # ---------------- ACT II ----------------
    S("riemann_base", "Mt. Riemann Base", 35, 18,
      "The road past Null climbs. Thin air, thinner certainty.",
      ["illusory_goat", "complex_bird"], ["geometry", "complex"],
      ["star", "achro"], zone="riemann", waves=2),
    S("riemann_summit", "Mt. Riemann Summit", 38, 19,
      "From up here every surface has more than one sheet.",
      ["complex_bird", "ice_spirit"], ["complex", "absval"], ["star", "nimrud"],
      zone="riemann", waves=3),

    # ---------------- ACT III ----------------
    S("ruins_boreal", "Ancient City Ruins (Boreal)", 41, 20,
      "Frozen colonnades. The geometry here survived the cold.",
      ["ice_spirit", "circ_slime"], ["complex", "conic"], ["anti", "winni"],
      zone="ruins", waves=2),
    S("ruins_temperate", "Ancient City Ruins (Temperate)", 44, 21,
      "Grass through flagstones. The friendliest quarter of a dead city.",
      ["ellip_slime", "achro_human"], ["conic", "logicprop"],
      ["anti", "principia"], zone="ruins", waves=2),
    S("ruins_jungle", "Ancient City Ruins (Jungle)", 47, 22,
      "The plants took this district back and improved on it.",
      ["div_chloro", "synth_gymno", "para_slime"],
      ["logicprop", "moles", "conic"], ["chroma", "prob"],
      zone="ruins", waves=3),
    S("ruins_desert", "Ancient City Ruins (Desert)", 50, 23,
      "Heat, sand, and things that understand force better than you do.",
      ["sand_eagle", "sand_worm"], ["energy"], ["achro", "vector"],
      zone="desert", waves=2),
    S("outskirts", "Ancient City Outskirts", 53, 24,
      "Where the grid finally gives up and becomes wilderness.",
      ["hyper_slime", "boole_pede"], ["conic", "logicprop"], ["anti", "magic"],
      zone="sector", waves=2),
    S("sector37", "Sector 37 Railway Station", 56, 25,
      "Departure boards still listing trains that no longer run.",
      ["boole_pede", ["forall", "forsome"]], ["logicprop", "statement"],
      ["vector", "achro"], zone="sector", waves=2),
    S("sector42", "Sector 42 Railway Station", 59, 26,
      "The end of the line, and the answer to nothing in particular.",
      [["forall", "forsome"], "rune_cat"], ["statement", "syllogism"],
      ["vector", "marchin"], zone="sector", waves=3),

    # ---------------- ACT IV ----------------
    S("set_entrance", "Temple of Set Entrance", 62, 27,
      "You either belong inside or you do not. It will decide.",
      ["rune_cat", ["getter", "setter"]], ["settheory"], ["magic", "principia"],
      zone="temple", waves=2),
    S("set_halls", "Temple of Set Hallways", 65, 28,
      "Corridors that intersect, unite, and occasionally exclude.",
      [["getter", "setter"], "set_guard"], ["settheory", "statement"],
      ["magic", "principia"], zone="temple", waves=3),
    S("set_grand", "Temple of Set Grand Hall", 68, 30,
      "BOSS - The Fury of Set. Every element it ever rejected, at once.",
      ["set_guard", "set_fury"], ["settheory", "statement", "logicprop"],
      ["magic", "principia", "star"], zone="temple", boss="set_fury", waves=2),

    # ---------------- ACT V ----------------
    S("glasswood", "Forest of Glass and Sand", 72, 31,
      "Trees that refract. Ground that was a window once.",
      ["ghost_bird", "sand_worm"], ["matrix", "energy"], ["nimrud", "chroma"],
      zone="colour", waves=2),
    S("soundless", "Soundless Plains", 75, 32,
      "Open grassland with no sound in it whatsoever.",
      ["ghost_bird", "void_scallop"], ["matrix", "settheory"],
      ["winni", "prob"], zone="colour", waves=2),
    S("achroplains", "Achromatic Plains", 78, 33,
      "Colour drains out of the horizon and does not come back.",
      ["phantom_human", "void_scallop"], ["matrix", "settheory"],
      ["achro", "winni"], zone="colour", waves=3),
    S("parthenon", "Monochromatic Parthenon", 82, 35,
      "BOSS - Void Worm. A perfect building in exactly one shade.",
      ["phantom_human", "void_worm"], ["matrix", "logarithm", "arith"],
      ["achro", "chroma", "winni"], zone="colour", boss="void_worm", waves=2),
    S("distortfield", "Field of Distorted Light", 86, 36,
      "Light arrives late, bent, and slightly wrong.",
      ["light_stinger", "geo_small"], ["waves", "geometry"],
      ["chroma", "nimrud"], zone="constr", waves=2),
    S("constructs", "The Great Geometric Constructs", 90, 37,
      "Shapes the size of cathedrals, still holding their proofs.",
      ["geo_small", "geo_large"], ["geometry", "conic"], ["vector", "achro"],
      zone="constr", waves=3),

    # ---------------- ACT VI ----------------
    S("glowcave", "Glowing Cave", 94, 38,
      "One dweller, and it does not take turns. You both face the same "
      "problem, and the faster answer lands the blow.",
      ["cave_dweller"], ["limits", "geometry", "arith"], ["star", "chroma"],
      waves=1),
    S("fossiljungle", "Jungle of Living Fossils", 98, 39,
      "Nothing here went extinct. Nobody told them to.",
      ["tyranno", "brachio"], ["limits", "exponential"], ["prob", "magic"],
      zone="fossil", waves=2),
    S("prehistoric", "Prehistoric Seaside", 102, 40,
      "An older ocean, still patiently spiralling.",
      ["nautilus", "coelacanth"], ["arith", "seq"], ["penny", "winni", "pearl"],
      zone="shore", waves=2),

    # ---------------- ACT VII ----------------
    S("marchinbar", "Marchinbar Islands", 106, 41,
      "Where the coins come from. Nobody spends them here.",
      ["tribal_person", "tribal_phil"], ["logicprop", "statement"],
      ["marchin", "penny"], zone="islands", waves=2),
    S("calmsea", "Calm Sea", 110, 42,
      "Flat water. The hunting is excellent, in both directions.",
      ["log_gar", "seawise_hunter"], ["logarithm", "waves"],
      ["penny", "prob", "pearl"], zone="sea", waves=2),
    S("usea_entrance", "Undersea Temple Entrance", 114, 43,
      "A doorway that has been underwater for a very long time.",
      ["temple_guard", "log_gar"], ["geometry", "logarithm"],
      ["anti", "marchin"], zone="usea", waves=2),
    S("usea_waterways", "Undersea Temple Waterways", 118, 44,
      "Channels cut for water that was meant to obey.",
      ["temple_guard", "small_levi"], ["geometry", "seq"], ["anti", "winni"],
      zone="usea", waves=3),
    S("usea_grand", "Undersea Temple Grand Auditorium", 122, 46,
      "BOSS - Abyssal Leviathan. The room was built around it.",
      ["small_levi", "abyss_levi"], ["waves", "settheory", "matrix"],
      ["anti", "star", "principia"], zone="usea", boss="abyss_levi", waves=2),
    S("distortsea", "Sea of Distortion", 127, 47,
      "Every wave here is a transformation of the last one.",
      ["transformer", "vector_creature"], ["matrix", "simul", "absval"],
      ["prob", "vector", "noct"], zone="distort", waves=2),
    S("trinity", "Trinity Isles", 132, 48,
      "Three islands, and something drifting between them.",
      ["transformer", "beach_jelly"], ["matrix", "functions", "relations"],
      ["principia", "magic", "vector"], zone="distort", waves=2),
    S("sparkleseaside", "Sparkling Seaside", 135, 48,
      "The water itself answers when you disturb it. Nobody sleeps here.",
      ["bio_fish", "sailor"], ["waves", "functions", "probability"],
      ["pearl", "noct", "penny"], zone="sparkle", waves=3),
    S("trinityseaside", "Trinity Seaside", 139, 49,
      "The tide comes in. It has always been coming in.",
      ["coelacanth", "beach_jelly", "beach_sala"],
      ["arith", "functions", "relations", "exponential"],
      ["star", "nimrud", "noct"],
      zone="coast", waves=3),

    # ---------------- ACT VIII-IX ----------------
    S("beachmarket", "Beach Market", 144, 50,
      "Stalls, salt air, and somebody collecting from every one of them.",
      ["street_thug", "street_gangster"], ["limits", "integral"],
      ["penny", "marchin", "chroma"], zone="street", waves=2),
    S("seasidecity", "Seaside City", 150, 52,
      "The block runs on small crimes and very fast arithmetic.",
      ["troublemaker", "petty_thief"], ["byparts", "limits"],
      ["marchin", "penny", "achro"], zone="street", waves=3),
    S("seasidemall", "Seaside Mall", 155, 54,
      "Four floors of retail, and at least one person who does not shop.",
      ["troublemaker", "covert_ops"], ["byparts", "waves", "probability"],
      ["chroma", "marchin", "star"], zone="hotel", waves=2),
    S("gamebar", "Seaside Hotel (Game Bar)", 159, 56,
      "Trivia night. The stakes are higher than the prize suggests.",
      ["party_tryhard", "covert_ops"], ["volley", "probability", "waves"],
      ["prob", "magic", "penny"], zone="hotel", waves=3),
    S("casino", "Seaside Hotel (Casino)", 162, 58,
      "The current end of the road. The house has already counted the deck.",
      ["blackjack_table", "casino_cheater"], ["cards", "probability"],
      ["prob", "marchin", "star", "magic"], zone="casino",
      boss="casino_cheater", waves=3),
]


def make(enemy_id):
    return Enemy(ENEMY_DATA[enemy_id])


def stage_by_id(sid):
    for s in STAGES:
        if s["id"] == sid:
            return s
    return None


def stage_index(sid):
    for i, s in enumerate(STAGES):
        if s["id"] == sid:
            return i
    return 0


def real_stages():
    return [s for s in STAGES if not s.get("special")]


def prev_stage_id(sid):
    real = real_stages()
    for i, s in enumerate(real):
        if s["id"] == sid:
            return real[i - 1]["id"] if i > 0 else None
    return None


def build_waves(stage, rng=None):
    """
    Returns a list of wave entries. Each entry is an enemy id or a
    two-id list (a pair that appears together). Bosses are always last.
    """
    rng = rng or random
    boss = stage.get("boss")
    n = max(1, int(stage.get("waves", 2)))
    pool = zone_pool(stage.get("zone"))
    out = []
    if pool:
        k = n - (1 if boss else 0)
        if k > 0:
            if k <= len(pool):
                picks = rng.sample(pool, k)
            else:
                picks = [rng.choice(pool) for _ in range(k)]
            rng.shuffle(picks)
            out.extend(picks)
    else:
        src = list(stage.get("enemies", []))
        if boss and src and src[-1] == boss:
            src = src[:-1]
        out.extend(src)
    if boss:
        out.append(boss)
    if not out:
        out = list(stage.get("enemies", ["slime_pi"]))
    return out


def wave_label(entry):
    if isinstance(entry, (list, tuple)):
        return " & ".join(ENEMY_DATA[e]["name"] for e in entry)
    return ENEMY_DATA[entry]["name"]


def roster_label(stage):
    """Short human description of who might turn up."""
    if stage.get("special"):
        return wave_label(stage["enemies"][0])
    z = stage.get("zone")
    boss = stage.get("boss")
    if z:
        txt = "%s  (roaming)" % zone_label(z)
        if boss:
            txt += "   >   %s" % ENEMY_DATA[boss]["name"]
        return txt
    return "  >  ".join(wave_label(e) for e in stage["enemies"])


def roster_detail(stage):
    """Full list of who can appear, for the stage detail panel."""
    if stage.get("special"):
        return wave_label(stage["enemies"][0])
    z = stage.get("zone")
    names = []
    if z:
        for e in zone_pool(z):
            names.append(wave_label(e))
    else:
        for e in stage.get("enemies", []):
            names.append(wave_label(e))
    boss = stage.get("boss")
    if boss:
        bn = ENEMY_DATA[boss]["name"]
        names = [n for n in names if n != bn] + ["%s (boss)" % bn]
    return ",  ".join(names)