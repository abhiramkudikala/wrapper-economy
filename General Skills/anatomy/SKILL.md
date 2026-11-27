---
name: anatomy
description: Build crafted, highly detailed, interactive isometric SVG figures that explain a technical idea as a real physical machine (a test rig, a dial gauge, a lock, a plotter, a cabinet of drawers) — the object IS the explanation. Use whenever someone wants an isometric illustration, an explanatory figure for docs/blog/landing page, a "premium" technical drawing, or an interactive explainer that shows how a system, algorithm or component works. Works framework-free (TypeScript/JS that writes SVG + HTML) and in React/Next.js; can add WebGL shaders inside the drawing and print A4 PDF sheets. Use for AI-concept visuals (MoE routing, attention, KV cache, token bucket) where a working machine beats boxes-and-arrows.
license: MIT
---

# Anatomy (local adaptation)

> ## House rules outrank this skill (Abhiram's orders — apply to every video build)
> - **Static solid backgrounds ONLY in video** (upload-77, 2026-11-10): white / black / one solid colour per beat. NO ShaderBackground, Pixelfx backdrop, animated gradient, particles, or drifting texture as a video background. Camera movement lives on the photo/diagram layer, never the backdrop. (Anatomy figures may use WebGL shaders *inside* the drawing — that is a diagram layer, not a video background.)
> - **Captions:** ONE system everywhere — Inter 800 word-synced; active word = BOLD + restrained selection-style box (thin corner-dotted outline), NEVER the black-on-#FFD400 yellow flood box (banned). (upload-77)
> - **Watermark on all NEW video builds:** "@thewrapper.economy", bottom-right, Inter 700 ~30px, white 55–65% opacity, no box/animation, never over faces/captions. (2026-11-10 03:40)
> - **Hold the reveal** (upload-69): never show the hero in the opening frame of a video.
> - **B-roll = real evidence** (2026-11-10 04:36): real source material on screen as B-roll at the moment the VO talks about it; never just zoom a screenshot — rebuild its text as our own readable component.
> - **NEVER "The Wrapper Economy" name in a video; no source/credit text on any video frame** (credits in description only); **originality** — style/format/grammar only, never copy a reference creator's topic/title/hook/script.
> - **No-rebuild rule** (upload-73): delivered videos are NOT rebuilt for minor feedback; these rules apply to future videos only.
> - **This skill's note:** an anatomy figure is a diagram layer — it sits on a static solid stage in video. A physical hero object gets a real photo or press-render PNG — never an anatomy drawing of it as a hero stand-in; the machine explains the concept, it does not stand in for a real product/photo.

Source: https://github.com/wheresryan22/anatomy (MIT, by @wheresryan22).
Cloned to: `~/workspace/tools/anatomy-skill/` — full SKILL.md + `kit/` + `examples/` + `references/` live there. Read the repo's SKILL.md for the full workflow; this file is the Muse-local adaptation (paths, environment, how it plugs into our video pipeline).

## What it is

An open-source skill that turns a technical concept into a **real, working machine drawn in isometric SVG** — dozens of small, precise, solid parts, four-tone shading, correct painter's order, a framed card with title, hint and live readout, calm eased motion. The reader understands the idea because they recognise the machine. Every number the figure shows comes from the same model that moves its parts.

**The one idea that matters: the object is the explanation.** Don't draw boxes, arrows and labels. Invent a real, well-made physical thing whose working *is* the concept.

| Concept | Object |
|---|---|
| One shared GPU context serving many canvases | A gantry plotter: one print head visiting 16 wells |
| A cache key that skips work when nothing changed | A pin-tumbler lock: when every pin matches, the plug turns and nothing is redrawn |
| Seven render targets with different bytes per texel | A chest of seven drawers, each as deep as its bytes |
| A separable blur (49×49 taps vs 49+49) | A bed-of-nails stamp beside two combs on rails |
| A token bucket rate limiter | A coin dispenser: one coin per turn, requests take the bottom coin |
| A spring that presses and leans | A test rig with springs, a probe and a dial gauge |

Two failure modes, both seen in practice: **too abstract** (stacked plates, floating slabs, labelled boxes) and **too flat and bland** (one big slab with a few lines). Fix: a recognisable machine, built from many small, precise, purposeful parts. Every figure is highly detailed — a quick explainer is still a dense, real machine, never a few slabs.

## When to use it (vs our other skills)

- **anatomy** — a single technical concept explained as ONE interactive isometric machine. Best for AI concepts (attention, MoE routing, KV cache, token bucket, rate limiting, caching) where the mechanism is the story. Output: standalone HTML page + SVG (+ optional MP4 tour, A4 PDF).
- **explainer-video** — a 60–90s motion-graphics video explaining a concept with many scenes/diagrams. Use when the story needs multiple beats, not one machine.
- **video-pipeline** — news/stories with real photos, evidence cards, and a voiceover.
- **cinecode** — documentaries/long-form films.
- An Anatomy figure can be the **visual centrepiece inside an explainer video** (render its tour as frames, or screen-record the interactive page) — the two skills compose.

## Sizes (name the size before starting; tell the user the time when the tier calls for it)

- **Figure**: one mechanism, 40–80 parts, SVG with at most one WebGL layer. Build without asking; usually well under an hour.
- **Hero**: dense object, several WebGL layers or one 3D subject, 80–150 parts. About 2–4 hours. Say so, then build unless the user asked for something quick.
- **Epic**: whole vehicle/building/plant, or 3D on more than one subject. 6+ hours. Do NOT start. Give the estimate, propose a Hero version, list what the full version adds. Build only when the user chooses it.
- Whatever the size: a working page that opens in the browser within the first hour, then deepen it.

## Workflow (in order)

1. **Size it** (above).
2. **Truth first.** Collect the real numbers and behaviour: sizes, counts, thresholds, curves. The readout, motion and caption must all be true. Write the model as a small pure module if you can, and drive everything from it.
3. **Invent the object.** Pick a machine/tool/instrument whose mechanism maps 1:1 onto the concept. One sentence: what moves, and what that motion means. Never copy a reference image — take its finish, not its object.
4. **Parts list.** At least 40 parts (40–80 Figure, 80–150 Hero), grouped: base, structure, mechanism, controls, and the subject itself (the one lit part). Each part sits on another part.
5. **Plan the world.** World units ~1px of the real thing; x/y on the floor, z up. Camera: azimuth 45° default, elevation 30° (higher, e.g. 44°, to look into something open).
6. **Build geometry once.** Precompute static paths with the kit (`slabOf`, `cylinder`, `extrude`, `planOutline`, `topTicks`, `knurl`, `coil`, `radialTicks`); round parts from `kit/lathe.mjs`, pipes/cables from `kit/tube.mjs`. Moving parts built once at rest, moved with `translateAlong`.
7. **Paint back to front, bottom to top.** Sort with `depthOf`; split anything wrapping another part into back/front halves. With pipes/cables/round parts, use `A.recorder` + `A.settle` + `A.auditOrExit` — never tune depth keys by eye.
8. **Frame it.** Card: `Fig n` top left, short title top right, interaction hint bottom left, live readout bottom right. Legend + true caption under the card. Words stay out of the drawing except at most one tiny engraved label.
9. **Make it live.** Calm time-based motion (exponential follow / real springs). Idle tour loops. Responds to pointer/keyboard, stops offscreen, still under reduced motion.
10. **Verify like a critic.** Capture desktop + phone (390px) + hover + motion moments with `scripts/capture.mjs`; `node build.mjs --audit` must end `audit passed` (every check at 0); `node scripts/lines.mjs page.html` must print `line ends: 0`; 4× close-ups of every junction in both themes; shaders checked for pops. Read every PNG. Iterate until the figure is instantly a real object at 1× and still rewarding at 4×.

## Local setup (this sandbox)

- **Node**: v24.22.1 installed ✓ (needs 20.10+).
- **Chrome for checks**: system Chromium is blocked by the Hatch WebGL policy. Use the chrome-headless-shell already installed for Remotion: `CHROME_PATH=$HOME/.remotion/chrome-headless-shell/linux64/chrome-headless-shell-linux64/chrome-headless-shell` (note the doubled directory name). If a script hardcodes a Chrome path, pass it via env or edit the flag; add `--no-sandbox --use-gl=angle --use-angle=swiftshader --enable-unsafe-swiftshader` for software WebGL.
- **/tmp is FULL (512M tmpfs, 100%)**: set `TMPDIR=$HOME/workspace/.hyperframes-tmp` on every build/capture/render command, or Chromium dies with SIGTRAP.
- **Kit**: `~/workspace/tools/anatomy-skill/kit/` — `iso-kit.ts` (full core, copy into a TS project) / `iso-kit.mjs` (plain ESM, import directly) / `iso.css` / `lathe.mjs` / `tube.mjs` / `audit.mjs` / `gl.mjs` / `turn*.mjs` (3D, beta) / `react/` components.
- **Examples** (open the closest one before starting; each framework-free example builds with `node examples/<name>/build.mjs`, writing a standalone HTML page; add `--light` for the light theme): `dial-indicator` (smallest, ~300 lines), `desk-computer` (~85 solids, typeable keyboard), `arcade-cabinet` (~240 solids, coin mechanism), `raptor-engine` (11 assemblies, WebGL plume, the bar for shader work), `ripple-tank` (44° elevation, WebGL water/caustics), `test-rig` (production figure, the quality bar for drawing), `spot-plate` (morphing glass drops), `turning-dial` (optional 3D mode).
- **Projects go in** `~/workspace/content-creation/anatomy/<short-name>/` (NOT inside the kit repo). Copy the kit in or import it by path; keep the build script next to the figure.
- **References** (read as needed): `references/craft.md` (the look, parts vocabulary, painter's order — read before designing), `references/kit.md` (API), `references/motion.md`, `references/react.md`, `references/verify.md` (review checklist), `references/webgl.md` (shaders — read before writing one), `references/3d.md` (3D mode, beta), `references/print.md` (A4 sheets), `references/walkthrough.md` (how the test rig was designed).

## Craft rules (short form)

- **Solids, not wireframes.** Filled paper-colour parts, painted in order; no see-through edges, no dashed hidden lines.
- **Tone hierarchy.** Base/feet `lo`, structure `mid`, subject `hi`. Exactly one accent `lit`. Grooves `faint`, minor ticks `lo`, major ticks `mid`, zero mark `hi`. Colour only when colour is the subject.
- **Small precise detail, never noise.** Bevels 0.4–1.6, grooves inset 3–5, screws as 0.4–0.55 dots with a ring, knurls on knobs, ruler ticks every 4–5 units (major every 5th), label plate with three rule lines. Each detail belongs to a part.
- **Lines resolve.** Every line ends on something: a face, another line, a terminal dot. No leader lines, balloons, dimension arrows, or floating labels.
- **No pipe/cable passes through anything** — at rest, apart, or in any frame of the explode. ~1.5 radii clearance; gap a pipe at every flange/band/clamp/valve. Parts meet flush, tangent or rim-on-surface, never sunk in.
- **Curved surfaces shade smoothly, never in a staircase.** Mark curved knots smooth; `lathe` shades from one monotone curve; cut long bodies with `G.bandsOf`.
- **A texture ends on a real edge or fades.** Ribs/bolt circles/seams never stop mid-surface.
- **Shaders never pop or cut off.** Every uniform rides an envelope (attack + decay); phase changes are crossfades; every term reaches zero before any bound/edge. World space, same camera.
- **Volume + composition.** Real thickness, stands on other things, soft halo under the base and under anything lifted. Figure fills ~55–65% of the card; consistent scale across a set; still reads at 390px wide.

## Notes / limits

- **3D mode is beta**: proved on its example + one test figure, not a production figure. Turn one subject at a time; keep clutter static. A dense 380-part hand measured ~20fps at 1440, 13–15fps on a phone profile. Full `turn-check` takes 15–20 min for 30 parts — run in the background.
- **Render cost**: the hosted service (anatomyskill.org) takes ~1 hour per figure; local builds are faster but the audit + 4× close-up verification loop is the slow part. Budget for it.
- **Related skill**: `anatomy-reveal` (Ann Nguyen, github.com/annnguyentt/anatomy-reveal-skill) — a different skill: turn one PHOTO of an object into an exploded-view video. Use that when the ask is "take this object apart", not "explain this concept as a machine". Not installed; install on request.
- **No Claude Code hooks** in this environment — follow the rules in the text; no AskUserQuestion (use plain messages/options); no SendUserFile (use sandbox attachments).
