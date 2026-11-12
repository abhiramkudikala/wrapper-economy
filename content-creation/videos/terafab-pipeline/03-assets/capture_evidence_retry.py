#!/usr/bin/env python3
"""Retry evidence capture for c3 (taller clip — full sentence) and c7
(Taiwan News fallback — BINUS page timed out)."""
import json
import os

from playwright.sync_api import sync_playwright

OUT = os.path.expanduser(
    "~/workspace/content-creation/videos/terafab-pipeline/03-assets/evidence"
)

CLAIMS = {
    "c3": (
        "https://www.vlsi.kr/en/tesla-terafab-schedule-2027-test-chip-2028-production-en/",
        "vlsi.kr", "2026-10-23",
        ["no external customers", "captive fab"],
    ),
    "c7": (
        "https://www.taiwannews.com.tw/news/6219379",
        "Taiwan News", "2025-10-14",
        ["reach 100,000 wafers", "nearly 100,000 wafers", "100,000 wafers"],
    ),
}

HIDE_CSS = (
    "[id*=cookie],[class*=cookie],[class*=consent],[class*=newsletter],"
    "[class*=modal],[id*=modal],[class*=popup],[class*=paywall],"
    "[class*=subscribe],[id*=subscribe]{display:none!important}"
)

with sync_playwright() as p:
    browser = p.firefox.launch()
    for cid, (url, publisher, date, phrases) in CLAIMS.items():
        ctx = browser.new_context(
            viewport={"width": 1080, "height": 1400},
            device_scale_factor=2, ignore_https_errors=True)
        page = ctx.new_page()
        try:
            page.goto(url, wait_until="domcontentloaded", timeout=90000)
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
                print(f"{cid}: NO HIGHLIGHT FOUND on {url}")
                continue
            page.evaluate(f"window.scrollTo(0, {max(0, box['y'] - 300)})")
            page.wait_for_timeout(1200)
            loc = page.locator(f"text={matched}").first
            b2 = loc.bounding_box(timeout=5000)
            if b2:
                box = b2
            # Tall elements: clip the whole element, not a fixed 700px window.
            if box["height"] > 500:
                clip = {"x": 0, "y": max(0, box["y"] - 60),
                        "width": 1080,
                        "height": min(1400, box["height"] + 120)}
            else:
                clip = {"x": 0, "y": max(0, box["y"] - 300),
                        "width": 1080, "height": 700}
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
            print(f"{cid}: OK — matched {matched!r} at {data['bbox']}, clip h={clip['height']}")
        except Exception as e:
            print(f"{cid}: ERROR — {str(e)[:300]}")
        finally:
            page.close()
            ctx.close()
    browser.close()
print("DONE")
