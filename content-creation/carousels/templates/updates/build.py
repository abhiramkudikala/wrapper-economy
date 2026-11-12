#!/usr/bin/env python3
"""UPDATES carousel template for The Wrapper Economy.

Fast breaking-news carousel. The media does the talking, the text sits low
and quiet. Every slide: full-bleed media on the top 60 percent, lower-third
text block (headline plus one line) at the bottom. 6 slides, 1080x1350 (4:5).

To make a new update, edit the DATA block below (or pass --data post.json),
then run:  python3 build.py
Output goes to --out (default: ./sample).

Palette (ORIGINAL house palette, reverted 2026-11-11):
  black background #0B0D10, #FFD400 yellow accent, light text #F5F5F2,
  muted grey #9AA0A6, dark card #16181D, muted border #3A3F46. The
  cream + blue + lime palette was tried 2026-11-11 and rejected by
  Abhiram; the old black + yellow is better. Media keeps the official
  images; the lower-third text area is black with light type and yellow
  accents. Yellow is the accent for hooks, pills, rules, and highlights.
Typography: Anton / Archivo Black heroes, Inter 800 body. Hero line-height
1.0, body line-height 1.35, labels/kickers 32px with 6px letter-spacing,
min type 32px anywhere, spacing scale 28/36/48/64px, recap list rows
24px at 32px so five lines fit above the footer. Hero is much bigger
than body so a slide reads fast at a glance.
Hook rule: the cover/first line must be a real question, a bold claim, or a
surprising stat. Never a flat headline.
Category pill: solid yellow pill, ink text, top left of every slide.
Progress bar: thin bar at the very bottom of every slide, faint yellow
track with a yellow fill at idx/total, plus "01 / 06" style numbers in
the footer.
SAVE THIS marker: yellow pill in the footer (bottom left) on the cover and
recap slides, where the reader is most likely to save.
Before/after pattern: muted dark BEFORE box vs yellow AFTER box, circular
arrow between, X for before, check for after, each with a caption. Use it
on a slide by setting "before_after" (it replaces that slide's body lines).
Proof-first: where a slide makes a bold claim, set "proof" with a short
claim plus outlet, date, and link. It renders as a dark source strip with
a yellow left edge and an EVIDENCE annotation, and replaces that slide's
body lines.
Media slots: every slide has a 1080x780 media area (top 60 percent). Set
"media" to the official launch asset for that slide. When no official asset
exists yet, set "media" to None and the template renders a labelled dashed
placeholder box reading OFFICIAL LAUNCH IMAGE HERE, with the slot size and
aspect, instead of silently reusing another crop. Never ship a placeholder
to the feed, and never use generic stock that does not fit the words.
Rules baked in: text never smaller than 32px, text kept clear of the outer
120px on every side, no em dashes anywhere visible.

Render: HTML per slide plus Playwright Firefox to PNG. System Chromium is
blocked by the Hatch WebGL policy, so do NOT switch this to Chromium.
"""
import argparse
import json
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
DEFAULT_OUT = os.path.join(HERE, "sample")
CLAUDE_MEDIA = os.path.expanduser(
    "~/workspace/content-creation/carousels/claude-workspace-2026-11-11/media"
)

# ---------------------------------------------------------------- DATA block
# Swap these things for a new post: media, headline, lower-third lines,
# CTA, caption (caption lives in sample/caption.md, not in this script).
# Each slide:
#   media (file path, or None for the labelled OFFICIAL LAUNCH IMAGE HERE
#     placeholder; see the placeholder state in slide_html),
#   media_pos (CSS object-position), media_fit (cover = full-bleed crop,
#     contain = whole image on a media_bg colour; use contain when the
#     image has text near the edges, cover would slice it),
#   crop ([x0, y0, x1, y1] fractions, pre-cropped with PIL before render),
#   label (small yellow kicker), pill (optional yellow status pill after the
#     kicker, e.g. "Beta", "Live", "Fast update"),
#   category (yellow pill tag at the top of the slide, default
#     "FAST UPDATE"), save (True adds the yellow SAVE THIS marker to the
#     footer, bottom left; use on cover and recap), dark (True makes the
#     lower third the dark #0B0D10 panel; CTA slide only, same black as
#     every slide now, kept for clarity),
#   before_after ({"before": {"tag", "icon", "text"}, "after": {...}};
#     muted dark BEFORE vs yellow AFTER with a circular arrow between;
#     replaces the slide's body lines, use where a contrast teaches the shift),
#   proof (one string: "EVIDENCE: <claim>. <Outlet>, <date>, <link>";
#     renders as a dark source strip with a yellow edge; replaces the
#     slide's body lines, use on the slide with the boldest claim),
#   placeholder (optional note shown inside the placeholder box, naming
#     the exact official asset that belongs in the slot),
#   headline (HTML, <br> for line breaks, wrap the punch word in
#     <span class="accent">), headline_size (hero is much bigger than the
#     36px body, so the slide reads at a glance),
#   lines (lower-third body lines, one string per line, HTML allowed for
#     <span class="y"> yellow and <span class="t"> yellow-highlight highlights),
#   rule (yellow bar under the headline, default on).
DATA = {
    "title": "Claude Whiteboards, Sheets, Data",
    "date": "11 Nov 2026",
    "slides": [
        {   # 1 COVER: media + hook question + one promise line.
            # Arc: stop the scroll, name the three tools, promise the story.
            "media": os.path.join(CLAUDE_MEDIA, "og-hero.png"),
            "media_pos": "center",
            "label": "11 Nov 2026",
            "pill": "Fast update",
            "category": "FAST UPDATE",
            "save": True,
            "placeholder": "Official announcement hero image",
            "headline": 'Is the chatbot<br><span class="accent">dead yet?</span>',
            "headline_size": 96,
            "lines": ["Whiteboards. Sheets. Data. Claude just moved into "
                      "your office."],
        },
        {   # 2 STAKE: why it matters, one sentence that teaches.
            # Arc: the shift is not features, it is where work lives.
            # Before/after pattern (replaces the body lines here): muted
            # dark BEFORE, chatbot answers then forgets; yellow AFTER,
            # workspace keeps the work and owns it. Circular arrow between.
            "media": os.path.join(CLAUDE_MEDIA, "yt-thumb-max.jpg"),
            "media_pos": "center",
            "media_fit": "contain",
            "media_bg": "#BCD1CA",
            "label": "Why it matters",
            "category": "FAST UPDATE",
            "placeholder": "Official three-card graphic, all three products",
            "headline": 'From chatbot<br>to <span class="accent">workspace</span>',
            "headline_size": 72,
            "rule": False,
            "before_after": {
                "before": {"tag": "BEFORE", "icon": "\u2715",
                           "text": "Chatbot. Answers, then forgets."},
                "after": {"tag": "AFTER", "icon": "\u2713",
                          "text": "Workspace. Keeps the work, owns it."},
            },
        },
        {   # 3 THE NEWS: one key fact, media-led (Whiteboards + Sheets).
            # Arc: what Claude builds for you now. Media shows exactly
            # the two cards the words name, full frame, nothing clipped.
            "media": os.path.join(CLAUDE_MEDIA, "yt-thumb-max.jpg"),
            "media_pos": "center",
            "media_fit": "contain",
            "media_bg": "#BCD1CA",
            "crop": [0.0, 0.10, 0.665, 0.86],
            "label": "The news",
            "pill": "Beta",
            "category": "FAST UPDATE",
            "placeholder": "Official Whiteboards and Sheets product cards",
            "headline": 'Talk it out.<br><span class="accent">Claude builds it.</span>',
            "headline_size": 84,
            "lines": ["Talk becomes a board. A prompt becomes tabs, "
                      "formulas, and dropdowns."],
        },
        {   # 4 THE NEWS: one key fact, media-led (Data).
            # Arc: the trust layer. Media shows the Sheets and Data cards
            # whole (contain, not a clipped cover crop), Data is the point.
            # Proof-first: the boldest claim in the sample ("One source of
            # truth") gets an EVIDENCE strip, outlet, date, and link,
            # replacing the body lines on this slide.
            "media": os.path.join(CLAUDE_MEDIA, "yt-thumb-max.jpg"),
            "media_pos": "center",
            "media_fit": "contain",
            "media_bg": "#BCD1CA",
            "crop": [0.335, 0.10, 1.0, 0.86],
            "label": "The news",
            "pill": "Live",
            "category": "FAST UPDATE",
            "placeholder": "Official Sheets and Data product cards",
            "headline": 'One source<br>of <span class="accent">truth</span>',
            "headline_size": 72,
            "rule": False,
            "proof": ("EVIDENCE: Certified metrics, one number for all. "
                      "Anthropic, 10 Nov 2026, "
                      "claude.com/resources/articles/sheets-whiteboards-data"),
        },
        {   # 5 RECAP: the whole update as a short list, screenshot slide.
            # Arc: the takeaway in one screen. Each line teaches one
            # product in one breath, status on a yellow highlight, then the fine print.
            "media": os.path.join(CLAUDE_MEDIA, "yt-thumb-max.jpg"),
            "media_pos": "center",
            "media_fit": "contain",
            "media_bg": "#BCD1CA",
            "label": "Recap",
            "pill": "Screenshot this",
            "category": "FAST UPDATE",
            "save": True,
            "placeholder": "Official three-card graphic, all three products",
            "headline": "",
            "headline_size": 84,
            "lines": [
                '<span class="y">WHITEBOARDS</span> Talk it out, Claude '
                'draws it. <span class="t">Beta.</span>',
                '<span class="y">SHEETS</span> Prompt it, Claude builds '
                'the sheet. <span class="t">Beta.</span>',
                '<span class="y">DATA</span> Certified metrics, one number '
                'for all. <span class="t">Live.</span>',
                '<span class="dim">Partners: Amplitude, Mixpanel, Omni, '
                'PostHog, Sigma.</span>',
                '<span class="dim">Paid plans only. Web, desktop, '
                'mobile.</span>',
            ],
            "list": True,
        },
        {   # 6 CTA: one action, save.
            # Arc: close the loop. The hook asked a question, this slide
            # tells the reader what to do with the answer.
            "media": os.path.join(CLAUDE_MEDIA, "og-hero.png"),
            "media_pos": "center 12%",
            "label": "One thing to do",
            "category": "FAST UPDATE",
            "dark": True,
            "placeholder": "Official announcement hero image",
            "headline": 'Save<br><span class="accent">this.</span>',
            "headline_size": 116,
            "rule": False,
            "lines": ["Next time someone says AI is just a chatbot, "
                      "show them this."],
        },
    ],
}
# ---------------------------------------------------------------- /DATA block

CSS = """
* { margin:0; padding:0; box-sizing:border-box; }
html, body { width:1080px; height:1350px; }
body { background:#0B0D10; color:#F5F5F2; font-family:'Inter',sans-serif; overflow:hidden; }
.slide { width:1080px; height:1350px; position:relative; background:#0B0D10; }
.media { width:1080px; height:780px; overflow:hidden; position:relative; }
.media img { width:100%; height:100%; object-fit:cover; }
.media.placeholder { background:#0B0D10; display:flex; align-items:center; justify-content:center; }
.ph-box { width:840px; border:3px dashed #FFD400; border-radius:24px; padding:64px 48px; text-align:center; background:#16181D; }
.ph-title { font-family:'Anton','Archivo Black',sans-serif; font-size:64px; line-height:1.04; letter-spacing:2px; color:#F5F5F2; text-transform:uppercase; }
.ph-meta { margin-top:28px; font-weight:800; font-size:36px; line-height:1.35; color:#FFD400; }
.ph-note { margin-top:28px; font-weight:700; font-size:32px; line-height:1.35; color:#9AA0A6; }
.cat { position:absolute; top:36px; left:36px; z-index:5; background:#FFD400;
  color:#0B0D10; font-weight:800; font-size:32px; letter-spacing:3px;
  padding:10px 22px; border-radius:999px; text-transform:uppercase; white-space:nowrap; }
.swipe { position:absolute; top:36px; right:36px; background:#FFD400;
  color:#0B0D10; font-weight:800; font-size:32px; letter-spacing:3px;
  padding:10px 22px; border-radius:999px; text-transform:uppercase; }
.lower { height:570px; padding:40px 120px 0 120px; position:relative; background:#0B0D10; }
.lower.dark { background:#0B0D10; color:#F5F5F2; }
.label { display:flex; align-items:center; gap:24px; font-weight:800; font-size:32px; letter-spacing:6px; color:#FFD400;
  text-transform:uppercase; }
.dark .label { color:#FFD400; }
.pill { display:inline-block; color:#FFD400; border:2px solid #FFD400; background:rgba(255,212,0,0.08);
  border-radius:999px; padding:6px 18px; font-size:32px; letter-spacing:3px; font-weight:800; text-transform:uppercase; white-space:nowrap; }
.dark .pill { color:#FFD400; border-color:#FFD400; background:rgba(255,212,0,0.12); }
.hero { font-family:'Anton','Archivo Black',sans-serif; text-transform:uppercase;
  line-height:1.0; font-weight:400; margin-top:28px; color:#F5F5F2; }
.dark .hero { color:#F5F5F2; }
.accent { color:#FFD400; }
.dark .accent { color:#FFD400; }
.rule { width:90px; height:8px; background:#FFD400; border-radius:4px; margin-top:28px; }
.dark .rule { background:#FFD400; }
.line { font-weight:800; font-size:36px; line-height:1.35; color:#F5F5F2; margin-top:28px; }
.dark .line { color:#F5F5F2; }
.line .y { color:#FFD400; }
.dark .line .y { color:#FFD400; }
.line .t { color:#0B0D10; background:#FFD400; padding:2px 10px; border-radius:8px; }
.line .dim { color:#9AA0A6; }
.dark .line .dim { color:#9AA0A6; }
.list .line { font-size:32px; line-height:1.35; margin-top:20px; }
.tight { padding-top:32px; }
.tight .hero { margin-top:12px; }
.tight .rule { margin-top:20px; }
.tight .line { margin-top:20px; }
.tight .ba { margin-top:16px; }
.tight .ba-box { padding:18px 24px; }
.tight .ba-text { margin-top:8px; }
.tight .proof { margin-top:16px; padding:16px 24px; }
.ba { display:flex; gap:36px; margin-top:24px; position:relative; }
.ba-box { flex:1; border-radius:20px; padding:24px 26px; }
.ba-before { background:#1A1D22; border:3px solid #3A3F46; }
.ba-after { background:#FFD400; }
.ba-tag { display:flex; align-items:center; gap:14px; font-weight:800; font-size:32px; letter-spacing:4px; text-transform:uppercase; }
.ba-before .ba-tag { color:#9AA0A6; }
.ba-after .ba-tag { color:#0B0D10; }
.ba-ico { display:inline-flex; align-items:center; justify-content:center; width:52px; height:52px; border-radius:50%; font-size:34px; font-weight:800; flex:none; }
.ba-before .ba-ico { background:#3A3F46; color:#F5F5F2; }
.ba-after .ba-ico { background:#0B0D10; color:#FFD400; }
.ba-text { font-weight:800; font-size:32px; line-height:1.35; color:#F5F5F2; margin-top:14px; }
.ba-after .ba-text { color:#0B0D10; }
.ba-arrow { position:absolute; left:50%; top:50%; transform:translate(-50%,-50%); width:64px; height:64px; border-radius:50%; background:#FFD400; color:#0B0D10; display:flex; align-items:center; justify-content:center; font-size:36px; font-weight:800; border:4px solid #0B0D10; z-index:2; }
.proof { margin-top:24px; background:#16181D; border-left:12px solid #FFD400; border-top:2px solid #3A3F46; border-right:2px solid #3A3F46; border-bottom:2px solid #3A3F46; border-radius:16px; padding:22px 26px; font-weight:800; font-size:32px; line-height:1.35; color:#F5F5F2; }
.proof .ev { color:#FFD400; }
.foot { position:absolute; bottom:32px; left:120px; right:120px; display:flex;
  justify-content:space-between; align-items:center; font-weight:700; font-size:32px; color:#9AA0A6; }
.dark .foot { color:#9AA0A6; }
.foot-left { display:flex; align-items:center; gap:20px; }
.save { background:#FFD400; color:#0B0D10; font-weight:800; font-size:32px; letter-spacing:2px;
  padding:4px 18px; border-radius:999px; text-transform:uppercase; white-space:nowrap; }
.progress { position:absolute; bottom:0; left:0; width:1080px; height:12px; background:rgba(255,212,0,0.25); }
.progress .fill { height:12px; background:#FFD400; }
"""


def media_uri(path):
    from pathlib import Path
    p = Path(os.path.expanduser(path))
    if not p.is_absolute():
        p = Path(os.getcwd()) / p
    if not p.exists():
        print(f"WARNING: media file missing: {p}", file=sys.stderr)
    return p.as_uri()


def placeholder_html(slide):
    note = slide.get("placeholder") or (
        "Replace with the official launch image. "
        "If none yet, use stock clearly marked as stock.")
    return f"""<div class="ph-box">
<div class="ph-title">Official launch image here</div>
<div class="ph-meta">1080 &times; 780 &middot; top 60% of slide &middot; 1.38:1</div>
<div class="ph-note">{note}</div>
</div>"""


def before_after_html(ba):
    def box(side, cls):
        return (f'<div class="ba-box {cls}"><div class="ba-tag">'
                f'<span class="ba-ico">{side["icon"]}</span>'
                f'<span>{side["tag"]}</span></div>'
                f'<div class="ba-text">{side["text"]}</div></div>')
    return (f'<div class="ba">{box(ba["before"], "ba-before")}'
            f'<div class="ba-arrow">&rarr;</div>'
            f'{box(ba["after"], "ba-after")}</div>')


def proof_html(proof):
    # "EVIDENCE: ..." renders with the EVIDENCE word in yellow, the rest light.
    head, _, rest = proof.partition(":")
    inner = (f'<span class="ev">{head}:</span>{rest}' if rest
             else proof)
    return f'<div class="proof">{inner}</div>'


def slide_html(slide, idx, total, swipe, media_path):
    swipe_chip = '<div class="swipe">Swipe &rarr;</div>' if swipe else ""
    cat = (f'<div class="cat">{slide.get("category", "FAST UPDATE")}</div>')
    hero = ""
    if slide.get("headline"):
        hero = (f'<div class="hero" style="font-size:'
                f'{slide.get("headline_size", 84)}px;">{slide["headline"]}</div>')
    rule = '<div class="rule"></div>' if (hero and slide.get("rule", True)) else ""
    list_cls = " list" if slide.get("list") else ""
    tight_cls = " tight" if (slide.get("before_after") or slide.get("proof")) else ""
    dark_cls = " dark" if slide.get("dark") else ""
    lines = "".join(
        f'<div class="line" style="margin-top:{20 if j == 0 else 20}px">{ln}</div>'
        if slide.get("list") else f'<div class="line">{ln}</div>'
        for j, ln in enumerate(slide.get("lines", [])))
    extra = ""
    if slide.get("before_after"):
        extra = before_after_html(slide["before_after"])
    elif slide.get("proof"):
        extra = proof_html(slide["proof"])
    if media_path is None:
        media_block = (f'<div class="media placeholder">{cat}{swipe_chip}'
                       f'{placeholder_html(slide)}</div>')
    else:
        fit = slide.get("media_fit", "cover")
        bg = slide.get("media_bg", "#0B0D10")
        media_block = (f'<div class="media" style="background:{bg};">{cat}<img src="{media_uri(media_path)}" '
                       f'style="object-fit:{fit}; object-position:{slide.get("media_pos", "center")};">{swipe_chip}</div>')
    pill = (f'<span class="pill">{slide["pill"]}</span>'
            if slide.get("pill") else "")
    label = (f'<div class="label"><span>{slide.get("label", "")}</span>{pill}</div>'
             if slide.get("label") or pill else "")
    save = '<span class="save">Save this</span>' if slide.get("save") else ""
    pct = round(idx / total * 100)
    return f"""<!DOCTYPE html><html><head><meta charset="utf-8"><style>{CSS}</style></head>
<body><div class="slide">
{media_block}
<div class="lower{list_cls}{tight_cls}{dark_cls}">
{label}
{hero}{rule}{lines}{extra}
<div class="foot"><span class="foot-left">{save}<span>{idx:02d} / {total:02d}</span></span><span>@thewrapper.economy</span></div>
</div><div class="progress"><div class="fill" style="width:{pct}%"></div></div></div></body></html>"""


def prepare_media(slide, idx, out):
    """Resolve a slide's media path, pre-cropping with PIL if crop is set.

    Returns None when the slide has no official media yet, which renders
    the labelled placeholder box instead of reusing another crop.
    """
    path = slide.get("media")
    if not path:
        return None
    crop = slide.get("crop")
    if not crop:
        return path
    from PIL import Image
    im = Image.open(os.path.expanduser(path)).convert("RGB")
    w, h = im.size
    box = (int(w * crop[0]), int(h * crop[1]), int(w * crop[2]), int(h * crop[3]))
    crop_dir = os.path.join(out, "crops")
    os.makedirs(crop_dir, exist_ok=True)
    dest = os.path.join(crop_dir, f"slide-{idx}.png")
    im.crop(box).save(dest)
    return dest


def load_data(path):
    with open(path) as f:
        data = json.load(f)
    for slide in data["slides"]:
        media = slide.get("media")
        if media and not os.path.isabs(media):
            slide["media"] = os.path.join(os.path.dirname(os.path.abspath(path)),
                                          media)
    return data


def main():
    ap = argparse.ArgumentParser(description="Render the UPDATES carousel template.")
    ap.add_argument("--data", help="JSON file with a DATA block (default: built-in sample)")
    ap.add_argument("--out", default=DEFAULT_OUT, help="Output folder for slide PNGs")
    args = ap.parse_args()

    data = load_data(args.data) if args.data else DATA
    slides = data["slides"]
    out = os.path.abspath(os.path.expanduser(args.out))
    html_dir = os.path.join(out, "html")
    os.makedirs(html_dir, exist_ok=True)

    for i, slide in enumerate(slides, start=1):
        media_path = prepare_media(slide, i, out)
        html = slide_html(slide, i, len(slides), swipe=(i < len(slides)), media_path=media_path)
        with open(os.path.join(html_dir, f"slide-{i}.html"), "w") as f:
            f.write(html)

    # Render with Playwright Firefox (system Chromium is blocked by the
    # Hatch WebGL policy).
    from playwright.sync_api import sync_playwright
    with sync_playwright() as p:
        browser = p.firefox.launch()
        pg = browser.new_page(viewport={"width": 1080, "height": 1350},
                              device_scale_factor=1)
        for i in range(1, len(slides) + 1):
            path = os.path.join(html_dir, f"slide-{i}.html")
            png = os.path.join(out, f"slide-{i}.png")
            pg.goto(f"file://{path}")
            pg.wait_for_timeout(400)
            pg.screenshot(path=png)
            ok = os.path.exists(png)
            print(f"slide {i}: {'OK ' + str(os.path.getsize(png) // 1024) + ' KB' if ok else 'FAILED'}")
        browser.close()


if __name__ == "__main__":
    main()
