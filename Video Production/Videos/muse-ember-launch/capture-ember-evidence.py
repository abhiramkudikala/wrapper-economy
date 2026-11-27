#!/usr/bin/env python3
"""Capture evidence screenshots for the Muse Ember launch video.
Playwright Firefox, 1080px viewport, DSF 2. Hides cookie/consent banners,
locates the key sentence/table row, saves a clipped screenshot + bbox JSON.
Also dumps every <img> src on the blog page (for the frontier chart).
Usage: python3 capture-ember-evidence.py
Outputs to 03-assets/evidence/ relative to the project dir.
"""
import json, os, sys
from playwright.sync_api import sync_playwright

PROJECT = os.path.expanduser(
    "~/workspace/content-creation/videos/muse-ember-launch")
OUT = os.path.join(PROJECT, "03-assets", "evidence")
os.makedirs(OUT, exist_ok=True)

HIDE_CSS = ("[id*=cookie],[class*=cookie],[class*=consent],[class*=newsletter],"
            "[class*=modal],[id*=consent],[role=dialog]{display:none!important}")

URL = "https://research.meta.ai/blog/muse-ember"

TARGETS = [
    {
        "id": "c2-use-cases",
        "claim": "c2",
        "url": URL,
        "publisher": "Meta Research — Muse Ember blog",
        "date": "Published 2026-11-09",
        "snippet": "tool calls, coding subtasks, routing, extraction, and long document parsing",
        "label": "Blog intro: the repeatable agent work",
    },
    {
        "id": "c4-efficiency-frontier",
        "claim": "c4",
        "url": URL,
        "publisher": "Meta Research — Muse Ember blog",
        "date": "Published 2026-11-09",
        "snippet": "matches Haiku's best score at about a third of the cost",
        "label": "Blog intro: matches Haiku at a third of the cost, efficiency frontier",
    },
    {
        "id": "c3-index-36",
        "claim": "c3",
        "url": URL,
        "publisher": "Meta Research — Muse Ember blog (Artificial Analysis, Nov 9, 2026)",
        "date": "Published 2026-11-09",
        "snippet": "Artificial Analysis Index",
        "label": "Benchmark table: Intelligence Index 36 = Haiku, Luna 28",
    },
    {
        "id": "c5-automationbench",
        "claim": "c5",
        "url": URL,
        "publisher": "Meta Research — Muse Ember blog (Artificial Analysis, Nov 9, 2026)",
        "date": "Published 2026-11-09",
        "snippet": "AutomationBench-AA",
        "label": "Benchmark table: AutomationBench 37.8 vs Haiku 13.9, Luna 20.2",
    },
    {
        "id": "c6-frontiercode-loss",
        "claim": "c6",
        "url": URL,
        "publisher": "Meta Research — Muse Ember blog (Artificial Analysis, Nov 9, 2026)",
        "date": "Published 2026-11-09",
        "snippet": "FrontierCode 2.0",
        "label": "Benchmark table: FrontierCode 27.2 vs Haiku 34.9 (honest loss)",
    },
    {
        "id": "c7-pricing",
        "claim": "c7",
        "url": URL,
        "publisher": "Meta Research — Muse Ember blog",
        "date": "Published 2026-11-09",
        "snippet": "at $0.10 per million input tokens and $0.50 per million output tokens",
        "label": "Blog: pricing $0.10 in / $0.50 out per million tokens",
    },
    {
        "id": "c8-cost-per-task",
        "claim": "c8",
        "url": URL,
        "publisher": "Meta Research — Muse Ember blog",
        "date": "Published 2026-11-09",
        "snippet": "Cost Per Intelligence Index Task",
        "label": "Cost table: $0.14 per task vs Muse Spark $2.39",
    },
    {
        "id": "c10-access",
        "claim": "c10",
        "url": URL,
        "publisher": "Meta Research — Muse Ember blog",
        "date": "Published 2026-11-09",
        "snippet": "muse-ember-1.0",
        "label": "Availability: Muse Code + Meta Model API as muse-ember-1.0",
    },
]

def capture(page, t):
    page.goto(t["url"], wait_until="domcontentloaded", timeout=90000)
    page.wait_for_timeout(3000)
    try:
        page.add_style_tag(content=HIDE_CSS)
    except Exception:
        pass
    page.wait_for_timeout(500)
    loc = page.locator(f"text={t['snippet']}").first
    try:
        loc.scroll_into_view_if_needed(timeout=10000)
        page.wait_for_timeout(800)
    except Exception as e:
        print(f"WARN {t['id']}: scroll failed: {e}")
    box = loc.bounding_box()
    if not box:
        print(f"FAIL {t['id']}: snippet not found on page")
        return False
    y = max(0, box["y"] - 300)
    clip = {"x": 0, "y": y, "width": 1080, "height": 700}
    png = os.path.join(OUT, f"{t['id']}.png")
    page.screenshot(path=png, clip=clip)
    meta = {
        "id": t["id"], "claim_id": t["claim"], "url": t["url"],
        "publisher": t["publisher"], "date": t["date"],
        "highlight_text": t["snippet"],
        "bbox": [box["x"], box["y"], box["width"], box["height"]],
        "clip": [clip["x"], clip["y"], clip["width"], clip["height"]],
        "label": t["label"],
    }
    with open(os.path.join(OUT, f"{t['id']}.json"), "w") as f:
        json.dump(meta, f, indent=2)
    print(f"OK {t['id']}: bbox={box} -> {png}")
    return True

def dump_images(page):
    page.goto(URL, wait_until="domcontentloaded", timeout=90000)
    page.wait_for_timeout(3000)
    imgs = page.evaluate("""() => Array.from(document.querySelectorAll('img')).map(i => ({
        src: i.currentSrc || i.src, alt: i.alt || '', w: i.naturalWidth, h: i.naturalHeight
    })).filter(x => x.src && x.w >= 400)""")
    print("PAGE IMAGES:")
    for im in imgs:
        print(f"  {im['w']}x{im['h']} alt={im['alt'][:80]!r} src={im['src'][:160]}")
    with open(os.path.join(OUT, "page-images.json"), "w") as f:
        json.dump(imgs, f, indent=2)

def main():
    results = {}
    with sync_playwright() as p:
        browser = p.firefox.launch()
        ctx = browser.new_context(viewport={"width": 1080, "height": 1400},
                                  device_scale_factor=2,
                                  ignore_https_errors=True)
        page = ctx.new_page()
        for t in TARGETS:
            try:
                results[t["id"]] = capture(page, t)
            except Exception as e:
                print(f"FAIL {t['id']}: {e}")
                results[t["id"]] = False
        try:
            dump_images(page)
        except Exception as e:
            print(f"FAIL dump_images: {e}")
        browser.close()
    failed = [k for k, v in results.items() if not v]
    print("FAILED:", failed if failed else "none")
    sys.exit(1 if failed else 0)

if __name__ == "__main__":
    main()
