import os
from playwright.sync_api import sync_playwright

A = os.path.expanduser("~/workspace/content-creation/videos/terafab-pipeline/03-assets")
logos = ["logo-tsmc.svg", "logo-tesla.svg", "logo-tesla-t-symbol.svg",
         "logo-spacex.svg", "logo-xai.svg", "logo-terafab.svg"]
cards = ""
for i, f in enumerate(logos):
    svg = open(os.path.join(A, "logos", f)).read()
    cards += f'<div id="card{i}" style="width:1000px;height:660px;background:#fff;display:flex;align-items:center;justify-content:center;padding:60px;box-sizing:border-box;">{svg}</div>\n'
html = f"<html><body style='margin:0'>{cards}</body></html>"
open(os.path.join(A, "logos.html"), "w").write(html)

with sync_playwright() as p:
    b = p.firefox.launch()
    pg = b.new_page(viewport={"width": 1000, "height": 660}, device_scale_factor=1)
    pg.goto("file://" + os.path.join(A, "logos.html"))
    pg.wait_for_timeout(800)
    for i, f in enumerate(logos):
        el = pg.locator(f"#card{i}")
        el.screenshot(path=os.path.join(A, f"_tile_{f}.png"))
    b.close()
print("logo tiles done")
