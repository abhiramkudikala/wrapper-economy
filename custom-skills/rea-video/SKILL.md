---
name: rea-video
description: Reverse-engineer a reference video shot by shot: filmed versus AI versus code, captions, cuts, audio, and how to remake it in our style. Use when a reference video is shared.
---

# rea-video: reverse-engineer a video, shot by shot

Use when Abhiram sends a reference video and asks how it was made, whether it is AI, what素材 it uses, or how to remake it in his style. It tells you, per shot, whether the picture was filmed, AI-generated, 3D-rendered or code-rendered, how the captions, cuts and audio were made, and how to remake it.

## Install (already done — verify, don't reinstall)

- CLI: `~/workspace/.rea-video-venv/bin/rea-video` (venv, Python 3.12, opencv headless only)
- Repo: `~/workspace/tools/rea-video` (clone of https://github.com/JuneYaooo/rea-video, Apache-2.0)
- Skill source: `~/workspace/tools/rea-video/skills/rea-video/SKILL.md` (+ `references/` for taxonomy, audio, review, remake, output-template)
- Requires ffmpeg (system ffmpeg 8.1.2) and Python ≥ 3.10. First decompose downloads a ~67 MB voice-separation model to `~/.cache/rea-video/models`.
- Verify with `~/workspace/.rea-video-venv/bin/rea-video --help`. If the venv breaks, recreate it: `python3 -m venv ~/workspace/.rea-video-venv && ~/workspace/.rea-video-venv/bin/python -m pip install -e ~/workspace/tools/rea-video[ocr]`, then dedupe opencv (`pip uninstall -y opencv-python && pip install --force-reinstall --no-deps "opencv-python-headless>=4.8,<5"`).

## Constraints (permanent, this environment)

- **Tools-only mode: no VLM.** No Gemini/Doubao/OpenAI keys exist here, so never pass `--vlm` or `--env-file`. You are the VLM: you can see images, so always do the visual review step (`review` → fill `review_answers.json` → `apply-review`).
- Spend no money, sign up for nothing, no API keys. Never call paid generation (capsule-cinema remake-run) without Abhiram's explicit go-ahead.
- Reports in English: always pass `--lang en` to `decompose`.

## Standard workflow

```bash
V=~/workspace/.rea-video-venv/bin/rea-video
OUT=~/workspace/content-creation/assets/<date>-<topic>/ref-breakdown

# 1. Decompose (tools-only; ~5 min for a 20 s clip, mostly shot forensics)
$V decompose <ref.mp4> -o $OUT --lang en

# 2. Compact summary — read this, not the whole breakdown.json
$V summary $OUT/breakdown.json

# 3. Visual review (mandatory: you are the VLM)
$V review $OUT            # writes review_tasks.json + review_answers.json
# Look at storyboard.jpg first (whole video in one grid), then shots/shot_XXX.jpg
# sheets for priority=high shots. Fill label_probs (must sum to 1), evidence,
# description per shot, plus top-level cast and aspects in review_answers.json.
$V apply-review $OUT --by spideyyy-agent   # merges, rewrites report.md/html
$V summary $OUT/breakdown.json            # final numbers for the reply
```

Save the full report under `~/workspace/content-creation/assets/<date>-<topic>/ref-breakdown/` (`report.html`, `report.md`, `breakdown.json`, `shots/`, `packaging/overlays.ass`, `packaging/timeline.json`).

## Judgement rules (from the skill + what the first run taught us)

- Every conclusion needs evidence; if unsure, write "to confirm" and say what is missing. Never invent a definite label.
- **Over-segmentation:** the tool splits flash frames and graphic transitions into separate shots (58 "shots" in a 20.5 s ad = 0.35 s average, but the real edit pace is ~1 cut/sec). Trust the storyboard and the music-beat structure over the raw shot count.
- **AI vs live-action on platform downloads is undecidable from pixels alone.** Recompression wipes the noise evidence. The fusion follows the tools on this axis even after your review, so if you lean "real macro/stock footage" while the tool says AI, say so in your reply and label it your judgement, not the tool's verdict.
- Don't judge by style alone: cartoon/3D looks can be AI video or Blender. Check deformation, flicker, geometry stability.
- Don't count text inside code-rendered frames as an overlay layer — that text IS the picture.
- Never list the user's real footage as "can be AI-generated" — real material must be sourced as files.
- If Abhiram corrects a label or states a lasting preference, record it with `rea-video correct` / `rea-video prefs` (stored in `~/.rea-video`).

## What to report back (build rules for the next HyperFrames video)

Translate the breakdown into concrete numbers, not vibes:

- **Structure:** the arc in seconds (e.g. rival-flash 0–5 s → montage 5–15 s → reveal 15–20.5 s).
- **Typography:** font weight/style, colour, outline, size as % of frame height (from the packaging text timeline), placement, entrance (hard in / type-on / slide), and how long each line stays up.
- **Captions:** word-by-word vs one line at a time, max characters per line, colour/outline/pill background.
- **B-roll:** real logos/photos vs generated; which shots are code-rendered cards (rebuild in HTML) vs footage (source real files).
- **Cut pacing:** real cuts per minute, average shot length, whether cuts land on the music beat.
- **Audio/voice:** voice present or not; music BPM + key + section changes; SFX count and what each hit lands on (text pop, sticker pop).
- **Colour grade:** warm vs cool by section, saturation, darkness.
- **Uncertainty:** what the tool could not settle (usually AI vs real footage), stated plainly.

## House-rule breakdown duties (permanent, update 2026-11-10)

A breakdown is not just "how it was made" — it must record, per shot/section, how the reference stands against the house rules, so the next build copies the craft and never the banned thing. Record all of these in every report (in `report.md` and in the reply's build rules):

- **Static solid backgrounds ONLY (voice note upload-77, 2026-11-10).** Record: is the stage a static solid (white/black/one solid colour per beat) or an animated gradient / ShaderBackground / Pixelfx backdrop / particles / drifting texture? If the reference uses an animated backdrop, label it REFERENCE-ONLY — BANNED HERE, never a build recommendation. Camera movement on the photo/diagram layer is the house alternative.
- **Captions: ONE system everywhere (upload-77).** Record the reference's caption system exactly (font/weight, word-by-word vs line, active-word treatment, max lines/chars, placement) — then state whether it matches the house system (Inter 800 word-synced, max 2 lines, active word BOLD + restrained selection-style box, thin corner-dotted outline). A black-on-#FFD400 yellow flood box in the reference is recorded as BANNED HERE, never recommended. EXCEPTION to record: talking-head format uses small mono captions at the seam, no selection box over the face (v39 Nickson, rule 16).
- **HOLD THE REVEAL (upload-69).** Record the exact timestamp the hero (wordmark/logo/name/answer) first appears on screen and first gets spoken. If it appears in frame 1 / the first 3 seconds, flag it as a hold-the-reveal VIOLATION — the build rule is the reveal later, not the reference's timing.
- **PROMISE RULE (upload-70).** Record any "link in the description" / "comment X and I'll DM you the link" line in VO, captions or on-screen text. The build rule: such a line is used only if true at post time; comment-to-DM is NOT live (ManyChat not connected).
- **SCRIPTS FROM HIS THOUGHTS + GATE A (upload-61/63).** A breakdown never becomes a script. The reference's angle is recorded as mechanism only; the script for our video comes from Abhiram's thought and passes Gate A first.
- **FEEDBACK→SKILLS LOOP + NO-REBUILD (upload-72/73).** If a breakdown surfaces a lesson, it goes into the skills for future videos; delivered videos are NOT rebuilt for minor feedback — re-edit only if the storyboard is completely wrong.
- **DEEPSEEK v1 RULES (2026-11-08).** Record: any "The Wrapper Economy" name/wordmark on screen (never in our videos); transition variety (same transition twice in a row?); camera movement per shot (any locked-off shot?); whether visuals LOOK like the thing; sync (does any display land before the voice?); first-3-seconds showstopper or not.
- **CONTINUITY + MOVING NUMBERS (speedy_devv v35–v39 study, 2026-11-10).** Record: for videos >~90s, what continuity device is used (persistent nav/pipeline bar, recurring proof object, or none); any number that changes over time — is it shown MOVING (ticking counter = proof) or printed (a claim)? One continuous scale = one shot with zoom cutting, or scene changes per sentence?
- **TALKING-HEAD (v39 Nickson).** Where a reference uses a talking head, record the layout: split screen evidence top ~55% / host bottom ~45%? Captions at the seam? Big labels for punches? Face-to-face closer with B-roll killed? Talking-head captions small mono, no selection box over the face?
- **HOUSE DEFAULTS (unchanged).** Record against: 9:16 1080×1920 30fps; Anton/Archivo Black hero; Inter 800 captions; −14 LUFS; no source/credit text on any frame (credits in description/publish pack only).
- **ORIGINALITY RULE (permanent, Abhiram's correction 2026-11-08).** References teach style/format/visual grammar ONLY — never copy a reference creator's topic, title, hook, or script. In every breakdown, separate MECHANISM (what problem a device solves, under what conditions, where it fails — recordable) from EXPRESSION (the reference's topic, title, hook, lines, characters — never to be copied). If Abhiram corrects a label or states a lasting preference, record it with `rea-video correct` / `rea-video prefs` (stored in `~/.rea-video`).

**Never prescribe a banned thing.** If a reference does something the house rules ban (animated backdrop, yellow flood box, hero in frame 1, on-screen source text, a promised link/DM that isn't live), the report records it as what the reference did AND as banned here — the "how to remake it" section translates it into the house-compliant equivalent, never into a copy of the banned device.

## Proven results

- First run (2026-11-07): Anthropic Claude Sonnet 5.5 launch ad, 20.5 s, 848×478. Tools-only confidence 0.581 → 0.644 after visual review of 58/58 shots (6 relabelled). Final verdict: code/template render 41% + 3D render 26% + AI video 21% + live action 6% + still+pan/zoom 5% + static hold 1%. Music 120.2 BPM, F major, section change at 5.0 s, no voice, 19 SFX (17 land on text/sticker pops). Report: `~/workspace/content-creation/assets/2026-11-07-terafab/ref-breakdown/report.html`.
