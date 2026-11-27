# Sakhi Day 1 VISUALS v3 - Build Note

## Why v3 exists
Abhiram rejected the v2 stills (16:43 IST Nov 11): "they are like an SVG
components... create the components from scratch very properly like the
motion graphics... the components should be very clear or use something
better because that visuals are not appropriate."
The v2 uterus and fist were code-drawn flat vector shapes. They read as
cheap SVG, not professional motion graphics.

## Route chosen: (a) REAL anatomical illustration as the visual base
Three routes were compared:
- (a) Source a REAL, clear anatomical illustration (Creative Commons) and
  animate it in Remotion. CHOSEN. Zero budget, CPU-only, and the organ is
  genuinely 3D with depth, shading, gloss, and texture that no code-drawn
  shape can match. The motion graphics (squeeze pulse, labels, peel,
  pressure ring, arrows) sit ON TOP of a real organ.
- (b) Build polished motion-graphics components from scratch in
  Remotion/GSAP. REJECTED as the base: a hand-built SVG uterus, however
  polished, still reads as "a drawing" - which is exactly what was
  rejected. (b) is used for the motion layer on top of (a), not the organ.
- (c) AI-generate the anatomical visuals. REJECTED: generation is the
  worst-case last resort per media rules, and a real medical illustration
  is both free and more accurate.

## The source image (credit goes in the publish pack / sources, NOT on frame)
- File: "Blausen 0399 FemaleReproSystem 01.png" (2000x2000), artist
  Bruce Blaus / Blausen Medical, CC BY 3.0, via Wikimedia Commons.
  Source: https://commons.wikimedia.org/wiki/File:Blausen_0399_FemaleReproSystem_01.png
- The image is a labelled textbook plate (baked-in leader lines + beige
  background + title/labels). It was cleaned, NOT used raw:
  1. Cropped to the uterus + tubes (original x 1150-1680, y 600-960),
     excluding the vagina/genitalia, the ovaries, and most label text.
  2. Leader lines inpainted by horizontal linear interpolation per row
     (the vertical fundus line at orig x 1405-1425; the diagonal Cervix
     line, found by scanning for pure-black pixels: y = 325 + 0.25x).
     Black pixels in the crop went 6,805 -> 0.
  3. Beige background recolored to the plum stage (#1D0D17) via a
     warm + low-saturation mask, luminance-matched; then flattened to
     uniform #1D0D17 so no rectangle shows on the stage.
  4. Edges feathered (35px soft alpha falloff) so the image blends into
     the stage.
- Cleaned hero asset: `03-assets/medical/uterus-hero.png` (530x360 RGBA),
  copied to `06-remotion/public/uterus-hero.png`.
- Intermediate files (for audit, not for use): `uterus-crop-v1.png`,
  `uterus-cutout-v2.png`, `uterus-plum-v1/v2/v3/v4.png`,
  `uterus-hero-on-plum.png` (preview composites).
- Credit line for the publish pack / sources (NOT on the frame):
  "Uterus illustration: Bruce Blaus / Blausen Medical (CC BY 3.0),
  via Wikimedia Commons, cleaned and animated."

## What was built
- `src/diagrams-v3.tsx`:
  - `RealUterus` (drop-in replacement for v2 `LabelledUterus`, same
    props): renders `uterus-hero.png` with a squeeze pulse (width -6%,
    height +3%, brightness -8%, saturation +12%), gold leader labels
    (MUSCLE WALL / LINING / OPENING) anchored to the real anatomy, and
    a peel overlay for S06 (a thin pink band that slides down + larger
    gold-edged fragments, moved left off the OPENING leader line).
  - `SqueezeVisual` (replaces v2 `FistDiagram` in S05): the REAL uterus,
    large, with a gold pressure ring that closes in as it squeezes and
    four arrows converging ON the uterus. The fist analogy stays in words
    ("LIKE A FIST" title + "It squeezes, then lets go" line); the visual
    shows the muscle contracting. No fist photo: Commons fist results
    were political/protest imagery, and the uterus contracting
    communicates the squeeze more directly.
- `src/SakhiDay01v3.tsx`: same 16 shots, same timing, same captions as
  v2; only the organ and squeeze visuals change. Composition id
  `SakhiDay01v3`. Registered in `src/Root.tsx` alongside the v2 comp.
- Hero scales bumped (the real image is wide-short, so it needs more
  width to carry the same weight as the v2 square diagram): S02/S06/S15
  1.02 -> 1.2, S01 0.85 -> 1.05, S07 0.8 -> 1.0, S08 0.68 -> 0.85,
  S03 0.55 -> 0.7, S16 0.9 -> 1.1, silhouette inner 0.47 -> 0.6.
- S13 hand: shrunk 0.75 -> 0.62, pushed down 110px onto the lower belly,
  opacity 0.82 so the uterus shows through the palm.

## Fixes found in the still review (all fixed, stills re-rendered)
1. S05 arrows pointed OUTWARD (away from the uterus). Flipped all four
   so they converge inward (a squeeze). Verified in v3-s05.png.
2. S06 peel overlay was a big pink oval that read as a "pill". Rebuilt
   as a thin horizontal band (a layer) + bigger fragments. Verified.
3. S13 hand covered the whole torso, then covered the uterus. Shrunk,
   lowered, made semi-transparent so the uterus shows through. Verified.
4. S02 MUSCLE WALL label pointed at the tube, not the dome. Anchor moved
   onto the fundus dome. Verified.
5. Drop-shadow glow drew a visible rectangle around the image. Removed
   (background is uniform plum; the organ's own shading carries depth).

## Stills (preview only, do NOT render the full video yet)
`06-remotion/out/rebuild-stills-v3/v3-s01.png` ... `v3-s16.png` (16 files,
1080x1920, mid-frame of each shot, draft v1 Kokoro timings/captions).
- S01 hook + real uterus. S02 labelled hero (MUSCLE WALL / LINING /
  OPENING). S03 stomach dismissed, real uterus below. S04 faceless
  silhouette, real uterus in pelvis. S05 LIKE A FIST, pressure ring +
  inward arrows. S06 lining peels as a thin band + fragments. S07 three
  gold PROSTAGLANDINS dots + down arrow to the uterus. S08 48 HOURS.
  S09/S10/S11 FlowTube pinch/reopen + 400 mmHg. S12 measuring cup +
  30-40 mL. S13 hand pressing the belly, uterus showing through.
  S14 NOT BROKEN silhouette at rest. S15 labelled uterus at rest.
  S16 Day 2 card.

## Checks
- No em dash (or en dash) in any v3 visible string. The two em dashes in
  the codebase are code only: a comment in timings.ts and the caption
  filter in components.tsx that STRIPS em-dash tokens from display.
- No Wrapper Economy brand name, no on-screen sources, no app mention.
- Anu stays faceless (neon silhouette only, no photo/real person).
- Static solid plum stage only. No animated backdrops.
- Full video NOT rendered (VO still blocked on memory). Stills only.

## Known nits (not fixed, for his call)
- S03 stomach is still the code-drawn GlossyStomach (flat-ish, more
  cartoon than the real uterus). It is the "wrong suspect" being
  dismissed, so the contrast is acceptable, but a real stomach photo
  would match v3 better. Only rebuild if he asks.
- S09/S11 FlowTube is a code-drawn vessel (kept from v2). It is a simple
  tube, not an organ, so flat reads fine.
- Captions/timings are the draft v1 Kokoro ones. Re-time with the
  Chatterbox VO (lock_timings.py + gen_captions.py) before the final
  render, as in the v1 build note.

## Next step (when he approves the stills)
Render the Chatterbox VO (resume-safe chunked script, needs MemAvailable
>= ~4.5 GB), re-run word_timings.py + gen_captions.py + lock_timings.py,
render the final video, QA, deliver. Sakhi voice question still open:
keep the locked Chatterbox default (male-range ~143 Hz) or switch Sakhi
to a female voice (Turbo default ~218 Hz).
