#!/usr/bin/env python3
"""Generate the brick layout for the homepage hero.

The bricks are baked into assets/js/hero.js rather than computed in the browser, so
the bridge is identical every time and there is no layout maths at runtime.

    python3 tools/make-hero-bricks.py > /tmp/bricks.js

Design notes. The scatter is deliberately gentle: the point is "this is made of small
pieces", not "this exploded". Every brick stays inside the viewBox, and the silhouette
of the bridge should still be readable when it is apart.
"""
import json, math, random, sys

random.seed(11)

W, H = 960, 430
BW, BH = 48, 24
CX, CY = W / 2, 250

DECK_Y   = 288
T1, T2   = 216, 600          # left edge of each tower
TOWER_W  = 3 * BW

DECK, TOWER, TRIM, PIER = 1, 0, 2, 0   # tone per structural element

bricks = []
def row(x0, y, n, tone, w=BW, skip_towers=False):
    for i in range(n):
        x = x0 + i * w
        if skip_towers and (T1 - w/2 < x < T1 + TOWER_W - w/2 or
                            T2 - w/2 < x < T2 + TOWER_W - w/2):
            continue
        bricks.append({"x": x, "y": y, "w": w, "h": BH, "t": tone})

def stack(x0, y0, cols, rows, tone, accent_every=0):
    for r in range(rows):
        for c in range(cols):
            t = tone
            if accent_every and (r * cols + c) % accent_every == 0:
                t = DECK
            bricks.append({"x": x0 + c*BW, "y": y0 + r*BH, "w": BW, "h": BH, "t": t})

row(24, DECK_Y, 19, DECK)                          # roadway, running through the towers
stack(T1, DECK_Y - 7*BH, 3, 7, TOWER, accent_every=5)
stack(T2, DECK_Y - 7*BH, 3, 7, TOWER, accent_every=5)
row(T1 + BW//2, DECK_Y - 8*BH, 2, TRIM)            # roofs
row(T2 + BW//2, DECK_Y - 8*BH, 2, TRIM)
row(T1 + BW,    DECK_Y - 9*BH, 1, TRIM)
row(T2 + BW,    DECK_Y - 9*BH, 1, TRIM)
row(T1 + TOWER_W, DECK_Y - 6*BH, 5, TRIM)          # high walkway
stack(T1, DECK_Y + BH, 3, 2, PIER)                 # piers
stack(T2, DECK_Y + BH, 3, 2, PIER)

PAD = 6
for b in bricks:
    bx, by = b["x"] + b["w"]/2, b["y"] + b["h"]/2
    vx, vy = bx - CX, by - CY
    d = max(1.0, math.hypot(vx, vy))
    # gentle: a short push outward, plus a little settling downward
    spread = 0.16 + 0.12 * (d / 420)
    dx = vx * spread + random.uniform(-14, 14)
    dy = vy * spread * 0.8 + random.uniform(-6, 16)
    # never let a brick leave the frame
    dx = max(PAD - b["x"], min(dx, W - PAD - (b["x"] + b["w"])))
    dy = max(PAD + 10 - b["y"], min(dy, H - PAD - (b["y"] + b["h"])))
    b["dx"] = round(dx, 1)
    b["dy"] = round(dy, 1)
    b["r"]  = round(random.uniform(-9, 9), 1)
    b["d"]  = round(random.uniform(0, 300))

bricks.sort(key=lambda b: (b["y"], b["x"]))
sys.stdout.write("var BRICKS = " + json.dumps(bricks, separators=(',', ':')) + ";")
