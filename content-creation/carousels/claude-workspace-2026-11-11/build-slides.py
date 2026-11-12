#!/usr/bin/env python3
"""Generate the 7-slide Claude workspace carousel (1080x1350 each) and render PNGs.
Design: Wrapper Economy — Anton hero, Inter 800 body, black solid bg, #FFD400 accent.
Media: official Anthropic announcement assets (og-hero.png, yt-thumb-max.jpg).
"""
import os, subprocess

OUT = os.path.expanduser("~/workspace/content-creation/carousels/claude-workspace-2026-11-11")
MEDIA = os.path.join(OUT, "media")
CHROME = "/opt/meta-chromium/chrome"

CSS = """
* { margin:0; padding:0; box-sizing:border-box; }
html, body { width:1080px; height:1350px; }
body { background:#0B0D10; color:#F5F5F2; font-family:'Inter',sans-serif; overflow:hidden; }
.slide { width:1080px; height:1350px; position:relative; padding:110px 90px 100px 90px; display:flex; flex-direction:column; }
.kicker { font-weight:800; font-size:30px; letter-spacing:6px; color:#9AA0A6; text-transform:uppercase; }
.label { font-weight:800; font-size:32px; letter-spacing:5px; color:#FFD400; text-transform:uppercase; }
.hero { font-family:'Anton','Archivo Black',sans-serif; text-transform:uppercase; line-height:1.02; font-weight:400; }
.accent { color:#FFD400; }
.body { font-weight:800; font-size:40px; line-height:1.35; color:#F5F5F2; }
.body .hl { color:#FFD400; }
.tagrow { font-weight:700; font-size:26px; letter-spacing:2px; color:#9AA0A6; text-transform:uppercase; line-height:1.5; }
.foot { position:absolute; bottom:48px; left:90px; right:90px; display:flex; justify-content:space-between; font-weight:700; font-size:26px; color:#9AA0A6; }
.swipe { position:absolute; bottom:150px; left:90px; font-weight:800; font-size:30px; letter-spacing:5px; color:#FFD400; text-transform:uppercase; }
.pill { display:inline-block; background:#FFD400; color:#0B0D10; font-weight:800; font-size:28px; letter-spacing:3px; padding:10px 22px; border-radius:999px; text-transform:uppercase; }
.imgband { display:block; width:900px; border-radius:24px; }
.rule { width:90px; height:8px; background:#FFD400; border-radius:4px; }
"""

def page(inner, swipe=True):
    s = '<div class="swipe">Swipe &rarr;</div>' if swipe else ''
    return f"""<!DOCTYPE html><html><head><meta charset="utf-8"><style>{CSS}</style></head>
<body><div class="slide">{inner}{s}
<div class="foot"><span>{{NUM}}</span><span>@thewrapper.economy</span></div>
</div></body></html>"""

SLIDES = []

# 1 — COVER
SLIDES.append("""
<div class="kicker">Fast update &middot; 11 Nov 2026</div>
<div style="height:56px"></div>
<div class="hero" style="font-size:118px;">Claude stopped<br>being a <span class="accent">chatbot</span></div>
<div style="height:52px"></div>
<img class="imgband" src="media/og-hero.png" style="height:473px; object-fit:cover;">
<div style="height:44px"></div>
<div class="body" style="font-size:38px;">Whiteboards. Sheets. Data.<br>All inside Claude.</div>
""")

# 2 — STAKE
SLIDES.append("""
<div class="label">Why it matters</div>
<div style="height:40px"></div>
<div class="hero" style="font-size:104px;">From chatbot<br>to <span class="accent">workspace</span></div>
<div style="height:48px"></div>
<div class="rule"></div>
<div style="height:48px"></div>
<div class="body">Anthropic turned Claude into where teams work &mdash; whiteboard, spreadsheet, and data, without leaving the conversation. That&rsquo;s <span class="hl">Google Workspace, Microsoft 365, Notion and Miro&rsquo;s</span> ground.</div>
""")

# 3 — WHITEBOARDS
SLIDES.append("""
<div><span class="pill">Beta</span>&nbsp;&nbsp;<span class="label">Claude Whiteboards</span></div>
<div style="height:40px"></div>
<div class="hero" style="font-size:100px;">Talk out loud.<br><span class="accent">It draws.</span></div>
<div style="height:48px"></div>
<div class="rule"></div>
<div style="height:48px"></div>
<div class="body">Talk a messy plan out loud. Claude builds the board &mdash; timeline, owners, dates. Retros grouped by theme, action items drafted.</div>
<div style="height:56px"></div>
<div class="tagrow">Exports to &middot; Doc &middot; Deck<br>Lucid &middot; Miro &middot; Vani</div>
""")

# 4 — SHEETS
SLIDES.append("""
<div><span class="pill">Beta</span>&nbsp;&nbsp;<span class="label">Claude Sheets</span></div>
<div style="height:40px"></div>
<div class="hero" style="font-size:100px;">Ask. It builds<br>the <span class="accent">sheet.</span></div>
<div style="height:48px"></div>
<div class="rule"></div>
<div style="height:48px"></div>
<div class="body">Ask for a campaign tracker. Claude builds it &mdash; tabs, formulas, formatting, dropdowns. It edits in the cells, outlines each change.</div>
<div style="height:56px"></div>
<div class="tagrow">Exports to &middot; .xlsx &middot; CSV<br>Airtable &middot; Asana &middot; monday.com &middot; Smartsheet</div>
""")

# 5 — DATA
SLIDES.append("""
<div><span class="pill">Generally available</span>&nbsp;&nbsp;<span class="label">Claude Data</span></div>
<div style="height:40px"></div>
<div class="hero" style="font-size:100px;">One source<br>of <span class="accent">truth</span></div>
<div style="height:48px"></div>
<div class="rule"></div>
<div style="height:48px"></div>
<div class="body">Dashboards is now Claude Data &mdash; generally available. Your data team certifies the metric definitions, so nobody builds on conflicting numbers. Stories, live sharing, caching, rollback.</div>
<div style="height:52px"></div>
<div class="tagrow">Partners &middot; Amplitude &middot; Mixpanel &middot; Omni<br>PostHog &middot; Sigma</div>
<div style="height:28px"></div>
<div class="tagrow" style="color:#F5F5F2;">Plus: Adobe, Atlassian, Box and Notion<br>now open as full apps beside the chat.</div>
""")

# 6 — RECAP
SLIDES.append("""
<div class="label">Recap &mdash; screenshot this</div>
<div style="height:36px"></div>
<img class="imgband" src="media/yt-thumb-max.jpg" style="height:506px; object-fit:cover;">
<div style="height:44px"></div>
<div style="font-weight:800; font-size:36px; line-height:1.55;">
<span style="color:#FFD400;">WHITEBOARDS</span> &mdash; talk it out, Claude draws the board. <span style="color:#9AA0A6;">Beta</span><br>
<span style="color:#FFD400;">SHEETS</span> &mdash; prompt it, Claude builds the spreadsheet. <span style="color:#9AA0A6;">Beta</span><br>
<span style="color:#FFD400;">DATA</span> &mdash; certified metrics, one source of truth. <span style="color:#9AA0A6;">Live</span>
</div>
<div style="height:40px"></div>
<div class="body" style="font-size:36px;">The move: Claude stops being a chatbot and becomes the workspace.</div>
<div style="height:28px"></div>
<div class="tagrow">All on paid plans &middot; Web &middot; Desktop &middot; Mobile</div>
""")

# 7 — CTA
SLIDES.append("""
<div class="label">One thing to do</div>
<div style="height:200px"></div>
<div class="hero" style="font-size:190px;">Save<br><span class="accent">this.</span></div>
<div style="height:64px"></div>
<div class="rule"></div>
<div style="height:56px"></div>
<div class="body">Next time someone says AI is just a chatbot, show them this.</div>
<div style="height:56px"></div>
<div class="tagrow">Follow @thewrapper.economy &mdash; one AI update a day.</div>
""")

os.makedirs(OUT, exist_ok=True)
for i, body in enumerate(SLIDES, start=1):
    html = page(body, swipe=(i < 7)).replace("{NUM}", f"{i}/7")
    path = os.path.join(OUT, f"slide-{i}.html")
    with open(path, "w") as f:
        f.write(html)

# Render with Playwright Firefox (system Chromium is blocked by the Hatch WebGL policy).
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    browser = p.firefox.launch()
    pg = browser.new_page(viewport={"width": 1080, "height": 1350}, device_scale_factor=1)
    for i in range(1, len(SLIDES) + 1):
        path = os.path.join(OUT, f"slide-{i}.html")
        png = os.path.join(OUT, f"slide-{i}.png")
        pg.goto(f"file://{path}")
        pg.wait_for_timeout(400)
        pg.screenshot(path=png)
        print(f"slide {i}: OK {os.path.getsize(png)//1024} KB" if os.path.exists(png) else f"slide {i}: FAILED")
    browser.close()
