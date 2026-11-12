---
name: animated-shorts
description: Make a ~55-70s vertical cartoon story short in the "2D characters in a colourful 3D world" style — flat bean-head cartoon characters with ink outlines in a painted 3D town, gliding cameras, depth-of-field, synthesized SFX and an original march-style score — rendered with three.js inside Remotion. Use when Abhiram asks for a video "like the bridge video", a history/science story short with cartoon characters in 3D, or a true story with a physical cause-and-effect that deserves a story treatment rather than an evidence explainer.
---

# Animated shorts (cartoon story shorts)

Source: https://github.com/mromidev/claude-animated-shorts (MIT, Copyright (c) 2026 Mr omi).
Local copy: `~/workspace/tools/claude-animated-shorts/` — `SKILL.md` (full pipeline),
`templates/bridge/` (complete working source of the proven short), `templates/audio/`
(synthesized sound), `templates/scripts/` (stills / merge / QA helpers),
`references/STYLE_BIBLE.md` + `references/reports/` (measured look values from 20 reference shorts).

Proven example: **The Bridge That Fell for a Song** — an original 67s short about the
1831 Broughton bridge and 74 soldiers marching in step.

**No Blender is involved.** Everything renders with three.js (`@remotion/three`)
inside Remotion on our own machine — no AI video generator, no paid service.

## Permanent rules (our stack — these override the source wherever they conflict)
- **Script first (Gate A).** The script + hook go to Abhiram before anything is built.
  **Storyboard first (Gate B).** The shot plan in `story.ts` + stills go to him before the final render.
- **Sync exact.** Every on-screen display lands EXACTLY when the voice says it —
  word-timed from whisper timings only, never before the voice; one display per spoken phrase.
  Note: this style ships with NO on-screen captions by design (see below); any text that
  does appear follows word-timing.
- **NEVER "The Wrapper Economy" in a video. NO source/credit text on any frame**
  (credits live in the publish pack only).
- **Real photos for hero objects.** This style is a deliberate drawn cartoon world — the
  characters and town are painted by design, not stand-ins. But if a shot needs a real
  object as evidence (a real bridge, a real document), use a real photo/PNG of it, never a
  drawn vector.
- **Vary transitions, never the same twice in a row; camera movement in every shot**
  (every hold creeps — no static hold ≥4 frames); visuals must LOOK like the thing;
  **first 3 seconds a top-notch showstopper.**
- **9:16, 1080×1920, 30fps; −14 LUFS integrated loudness** (source mixed music +3dB,
  SFX −6dB, voice unchanged — re-balance to −14 LUFS at the mix step).
- **No invented facts.** Every number, name and date maps to a verified claim id
  (claim-verifier). Jokes must be researched real facts.
- **Static solid backgrounds ONLY, where a stage exists (voice note upload-77, 2026-11-10).** Any title card, diagram, text stage or caption stage is white/black/one solid colour per beat — NO ShaderBackground, Pixelfx backdrop, animated gradient, particles, or drifting texture. Camera movement lives on the world/photo layer, never on an added backdrop. Pattern interrupt = solid-to-solid colour flip. NOTE — medium tension, flagged for Abhiram (see report): this skill's core medium IS a painted 3D town, which is not a solid background; the house rule is applied as "no animated backdrop layer added on top of the world, and no animated wash behind text/diagram stages". Whether the 3D town itself is exempt from rule 1 is his call, not this skill's. **v41 evidence (2026-11-10, Afterhour Theory): strongest yet for the exemption side — a full animated world with no static solid stage anywhere, text stages built INSIDE the world (title on the lab wall, name over the orb), and the ban's intent still satisfied another way (no animated gradient/shader wash behind text; captions sit directly on the world with a thick black outline). Recorded as evidence only — do NOT build an animated-world video from this until he decides.**
- **Captions: ONE system everywhere (upload-77).** This style ships with NO on-screen captions by design; any text that does appear follows the house system — Inter 800 word-synced, max 2 lines, active word BOLD + restrained selection-style box (thin corner-dotted outline), NEVER the black-on-#FFD400 yellow flood box (banned).
- **HOLD THE REVEAL (upload-69).** NEVER show the hero in the opening — no wordmark/logo/name/answer in frame 1. The hook states the absurd fact as a tease; the hero object/subject gets its proper reveal later, not as a labelled opening shot.
- **PROMISE RULE (upload-70).** Never promise "link in the description" or "comment X and I'll DM you the link" unless true at post time; comment-to-DM is NOT live (ManyChat not connected).
- **SCRIPTS FROM HIS THOUGHTS + GATE A (upload-61/63).** Script first, short, just what the short targets; he marks changes; redo; build only from the approved script. "Take decisions on your own" covers pipeline decisions, NEVER inventing the script's perspective.
- **FEEDBACK→SKILLS LOOP + NO-REBUILD (upload-72/73).** Every feedback updates the skills; delivered videos are NOT rebuilt for minor feedback — a rule applies to future videos only; re-edit only if the storyboard is completely wrong.
- **DEEPSEEK v1 RULES (2026-11-08, restated).** NEVER "The Wrapper Economy" name in a video; vary transitions (never the same twice in a row); camera movement in every shot; visuals must LOOK like the thing; build proper visuals; sync exact, never before the voice; first 3 seconds a top-notch showstopper.
- **HOUSE DEFAULTS (unchanged).** 9:16 1080×1920 30fps; Anton/Archivo Black hero; Inter 800 captions; −14 LUFS; no source/credit text on any frame (credits in the publish pack only); originality — style/format/grammar only, never copy a reference creator's topic/title/hook/script. The cartoon medium never overrides these house rules.

## When to use it
- **FITS: story shorts** — one surprising true story with a physical cause and effect
  (history, science, engineering disasters), told with characters. This is a NEW video
  type for our stack; it is the only skill that does it.
- **DOES NOT FIT: explainers, news/story videos, person/company specials.** Those need
  real evidence footage, screenshots and on-screen claims — use video-pipeline +
  hyperframes-build / remotion instead. Do not force a news story into cartoon form.
- **DOES NOT FIT: series episodes** unless the series is explicitly a cartoon-story series.

## Pipeline
1. **Topic and facts.** One surprising true story with a physical cause and effect,
   plus a simple everyday analogy that explains it. Write the facts with their source
   at the top of `SCRIPT.md`. Run claim-verifier on every number/name/date.
2. **Script** (~3.7 words/s, 55–70s). Beat formula from the bridge short:
   - **Hook:** the absurd fact in one line.
   - **Setting:** year, place, pride.
   - **Action:** escalation over three or four beats, each a little bigger.
   - **Snap:** the moment it breaks.
   - **Deadpan double line:** "Luckily ... / Unluckily ...".
   - **Explanation:** one physics idea through an everyday analogy (e.g. the kid on a swing).
   - **Consequence:** the rule it created.
   - **Callback twist:** the ending.
   - Never describe on screen what the viewer already sees.
   - **Gate A:** Abhiram approves the script + hook before step 3.
3. **Voice.** Record or generate `voice.wav`, then make word timings `words.json`
   (any speech-to-text with word times — reuse the HyperFrames `transcribe` step).
   Hand-fix the word timings. Everything is timed to `words.json`.
4. **Shot plan** in `story.ts`: copy `templates/bridge/` to the Remotion project as
   `src/videos/<name>/`, register a new composition next to `BridgeShort` in
   `src/Root.tsx`, and rename it.
   - `SHOTS`: id, a/b frames, light day/golden, crowd mode, `tau` story time.
   - `XFADE`: crossfades at place/time changes. `FLASH_AT`: white flash after the hook.
   - `CAMS`: per-shot keys `{f, dur?, cut?, s: f => {pos, look, fov, roll}}`.
   - `KICKS`: impact flip-shakes. `DOF`/`dofAt`: lens blur per beat.
   - `FOREGROUND`: near framing props in ~1/3 of shots.
   - Every visual reaction lands 0–3 frames before its word (reactions anticipate the
     word; displays never precede it — see Permanent rules).
5. **World** (`lights.ts`, `shade.ts`, `build.ts`, `paint.ts`, `world.ts`): painted 3D
   town with ink lines, sky shader, fog = horizon colour, river, sun frozen per shot
   and camera-relative. Props: Kenney CC0 kit, recoloured (Kenney nature-kit materials
   are teal — recolour by material name). Sight-line culling removes anything blocking
   a camera ray.
6. **Characters** (`toon.ts`, `cast.ts`, `cardshade.ts`): Canvas2D `Pen` drawing API,
   600×1000 design canvas, soles at y=975, bean heads, stick limbs, plum variable-width
   outline, face library. Camera-facing billboards, crowds, blinks, walk cycles.
   All billboards go on the `NOINK` layer.
7. **Post** (`Bridge.tsx` + `ink.ts` + `lensblur.ts` + `grade.ts`). Composer order:
   ink → lens pre → lens main → bloom → NEUTRAL tone map → grade (MSAA 4).
   Every pixel parameter scales with output height / 1920.
8. **Sound** (`templates/audio/`: `timeline.py`, `sfx_gen.py`, `sfx.py`, `music.py`,
   `instruments.py`, `dsp.py`, `mix.py`). Event table → synthesized SFX + an original
   score ducked under the voice. Output: `mix.wav` (48 kHz, exact length), stems,
   `cues.md`. Lock the picture's time constants before the sound is made — any later
   timing change means re-running the sound.
9. **Look checks.** `node templates/scripts/bridge-stills.mjs out/<name>/x_ 100,400 0.5`
   (set `BRIDGE_ENTRY=src/sandboxes/<n>/index.tsx` for a sandbox copy). Side-by-sides
   against reference frames with `python templates/scripts/sbs_sheet.py`.
   **Gate B:** Abhiram approves the storyboard + stills before the final render.
10. **Final render.**
    `npx remotion render src/index.ts <Comp> out/<name>/video.mp4 --codec h264 --crf 16`
    (add `--scale 1.3333` only for the optional 1440×2560 2K export; default is 1080×1920).
    Mux with `-map 0:v:0 -map 1:a:0` (Remotion writes a silent audio track).
    QA: `python templates/scripts/short_qa.py final.mp4 out/<name>/qa shots.json`
    (checks every frame for black, white, frozen and pop frames, plus loudness and sheets).
    Then run video-qa-gate. Fix and re-render at most twice.

## Final look values (bridge after 4 verifier rounds; all in `templates/bridge/`)
Start every new short from `templates/bridge/` — the look lives in these values,
the story lives in `story.ts` / `build.ts` layout / `cast.ts` roles.
- **Light presets** (`lights.ts`, sun camera-relative, frozen per shot):
  - day: az 75 / el 48, lit [1.58,1.5,1.33], shade [.30,.29,.36], lift [.05,.06,.11]
    (cool tint ONLY in shade), sky top #3e7fd2 → horizon #b8d0ec, fog = horizon,
    25→300 m, uSat 1.08, ~15% blue haze past 60 m.
  - golden: az 6 / el 7 (backlit low sun), key toward #FFB36B ×1.5, violet-blue shade
    (facade ≈ #444380), sky #ffc47c → #8a6f8a, peach fog only past 50 m,
    sun disc #ffcf9e + bloom, contact blobs + real card shadows.
- **Albedos:** muted brick / cream / ochre / terracotta houses with plinth, cornice,
  sills, hoods, door step, chimney + pot, heights 7 / 8.4 / 9.8 m; warm grey/beige
  stone (saturation −35% from "storybook"); ochre wood deck C* ~51–58 with near-black
  seams; iron dark and desaturated. Never lemon, never lavender lit faces.
- **Ink** (`ink.ts`): #030303, 5.1 px near (6 m) → 3.3 px far (90 m) at 1080×1920,
  creases ×0.8 from 35°, depth jumps from 1%, fog tint 0.3 only far; character cards
  on layer `NOINK` (they carry their own plum ink).
- **Lens** (`lensblur.ts` + `dofAt`): cInf px at 1080: hook/river CU 15–16, close-ups
  12–14, MS 10–12, park 7, golden sway 5, wides/aerials 0. Focus on the eyes of the
  front row.
- **Characters:** bean heads h/w .94, plum ink #241726, eyes .26 W apart, no blush,
  14 expressions; adults 3.5 head-heights; walk bob 5%, lean 1–7°, planted 0.8 m
  stride; blinks 0.5–2.3 s; tight contact shadow ~.5 under the feet + sun-direction
  tail by day; golden rim inner only (never an offset outer copy).
- **Camera** (`story.ts`): cuts on big jumps, smootherstep glides 18–40 f, every hold
  creeps (no static hold ≥4 f), flip kicks decaying over 7 f on impacts, 4–4.6° rolls,
  foreground props in ~1/3 of shots.
- **Look targets** (measured from the reference; see `references/reports/`):
  day median luma ~.57; DOF on ~1/3 of screen time; fog = horizon colour;
  bloom only on HDR emissives (threshold 1.0); film grain OFF (quadruples file size,
  reference has none).

## Look-match loop (reuse for any "make it look like X" pass)
1. **Measure the reference first.** One analysis pass per topic (motion, depth,
   textures, characters, lighting, outlines, grade), each writing numbers, not
   adjectives, to `references/reports/<topic>.md`. Reports are the source of truth.
2. **Sandboxes, one owner per file.** Copy the project folder to
   `src/videos/<name>_{cam,world,mat,char,post}` with entries
   `src/sandboxes/<n>/index.tsx`. Ownership: cam = story.ts; world = world.ts,
   lights.ts, shade.ts, grade.ts; mat = paint.ts, build.ts; char = toon.ts, cast.ts,
   cardshade.ts; post = ink.ts, Bridge.tsx, lensblur.ts. Agents only edit their own
   files in their own sandbox; render stills with
   `BRIDGE_ENTRY=src/sandboxes/<n>/index.tsx node templates/scripts/bridge-stills.mjs out/<name>/<n>/x_ <frames> 0.5`.
3. **Merge** with `python templates/scripts/bridge_merge.py [cam,world,mat,char,post]`
   (backs main up to `backup/bridge_<time>/`, copies owned files only). Then
   `npx tsc --noEmit`, then **re-sync every sandbox from main** before the next round.
4. **Verify** with a fresh review pass: side-by-side sheets, score each area out of 10
   (colour day / golden, lighting, ink, textures, characters, depth, composition) plus
   a numbered fix list with frame numbers. Map each fix to the file owner.
   (Source used an "Opus max verifier" — here the verifier is video-qa-gate + a
   stills review; do not invent an external verifier.)
5. Contracts between owners live in exported constants (e.g. `NOINK` layer from
   ink.ts, `dofAt`/`FOREGROUND` from story.ts, `LIGHTS`/`LOOK` from lights.ts).
   Changing a contract means telling every owner that reads it.

## Gotchas (from the source, verified in the bridge build)
- Ink in the same merged effect pass as DOF gets overwritten. Ink must be its own
  pass before the blur.
- Pixel-sized post parameters must scale with resolution: stills are at 0.5, the
  final at 1.333. R3F clamps dpr to ≥ 1, so `--scale 0.5` stills still render a
  1080×1920 buffer.
- **Disk (critical on this machine):** every Remotion bundle copies `public/`
  (~1.3 GB) into the temp folder and never deletes it. Always render with
  `export TEMP=$HOME/workspace/.hyperframes-tmp TMP=$HOME/workspace/.hyperframes-tmp`
  (never /tmp — it is 100% full) and delete old `remotion-webpack-bundle-*` and
  `puppeteer_dev_chrome_profile-*` folders when a project is finished.
  2K renders run ~4 fps (≈10 min for 67s). Stills at 0.5 take 3–8 s each after a
  ~40 s bundle.
- **bridge-stills.mjs is Windows-only as shipped:** it hardcodes
  `browserExecutable = "C:/Program Files/Google/Chrome/Application/chrome.exe"` and
  imports `@remotion/bundler` / `@remotion/renderer`, so it only runs inside a
  scaffolded Remotion project (not standalone from the templates folder). Before the
  first stills run on this machine, point `browserExecutable` at Remotion's bundled
  chrome-headless-shell (see the `remotion` skill's sandbox gotchas) or drop the
  override and let Remotion pick its own browser.
- Remotion writes a silent audio track: mux with `-map 0:v:0 -map 1:a:0`.
- Scratch `.ts` files inside `out/` break `tsc`: name them `.txt`.
- **Readability traps the verifier caught** (check every new prop/shot):
  a swing drawn as one rope reads as a HANGING — always two ropes to a wide plank
  with the kid between them, and a frame whose legs clear the arc; props closer
  than ~2 m to a lens become huge cut-off blobs — re-check every prop near a moved
  camera; a foreground bush cut by the frame edge reads as a "green ball" — a
  foreground prop must be recognisable or gone; flags must be period-correct
  (red + yellow star reads as Vietnam's — use e.g. St George's cross for England 1831);
  painted signs lit by a side sun go grey-blue and unreadable — give the sign face an
  unlit material; golden rim light as an offset outer copy turns hats into picture
  frames — inner rim only, head/torso only; balcony rails at chest height through
  characters — put the lens ~2.5 m up so rails cross legs, not torsos; flat holds read
  as freezes in QA (frozen span ≥12 f) — every hold needs a creeping push-in.

## Project layout
```
~/workspace/content-creation/videos/<slug>/
  project.json            stage status, assumptions, decisions
  SCRIPT.md               facts + sources at top, then the script
  voice/                  voice.wav, words.json
  src/videos/<name>/      copied from templates/bridge/, story.ts is the shot plan
  audio/                  timeline.py … mix.py, mix.wav, stems, cues.md
  out/<name>/             stills, video.mp4, qa/
```
## Style references — private study material
`references/` (STYLE_BIBLE.md, reports, frames, sheets) is study material for the
look, not content. Never upload, publish or send it. Never copy the reference
channel's scripts, characters or shots. Story, characters and voice are always OUR OWN.
Never say the reference channel's name in a voice-over or description.
