#!/usr/bin/env python3
"""Watermark overlay for the leaderboard video: @thewrapper.economy, small,
bottom-right, Inter 700 ~30px, white 60% opacity, no box, no animation.
Rendered as a transparent 720x1280 PNG for ffmpeg overlay."""
from PIL import Image, ImageDraw, ImageFont

FONT = "/home/hatch/.fonts/Inter-Variable.ttf"
TEXT = "@thewrapper.economy"
SIZE = 30
MARGIN_R = 24
BOTTOM_Y = 1244  # baseline-ish; text sits clear of captions (lowest text ends ~1075)

f = ImageFont.truetype(FONT, SIZE)
f.set_variation_by_axes([700])  # weight 700
img = Image.new("RGBA", (720, 1280), (0, 0, 0, 0))
d = ImageDraw.Draw(img)
w = d.textlength(TEXT, font=f)
x = 720 - MARGIN_R - w
# draw white at 60% opacity (153/255)
d.text((x, BOTTOM_Y - SIZE), TEXT, font=f, fill=(255, 255, 255, 153))
img.save("/home/hatch/workspace/content-creation/videos/leaderboard-is-branding/out/watermark.png")
print(f"watermark width {w:.1f}px at x={x:.1f}, y={BOTTOM_Y - SIZE}")
