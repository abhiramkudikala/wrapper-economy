---
name: shader-skills
description: Procedural GLSL fragment shaders (Shadertoy mainImage, WebGL2 / GLSL ES 3.00) as Remotion textures / diagram elements — SDF raymarching, ocean/water, terrain, clouds, procedural cities, 2D distance-field posters — with a tested 186-function library, a bundler, and a checker. Use when a video needs a procedural texture or a scale visualisation that real footage cannot show (an ocean, a mountain range, a city, clouds, a plasma/aurora field) and a shader is the honest way to show it. NOTE (upload-77, 2026-11-10): shaders are NEVER video backgrounds — texture/diagram elements only, on a static solid stage.
---

# shader-skills (adapted for our Remotion stack)

> ## ⚠️ HOUSE RULES OUTRANK THIS SKILL — READ FIRST (Abhiram's orders)
> - **ShaderBackground is BANNED as a video background (upload-77, 2026-11-10).** Shaders are allowed ONLY as a **texture / diagram element** — a bounded, framed panel on a static solid stage — never the backdrop, never full-frame, never behind a title card. Every "background" usage in this file (upstream wording, the `ShaderBackground` component name, the templates table, the proof frame) is reframed or marked below; where it still says "background", read it as "bounded texture/diagram element on a static solid stage".
> - **Static solid backgrounds ONLY in video:** white / black / one solid colour per beat. NO ShaderBackground, Pixelfx backdrop, animated gradient, particles, or drifting texture as a video background. Camera movement lives on the photo/diagram layer, never the backdrop.
> - **Captions:** ONE system everywhere — Inter 800 word-synced; active word = BOLD + restrained selection-style box (thin corner-dotted outline), NEVER the black-on-#FFD400 yellow flood box (banned). (upload-77)
> - **Watermark on all NEW video builds:** "@thewrapper.economy", bottom-right, Inter 700 ~30px, white 55–65% opacity, no box/animation, never over faces/captions. (2026-11-10 03:40)
> - **Hold the reveal** (upload-69): never show the hero in the opening frame of a video.
> - **B-roll = real evidence** (2026-11-10 04:36): real source material on screen as B-roll at the moment the VO talks about it; never just zoom a screenshot — rebuild its text as our own readable component.
> - **NEVER "The Wrapper Economy" name in a video; no source/credit text on any video frame** (credits in description only); **originality** — style/format/grammar only, never copy a reference creator's topic/title/hook/script.
> - **No-rebuild rule** (upload-73): delivered videos are NOT rebuilt for minor feedback; these rules apply to future videos only.

**Source:** https://github.com/gokayfem/shader-skills — MIT License,
Copyright (c) 2026 gokayfem. Cloned at `~/workspace/tools/shader-skills`.
Upstream skill: `~/workspace/tools/shader-skills/skills/shader-art-coding/SKILL.md`
(read it for the full workflow; this file is the Remotion adaptation).
The library is 186 GLSL functions in 20 modules under
`skills/shader-art-coding/glsl/` (`sdf3d`, `raymarch`, `noise`, `water`,
`volume`, `terrain`, `shading`, `tonemap`, `color`, `pattern`, …), with
11 ready-to-run templates in `skills/shader-art-coding/templates/`.
Tools need only Python 3 (standard library).

## Permanent rules (never overridden by this skill or the upstream one)

- Script first (Gate A), storyboard approved (Gate B) — the shader's
  subject is chosen at storyboard time, never improvised during the build.
- Sync exact: a shader element's motion is driven by
  `useCurrentFrame()` only; any on-screen display over it lands exactly
  when the voice says it, never before.
- NEVER "The Wrapper Economy" in a video. NO source/credit text on any
  frame (credits go in the publish pack only).
- Real photos/PNGs for hero objects, never code-drawn vectors/emojis/SVG
  stand-ins. Code graphics are for diagrams and procedural texture /
  diagram elements only — a shader ocean is a framed diagram element on
  a static solid stage, NEVER the video backdrop (upload-77 ban).
- Vary transitions, never the same twice in a row; camera movement in
  every shot; visuals must LOOK like the thing; first 3 seconds a
  top-notch showstopper.
- 9:16, 1080x1920, 30fps; -14 LUFS; no invented facts (every number maps
  to a verified claim id). A shader must never invent data: if it
  visualises a number (a wave height, a city size), that number comes
  from a verified claim.

## What it is

A workflow for writing, debugging and art-directing procedural GLSL
fragment shaders, built on tested building blocks instead of recalled
formulas (every SDF is GPU-checked for Lipschitz bound, exactness and
inside/outside sign; noise derivatives checked against finite
differences; hashes are integer PCG, never `fract(sin(...))`).

Templates (`skills/shader-art-coding/templates/`, all render-verified):

| Template | Use for |
|---|---|
| `ocean.glsl`, `coastal-water.glsl` | seas, coasts, water scale |
| `terrain.glsl`, `alpine-valley.glsl` | mountains, geography, land |
| `volumetric-clouds.glsl` | skies, climate, atmosphere |
| `raymarch-sdf.glsl` | SDF objects / still-life scenes |
| `procedural-city.glsl` | cities, infrastructure scale |
| `sdf-2d-poster.glsl`, `pattern-swatches.glsl` | posters, patterns, title-card textures |
| `noise-progression.glsl`, `noise-terrain-map.glsl` | texture / map elements (framed diagram layer on a static solid stage, never the backdrop) |

Reference routing (read only what the task needs, from the upstream
skill): `references/subject-routing.md` (subject → technique),
`references/library-index.md` (every function), `references/water-quality.md`,
`references/terrain-production.md`, `references/procedural-buildings.md`,
`references/shader-workflow.md`, `references/composition-and-debugging.md`.

## When to use it (which videos, which shots)

- **Diagram / texture elements (NEVER the backdrop — upload-77 ban):** a
  procedural city for "how big is this build-out", terrain for geography
  stories, ocean for shipping/energy stories, or an aurora/plasma field
  as a bounded, framed panel on a static solid stage for a big-number
  moment — where the subject is atmosphere or scale, not a specific real
  place. The scale shown must match a verified claim.
- **Title-card textures:** 2D distance-field posters / pattern
  swatches as a designed texture panel on a static solid stage for the
  hook (first 3 seconds) — a panel, never a full-frame backdrop.
- **Transitions:** a shader wipe / dissolve between beats (one per
  video max, never the same transition twice in a row).

Do NOT use a shader where real footage or a real photo exists and is
better (a real place, a real product, a real event), and never as the
hero object. Keep shaders out of evidence cards — evidence is real
screenshots/documents, per the video-pipeline skill.

## How it renders in Remotion (verified)

`~/workspace/content-creation/videos/shared-components/ShaderBackground.tsx`
— a WebGL2 canvas component. **BAN NOTE (upload-77): the component's name
is upstream wording — in our videos it renders ONLY a bounded
texture/diagram panel on a static solid stage, NEVER a full-frame
background. The full-frame default usage in the example below is
BANNED for video; size it as a framed panel and put it on a solid
stage.** Time comes ONLY from
`useCurrentFrame()`: `u_time = frame / fps`, plus `u_resolution`.
Never `Date.now`, never wall-clock. It compiles the fragment shader
(GLSL ES 3.00, Shadertoy-style `mainImage`), draws a fullscreen
triangle, and resolves Remotion's `delayRender` handle after drawing.
If WebGL2 is unavailable it renders a static CSS gradient in the same
palette so the video never goes black (check the proof frame when you
first use a new shader — a silent fallback looks plausible).

```tsx
import { ShaderBackground, FRAG_AURORA } from "../../shared-components/ShaderBackground";

<ShaderBackground frag={FRAG_AURORA} />          // ⚠️ BANNED for video as written: full-frame backdrop. Use only as a bounded panel on a static solid stage.
<ShaderBackground frag={MY_BUNDLED_FRAG} width={540} height={960} timeOffset={2.0} />  // ⚠️ same: size as a framed diagram panel, never full-frame
```

### Writing a shader for Remotion

1. Route the subject (`references/subject-routing.md`), pick a
   template, assemble from the library by function name.
2. Bundle + check with the upstream tools (run from
   `~/workspace/tools/shader-skills/skills/shader-art-coding/`):
   ```bash
   python3 scripts/glsl_tools.py search <words>
   python3 scripts/glsl_tools.py bundle my-shader.glsl -o out.glsl
   python3 scripts/glsl_tools.py check out.glsl
   ```
3. Paste the bundled fragment shader as the `frag` prop. It must be
   GLSL ES 3.00 with its own `#version 300 es` line and a `main()`
   that calls `mainImage(out vec4, in vec2)` — see `FRAG_AURORA` in
   `ShaderBackground.tsx` for the exact wrapper shape. The component
   supplies `u_resolution` and `u_time`; do not add custom uniforms.
4. Upstream hard rules (these break WebGL): no `#version` line inside
   the bundled body (the wrapper owns it), no custom uniforms, no
   `gl_FragColor` / `texture2D` / `iGlobalTime`, no `?:` on structs,
   float literals everywhere (`2.0`, not `2`), no sine hashes — use
   `hash12` / `hash22` / `hash33`, guard NaN sources (`atan(0,0)`,
   `pow` of negatives, `normalize(vec3(0))`).

### Performance — the SwiftShader rule (read before using a heavy shader)

Verified 2026-11-09: WebGL2 compiles, links and draws in Remotion's
`chrome-headless-shell` via SwiftShader software GL (Remotion passes
`--use-gl=angle --use-angle=swiftshader` plus
`--enable-unsafe-swiftshader`; raw `chrome-headless-shell` without the
flag refuses the software fallback). **There is no GPU on this box.**
A cheap shader (the aurora: a few octaves of value noise) renders fast
at half res (540x960 canvas, CSS-scaled to 1080x1920 — the default).
A heavy raymarcher (ocean / volumetric-clouds templates, 100+ march
steps) at full res will be far too slow per frame. For heavy shaders:
render at quarter res (270x480), or pre-render the shader to a PNG
sequence ONCE with a still render and reuse the frames as images.
Never put a full-res raymarcher in a 1500-frame composition and hope.
Keep `DEBUG_MODE 0` for final renders.

## Proof (smoke test, 2026-11-09)

`~/workspace/content-creation/videos/shared-components/proof/vfx-test-frame45.png`
— one Remotion still, frame 45 (t=1.5 s): the `FRAG_AURORA` shader as
a full-frame background under a pixelfx firework burst, 1080x1920.
NOTE (upload-77, 2026-11-10): this proof frame predates the
animated-background ban — the full-frame aurora backdrop in it is
pre-ban evidence of determinism only, NOT a pattern to repeat.
Teal/magenta fBm aurora bands and glow are visibly rendering (not the
flat CSS fallback). Rendered twice; both runs produced byte-identical
PNGs (sha256 `b007526f42c7f6c9854c6f69ccd3a6dc3a2533d886e5327eee20c88651afffe3`),
proving frame-exact determinism. Test composition:
`~/workspace/content-creation/videos/shared-components/VfxTestComposition.tsx`.
