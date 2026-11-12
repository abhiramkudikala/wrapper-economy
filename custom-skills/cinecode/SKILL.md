---
name: cinecode
description: Make films entirely in code — short films, long YouTube documentaries and video essays (10+ min), ads, explainers and music videos. An AI agent writes the script, builds every frame in code (headless Chrome + three.js + ffmpeg), designs the sound and hands you a mastered MP4 at -14 LUFS. Two modes: Quick (one HTML file, up to ~3 min) and Film (six gated steps for long-form). Use when the user asks for a documentary, a long YouTube video, a short film, or says "cinecode".
---

# cinecode — films made with code

Repo (cloned 2026-11-08, MIT, sarpstar/cinecode): `~/workspace/tools/cinecode/`.
Full playbook: `~/workspace/tools/cinecode/SKILL.md` (32 KB — read it before starting a film).
References: `~/workspace/tools/cinecode/references/` (film-mode, quick-mode, writing, craft, sound, camera-moves, looks, motion-design, finish, typography, assets-and-licences).
Styles: 58 recipes in `~/workspace/tools/cinecode/styles/` (8 look families).
Tools: `~/workspace/tools/cinecode/scripts/` (make.py, capture.mjs, qc.py, init_film.py, asset_search.py, tts.py, master_audio.py, … — Node 22+ built-ins + Python 3 stdlib + ffmpeg only).

## What it makes

- **Long YouTube videos (the documentary mode):** documentaries, explainers and video essays of 10 minutes and more, built in Film mode in acts and chapters. A researched script where every claim about a real person or event carries its source; an open question planted in the first minute and a curiosity map that keeps the viewer to the end; a narrator in your language, with a voice treatment of its own, never the raw engine; archive photographs, maps, documents and footage from open archives, and code where no picture exists (maps that draw themselves, counters, diagrams, places rebuilt); chapter cards; music chosen by ear for each act; a −14 LUFS master and a credits file for the video description.
- **Short films:** one sentence of idea → script → code-rendered frames → sound → MP4. The agent crosses the idea with something real drawn at random, checks it against the films already made, and shows the first two scenes for approval before building the rest.
- **Ads / product films:** brand colours, fonts, logo, CTA; 9:16, 1:1 and 16:9 versions with safe areas.
- **Explainers (30–60 s vertical):** a question in the first second, kinetic type, diagrams that build line by line.

## Two modes

- **Quick:** the whole film in one HTML file; questions only where the brief leaves a gap; the production card, two scenes as stills, then the draft; a half-size draft, up to two revision rounds, then the final. Up to ~3 minutes. ★ under ~60 s.
- **Film:** six gated steps — interview → roadmap → script → style frame and type → animatic → draft cut, then the final. ★ from ~60 s with several scenes, research or archive material, a narrator over many chapters, or when the user asks for the gated process. A gate the brief already answers is skipped.

## How to start a film

1. Ask the two first questions (mode + purpose) — unless the brief already answers them.
   - Mode: Quick or Film (★ by size, above).
   - Purpose: Cinematic (a story, mood or art piece) or Ad & product (a brand, product, launch).
2. Set up the project folder (never inside the kit):
   `python3 ~/workspace/tools/cinecode/scripts/init_film.py <short-name> --films-folder <folder>` (Film mode)
   `python3 ~/workspace/tools/cinecode/scripts/init_film.py <short-name> --quick --films-folder <folder>` (Quick mode)
   The folder holds STATE.md, INTERVIEW.md, ROADMAP.md, SCRIPT.md, HANDOFF.md, LICENSES.csv, tools/ (copied scripts), engine/, refs/, notes/.
3. Follow the kit's SKILL.md for the mode. Read a reference only when a step names it, and only its section.

## Rules that matter here (from the kit + his standing rules)

- **No invented facts.** Every claim about a real person, event or number carries its source (documentary mode). Research is probed and boxed: `asset_search.py supply` counts what the open archives hold before any download; a search round takes at most 15 minutes.
- **Stills before rendering.** Quick: text plan → stills → half-size draft. Film: style frame, one still per new/changed shot, animatic, draft cut. No full-size moving video before his OK on a draft.
- **Sound from version 1.** Ambience per scene, picture-locked effects, one shared space. Narration is never the raw TTS — each film gets its own voice treatment. The voice is his pick, by ear (candidate takes as separate short files).
- **Licences at download time.** Every outside file gets a LICENSES.csv row; unknown licence = not used. Credits go in the video description (never on the picture, never as a list at the end, unless he asks).
- **No paid services, API keys, installs or large downloads without his OK.** Keys live in `~/.cinecode/keys.env` (never in chat, never in a film folder). The narrator uses his own Gemini key (free tier), ElevenLabs, or a free voice — only with his OK.
- **−14 LUFS master.** Delivery is the film: `<title>.mp4` at the project folder top, with the credits file beside it when outside material is used.
- **His approval gates apply.** The kit's gates (script, style frame, animatic, draft) are the approval points — nothing is queued or published without his go.
- **Generated pictures only when he asks.** The code route first; a connected image/video generator is a last resort after the kit's own route was tried, and its output gets a LICENSES.csv row.

## House rules (permanent, update 2026-11-10 — long-form/documentary format does NOT exempt this skill from them)

Cinecode's cinematic freedom — long acts, archive material, chapter cards, varied looks — never overrides the house video rules. They apply in Quick mode and in Film mode, at any length:

- **Static solid backgrounds ONLY (voice note upload-77, 2026-11-10).** White/black/one solid colour per beat for every code-built stage, title card, diagram and chapter card. NO ShaderBackground, Pixelfx backdrop, animated gradient, particles, or drifting texture. Camera movement lives on the photo/diagram/archive layer, never the backdrop. Pattern interrupt = solid-to-solid colour flip. (Archive photographs/film footage are the picture itself, not a backdrop — they are shown as the picture, not dressed with an animated wash behind them.)
- **Captions: ONE system everywhere (upload-77).** Inter 800 word-synced, max 2 lines; active word = BOLD + restrained selection-style box (thin corner-dotted outline, speedy_devv v20/v23 grammar), NEVER the black-on-#FFD400 yellow flood box (banned). EXCEPTION: talking-head format uses small mono captions at the seam, no selection box over the face (v39 Nickson, rule 16 below).
- **WATERMARK (2026-11-10 03:40).** All NEW builds carry "@thewrapper.economy", bottom-right, Inter 700 ~30px, white 55–65% opacity, no box/animation, never over faces/captions. Finished videos NOT rebuilt for it. (If a film is for a different channel, confirm the watermark handle with Abhiram at Gate A — do not assume one.)
- **HOLD THE REVEAL (upload-69).** NEVER show the hero in the opening — no wordmark/logo/name/answer in frame 1, in Quick mode or in a Film-mode cold open; the hero gets a proper reveal later, once curiosity is built. The kit's "open question planted in the first minute" is the tease, not the answer.
- **PROMISE RULE (upload-70).** Never promise "link in the description" or "comment X and I'll DM you the link" unless true at post time; comment-to-DM is NOT live (ManyChat not connected).
- **SCRIPTS FROM HIS THOUGHTS + GATE A (upload-61/63).** Script first, short, just what the film targets; he marks changes; redo; build only from the approved script. "Take decisions on your own" covers pipeline decisions, NEVER inventing the script's perspective. The kit's gates (script, style frame, animatic, draft) sit on top of Gate A — they never replace it.
- **FEEDBACK→SKILLS LOOP + NO-REBUILD (upload-72/73).** Every feedback updates the skills; delivered videos are NOT rebuilt for minor feedback — a rule applies to future videos only; re-edit only if the storyboard is completely wrong.
- **DEEPSEEK v1 RULES (2026-11-08).** NEVER "The Wrapper Economy" name in a video; vary transitions (never the same twice in a row); camera movement in every shot; visuals must LOOK like the thing; build proper visuals; sync exact, never before the voice; first 3 seconds a top-notch showstopper.
- **HOUSE DEFAULTS (unchanged).** 9:16 1080×1920 30fps for vertical (16:9 where the brief is a long YouTube documentary — the aspect is the brief's, the rest is house); Anton/Archivo Black hero; Inter 800 captions; −14 LUFS; no source/credit text on any frame (credits in the description/credits file only, never on the picture, never as a list at the end, unless he asks); originality — style/format/grammar only, never copy a reference creator's topic/title/hook/script.
- **TALKING-HEAD (v39 Nickson, speedy_devv study 2026-11-10).** Where a film uses a talking head: split screen evidence top ~55% / host bottom ~45%, captions at the seam, big labels for punches, face-to-face closer with B-roll killed; talking-head captions small mono, no selection box over the face.

## YouTube documentary visual target (Paper Billions TV + Crayon Capital, 2026-11-11)

The visual style target for the YouTube long-form lane is Paper Billions TV, "The Biggest IPO in History Lost $80 Billion" (https://youtu.be/hPCywNDA60o), with Crayon Capital (https://youtube.com/@crayon_capital) as the second reference. Full breakdown: `~/workspace/content-creation/references/youtube-anthropic-ipo-breakdown.md`. Both channels are fully faceless (voiceover + illustration, no talking head, no host).

**The visual language to copy (mechanism, not content):**
- **One illustrated scene per idea.** Every beat gets a new scene. A scene change is for a new argument, not a new sentence. Build scenes as flat-vector Remotion components on static solid backgrounds (cream/beige for the paper feel, dark navy for trading-floor/danger scenes).
- **The number IS the visual.** Every key number gets a huge handwritten number on screen at the exact moment the VO says it. No number is spoken without a visual. Charts are minimal (no gridlines, no axis numbers, no legend); the line, the bars, and three labels carry the data.
- **Analogies are drawn, not described.** Every analogy gets one literal drawn object (a notebook, a cheque, a receipt scroll, a balloon). If the script uses an analogy, the storyboard must name the object.
- **Stick figures, not detailed cartoons.** Use the Crayon stick-figure grammar (white round heads, dot eyes, minimal bodies) for characters. It is fast in code, consistent across scenes, and proven. Reserve detailed cartoon characters for the thumbnail only, where one strong image earns the effort.
- **Punchline cards and section titles on solid colour.** A black screen with one line of handwritten text ends an idea; a solid-colour screen with one line opens a section. No chapter title cards with chapter names (chapters live in the description/timestamps).
- **Handwritten/marker typography** for chart titles, labels, and on-screen text (Caveat or Patrick Hand, open licence). Huge handwritten numbers, white with a black outline, are the dominant text.
- **Pacing:** median shot 3.5 s, mean 5.6 s, 10.7 cuts per minute across the full video; fast cuts in the hook (2.4 s, 3.8 s, 6.0 s); chapter boundaries align with hard cuts. Cuts follow narration section boundaries.
- **Hook:** frame 1 is an establishing scene, not a title card and not the answer as a graphic. The hero number is spoken in the opening, shown as a visual later (hold the reveal).

**Thumbnails (the growth engine, alongside the description):**
- One formula: big bold text (2-4 words + a number) across the top, one dramatic illustrated scene below, one dominant colour, high contrast, saturated. The number is the hook and the largest text.
- One clear emotion per thumbnail (chaos, panic, secrecy). The scene tells a story (a bell rung in a fire, a chip cracking over a cliff, a secret handoff), not just a portrait.
- A second grammar (Crayon): a detective-board composition (corkboard, red string, pinned notes with logos), a central metaphor object, and a question as the text ("AI BUBBLE ?").
- Do NOT use a cartoon caricature of a real person in a thumbnail unless Abhiram explicitly approves that treatment for that video (see the house-rule note below).

**Descriptions (the other half of the packaging):**
- One formula: (1) one-sentence premise (the hook, restated); (2) two to three sentences with the key numbers and the twist; (3) a direct question to the viewer (an engagement prompt); (4) chapter timestamps; (5) a sources line with a date and named outlets ("Figures as of 4 November 2026, from Anthropic's S-1 filing and reporting by the Wall Street Journal and Reuters.").
- Do NOT copy Crayon's disclaimer ("some details may be simplified or contain inaccuracies"). We cite sources with dates; every number maps to a verified claim.

**What we do NOT copy from these references:**
- **No burned-in captions:** both references burn in no captions. Our house rule REQUIRES the locked caption system (Inter 800 word-synced, max 2 lines, active word BOLD + restrained selection-style box). Our YouTube videos keep captions.
- **Cartoon caricatures of real people:** Paper Billions draws Jensen Huang and Dario Amodei as caricatures. Our privacy rule (a face that must not appear is a figure with a BLURRED face) and the physical-hero rule (a real photo or press-render PNG for a physical hero, never a drawn vector) mean we use real photos/press renders for real people, not cartoon caricatures, unless Abhiram explicitly approves a caricature treatment for a specific video.
- **Originality:** extract mechanism, never expression. Do not copy the reference's topic, title, hook, lines, characters, or specific analogies (the lemonade stand, the "$80B mostly air" balloon, the Jensen Huang caricature, the "AI BUBBLE ?" board). Invent our own analogies, objects, and characters for our topics.

## Local toolchain (verified 2026-11-08)

- Node v24.22.1 ✓, Python 3.12.3 ✓, ffmpeg 8.1.2 ✓, disk 131 GB free ✓.
- **Chrome:** the system Chromium is blocked by the Hatch WebGL policy, and `capture.mjs` finds no Chrome by default. Working path: the Remotion chrome-headless-shell binary with SwiftShader software rendering:
  `CHROME_PATH=$HOME/.remotion/chrome-headless-shell/linux64/chrome-headless-shell-linux64/chrome-headless-shell node scripts/capture.mjs --url <page> --probe --flags "--no-sandbox --use-gl=angle --use-angle=swiftshader --enable-unsafe-swiftshader"`
  Probe result: `renderer: ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device), SwiftShader driver)` + `WARNING: software rendering (no GPU). Expect slow renders.` WebGL2 works under these flags; without them it reports "WebGL2 not available". Set `CHROME_PATH` and the flags on every capture/render call (or wrap them in a small shell script per film).
- `TMPDIR=$HOME/workspace/.hyperframes-tmp` ( /tmp is full).

## Muse adaptations (this is not Claude Code)

- The kit's frontmatter hooks (UserPromptSubmit / Stop / PreToolUse → `hook.cjs` + `guard.py`) are Claude Code-only and do not run here. Follow the rules in the skill text directly instead — the guard's job (dashes in words, still/repeated drafts, the show-first lock, the film folder, question language, chat size) is done by reading the rules, not by a hook.
- No `AskUserQuestion` tool: ask with plain messages and `muse.create_options` (short reply options, at most two or three).
- No `SendUserFile`: deliver boards, stills and drafts as sandbox file attachments (`![alt](sandbox://workspace/...)`), one per line, with the file actually existing.
- The kit's default language is Turkish (its README and many prompts are Turkish). Work in English for Abhiram unless he says otherwise; translate the kit's Turkish prompts, never copy them.
- The kit is young (created Nov 3, 2026) and changing fast — pin the version: the clone is `--depth 1` from 2026-11-08. Update only with `git -C ~/workspace/tools/cinecode pull` and his OK, then re-check the toolchain.
- Film projects live under `~/workspace/content-creation/films/<short-name>/` (not inside the kit, not inside a film folder another chat created).
