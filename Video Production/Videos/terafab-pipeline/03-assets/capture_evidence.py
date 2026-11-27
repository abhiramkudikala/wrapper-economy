#!/usr/bin/env python3
"""Evidence capture for TeraFab pipeline (asset-hunter stage).
Opens each claim's source URL in headless Chromium (1080px viewport,
device scale factor 2), strips cookie/consent banners, finds the highlight
sentence, screenshots the area around it, and saves the bbox JSON.
Failures are recorded (not fatal) so the caller can build quote cards.
"""
import json
import os
import re
import sys

from playwright.sync_api import sync_playwright

OUT = os.path.expanduser(
    "~/workspace/content-creation/videos/terafab-pipeline/03-assets/evidence"
)
os.makedirs(OUT, exist_ok=True)

# claim -> (url, publisher, date, [candidate highlight phrases in priority order])
CLAIMS = {
    "c1": (
        "https://www.forbesafrica.com/billionaires/2026/11/06/what-democrats-midterms-wins-could-mean-for-elon-musk-and-his-net-worth",
        "Forbes", "2026-11-06",
        ["richest man on Earth", "$796.4 billion", "richest man alive"],
    ),
    "c2": (
        "https://tech-insider.org/ca/tsmc-2nm-wafer-price-2026/",
        "Tech Insider", "2026-08-07",
        ["already full into 2028", "booked well into 2028", "full into 2028"],
    ),
    "c3": (
        "https://www.vlsi.kr/en/tesla-terafab-schedule-2027-test-chip-2028-production-en/",
        "vlsi.kr", "2026-10-23",
        ["no external customers", "captive fab", "does not sell capacity"],
    ),
    "c4": (
        "https://austinio.com/terafab-grimes-county.php",
        "AustinIO", "2026-10",
        ["at least 2.5 miles long", "Ten times the floor area", "100 million square feet"],
    ),
    "c5": (
        "https://www.realtytoday.com/articles/115183/20261012/spacex-sues-seal-records-county-filings-reveal-119-billion-terafab-buildout.htm",
        "Realty Today", "2026-10-12",
        ["more than $119 billion", "$119 billion", "four phases"],
    ),
    "c7": (
        "https://comp-eng.binus.ac.id/2026/10/12/tsmcs-2nm-era-why-smaller-transistors-still-matter/",
        "BINUS Computer Engineering", "2026-10-12",
        ["about 100,000 per month", "100,000 wafers", "100,000 per month"],
    ),
}

HIDE_CSS = (
    "[id*=cookie],[class*=cookie],[class*=consent],[class*=newsletter],"
    "[class*=modal],[id*=modal],[class*=popup],[class*=paywall],"
    "[class*=subscribe],[id*=subscribe]{display:none!important}"
)

results = {}
with sync_playwright() as p:
    browser = p.firefox.launch()
    for cid, (url, publisher, date, phrases) in CLAIMS.items():
        ctx = browser.new_context(viewport={"width": 1080, "height": 1400}, device_scale_factor=2, ignore_https_errors=True)
        page = ctx.new_page()
        try:
            page.goto(url, wait_until="domcontentloaded", timeout=60000)
            page.wait_for_timeout(4000)
            page.add_style_tag(content=HIDE_CSS)
            page.wait_for_timeout(800)
            box = None
            matched = None
            for phrase in phrases:
                loc = page.locator(f"text={phrase}").first
                try:
                    if loc.count() > 0:
                        b = loc.bounding_box(timeout=5000)
                        if b:
                            box, matched = b, phrase
                            break
                except Exception:
                    continue
            if not box:
                results[cid] = {"status": "no-highlight-found", "url": url}
                print(f"{cid}: NO HIGHLIGHT FOUND on {url}")
                page.close()
                continue
            # Scroll the highlight into view (some pages lazy-load on scroll).
            page.evaluate(
                f"window.scrollTo(0, {max(0, box['y'] - 300)})"
            )
            page.wait_for_timeout(1200)
            # Re-measure after scroll (position may shift with lazy content).
            loc = page.locator(f"text={matched}").first
            b2 = loc.bounding_box(timeout=5000)
            if b2:
                box = b2
            clip = {
                "x": 0,
                "y": max(0, box["y"] - 300),
                "width": 1080,
                "height": 700,
            }
            png = os.path.join(OUT, f"{cid}.png")
            page.screenshot(path=png, clip=clip)
            data = {
                "bbox": [round(box["x"], 1), round(box["y"], 1),
                         round(box["width"], 1), round(box["height"], 1)],
                "matched_text": matched,
                "publisher": publisher,
                "date": date,
                "url": url,
            }
            json.dump(data, open(os.path.join(OUT, f"{cid}.json"), "w"), indent=2)
            results[cid] = {"status": "ok", "url": url, "matched": matched}
            print(f"{cid}: OK — matched {matched!r} at {data['bbox']}")
        except Exception as e:
            results[cid] = {"status": "error", "url": url, "error": str(e)[:300]}
            print(f"{cid}: ERROR — {str(e)[:300]}")
        finally:
            page.close()
            ctx.close()
    browser.close()

json.dump(results, open(os.path.join(OUT, "_results.json"), "w"), indent=2)
print("DONE")
