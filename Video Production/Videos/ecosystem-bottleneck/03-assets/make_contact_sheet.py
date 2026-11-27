from PIL import Image, ImageDraw, ImageFont
import json, os

BASE = os.path.expanduser("~/workspace/content-creation/videos/ecosystem-bottleneck/03-assets")
man = json.load(open(os.path.join(BASE, "manifest.json")))
W, H = 1080, 1920
sheet = Image.new("RGB", (W, H), (11, 13, 16))
d = ImageDraw.Draw(sheet)
try:
    f_big = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", 34)
    f_sm = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf", 22)
    f_id = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", 30)
except Exception:
    f_big = f_sm = f_id = ImageFont.load_default()

d.text((30, 24), "ECOSYSTEM BOTTLENECK — ASSETS", fill=(255, 212, 0), font=f_big)
d.text((30, 66), "12 assets: 8 real photos + 4 logos. All real media, no AI. Credits in manifest.json only.", fill=(245, 245, 242), font=f_sm)

# grid: 3 cols x 4 rows of tiles
cols, rows = 3, 4
mx, my = 30, 110
tw, th = (W - mx*2 - 20*2) // cols, 380
labels = {
 "a01": "a01 FALCON 9 LAUNCH\nNASA PD · hook",
 "a02": "a02 SERVER ROOM\nCC BY-SA 3.0 · Beat 1",
 "a03": "a03 GAS TURBINE\nCC BY-SA 3.0 · Beat 2",
 "a04": "a04 MEGAPACK SITE\nCC0 · Beat 2",
 "a05": "a05 TRANSMISSION\nCC0 · Beat 3",
 "a06": "a06 THEMIS SOLAR\nNASA PD · Beat 4",
 "a07": "a07 FALCON 9 SAOCOM\nPD · Beat 5",
 "a08": "a08 TPU v4 BOARD\nCC BY 4.0 · Beat 4",
 "l01": "l01 SPACEX LOGO\nPD · hook/Beat 5",
 "l02": "l02 GOOGLE G\nPD · hook/Beat 4",
 "l03": "l03 GROK (xAI)\nPD · Beat 1",
 "l04": "l04 TESLA WORDMARK\nPD · Beat 2",
}
for i, a in enumerate(man["assets"]):
    r, c = divmod(i, cols)
    x = mx + c * (tw + 20)
    y = my + r * (th + 16)
    p = os.path.join(BASE, a["path"].replace("03-assets/", ""))
    try:
        im = Image.open(p).convert("RGB")
    except Exception:
        im = Image.new("RGB", (tw, th - 60), (40, 40, 40))
    # centre-crop to tile
    iw, ih = im.size
    target = tw / (th - 60)
    if iw / ih > target:
        nw = int(ih * target); x0 = (iw - nw) // 2; im = im.crop((x0, 0, x0 + nw, ih))
    else:
        nh = int(iw / target); y0 = (ih - nh) // 2; im = im.crop((0, y0, iw, y0 + nh))
    im = im.resize((tw, th - 60))
    sheet.paste(im, (x, y))
    d.rectangle([x, y + th - 60, x + tw, y + th], fill=(20, 22, 26))
    d.text((x + 8, y + th - 56), labels[a["id"]].split("\n")[0], fill=(255, 212, 0), font=f_id)
    d.text((x + 8, y + th - 28), labels[a["id"]].split("\n")[1], fill=(200, 200, 200), font=f_sm)

d.text((30, H - 44), "GAPS: no Colossus / Suncatcher photos exist publicly — stand-ins used, never captioned as the real thing.", fill=(154, 160, 166), font=f_sm)
sheet.save(os.path.join(BASE, "contact-sheet.png"))
print("saved contact-sheet.png", sheet.size)
