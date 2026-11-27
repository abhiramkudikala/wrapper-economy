---
name: local-theme-factory
description: Build reusable themes for slides, docs, and HTML pages with measured colour and type tokens. Use for artifact themes; video rules win inside video work.
---



# Theme Factory Skill

> ## House rules — scope note (Abhiram's orders)
> This is a **web / artifact-UI skill** (themes for slides, docs, HTML pages). The video house rules below apply **only when a theme from this skill is used inside a video** — then the video rules outrank the theme. For pure web/artifact work, the theme stands as chosen.
> - **In video:** static solid backgrounds ONLY (upload-77, 2026-11-10) — white / black / one solid colour per beat; NO ShaderBackground, Pixelfx backdrop, animated gradient, particles, or drifting texture as a video background. A theme's gradient wash is a web decoration, never a video backdrop — in video, take the theme's solid colours only. Captions: ONE system — Inter 800 word-synced, active word = BOLD + restrained selection-style box (thin corner-dotted outline), NEVER the black-on-#FFD400 yellow flood box. Watermark "@thewrapper.economy" on all NEW builds (bottom-right, Inter 700 ~30px, white 55–65% opacity, no box/animation, never over faces/captions). Hold the reveal (upload-69): never show the hero in the opening frame. B-roll = real evidence (2026-11-10 04:36). NEVER "The Wrapper Economy" name in a video; no source/credit text on any video frame (credits in description only). No-rebuild rule (upload-73): delivered videos are NOT rebuilt for minor feedback; rules apply to future videos only.
> - **Inter scope:** any "Inter is overused / default" note in this skill or its companions is a **web/UI note ONLY** — it NEVER applies to video captions, which are LOCKED to Inter 800 by Abhiram's one-caption-system rule.

*Source: Anthropic's official skill (anthropics/skills, Apache-2.0).*

A curated collection of professional font and color themes. Each theme has carefully selected color palettes and font pairings. Once a theme is chosen, apply it to any artifact.

## Purpose

To apply consistent, professional styling to artifacts (slides, docs, HTML pages). Each theme includes:
- A cohesive color palette with hex codes
- Complementary font pairings for headers and body text
- A distinct visual identity suitable for different contexts and audiences

## Themes Available

All 10 theme definitions live in `themes/` in this skill's directory (e.g. `themes/ocean-depths.md`):

1. **Ocean Depths** — Professional and calming maritime theme
2. **Sunset Boulevard** — Warm and vibrant sunset colors
3. **Forest Canopy** — Natural and grounded earth tones
4. **Modern Minimalist** — Clean and contemporary grayscale
5. **Golden Hour** — Rich and warm autumnal palette
6. **Arctic Frost** — Cool and crisp winter-inspired theme
7. **Desert Rose** — Soft and sophisticated dusty tones
8. **Tech Innovation** — Bold and modern tech aesthetic
9. **Botanical Garden** — Fresh and organic garden colors
10. **Midnight Galaxy** — Dramatic and cosmic deep tones

Each theme file carries complete specs: hex color palette, header/body font pairings, and usage identity.

## Usage Instructions

1. **Show the themes**: summarize or display the available themes (name, mood, palette sample) so the user can see them visually.
2. **Ask for their choice**: ask which theme to apply to the artifact.
3. **Wait for selection**: get explicit confirmation about the chosen theme.
4. **Apply the theme**: read the corresponding theme file from `themes/`, then apply the specified colors and fonts consistently throughout the artifact. Ensure proper contrast and readability. Maintain the theme's visual identity across all screens/slides.

## Create Your Own Theme

When none of the existing themes fit, generate a custom theme: pick palette + fonts the same way the built-ins do (named colors with hex, header/body pairing, mood name describing what the combination represents). Show the custom theme for review and verification first, then apply it as described above.

---

## Operating Rules

1. Never apply a theme without an explicit user selection — show, ask, wait, then apply.
2. After applying a theme, verify contrast (4.5:1 text) rather than assuming the theme's palette works in your layout.
3. For emergency/safety-critical UI, prefer a custom theme built for legibility (e.g. light theme, high-contrast status colors) over a decorative preset.
## Available connectors

Use `muse.connector_search` to find the current connector docs before following
recovered instructions.
