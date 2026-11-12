# Three.js — one-page assessment for our pipeline

> **Merge note (parent):** decision note, not a skill. Read before deciding
> whether to add any 3D route. Source: Florence's Motion Lab method as
> written up in the dev.to piece (arqamwd), sections 08/09/14. Do NOT
> duplicate the VFX evaluator's shader-skills/WebGPU work — that evaluator
> separately covers shader skills and WebGPU; this note covers only where
> Three.js plugs into OUR Remotion/HyperFrames pipeline and what it adds
> that we lack.

## What Three.js adds that our pipeline lacks

Our current stack (HyperFrames HTML+GSAP, Remotion React) does flat 2D,
type, evidence cards, count-ups, and diagram motion very well. It cannot do:

- **Raymarched / PBR chrome and glass** — reflective product surfaces,
  extruded logo lockups, a modelled object (e.g. a meter with a 7-segment
  LCD) with real lighting instead of a flat drawing.
- **3D product shots** — a real object on a turntable that ISN'T the banned
  "generic spinning turntable": a modelled product with a camera push-in,
  depth of field, and a mirror floor under it.
- **Mirror floors and real depth of field** — a floating slab over a mirror
  floor; a 3D chart with a limit shown as a red glass plane; DOF that keeps
  the product sharp and the background soft.
- **Modelled scenes with PBR lighting + grain** — the "aim high by default"
  look the article's second film went for after the flat 2D version was
  judged "flat and not that amusing".

What it does NOT add (don't reach for it here): photoreal scenes, complex
characters, organic movement — code loses there; that's Blender or a video
model's job. And it never draws the product UI or the numbers: real screens
and real numbers stay in HTML, on top, as text (see render-contract.md:
text on its own layer AFTER any DOF/blur).

## Cost (from the article, for calibration)

- Three.js 0.186 scenes rendered in headless Chromium on a laptop RTX 2050
  at about 0.3 s per frame at 1080p with depth of field and shadows — but
  ONLY with GPU flags (`--use-angle=vulkan --enable-gpu
  --ignore-gpu-blocklist`); headless Chromium renders on the CPU (SwiftShader)
  by default and is much slower.
- ES modules need a local http server (`file://` won't load them).
- Motion blur costs 4× (4 subframes per frame, 180° shutter) — final only.
- Version traps are real: pin the exact three.js version and name the right
  parameter in the brief (e.g. `PCFSoftShadowMap` gone in 0.186; r160
  TextGeometry reads `height`, ignores `depth`).
- Our machine note: this sandbox has 7.7 GB RAM / ~500 MB free and /tmp is
  full; any 3D render here needs `TMPDIR=$HOME/workspace/.hyperframes-tmp`
  and must be weighed against the machine cost. A 3D shot is a deliberate
  spend, not a default.

## How it would plug in (two options, one recommendation)

**Option A — three.js scene inside a Remotion component (recommended).**
The 3D scene lives in a React component driven by `useCurrentFrame()`:
camera and object transforms are pure functions of the frame, exactly like
every other Remotion animation. Text/UI stays in HTML layers above the
canvas (never inside the 3D blur/DOF pass). This keeps one renderer, one
timeline, one QA loop, and the render contract holds end to end. Needs:
a pinned three.js version in the brief, local module loading, and the GPU
flags on the render browser.

**Option B — standalone HTML + Playwright render (the article's route).**
One self-contained HTML file with `window.renderAt(t)`, screenshotted frame
by frame with Playwright, PNGs into ffmpeg — the same rig as the article.
Use this only if Option A fights the Remotion renderer (e.g. WebGL context
issues in the headless browser). It means a second render path, a second QA
surface, and compositing the 3D plates under HTML text afterwards — the
article's own hybrid advice is exactly this split (Blender/3D plates as
backgrounds, UI and text on top in HTML, so text never goes through blur).

**Recommendation:** Option A for any first 3D shot; Option B only as a
fallback, and only for the 3D plates, never for the whole video.

## When to use it (route picked by the shot)

| Shot needs | Route |
|---|---|
| UI motion, type, data, evidence, diagrams, launch explainer | Stay in HyperFrames / Remotion (current stack) |
| 3D in-browser abstract or product shot (chrome, glass, mirror floor, DOF) | Three.js (MIT, free) — Option A |
| Photoreal 3D, real light, physics, rigged characters | Blender (separate route; not this note) |
| Math / equations / diagrams | Manim (not Three.js) |
| VO-synced vector explainers | Motion Canvas / Revideo |
| People, photoreal scenes, organic movement | Video model (Veo/Kling/Seedance/Runway) — and keep text in HTML over it |
| Mix when one film needs two routes; keep text in HTML wherever possible | — |

## Gating (so 3D doesn't become a distraction)

- A 3D shot is approved at Gate B like any other shot — with stills first.
  Show the style in stills before rendering anything long (the article's
  lesson from the flat v1: stills over 4 rounds before the full film).
- One 3D shot per video maximum until the pipeline has done it once
  end-to-end (render → QA → publish) without blowing the fix-loop budget.
- The VFX evaluator owns shader-skills/WebGPU — if a shot needs custom
  shaders rather than Three.js scene work, that evaluator's skill files are
  the place, not a new file here. This note intentionally adds no skill file.
