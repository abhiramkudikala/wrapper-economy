#!/usr/bin/env python3
"""Measure text widths with the real Inter 800 font + render the rebuilt
ranking-bar PNGs for the leaderboard video. Run from the project root."""
from PIL import Image, ImageDraw, ImageFont

FONT = "/home/hatch/.fonts/Inter-Variable.ttf"

def inter(size):
    f = ImageFont.truetype(FONT, size)
    try:
        f.set_variation_by_axes([800])  # weight 800
    except Exception:
        pass
    return f

LINES = [
    ("One number decides", 40),
    ("which AI looks smartest.", 40),
    ("The Intelligence Index.", 40),
    ("Nine tests, one score.", 40),
    ("That score is the status.", 40),
    ("Claude Fable 5.2", 40),
    ("sits at 65.", 40),
    ("Gemini Carbon", 40),
    ("at 60.", 40),
    ("That gap is the whole story.", 40),
    ("But the top score never", 40),
    ("wins every test.", 40),
    ("Hydrogen beats Argon", 40),
    ("on the index,", 40),
    ("The leaderboard is branding.", 40),
    ("The product is the proof.", 40),
    ("Follow for more.", 34),
    ("Claude 63.9 vs Hydrogen 57.0", 36),
    ("Terminal-Bench.", 28),
    ("OSWorld.", 28),
    ("Science tests.", 28),
]

print("=== text widths (frame limit 634px) ===")
ok = True
for text, size in LINES:
    w = inter(size).getlength(text)
    flag = "OK " if w <= 634 else "TOO WIDE"
    if w > 634:
        ok = False
    print(f"{flag} {size:>3}px {w:6.1f}px  {text}")
print("ALL FIT" if ok else "SOME LINES TOO WIDE")

# --- rebuilt ranking bars ---
# 720x1280, white. 4 rows: label above a black bar, score in white inside.
# Rows at y 440 / 570 / 700 / 830. Bar max width 560px (score 65).
BARS = [
    ("Claude Fable 5.2", 65),
    ("Gemini Carbon", 60),
    ("Claude Opus 5.5", 59),
    ("Gemini Hydrogen", 54),
]
GREEN = (30, 158, 90)
label_f = inter(30)
score_f = inter(36)

def render_bars(visible, path, arrow=False):
    img = Image.new("RGB", (720, 1280), (255, 255, 255))
    d = ImageDraw.Draw(img)
    for i, (name, score) in enumerate(BARS[:visible]):
        y = 420 + i * 150
        d.text((80, y), name, font=label_f, fill=(0, 0, 0))
        bar_y = y + 44
        w = int(score / 65 * 560)
        d.rectangle([80, bar_y, 80 + w, bar_y + 64], fill=(0, 0, 0))
        sw = score_f.getlength(str(score))
        d.text((80 + w - 16 - sw, bar_y + 12), str(score), font=score_f, fill=(255, 255, 255))
        if arrow and i == 3:
            # small green down-triangle in the gap above the Hydrogen label,
            # marking the row like the source chart's green arrow
            cx = 80 + w // 2
            d.polygon([(cx - 14, y - 28), (cx + 14, y - 28), (cx, y - 4)], fill=GREEN)
    img.save(path)

render_bars(1, "productions/leaderboard/assets/bars-1.png")
render_bars(3, "productions/leaderboard/assets/bars-2.png")
render_bars(4, "productions/leaderboard/assets/bars-3.png", arrow=True)
print("bars PNGs written")
