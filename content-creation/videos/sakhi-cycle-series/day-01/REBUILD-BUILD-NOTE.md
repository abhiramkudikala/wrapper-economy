# Sakhi Cycle Series — Day 1 REBUILD — Build Note (skeleton stage)

**Video:** "28 Days Inside Your Cycle" — Day 1 rebuild (v1 rejected for dumb
storytelling/visuals; rebuild per `../REBUILD-SPEC.md` §4, CODE baseline).
**Status:** SKELETON BUILT, VISUALLY VERIFIED ON STILLS — awaiting the new
Chatterbox VO + `words.json` before re-timing and the final render.
**Do NOT render the final video on the current timings** — they are the v1
Kokoro draft timings (66.96 s); the Chatterbox VO is expected ~55 s.

## Backup

- `../out/final.mp4` (v1) backed up to `../out/final-v1-kokoro.mp4`
  (md5 `c78f3cae77d28fe69c1003a02b8133de`, identical to `final.mp4`).
  `final-v2.mp4` untouched. `../out/final.mp4` itself NOT yet overwritten.

## What was built

Remotion 4.0.541, `06-remotion/` (node_modules symlink untouched, no reinstall).
`src/components.tsx` rewritten (asset library), `src/SakhiDay01.tsx` rewritten
(16-shot skeleton). `tsc --noEmit` passes.

### Asset library (REBUILD-SPEC §4, all CODE, no generated video, no Flow)

- **A1 `FibreUterus`** — pear body, horizontal muscle striations wrapping the
  body, specular gloss, marbled vein texture, tubes horizontal from the top
  corners, ovaries on stalks below the tube ends. Two colour states by a
  `state` variable: red normal (`#C94B6B`) / purple choked (`#7A4A8A`),
  re-skins body, tubes and ovaries. Squeeze = width -7% + deepening overlay.
- **A2 `InteriorSection`** — cross-section: thick striated muscle-wall ring,
  dark cavity, lining as a textured band hugging the inner wall with torn
  teeth + red vein marbling. Peel loosens the band slightly; shedding is
  carried by gold-edged fragments drifting out through the cervix.
- **`ParticleFlood`** — 70 deterministic (seeded) gold particles stream in
  from the frame edges and fill the cavity; `build` grows density, `ease`
  fades it back down. Particles orbit inside the cavity after arrival.
- **A3 `FibreStack`** — two columns of stacked cylindrical fibre bundles
  (vertical striations, gloss) + a vertical blood vessel with red cells.
  `pinch` 0..1 narrows the vessel to a point at y=830; cells dam above the
  pinch and thin out below it. Pink open / purple pinched states.
- **A4 `BodySilhouette`** — faceless neon-pink female outline (head, torso,
  waist, hips, legs) with the small fibre uterus glowing inside the pelvis
  and an optional pulsing gold ring on the belly surface.
- **A5 `Burst`** — full-screen radial energy burst: pink/red fibre streaks +
  white light rays converging to a bright point. Streaks already ~30%
  extended at p=0 so frame 0 is energy, not a blob.
- **A6 `GlossyStomach`** — J-shaped stomach as a same-fill union
  (oesophagus tube + fundus/body + antrum + pylorus tail, one shared
  userSpaceOnUse gradient so no seams), gloss, marble veining, fibre lines.
- **Kept from v1:** measuring cup + real spoons (S12), Day 2 card (S16),
  StatChip, GoldLabel, selection-box Captions. Deleted: AnuBed, AnuHandBelly,
  AnuStretch, grey StomachOutline, AbdomenCheck, Bokeh.

### Shot map (REBUILD-SPEC §4)

| Shot | Visual |
|---|---|
| S01 | A5 burst + A1 hero already squeezing, `DAY 1` label (bedroom CUT) |
| S02 | A1 large, squeezing visibly |
| S03 | A6 glossy stomach centre, dims/shrinks away while A1 stays bright; gold `STOMACH?` chip struck through on "not" (visual gag) |
| S04 | A4 silhouette, gold ring pulsing on the belly (hand CUT) |
| S05 | A1 fibres compressing, label `UTERUS, A MUSCLE AT WORK` |
| S06 | Dolly A1 exterior into A2 interior (matched centres/scales at handover); lining peels, fragments drift out |
| S07 | A2 + 70-particle gold FLOOD filling the cavity |
| S08 | Particles at max density then easing; chip `48 HOURS - PEAK` on "48" |
| S09 | A3 macro, vessel narrows, cells slow/dam |
| S10 | A3 purple, vessel pinched SHUT to a point, cells dammed; chip `400 mmHg` on "400" |
| S11 | A3 reopens, cells flow, pink returns |
| S12 | Measuring cup KEPT; chip `30-40 mL` on "30" |
| S13 | A4 full frame, pulsing gold ring on the belly above the small uterus |
| S14 | A4 at rest + A1 resting (the small glowing uterus inside the silhouette IS the resting A1; stretch CUT) |
| S15 | A1 resting, glow soft and steady, slightly larger than S02 |
| S16 | Day 2 card KEPT, morphs in from A1, holds at full brightness |

### Rules honoured in the skeleton

- Static solid plum `#1D0D17` stage ONLY — no bokeh, no gradient, no animated
  backdrop (v1's radial gradient + Bokeh component removed).
- Captions: Inter 800, word-synced, top-centre, selection-box grammar,
  driven ONLY by `words.json` via `src/captions.ts`.
- **No em dashes in any visible text.** All labels/chips use hyphens or
  commas (`48 HOURS - PEAK`, `30-40 mL`, `UTERUS, A MUSCLE AT WORK`,
  `LOOKS LIKE A LOT - MEASURES AS A LITTLE`). `Captions` drops standalone
  em-dash tokens at render time, and `gen_captions.py` now drops them when
  regenerating `src/captions.ts`. (Only remaining em-dash characters in
  `src/` are in comments and in the filter's own comparison literal —
  none are rendered.)
- No "The Wrapper Economy", no on-screen sources, no app mention.
- Morph/dissolve transitions only (12-frame overlaps), zero hard cuts.
- Squeeze on ONE continuous global 1.4 s cycle keyed on global video
  seconds; continuous camera push-in across shots, no per-shot scale reset.
- Anu stays in the VO only. No Flow, no generated video, no illustrated Anu.
  Faceless throughout.

## Skeleton verification (stills, draft timings, Kokoro VO still in place)

`tsc --noEmit` passes. Stills rendered with
`TMPDIR=$HOME/workspace/.hyperframes-tmp` into `out/rebuild-stills/` and
viewed: t=0 (burst + hero uterus + `DAY 1` + caption), 2 s (A1 striations /
gloss / tubes read as a muscle), 5 s (stomach), 6 s (S03/S04 dissolve),
12 s (S05 label + squeezing A1), 13.3/14.3 s (S06 dolly + peel),
16 s (A2 lining band + flood), 20.3 s (S08 max-density flood + `48 HOURS -
PEAK` chip on "48"), 26 s (A3 vessel narrowing, cells damming), 32 s (A3
purple, vessel pinched shut, `400 mmHg` chip), 38 s (cup + real spoons),
44 s (A4 silhouette + belly ring, no em dash in caption), 66 s (Day 2 card
at full brightness, wave risen).

Skeleton fix loop (found on stills, all fixed and re-verified):
1. Frame 0 was a white blob — burst streaks now pre-extended, A1 in from frame 0.
2. Caption rendered an em dash at 44 s — the filter literal had been
   clobbered by a broad sed; restored with the `\u2014` escape, plus the
   `gen_captions.py` drop.
3. Stomach read as a banana, then as a round blob — rebuilt twice as a
   same-fill union; now reads as a J-shaped stomach.
4. A2 lining was a central zigzag column reading as a spine — rebuilt as a
   wall-hugging band with torn teeth; peel now loosens the band + sheds
   gold-edged fragments through the cervix.
5. A3 striation lines floated outside the bundles and the macro sat in the
   caption band — striations moved inside the bundles, whole macro shifted
   below the caption band (vessel 420-1260, pinch point y=830).
6. S06 dolly showed two stacked organs mid-transition — handover now uses
   matched centres and matched scales (A1 grows 1-2.4x while A2 shrinks
   2.4-1x); mid-dolly reads as flying into the organ.
7. `STOMACH?` chip sat over the S04 silhouette's head during the dissolve —
   chip now fades out in the last 0.5 s of S03.

## Known limitations / watch items for the final pass

- S03/S04 boundary: a still taken at exactly t=6.0 (mid-dissolve) still
  shows the dimming stomach overlapping the fading-in silhouette — that is
  the 0.4 s morph itself, not a bug; the chip no longer collides with the head.
- The stomach is a stylised diagram organ, not a photoreal render — it reads
  as a stomach in context (peach J-shape + oesophagus + pylorus tail).
- S14's "A1 resting" is the small uterus inside the A4 silhouette, not a
  second large uterus — deliberate, to avoid cluttering the silhouette.
- `public/vo_full.wav` + `vo_full.wav` + `words.json` + `src/captions.ts` +
  `src/timings.ts` are still the v1 Kokoro set. Nothing in the skeleton
  depends on them except timings; the composition duration (2009 frames) and
  the `TOTAL` constant in `src/SakhiDay01.tsx` must be updated with the new VO.

## EXACT next steps (when the new Chatterbox VO + words.json arrive)

1. Replace `public/vo_full.wav` (real copy, not symlink) and `vo_full.wav`
   with the new VO; replace `words.json`; update `vo.txt` if the spoken
   text changed (it should not — same 183 words).
2. Run `python3 gen_captions.py` (regenerates `src/captions.ts`, em dashes
   dropped) then `python3 lock_timings.py` (regenerates `src/timings.ts`:
   SHOTS, CHIPS, TEASE_MORPH_T, VO_SECONDS). Check the printed chip times
   (48 / 400 / 30) and the aligned-words count.
3. Update the composition `durationInFrames` in `src/SakhiDay01.tsx` to
   `ceil(VO_SECONDS * 30)` and the `TOTAL` constant to match. The S03
   "not" time (currently hardcoded 5.24 s in `StomachGag`) must be re-set
   from the new word timings (start of "not" in beat 2).
4. `tsc --noEmit`, then render stills at t=0, 2, 6, 12, 16, 26, 32, 38, 44 s
   (cold-still test) and re-check every shot + every chip pop.
5. Full render with `TMPDIR=$HOME/workspace/.hyperframes-tmp`, mix with
   `public/pad.wav`, loudnorm to -14 LUFS / true peak < -1.0 dBTP (v1 lesson:
   measure the DELIVERED file, TP -1.7 in loudnorm to land ~-1.6 after AAC).
6. Deliver `../out/final.mp4` + `../out/final-light.mp4` + `thumbnail.png`
   (hero frame, fibre uterus at ~2 s), run video-qa-gate (sync, loudness,
   transcript diff vs locked script, frames viewed, palette, no hard cuts,
   no frozen frames, no em dashes, no bokeh, 360 px phone test, cold-still
   test), max 2 fix loops, then update `../07-qa/qa-report.md` and
   `../07-qa/publish-pack.md`.

## Files

- `06-remotion/src/components.tsx` — asset library A1-A6 + captions/chips/cup/card.
- `06-remotion/src/SakhiDay01.tsx` — 16-shot composition skeleton.
- `06-remotion/gen_captions.py` — patched (drops standalone em-dash tokens).
- `06-remotion/out/rebuild-stills/` — verification stills for this skeleton.
- `../out/final-v1-kokoro.mp4` — v1 backup.
