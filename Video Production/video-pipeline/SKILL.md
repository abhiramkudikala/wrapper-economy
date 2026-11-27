---
name: video-pipeline
description: Master workflow for faceless AI-made tech/explainer short videos (9:16, 45-60s), from raw thoughts to final MP4. Use this FIRST whenever the user sends raw thoughts, a topic, a news item, a rough script, a reference video, or says "make a video", "new video", "turn this into a video" - even if they paste only a few messy lines. Sequences raw-to-script, claim-verifier, asset-hunter, video-design-system, storyboard-builder, reference-style-extractor, hyperframes-build and video-qa-gate, and enforces the two human approval gates.
---

# Video pipeline (orchestrator)

Faceless explainer videos: narration + real evidence + motion graphics. Hook, explanation quality and audience engagement matter more than effects.

## Non-negotiable rules
1. **No invented facts.** Every number, name, date and quote on screen or in VO maps to a verified claim id (claim-verifier).
2. **Real media first, with credit.** Real footage, screenshots, official media. AI-generated visuals only as a labeled last resort, never for real events, people or evidence.
3. **Show the evidence.** If the VO says "Nvidia is investing in X", the viewer sees the report/filing/blog with the key sentence highlighted.
4. **The hook decides the video.** Most effort goes to the first 3 seconds.
5. **Only two human gates** (A and B below). Everything else runs without asking.
6. **Raw input is dictated speech.** Expect transcription errors in names ("Higgsville" for Higgsfield, "Mask" for Musk). Resolve from context; list uncertain entities in the claim ledger; never silently guess.
7. **Hold the reveal — never show the hero in the opening.** The hook teases the thing without naming or showing it: no product wordmark/logo, no name, no answer in the first frame. The viewer stays blind about what it is; the hero gets a proper reveal moment later, like a character reveal, once curiosity is built. Showing the hero up front kills the curiosity. (His rule from the Meta Astryx video, voice note upload-69, 2026-11-09 — that video showed the Astryx wordmark + docs homepage in shot 1 while the VO said "one secret system".)
8. **Static minimal backgrounds only.** Every stage is a static solid — white, black, or one solid colour that fits the beat. No moving/animated backgrounds: no ShaderBackground, no Pixelfx backdrop, no animated gradient, no particles, no drifting texture. The storyboard must stay very clear. (His rule, voice note upload-77, 2026-11-10.)
9. **Caption highlight is speedy_devv-style, never a yellow flood.** Captions stay word-synced (Inter 800, max 2 lines) — he likes the word-synced captions. The active word is marked bold + a restrained minimal selection-style box (thin corner-dotted outline), on a clean solid stage. The old black-on-#FFD400 flood box behind the active word is banned. (His rule, voice note upload-77, 2026-11-10.)
10. **Continuity device — pick by the video's shape.** A video over ~90s needs a device that keeps the viewer oriented: a persistent nav/pipeline bar for system-explainers (v35's 5-node nav, v34's chapter nav), or a recurring proof object for news/community stories (v37's ticking star counter + returning repo card). A number that changes over time is shown MOVING — a ticking counter is proof, a printed number is a claim (v37). When the idea is one continuous scale, hold one shot and let the zoom do the cutting, on one solid stage (v38's 74s zoom, one black stage for 120s). For an animated explainer: one-scene-per-sentence, camera moves inside the scene, hard cuts between scenes, one recurring character walking through one world as the device (v41, 2026-11-10). (Confirmed by the v35–v39 breakdowns, 2026-11-10; own-style.md §15.)

## Canonical house rules (2026-11-10 update — all 17, carried here in full; stage skills carry their own slice)
11. **B-roll = real evidence** (2026-11-10 04:36, #17/#18 feedback): every video with real source material (benchmark tables, charts, screenshots, press images, official graphics) MUST show it as B-roll — full-screen or large, readable, held long enough to read, at the exact moment the VO talks about it. Never let a beat that owns a real image play over a bare solid stage with only text. A rebuilt chart component IS the B-roll (never just zoom a screenshot — upload-49). A storyboard beat with a real image in `03-assets/evidence/` and no visual using it is a storyboard bug.
12. **New-model rule** (2026-11-10 04:42): every video on a newly launched model covers (1) what people will use it for, (2) benchmarks with honest losses + cost alongside score, (3) pricing per-token AND cost per task, (4) how/where to access it. B-rolls = proper launch images. Missing any of the four = script not done.
13. **Watermark** (2026-11-10 03:40): all NEW builds carry "@thewrapper.economy", bottom-right, Inter 700 ~30px, white 55–65% opacity, no box/animation, never over faces/captions. Finished videos NOT rebuilt for it.
14. **Promise rule** (upload-70, 2026-11-09): never promise "link in the description" or "comment X and I'll DM you the link" unless true at post time; comment-to-DM is NOT live (ManyChat not connected).
15. **Scripts from his thoughts + Gate A** (upload-61/63): script first, short, just what the video targets; he marks changes; redo; build only from the approved script. "Take decisions on your own" covers pipeline decisions, NEVER inventing the script's perspective.
16. **Feedback → skills + no-rebuild** (upload-72/73): every feedback updates the skills; delivered videos are NOT rebuilt for minor feedback — the rule applies to future videos only; re-edit only if the storyboard is completely wrong.
17. **Evidence-first** (upload-48): claim → proof shown on screen at the exact moment spoken.
18. **Build it before the video talks about it** (upload-57/58): for anything a video talks about, first make the real thing work and write the how-to doc — then put it in the video.
19. **NVIDIA rules** (upload-49): privacy SHOWN — a face that must not appear = a figure with a BLURRED face; never just zoom a screenshot — rebuild its text as our own readable component; validate everything against official sources BEFORE the full build; every plot point gets a storytelling visual.
20. **Physical hero = real photo/press-render PNG**, never a drawn vector/emoji/SVG; code graphics for diagrams only. (upload-37)
21. **DeepSeek v1 rules** (2026-11-08): NEVER "The Wrapper Economy" name in a video; vary transitions (never the same twice in a row); camera movement in every shot; visuals must LOOK like the thing; build a proper visual where the concept demands it; sync exact, never before the voice; first 3 seconds a top-notch showstopper.
22. **Talking-head** — TWO dosages, pick per video at Gate A (v39 Nickson + v40 Varun Mayya, 2026-11-10): (a) persistent split — evidence top ~55% / host bottom ~45%, captions at the seam, big labels for punches, face-to-face closer with B-roll killed; (b) bookend host (v40) — host in split at the open and full-screen at the close only, middle is pure evidence montage carried by VO; right when the middle is evidence-dense. Talking-head captions small mono, no selection box over the face.
23. **House defaults (unchanged):** 9:16 1080×1920 30fps; Anton/Archivo Black hero; Inter 800 captions; −14 LUFS; no source/credit text on any frame (credits in description/publish pack only); originality — style/format/grammar only, never copy a reference creator's topic/title/hook/script.

## Stages
| # | Skill | Output |
|---|-------|--------|
| 1 | raw-to-script | script.md, hook options |
| 1b | reference-style-extractor (only if a reference video is given; run in parallel) | style-spec.json |
| 2 | claim-verifier | claims.json, corrections.md |
| **Gate A** | user approves corrected script + hook | |
| 3 | asset-hunter | manifest.json + media + evidence shots |
| 4 | video-design-system | tokens + style-spec (reference-derived or default) |
| 5 | storyboard-builder (+ cinematic-director for person/company specials; drama-skills for serial/story arcs) | storyboard.md/json |
| **Gate B** | user approves storyboard + visuals | |
| 6 | hyperframes-build (or remotion for code-driven builds; see "Build routes" below) | final.mp4 |
| 7 | video-qa-gate (+ lab loop below) | qa-report.md, publish-pack.md |

## New capabilities (adapted 2026-11-09 from Dumble's 12 Claude skills + Florence's Motion Lab)
- **Storyboard craft:** `cinematic-director` — director lenses, shot-plan → storyboard.json mapping (person/company specials only for the 20 lenses). `drama-skills` — story engine, episode map JSONL, character sheets + continuity locks (serial/story arcs only).
- **Animated shorts (new video type):** `animated-shorts` — cartoon story shorts, 2D characters in a painted 3D world rendered with three.js inside Remotion. Use ONLY when Abhiram asks for that style (history/science true story with a physical cause-effect). Never for explainers, news/story, or person/company specials.
- **VFX / advanced visuals — backgrounds BANNED, discrete effects only:** `pixelfx` — 244 deterministic pixel effects (fireworks, lightning, glitch wipes) as Remotion components or pre-rendered sprite sheets, for discrete effects/transitions only, NEVER as a backdrop. `shader-skills` — procedural GLSL backgrounds/textures (aurora, ocean, terrain, clouds) are BANNED as backgrounds under the static-solid rule (upload-77, 2026-11-10): no ShaderBackground, no Pixelfx backdrop, no shader wash in any video; the shared `ShaderBackground.tsx` component must not be used. Live pixelfx is O(frame) per frame — sprite sheets for long shots; heavy raymarchers at quarter res or pre-rendered to PNGs. WebGPU skill and ComfyUI were evaluated and do NOT fit (no WebGL fallback; needs a GPU server we don't run).
- **SFX / music (drafts only unless licensed):** `elevenlabs-skills` — SFX + music subset only, key-gated (no TTS/voice/cloning — voice is Abhiram's or Kokoro placeholder). `claude-ai-music-skills` — Suno brief structure + ffmpeg mastering chain. Free tiers have NO commercial licence: ElevenLabs free = drafts only (published videos need Starter+); Suno free = v6-mini, not releasable (releasable beds need Pro/Premier). No accounts/keys are created by the pipeline — the user supplies a key only if he chooses to.
- **Remotion extras:** `remotion-extras` — the genuinely-new official Remotion 4.0.541 capabilities our local remotion skill lacks: word-level captions, map animations (MapLibre free, no key), `@remotion/effects`, rough-notation highlights, TransitionSeries, motion blur, audio visualisation, Lottie, 3D, transparent renders, Mediabunny probing.
- **HyperFrames 0.9.26 (was 0.9.20):** `/media-use` resolves music/SFX/images into `assets/` with a ledger (HeyGen catalog behind a free sign-in; Kokoro TTS, Parakeet/whisper, remove-background, media-treatment, bundled SFX are truly local, no sign-in). `/hyperframes-registry` — ~450 ready-made blocks via `npx hyperframes add <name>`. Note: `npx hyperframes skills update` can time out cloning the full repo — sparse checkout workaround lives at `~/.hyperframes-tmp/hf-sparse/`. `check` (lint + runtime validation + layout) must pass with `lint` before preview.
- **Image sourcing (upgraded 2026-11-09, all methods tested):** asset-hunter now covers Pinterest (yt-dlp pin URLs; gallery-dl search → direct i.pinimg.com originals), Wikimedia Commons (best for hero images — licence + resolution), Openverse (CC, `license_type=commercial`), and the bundled image-search CLI (topical, no licence data). Helper: `~/workspace/tools/fetch-image.sh <source> <url-or-query> <out-stem>` (1600px gate, manifest JSON on stdout, licence/credit on stderr). **Instagram photo/carousel posts FAIL on yt-dlp 2026.10.26** (`No video formats found!`) — reels work; photo posts fall back to browser/igram.world; re-test after `yt-dlp -U`. One Instagram fetch at a time, ≥60s pause, retry once, never `--cookies`/login.
- **Motion Lab (method, not copied text):** prompt-anatomy brief (below), motion numbers in video-design-system, render contract in hyperframes-build/remotion, lab loop in stage 7. Source: Florence's "Opus 5.5 Motion Lab" as written up in the dev.to mirror (arqamwd). Two honest gaps: the fixes table contains ONLY failure→fix pairs stated in that piece (flicker, audio clock drift, general jank, in-video banding are NOT verified — do not present them as Florence's fix), and the Disney audit is OUR 12-principle construction, NOT Florence's 71-check list (never quote "71 checks" as verified).

## Per-shot build brief (prompt anatomy — fill before stage 6)
Stage 5 fills this into `05-storyboard/storyboard.md`; Gate B approves it; stage 6 builds from it (not from prose).
```
GOAL:    one sentence. What the viewer feels or does after watching.
OUTPUT:  renderer + size. e.g. "HyperFrames, 1080x1920, 30fps" or "Remotion 4.0.541 composition, 1080x1920, 30fps"
TIME:    seconds x fps = frames. Loop: yes / no.
LOOK:    hex palette, ONE accent colour, typeface / weight / size / tracking.
MOTION:  cubic-beziers for enter / move / exit, springs as damping ratios, durations in frames. (Numbers only — see video-design-system motion numbers.)
SHOTS:   frame ranges, one hero move per shot, and the handoff (cut / match cut / mask wipe). Default to the cut.
MODEL / CAMERA (3D only): what the object is, fov, the one camera move.
IDENTITY LOCK: what may never change (logo proportions, mascot shape, brand colours, the real product's look).
ASSETS:  real logo, real UI screens, real numbers — from 03-assets/manifest.json. If something is missing, stop and ask. Never draw a convincing fake.
BANNED:  see 04-design/banned.md (grows after every render; starter list in video-design-system).
QA:      stills at frames [..], a contact sheet, review, then the full render. (Stills review happens BEFORE the full render; it is not a fix loop.)
SYNC:    word timings from the whisper transcript. Every display lands exactly on its word's start time, never before. One display per spoken phrase.
```
One-prompt motion video is a myth — the brief is the fix-loop fuel: a fix is a changed number in the template plus a re-render, not a re-roll and a prayer. Default story shape (stretch, don't change, for 45–60s): 0–2s HOOK, 2–5s PROBLEM, 5–9s REVEAL, 9–13s PROOF (one verified claim per proof beat, evidence card on screen), 13–16s CLOSE. Keep the live ban list in `04-design/banned.md` and copy it into every build brief.

## Build routes
- **HyperFrames (default):** HTML + GSAP, 0.9.26. See hyperframes-build.
- **Remotion:** for code-driven builds (discrete pixelfx effects — never a Pixelfx/shader backdrop, banned under upload-77 — three.js, captions, maps). Same storyboard, same tokens. See remotion + remotion-extras.
- **3D (Three.js, deliberate spend, not a default):** raymarched/PBR chrome and glass, 3D product shots, mirror floors, real DOF — what flat 2D can't do. Preferred route: three.js scene inside a Remotion component driven by `useCurrentFrame()` (text/UI stays in HTML layers above the canvas, never inside the DOF/blur pass). Standalone HTML + Playwright render is the fallback, for 3D plates only. Gating: a 3D shot is approved at Gate B like any other shot, with stills first; **one 3D shot per video maximum** until the pipeline has done one end-to-end (render → QA → publish) without blowing the fix-loop budget. Never for photoreal scenes, characters, or organic movement (Blender/video-model territory); never draws the product UI or numbers (real screens/numbers stay in HTML on top).

## Lab loop (stage 7 — stills BEFORE the full render)
The first render is a draft. Before the full render: render stills at named frames + a contact sheet, score them 1–10 on the QA scorecard (hook in first 2s, readability at 360px wide, motion quality, variety, composition, brand accuracy, sound sync — everything 8+), fix the 3 worst things WITH frame numbers, repeat 2–4 rounds, then render the full thing. **Stills rounds do NOT count against the max-2-fix-loops rule** — a fix loop is a change + full re-render AFTER the full video exists. After the full render, the existing rule stands: at most 2 fix loops, then deliver with remaining issues listed. Notes point at frames, not feelings ("the punch at frame 84 peaks late, move it 2 frames earlier"). Measure where possible: onion skins (even spacing = robotic motion), speed graphs (sharp corners = dead starts/stops), playhead + frame labels on screen while iterating (removed for the final). ffmpeg review one-liners (outputs to `07-qa/`): contact sheet `ffmpeg -i out/final.mp4 -vf "fps=2,scale=270:-1,tile=6x5" -frames:v 1 07-qa/contact.png`; action strip `ffmpeg -ss 4.1 -i out/final.mp4 -vf "scale=320:-1,tile=12x1" -frames:v 1 07-qa/strip.png`; phone test `ffmpeg -i out/final.mp4 -vf "fps=1,scale=360:-1,tile=5x3" -frames:v 1 07-qa/phone.png`. After every video, any fix that worked goes into `04-design/banned.md` and, if it generalises, into the skill files.

## Project layout
```
videos/<slug>/
  project.json            stage status, assumptions, decisions
  00-raw/thoughts.md      verbatim input, never edited
  01-script/              script.md, hooks.md
  02-claims/              claims.json, corrections.md
  03-assets/              manifest.json, video/ images/ evidence/ logos/ audio/
  04-design/              style-spec.json, tokens.css, banned.md
  05-storyboard/          storyboard.md, storyboard.json
  06-build/               HyperFrames project
  07-qa/                  qa-report.md
  out/                    final.mp4, thumbnail.png, publish-pack.md
```

## How to run
1. Create the folder, save the raw input verbatim to `00-raw/thoughts.md`. Ask at most ONE clarifying question, and only if the topic itself is ambiguous. Otherwise proceed and record assumptions in `project.json`.
2. Run stages in order. If claim-verifier corrects something, update the script, then re-verify only the changed claims.
3. **Gate A message** (short, mobile-readable): up to 5 bullets of "you said / sources say" corrections, the corrected script, 3 hook options with a recommendation. Wait for approval.
4. **Gate B message**: storyboard table, asset contact sheet, list of gaps. Wait for approval.
5. After Gate B: build, QA, at most 2 fix loops, deliver `final.mp4` + `publish-pack.md`.
6. If a late fact changes, re-run claim-verifier on that claim before rebuilding.
7. If any stage fails or degrades (missing asset, unverifiable claim), say so in one line. Never paper over it.

## Reply style
Short. Lead with the result. No narration of internal steps.
