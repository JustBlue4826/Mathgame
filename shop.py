# ============================================================
# shop.py  --  item / weapon / armour database
# ============================================================
ITEMS = {
    # ---- consumables ----
    "elixir_s": {"name": "Small Elixir", "type": "consumable", "price": 14,
                 "desc": "Restore 14 HP.", "heal": 14, "icon": "elixir_s"},
    "elixir_l": {"name": "Large Elixir", "type": "consumable", "price": 34,
                 "desc": "Restore 40 HP.", "heal": 40, "icon": "elixir_l"},
    "hourglass": {"name": "Hourglass", "type": "consumable", "price": 22,
                  "desc": "+4 seconds on your next 3 problems.",
                  "effect": "time", "amount": 4.0, "charges": 3, "icon": "hourglass"},
    "chalk": {"name": "Lucky Chalk", "type": "consumable", "price": 26,
              "desc": "Next correct answer deals double damage.",
              "effect": "power", "icon": "chalk"},
    "eraser": {"name": "Eraser", "type": "consumable", "price": 30,
               "desc": "Auto-solve one problem perfectly.",
               "effect": "skip", "icon": "eraser"},
    "ward": {"name": "Paper Ward", "type": "consumable", "price": 20,
             "desc": "Block the next incoming hit entirely.",
             "effect": "shield", "icon": "ward"},
    # ---- weapons (atk) ----
    "pencil":   {"name": "Worn Pencil", "type": "weapon", "price": 0,
                 "desc": "Where everyone starts.", "atk": 0, "icon": "pencil"},
    "compass":  {"name": "Brass Compass", "type": "weapon", "price": 55,
                 "desc": "+4 ATK.", "atk": 4, "icon": "compass"},
    "ruler":    {"name": "Steel Ruler", "type": "weapon", "price": 120,
                 "desc": "+9 ATK.", "atk": 9, "icon": "ruler"},
    "abacus":   {"name": "Ivory Abacus", "type": "weapon", "price": 240,
                 "desc": "+16 ATK.", "atk": 16, "icon": "abacus"},
    # ---- armour (def) ----
    "hoodie":   {"name": "Old Hoodie", "type": "armor", "price": 0,
                 "desc": "Comfy. Barely armour.", "dfn": 0, "icon": "hoodie"},
    "labcoat":  {"name": "Lab Coat", "type": "armor", "price": 60,
                 "desc": "+3 DEF.", "dfn": 3, "icon": "labcoat"},
    "aegis":    {"name": "Theorem Aegis", "type": "armor", "price": 150,
                 "desc": "+7 DEF.", "dfn": 7, "icon": "aegis"},
    "mantle":   {"name": "Axiom Mantle", "type": "armor", "price": 280,
                 "desc": "+12 DEF.", "dfn": 12, "icon": "mantle"},
}

SHOP_STOCK = ["elixir_s", "elixir_l", "hourglass", "chalk", "eraser", "ward",
              "compass", "ruler", "abacus", "labcoat", "aegis", "mantle"]