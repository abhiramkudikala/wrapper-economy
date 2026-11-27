---
name: hyperframes-build
description: Builds and renders the final video with HeyGen's HyperFrames (HTML to MP4) from the approved storyboard, assets and style-spec: voiceover, word-level timestamps, captions, evidence cards, highlight animations, music, render. Use whenever the user says build/render/generate the video, after Gate B approval, or when a HyperFrames project needs creating, fixing or re-rendering.
---

# HyperFrames build

HyperFrames: write HTML, render video, deterministic output; compositions are HTML with seekable animation (GSAP etc.). It ships its own agent skills. **Use those for syntax; do not guess attribute names from memory.** CLI is 0.9.26 (verified 2026-11-09; was 0.9.20).

## Prerequisites
```bash
node -v            # need >= 22
ffmpeg -version
npx hyperframes doctor
npx hyperframes skills update      # installs the core HyperFrames skills (/hyperframes, /hyperframes-cli, /gsap, media-use)
# or: npx skills add heygen-com/hyperframes --full-depth
# NOTE: `skills update` can time out cloning the full repo on a slow link (300s+).
# Workaround that works: sparse checkout (git clone --depth 1 --filter=blob:none --sparse
# --branch v0.9.26, then `sparse-checkout set skills/...`) — see ~/.hyperframes-tmp/hf-sparse/
```
Read `/hyperframes` first (router and capability map), then `/gsap` for the timeline, `/hyperframes-cli` for commands.

## Media + registry (0.9.26)
- `/media-use`: `npx hyperframes media-use resolve --type <type> --intent "..."` — one verb finds/makes media into `assets/` with a ledger. HeyGen catalog (10k+ music tracks, 75k+ images) needs a free HeyGen sign-in; truly local, no sign-in: Kokoro TTS (`npx hyperframes tts`), Parakeet/whisper transcribe, `remove-background`, `media-treatment` grades/LUTs, bundled SFX. Generated images/music, avatars, cloning need HeyGen credits — no credits are spent by the pipeline.
- `/hyperframes-registry`: ~450 ready-made blocks/components as editable source (`npx hyperframes add <name>`; `catalog --query "..."` works offline). Use a block instead of hand-building a bar-chart-race, kinetic title, camera move, or caption style. `--on-device` semantic ranking needs a one-time ~33 MB download — offer it, never download silently.
- New CLI surface worth using: `check` (lint + runtime validation + layout as one gate — `lint` + `check` must both pass before preview), `beats`, `audio`, `inspect`, `keyframes`, `snapshot`, `media-treatment`, `normalize-audio`, `grade-compare`, `compare`, `diff`, `measure`, `timeline`, `history`, `capture`, `present`, `publish`, `cloud`.
- NOT for us: `/reverse-any-video`, `/style-sampling`, `templates` (Pro-gated); `/slideshow` (outputs a deck, not MP4); `/figma` (needs Figma links — not our flow). `/remotion-to-hyperframes` is a possible partial for porting Remotion builds — flag it, don't install it unprompted.

## House rules enforced at build (permanent — Abhiram's orders)
- **Static solid backgrounds ONLY** (upload-77): background track is a static solid colour per beat — never an animated backdrop, shader wash, Pixelfx backdrop, or animated gradient.
- **Captions: ONE system** (upload-77): Inter 800 word-synced, max 2 lines; active word = BOLD + restrained selection-style box; the black-on-#FFD400 flood box is banned. Talking-head only: small mono caps at the seam, no selection box over the face (v39).
- **B-roll = real evidence** (2026-11-10 04:36, #17/#18): evidence assets are rendered as B-roll — full-screen or large, readable, held long enough to read, at the exact moment the VO talks about them. A rebuilt chart component IS the B-roll (never just zoom a screenshot — upload-49). If the storyboard names an evidence asset, the build must show it; a missing B-roll is a build failure, not a silent drop.
- **Watermark** (2026-11-10 03:40): overlay "@thewrapper.economy" on EVERY frame of a new build — bottom-right, Inter 700 ~30px, white 55–65% opacity, no box/animation, never over faces/captions.
- **Hold the reveal** (upload-69): frame 1 must NOT show the hero — no wordmark/logo/name/answer in the first frame.
- **New-model rule** (2026-11-10 04:42): before rendering a new-model video, confirm the storyboard covers all four — use cases, benchmarks (honest losses + cost), pricing per-token AND cost per task, how/where to access — with proper launch images as B-roll. Missing any = do not render.
- **Promise rule** (upload-70): do not add "link in the description" / "comment X and I'll DM you" text unless true at post time; comment-to-DM is NOT live.
- **Evidence-first** (upload-48): every proof display lands exactly on its word's timestamp, never before.
- **NVIDIA rules** (upload-49): privacy SHOWN — face that must not appear = figure with BLURRED face; validate against official sources BEFORE the full build; every plot point gets a storytelling visual.
- **Physical hero = real photo/press-render PNG** (upload-37), never a drawn vector/emoji/SVG; code graphics for diagrams only.
- **DeepSeek v1** (2026-11-08): NEVER "The Wrapper Economy" name in the video; vary transitions (never same twice in a row); camera movement in every shot; visuals must LOOK like the thing; first 3 seconds a top-notch showstopper; sync exact, never before the voice.
- **Continuity + moving numbers** (v35–v39, 2026-11-10): videos >~90s get a continuity device track; a number that changes over time is a ticking counter, never a printed number.
- **Feedback → skills + no-rebuild** (upload-72/73): delivered videos are NOT rebuilt for minor feedback; at most 2 fix loops after the full render, then deliver with remaining issues listed.
- **House defaults:** 9:16 1080×1920 30fps; Anton/Archivo Black hero; Inter 800 captions; −14 LUFS; no source/credit text on any frame (credits in manifest + publish pack only); originality — style/format/grammar only, never copy a reference creator's topic/title/hook/script. HyperFrames 0.9.26 is current.

## Build steps
1. `npx hyperframes init 06-build` (or reuse the existing project). Set canvas 1080x1920, 30fps.
2. **Voiceover**: generate from the locked script (`npx hyperframes tts`, or the user's preferred TTS voice; keep the same voice across videos). Export `vo.wav`.
3. **Timestamps**: `npx hyperframes transcribe vo.wav` for word-level timing. Re-time the storyboard (draft to locked); shot boundaries land on word boundaries.
4. **Compose** from `storyboard.json` + `style-spec.json`/`tokens.css`. Tracks: background, media, evidence cards, highlight bars, hero text/numbers, captions, watermark ("@thewrapper.economy", every frame — see House rules), SFX, music, VO. (No credit/source text on any frame — credits live in the manifest + publish pack only.) **The background track is a static solid colour only (white, black, or one solid colour per beat) — never an animated backdrop, shader wash, Pixelfx backdrop, or animated gradient (permanent rule, voice note upload-77, 2026-11-10). Caption active-word highlight is the speedy_devv grammar (bold + restrained selection-style box); the flood box behind the active word is banned.**
5. Implement the design-system elements exactly: word-synced captions, marker-sweep highlights started on the word timestamp, count-ups, evidence-card enter/hold/exit, pattern interrupt, status pills. Continuity devices are tracks too: a persistent nav/pipeline bar for system-explainers over ~90s (v35), a ticking-counter component for numbers that move (v37 — the counter is a live value, not a printed label), and a long-zoom shot for one continuous scale (v38's 74.1s zoom, one solid stage).
6. Audio: VO on top, music ~20dB under VO plus ducking, SFX per storyboard.
7. `npx hyperframes lint`, fix every error. `npx hyperframes check` (lint + runtime validation + layout — both must pass before preview). `npx hyperframes preview` for a visual pass. Then `npx hyperframes render` to `out/final.mp4` (H.264, 1080x1920, 30fps, AAC, crf ≤ 18).
8. Run video-qa-gate. Fix and re-render at most twice.

## Rules
- Only use assets listed in `manifest.json`; copy them into the project. Credits are recorded in the manifest + publish pack — NEVER shown on screen.
- Keep all text inside the safe zones from video-design-system.
- Animations must be seekable (timeline-driven), not wall-clock.
- If a HyperFrames feature is unavailable or broken, say so in one line, use the simplest working alternative, and record it in `project.json`.
- Alternative renderer if HyperFrames can't run: Remotion, same storyboard, same tokens.

## Render contract (every build — a frame must be a pure function of time)
```
RENDER CONTRACT
- One self-contained build. Only the libraries named in the brief, pinned to an exact version.
- No network requests except fonts and those pinned libraries.
- Every frame is a pure function of t (seconds). Expose a seekable render entry: window.renderAt(t).
- No Date.now, no setTimeout / setInterval, no CSS transitions, no requestAnimationFrame in render mode.
- Seeded noise only (mulberry32). Never Math.random.
- No state carried from one frame to the next.
- Wait for document.fonts.ready before frame 0. Fonts are local woff2 on disk — never re-download at render time.
- Loops: render frames 0 to N-1. Frame N-1 must flow into frame 0. Drive all loop motion from one phase value (0..1, wraps exactly) using whole cycles only — a rotation of 2 full turns loops, 1.5 turns jumps; organic drift samples seeded noise around a circle so it ends where it began. Frame 0 must be a finished composition (it's what people see while a GIF loads). Verify with the loop check (ffmpeg -stream_loop 2 -i out/anim.mp4 -c copy out/loop_check.mp4).
- PNG frames into the final encode. Never JPEG. Final encode crf ≤ 18 (16 by default, 14 for detailed 3D).
```
Why: a clock or a timer means frame 84 comes out different every run, so it can't be fixed. Unseeded randomness makes shapes jitter between frames. Skipping the fonts line means the first frames render in the fallback font. Rendering frame N of a loop shows frame 0 twice — the little hiccup at the loop seam. QA enforces it: render the same frame twice and compare (hashes must match); scrubbing to a frame out of order must show the same frame as rendering in order.
- Motion blur (final render only, not while iterating): a seekable frame is frozen at one instant, so fast moves strobe. Render 4 subframes per output frame and blend them, spread over half a frame (180° shutter) — 4× the render time, so final only. Anything that isn't moving stays exactly as sharp.
```
ffmpeg -framerate 120 -i out/frames/%05d.png \
  -vf "tmix=frames=4,select='eq(mod(n\,4)\,3)',setpts=N/30/TB" -r 30 \
  -c:v libx264 -pix_fmt yuv420p -crf 16 out/anim.mp4
```
(Adapt the frame pattern to the project's frame output naming.)
- Freeze-frame trick (cheap stills during the lab loop): add a `?t=` query handler to the build so any frame can be frozen by URL (`anim.html?t=2.5` shows exactly that frame). The renderer can screenshot it without rendering anything else.
