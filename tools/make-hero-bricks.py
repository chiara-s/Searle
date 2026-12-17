#!/usr/bin/env python3
"""Generate the brick layout for the homepage hero.

Baked into assets/js/hero.js rather than computed in the browser, so the bridge is
identical every time and there is no layout maths at runtime.

    python3 tools/make-hero-bricks.py > bricks.js

Two design rules. The bridge has to look like it has a LOT of pieces in it - that is
the whole point of the metaphor, so small bricks and real detail (arches, chains,
turrets, viaducts). And the scatter is gentle: "this is made of small things", not
"this exploded". Every brick stays inside the frame.
"""
import json, math, random, sys

random.seed(23)

W, H   = 1200, 520
BW, BH = 24, 12
CX, CY = W/2, 300

DARK, MID, LIGHT = 0, 1, 2
bricks = []

def add(x, y, w, tone, br=0.0):
    bricks.append({"x": round(x,1), "y": round(y,1), "w": round(w,1), "h": BH,
                   "t": tone, "br": round(br,1)})

def wall(x0, y0, x1, y1, tone, hole=None, accent=0):
    """Running-bond brickwork filling a box, minus an optional hole."""
    y, r = y0, 0
    while y < y1 - 1:
        x = x0 - (BW/2 if r % 2 else 0)
        while x < x1:
            bx = max(x, x0)
            bw = min(x + BW, x1) - bx
            if bw >= 9:
                cx_, cy_ = bx + bw/2, y + BH/2
                if hole is None or not hole(cx_, cy_):
                    t = MID if (accent and random.random() < accent) else tone
                    add(bx, y, bw, t)
            x += BW
        y += BH; r += 1

def arch(cx, hw, spring, top):
    """True inside a round-headed opening."""
    def f(x, y):
        if abs(x - cx) > hw or y < top or y > spring + 400:
            return False
        if y >= spring:
            return True
        k = (spring - y) / (spring - top)
        return abs(x - cx) <= hw * math.sqrt(max(0.0, 1 - k*k))
    return f

def chain(x0, y0, x1, y1, sag, n, tone):
    """A run of bricks following a sagging curve, each turned along it."""
    for i in range(n + 1):
        t = i / n
        x = x0 + (x1 - x0) * t
        y = y0 + (y1 - y0) * t + sag * math.sin(math.pi * t)
        t2 = min(1.0, t + 0.04)
        nx = x0 + (x1 - x0) * t2
        ny = y0 + (y1 - y0) * t2 + sag * math.sin(math.pi * t2)
        ang = math.degrees(math.atan2(ny - y, nx - x))
        add(x - 9, y - BH/2, 18, tone, br=ang)

DECK_TOP = 324
T1, T2   = 336, 744          # tower left edges
TW       = 120               # tower width
PIER_BOT = 438

# --- towers, each with a tall arch through it -------------------------------
for tx in (T1, T2):
    cx = tx + TW/2
    wall(tx, 132, tx + TW, DECK_TOP, DARK, hole=arch(cx, 34, 252, 186), accent=.16)
    # tapering roof
    wall(tx + 12, 108, tx + TW - 12, 132, LIGHT)
    wall(tx + 30, 84,  tx + TW - 30, 108, LIGHT)
    wall(tx + 48, 60,  tx + TW - 48, 84,  LIGHT)
    # corner turrets
    for ox in (-6, TW - 12):
        wall(tx + ox, 96, tx + ox + 14, 132, LIGHT)
    # pier below
    wall(tx - 12, DECK_TOP + BH, tx + TW + 12, PIER_BOT, DARK, accent=.1)

# --- high walkways between the towers ---------------------------------------
wall(T1 + TW, 144, T2, 168, LIGHT)
wall(T1 + TW, 180, T2, 192, LIGHT)

# --- suspension chains, tower tops out to the banks -------------------------
chain(T1 - 4,      152, 48,   DECK_TOP - 8, 44, 16, LIGHT)
chain(T2 + TW + 4, 152, W-48, DECK_TOP - 8, 44, 16, LIGHT)
# short inner chains, tower to tower, under the walkways
chain(T1 + TW + 2, 200, T2 - 2, 200, 30, 11, LIGHT)

# --- roadway, right across, with a parapet on top ---------------------------
wall(36, DECK_TOP, W - 36, DECK_TOP + BH*2, MID)
wall(36, DECK_TOP - BH, W - 36, DECK_TOP, LIGHT)

# --- approach embankments -----------------------------------------------------
# Solid, like the real bridge's stone approaches. Arched openings here kept reading
# as thin legs rather than arches, and the detail was not worth the confusion.
for x0, x1 in ((36, T1 - 12), (T2 + TW + 12, W - 36)):
    wall(x0, DECK_TOP + BH*2, x1, PIER_BOT, MID, accent=.14)

# --- scatter ----------------------------------------------------------------
PAD = 4
for b in bricks:
    bx, by = b["x"] + b["w"]/2, b["y"] + b["h"]/2
    vx, vy = bx - CX, by - CY
    d = max(1.0, math.hypot(vx, vy))
    spread = 0.10 + 0.10 * (d / 520)
    dx = vx * spread + random.uniform(-11, 11)
    dy = vy * spread * 0.8 + random.uniform(-5, 13)
    dx = max(PAD - b["x"], min(dx, W - PAD - (b["x"] + b["w"])))
    dy = max(PAD + 6 - b["y"], min(dy, H - PAD - (b["y"] + b["h"])))
    b["dx"], b["dy"] = round(dx,1), round(dy,1)
    b["r"] = round(random.uniform(-11, 11), 1)
    b["d"] = round(random.uniform(0, 420))

bricks.sort(key=lambda b: (b["y"], b["x"]))
sys.stdout.write("var BRICKS = " + json.dumps(bricks, separators=(',', ':')) + ";")
