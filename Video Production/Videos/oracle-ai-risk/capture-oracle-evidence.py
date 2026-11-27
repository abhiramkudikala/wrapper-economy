#!/usr/bin/env python3
"""Capture evidence screenshots for the Oracle AI risk video (v2).
Playwright Firefox. Locates the key figure via JS (smallest element whose
innerText contains the fragment) — the Oracle page's long sentences span
DOM nodes, so Playwright text= locators time out. Reuters is bot-blocked
in Firefox here (empty DOM); its evidence is recorded from the verified
browser.open text instead — see 02-claims/claims.json c7.
SOURCE ONLY — the video shows rebuilt evidence cards, never the screenshot.
"""
import json, os
from playwright.sync_api import sync_playwright

PROJECT = os.path.expanduser("~/workspace/content-creation/videos/oracle-ai-risk")
OUT = os.path.join(PROJECT, "03-assets", "evidence")
os.makedirs(OUT, exist_ok=True)

HIDE_CSS = ("[id*=cookie],[class*=cookie],[class*=consent],[class*=newsletter],"
            "[class*=modal],[id*=consent],[role=dialog]{display:none!important}")

URL = "https://www.oracle.com/news/announcement/q4fy26-earnings-release-2026-06-10/"
TARGETS = [
    {"id": "c1-rpo", "claim": "c1", "fragment": "$638 billion",
     "publisher": "Oracle FY2026 results, Jun 10 2026", "date": "2026-06-10",
     "label": "RPO $638B, up 363% YoY"},
    {"id": "c3-hardware75", "claim": "c3", "fragment": "$75 billion",
     "publisher": "Oracle FY2026 results, Jun 10 2026", "date": "2026-06-10",
     "label": "$75B prepaid / customer-supplied hardware"},
    {"id": "c4-financing", "claim": "c4", "fragment": "$43 billion in debt financing",
     "publisher": "Oracle FY2026 results, Jun 10 2026", "date": "2026-06-10",
     "label": "$43B debt + $5B equity FY2026; ~$40B FY2027"},
    {"id": "c6-fcf", "claim": "c6", "fragment": "negative $23.7 billion",
     "publisher": "Oracle FY2026 results, Jun 10 2026", "date": "2026-06-10",
     "label": "FCF -$23.7B, OCF $32.0B"},
]

FIND_JS = """(frag) => {
  const els = [...document.querySelectorAll('p, li, h2, h3, div')];
  let best = null;
  for (const el of els) {
    if (el.innerText && el.innerText.includes(frag)) {
      if (!best || el.innerText.length < best.innerText.length) best = el;
    }
  }
  if (!best) return null;
  const r = best.getBoundingClientRect();
  return {x: r.x, y: r.y + window.scrollY, width: r.width, height: r.height};
}"""

with sync_playwright() as p:
    browser = p.firefox.launch()
    ctx = browser.new_context(viewport={"width": 1080, "height": 1400}, device_scale_factor=2, ignore_https_errors=True)
    page = ctx.new_page()
    page.goto(URL, wait_until="domcontentloaded", timeout=60000)
    page.add_style_tag(content=HIDE_CSS)
    page.wait_for_timeout(3000)
    for t in TARGETS:
        box = page.evaluate(FIND_JS, t["fragment"])
        if not box:
            print(f"{t['id']}: FRAGMENT NOT FOUND")
            continue
        page.wait_for_timeout(400)
        page.screenshot(path=os.path.join(OUT, f"{t['id']}.png"), full_page=True,
                        clip={"x": 0, "y": max(0, box["y"] - 300), "width": 1080, "height": 700})
        json.dump({"bbox": [box["x"], box["y"], box["width"], box["height"]],
                   "publisher": t["publisher"], "date": t["date"], "url": URL,
                   "label": t["label"]},
                  open(os.path.join(OUT, f"{t['id']}.json"), "w"), indent=1)
        print(f"{t['id']}: captured, y={box['y']:.0f}")
    browser.close()
print("done")
