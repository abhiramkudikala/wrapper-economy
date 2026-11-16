---
name: local-short-video
description: Write and produce short-form video: script then build, with the locked caption system, static-solid stages, and real-evidence B-roll. Use for reels and short video production.
---

# Script and produce short-form video

Two jobs, one skill: write the script, then build the video. The script's only job is to be un-skippable. The deciding metric is watch-through, not likes.

## House rules (permanent, update 2026-11-10)

- **Static solid backgrounds ONLY (voice note upload-77, 2026-11-10).** White/black/one solid colour per beat. NO ShaderBackground, Pixelfx backdrop, animated gradient, particles, or drifting texture. Camera movement lives on the photo/diagram layer, never the backdrop. Pattern interrupt = solid-to-solid colour flip.
- **Captions: ONE system everywhere (upload-77).** Inter 800 word-synced, max 2 lines; active word = BOLD + restrained selection-style box (thin corner-dotted outline, speedy_devv v20/v23 grammar), NEVER the black-on-#FFD400 yellow flood box (banned). EXCEPTION: talking-head format uses small mono captions at the seam, no selection box over the face (v39 Nickson).
- **B-ROLL = REAL EVIDENCE (2026-11-10 04:36, #17/#18 feedback).** Every video with real source material (benchmark tables, charts, screenshots, press images, official graphics) MUST show it as B-roll — full-screen or large, readable, held long enough to read, at the exact moment the VO talks about it. Never let a beat that owns a real image play over a bare solid stage with only text. Rebuilding a chart as our own readable component is still the rule for screenshots (never just zoom one) — but the rebuilt component IS the B-roll. A storyboard beat with a real image in `03-assets/evidence/` and no visual using it is a storyboard bug.
- **NEW-MODEL RULE (2026-11-10 04:42).** Every video on a newly launched model covers (1) what people will use it for, (2) benchmarks with honest losses + cost alongside score, (3) pricing per-token AND cost per task, (4) how/where to access it. B-rolls = proper launch images. Missing any of the four = script not done.
- **WATERMARK (2026-11-10 03:40).** All NEW builds carry "@thewrapper.economy", bottom-right, Inter 700 ~30px, white 55–65% opacity, no box/animation, never over faces/captions. Finished videos NOT rebuilt for it.
- **HOLD THE REVEAL (upload-69).** NEVER show the hero in the opening — no wordmark/logo/name/answer in frame 1; hero gets a proper reveal later. The "most striking frame first" below must tease, never name or show the hero.
- **PROMISE RULE (upload-70).** Never promise "link in the description" or "comment X and I'll DM you the link" unless true at post time; comment-to-DM is NOT live (ManyChat not connected).
- **SCRIPTS FROM HIS THOUGHTS + GATE A (upload-61/63).** Script first, short, just what the video targets; he marks changes; redo; build only from the approved script. "Take decisions on your own" covers pipeline decisions, NEVER inventing the script's perspective.
- **FEEDBACK→SKILLS LOOP + NO-REBUILD (upload-72/73).** Every feedback updates the skills; delivered videos are NOT rebuilt for minor feedback — a rule applies to future videos only; re-edit only if the storyboard is completely wrong.
- **EVIDENCE-FIRST (upload-48).** Claim → proof shown on screen at the exact moment spoken.
- **NVIDIA RULES (upload-49).** Privacy SHOWN — a face that must not appear = a figure with a BLURRED face; never just zoom a screenshot — rebuild its text as our own readable component; validate against official sources BEFORE the full build; every plot point gets a storytelling visual.
- **PHYSICAL HERO = REAL PHOTO/PRESS-RENDER PNG (upload-37), never a drawn vector/emoji/SVG; code graphics for diagrams only.**
- **DEEPSEEK v1 RULES (2026-11-08).** NEVER "The Wrapper Economy" name in a video; vary transitions (never the same twice in a row); camera movement in every shot; visuals must LOOK like the thing; build proper visuals; sync exact, never before the voice; first 3 seconds a top-notch showstopper.
- **CONTINUITY + MOVING NUMBERS (speedy_devv v35–v39 study, 2026-11-10).** Videos >~90s need a continuity device (persistent nav/pipeline bar, or recurring proof object); a number that changes over time is shown MOVING — a ticking counter is proof, a printed number is a claim; one continuous scale = one shot, zoom does the cutting, one solid stage.
- **TALKING-HEAD (v39 Nickson).** Split screen evidence top ~55% / host bottom ~45%, captions at the seam, big labels for punches, face-to-face closer with B-roll killed; talking-head captions small mono, no selection box over the face.
- **HOUSE DEFAULTS (unchanged).** 9:16 1080×1920 30fps; Anton/Archivo Black hero; Inter 800 captions; −14 LUFS; no source/credit text on any frame (credits in description/publish pack only); originality — style/format/grammar only, never copy a reference creator's topic/title/hook/script.

## Write the un-skippable script

- Start from the sound-off version. About 80 percent watch on mute, so write the silent version first. If the on-screen text does not carry the story, the script fails before audio matters.

- Follow the WATCH framework. Win the first 3 seconds with the most striking frame first — a tease, never the hero, its logo/name, or the answer (hold the reveal, upload-69) — no intro, layered hook of on-screen text plus spoken line. Arc with open loops: hook, build with one idea per beat and a visual change every 2 to 4 seconds, payoff, then one CTA. Keep two tracks, sound-off and sound-on: on-screen text carries it, audio adds, captions burned in from word one. Cash the promise: the payoff delivers exactly what the hook sold. For us the payoff is the reveal: name the subject at the end, then the one-line takeaway. Hold the loop: end so it flows back to frame 1, about 15 to 35 seconds, with one fitting CTA, never rote "like and subscribe."

- Draft 5 hook variants for the first 3 seconds with the hooks skill (`local_viral_hooks`). Never fabricate a metric or guarantee virality. Every number in the script needs a source.

- Deliver three tracks per beat: on-screen text, spoken line, visual and shot direction. Keep about 75 words for 30 seconds.

- Respect the honest scope. The agent writes the script. The human shoots and edits. Buffer publishes the finished file. This skill does not generate video, add trending audio, or judge a take. Disclose AI voice or AI visuals when used.

## Run the production pipeline

- Produce with the open-source toolchain, no paid editors required. Voiceover: Coqui XTTS or Piper TTS locally, or record your own, since a human voice outperforms for a personal brand. Visuals: kinetic typography plus b-roll or stock, assembled with `moviepy` or raw `ffmpeg` (text overlays, cuts, zooms), Remotion for templated series, AI b-roll from open video models for custom clips.

- Burn captions in, in the ONE house caption system (Inter 800 word-synced, max 2 lines, active word BOLD + restrained selection-style box, never the yellow flood box — see "House rules" above), from whisper output to SRT to ffmpeg burn-in. This is non-negotiable.

- Cut by the edit rules: a cut every 2 to 4 seconds, punch-in zooms on key numbers, no static frame longer than 5 seconds. Deliver 9:16, 1080x1920, 30fps. The thumbnail or cover frame is the hook as text, readable at 2cm size.

- Keep project files in `content-creation/assets/<date>-<topic>/`. Prefer a single `render.sh` per video (ffmpeg) so any video is reproducible from its script plus assets.

- Build series templates once and reuse them: "The Underneath" (one AI story, the layer beneath it), "60-second paper" (research to reality, one finding), "By the numbers" (one stat, three implications).

## Available connectors

- Use `muse.connector_search` to find other connectors and `muse.skill_search` to find related skills.

- If nothing here fits, look on the web for a maintained API or MCP server and set it up with [Custom Connectors and MCPs](/opt/muse/skills/custom-connector-setup/SKILL.md), or build a custom connector.

## Alternatives for better results

- Record the voiceover yourself when the video carries a personal take. Human voice outperforms synthetic for a personal brand.

- When a story needs no face, try kinetic typography over b-roll before reaching for AI-generated footage. Sourced visuals keep the credibility rules intact.
