#!/usr/bin/env python3
"""Build index.html for the TeraFab pipeline video (video-pipeline stack).

Reads 05-storyboard/storyboard.json + 03-assets/manifest.json +
04-design/style-spec.json + 03-assets/audio/words.json and generates a
HyperFrames composition implementing the stack's design system:
- Anton hero, Inter 800 captions (word-highlight: active word in accent),
  JetBrains Mono tags
- Evidence cards with marker-sweep highlights (bbox from evidence/*.json)
- Count-up hero number, pattern interrupt, credit tags, safe zones
- Captions at y 1250-1450; all text inside safe zones

Run: python3 build_composition.py, then npm run check, snapshot, render.
"""
import difflib
import json
import re

ROOT = ".."
SB = json.load(open(f"{ROOT}/05-storyboard/storyboard.json"))
MAN = {a["id"]: a for a in json.load(open(f"{ROOT}/03-assets/manifest.json"))}
SPEC = json.load(open(f"{ROOT}/04-design/style-spec.json"))
WORDS = json.load(open(f"{ROOT}/03-assets/audio/words.json"))
VO_TEXT = open("/home/hatch/workspace/content-creation/assets/2026-11-07-terafab/audio/vo.txt").read()
VO_END = 47.72
FILM_END = 49.71

# --- word alignment (same method as the Nov 7 audio cut) ---
def norm(w):
    return re.sub(r"[^a-z0-9]", "", w.lower())

EXPECTED = VO_TEXT.split()
EXP_NORM = [norm(w) for w in EXPECTED]
WSP_NORM = [norm(w["word"]) for w in WORDS]
sm = difflib.SequenceMatcher(None, EXP_NORM, WSP_NORM, autojunk=False)
exp_to_span = {}
for tag, i1, i2, j1, j2 in sm.get_opcodes():
    if tag == "equal":
        for k in range(i2 - i1):
            exp_to_span[i1 + k] = (j1 + k, j1 + k)
    elif tag == "replace":
        for k in range(i2 - i1):
            exp_to_span[i1 + k] = (j1, max(j1, j2 - 1))
    elif tag == "delete":
        prev = max(0, j1 - 1)
        for k in range(i2 - i1):
            exp_to_span[i1 + k] = (prev, prev)

def wtime(exp_idx):
    a, b = exp_to_span[exp_idx]
    return float(WORDS[a]["start"]), float(WORDS[b]["end"])

# Caption phrases (expected word ranges) — same 35 as the Nov 7 audio cut.
PHRASES = [
    (0, 4, "The whole world is stuck"), (5, 8, "in line for chips."),
    (9, 12, "The richest man alive"), (13, 15, "refused to wait."),
    (16, 17, "Two-year wait."), (18, 20, "TSMC's 3-nanometre lines"),
    (21, 24, "are booked through 2027."),
    (25, 28, "The 2-nanometre lines, 2028."), (29, 31, "Every tech giant,"),
    (32, 35, "in the same queue."), (36, 40, "Musk looked at the line"),
    (41, 43, "and said no."), (44, 46, "So he's building"),
    (47, 50, "his own chip factory."), (51, 53, "Not to sell."),
    (54, 58, "Just for his own companies."), (59, 61, "Tesla. SpaceX. xAI."),
    (62, 67, "Two and a half miles long."), (68, 71, "Ten times the size"),
    (72, 74, "of Giga Texas."), (75, 79, "Up to a hundred and"),
    (80, 82, "nineteen billion dollars."),
    (83, 87, "Musk calls it the largest"), (88, 90, "building on Earth."),
    (91, 94, "The goal: a hundred"), (95, 98, "thousand wafers a month."),
    (99, 102, "About what TSMC's entire"), (103, 104, "2-nanometre line"),
    (105, 106, "makes today \u2014"), (107, 111, "a line it took TSMC"),
    (112, 114, "nearly forty years"), (115, 119, "to be able to build."),
    (120, 124, "Everyone else waits in line."),
    (125, 128, "Musk builds a world"), (129, 133, "where he never has to."),
]

def phrase_words(a, b):
    """Per-word (text, start) for expected words a..b, clipped sequentially."""
    out = []
    for i in range(a, b + 1):
        s, e = wtime(i)
        out.append((EXPECTED[i], round(s, 3)))
    # dedupe identical starts (merged whisper tokens) by nudging +0.01
    for j in range(1, len(out)):
        if out[j][1] <= out[j - 1][1]:
            out[j] = (out[j][0], round(out[j - 1][1] + 0.01, 3))
    return out

def caption_elements():
    out = []
    for a, b, text in PHRASES:
        s = wtime(a)[0]
        e = wtime(b)[1]
        out.append([round(s, 3), round(e, 3), text, phrase_words(a, b)])
    for i in range(len(out) - 1):
        if out[i + 1][0] < out[i][1]:
            out[i][1] = out[i + 1][0]
    return out

# --- evidence quote cards (HTML, real text — the screenshots were unreadable
# at 900px wide and their bboxes landed on the wrong lines) ---
# Quotes are verbatim from the captured screenshots in 03-assets/evidence/.
# The PNGs stay in the project as the verification artifact.
EVID_CARDS = {
    "c2": {
        "pub": "TECH INSIDER · AUG 7, 2026",
        "head": "TSMC 2nm Wafer Price Hits $30,000, Booked to 2028",
        "quote_pre": "Reports say the company's order books for N2 are ",
        "hl": "already full into 2028",
        "quote_post": ", a claim TSMC itself has not confirmed.",
        "source": "Source: Tech Insider, Aug 7, 2026",
    },
    "c3": {
        "pub": "VLSI.KR · OCT 23, 2026",
        "head": "Key Summary",
        "quote_pre": "serves only Tesla and SpaceX internal demand with ",
        "hl": "no external customers",
        "quote_post": " as a captive fab",
        "source": "Source: vlsi.kr, Oct 23, 2026",
    },
    "c5": {
        "pub": "REALTY TODAY · OCT 12, 2026",
        "head": "SpaceX Sues to Seal Records; County Filings Reveal $119 Billion TeraFab Buildout",
        "quote_pre": "Together, the four phases sum to ",
        "hl": "more than $119 billion",
        "quote_post": " in potential capital outlay",
        "source": "Source: Realty Today, Oct 12, 2026",
    },
}

# --- evidence bbox scaling (kept for reference; cards now use real text) ---
EVID_SCALE = 900 / 2160

def evid_bbox(claim_id):
    d = json.load(open(f"{ROOT}/03-assets/evidence/{claim_id}.json"))
    x, y, w, h = d["bbox"]
    return [round(v * EVID_SCALE, 1) for v in (x, y, w, h)], d

CSS = """
@font-face { font-family:"Anton"; src:url("fonts/Anton-Regular.woff2") format("woff2"); font-weight:400; }
@font-face { font-family:"Inter"; src:url("fonts/Inter-Variable.woff2") format("woff2"); font-weight:100 900; }
@font-face { font-family:"JetBrains Mono"; src:url("fonts/JetBrainsMono-Variable.woff2") format("woff2"); font-weight:100 800; }
:root { --bg:#0B0D10; --text:#F5F5F2; --accent:#FFD400; --muted:#9AA0A6; }
* { margin:0; padding:0; box-sizing:border-box; }
html, body { margin:0; width:1080px; height:1920px; overflow:hidden; background:var(--bg); }
#root { width:100%; height:100%; position:relative; font-family:"Inter", sans-serif; color:var(--text); }
.clip { position:absolute; }
.photo { left:0; top:0; width:1080px; height:1920px; overflow:hidden; }
.photo img { width:1080px; height:1920px; object-fit:cover; display:block; }
.shade { left:0; top:0; width:1080px; height:1920px; background:linear-gradient(180deg, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.18) 35%, rgba(0,0,0,0.18) 60%, rgba(0,0,0,0.70) 100%); }
.dim { left:0; top:0; width:1080px; height:1920px; background:rgba(0,0,0,0.5); }
.dim35 { left:0; top:0; width:1080px; height:1920px; background:rgba(0,0,0,0.35); }
.warm { left:0; top:0; width:1080px; height:1920px; background:rgba(120,60,10,0.14); }
.cool { left:0; top:0; width:1080px; height:1920px; background:rgba(6,26,58,0.22); }
.hero { left:60px; width:960px; text-align:center; font-family:"Anton", sans-serif; font-weight:400; text-transform:uppercase; letter-spacing:0.01em; line-height:1.02; color:var(--text); text-shadow:0 0 6px rgba(0,0,0,0.9), 0 2px 14px rgba(0,0,0,0.9); }
.hero .acc { color:var(--accent); }
.hero-big { top:660px; font-size:150px; }
.hero-mid { top:760px; font-size:110px; }
.hero-mega { font-size:190px; }
.hero-close { top:800px; font-size:190px; letter-spacing:10px; }
.pill { left:0; width:1080px; text-align:center; }
.pill span { display:inline-block; font-family:"JetBrains Mono", monospace; font-weight:700; font-size:40px; letter-spacing:16px; color:#fff; background:rgba(0,0,0,0.68); border-radius:16px; padding:14px 28px; }
.logocard { left:150px; width:780px; background:#fff; border-radius:40px; display:flex; align-items:center; justify-content:center; box-shadow:0 18px 60px rgba(0,0,0,0.5); }
.logocard img { max-width:660px; max-height:240px; object-fit:contain; }
.card-t { top:380px; height:300px; }
.card-wide { left:90px; width:900px; top:420px; height:220px; }
.card-wide img { max-width:780px; max-height:160px; }
.evcard { left:90px; width:900px; background:#fff; border-radius:24px; box-shadow:0 18px 60px rgba(0,0,0,0.5); padding:36px 40px 28px; }
.evcard .evpub { font-family:"JetBrains Mono", monospace; font-weight:700; font-size:28px; letter-spacing:2px; color:#8a8a8a; margin-bottom:18px; }
.evcard .evhead { font-family:"Inter", sans-serif; font-weight:800; font-size:46px; line-height:1.12; color:#111; margin-bottom:22px; }
.evcard .evquote { font-family:"Inter", sans-serif; font-weight:600; font-size:40px; line-height:1.28; color:#222; margin-bottom:24px; }
.evcard .srctag { font-family:"JetBrains Mono", monospace; font-weight:700; font-size:28px; color:#555; }
.hl { position:relative; display:inline-block; color:#000; }
.hl-bar { position:absolute; inset:-0.05em -0.12em; background:var(--accent); transform-origin:left center; transform:scaleX(0); opacity:0.9; z-index:-1; }
.evstrip { left:60px; width:960px; text-align:center; }
.evstrip .box { display:inline-block; background:rgba(0,0,0,0.72); border-radius:16px; padding:16px 24px; font-family:"JetBrains Mono", monospace; font-weight:700; font-size:30px; color:#fff; }
.evstrip .box .acc { color:var(--accent); }
.evstrip .box .src { color:var(--muted); font-size:26px; }
.caption { left:48px; right:48px; top:1250px; width:984px; text-align:center; }
.caption .box { display:inline-block; background:rgba(0,0,0,0.68); border-radius:24px; padding:26px 36px; font-family:"Inter", sans-serif; font-weight:800; font-size:80px; line-height:1.05; color:#fff; }
.caption .box .w { color:#fff; }
.credit { left:60px; bottom:400px; font-family:"JetBrains Mono", monospace; font-weight:700; font-size:28px; color:#fff; background:rgba(0,0,0,0.55); border-radius:8px; padding:6px 12px; }
"""

def esc(s):
    return s.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")

def build():
    parts = []
    parts.append("<!doctype html>")
    parts.append('<html lang="en" data-resolution="portrait">')
    parts.append("<head>")
    parts.append('<meta charset="UTF-8" />')
    parts.append('<meta name="viewport" content="width=1080, height=1920" />')
    parts.append('<script src="gsap.min.js"></script>')
    parts.append(f"<style>{CSS}</style>")
    parts.append("</head><body>")
    parts.append(
        f'<div id="root" data-composition-id="main" data-start="0" '
        f'data-duration="{FILM_END}" data-width="1080" data-height="1920" data-fps="30">'
    )
    parts.append(
        f'<audio id="vo" data-start="0" data-duration="{VO_END}" '
        f'data-track-index="3" src="assets/vo_full.wav"></audio>'
    )

    # --- photos + tints (track 0) ---
    for s in SB:
        v = s["visual"]
        if v["type"] == "image":
            asset = MAN[v["asset"]]
            fname = asset["path"].split("/")[-1]
            parts.append(
                f'<div id="{s["shot"]}" class="clip photo" data-start="{s["start"]}" '
                f'data-duration="{round(s["end"] - s["start"], 3)}" data-track-index="0" '
                f'data-layout-allow-overflow>'
                f'<img src="assets/{fname}" alt=""></div>'
            )
    tints = [
        ("shade", 0.0, FILM_END, "shade"),
        ("warm", 0.0, 33.15, "warm"),
        ("cool", 43.8, round(FILM_END - 43.8, 2), "cool"),
        ("dim_hook2", 1.78, round(4.49 - 1.78, 2), "dim"),
        ("dim_b4", 33.38, round(43.59 - 33.38, 2), "dim35"),
    ]
    for tid, st, d, cls in tints:
        parts.append(
            f'<div id="{tid}" class="clip {cls}" data-start="{st}" '
            f'data-duration="{d}" data-track-index="0"></div>'
        )

    # --- displays, logo cards, evidence cards, strips (track 1) ---
    # Shared displays (same text + time across shots) are emitted ONCE.
    disp_seen = {}
    disp_elems = []  # (id, kind, payload, start, end)

    def add_disp(kind, key, start, end, payload):
        # A display that holds across a cut is ONE element spanning the union
        # of its shot ranges (same text, same position) — never duplicates.
        k = (kind, key)
        if k in disp_seen:
            did = disp_seen[k]
            for i, (d2, k2, p2, s2, e2) in enumerate(disp_elems):
                if d2 == did:
                    disp_elems[i] = (d2, k2, p2, min(s2, start), max(e2, end))
            return did
        did = f"disp{len(disp_elems)}"
        disp_seen[k] = did
        disp_elems.append((did, kind, payload, start, end))
        return did

    for s in SB:
        sid = s["shot"]
        # evidence card shots (HTML quote card — real, readable text)
        if s["visual"]["type"] == "evidence":
            hl = s["highlight"]
            card = EVID_CARDS[hl["claim"]]
            parts.append(
                f'<div id="{sid}-ev" class="clip evcard" data-start="{s["start"]}" '
                f'data-duration="{round(s["end"] - s["start"], 3)}" data-track-index="1" '
                f'style="top:450px;">'
                f'<div class="evpub">{esc(card["pub"])}</div>'
                f'<div class="evhead">{esc(card["head"])}</div>'
                f'<div class="evquote">{esc(card["quote_pre"])}'
                f'<span id="{sid}-hl" class="hl"><i class="hl-bar"></i><b>{esc(card["hl"])}</b></span>'
                f'{esc(card["quote_post"])}</div>'
                f'<div class="srctag">{esc(card["source"])}</div>'
                f'</div>'
            )
        # evidence strips
        if "evidence" in s and s["visual"]["type"] != "evidence":
            ev = s["evidence"]
            hl_text = ev["highlight"]["text"]
            parts.append(
                f'<div id="{sid}-strip" class="clip evstrip" data-start="{ev["start"]}" '
                f'data-duration="{round(ev["end"] - ev["start"], 3)}" data-track-index="1" '
                f'style="top:1150px;"><span class="box">'
                f'<span class="acc">{esc(hl_text)}</span> '
                f'<span class="src">— {esc(ev["source"])}</span></span></div>'
            )
        # on-screen displays (deduped; none on evidence-card shots — the card is the display)
        for o in s.get("on_screen", []):
            txt = o["text"]
            st, en = max(o["start"], s["start"]), o["end"]
            if s["visual"]["type"] == "evidence" and not txt.endswith("(pill)"):
                continue
            if "asset" in o:
                add_disp("logo", o["asset"], st, en, o["asset"])
            elif txt.endswith("(pill)"):
                add_disp("pill", txt.replace(" (pill)", ""), st, en, txt.replace(" (pill)", ""))
            elif "count_up" in o:
                add_disp("count", "100K", st, en, None)
            else:
                add_disp("hero", txt, st, en, txt)
        # credit tag (evidence shots carry their source inside the card)
        if s["visual"]["type"] != "evidence":
            parts.append(
                f'<div id="{sid}-credit" class="clip credit" data-start="{s["start"]}" '
                f'data-duration="{round(s["end"] - s["start"], 3)}" data-track-index="1">'
                f'{esc(s["credit"])}</div>'
            )

    for did, kind, payload, st, en in disp_elems:
        if kind == "logo":
            asset = MAN[payload]
            fname = asset["path"].split("/")[-1]
            wide = "card-wide" if payload == "a08" else "card-t"
            parts.append(
                f'<div id="{did}" class="clip logocard {wide}" '
                f'data-start="{st}" data-duration="{round(en - st, 3)}" data-track-index="1">'
                f'<img src="assets/{fname}" alt=""></div>'
            )
        elif kind == "pill":
            parts.append(
                f'<div id="{did}" class="clip pill" data-start="{st}" '
                f'data-duration="{round(en - st, 3)}" data-track-index="1" '
                f'style="top:1150px;"><span>{esc(payload)}</span></div>'
            )
        elif kind == "count":
            parts.append(
                f'<div id="{did}" class="clip hero hero-mid" data-start="{st}" '
                f'data-duration="{round(en - st, 3)}" data-track-index="1">'
                f'<span class="acc"><span id="count100k">0</span>K</span> WAFERS<br>PER MONTH</div>'
            )
        else:
            txt = payload
            cls = "hero-big" if txt == "EVERYONE WAITS." else (
                "hero-close" if txt == "TERAFAB" else "hero-mid")
            html = esc(txt)
            html = html.replace("WAITS.", '<span class="acc">WAITS.</span>')
            html = html.replace("FOR HIM.", '<span class="acc">FOR HIM.</span>')
            html = html.replace("10×", '<span class="acc hero-mega">10×</span>')
            html = html.replace("$119B", '<span class="acc hero-mega">$119B</span>')
            html = html.replace("2NM LINE", '<span class="acc">2NM LINE</span>')
            parts.append(
                f'<div id="{did}" class="clip hero {cls}" data-start="{st}" '
                f'data-duration="{round(en - st, 3)}" data-track-index="1">{html}</div>'
            )

    # --- captions (track 2), word-highlight ---
    for k, (st, en, text, words) in enumerate(caption_elements()):
        spans = " ".join(
            f'<span class="w" data-t="{t}">{esc(w)}</span>' for w, t in words)
        parts.append(
            f'<div id="cap{k}" class="clip caption" data-start="{st}" '
            f'data-duration="{round(en - st, 3)}" data-track-index="2">'
            f'<span class="box">{spans}</span></div>'
        )

    parts.append("</div>")
    tl = ["<script>",
          "window.__timelines = window.__timelines || {};",
          'const tl = gsap.timeline({ paused: true });']
    # photo push-ins + fades
    for s in SB:
        if s["visual"]["type"] == "image":
            sid, st, d = s["shot"], s["start"], round(s["end"] - s["start"], 3)
            tl.append(f'tl.fromTo("#{sid}", {{opacity:0}}, {{opacity:1, duration:0.4, ease:"power2.out"}}, {st});')
            zoom = 1.12 if s["shot"] == "S09" else 1.08
            dur = 0.2 if s["shot"] == "S09" else d
            tl.append(f'tl.fromTo("#{sid} img", {{scale:1}}, {{scale:{zoom}, duration:{dur}, ease:"none"}}, {st});')
            if s["shot"] == "S09":
                tl.append(f'tl.to("#{sid} img", {{scale:1.08, duration:{round(d - 0.2, 3)}, ease:"none"}}, {round(st + 0.2, 3)});')
    for tid, st, d, cls in tints:
        tl.append(f'tl.fromTo("#{tid}", {{opacity:0}}, {{opacity:1, duration:0.4, ease:"power2.out"}}, {st});')
    # displays / cards / evidence
    for s in SB:
        sid = s["shot"]
        if s["visual"]["type"] == "evidence":
            tl.append(f'tl.fromTo("#{sid}-ev", {{opacity:0, scale:0.92}}, {{opacity:1, scale:1, duration:0.35, ease:"power3.out"}}, {s["start"]});')
            hl = s["highlight"]
            tl.append(f'tl.fromTo("#{sid}-hl .hl-bar", {{scaleX:0}}, {{scaleX:1, duration:0.35, ease:"power3.out"}}, {hl["start"]});')
            # Continuous slow zoom into the highlighted region for the rest of
            # the card's life (a static hold trips freezedetect and reads dead).
            tl.append(f'tl.to("#{sid}-ev", {{scale:1.12, transformOrigin:"50% 65%", duration:{round(s["end"] - (hl["start"] + 0.8), 3)}, ease:"none"}}, {round(hl["start"] + 0.8, 3)});')
        if "evidence" in s and s["visual"]["type"] != "evidence":
            ev = s["evidence"]
            tl.append(f'tl.fromTo("#{sid}-strip", {{opacity:0, y:20}}, {{opacity:1, y:0, duration:0.3, ease:"power3.out"}}, {ev["start"]});')
    # displays / cards / evidence (deduped ids)
    for did, kind, payload, st, en in disp_elems:
        if kind == "logo":
            tl.append(f'tl.fromTo("#{did}", {{opacity:0, y:40}}, {{opacity:1, y:0, duration:0.25, ease:"power3.out"}}, {st});')
        elif kind == "pill":
            tl.append(f'tl.fromTo("#{did}", {{opacity:0}}, {{opacity:1, duration:0.35, ease:"power2.out"}}, {st});')
        elif kind == "count":
            tl.append(f'tl.fromTo("#{did}", {{opacity:0, scale:1.35}}, {{opacity:1, scale:1, duration:0.3, ease:"power3.out"}}, {st});')
            tl.append('const _c = {v:0};')
            tl.append(f'tl.to(_c, {{v:100, duration:1.0, ease:"power2.out", onUpdate:()=>{{document.getElementById("count100k").textContent = Math.round(_c.v);}}}}, {st});')
            tl.append(f'tl.to("#{did}", {{scale:1.06, duration:0.15, ease:"power2.out"}}, {round(st + 1.0, 3)});')
            tl.append(f'tl.to("#{did}", {{scale:1, duration:0.15, ease:"power2.out"}}, {round(st + 1.15, 3)});')
        else:
            tl.append(f'tl.fromTo("#{did}", {{opacity:0, y:50}}, {{opacity:1, y:0, duration:0.35, ease:"power3.out"}}, {st});')
    for s in SB:
        sid = s["shot"]
        if s["visual"]["type"] != "evidence":
            tl.append(f'tl.fromTo("#{sid}-credit", {{opacity:0}}, {{opacity:1, duration:0.3, ease:"power2.out"}}, {s["start"]});')
    # captions: word-highlight (active word in accent, others white).
    # tl.set (instant) — duration tweens overlap when words are <80ms apart.
    for k, (st, en, text, words) in enumerate(caption_elements()):
        for j, (w, t) in enumerate(words):
            tl.append(f'tl.set("#cap{k} .w:nth-child({j + 1})", {{color:"#FFD400"}}, {t});')
            nxt = words[j + 1][1] if j + 1 < len(words) else en
            tl.append(f'tl.set("#cap{k} .w:nth-child({j + 1})", {{color:"#ffffff"}}, {nxt});')
    tl.append('window.__timelines["main"] = tl;')
    tl.append("tl.seek(0);")
    tl.append("</script>")
    parts.extend(tl)
    parts.append("</body></html>")
    open("index.html", "w").write("\n".join(parts) + "\n")
    caps = caption_elements()
    print(f"Wrote index.html: {len(SB)} shots, {len(caps)} caption chunks, "
          f"{sum(len(c[3]) for c in caps)} word spans, film {FILM_END}s")

if __name__ == "__main__":
    build()
