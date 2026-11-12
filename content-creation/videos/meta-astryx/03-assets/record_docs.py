"""Creative-pass attempts A + B: real screen recordings of the Astryx docs
site (Playwright Firefox recordVideo). One attempt each; a failure just
means the static shot stands — never block the build on these."""
import os
os.environ.pop("http_proxy", None); os.environ.pop("https_proxy", None)
os.environ.pop("HTTP_PROXY", None); os.environ.pop("HTTPS_PROXY", None)
os.environ.pop("no_proxy", None); os.environ.pop("NO_PROXY", None)
from playwright.sync_api import sync_playwright

BASE = "/home/hatch/workspace/content-creation/videos/meta-astryx/03-assets"
VID = BASE + "/video"
os.makedirs(VID, exist_ok=True)

with sync_playwright() as p:
    b = p.firefox.launch(headless=True)

    # --- A: components page, slow scroll (for S03) ---
    try:
        ctx = b.new_context(viewport={"width": 1080, "height": 1350},
                            ignore_https_errors=True,
                            record_video_dir=VID, record_video_size={"width": 1080, "height": 1350})
        pg = ctx.new_page()
        pg.goto("https://astryx.atmeta.com/components", wait_until="networkidle", timeout=60000)
        pg.wait_for_timeout(2500)
        for y in (400, 800, 1200, 1600):
            pg.evaluate(f"window.scrollTo({{top: {y}, behavior: 'smooth'}})")
            pg.wait_for_timeout(900)
        pg.wait_for_timeout(800)
        pg.close()
        ctx.close()
        print("A components recording done")
    except Exception as e:
        print("A FAIL:", e)

    # --- B: homepage dark-mode toggle (for S05) ---
    try:
        ctx = b.new_context(viewport={"width": 1080, "height": 1350},
                            ignore_https_errors=True,
                            record_video_dir=VID, record_video_size={"width": 1080, "height": 1350})
        pg = ctx.new_page()
        pg.goto("https://astryx.atmeta.com", wait_until="networkidle", timeout=60000)
        pg.wait_for_timeout(2500)
        # the moon icon is a nav button; try aria-label / title variants
        toggled = False
        for sel in ["button[aria-label*='dark' i]", "button[aria-label*='theme' i]",
                    "button[title*='dark' i]", "header button:nth-child(2)"]:
            try:
                pg.click(sel, timeout=3000)
                toggled = True
                print("B toggled via", sel)
                break
            except Exception:
                continue
        if not toggled:
            print("B: no toggle selector matched")
        pg.wait_for_timeout(2500)
        pg.close()
        ctx.close()
        print("B theme recording done, toggled =", toggled)
    except Exception as e:
        print("B FAIL:", e)

    b.close()
print("done")
