"""Contact sheet for the NVIDIA/Huang Gate B package — 1080x1920, labelled."""
from PIL import Image, ImageDraw, ImageFont
import os
BASE = os.path.expanduser("~/workspace/content-creation/videos/nvidia-huang-affair/03-assets/images")
OUT = os.path.expanduser("~/workspace/content-creation/videos/nvidia-huang-affair/03-assets/contact-sheet.png")
items = [
    ("a01", "a01-apology-letter-screenshot.jpg", "LETTER (key evidence)"),
    ("a02", "a02-huang-portrait-2024.jpg", "HUANG PORTRAIT 2024"),
    ("a03", "a03-nvidia-hq.jpg", "NVIDIA HQ"),
    ("a04", "a04-nvidia-logo.svg", "NVIDIA LOGO (SVG)"),
    ("a05", "a05-capitol.jpg", "US CAPITOL"),
    ("a06", "a06-datacenter-standin.jpg", "SERVER ROOM (stand-in)"),
    ("a07", "a07-h200-official.jpg", "H200 OFFICIAL RENDER"),
]
W, H = 1080, 1920
sheet = Image.new("RGB", (W, H), (233, 231, 226))  # paper
d = ImageDraw.Draw(sheet)
try:
    font = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", 34)
    small = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf", 26)
except Exception:
    font = ImageFont.load_default(); small = font
d.text((40, 30), "NVIDIA / HUANG — ASSETS (Gate B)", fill=(20, 20, 20), font=font)
d.text((40, 80), "7 real images · credits in manifest.json only, never on frames", fill=(90, 90, 90), font=small)
y = 140
for aid, fn, label in items:
    path = os.path.join(BASE, fn)
    cell_h = 235
    d.rectangle([40, y, W - 40, y + cell_h], outline=(180, 175, 165), width=2)
    if fn.endswith(".svg"):
        d.text((60, y + 90), "[SVG logo — rendered on white card in build]", fill=(60, 60, 60), font=small)
    else:
        im = Image.open(path).convert("RGB")
        im.thumbnail((300, cell_h - 20))
        sheet.paste(im, (50, y + 10))
    d.text((380, y + 60), aid, fill=(232, 68, 42), font=font)
    d.text((380, y + 110), label, fill=(30, 30, 30), font=small)
    y += cell_h + 12
sheet.save(OUT)
print("saved", OUT, sheet.size)
