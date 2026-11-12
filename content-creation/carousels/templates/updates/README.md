# UPDATES carousel template

The fast-news template for The Wrapper Economy. A breaking update, posted
fast. The media does the talking, the text sits low and quiet.

## Design (FINALIZED 2026-11-11, REVERTED 2026-11-11 to the original black + #FFD400 house palette)

- 6 slides, 1080x1350 (4:5)
- Every slide: full-bleed media on the top 60 percent (780px), lower-third
  text block at the bottom (570px), black background
- Yellow category pill tag top left of every slide (ink text on yellow),
  SWIPE chip top right on slides 1 to 5 (ink text on yellow)
- Thin progress bar at the very bottom of every slide, faint yellow track
  with a yellow fill at idx/total, plus slide numbers in the footer ("01 / 06")
- Yellow SAVE THIS marker in the footer, bottom left, on the cover and
  recap slides
- Small @thewrapper.economy mark bottom right, slide numbers bottom left
  (01 / 06)
- Text never smaller than 32px, and all text stays clear of the outer 120px
  on every side. No em dashes anywhere visible.

## Palette (ORIGINAL house palette, reverted 2026-11-11)

| Token | Hex | Use |
|---|---|---|
| Black background | `#0B0D10` | Slide background, lower-third background |
| Light text | `#F5F5F2` | Headlines and body type on black |
| YELLOW | `#FFD400` | Hooks, structure, category pill (ink text on yellow), kickers, hero punch words, rules, status pills, SWIPE chip, proof, positives, highlights, SAVE THIS marker, progress-bar fill |
| Muted grey | `#9AA0A6` | Footer, fine print, dim recap lines on black |
| Dark card | `#16181D` | Before/after AFTER box is yellow, not dark; dark card is the proof strip and placeholder box background |
| Muted border | `#3A3F46` | Before/after BEFORE box border, proof strip border |
| Faint yellow track | `rgba(255,212,0,0.25)` | Progress bar track |
| Faint yellow tint | `rgba(255,212,0,0.08)` | Status pill background |
| Dark muted fill | `#1A1D22` | Before/after BEFORE box background |

Yellow is the accent for hooks, structure, proof, and highlights, on a
black background with light text and muted grey secondary text. The
cream + blue + lime palette was tried on 2026-11-11 and rejected by
Abhiram; the old black + yellow is better.

## Typography

- Heroes: Anton / Archivo Black, uppercase, line-height 1.0
- Body: Inter 800, line-height 1.35
- Labels/kickers: Inter 800, 32px, 6px letter-spacing, uppercase, yellow
- Status pills: Inter 800, 32px, 3px letter-spacing, yellow text on a yellow
  tint with a yellow border
- Category pill: Inter 800, 32px, 3px letter-spacing, ink text on solid
  yellow, top left of the slide
- Min type 32px anywhere, no exceptions
- Vertical spacing scale: 28/36/48/64px (lower-third top padding 40px,
  hero margin-top 28px, rule margin-top 28px, body line margin-top 28px,
  first recap line 20px). Recap list rows are 20px at 32px, the one dense
  exception, so five lines fit above the footer. Slides with a before/after
  or proof element use tight spacing (top padding 32px, hero margin-top
  12px, hero 72px) so the pattern fits above the footer.
- The hero is much bigger than the 36px body (cover 96px, news 84px, CTA
  116px, before/after and proof slides 72px), so a slide reads fast at a
  glance. Keep headlines to two lines.

## Before/after pattern (reusable)

Set `before_after` on a slide to render it. It replaces that slide's body
lines. Muted dark BEFORE box (dark card background, muted border, grey X in
a muted circle) vs yellow AFTER box (yellow background, ink check in an ink
circle), a yellow circular arrow between them, each box with a tag and a
one-line caption. Use it where a contrast teaches the shift, never force it where
the words do not contrast. DATA example, the sample slide 2:

```python
"before_after": {
    "before": {"tag": "BEFORE", "icon": "\u2715",
               "text": "Chatbot. Answers, then forgets."},
    "after": {"tag": "AFTER", "icon": "\u2713",
              "text": "Workspace. Keeps the work, owns it."},
},
```

## Proof-first structure

Where a slide makes a bold claim, set `proof` on that slide to render an
EVIDENCE strip. It replaces that slide's body lines. Dark card, yellow left
edge, the word EVIDENCE in yellow, then the claim plus outlet, date, and
link in light text. Keep the claim short, the strip must fit in three lines at
32px. DATA example, the sample slide 4, the boldest claim in the sample
("One source of truth"):

```python
"proof": ("EVIDENCE: Certified metrics, one number for all. "
          "Anthropic, 10 Nov 2026, "
          "claude.com/resources/articles/sheets-whiteboards-data"),
```

## Hook rule

The cover/first line must be a real question, a bold claim, or a surprising
stat. Never a flat headline. The sample cover asks "Is the chatbot dead
yet?" instead of announcing the launch.

## Story arc (6 slides, each teaches one thing)

1. COVER: the hook question, name the tools, promise the story. SAVE THIS
   marker in the footer
2. STAKE: why it matters, taught as a before/after (chatbot vs workspace),
   muted dark BEFORE vs yellow AFTER with a circular arrow between
3. THE NEWS: one key fact, media-led (what Claude builds for you now)
4. THE NEWS: one key fact, media-led (the trust layer, Data), with an
   EVIDENCE proof strip, outlet, date, and link, on the boldest claim
5. RECAP: the whole update as a short list, screenshot slide. Each line
   teaches one product in one breath, status on a yellow highlight, then the
   fine print. SAVE THIS marker in the footer
6. CTA: one action, save. Closes the loop on the cover question. Black
   panel, light text, yellow accent (same black as every slide now)

## Media slots

Every slide has a media area of 1080x780, the top 60 percent of the slide
(1.38:1). Official launch media goes in first, always. Use the slot table
below when building a new post, and write the exact asset into each slide's
`placeholder` field so the placeholder names what belongs there.

| Slide | Area | Size / aspect | What kind of media |
|---|---|---|---|
| 1 COVER | Full media area | 1080x780, 1.38:1, cover, centre | Official announcement hero image or launch image |
| 2 STAKE | Full media area | 1080x780, contain on the image's own background colour | Official announcement graphic that shows everything the update ships (here: the three-card Whiteboards / Sheets / Data graphic). Contain, not cover, so no card is sliced |
| 3 THE NEWS | Full media area | 1080x780, contain | Official product shot or card crop for exactly what the words name (here: Whiteboards + Sheets cards) |
| 4 THE NEWS | Full media area | 1080x780, contain | Official product shot or card crop for exactly what the words name (here: Sheets + Data cards, whole cards visible) |
| 5 RECAP | Full media area | 1080x780, contain on the image's own background colour | Official announcement graphic, full frame (here: the three-card graphic) |
| 6 CTA | Full media area | 1080x780, cover, centre 12% | Official announcement hero image or launch image, same as the cover |

### When the official asset is not available yet

Set that slide's `media` to `None` in the DATA block. The template renders
a clearly labelled dashed placeholder box in the media area reading
OFFICIAL LAUNCH IMAGE HERE, with the slot size (1080x780), the position
(top 60 percent of the slide), the aspect (1.38:1), and the note from the
slide's `placeholder` field naming the exact asset that belongs there. The
placeholder box is dark with a yellow dashed border on the black media
area, light title, yellow meta, grey note. It never silently reuses another slide's crop. If no official asset exists at
all, use a stock image only when it fits the words, and mark it clearly as
stock in the caption and sources. Never ship a placeholder to the feed.

### Fit rules

- `cover` (full-bleed crop): use when the image has no text near the
  edges, for example a hero illustration. `media_pos` picks the crop focus.
- `contain` (whole image on a `media_bg` colour): use when the image has
  text near the edges, for example a product-cards graphic. Set `media_bg`
  to the image's own background colour so the letterbox blends in.
- `crop: [x0, y0, x1, y1]`: pre-crops a region of the image with PIL, for
  example two cards of a three-card graphic. Always crop to the cards'
  full band (top and bottom margins trimmed) and use `contain`, so the
  cards show whole with their rounded corners intact. Never use `cover`
  on a card crop, it clips the cards' tops and bottoms.

## How to make a new post

Edit the DATA block at the top of `build.py`, or pass a JSON file with the
same shape (`python3 build.py --data post.json --out ./my-post`). Then run:

```
python3 build.py
```

Slides render to PNG with Playwright Firefox. System Chromium is blocked by
the Hatch WebGL policy, do not switch the renderer.

### Exactly what to swap

| Swap this | Where | Notes |
|---|---|---|
| Media | `media` on each slide in DATA | Real media first, official or stock. One image per slide is the norm, reuse a crop only when there is nothing else. `media_pos` picks the crop focus, for example `right center` to frame the right-hand card of a wide image. `media_fit: contain` with a `media_bg` colour shows the whole image instead of cropping it, use it when the image has text near the edges. `crop: [x0, y0, x1, y1]` pre-crops a region of the image, for example one card of a three-card graphic. Set `media` to `None` when the official asset is not ready yet, the placeholder box renders instead. |
| Placeholder note | `placeholder` on each slide | Names the exact official asset that belongs in the slot, shown inside the placeholder box when `media` is `None`. |
| Headline | `headline` on each slide | Anton, uppercase. Keep it short enough to fit two lines at the set size. Wrap the punch word in `<span class="accent">`. |
| Lower-third lines | `lines` on each slide | One sentence per line, Inter 800. Slide 5 is the recap list, one fact per line with the product name in `<span class="y">` (yellow) and the status (Beta, Live) in `<span class="t">` (ink on a yellow highlight). Slides with `before_after` or `proof` have no `lines`, the pattern replaces them. |
| Label and pill | `label` and `pill` on each slide | `label` is the small yellow kicker, for example `The news` or `Why it matters`. `pill` is the optional yellow status pill after it, for example `Beta`, `Live`, or `Fast update`. |
| Category pill | `category` on each slide | Yellow pill tag at the top of the slide, ink text on yellow. Default `FAST UPDATE`, override per slide for example `AI NEWS`. |
| SAVE THIS marker | `save: True` on a slide | Yellow SAVE THIS pill in the footer, bottom left, next to the slide number. Use on the cover and recap slides. |
| Dark contrast slide | `dark: True` on a slide | Lower third is the black #0B0D10 panel with light text and a yellow accent (same black as every slide now). CTA slide only, do not use it elsewhere. |
| Before/after | `before_after` on a slide | See the pattern section above. Replaces `lines` on that slide. |
| Proof strip | `proof` on a slide | See the proof-first section above. Replaces `lines` on that slide. |
| CTA | Slide 6 `headline` and `lines` | One action only. Default is save. |
| Caption | `sample/caption.md` | Write a fresh one per post, Instagram plus LinkedIn. First line is the take, one goal per caption, close with a question or a fightable claim, 3 to 5 hashtags on Instagram, max 3 on LinkedIn. |
| Date | `date` in DATA and slide 1 `label` | The announcement date. |

### What not to change

The layout, fonts, colors, slide count, and footer. If a story needs more
than two news slides, it is not a fast update, use the EXPLAINERS template.

## Sample

`sample/` holds a rendered example on the Anthropic Claude Whiteboards /
Sheets / Data launch (10 Nov 2026): slides 1 to 6, `caption.md`,
`sources.md`. The sample DATA block is the built-in default in `build.py`.
Slide 2 uses the before/after pattern, slide 4 uses the proof strip, slide
6 is the CTA slide (same black panel as every slide now). The caption is unchanged from the first
pass, the hook and the slide claims are the same words.
