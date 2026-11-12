import os
os.environ.pop("no_proxy", None); os.environ.pop("NO_PROXY", None); os.environ.pop("NODE_USE_ENV_PROXY", None)
from playwright.sync_api import sync_playwright
src = os.path.expanduser("~/workspace/tools/dimensional-drawing/skills/dimensional-drawing/examples/card-sheet.html")
out = os.path.expanduser("~/workspace/content-creation/videos/skill-adaptation/design-skills-2026-11-10/tests/dim-card-sheet.png")
with sync_playwright() as p:
    b = p.firefox.launch()
    pg = b.new_page(viewport={"width": 1800, "height": 1200})
    pg.goto("file://" + src)
    pg.wait_for_timeout(1200)
    pg.screenshot(path=out, full_page=True)
    print("saved", out, os.path.getsize(out), "bytes")
    b.close()
