# ROUNDUP template (weekly AI news)

## What it is for

The week's AI news in one swipeable post. One development per slide, cap 6 items.
12+ items dilute each one, and one wrong slide poisons the rest.

Use ROUNDUP when the story is the week, not one item. For one breaking item,
use the UPDATES template. For one concept explained, use the EXPLAINER template.

## Design (locked)

- 8 slides, all 1080x1350 (4:5)
- Original black + #FFD400 house palette (reverted 2026-11-11; the cream
  + blue + lime palette was tried on 2026-11-11 and rejected by Abhiram,
  the old black + yellow is better): black background #0B0D10, light
  text #F5F5F2, YELLOW #FFD400 (hooks, structure, category pill, big
  numbers, source cards, proof, positives, highlights), muted grey
  #9AA0A6 (secondary text). Source cards are dark #16181D, image-band
  borders muted #3A3F46.
  Anton/Archivo Black hero text, Inter 800 body. Do not go rainbow.
  Keep it premium and consistent.
- [CATEGORY] pill tag: yellow pill, ink text, at the top of every slide,
  naming the category ("AI THIS WEEK"), with the week label beside it.
- Progress bar: thin bar at the very bottom of every slide, faint yellow
  track rgba(255,212,0,0.25) with a yellow #FFD400 fill showing progress,
  plus slide numbers in 01 / 08 style in the footer.
- [SAVE THIS] marker: small yellow "SAVE THIS" marker at the bottom left
  of the cover and CTA slides (on the cover the SWIPE cue moves to the
  bottom right so the two never collide).
- Small @thewrapper.economy mark bottom corner, slide numbers (01 / 08)
- Item slides: black with light type and yellow accents. Big item
  number in yellow, 3-7 word headline, one line of what happened
  plus why it matters, visible source card (outlet name + date, muted
  border, yellow accent edge). Items with a verified stat show it as a
  big yellow number with a claim/evidence annotation in the number row
  (proof-first: at minimum the two boldest items). Add a stat to a new
  item with `stat_num` / `stat_note` in the data block; both must come
  from the verified source, never invented.
- Typography: Anton/Archivo Black heroes, Inter 800 body. Hero line-height
  1.0 to 1.04, body line-height 1.32 to 1.38, labels/kickers letter-spacing
  5-6px at 30-32px, min type 32px anywhere, vertical spacing scale
  28/36/48/64px. The size gap between hero and body is deliberately large
  so a slide reads faster at a glance.
- Hook rule: the cover/first line must be a real question, a bold claim,
  or a surprising stat. Never a flat headline.
- Type never smaller than 32px. Cover text stays inside the middle, clear of
  the outer 120px on every side.
- No em dashes anywhere the audience sees. Use commas, full stops, or
  restructure the sentence.

## Media slots

Each item slide has an image band, 840px wide and about 330px tall
(about 16:6), below the teaching line and above the source tag.

- If the item has real official media, it fills the band, cleanly cropped
  with `object-fit: cover` and a #3A3F46 border.
- If it has no media (`media` is `None`), the slide renders an explicit
  placeholder band in the same slot, not a silent typographic fallback.
  The placeholder is a dark #16181D panel with a dashed yellow #FFD400
  border, labelled "OFFICIAL IMAGE HERE", with the slot size
  ("840 x 330 px, about 16:6") and a one-line note of what fits there:
  official announcement graphic, product screenshot, or launch image.
- What fits in a slot: the official announcement graphic, a product
  screenshot, or a launch image from the item's own source. Source it
  from the official announcement first. Use real stock only if it fits
  the words on the slide. Never generate an image as a first resort, and
  never invent an official image that does not exist. If no real official
  image exists, leave the placeholder in place.
- In the sample, only item 01 has official media: the Anthropic hero
  image (`og-hero.png` from the Claude workspace announcement). Items
  02-06 show the placeholder, because no verified official image for
  those items is on file.

## Storytelling

The six items together must add up to a story about the week, not just a
list. The cover sub-line states what the week adds up to in one clear
sentence, each item slide teaches one clear thing (what happened and why
it matters, in one tight line), and the CTA frames that same story and
gives one action. Keep it tight, no long paragraphs.

## Structure

1. COVER: bold-claim hook + the single biggest item teased + "Save this"
2-7. SIX DEVELOPMENTS: one per slide, numbered 01-06
8. CTA: one action, "pick one to try" or "save this for later"

## How to make a new roundup (exactly what to swap)

1. Open `build.py` and edit ONLY the `ROUNDUP` data block at the top:
   - `week_label`: the week, e.g. "Week of 17 Nov 2026"
   - `cover_tease`: the single biggest item in one line
   - `cover_sub`: one line on what the week adds up to
   - `items`: exactly 6 entries, each with `headline` (3-7 words), `line`
     (one line, what happened and why it matters), `source` (outlet name
     + date), and `media` (path relative to the output folder, or `None`
     for the explicit OFFICIAL IMAGE HERE placeholder). Optional
     `stat_num` / `stat_note` adds the proof-first big number to an
     item (verified stat only, see Design).
   - `cta_headline`, `cta_body`, `cta_tag`: the closing action
2. Put any item media in the output folder first, then point `media` at it.
   Media paths in the data block are relative to the output folder.
3. Verify every item against its source BEFORE rendering. Record each item
   in `sources.md` in the output folder, with the source URL.
4. Run it:
   `python3 build.py [output-dir]`
   Default output is `./sample` next to this script. HTML files are kept next
   to the PNGs so a slide can be re-rendered after a text fix.
5. Read every rendered PNG and fix any text overflow, clipping, or crowding
   before the post goes to Abhiram for approval.
6. Write `caption.md` in the output folder: Instagram caption (first line is
   the take, one goal per caption, close with a question or a fightable claim,
   3-5 hashtags) plus a LinkedIn version (max 150 words, opinion in the first
   3 lines, never a news-lede, max 3 hashtags).

## Render

HTML per slide + Playwright Firefox to PNG, following the pattern in
`~/workspace/content-creation/carousels/claude-workspace-2026-11-11/build-slides.py`.
System Chromium is blocked by the Hatch WebGL policy, do NOT use it.
Fonts Anton, Archivo Black, Inter are in `~/.fonts`.

## Sample

`sample/` holds the first roundup built with this template: "AI this week",
week of 10 Nov 2026, with the Claude Whiteboards/Sheets/Data launch as item 01.
See `sample/sources.md` for the verification record and `sample/caption.md`
for the captions.
