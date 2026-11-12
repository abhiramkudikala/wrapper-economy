# Sakhi Day 1 visuals v2 — rebuild note (clarity-first)

Abhiram rejected the v1 rebuild stills (16:26 IST Nov 11): he could not
understand what the images were showing. v2 rebuilds every shot as a
labelled diagram (explainer-video grammar on the plum stage): one idea per
shot, every part labelled, numbers as heroes with plain-word meanings, the
fist analogy drawn as one literal object. No ghosted double shapes, no
ambient particles, no gloss/marbling.

## What changed vs the rejected v1 stills

- **LabelledUterus** (`src/diagrams-v2.tsx`): ONE flat cross-section.
  Solid pink muscle wall, dark cavity, light-pink lining band hugging the
  inner wall, tubes + ovaries, cervix opening. Gold labels with leader
  lines: MUSCLE WALL / the uterus itself, LINING / the layer that sheds,
  OPENING / where it leaves. The jagged "teeth" on the lining edge were
  replaced with small bumps (the teeth read as a mouth).
- **FistDiagram**: redesigned as a CLOSED fist, short knuckle bumps on a
  compact palm, diagonal thumb across the front, wrist below, inward
  arrows. The first version had long fingers and read as an open hand.
- **MessengerDots**: three big labelled gold dots (PROSTAGLANDINS / the
  messengers that tell it to squeeze) travelling down a dashed arrow to
  the uterus. The arrow chevron now sits below the dots so it is never
  hidden behind them.
- **FlowTube**: one horizontal vessel. The pinch now uses a doubled
  control-point dip (a quadratic curve only moves half its control offset
  at the midpoint, so the old tube barely narrowed). S09 narrows to a
  clear thin waist with cells damming on the left; S10 pinches to a
  literal point. "PINCHED SHUT" + "blood piles up" / "nothing gets
  through" only appear once pinch > 0.85, so S09 never claims "shut"
  while the tube is still open.
- **NumberHero**: 48 HOURS ("The peak. Day one squeezes hardest.") and
  400 mmHg ("How hard it squeezes. About 20 times its resting level.")
  are giant with plain-word meanings. The "PINCHED SHUT" label was moved
  above "BLOOD FLOW" so the two no longer collide.
- **BodySilhouette**: new `inner` prop swaps the glossy fibre uterus for
  the flat LabelledUterus, so the organ inside the body matches the
  diagram shots. S13/S14 shift the silhouette down 170px so the title
  and plain line clear the head. S13 hand is shrunk to 0.75 around the
  belly point and now visibly presses the lower belly.
- **S03**: the "STOMACH" label that collided with the "STOMACH?" struck
  chip is removed (the chip IS the label). Stomach enlarged to 560px.
- **S04**: "NOT UP HERE" anchor moved right so it no longer clips off
  the left frame edge.
- **Em dashes**: 9 standalone "—" words found in `src/captions.ts` (left
  over from the Kokoro word timings) and removed. `vo.txt` is clean.
  Zero em dashes remain in diagrams-v2.tsx, SakhiDay01.tsx,
  components.tsx, captions.ts (verified by grep).

## Fixes found during the still review (all fixed and re-verified)

1. Fist read as an open hand -> redesigned as a clenched fist.
2. "BLOOD FLOW" / "PINCHED SHUT" overlapped in S10 -> label moved up.
3. "STOMACH?" chip collided with the "STOMACH" label in S03 -> label removed.
4. "NOT UP HERE" clipped off the left edge in S04 -> anchor moved right.
5. Messenger arrow chevron hidden behind the middle dot in S07 -> arrow
   extended, chevron below the dots.
6. S09 pinch too weak / "PINCHED SHUT" showing while the tube was still
   open -> doubled control dip, threshold raised to 0.85.
7. S13 hand too big + title overlapping the head -> silhouette shifted
   down, hand shrunk to 0.75.
8. S14 title + plain line overlapping the head -> silhouette shifted down.
9. HandPress vanished when scaled via an SVG `<g transform>` scale-about-
   point (renders nothing, no error). Fixed by scaling the wrapper div
   with the CSS `scale` property + `transformOrigin` instead. Do not use
   SVG `<g>` scale-about-point transforms in this project.
10. Inner uterus inside the silhouette was still the glossy fibre version
    -> swapped to the flat diagram via the new `inner` prop.

## Verification

- `npx tsc --noEmit` clean.
- All 16 stills in `out/rebuild-stills-v2/` (v2-s01.png .. v2-s16.png),
  each viewed and passed the clarity test ("would someone who has never
  heard of this understand it at a glance?").
- Em-dash grep: 0 in all visible-text sources.

## Still open (not part of this task)

- Full video render waits on the Chatterbox VO (needs MemAvailable
  >= ~4.5 GB; resume-safe script at `06-remotion/render_vo_chatterbox.py`).
- Timings are still the v1 Kokoro draft: after the Chatterbox VO lands,
  re-run `lock_timings.py` + `gen_captions.py` on the new words.json and
  re-time every shot boundary BEFORE the final render. When re-running
  `gen_captions.py`, strip any standalone "—" words so they never return.
