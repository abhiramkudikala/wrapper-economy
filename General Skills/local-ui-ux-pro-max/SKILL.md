---
name: local-ui-ux-pro-max
description: UI and UX design intelligence for web and artifact interfaces. Use for interface design and review; video house rules outrank it inside video work.
---



# UI/UX Pro Max — Design Intelligence

> ## House rules — scope note (Abhiram's orders)
> This is a **web / artifact-UI skill**. The video house rules below apply **only when this skill's output is used inside a video** — then the video rules outrank this skill. For pure web/artifact work, this skill's own guidance stands.
> - **In video:** static solid backgrounds ONLY (upload-77, 2026-11-10) — white / black / one solid colour per beat; NO ShaderBackground, Pixelfx backdrop, animated gradient, particles, or drifting texture as a video background. Captions: ONE system — Inter 800 word-synced, active word = BOLD + restrained selection-style box (thin corner-dotted outline), NEVER the black-on-#FFD400 yellow flood box. Watermark "@thewrapper.economy" on all NEW builds (bottom-right, Inter 700 ~30px, white 55–65% opacity, no box/animation, never over faces/captions). Hold the reveal (upload-69): never show the hero in the opening frame. B-roll = real evidence (2026-11-10 04:36). NEVER "The Wrapper Economy" name in a video; no source/credit text on any video frame (credits in description only). No-rebuild rule (upload-73): delivered videos are NOT rebuilt for minor feedback; rules apply to future videos only.
> - **Inter scope:** any "Inter is overused / default" note in this skill or its companions is a **web/UI note ONLY** — it NEVER applies to video captions, which are LOCKED to Inter 800 by Abhiram's one-caption-system rule.

Searchable local UI/UX guidance: **79 searchable styles (50 active), 192 product palettes with reasoning profiles, 74 font pairings, 119 UX guidelines, 105 curated icons, 17 GSAP presets, 25 chart types, 22 technology stacks.**

## When to Apply

Use when the task involves **UI structure, visual design decisions, interaction patterns, or user experience quality control**: designing pages, creating/refactoring components, choosing color/typography/spacing/layout systems, reviewing UI for UX/accessibility/consistency, implementing navigation/animation/responsive behavior, or improving perceived quality and usability.

Skip for pure backend logic, API/database design, non-visual performance work, infrastructure/DevOps, or non-visual scripts — unless the task changes how something **looks, feels, moves, or is interacted with**.

## Rule Categories by Priority

Follow priority 1→10 to decide which category to focus on first. Full rule text for every category lives in `references/quick-reference.md` — read it on demand.

| Priority | Category | Impact | Key Checks (Must Have) | Anti-Patterns (Avoid) |
|----------|----------|--------|------------------------|-----------------------|
| 1 | Accessibility | CRITICAL | Contrast 4.5:1, Alt text, Keyboard nav, Aria-labels | Removing focus rings, Icon-only buttons without labels |
| 2 | Touch & Interaction | CRITICAL | Min size 44×44px, 8px+ spacing, Loading feedback | Reliance on hover only, Instant state changes (0ms) |
| 3 | Performance | HIGH | WebP/AVIF, Lazy loading, Reserve space (CLS < 0.1) | Layout thrashing, Cumulative Layout Shift |
| 4 | Style Selection | HIGH | Match product type, Consistency, SVG icons (no emoji) | Mixing flat & skeuomorphic randomly, Emoji as icons |
| 5 | Layout & Responsive | HIGH | Mobile-first breakpoints, Viewport meta, No horizontal scroll | Horizontal scroll, Fixed px container widths, Disable zoom |
| 6 | Typography & Color | MEDIUM | Base 16px, Line-height 1.5, Semantic color tokens | Text < 12px body, Gray-on-gray, Raw hex in components |
| 7 | Animation | MEDIUM | Context-aware timing, Motion conveys meaning, Spatial continuity | One duration for every transition, Animating width/height, No reduced-motion |
| 8 | Forms & Feedback | MEDIUM | Visible labels, Error near field, Helper text, Progressive disclosure | Placeholder-only label, Errors only at top, Overwhelm upfront |
| 9 | Navigation Patterns | HIGH | Predictable back, Bottom nav ≤5, Deep linking | Overloaded nav, Broken back behavior, No deep links |
| 10 | Charts & Data | LOW | Legends, Tooltips, Accessible colors | Relying on color alone to convey meaning |

For app-specific polish rules (icons, touch feedback, light-mode contrast, safe areas) and the canonical **pre-delivery checklist**, read `references/pro-rules.md`.

## Running the search tool

The search script resolves data relative to itself — no working-directory assumptions:

```bash
python ~/workspace/custom-skills/local-ui-ux-pro-max/scripts/search.py "<query>" --domain <domain>
```

Requires Python 3.x, no external dependencies. If `python` is not found, try `python3`.

## Workflow

### Step 1: Analyze User Requirements

Extract: **product type** (SaaS, e-commerce, dashboard, tool, etc.), **audience & context** (age, usage context), **style keywords**, **stack** (detect from `package.json`, `pubspec.yaml`, `app.json`, etc.). **Never assume a stack** — ask if undetectable and stack guidance matters.

### Step 2: Generate Design System (REQUIRED for new pages/projects)

```bash
python ~/workspace/custom-skills/local-ui-ux-pro-max/scripts/search.py "<product_type> <industry> <keywords>" --design-system -p "Project Name"
```

This aggregates product/style/color/landing/typography matches, applies reasoning rules from `data/ui-reasoning.csv`, and returns pattern, style, colors, typography, effects, and anti-patterns to avoid.

**Design dials** (optional, append to `--design-system`):

| Dial | Low (1–3) | Mid (4–7) | High (8–10) |
|------|-----------|-----------|-------------|
| `--variance` | Minimal / centered | Balanced modern | Bold / asymmetric |
| `--motion` | Subtle micro-interactions | Standard scroll/stagger | Complex choreography |
| `--density` | Spacious (24–96px scale) | Standard (16–64px) | Dense/dashboard (8–32px) |

### Step 3: Supplement with Detailed Searches

```bash
python ~/workspace/custom-skills/local-ui-ux-pro-max/scripts/search.py "<keyword>" --domain <domain> [-n <max_results>]
```

Domains: `style`, `color`, `typography`, `google-fonts`, `product`, `ux`, `landing`, `icons`, `gsap`, `react`, `chart`, `web`.

**Query contract:** one dominant intent, 2–5 meaningful terms, one constraint (product/platform/interaction). Verify domain/category, top result identity, and fit before applying. **Retry once** with a narrower rewrite or explicit domain when output is empty or off-topic. If that fails, state that no verified match was found and label general guidance as a fallback. **Do not persist unverified output.**

For accessibility work, search one observable outcome at a time: `"error summary validation" --domain ux`, then a component-specific domain if needed. Never accept a generic accessibility result for a specific interaction or WCAG criterion.

### Step 4: Stack Guidelines

```bash
python ~/workspace/custom-skills/local-ui-ux-pro-max/scripts/search.py "<keyword>" --stack <stack>
```

Stacks: `react`, `nextjs`, `vue`, `svelte`, `astro`, `nuxtjs`, `angular`, `laravel`, `swiftui`, `react-native`, `flutter`, `jetpack-compose`, `html-tailwind`, `shadcn`, `threejs`, and more.

## Palette / Type / Style Selection Systems

- **Palettes** (`data/colors.csv`): 192 product-type palettes as full semantic token sets — Primary/On-Primary, Secondary, Accent, Background/Foreground, Card, Muted, Border, Destructive/On-Destructive, Ring. Never ship raw hex in components; map through these semantic tokens.
- **Font pairings** (`data/typography.csv`): 74 curated heading+body pairings with mood keywords, best-for guidance, and ready CSS import / Tailwind config snippets.
- **Styles** (`data/styles.csv`): 79 searchable styles with keywords, primary/secondary colors, effects & animation, best-for / do-not-use-for, light/dark mode flags, and an implementation checklist.
- **Products** (`data/products.csv`): 192 product types → recommended style, landing pattern, dashboard style, palette focus, key considerations.

## If a search returns 0 results

Do not fabricate output. Retry once with a narrower phrase or explicit domain. If still empty, fall back to the priority table above and say explicitly that this recommendation came from built-in defaults, not a database match. Never present a 0-result search as if it returned data.

## Before Delivering App UI

Read `references/pro-rules.md` and run its canonical **Pre-Delivery Checklist**: icon discipline, interaction feedback, light-mode contrast, safe areas, and accessibility — including verifying on 375px, reduced-motion, largest system text, and dark-mode contrast independently.

*Source: https://github.com/nextlevelbuilder/ui-ux-pro-max-skill (MIT). Data verified 2026-08-26 upstream; repo active (commits through 2026-09-19).*
## Available connectors

Use `muse.connector_search` to find the current connector docs before following
recovered instructions.
