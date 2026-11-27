# Sakhi Day 1 VISUALS v4 - Build Note

## Why v4 exists
Abhiram's feedback on v3 (17:07 IST Nov 11): "The labeling was good but
the visual of the uterus was not good. Use better visualization skills
and make better components for explaining stuff."
The v3 Blaus render is accurate but reads as a gritty textbook plate: the
cross-section texture is raw and messy, the tubes look worm-like, the
colours are harsh, and the whole thing feels clinical rather than like a
premium explainer visual.

## Route chosen: (b) BUILD a polished stylised component from scratch
Route (a) was evaluated first. The cleanest CC source is Servier Medical
Art (smart.servier.com, CC BY) - a clean flat vector diagram of the whole
female reproductive system. It is tidy but it is still a textbook diagram
(flat fills, no depth, no gloss), and it would need cropping +
recolouring to the house palette. No clean glossy 3D cross-section exists
in CC sources besides Blaus (gritty). So the organ is BUILT: a
Kurzgesagt / she.explained-style stylised uterus with proper radial
gradients (soft 3D volume), a specular gloss on the dome, a soft drop
shadow, tapered gradient tubes with a top highlight, gradient ovaries,
and a layered cross-section (rose muscle wall, luminous pink lining,
dark cavity with a warm inner glow). This is NOT flat SVG: every surface
has a gradient, a highlight, or a shadow. The Blaus render is NOT used
anywhere in v4 (no uterus-hero.png load; the only Blaus mentions are in
code comments explaining the change). The organ is original code-drawn
artwork, so no credit line is needed.

## What was built
- `src/diagrams-v4.tsx`:
  - `PolishedUterus` (same props as RealUterus / LabelledUterus, so a
    drop-in replacement): 640x640 local box, same geometry as v2, so
    label anchors and shot scales carry over. Layers, back to front:
    soft drop shadow; fallopian tubes (tapered gradient strokes, top
    highlight, soft fimbriae fronds, tucked inside the body edge so no
    gap opens on a squeeze); gradient ovaries with a highlight dot;
    pear-shaped muscle body (radial gradient, rim light on the upper-left
    dome, specular gloss, warm bottom shade); dark cavity (radial
    gradient melting into the plum stage, warm inner glow at the base);
    luminous lining band (gradient + soft glow, small soft inner-edge
    bumps, NOT the v2 "teeth"); shed fragments; cervix (tapered gradient
    channel, subtle dark canal slit, left-edge highlight). Squeeze
    narrows the muscle body only (tubes stay put) + brightness/saturate
    shift. Peel detaches the lining band downwards + fragments (same
    mechanism as v2). Labels: same text, positions, and style as v3
    (MUSCLE WALL / LINING / OPENING + plain-word meanings) - the
    labelling was good and is unchanged.
  - `SqueezeVisualV4` (S05): same gold pressure ring + four inward
    arrows as v3, now around the polished uterus (scale 0.95). The fist
    analogy stays in words only.
- `src/SakhiDay01v4.tsx`: copy of SakhiDay01v3.tsx with the import
  swapped to diagrams-v4 and scales adjusted for the square 640x640 box
  (v2 scales: S01 0.85, S02/S06/S15 1.02, S03 0.55, S04/S13/S14 inners
  0.47, S07 0.8, S08 0.68, S16 0.9). Composition id `SakhiDay01v4`,
  registered in `src/Root.tsx` alongside v2 and v3.
- Same 16 shots, same timing, same captions, same labels as v3. Only the
  organ visual changes. The messengers, numbers (48 hours, 400 mmHg,
  30-40 mL), silhouette, stomach, FlowTube, MeasuringCup, and Day 2 card
  are unchanged.

## Stills (preview only, do NOT render the full video yet)
`06-remotion/out/rebuild-stills-v4/v4-s01.png` ... `v4-s16.png` (16 files,
1080x1920, mid-frame of each shot, draft v1 Kokoro timings/captions).
Viewed and verified: S01 (hook + organ), S02 (labelled hero), S03
(stomach dismissed, uterus below), S04 (silhouette, NOT UP HERE / DOWN
HERE), S05 (LIKE A FIST, ring + inward arrows), S06 (lining detached and
sliding down + fragments), S07 (three gold PROSTAGLANDINS dots + down
arrow), S08 (48 HOURS), S13 (hand pressing the belly, uterus showing
through the palm), S15 (labelled uterus at rest). S09/S10/S11 (FlowTube),
S12 (MeasuringCup), S14 (silhouette at rest, same component as S04),
S16 (Day 2 card) use unchanged components and were rendered but not
individually re-viewed; the uterus does not appear in S09-S12.

## How each key still reads at a glance
- S02: a glossy pink uterus, instantly recognisable, with the three
  labels (MUSCLE WALL / LINING / OPENING) pointing at the right parts.
  The gloss on the dome and the soft shadow give it premium depth.
- S05: the muscle visibly squeezing - gold ring closing in, four arrows
  converging on the organ.
- S06: the pale lining band detached and sliding down inside the cavity,
  fragments falling out of the opening below.
- S07: three big gold messenger dots labelled PROSTAGLANDINS, travelling
  down an arrow to the uterus.
- S08: giant 48 HOURS with its plain-word meaning, polished uterus below.

## Checks
- `npx tsc --noEmit` clean.
- Zero em dashes and zero en dashes in any v4 visible string (grep).
- No Wrapper Economy brand name, no on-screen sources, no app mention.
- Anu stays faceless (neon silhouette only, no photo/real person).
- Static solid plum stage only. No animated backdrops.
- Full video NOT rendered (VO still blocked on memory). Stills only.
- One render attempt was interrupted by a service restart (empty output
  dir, no partial file); re-ran cleanly afterwards. No other defects
  found in the still review, so no fix loop was needed.

## Known nits (not fixed, for his call)
- S03 stomach is still the code-drawn GlossyStomach (the dismissed
  "wrong suspect", so the contrast is acceptable). A real stomach photo
  would match v4 better. Only rebuild if he asks.
- S09/S11 FlowTube is a code-drawn vessel (kept from v2). It is a simple
  tube, not an organ, so flat reads fine.
- The lining's inner-edge bumps are small soft dots; they read as the
  lining's texture, not a mouth.
- Captions/timings are the draft v1 Kokoro ones. Re-time with the
  Chatterbox VO (lock_timings.py + gen_captions.py) before the final
  render, as in the v1 build note.

## Next step (when he approves the stills)
Render the Chatterbox VO (resume-safe chunked script, needs MemAvailable
>= ~4.5 GB), re-run word_timings.py + gen_captions.py + lock_timings.py,
render the final video, QA, deliver. Sakhi voice question still open:
keep the locked Chatterbox default (male-range ~143 Hz) or switch Sakhi
to a female voice (Turbo default ~218 Hz).
