# Explainer carousel template

Explains one AI concept so a non-technical reader gets it. Diagram led,
fantastic visuals, built on the speedy_devv skeleton. This is the concepts
template, for ideas, not news.

## Design

- Original black + #FFD400 house palette (reverted 2026-11-11; the cream
  + blue + lime palette was tried on 2026-11-11 and rejected by Abhiram,
  the old black + yellow is better). Palette, recorded here:
  - black background #0B0D10, light text #F5F5F2
  - YELLOW #FFD400: hooks, structure, category pill, proof, positives, highlights
  - muted grey #9AA0A6: secondary text
  - dark card #16181D, muted border #3A3F46
  - Yellow is the accent for hooks, structure, proof, and highlights, on
    black with light text. Diagram panel bg dark #16181D, borders
    yellow/muted, light text, yellow for structure/arrows, yellow for the
    positive/outcome elements.
- Anton / Archivo Black hero text, Inter 800 body.
- Typography: hero line-height 1.0, body line-height 1.34, labels/kickers
  32px with 5-6px letter-spacing, no type smaller than 32px anywhere.
  The hero is much bigger than the body so a slide reads at a glance.
  Vertical spacing scale: 28/36/48/64px.
- Hook rule: the cover/first line must be a real question, a bold claim, or
  a surprising stat. Never a flat headline.
- [CATEGORY] pill: solid yellow pill, ink text, top left of every slide
  (from `category` in DATA, default "EXPLAINER").
- [SAVE THIS] marker: yellow pill in the footer, bottom left, on the cover
  and summary slides, where the reader is most likely to save.
- Progress bar: thin bar at the very bottom of every slide, faint yellow
  track with a yellow fill at idx/total, plus "01 / 07" style numbers in the
  footer.
- Small @thewrapper.economy mark bottom corner. All slides 1080x1350 (4:5).
- Diagrams are built in HTML/CSS (boxes, arrows, flow lines, before/after
  comparisons), not photos. One idea per slide, one stat per slide, diagrams
  and formulas as the proof, not paragraphs.
- All text stays clear of the outer 120px on every side. No type smaller
  than 32px.
- No em dash anywhere the audience sees it. Use commas, full stops, or
  restructure the sentence.

## Proof-first

Where a slide makes a bold claim, it gets a proof card: a dark source
strip with a yellow left edge and an "EVIDENCE" annotation, naming the
outlet and date. In DATA, set `stake_proof` and/or `summary_proof` to
one string in the shape "EVIDENCE: <claim>. <Outlet>, <date>." Applied
in the sample to the stake slide (slide 2) and the summary slide
(slide 6), using the verified facts in `sample/sources.md` (Anthropic
announcement, 10 Nov 2026). Do not change the verified facts.

## Before/after pattern (reusable)

The `before_after` diagram type renders the before/after pattern:
a muted dark BEFORE box (dark muted #1A1D22 fill, muted border, X icon)
vs a yellow AFTER box (#FFD400 fill, check icon), a yellow circular arrow
between them, and a short caption under each side. Fields:
`before_title`, `before_lines`, `before_caption` (optional),
`after_title`, `after_lines`, `after_caption` (optional). Keep the lines
and captions short (one line each where possible) so the diagram fits
above the body and footnote without touching the SWIPE cue.

## Structure (7 slides)

1. COVER: a real question, a bold claim, or a surprising stat, 6 words or
   fewer, plus one line of promise and up to 3 short chips. Never a flat
   headline.
2. STAKE: why this matters, one sentence. Also a second cover.
3. STEP 1: one step, with a diagram OR an official image (see the media
   slot below), at most 25 words of body text.
4. STEP 2: same shape as step 1.
5. STEP 3: same shape as step 1.
6. SUMMARY DIAGRAM: the whole concept as one flow diagram, plus a proof
   card (see Proof-first above). The screenshot slide. The SAVE THIS
   marker is in the footer here.
7. CTA: one action, save or comment a keyword. Rendered on the black
   #0B0D10 panel (same black as every slide now), hero accent in yellow.

## Official media slot (step slides)

A step sometimes needs an official image instead of a diagram, for
example a product screenshot, an official launch graphic, or an official
announcement graphic. The template is diagram-led, so media is optional,
but the slot is real:

- Where it goes: in the same diagram area on a step slide, inside a
  labelled frame ("OFFICIAL IMAGE") with a caption line under it naming
  the source (outlet + date, for example "Anthropic, 10 Nov 2026").
- Size and aspect: put the image file in the post folder under `media/`
  and reference it by relative path (for example `media/launch.png`).
  Source at least 1640px wide; 4:3 or 16:9 both work. It renders full
  width of the diagram panel and is cropped to a 200px tall band, so keep
  the key content centred in the image.
- What fits: product screenshots, official launch images, official
  announcement graphics. Real assets only, with credit in the caption
  line. Never a stock photo, never a generated image passed off as
  official.
- In the DATA shape, a step carries either a `diagram` field OR a
  `media` field (`{"src": "media/launch.png", "source": "Anthropic,
  10 Nov 2026"}`), never both. The script asserts this and requires
  both `src` and `source` when `media` is used.
- If a step has neither a diagram nor media, the slide renders a
  clearly labelled dashed placeholder box reading "OFFICIAL IMAGE OR
  DIAGRAM HERE" instead of leaving a gap. Never ship a post with the
  placeholder visible.
- Media frames are taller than diagrams, so keep a media step's body
  short (around 15 words) and its footnote to one line, or the slide
  overflows into the swipe area.

## How to make a new post

Edit the `DATA` block at the top of `build.py`, or pass a JSON file with the
same shape using `--data`. Then run:

```bash
python3 build.py
python3 build.py --data my-post.json --out ./my-post
```

Renders with Playwright Firefox. System Chromium is blocked by the Hatch
WebGL policy, so do not switch the renderer to Chromium.

Exactly what to swap for a new post:

- `cover_question`: the question or key term, 6 words or fewer.
- `cover_promise`: one line of promise under the question.
- `cover_chips`: up to 3 short chips (for example BOARD, SHEET, DASHBOARD).
- `category`: the yellow pill tag, top of every slide (for example
  "Explainer").
- `stake_hero`: the big second-cover line.
- `stake_proof`: optional proof card on the stake slide, "EVIDENCE: ..."
  shape (see Proof-first above).
- `summary_proof`: optional proof card on the summary slide, same shape.
- `stake_body`: one sentence on why this matters.
- `stake_echo`: one short line restating the core contrast.
- `steps`: exactly 3 steps. Each needs `title`, `status` (for example Beta
  or Generally available), `hero`, `body` (at most 25 words, enforced by the
  script), a `diagram` OR a `media` field (see the media slot section
  above), and a `footnote` (exports, partners, or a stat).
- Diagram types: `flow` (3 boxes with arrows, give `boxes` as title and
  subtext pairs), `sheet` (a mini spreadsheet, give `tabs`, `rows`, and a
  `note`), `before_after` (give `before_lines` and `after_lines`).
- `summary_nodes`: 4 short nodes, the whole concept as one flow. The last
  node renders highlighted.
- `summary_line`: the takeaway line under the flow.
- `cta_hero`: the one action (for example "Comment WORKSPACE").
- `cta_body`: one line telling the reader what to do.
- `cta_follow`: one short follow line.
- Caption: write a fresh `caption.md` in the post folder (Instagram plus
  LinkedIn versions). First line is the take, not the topic. One goal per
  caption. Close with a question or a fightable claim. Instagram: 3 to 5
  hashtags. LinkedIn: max 150 words, opinion in the first 3 lines, never a
  news-lede, max 3 hashtags.

## Sample

`sample/` holds the rendered sample carousel: workspace AI, explained from
the Anthropic Claude Whiteboards / Sheets / Data launch (10 Nov 2026).
Slides `slide-1.png` to `slide-7.png`, plus `caption.md` and `sources.md`.
The sample `DATA` block is the default in `build.py`, so running
`python3 build.py` with no arguments rebuilds it.
