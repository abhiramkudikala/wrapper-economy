---
name: local-webapp-testing
description: Playwright-based testing of web apps with helper scripts for server lifecycle. Use when testing a web app UI end to end.
---

# Web Application Testing

*Source: Anthropic's official skill (anthropics/skills, Apache-2.0). Uses native Python Playwright scripts.*

**Helper Scripts Available** (in `scripts/` of this skill):
- `scripts/with_server.py` for managing server lifecycle (supports multiple servers)

**Always run scripts with `--help` first** to see usage. DO NOT read the source until you try running the script first and find that a customized solution is absolutely necessary. These scripts are large; they exist to be called directly as black-box scripts rather than ingested into your context window.

## Browser choice in this sandbox

- Launch Firefox through Playwright for local web apps in this sandbox, not headless Chromium.

- System Chromium cannot hydrate React 19 apps in headless mode here. Components render and effects are scheduled, but DOM commits never land, so the page stays on SSR HTML. Firefox hydrates fine, and its Playwright install lives under `~/.cache/ms-playwright/firefox-*`.

- Chrome also blocks direct navigation to 127.0.0.1:3000. When the app runs on localhost and the browser blocks direct navigation, run a tiny local forward proxy on 127.0.0.1:18080 and pass it through the Playwright launch parameter as `proxy={"server": "http://127.0.0.1:18080"}`, not through launch args. Firefox through the same proxy reaches 127.0.0.1 fine.

- Unset all proxy environment variables for the Python process before launching the browser.

## Decision Tree: Choosing Your Approach

```
User task → Is it static HTML?
    ├─ Yes → Read HTML file directly to identify selectors
    │         ├─ Success → Write Playwright script using selectors
    │         └─ Fails/Incomplete → Treat as dynamic (below)
    │
    └─ No (dynamic webapp) → Is the server already running?
        ├─ No → Run: python scripts/with_server.py --help
        │        Then use the helper + write simplified Playwright script
        │
        └─ Yes → Reconnaissance-then-action:
            1. Navigate and wait for networkidle
            2. Take screenshot or inspect DOM
            3. Identify selectors from rendered state
            4. Execute actions with discovered selectors
```

## Example: Using with_server.py

To start a server, run `--help` first, then use the helper:

**Single server:**
```bash
python ~/workspace/custom-skills/local-webapp-testing/scripts/with_server.py --server "npm run dev" --port 5173 -- python your_automation.py
```

**Multiple servers (e.g., backend + frontend):**
```bash
python ~/workspace/custom-skills/local-webapp-testing/scripts/with_server.py \
  --server "cd backend && python server.py" --port 3000 \
  --server "cd frontend && npm run dev" --port 5173 \
  -- python your_automation.py
```

To create an automation script, include only Playwright logic (servers are managed automatically):
```python
from playwright.sync_api import sync_playwright

with sync_playwright() as p:
    browser = p.firefox.launch(headless=True) # Use Firefox in this sandbox: headless Chromium cannot hydrate React 19 apps here
    page = browser.new_page()
    page.goto('http://localhost:5173') # Server already running and ready
    page.wait_for_load_state('networkidle') # CRITICAL: Wait for JS to execute
    # ... your automation logic
    browser.close()
```

## Reconnaissance-Then-Action Pattern

1. **Inspect rendered DOM**:
   ```python
   page.screenshot(path='/tmp/inspect.png', full_page=True)
   content = page.content()
   page.locator('button').all()
   ```

2. **Identify selectors** from inspection results

3. **Execute actions** using discovered selectors

## Common Pitfall

❌ **Don't** inspect the DOM before waiting for `networkidle` on dynamic apps
✅ **Do** wait for `page.wait_for_load_state('networkidle')` before inspection

## Best Practices

- **Use bundled scripts as black boxes** — consider whether one of the scripts in `scripts/` can help. Use `--help` to see usage, then invoke directly.
- Use `sync_playwright()` for synchronous scripts
- Always close the browser when done
- Use descriptive selectors: `text=`, `role=`, CSS selectors, or IDs
- Add appropriate waits: `page.wait_for_selector()` or `page.wait_for_timeout()`

## Reference Files

- **examples/** with common patterns:
  - `element_discovery.py` — Discovering buttons, links, and inputs on a page
  - `static_html_automation.py` — Using file:// URLs for local HTML
  - `console_logging.py` — Capturing console logs during automation

---

## Operating Rules

1. Pair with **wcag-2.2-aa** for accessibility verification: run the automated axe scan via Playwright (`references/running-axe.md` in the wcag skill) on the running app.
2. Pair with **ui-ux-pro-max**'s pre-delivery checklist for visual QA: screenshot at 375px, landscape, reduced-motion, and largest text size.
3. Always close the browser and let `with_server.py` tear down servers — never leave test servers running.
4. Launch Firefox, not Chromium, for local apps in this sandbox, and route localhost through the forward proxy above when the browser blocks direct localhost navigation.
## Available connectors

Use `muse.connector_search` to find the current connector docs before following
recovered instructions.
