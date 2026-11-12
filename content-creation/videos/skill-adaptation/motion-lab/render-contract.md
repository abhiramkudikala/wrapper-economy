# Render contract — draft for `hyperframes-build` / `remotion` (build rules)

> **Merge note (parent):** paste the contract block into the Rules section of
> `hyperframes-build/SKILL.md` and the equivalent rules spot in
> `remotion/SKILL.md`. Source: Florence's Motion Lab render contract as
> written up in the dev.to piece (arqamwd). Method extracted in our own
> words; no article prose copied. The table below states, for each line,
> whether our stack already satisfies it and what to add.

## The contract (paste under every build brief)

```
RENDER CONTRACT
- One self-contained build. Only the libraries named in the brief, pinned
  to an exact version.
- No network requests except fonts and those pinned libraries.
- Every frame is a pure function of t (seconds). Expose a seekable render
  entry: window.renderAt(t) for HyperFrames/HTML, useCurrentFrame() for Remotion.
- No Date.now, no setTimeout / setInterval, no CSS transitions,
  no requestAnimationFrame in render mode.
- Seeded noise only (mulberry32). Never Math.random.
- No state carried from one frame to the next.
- Wait for document.fonts.ready (HyperFrames) / fonts loaded at module scope
  (Remotion loadFont) before frame 0.
- Loops: render frames 0 to N-1. Frame N-1 must flow into frame 0.
- PNG frames into the final encode. Never JPEG.
```

Why each line matters: a clock or a timer means frame 84 comes out different
every run, so it can't be fixed. Unseeded randomness makes shapes jitter
between frames. Skipping the fonts line means the first frames render in the
fallback font. Rendering frame N of a loop shows frame 0 twice — the little
hiccup at the loop seam.

## What already holds in our stack vs what to add

| Contract line | HyperFrames | Remotion | What to add |
|---|---|---|---|
| Pure function of t / seekable | **Holds.** Compositions are HTML with seekable GSAP timelines; the skill already requires "animations must be seekable (timeline-driven), not wall-clock". | **Holds.** `useCurrentFrame()` + `interpolate()`; GSAP-seek pattern uses a `paused: true` timeline sought to `frame / fps`. | Nothing new — enforce it in QA: render the same frame twice and compare (hashes must match). |
| No Date.now / timers / CSS transitions / rAF | **Mostly holds** via the seekable-timeline rule, but not stated as a ban. | **Holds.** The skill already bans CSS `transition`/`animation` and wall-clock; GSAP-seek rules ban `Date.now()`, `Math.random()`. | Add the explicit ban line to HyperFrames builds (it is currently implied, not written). |
| Seeded noise only (mulberry32), never Math.random | Not currently stated. | **Holds in the GSAP-seek pattern** (no `Math.random()`); not stated for Remotion-native motion. | Add to both: any noise/grain/jitter uses a seeded generator (mulberry32) with a fixed seed per video; never `Math.random()`. |
| No state carried between frames | Holds by construction in a seekable timeline. | Holds by construction in `useCurrentFrame()`. | Add the check: scrubbing to a frame out of order must show the same frame as rendering in order. |
| Wait for fonts before frame 0 | Not currently stated. | **Holds.** `loadFont()` at module scope / `@font-face` in CSS; fonts are local woff2, never downloaded at render time. | Add to HyperFrames: `document.fonts.ready` gate before the first frame; keep fonts local (already our practice — reuse on-disk woff2, never re-download). |
| Loops: frames 0 to N-1 | Not currently stated. | Not currently stated. | Add: loop renders use frames 0..N-1 only; drive all loop motion from one phase value (0..1, wraps exactly) using whole cycles only — a rotation of 2 full turns loops, 1.5 turns jumps; organic drift samples seeded noise around a circle so it ends where it began. Frame 0 must be a finished composition (it's what people see while a GIF loads). Verify with the loop check (`ffmpeg -stream_loop 2 -i out/anim.mp4 -c copy out/loop_check.mp4`). |
| PNG frames, never JPEG; pinned libs only | **Holds in practice** (HyperFrames renders PNG frames; Remotion `--image-format=png`). | Same. | Add the explicit line so a future build can't silently switch to JPEG frames. Pin three.js / GSAP / any lib version in the brief; name the version in the prompt (old examples break on new versions — e.g. three.js r160 TextGeometry `height` vs `depth`, and `PCFSoftShadowMap` removed in three 0.186 — both from the article). |
| One self-contained build, no network except fonts/pinned libs | Holds in practice (local assets, local fonts). | Holds (assets copied into `public/`, never symlinked — symlinks 404 at render). | State it, so a build that fetches a remote image/font mid-render fails the contract instead of passing silently. |

## Sharpness block (paste with the contract, before the first frame)

```
SHARPNESS
- Text and UI on their own layer, drawn AFTER depth of field / any blur.
- Screens and textures captured at >= 1 texel per output pixel at the
  closest framing (2x+, 3x for close-ups).
- Grain <= .02. Chromatic aberration ~.0025. Max blur ~.006.
- PNG frames only, final encode crf <= 18 (16 by default, 14 for detailed 3D).
- Before "done": full-size closest shot + end card, crop text at 200%.
```

Notes for our stack:

- The text-after-blur rule matters the moment any 3D/DOF shot exists
  (see threejs-note.md). For flat 2D/HTML builds it means: never put a blur
  filter over a layer that carries text — blur the background layer only.
- Never put `will-change` on anything the camera scales (it rasterises once
  and stays blurry). Snap resting text to whole pixels, or render at 2x and
  scale down.
- Sharpness check (from the article's QA script): a sharpness score per text
  box — strongest edges divided by the text's contrast — 0.50 or higher to
  pass, 0.60+ for big type. Not done until that passes, whatever any
  self-score says. **Flag:** this 0.50/0.60 threshold is the article author's
  own QA-script metric, not an industry standard — adopt it as our internal
  bar, not as a cited external fact.
- Final encode: our existing QA already checks 1080×1920 / 30 fps /
  ~−14 LUFS / peak under −1 dBTP. The contract adds crf ≤ 18 to the encode
  line (HyperFrames/Remotion renders should state the crf explicitly).

## Motion blur (final render only, not while iterating)

A frame from a seekable render is frozen at one instant, so fast moves
strobe. Fix: render 4 subframes per output frame and blend them, spread over
half a frame (180° shutter). It costs 4× the render time, so turn it on for
the final, not while iterating. Anything that isn't moving stays exactly as
sharp, since 4 identical frames blend into the same frame.

```
ffmpeg -framerate 120 -i out/frames/%05d.png \
  -vf "tmix=frames=4,select='eq(mod(n\,4)\,3)',setpts=N/30/TB" -r 30 \
  -c:v libx264 -pix_fmt yuv420p -crf 16 out/anim.mp4
```

(ffmpeg line as given in the article; adapt the frame pattern to the
project's frame output naming.)

## Freeze-frame trick (cheap stills during the loop)

Add a `?t=` query handler to the HyperFrames/HTML build so any frame can be
frozen by URL (`anim.html?t=2.5` shows exactly that frame). The renderer can
screenshot it without rendering anything else, which makes every round of
the lab loop cheap. In Remotion the same job is done by
`npx remotion render [id] out/frames --frames=0,30,90 --image-format=png`
or `npx remotion still`.
