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

DARK, MID, LIGHT, DEEP = 0, 1, 2, 3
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

def band_tone(base, y, x0, x1, x):
    """Stone banding, plus a shaded strip down the right of each mass, so the
    towers read as solid objects rather than flat patches of colour.

    Narrow walls - turrets, buttresses - are left alone: a shaded strip two studs
    wide would swallow the whole thing and turn it black."""
    if base == DARK and int(y // BRICK) % 5 == 0:
        return MID
    if x1 - x0 > 5 * U and x > x1 - 2.2 * U:
        return DEEP
    return base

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
            t = band_tone(tone, y, x0, x1, x0 + k * U)
            if accent and random.random() < accent:
                t = MID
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

def window(cx, cy, hw, hh, tone=DEEP):
    """A recessed opening: darker pieces rather than a hole, so it reads as glass."""
    y = cy - hh
    while y < cy + hh:
        add(cx - hw, y, hw * 2, PLATE, "tile", tone)
        y += PLATE

def pitched_roof(cx, y, half, rows, tone):
    """A stepped pitch finished with slope pieces at each end."""
    for r in range(rows):
        w = half - r * U
        if w < U: break
        add(cx - w, y - r * PLATE, U, PLATE, "slope-l", tone)
        add(cx + w - U, y - r * PLATE, U, PLATE, "slope-r", tone)
        if w > U:
            add(cx - w + U, y - r * PLATE, (w - U) * 2, PLATE, "tile", tone)

for tx in (T1, T2):
    cx = tx + TW/2
    wall(tx, 132, tx + TW, DECK_TOP, DARK, hole=arch(cx, 34, 252, 186), accent=.10)
    # arched windows up each face
    for wy in (168, 204):
        window(cx - 44, wy, 7, 9)
        window(cx + 44, wy, 7, 9)
    # corner turrets with finials
    for ox in (-8, TW - 8):
        wall(tx + ox, 96, tx + ox + 16, 136, LIGHT)
        add(tx + ox + 2, 88, 12, PLATE, "tile", LIGHT)
        add(tx + ox + 4, 80, 8, 8, "round", LIGHT)
    # a pitched roof rather than a stepped block
    wall(tx + 10, 112, tx + TW - 10, 132, LIGHT, accent=.15)
    pitched_roof(cx, 106, 44, 5, LIGHT)
    add(cx - 4, 74, 8, 8, "round", LIGHT)
    add(cx - 2, 62, 4, 14, "brick", LIGHT)          # spire
    # pier, with a battered (sloped) foot
    wall(tx - 14, DECK_TOP + BRICK, tx + TW + 14, PIER_BOT, DARK, accent=.08)
    add(tx - 20, PIER_BOT - PLATE, U, PLATE, "slope-l", DEEP)
    add(tx + TW + 8, PIER_BOT - PLATE, U, PLATE, "slope-r", DEEP)

# high walkways, with a railing along the top one
wall(T1 + TW, 144, T2, 168, LIGHT, accent=.18)
wall(T1 + TW, 180, T2, 192, LIGHT, accent=.18)
rx = T1 + TW + 6
while rx < T2 - 6:
    add(rx, 136, 6, 8, "brick", LIGHT)
    rx += 24

chain(T1 - 6,      150, 48,   DECK_TOP - 10, 44, 18, LIGHT)
chain(T2 + TW + 6, 150, W-48, DECK_TOP - 10, 44, 18, LIGHT)
chain(T1 + TW + 2, 200, T2 - 2, 200, 30, 12, LIGHT)

# roadway, split at the centre where the bascules meet
wall(36, DECK_TOP, W - 36, DECK_TOP + BRICK*2, MID, accent=.12)
run(36, W - 36, DECK_TOP - PLATE, PLATE, LIGHT, top=True)
add(W/2 - 2, DECK_TOP - PLATE, 4, BRICK*2 + PLATE, "tile", DEEP)    # the bascule joint

# lamp posts along the deck
for lx in range(96, W - 96, 132):
    if T1 - 20 < lx < T2 + TW + 20: continue
    add(lx, DECK_TOP - PLATE - 16, 4, 16, "brick", LIGHT)
    add(lx - 3, DECK_TOP - PLATE - 24, 10, 8, "round", LIGHT)

for x0, x1 in ((36, T1 - 14), (T2 + TW + 14, W - 36)):
    wall(x0, DECK_TOP + BRICK*2, x1, PIER_BOT, MID, accent=.14)
    # a row of recessed windows along each embankment
    wx = x0 + 42
    while wx < x1 - 30:
        window(wx, DECK_TOP + BRICK*2 + 26, 8, 10)
        wx += 76

for _ in range(16):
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
