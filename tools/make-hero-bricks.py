#!/usr/bin/env python3
"""Generate the piece layout for the homepage hero.

Baked into assets/js/hero.js rather than computed in the browser, so the bridge is
identical every time and there is no layout maths at runtime.

    python3 tools/make-hero-bricks.py > bricks.js

Design rules, in order of importance:

1.  The pieces must obviously NOT all be the same. A wall of identical bricks looks
    like something you could throw together; what makes a real set daunting is the
    variety - eight-stud bricks next to plates next to tiles next to 1x1 pieces the
    size of a grain of rice. So every row is a run of mixed widths and element types.
2.  The scatter is gentle. "This is made of small things", not "this exploded".
    Every piece stays inside the frame.
"""
import json, math, random, sys

random.seed(31)

W, H  = 1200, 520
U     = 12                 # one stud
BRICK, PLATE = 12, 6       # element heights
CX, CY = W/2, 300

DARK, MID, LIGHT = 0, 1, 2
pieces = []

WIDTHS = [1, 1, 2, 2, 2, 3, 3, 4, 4, 6, 8]      # in studs; 1x1s are common on purpose

def add(x, y, w, h, kind, tone, br=0.0):
    pieces.append({"x": round(x,1), "y": round(y,1), "w": round(w,1), "h": h,
                   "k": kind, "t": tone, "br": round(br,1)})

def pick_kind(y_is_top):
    r = random.random()
    if y_is_top and r < .22: return "tile"       # smooth caps read as finished edges
    if r < .10: return "plate"
    if r < .14: return "tile"
    return "brick"

def run(x0, x1, y, h, tone, hole=None, accent=0.0, top=False):
    """One course, laid out on a stud grid.

    Working in whole studs is what keeps the arch openings clean: a wide piece can
    never straddle the edge of a hole, because the run it is packed into stops there.
    """
    n = int((x1 - x0) // U)
    if n <= 0:
        return
    solid = [hole is None or not hole(x0 + (i + .5) * U, y + h / 2) for i in range(n)]

    i = 0
    while i < n:
        if not solid[i]:
            i += 1
            continue
        j = i
        while j < n and solid[j]:
            j += 1
        k = i
        while k < j:                              # pack this unbroken stretch
            room = j - k
            w = random.choice([w for w in WIDTHS if w <= room] or [1])
            t = MID if (accent and random.random() < accent) else tone
            add(x0 + k * U, y, w * U, h, pick_kind(top), t)
            k += w
        i = j

def wall(x0, y0, x1, y1, tone, hole=None, accent=0.0):
    y = y0
    while y < y1 - 1:
        h = PLATE if random.random() < .22 else BRICK      # plates thrown in
        h = min(h, y1 - y)
        if h < 4: break
        run(x0, x1, y, h, tone, hole, accent, top=(y + h >= y1 - 1))
        y += h

def arch(cx, hw, spring, top):
    def f(x, y):
        if abs(x - cx) > hw or y < top: return False
        if y >= spring: return True
        k = (spring - y) / (spring - top)
        return abs(x - cx) <= hw * math.sqrt(max(0.0, 1 - k*k))
    return f

def chain(x0, y0, x1, y1, sag, n, tone):
    """A sagging run, alternating small plates and 1x1 round pieces."""
    for i in range(n + 1):
        t = i / n
        x = x0 + (x1 - x0) * t
        y = y0 + (y1 - y0) * t + sag * math.sin(math.pi * t)
        t2 = min(1.0, t + 0.04)
        ny = y0 + (y1 - y0) * t2 + sag * math.sin(math.pi * t2)
        ang = math.degrees(math.atan2(ny - y, (x1 - x0) * 0.04))
        if i % 3 == 2:
            add(x - 4, y - 4, 8, 8, "round", tone, br=0)
        else:
            add(x - 9, y - PLATE/2, 18, PLATE, "plate", tone, br=ang)

DECK_TOP = 324
T1, T2   = 336, 744
TW       = 120
PIER_BOT = 438

for tx in (T1, T2):
    cx = tx + TW/2
    wall(tx, 132, tx + TW, DECK_TOP, DARK, hole=arch(cx, 34, 252, 186), accent=.18)
    wall(tx + 12, 108, tx + TW - 12, 132, LIGHT, accent=.2)
    wall(tx + 30, 84,  tx + TW - 30, 108, LIGHT)
    for ox in (-6, TW - 12):
        wall(tx + ox, 96, tx + ox + 14, 132, LIGHT)
    # a spire of small pieces
    add(cx - 12, 72, 24, PLATE, "plate", LIGHT)
    add(cx - 6,  60, 12, BRICK, "brick", LIGHT)
    add(cx - 4,  52, 8,  8,     "round", LIGHT)
    wall(tx - 12, DECK_TOP + BRICK, tx + TW + 12, PIER_BOT, DARK, accent=.12)

wall(T1 + TW, 144, T2, 168, LIGHT, accent=.2)
wall(T1 + TW, 180, T2, 192, LIGHT, accent=.2)

chain(T1 - 4,      152, 48,   DECK_TOP - 8, 44, 17, LIGHT)
chain(T2 + TW + 4, 152, W-48, DECK_TOP - 8, 44, 17, LIGHT)
chain(T1 + TW + 2, 200, T2 - 2, 200, 30, 12, LIGHT)

wall(36, DECK_TOP, W - 36, DECK_TOP + BRICK*2, MID, accent=.15)
run(36, W - 36, DECK_TOP - PLATE, PLATE, LIGHT, top=True)

for x0, x1 in ((36, T1 - 12), (T2 + TW + 12, W - 36)):
    wall(x0, DECK_TOP + BRICK*2, x1, PIER_BOT, MID, accent=.16)

# a handful of loose 1x1s tucked along the deck, because there always are some
for _ in range(18):
    x = random.uniform(48, W - 60)
    add(x, DECK_TOP - PLATE - 8, 8, 8, "round", random.choice([LIGHT, MID]))

PAD = 4
for b in pieces:
    bx, by = b["x"] + b["w"]/2, b["y"] + b["h"]/2
    vx, vy = bx - CX, by - CY
    d = max(1.0, math.hypot(vx, vy))
    spread = 0.10 + 0.10 * (d / 520)
    dx = vx * spread + random.uniform(-12, 12)
    dy = vy * spread * 0.8 + random.uniform(-6, 14)
    b["dx"] = round(max(PAD - b["x"], min(dx, W - PAD - (b["x"] + b["w"]))), 1)
    b["dy"] = round(max(PAD + 6 - b["y"], min(dy, H - PAD - (b["y"] + b["h"]))), 1)
    b["r"]  = round(random.uniform(-14, 14), 1)
    b["d"]  = round(random.uniform(0, 440))

pieces.sort(key=lambda b: (b["y"], b["x"]))
sys.stdout.write("var BRICKS = " + json.dumps(pieces, separators=(',', ':')) + ";")
