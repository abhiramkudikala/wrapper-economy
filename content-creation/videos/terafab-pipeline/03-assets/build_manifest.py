#!/usr/bin/env python3
"""Build 03-assets/manifest.json + contact-sheet.png for the TeraFab pipeline."""
import json
import os

from PIL import Image, ImageDraw, ImageFont

A = os.path.expanduser(
    "~/workspace/content-creation/videos/terafab-pipeline/03-assets"
)

# (id, beat, type, rel path, source_url, publisher, license, credit,
#  width, height, duration, claim_id, crop, notes)
E = [
    ("a01", "HOOK", "image", "03-assets/images/hook-wafer-macro.jpg",
     "https://commons.wikimedia.org/wiki/File:5C2A5953R_-_49913961083_%E2%80%93_Silicon_Wafer_20200519.jpg",
     "Wikimedia Commons", "CC-BY", "Photo: Rob Bulmahn (CC BY 2.0)",
     6720, 4480, 0, None, "wafer macro centre", ""),
    ("a02", "HOOK", "image", "03-assets/images/hook-musk.jpg",
     "https://commons.wikimedia.org/wiki/File:Elon_Musk_Royal_Society_(crop2).jpg",
     "Wikimedia Commons", "CC-BY-SA", "Photo: Debbie Rowe (CC BY-SA 3.0)",
     1337, 1771, 0, None, "portrait centre", ""),
    ("a03", "BEAT 1", "image", "03-assets/images/beat1-tsmc-fab.jpg",
     "https://commons.wikimedia.org/wiki/File:TSMC_Fab_18_May_2025.jpg",
     "Wikimedia Commons", "CC-BY", "Photo: 4300streetcar (CC BY 4.0)",
     8256, 5504, 0, None, "fab exterior centre", ""),
    ("a04", "BEAT 1", "logo", "03-assets/logos/logo-tsmc.svg",
     "https://commons.wikimedia.org/wiki/File:TSMC_wordmark.svg",
     "Wikimedia Commons", "PD", "TSMC wordmark (public domain)",
     500, 126, 0, "c2", "full wordmark", "Place on clean white card."),
    ("a05", "BEAT 2", "image", "03-assets/images/beat2-giga-texas.jpg",
     "https://commons.wikimedia.org/wiki/File:Gigafactory_Texas_Building_1_June_2022.jpg",
     "Wikimedia Commons", "CC-BY", "Photo: Larry D. Moore (CC BY 4.0)",
     2673, 1503, 0, None, "building centre", ""),
    ("a06", "BEAT 2", "logo", "03-assets/logos/logo-tesla.svg",
     "https://commons.wikimedia.org/wiki/File:Tesla_Motors_Logo.svg",
     "Wikimedia Commons", "PD", "Tesla wordmark + T (public domain)",
     1236, 161, 0, "c3", "full wordmark", "Place on clean white card."),
    ("a07", "BEAT 2", "logo", "03-assets/logos/logo-tesla-t-symbol.svg",
     "https://commons.wikimedia.org/wiki/File:Tesla_T_symbol.svg",
     "Wikimedia Commons", "PD", "Tesla T symbol (public domain)",
     255, 254, 0, "c3", "full symbol",
     "Spare/alternate — not in the Nov 7 build; use only if the full wordmark does not fit."),
    ("a08", "BEAT 2", "logo", "03-assets/logos/logo-spacex.svg",
     "https://commons.wikimedia.org/wiki/File:SpaceX-Logo.svg",
     "Wikimedia Commons", "PD", "SpaceX wordmark (public domain)",
     332, 41, 0, "c3", "full wordmark",
     "Wordmark is wide and short — needs a wide card; check legibility at 9:16."),
    ("a09", "BEAT 2", "logo", "03-assets/logos/logo-xai.svg",
     "https://commons.wikimedia.org/wiki/File:XAI-Logo.svg",
     "Wikimedia Commons", "PD", "xAI X mark (public domain)",
     466, 517, 0, "c3", "full mark", "Place on clean white card."),
    ("a10", "BEAT 3", "image", "03-assets/images/beat3-terafab-site.jpg",
     "https://video.twimg.com/amplify_video/2110941226635513856/vid/avc1/1920x1080/bxbsCbfa5vI9hjI3.mp4",
     "Joe Tegtmeyer (via X)", "fair-use-commentary",
     "Aerial footage: Joe Tegtmeyer",
     1920, 1080, 0, "c4", "foundation pads centre",
     "NOT FREE-LICENSED — all rights remain with drone journalist Joe Tegtmeyer. "
     "Used as a news still with on-screen + description credit 'Aerial footage: Joe Tegtmeyer'. "
     "Swap if he ever objects. No Commons photo of the construction site exists."),
    ("a11", "BEAT 3", "image", "03-assets/images/beat3-site-plan.jpg",
     "https://video.twimg.com/amplify_video/2110941226635513856/vid/avc1/1920x1080/bxbsCbfa5vI9hjI3.mp4",
     "Joe Tegtmeyer (via X)", "fair-use-commentary",
     "Aerial footage: Joe Tegtmeyer",
     1920, 1080, 0, "c4", "site-plan overlay centre",
     "NOT FREE-LICENSED — same Tegtmeyer terms as a10. Frame at t=180s of the same video."),
    ("a12", "BEAT 4", "image", "03-assets/images/beat4-wafers.jpg",
     "https://commons.wikimedia.org/wiki/File:12-inch_silicon_wafer.jpg",
     "Wikimedia Commons", "CC-BY-SA", "Photo: Peellden (CC BY-SA 3.0)",
     2000, 2000, 0, "c7", "wafer centre", ""),
    ("a13", "BEAT 4", "image", "03-assets/images/beat4-cleanroom.jpg",
     "https://commons.wikimedia.org/wiki/File:Semiconductor_clean_room.jpg",
     "Wikimedia Commons", "PD", "Photo: Aileen Devlin / Jefferson Lab (public domain)",
     7556, 5066, 0, "c7", "cleanroom centre", ""),
    ("a14", "BEAT 4", "image", "03-assets/images/beat4-optimus.jpg",
     "https://commons.wikimedia.org/wiki/File:Optimus_Tesla.jpg",
     "Wikimedia Commons", "PD", "Photo: Benjamin Ceci (public domain)",
     1883, 3198, 0, "c3", "Optimus full body", "Portrait orientation — crop to 9:16 centre."),
    ("a15", "BEAT 4", "image", "03-assets/images/beat4-starship.jpg",
     "https://commons.wikimedia.org/wiki/File:Starship-IFT2-ascent.jpg",
     "Wikimedia Commons", "CC-BY-SA", "Photo: Osunpokeh (CC BY-SA 4.0)",
     2000, 4000, 0, "c3", "ascent centre", "Portrait orientation — crop to 9:16 centre."),
    ("a16", "CLOSER", "image", "03-assets/images/closer-earth.jpg",
     "https://commons.wikimedia.org/wiki/File:The_Blue_Marble,_AS17-148-22727.jpg",
     "Wikimedia Commons", "PD", "NASA / Harrison Schmitt, Apollo 17 (public domain)",
     6750, 6750, 0, None, "Earth centre", ""),
    ("a17", "CLOSER", "logo", "03-assets/logos/logo-terafab.svg",
     "https://commons.wikimedia.org/wiki/File:Terafab_logo.svg",
     "Wikimedia Commons", "PD", "TeraFab wordmark (public domain)",
     751, 56, 0, None, "full wordmark",
     "Bonus asset for the closer card — not in the Nov 7 build."),
    ("e1", "HOOK", "evidence", "03-assets/evidence/c1.png",
     "https://www.forbesafrica.com/billionaires/2026/11/06/what-democrats-midterms-wins-could-mean-for-elon-musk-and-his-net-worth",
     "Forbes", "fair-use-commentary", "Source: Forbes, Nov 6, 2026",
     2160, 1400, 0, "c1", "highlight bbox in evidence/c1.json",
     "Highlight: 'richest man on Earth' + '$796.4 billion'. Captured 2026-11-08, Firefox headless, 1080px viewport, DSF 2."),
    ("e2", "BEAT 1", "evidence", "03-assets/evidence/c2.png",
     "https://tech-insider.org/ca/tsmc-2nm-wafer-price-2026/",
     "Tech Insider", "fair-use-commentary", "Source: Tech Insider, Aug 7, 2026",
     2160, 1400, 0, "c2", "highlight bbox in evidence/c2.json",
     "Highlight: 'already full into 2028' (N2 order books). Claim wording is 'booked through 2027/2028' — the shot proves the booking status, not the exact phrase."),
    ("e3", "BEAT 2", "evidence", "03-assets/evidence/c3.png",
     "https://www.vlsi.kr/en/tesla-terafab-schedule-2027-test-chip-2028-production-en/",
     "vlsi.kr", "fair-use-commentary", "Source: vlsi.kr, Oct 23, 2026",
     2160, 1676, 0, "c3", "highlight bbox in evidence/c3.json",
     "Highlight: 'no external customers' — full sentence visible in the taller re-capture."),
    ("e4", "BEAT 3", "evidence", "03-assets/evidence/c4.png",
     "https://austinio.com/terafab-grimes-county.php",
     "AustinIO", "fair-use-commentary", "Source: AustinIO (Terafab Gibbons Creek)",
     2160, 1400, 0, "c4", "highlight bbox in evidence/c4.json",
     "Highlight: 'at least 2.5 miles long' + 'Ten times the floor area of the Giga Texas main building'."),
    ("e5", "BEAT 3", "evidence", "03-assets/evidence/c5.png",
     "https://www.realtytoday.com/articles/115183/20261012/spacex-sues-seal-records-county-filings-reveal-119-billion-terafab-buildout.htm",
     "Realty Today", "fair-use-commentary", "Source: Realty Today, Oct 12, 2026",
     2160, 1400, 0, "c5", "highlight bbox in evidence/c5.json",
     "Highlight: 'more than $119 billion' across four phases (ENR via county/state JETI filings)."),
    ("e6", "BEAT 4", "evidence", "03-assets/evidence/c7.png",
     "https://www.taiwannews.com.tw/news/6219379",
     "Taiwan News", "fair-use-commentary", "Source: Taiwan News, Oct 14, 2025",
     2160, 1400, 0, "c7", "highlight bbox in evidence/c7.json",
     "Highlight: 'Monthly capacity expected to reach 100,000 wafers'. Fallback source — the BINUS page (EDN/TweakTown) timed out on capture; Taiwan News states the same 100k figure. Article dated Oct 2025, about end-2026 capacity."),
    ("a18", "ALL", "audio", "03-assets/audio/vo_full.wav",
     "", "Kokoro TTS (local)", "PD", "Voiceover: Kokoro af_heart (local TTS)",
     0, 0, 47.72, None, "",
     "Placeholder voice — Abhiram records his own voice for the final. Word timings in audio/words.json (132 words, 0.0-47.56s). Do NOT regenerate TTS."),
]

manifest = []
for (aid, beat, typ, path, url, pub, lic, credit, w, h, dur, cid, crop, notes) in E:
    manifest.append({
        "id": aid, "beat": beat, "type": typ, "path": path,
        "source_url": url, "publisher": pub, "license": lic,
        "credit": credit, "width": w, "height": h, "duration": dur,
        "claim_id": cid, "crop": crop, "notes": notes,
    })

json.dump(manifest, open(os.path.join(A, "manifest.json"), "w"), indent=2)
print(f"manifest.json: {len(manifest)} entries")

# ---- contact sheet ----
TILE_W, TILE_H, LABEL_H = 540, 360, 64
COLS = 4
rows = (len(manifest) + COLS - 1) // COLS
sheet = Image.new("RGB", (COLS * TILE_W, rows * (TILE_H + LABEL_H)), (12, 12, 14))
d = ImageDraw.Draw(sheet)
try:
    font = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", 26)
    font_s = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf", 22)
except Exception:
    font = ImageFont.load_default()
    font_s = font

from PIL import ImageOps
import io
try:
    import cairosvg
    HAS_CAIRO = True
except Exception:
    HAS_CAIRO = False

def tile_image(entry):
    p = os.path.join(A, entry["path"].replace("03-assets/", ""))
    try:
        if p.endswith(".svg") and HAS_CAIRO:
            png = cairosvg.svg2png(url=p, output_width=1000)
            im = Image.open(io.BytesIO(png)).convert("RGB")
        elif p.endswith(".svg"):
            # No SVG rasterizer: white tile with the logo name.
            im = Image.new("RGB", (1000, 400), (255, 255, 255))
        elif p.endswith(".wav"):
            im = Image.new("RGB", (1000, 400), (20, 40, 60))
        else:
            im = Image.open(p).convert("RGB")
        return ImageOps.fit(im, (TILE_W, TILE_H), Image.LANCZOS)
    except Exception as e:
        print("tile fail", entry["id"], e)
        return Image.new("RGB", (TILE_W, TILE_H), (60, 20, 20))

for i, entry in enumerate(manifest):
    r, c = divmod(i, COLS)
    x, y = c * TILE_W, r * (TILE_H + LABEL_H)
    sheet.paste(tile_image(entry), (x, y))
    d.rectangle([x, y + TILE_H, x + TILE_W, y + TILE_H + LABEL_H], fill=(24, 24, 28))
    d.text((x + 10, y + TILE_H + 6), f"{entry['id']}  ·  {entry['beat']}  ·  {entry['type']}",
           fill=(255, 214, 10), font=font)
    label = entry["path"].split("/")[-1]
    if len(label) > 34:
        label = label[:31] + "..."
    d.text((x + 10, y + TILE_H + 36), label, fill=(220, 220, 220), font=font_s)

sheet.save(os.path.join(A, "contact-sheet.png"))
print("contact-sheet.png:", sheet.size)
