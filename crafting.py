# ============================================================
# crafting.py  --  FULL REPLACEMENT  (v4.3)
# ============================================================
import materials as M

UPGRADE_GOLD = {1: 15, 2: 40, 3: 110}
UPGRADE_QTY = 3

CATEGORIES = [("upgrade", "Upgrades"), ("special", "Special"),
              ("weapon", "Weapons"), ("gear", "Gear"),
              ("accessory", "Accessories"), ("consumable", "Potions")]


def _R(rid, cat, out, qty, gold, need, note="", unlock=None):
    return dict(id=rid, cat=cat, out=out, qty=qty, gold=gold, need=need,
                note=note, unlock=unlock)


RECIPES = []

# ---------- 36 material upgrade chains ----------
for _fam, (_label, _chain) in M.FAMILIES.items():
    for _t in range(1, 4):
        RECIPES.append(_R(
            "up_%s_%d" % (_fam, _t), "upgrade", _chain[_t], 1,
            UPGRADE_GOLD[_t], {_chain[_t - 1]: UPGRADE_QTY},
            note="%s  -  tier %d into tier %d" % (_label, _t, _t + 1)))

# ---------- special material fusions ----------
RECIPES += [
    _R("sp_alloy", "special", "sp_alloy", 1, 600,
       {"ach_4": 2, "chr_4": 2, "win_4": 1},
       note="Colourless strength wedded to pure colour."),
    _R("sp_state", "special", "sp_state", 1, 600,
       {"prob_4": 3, "vec_4": 1, "star_4": 1},
       note="Hold every outcome open at once."),
    _R("sp_volumes", "special", "sp_volumes", 1, 600,
       {"mag_4": 3, "prin_4": 1},
       note="Three tomes bound into one teaching."),
    _R("sp_lens", "special", "sp_lens", 1, 600,
       {"nim_4": 2, "anti_4": 1, "penny_4": 1},
       note="Ancient optics, ancient gearwork, one focus."),
    _R("sp_helios", "special", "sp_helios", 1, 2000,
       {"star_4": 7, "chr_4": 7, "ach_4": 1},
       note="Seven stars and seven colours, wrung into one drop."),
    _R("sp_horus", "special", "sp_horus", 1, 8000,
       {"sp_helios": 3, "ach_4": 10, "vec_4": 3},
       note="An eye assembled. Not yet awake."),
    _R("sp_demonic", "special", "sp_demonic", 1, 8000,
       {"sp_helios": 1, "chr_4": 10, "ach_4": 10, "star_4": 10},
       note="..."),
    _R("sp_seamemory", "special", "sp_seamemory", 1, 7000,
       {"noct_4": 3, "pearl_4": 3, "penny_4": 3, "chr_4": 1},
       note="Light, nacre and old copper, folded into one tide."),
    _R("sp_worldessence", "special", "sp_worldessence", 1, 14000,
       {"sp_helios": 1, "sp_seamemory": 1, "chr_4": 4, "ach_4": 5,
        "star_4": 10},
       note="..."),
]

# ---------- crafted WEAPONS ----------
RECIPES += [
    _R("cw_set3d", "weapon", "set3d", 1, 2400,
       {"mag_2": 5, "vec_2": 4}, note="Fold the set once more than it allows."),
    _R("cw_taker", "weapon", "taker", 1, 3300,
       {"ach_3": 4, "nim_3": 3, "win_3": 2}, note="Silence, machined in."),
    _R("cw_voidmand", "weapon", "voidmand", 1, 4000,
       {"ach_3": 5, "chr_3": 4}, note="Harvested from the borer itself."),
    _R("cw_geoconstruct", "weapon", "geoconstruct", 1, 5200,
       {"vec_3": 5, "win_3": 4, "anti_3": 2}, note="It assembles its own proof."),
    _R("cw_cosmicmand", "weapon", "cosmicmand", 1, 5600,
       {"ach_4": 2, "chr_4": 2, "win_3": 4}, note="They close on colour."),
    _R("cw_nautilusshell", "weapon", "nautilusshell", 1, 5600,
       {"penny_3": 5, "star_3": 3, "prob_3": 3},
       note="Every chamber fires in sequence."),
    _R("cw_fishspear", "weapon", "fishspear", 1, 6400,
       {"penny_4": 1, "win_3": 5, "prob_3": 3},
       note="It already knows where the target will be."),
    _R("cw_scourge", "weapon", "scourge", 1, 8200,
       {"anti_4": 2, "win_4": 2, "star_4": 1},
       note="A lance long enough to reach the bottom."),
    _R("cw_dimgripper", "weapon", "dimgripper", 1, 8600,
       {"vec_4": 2, "prob_4": 2, "nim_4": 1},
       note="Grips the space, not the thing."),
    _R("cw_axiomedge", "weapon", "axiomedge", 1, 13000,
       {"prin_4": 3, "mag_4": 2, "nim_4": 2}, note="Self-evident. Unanswerable."),
    _R("cw_polished_ar", "weapon", "polished_ar", 1, 14000,
       {"sp_alloy": 1, "march_4": 4, "ach_4": 4, "vec_4": 2},
       note="Reworked in superalloy."),
    _R("cw_polyblade", "weapon", "polyblade", 1, 16000,
       {"sp_alloy": 1, "ach_4": 2, "march_4": 1},
       note="It shines brightly in the dark."),
]

# ---------- crafted GEAR ----------
RECIPES += [
    _R("cg_slimegel", "gear", "slimegel", 1, 60,
       {"prob_1": 4, "chr_1": 2}, note="Set the gel, then wear it."),
    _R("cg_gatekeeper", "gear", "gatekeeper", 1, 180,
       {"ach_1": 4, "vec_1": 3}, note="Standard issue at the gate."),
    _R("cg_ancientengineer", "gear", "ancientengineer", 1, 900,
       {"anti_2": 4, "vec_2": 2}, note="It knows where things break."),
    _R("cg_railofficer", "gear", "railofficer", 1, 1400,
       {"vec_2": 5, "ach_2": 3, "march_2": 2}, note="Braid the cuffs yourself."),
    _R("cg_setguardian", "gear", "setguardian", 1, 2200,
       {"mag_2": 4, "prin_2": 4, "ach_2": 2}, note="Temple plate, re-forged."),
    _R("cg_brilliantset", "gear", "brilliantset", 1, 2800,
       {"mag_3": 3, "prin_3": 2, "star_2": 2}, note="Cut for the never-excluded."),
    _R("cg_colorlesssheets", "gear", "colorlesssheets", 1, 3200,
       {"ach_3": 4, "win_3": 2}, note="Drained of hue on purpose."),
    _R("cg_glimmering", "gear", "glimmering", 1, 4000,
       {"star_3": 4, "chr_3": 3, "nim_3": 2},
       note="One of the lightest clothing there is."),
    _R("cg_cosmicscales", "gear", "cosmicscales", 1, 4200,
       {"ach_3": 5, "chr_3": 3, "win_3": 2}, note="Each plate ate something."),
    _R("cg_isostone", "gear", "isostone", 1, 4400,
       {"win_3": 5, "ach_3": 3}, note="Identical from every angle."),
    _R("cg_dragonbone", "gear", "dragonbone", 1, 4600,
       {"prob_3": 4, "mag_3": 3}, note="From something still not extinct."),
    _R("cg_tropicalsuit", "gear", "tropicalsuit", 1, 4800,
       {"penny_3": 4, "prob_3": 3}, note="Improvised, then perfected."),
    _R("cg_seahunter", "gear", "seahunter", 1, 5000,
       {"penny_3": 5, "win_3": 3}, note="Scaled better than the prey was."),
    _R("cg_smallleviscale", "gear", "smallleviscale", 1, 5400,
       {"anti_3": 5, "win_3": 4}, note="Small, by family standards."),
    _R("cg_trinityswim", "gear", "trinityswim", 1, 6000,
       {"prin_3": 4, "mag_3": 4, "star_3": 2}, note="Three islands, one cut."),
    _R("cg_illudinggear", "gear", "illudinggear", 1, 6400,
       {"prob_4": 2, "vec_4": 1, "chr_3": 4}, note="You were never there."),
    _R("cg_casual2", "gear", "casual2", 1, 6600,
       {"march_3": 5, "penny_3": 5, "chr_3": 3}, note="The second draft."),
    _R("cg_leviscale", "gear", "leviscale", 1, 6800,
       {"anti_4": 2, "win_4": 2, "star_3": 4}, note="Door-sized plating."),
    _R("cg_probcloak", "gear", "probcloak", 1, 11000,
       {"sp_state": 1, "prob_4": 2, "win_4": 1},
       note="Damage becomes unlikely."),
    _R("cg_fineblacksuit", "gear", "fineblacksuit", 1, 12000,
       {"sp_alloy": 1, "ach_4": 4, "march_4": 3, "nim_4": 2},
       note="The room adjusts to you."),
    _R("cg_cleanwhiteshirt", "gear", "cleanwhiteshirt", 1, 12000,
       {"sp_state": 1, "chr_4": 4, "star_4": 3, "prin_4": 2},
       note="Nothing has ever touched it."),
]

# ---------- crafted ACCESSORIES ----------
RECIPES += [
    _R("ca_cantorrelic", "accessory", "cantorrelic", 1, 3000,
       {"mag_3": 4, "prin_3": 4}, note="There is always more of it."),
    _R("ca_voidessence", "accessory", "voidessence", 1, 5400,
       {"ach_4": 1, "chr_4": 1, "win_4": 1}, note="Bottled appetite."),
    _R("ca_cosmiceye", "accessory", "cosmiceye", 1, 5800,
       {"nim_4": 2, "star_4": 1, "prob_4": 1}, note="It finds the seam."),
    _R("ca_ancientdna", "accessory", "ancientdna", 1, 6200,
       {"prob_4": 2, "mag_4": 2, "prin_4": 1}, note="Never needed revising."),
    _R("ca_markedpenny", "accessory", "markedpenny", 1, 6600,
       {"penny_4": 3, "march_4": 2}, note="Its owner always got it back."),
    _R("ca_levianchor", "accessory", "levianchor", 1, 7400,
       {"anti_4": 3, "win_4": 3}, note="It held something enormous."),
    _R("ca_islandrecollect", "accessory", "islandrecollect", 1, 7800,
       {"march_4": 3, "penny_4": 2, "prin_4": 2},
       note="Three islands at once."),
    _R("ca_timetraveler", "accessory", "timetraveler", 1, 9000,
       {"vec_4" : 1 ,"anti_4": 3, "star_4": 3, "nim_4": 2},
       note="The pendant that shifts time.",
       unlock="glowcave"),
    _R("ca_mindlens", "accessory", "mindlens", 1, 9000,
       {"sp_lens": 1, "nim_3": 3, "star_4": 1},
       note="See the answer before you finish reading."),
    _R("ca_tomecharm", "accessory", "tomecharm", 1, 9000,
       {"sp_volumes": 1, "mag_3": 3, "prin_3": 2},
       note="Learning accelerates sharply."),
    _R("ca_superalloyjoker", "accessory", "superalloyjoker", 1, 15000,
       {"sp_alloy": 2, "prob_4": 5, "nim_4": 3},
       note="Counts as whatever the moment requires."),
    _R("ca_eyeofhorus", "accessory", "eyeofhorus", 1, 111111,
       {"sp_horus": 1, "sp_lens": 2, "sp_state": 100},
       note="..."),
    _R("ca_firstone", "accessory", "firstone", 1, 373737,
       {"sp_demonic": 3, "sp_quint": 1, "sp_volumes": 3, "sp_state": 100},
       note="..."),
    _R("ca_shootingstar", "accessory", "shootingstar", 1, 595959,
           {"sp_quint": 1, "sp_alloy": 17, "sp_lens": 12, "sp_volumes": 12, "sp_state": 5,
            "noct_4": 3, "pearl_4": 3,
            "star_4": 5, "penny_4": 3, "march_4": 3, "anti_4": 3, "prin_4": 3,
            "prob_4": 3, "vec_4": 3, "ach_4": 3, "chr_4": 3, "win_4": 3,
            "mag_4": 3, "nim_4": 3},
           note="The Culmination of all things up until now."),
]

# ---------- crafted CONSUMABLES ----------
RECIPES += [
    _R("cc_hourglass", "consumable", "hourglass", 2, 10,
       {"vec_1": 2, "prob_1": 1}, note="Cheap time, from spare scaling."),
    _R("cc_ward", "consumable", "ward", 2, 10,
       {"ach_1": 2, "win_1": 1}, note="Stone and dull metal make a shield."),
    _R("cc_chalk", "consumable", "chalk", 2, 12,
       {"chr_1": 2, "mag_1": 1}, note="Pigment plus a half-remembered trick."),
    _R("cc_elixir", "consumable", "elixir_l", 2, 14,
       {"star_1": 2, "penny_1": 1}, note="Bottled starlight, tastes of copper."),
    _R("cc_dropt", "consumable", "tonic_drop", 1, 120,
       {"prob_2": 3, "march_2": 2}, note="Luck, decanted."),
]


def by_cat(cat):
    return [r for r in RECIPES if cat == "all" or r["cat"] == cat]


def get(rid):
    for r in RECIPES:
        if r["id"] == rid:
            return r
    return None


def is_unlocked(records, r):
    u = r.get("unlock")
    if not u:
        return True
    return records.clears.get(u, 0) > 0


def can_craft(player, r):
    if player.gold < r["gold"]:
        return False
    for mid, q in r["need"].items():
        if player.count(mid) < q:
            return False
    return True


def max_batch(player, r):
    n = (player.gold // r["gold"]) if r["gold"] else 999
    for mid, q in r["need"].items():
        n = min(n, player.count(mid) // q)
    return int(max(0, n))


def do_craft(player, r):
    if not can_craft(player, r):
        return False
    player.gold -= r["gold"]
    for mid, q in r["need"].items():
        player.remove_item(mid, q)
    player.add_item(r["out"], r["qty"])
    return True