#!/usr/bin/env python3
"""Explainer carousel template for The Wrapper Economy.

Renders a 7-slide 1080x1350 (4:5) carousel that explains ONE AI concept so a
non-technical reader gets it. Diagram-led, black background, Anton hero,
Inter 800 body, original house palette: black + #FFD400 yellow accent.
Diagrams are built in HTML/CSS, not photos.

PALETTE (ORIGINAL house palette, reverted 2026-11-11):
  black background #0B0D10, #FFD400 yellow accent, light text #F5F5F2,
  muted grey #9AA0A6, dark card #16181D, muted border #3A3F46. The
  cream + blue + lime palette was tried 2026-11-11 and rejected by
  Abhiram; the old black + yellow is better. Diagram panel bg dark
  #16181D, borders yellow/muted, light text, yellow for structure/arrows,
  yellow for the positive/outcome elements.

VISUAL SYSTEM:
  - [CATEGORY] pill: solid yellow pill, ink text, top left of every slide
    (category from DATA, default "EXPLAINER").
  - [SAVE THIS] marker: yellow pill in the footer (bottom left) on the cover
    and summary slides, where the reader is most likely to save.
  - Progress bar: thin bar at the very bottom of every slide, faint yellow
    track with a yellow fill at idx/total, plus "01 / 07" style numbers in
    the footer.
  - Before/after pattern: muted dark BEFORE box vs yellow AFTER box, a
    circular arrow between them, an X icon for before, a check icon for
    after, each side with a caption. See render_diagram "before_after".
  - Proof-first: where a slide makes a bold claim, a proof card (dark
    source strip, yellow left edge, "EVIDENCE" annotation, outlet + date).
    Applied to the stake slide and the summary slide in the sample.

TYPOGRAPHY: Anton/Archivo Black heroes, Inter 800 body. Hero line-height
1.0, body line-height 1.34, labels/kickers 32px with 5-6px letter-spacing,
min type 32px anywhere, vertical spacing scale 28/36/48/64px. The hero is
much bigger than the body so a slide reads at a glance.

HOOK RULE: the cover/first line must be a real question, a bold claim, or a
surprising stat. Never a flat headline.

HOW TO MAKE A NEW POST: edit the DATA block below (or pass --data post.json
with the same shape), then run:  python3 build.py [--data post.json] [--out DIR]
Slides render with Playwright Firefox. System Chromium is blocked by the
Hatch WebGL policy, so do NOT switch the renderer to Chromium.

DATA SHAPE:
  category       : str   (yellow pill tag, top of every slide, e.g. "Explainer")
  cover_question : str   (6 words or fewer, a real question or a key term)
  cover_promise  : str   (one line of promise under the question)
  cover_chips    : list[str] (up to 3 short chips under the promise)
  stake_hero     : str   (big line, the second cover)
  stake_body    : str   (one sentence: why this matters)
  stake_echo    : str   (one short line that restates the core contrast)
  stake_proof   : str   (optional, proof card: "EVIDENCE: <claim>. <Outlet>, <date>.")
  steps          : list of 3 dicts, each:
      n, title, status, hero, body (at most 25 words),
      diagram: {"type": "flow"|"sheet"|"before_after",
                ...type-specific fields, see renderers below}
        OR media: {"src": "media/launch.png",
                   "source": "Anthropic, 10 Nov 2026"}
        (one or the other, never both; neither renders a dashed
        "OFFICIAL IMAGE OR DIAGRAM HERE" placeholder box)
      footnote   : str   (one line: exports, partners, or a stat)
  summary_title  : str
  summary_nodes  : list[str] (4 nodes, the whole concept as one flow)
  summary_line   : str   (the takeaway line under the flow)
  summary_proof  : str   (optional, proof card, same "EVIDENCE: ..." shape)
  cta_hero       : str   (the one action, e.g. "Comment WORKSPACE")
  cta_body       : str   (one line telling the reader what to do)
  cta_follow     : str   (one short follow line)

  before_after diagram fields: before_title, before_lines, before_caption
  (optional), after_title, after_lines, after_caption (optional). Renders
  muted dark BEFORE (X icon) vs yellow AFTER (check icon) with a circular
  arrow between and a caption under each side.

RULES (permanent, do not break):
  - No em dash character anywhere in visible text. Use commas,
    full stops, or restructure the sentence.
  - All slide text stays clear of the outer 120px on every side.
  - No type smaller than 32px anywhere on a slide.
"""
import argparse
import json
import os
import sys

# ---------------------------------------------------------------- DATA block
# Sample post: "workspace AI", built from the Anthropic Claude
# Whiteboards / Sheets / Data launch, announced 10 Nov 2026.
# Swap this block (or pass --data) to make a new explainer.
DATA = {
    "category": "Explainer",
    "cover_question": "The chatbot is <span class=\"accent\">dead.</span>",
    "cover_promise": "Anthropic just turned Claude into the office. Boards, sheets, dashboards, all inside one chat.",
    "cover_chips": ["BOARD", "SHEET", "DASHBOARD"],
    "stake_hero": "The surface is the <span class=\"accent\">workflow</span>",
    "stake_body": "A chatbot answers and forgets, but a workspace keeps your work, so leaving means rebuilding it.",
    "stake_echo": "Whoever owns the surface owns the workflow.",
    "stake_proof": "EVIDENCE: Whiteboards and Sheets are in beta, Data is generally available. Anthropic, 10 Nov 2026.",
    "steps": [
        {
            "n": 1,
            "title": "Whiteboards",
            "status": "Beta",
            "hero": "Talk it out. It draws the <span class=\"accent\">board.</span>",
            "body": "Say the plan out loud. Claude turns it into a board with timeline, owners and dates. Retros group by theme, actions draft themselves.",
            "diagram": {
                "type": "flow",
                "boxes": [
                    ("YOU TALK", "a messy plan,\nout loud"),
                    ("CLAUDE BUILDS", "timeline, owners,\ndates"),
                    ("THE BOARD", "retros grouped,\nactions drafted"),
                ],
            },
            "footnote": "Exports to a doc or deck, or to <b>Lucid, Miro, Vani by Zoho</b>.",
        },
        {
            "n": 2,
            "title": "Sheets",
            "status": "Beta",
            "hero": "Ask once. Get a <span class=\"accent\">spreadsheet.</span>",
            "body": "One prompt builds the tracker: tabs, formulas, dropdowns. Claude edits in the cells and outlines every change.",
            "diagram": {
                "type": "sheet",
                "tabs": ["Tracker", "Budget"],
                "rows": [
                    ["Task", "Owner", "Due"],
                    ["Launch plan", "Priya", "Nov 20"],
                    ["Budget", "Arjun", "=SUM(B2:B9)"],
                ],
                "note": "Every edit outlined, in the cells",
            },
            "footnote": "Exports to <b>.xlsx or CSV</b>. Continues in <b>Airtable, Asana, monday.com, Smartsheet</b>.",
        },
        {
            "n": 3,
            "title": "Data",
            "status": "Generally available",
            "hero": "One number <span class=\"accent\">everyone</span> trusts.",
            "body": "Your data team certifies each metric once, so every dashboard agrees. Adobe, Atlassian, Box, Notion open as full apps beside the chat.",
            "diagram": {
                "type": "before_after",
                "before_title": "BEFORE",
                "before_lines": ["Team A: 42", "Team B: 57", "Team C: 31"],
                "before_caption": "Three answers.",
                "after_title": "AFTER",
                "after_lines": ["One definition", "Everyone agrees"],
                "after_caption": "One answer.",
            },
            "footnote": "Partners: <b>Amplitude, Mixpanel, Omni, PostHog, Sigma</b>.",
        },
    ],
    "summary_title": "The whole idea, in one flow",
    "summary_nodes": [
        "ASK IN CHAT",
        "BOARD, SHEET, DASHBOARD",
        "WORK LIVES INSIDE CLAUDE",
        "LEAVING MEANS REBUILDING",
    ],
    "summary_line": "Whoever owns the surface owns the workflow. That is why this is a move against Google Workspace, Microsoft 365, Notion and Miro.",
    "summary_proof": "EVIDENCE: Boards, sheets and dashboards now live inside Claude. Anthropic, 10 Nov 2026.",
    "cta_hero": "Comment <span class=\"accent\">WORKSPACE</span>",
    "cta_body": "Would you move your work into Claude, or keep it where it is?",
    "cta_follow": "Follow @thewrapper.economy, one AI idea a day.",
}

# ------------------------------------------------------------------- CSS
CSS = """
/* PALETTE (ORIGINAL house palette, reverted 2026-11-11):
   black background #0B0D10, #FFD400 yellow accent, light text #F5F5F2,
   muted grey #9AA0A6, dark card #16181D, muted border #3A3F46. The
   cream + blue + lime palette was tried 2026-11-11 and rejected by
   Abhiram; the old black + yellow is better. Diagram panel bg dark
   #16181D, borders yellow/muted, light text, yellow for structure/arrows,
   yellow for the positive/outcome elements. */
* { margin:0; padding:0; box-sizing:border-box; }
html, body { width:1080px; height:1350px; }
body { background:#0B0D10; color:#F5F5F2; font-family:'Inter',sans-serif; overflow:hidden; }
.slide { width:1080px; height:1350px; position:relative; padding:120px 130px 130px 130px; display:flex; flex-direction:column; background:#0B0D10; color:#F5F5F2; }
.kicker { font-weight:800; font-size:32px; letter-spacing:6px; color:#9AA0A6; text-transform:uppercase; }
.label { font-weight:800; font-size:32px; letter-spacing:6px; color:#FFD400; text-transform:uppercase; }
.hero { font-family:'Anton','Archivo Black',sans-serif; text-transform:uppercase; line-height:1.0; font-weight:400; color:#F5F5F2; }
.accent { color:#FFD400; }
.body { font-weight:800; font-size:38px; line-height:1.34; color:#F5F5F2; }
.body .hl { color:#FFD400; }
.foot { position:absolute; bottom:52px; left:130px; right:130px; display:flex; justify-content:space-between; align-items:center; font-weight:700; font-size:32px; color:#9AA0A6; }
.swipe { position:absolute; bottom:140px; left:130px; font-weight:800; font-size:32px; letter-spacing:5px; color:#FFD400; text-transform:uppercase; }
.pill { display:inline-block; background:#FFD400; color:#0B0D10; font-weight:800; font-size:32px; letter-spacing:2px; padding:10px 24px; border-radius:999px; text-transform:uppercase; }
.rule { width:90px; height:8px; background:#FFD400; border-radius:4px; }
.chip { display:inline-block; border:3px solid #FFD400; color:#FFD400; font-weight:800; font-size:32px; letter-spacing:3px; padding:12px 26px; border-radius:999px; text-transform:uppercase; margin-right:18px; }
.footnote { font-weight:700; font-size:32px; line-height:1.38; color:#9AA0A6; }
.footnote b { color:#FFD400; }
/* category pill: yellow pill, ink text, top left of every slide */
.catpill { position:absolute; top:44px; left:130px; background:#FFD400; color:#0B0D10; font-weight:800; font-size:32px; letter-spacing:3px; padding:10px 24px; border-radius:999px; text-transform:uppercase; z-index:5; }
/* SAVE THIS marker: yellow pill in the footer, bottom left, cover + summary */
.savepill { display:inline-block; background:#FFD400; color:#0B0D10; font-weight:800; font-size:32px; letter-spacing:2px; padding:8px 20px; border-radius:999px; text-transform:uppercase; margin-right:20px; vertical-align:middle; }
/* progress bar: thin bar at the very bottom, faint yellow track, yellow fill */
.progress { position:absolute; bottom:0; left:0; width:1080px; height:12px; background:rgba(255,212,0,0.25); }
.progress .fill { height:100%; background:#FFD400; }
/* proof-first: dark source strip, yellow left edge, EVIDENCE annotation */
.proof { background:#16181D; border:3px solid #3A3F46; border-left:14px solid #FFD400; border-radius:18px; padding:18px 28px; }
.proof .ptag { font-weight:800; font-size:32px; letter-spacing:3px; color:#FFD400; text-transform:uppercase; }
.proof .ptext { font-weight:700; font-size:32px; line-height:1.35; color:#F5F5F2; margin-top:10px; }
/* diagrams */
.diagram { background:#16181D; border:3px solid #FFD400; border-radius:24px; padding:28px; }
.steplabel { font-weight:800; font-size:32px; letter-spacing:2px; color:#F5F5F2; text-transform:uppercase; white-space:nowrap; }
.stepstatus { font-weight:800; font-size:32px; letter-spacing:2px; color:#FFD400; text-transform:uppercase; white-space:nowrap; }
.stephead { display:flex; align-items:center; gap:20px; }
.flowrow { display:flex; align-items:stretch; justify-content:space-between; }
.flowbox { flex:1; background:#0B0D10; border:3px solid #3A3F46; border-radius:18px; padding:24px 14px; text-align:center; }
.flowbox.hot { background:#FFD400; border-color:#FFD400; }
.flowbox .t { font-weight:800; font-size:34px; letter-spacing:1px; color:#FFD400; text-transform:uppercase; line-height:1.25; }
.flowbox.hot .t { color:#0B0D10; }
.flowbox .s { font-weight:700; font-size:32px; line-height:1.3; color:#F5F5F2; margin-top:12px; white-space:pre-line; }
.flowbox.hot .s { color:#0B0D10; }
.flowarrow { align-self:center; font-weight:800; font-size:44px; color:#FFD400; padding:0 10px; }
.sheetgrid { width:100%; border-collapse:collapse; font-weight:700; font-size:34px; }
.sheetgrid td, .sheetgrid th { border:2px solid #3A3F46; padding:14px 18px; text-align:left; color:#F5F5F2; }
.sheetgrid th { background:#FFD400; color:#0B0D10; font-weight:800; text-transform:uppercase; letter-spacing:1px; }
.sheetgrid td.formula { color:#FFD400; font-weight:800; }
.sheettabs { margin-bottom:20px; }
.sheettab { display:inline-block; background:#FFD400; color:#0B0D10; font-weight:800; font-size:32px; padding:10px 24px; border-radius:12px 12px 0 0; margin-right:12px; text-transform:uppercase; }
.sheettab.off { background:#3A3F46; color:#FFD400; }
.sheetnote { margin-top:16px; font-weight:800; font-size:34px; color:#FFD400; }
/* before/after pattern: muted dark BEFORE vs yellow AFTER, circular arrow between,
   X for before, check for after, each side with a caption */
.bacol { display:flex; gap:16px; align-items:stretch; }
.babox { flex:1; border-radius:18px; padding:22px 20px; }
.babox.before { background:#1A1D22; border:3px solid #3A3F46; }
.babox.after { background:#FFD400; border:3px solid #FFD400; }
.babox .bt { font-weight:800; font-size:32px; letter-spacing:3px; margin-bottom:12px; }
.babox.before .bt { color:#9AA0A6; }
.babox.after .bt { color:#0B0D10; }
.babox .bl { font-weight:700; font-size:32px; line-height:1.45; color:#F5F5F2; }
.babox.after .bl { color:#0B0D10; }
.babox .bcaption { font-weight:800; font-size:32px; line-height:1.35; color:#9AA0A6; margin-top:12px; }
.babox.after .bcaption { color:#0B0D10; }
.bacirc { align-self:center; flex-shrink:0; width:76px; height:76px; border-radius:50%; background:#FFD400; color:#0B0D10; display:flex; align-items:center; justify-content:center; font-weight:800; font-size:44px; }
.sumflow { display:flex; flex-direction:column; align-items:center; }
.sumnode { width:100%; text-align:center; background:#16181D; border:3px solid #3A3F46; border-radius:18px; padding:18px 20px; font-weight:800; font-size:38px; letter-spacing:1px; color:#F5F5F2; text-transform:uppercase; }
.sumnode.hot { background:#FFD400; border-color:#FFD400; color:#0B0D10; }
.sumarrow { font-weight:800; font-size:44px; color:#FFD400; line-height:1.0; padding:0; }
/* optional official-media slot on step slides */
.mediaframe img { width:100%; max-height:200px; object-fit:cover; border-radius:12px; display:block; }
.medialabel { font-weight:800; font-size:32px; letter-spacing:5px; color:#FFD400; text-transform:uppercase; margin-bottom:16px; }
.mediacaption { margin-top:16px; font-weight:700; font-size:32px; line-height:1.38; color:#9AA0A6; }
.mediacaption b { color:#FFD400; }
.mediaph { border:3px dashed #FFD400; display:flex; align-items:center; justify-content:center; min-height:280px; }
.phtext { font-weight:800; font-size:32px; letter-spacing:3px; color:#FFD400; text-transform:uppercase; text-align:center; }
/* dark contrast slide (CTA only): same black as every slide now; overrides kept for clarity */
.slide.dark { background:#0B0D10; color:#F5F5F2; }
.dark .hero { color:#F5F5F2; }
.dark .accent { color:#FFD400; }
.dark .label { color:#FFD400; }
.dark .rule { background:#FFD400; }
.dark .body { color:#F5F5F2; }
.dark .footnote { color:#9AA0A6; }
.dark .foot { color:#9AA0A6; }
.dark .swipe { color:#FFD400; }
"""

# -------------------------------------------------------------- diagram HTML
def render_diagram(d):
    t = d["type"]
    if t == "flow":
        parts = []
        boxes = d["boxes"]
        for i, (title, sub) in enumerate(boxes):
            if i:
                parts.append('<div class="flowarrow">&rarr;</div>')
            hot = " hot" if i == len(boxes) - 1 else ""
            parts.append(
                f'<div class="flowbox{hot}"><div class="t">{title}</div>'
                f'<div class="s">{sub}</div></div>'
            )
        return f'<div class="diagram"><div class="flowrow">{"".join(parts)}</div></div>'
    if t == "sheet":
        tabs = "".join(
            f'<span class="sheettab{" off" if i else ""}">{tab}</span>'
            for i, tab in enumerate(d["tabs"])
        )
        rows = []
        for r, row in enumerate(d["rows"]):
            tag = "th" if r == 0 else "td"
            cells = "".join(
                f'<{tag} class="formula">{c}</{tag}>' if c.startswith("=") else f"<{tag}>{c}</{tag}>"
                for c in row
            )
            rows.append(f"<tr>{cells}</tr>")
        return (
            f'<div class="diagram"><div class="sheettabs">{tabs}</div>'
            f'<table class="sheetgrid">{"".join(rows)}</table>'
            f'<div class="sheetnote">&#10003; {d["note"]}</div></div>'
        )
    if t == "before_after":
        before = "<br>".join(d["before_lines"])
        after = "<br>".join(d["after_lines"])
        bcap = f'<div class="bcaption">{d["before_caption"]}</div>' if d.get("before_caption") else ""
        acap = f'<div class="bcaption">{d["after_caption"]}</div>' if d.get("after_caption") else ""
        return (
            '<div class="diagram"><div class="bacol">'
            f'<div class="babox before"><div class="bt">&#10005; {d["before_title"]}</div>'
            f'<div class="bl">{before}</div>{bcap}</div>'
            '<div class="bacirc">&rarr;</div>'
            f'<div class="babox after"><div class="bt">&#10003; {d["after_title"]}</div>'
            f'<div class="bl">{after}</div>{acap}</div>'
            "</div></div>"
        )
    raise ValueError(f"unknown diagram type: {t}")


def render_step_visual(s):
    """One step's visual, in the diagram area: either a diagram, an
    official image, or a clearly labelled placeholder. A step carries a
    diagram OR a media field, never both."""
    if s.get("media"):
        m = s["media"]
        assert m.get("src") and m.get("source"), (
            "media needs src (image path) and source (outlet + date)")
        return (
            '<div class="diagram mediaframe">'
            '<div class="medialabel">Official image</div>'
            f'<img src="{m["src"]}" alt="">'
            f'<div class="mediacaption">Source: <b>{m["source"]}</b></div></div>'
        )
    if s.get("diagram"):
        return render_diagram(s["diagram"])
    return (
        '<div class="diagram mediaph">'
        '<div class="phtext">Official image or diagram here</div></div>'
    )


def render_proof(text):
    """Proof-first card: dark source strip, yellow left edge, EVIDENCE
    annotation. Text is one string: "EVIDENCE: <claim>. <Outlet>, <date>."
    Only used where a slide makes a bold claim."""
    assert text.startswith("EVIDENCE:"), "proof text must start with EVIDENCE:"
    claim = text[len("EVIDENCE:"):].strip()
    return (
        '<div class="proof"><div class="ptag">Evidence</div>'
        f'<div class="ptext">{claim}</div></div>'
    )


def render_summary(nodes):
    parts = []
    for i, node in enumerate(nodes):
        if i:
            parts.append('<div class="sumarrow">&darr;</div>')
        hot = " hot" if i == len(nodes) - 1 else ""
        parts.append(f'<div class="sumnode{hot}">{node}</div>')
    return f'<div class="sumflow">{"".join(parts)}</div>'


# ------------------------------------------------------------------ slides
def build_slides(d):
    steps = d["steps"]
    assert len(steps) == 3, "explainer template needs exactly 3 numbered steps"
    for s in steps:
        words = len(s["body"].split())
        assert words <= 25, f'step {s["n"]} body is {words} words, max 25'
        assert not (s.get("diagram") and s.get("media")), (
            f'step {s["n"]} has both diagram and media, pick one')
    assert len(d["cover_question"].split()) <= 6, "cover question must be 6 words or fewer"

    slides = []

    # 1 COVER (category pill is added by page(), so no kicker line here)
    chips = "".join(f'<span class="chip">{c}</span>' for c in d["cover_chips"])
    slides.append(f"""
<div style="height:48px"></div>
<div class="hero" style="font-size:136px;">{d["cover_question"]}</div>
<div style="height:48px"></div>
<div class="rule"></div>
<div style="height:48px"></div>
<div class="body" style="font-size:40px;">{d["cover_promise"]}</div>
<div style="height:64px"></div>
<div>{chips}</div>
""")

    # 2 STAKE (second cover) + proof card: the bold claim gets its source
    stake_proof = render_proof(d["stake_proof"]) if d.get("stake_proof") else ""
    stake_proof_block = f'<div style="height:48px"></div>{stake_proof}' if stake_proof else ""
    slides.append(f"""
<div class="label">Why this matters</div>
<div style="height:48px"></div>
<div class="hero" style="font-size:124px;">{d["stake_hero"]}</div>
<div style="height:48px"></div>
<div class="rule"></div>
<div style="height:48px"></div>
<div class="body">{d["stake_body"]}</div>
<div style="height:48px"></div>
<div class="body" style="color:#9AA0A6;">{d["stake_echo"]}</div>
{stake_proof_block}
""")

    # 3-5 NUMBERED STEPS
    for s in steps:
        slides.append(f"""
<div class="stephead"><span class="pill">Step {s["n"]}</span><span class="steplabel">{s["title"]}</span><span class="stepstatus">&middot; {s["status"]}</span></div>
<div style="height:28px"></div>
<div class="hero" style="font-size:96px;">{s["hero"]}</div>
<div style="height:28px"></div>
{render_step_visual(s)}
<div style="height:28px"></div>
<div class="body" style="font-size:36px;">{s["body"]}</div>
<div style="height:28px"></div>
<div class="footnote">{s["footnote"]}</div>
""")

    # 6 SUMMARY DIAGRAM (screenshot slide) + proof card. The label is the
    # summary title only: the SAVE THIS pill in the footer is the save cue,
    # so the old "screenshot this" suffix (which wrapped to a second line)
    # is dropped to keep the proof card clear of the SWIPE cue.
    summary_proof = render_proof(d["summary_proof"]) if d.get("summary_proof") else ""
    summary_proof_block = f'<div style="height:28px"></div>{summary_proof}' if summary_proof else ""
    slides.append(f"""
<div class="label">{d["summary_title"]}</div>
<div style="height:28px"></div>
{render_summary(d["summary_nodes"])}
<div style="height:28px"></div>
<div class="body" style="font-size:36px;">{d["summary_line"]}</div>
{summary_proof_block}
""")

    # 7 CTA
    slides.append(f"""
<div class="label">Your move</div>
<div style="height:160px"></div>
<div class="hero" style="font-size:150px;">{d["cta_hero"]}</div>
<div style="height:64px"></div>
<div class="rule"></div>
<div style="height:48px"></div>
<div class="body">{d["cta_body"]}</div>
<div style="height:48px"></div>
<div class="footnote">{d["cta_follow"]}</div>
""")
    return slides


def page(inner, num, total=7, swipe=True, save=False, dark=False,
         category="EXPLAINER"):
    s = '<div class="swipe">Swipe &rarr;</div>' if swipe else ""
    save_pill = '<span class="savepill">&#9734; Save this</span>' if save else ""
    pct = round(num / total * 100)
    dark_cls = " dark" if dark else ""
    return f"""<!DOCTYPE html><html><head><meta charset="utf-8"><style>{CSS}</style></head>
<body><div class="slide{dark_cls}"><div class="catpill">{category}</div>{inner}{s}
<div class="foot"><span>{save_pill}{num:02d} / {total:02d}</span><span>@thewrapper.economy</span></div>
<div class="progress"><div class="fill" style="width:{pct}%"></div></div>
</div></body></html>"""


def main():
    ap = argparse.ArgumentParser(description="Build an explainer carousel (7 slides, 1080x1350).")
    ap.add_argument("--data", help="JSON file with the DATA block (default: the DATA block in this file)")
    ap.add_argument("--out", help="Output folder for slide PNGs (default: templates/explainer/sample)")
    args = ap.parse_args()

    data = DATA
    if args.data:
        with open(args.data) as f:
            data = json.load(f)

    out = os.path.expanduser(args.out) if args.out else os.path.join(
        os.path.dirname(os.path.abspath(__file__)), "sample")
    os.makedirs(out, exist_ok=True)

    slides = build_slides(data)
    category = data.get("category", "EXPLAINER")
    for i, body in enumerate(slides, start=1):
        html = page(body, i, total=len(slides), swipe=(i < len(slides)),
                    save=(i in (1, 6)), dark=(i == len(slides)),
                    category=category)
        assert "\u2014" not in html and "&mda" + "sh;" not in html, f"em dash found in slide {i}"
        with open(os.path.join(out, f"slide-{i}.html"), "w") as f:
            f.write(html)

    # Render with Playwright Firefox (system Chromium is blocked by the Hatch WebGL policy).
    from playwright.sync_api import sync_playwright
    with sync_playwright() as p:
        browser = p.firefox.launch()
        pg = browser.new_page(viewport={"width": 1080, "height": 1350}, device_scale_factor=1)
        for i in range(1, len(slides) + 1):
            path = os.path.join(out, f"slide-{i}.html")
            png = os.path.join(out, f"slide-{i}.png")
            pg.goto(f"file://{path}")
            pg.wait_for_timeout(400)
            pg.screenshot(path=png)
            ok = os.path.exists(png)
            print(f"slide {i}: {'OK ' + str(os.path.getsize(png) // 1024) + ' KB' if ok else 'FAILED'}")
        browser.close()


if __name__ == "__main__":
    main()
