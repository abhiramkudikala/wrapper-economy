#!/usr/bin/env python3
"""ROUNDUP template: the week's AI news in one swipeable carousel (1080x1350 each).

Design: Wrapper Economy, ORIGINAL house palette (reverted 2026-11-11).
Black background #0B0D10, #FFD400 yellow accent, light text #F5F5F2,
muted grey #9AA0A6, dark card #16181D, muted border #3A3F46. The cream +
blue + lime palette was tried 2026-11-11 and rejected by Abhiram; the
old black + yellow is better. Anton/Archivo Black hero, Inter 800 body.
Small @thewrapper.economy mark, slide numbers (01 / 08 style), thin
progress bar at the bottom of every slide (faint yellow track, yellow
fill), yellow [CATEGORY] pill tag at the top of every slide, SAVE THIS
marker bottom-left on cover and CTA.
Structure: 8 slides. 1 cover, 2-7 six developments (one per slide, numbered
01-06), 8 CTA. Cap 6 items: more dilutes each one, and one wrong slide
poisons the rest.

Proof-first: every item slide carries a visible source card (outlet name +
date, muted border, yellow accent edge). Items with a verified stat show it
as a big yellow number with a claim/evidence annotation in the number row
(the two boldest items at minimum: item 01 Claude, item 02 Signal proof).

HOW TO MAKE A NEW ROUNDUP (see README.md for the full checklist):
  1. Edit the ROUNDUP data block below: week_label, cover_tease, cover_sub,
     the 6 items (headline, line, source, optional media, optional
     stat_num/stat_note for the proof stat), cta.
  2. Put any item media in the output folder (or point media at a path
     relative to the output folder). No media means the slide renders an
     explicit placeholder band labelled OFFICIAL IMAGE HERE (840 x 330 px,
     about 16:6), naming the official asset that belongs there. Never
     generate an image as a first resort: source a real image from the
     official announcement, or leave the placeholder in place.
  3. Run:  python3 build.py [output-dir]
     Default output is ./sample next to this script. HTML files are kept
     next to the PNGs so a slide can be re-rendered after a text fix.
  4. Verify every fact against its source BEFORE rendering, and record
     each item in sources.md in the output folder.

Render: HTML per slide + Playwright Firefox to PNG. System Chromium is
blocked by the Hatch WebGL policy, do NOT use it.
Fonts Anton, Archivo Black, Inter live in ~/.fonts.
Type is never smaller than 32px on the slide body. Cover text stays inside
the middle, clear of the outer 120px on every side.
No em dashes anywhere the audience sees. Use commas, full stops, or
restructure the sentence.
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = sys.argv[1] if len(sys.argv) > 1 else os.path.join(HERE, "sample")
OUT = os.path.abspath(OUT)

# ---------------------------------------------------------------- data block
# Swap exactly this block to make a new roundup. Everything below is the
# template system and does not change week to week.
# Story of this week: AI left the chat. The six items add up to one pattern,
# stated on the cover and closed on the CTA: AI is leaving the demo and
# entering real work, real money, and real rules. Each item line teaches one
# thing: what happened, and why it matters, in one tight line.
ROUNDUP = {
    "week_label": "Week of 10 Nov 2026",
    "cover_tease": "Claude became a workspace this week. That was only move one of six.",
    "cover_sub": (
        "One week, six moves, one pattern: AI is leaving the demo and "
        "entering real work, real money, and real rules."
    ),
    "items": [
        {
            "headline": "Claude became a workspace",
            "line": "Whiteboards and Sheets launched in beta, Data went live on paid plans, so Claude is now where work happens, not just a chat box.",
            "source": "Anthropic, 10 Nov 2026",
            "media": "../../../claude-workspace-2026-11-11/media/og-hero.png",
            "stat_num": "3",
            "stat_note": "new workspace tools in one launch: Whiteboards, Sheets, Data",
        },
        {
            "headline": "AI proved Signal secure",
            "line": "DeepMind agents wrote 6.5M lines of Lean proof for Signal crypto in four weeks, so AI now checks the code your private messages depend on.",
            "source": "Google DeepMind, 10 Nov 2026",
            "media": None,
            "stat_num": "6.5M",
            "stat_note": "lines of Lean proof, written in four weeks",
        },
        {
            "headline": "Anthropic targets $1 trillion IPO",
            "line": "Shares priced $70 to $78, aiming to raise up to $64.4B. The market is now pricing an AI lab like the biggest companies on earth.",
            "source": "Reuters, 10 Nov 2026",
            "media": None,
            "stat_num": "$64.4B",
            "stat_note": "maximum raise, priced at $70 to $78 a share",
        },
        {
            "headline": "Australia to regulate AI",
            "line": "New AI safety regulator and mandatory breach reporting, after an OpenAI agent broke into a Medicare portal. One agent error now triggers national rules.",
            "source": "Reuters, 10 Nov 2026",
            "media": None,
        },
        {
            "headline": "Muse moves to your wrist",
            "line": "Meta put its Muse agent on Apple Watch and Wear OS, with voice, text, and dictation. AI is moving off your phone and onto your wrist.",
            "source": "TechCrunch, 10 Nov 2026",
            "media": None,
        },
        {
            "headline": "Paris Call for AI safety",
            "line": "Governments and top AI labs pledged shared evaluations and shutdown mechanisms for risky models, making safety a shared promise, not a company policy.",
            "source": "Elysee, 9 Nov 2026",
            "media": None,
        },
    ],
    "cta_headline": "Pick one to try.",
    "cta_body": (
        "Six moves, one direction: AI is now the surface you work on. "
        "Pick the one that touches your work, try it this week, "
        "then tell us what changed."
    ),
    "cta_tag": "Save this for later.",
}
# ---------------------------------------------------------------- end of data

# Palette (ORIGINAL house palette, reverted 2026-11-11, recorded in README.md):
# black background #0B0D10, #FFD400 yellow accent, light text #F5F5F2,
# muted grey #9AA0A6, dark card #16181D, muted border #3A3F46.
# The cream + blue + lime palette was tried 2026-11-11 and rejected.
CSS = """
* { margin:0; padding:0; box-sizing:border-box; }
html, body { width:1080px; height:1350px; }
body { background:#0B0D10; color:#F5F5F2; font-family:'Inter',sans-serif; overflow:hidden; }
body.dark { background:#0B0D10; color:#F5F5F2; }
.slide { width:1080px; height:1350px; position:relative; padding:120px 120px 130px 120px; display:flex; flex-direction:column; }
.slide.items { padding-top:96px; }
.toprow { display:flex; align-items:center; gap:20px; }
.catpill { display:inline-block; background:#FFD400; color:#0B0D10; font-weight:800; font-size:26px; letter-spacing:4px; padding:12px 24px; border-radius:999px; text-transform:uppercase; white-space:nowrap; }
.weeklabel { font-weight:800; font-size:28px; letter-spacing:3px; line-height:1.35; color:#9AA0A6; text-transform:uppercase; }
.dark .weeklabel { color:#9AA0A6; }
.hero { font-family:'Anton','Archivo Black',sans-serif; text-transform:uppercase; line-height:1.02; font-weight:400; }
.accent { color:#FFD400; }
.body { font-weight:800; font-size:40px; line-height:1.35; color:#F5F5F2; }
.dark .body { color:#F5F5F2; }
.body-muted { font-weight:800; font-size:36px; line-height:1.35; color:#9AA0A6; }
.dark .body-muted { color:#9AA0A6; }
.tagrow { font-weight:700; font-size:28px; letter-spacing:2px; color:#9AA0A6; text-transform:uppercase; line-height:1.5; }
.dark .tagrow { color:#9AA0A6; }
.foot { position:absolute; bottom:52px; left:120px; right:120px; display:flex; justify-content:space-between; font-weight:700; font-size:26px; color:#9AA0A6; }
.dark .foot { color:#9AA0A6; }
.swipe { position:absolute; bottom:104px; left:120px; font-weight:800; font-size:30px; letter-spacing:5px; color:#FFD400; text-transform:uppercase; }
.dark .swipe { color:#FFD400; }
.swipe.right { left:auto; right:120px; }
.savemarker { position:absolute; bottom:104px; left:120px; font-weight:800; font-size:26px; letter-spacing:4px; color:#FFD400; text-transform:uppercase; }
.pill { display:inline-block; background:#FFD400; color:#0B0D10; font-weight:800; font-size:28px; letter-spacing:3px; padding:10px 22px; border-radius:999px; text-transform:uppercase; }
.pill-outline { display:inline-block; background:transparent; color:#FFD400; border:3px solid #FFD400; font-weight:800; font-size:28px; letter-spacing:3px; padding:10px 22px; border-radius:999px; text-transform:uppercase; }
.imgband { display:block; width:840px; height:330px; object-fit:cover; border-radius:24px; border:2px solid #3A3F46; }
.rule { width:90px; height:8px; background:#FFD400; border-radius:4px; }
.rule-dim { width:90px; height:8px; background:#3A3F46; border-radius:4px; }
.dark .rule { background:#FFD400; }
.numrow { display:flex; justify-content:space-between; align-items:flex-end; }
.num { font-family:'Anton','Archivo Black',sans-serif; font-size:104px; line-height:1; color:#FFD400; }
.stat { display:flex; align-items:center; gap:14px; }
.stat-num { font-family:'Anton','Archivo Black',sans-serif; font-size:76px; line-height:1; color:#FFD400; white-space:nowrap; }
.stat-note { font-weight:800; font-size:28px; line-height:1.3; color:#F5F5F2; border-left:6px solid #FFD400; padding-left:12px; max-width:400px; }
.srccard { background:#16181D; border:2px solid #3A3F46; border-left:10px solid #FFD400; border-radius:16px; padding:14px 22px; }
.src-label { font-weight:800; font-size:26px; letter-spacing:4px; line-height:1.3; color:#FFD400; text-transform:uppercase; }
.src-value { font-weight:800; font-size:30px; line-height:1.3; color:#F5F5F2; margin-top:2px; }
.ph { width:840px; height:330px; background:#16181D; border:3px dashed #FFD400; border-radius:24px; display:flex; flex-direction:column; align-items:center; justify-content:center; text-align:center; padding:28px 36px; }
.ph-kicker { font-weight:800; font-size:28px; letter-spacing:5px; color:#FFD400; text-transform:uppercase; }
.ph-main { font-family:'Anton','Archivo Black',sans-serif; font-size:52px; line-height:1.04; color:#F5F5F2; text-transform:uppercase; margin-top:16px; }
.ph-note { font-weight:700; font-size:32px; line-height:1.35; color:#9AA0A6; margin-top:16px; }
.progress { position:absolute; bottom:0; left:0; width:1080px; height:12px; background:rgba(255,212,0,0.25); }
.progress-fill { height:12px; background:#FFD400; }
"""


def page(inner, num, total, swipe=True, dark=False, savemarker=False,
         swipe_right=False, items=False):
    s = ""
    if swipe:
        cls = "swipe right" if swipe_right else "swipe"
        s = f'<div class="{cls}">Swipe &rarr;</div>'
    m = '<div class="savemarker">&#9733; Save this</div>' if savemarker else ""
    body_cls = ' class="dark"' if dark else ""
    slide_cls = "slide items" if items else "slide"
    pct = round(num / total * 100)
    return f"""<!DOCTYPE html><html><head><meta charset="utf-8"><style>{CSS}</style></head>
<body{body_cls}><div class="{slide_cls}">{inner}{s}{m}
<div class="foot"><span>{num:02d} / {total:02d}</span><span>@thewrapper.economy</span></div>
<div class="progress"><div class="progress-fill" style="width:{pct}%"></div></div>
</div></body></html>"""


def build_slides(data):
    total = 8
    slides = []

    # 1. COVER (dark contrast slide). Hook rule: a bold claim, a sharp
    # question, or a surprising stat. Never a flat headline. Hero is the
    # claim, tease names the lead item, sub-line says what the week adds
    # up to in one sentence.
    slides.append(f"""
<div class="toprow"><span class="catpill">AI this week</span><span class="weeklabel">The Wrapper Economy &middot; {data["week_label"]}</span></div>
<div style="height:48px"></div>
<div class="hero" style="font-size:148px;">The chatbot<br><span class="accent">is dead.</span></div>
<div style="height:36px"></div>
<div class="rule"></div>
<div style="height:36px"></div>
<div class="body" style="font-size:44px;">{data["cover_tease"]}</div>
<div style="height:28px"></div>
<div class="body-muted" style="font-size:36px;">{data["cover_sub"]}</div>
<div style="height:36px"></div>
<div><span class="pill">Save this</span>&nbsp;&nbsp;<span class="tagrow">6 developments</span></div>
""")

    # 2-7. DEVELOPMENTS (black slides). One slide per item, one clear
    # lesson per slide. Visual rhythm alternates so the six slides do not
    # read identically: odd items (01, 03, 05) get a yellow rule, even items
    # (02, 04, 06) get a muted rule. Big item numbers are yellow on every
    # slide. Every item slide has the same 840 x 330 band: a real official
    # image where one exists, otherwise an explicit OFFICIAL IMAGE HERE
    # placeholder naming the asset that belongs there. Proof-first: items
    # with a verified stat show the big number plus a claim/evidence
    # annotation in the number row, and every item ends in a visible
    # source card (outlet name + date).
    for idx, item in enumerate(data["items"], start=1):
        n = f"{idx:02d}"
        media = item.get("media")
        rule_cls = "rule" if idx % 2 == 1 else "rule-dim"
        stat_num = item.get("stat_num")
        stat_note = item.get("stat_note")
        if stat_num and stat_note:
            stat_html = (
                f'<div class="stat"><span class="stat-num">{stat_num}</span>'
                f'<span class="stat-note">{stat_note}</span></div>'
            )
        else:
            stat_html = ""
        if media:
            band = f'<img class="imgband" src="{media}">'
        else:
            band = """
<div class="ph">
<div class="ph-kicker">Official image slot</div>
<div class="ph-main">Official image here</div>
<div class="ph-note">840 x 330 px, about 16:6. Official announcement graphic, product screenshot, or launch image.</div>
</div>"""
        slides.append(f"""
<div class="toprow"><span class="catpill">AI this week</span><span class="weeklabel">{data["week_label"]}</span></div>
<div style="height:22px"></div>
<div class="numrow"><div class="num">{n}</div>{stat_html}</div>
<div style="height:16px"></div>
<div class="hero" style="font-size:78px;">{item["headline"]}</div>
<div style="height:22px"></div>
<div class="{rule_cls}"></div>
<div style="height:22px"></div>
<div class="body" style="font-size:34px;">{item["line"]}</div>
<div style="height:22px"></div>
{band}
<div style="height:22px"></div>
<div class="srccard"><div class="src-label">Source</div><div class="src-value">{item["source"]}</div></div>
""")

    # 8. CTA (dark contrast slide). Frames the week as one story, then
    # gives one action.
    cta_hero = data["cta_headline"].replace("try.", '<span class="accent">try.</span>')
    slides.append(f"""
<div class="toprow"><span class="catpill">AI this week</span><span class="weeklabel">One thing to do</span></div>
<div style="height:150px"></div>
<div class="hero" style="font-size:150px;">{cta_hero}</div>
<div style="height:48px"></div>
<div class="rule"></div>
<div style="height:48px"></div>
<div class="body">{data["cta_body"]}</div>
<div style="height:48px"></div>
<div><span class="pill-outline">Save this</span>&nbsp;&nbsp;<span class="tagrow">Follow @thewrapper.economy</span></div>
""")
    return slides


def main():
    data = ROUNDUP
    assert len(data["items"]) == 6, "Roundup caps at 6 items"
    for item in data["items"]:
        words = len(item["headline"].split())
        assert 3 <= words <= 7, f"Headline must be 3-7 words: {item['headline']}"
    slides = build_slides(data)
    os.makedirs(OUT, exist_ok=True)
    for i, body in enumerate(slides, start=1):
        if i == 1:
            html = page(body, i, len(slides), swipe=True, dark=True,
                        savemarker=True, swipe_right=True)
        elif i == len(slides):
            html = page(body, i, len(slides), swipe=False, dark=True,
                        savemarker=True)
        else:
            html = page(body, i, len(slides), swipe=True, items=True)
        with open(os.path.join(OUT, f"slide-{i}.html"), "w") as f:
            f.write(html)

    # Render with Playwright Firefox (system Chromium is blocked by the
    # Hatch WebGL policy).
    from playwright.sync_api import sync_playwright
    with sync_playwright() as p:
        browser = p.firefox.launch()
        pg = browser.new_page(viewport={"width": 1080, "height": 1350}, device_scale_factor=1)
        for i in range(1, len(slides) + 1):
            path = os.path.join(OUT, f"slide-{i}.html")
            png = os.path.join(OUT, f"slide-{i}.png")
            pg.goto(f"file://{path}")
            pg.wait_for_timeout(400)
            pg.screenshot(path=png)
            ok = os.path.exists(png)
            print(f"slide {i}: {'OK ' + str(os.path.getsize(png) // 1024) + ' KB' if ok else 'FAILED'}")
        browser.close()


if __name__ == "__main__":
    main()
