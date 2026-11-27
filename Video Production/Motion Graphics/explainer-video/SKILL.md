---
name: explainer-video
description: Generate flat-vector motion-graphics explainer videos (9:16, 60-90s) in the practicalskills.ai reference style — cream paper background, heavy black titles, word-by-word captions with a restrained selection-style active-word highlight, and a reusable diagram grammar (charts, memory grids, bars, tables, stamps). Use when the user asks for an explainer video, sends a concept to explain, or says "explain X". For a news/tech story with real photos and evidence cards, use video-pipeline instead.
---

# Explainer videos (flat-vector motion graphics)

Explain one technical concept with diagrams, not footage. The reference is the practicalskills.ai LLM-inference-engines video (92.5 s, 720×1280): 100% code-rendered flat vector on a cream stage. Full breakdown: `references/llm-inference-breakdown/report.md` (+ `report.html`, `breakdown.json`, `storyboard.jpg`, `packaging/subtitles.srt`). Reference video: `references/llm-inference-reference.mp4`.

## Style, not clone — the first rule

The reference teaches an **editing style**, not a set of parts to copy. Understand HOW it edits — the pacing (~10 s scenes, cuts on narration boundaries), the orange wipe transitions, the word-by-word captions with the restrained selection-style active-word box, the way a diagram builds in stages synced to one spoken sentence, the pop/ding on every entrance and the whoosh on every transition — and then apply that style to a NEW topic.

**Never copy the reference's exact components, words or diagrams.** For a new topic, design NEW components that fit THAT concept. The 23-component grammar below is a pattern library (how diagrams move: pop in, fill cell by cell, draw left-to-right, count up), not a parts list. If the concept is neural networks, the diagram is a network of dots and connections you invent for it; if it is DeepSeek, the diagram is a team of experts you invent for it. The test is: does this diagram make THIS concept clear to someone who has never heard of it?

## Explain like to a 5-year-old

Every explainer built with this skill explains as if to a 5-year-old. That is the clarity bar, not a gimmick:

- **Plain words first.** No jargon without a plain-word translation in the same sentence. "Mixture of Experts" is "a team of specialists — each one is good at one thing". "KV cache" is "the notebook where it writes down what it already read".
- **One idea at a time.** One sentence, one diagram change. Never two new ideas in one scene.
- **A concrete analogy for every abstract thing.** The analogy IS the explanation; the technical term is the label you put on it afterwards.
- **The test:** read the script aloud. If a 5-year-old could not follow the story (even if they would not know the words), the script is too dense — simplify it.

## When to use this skill vs video-pipeline

- Use this skill when the video **explains a concept or mechanism** (how X works, why Y is slow, what Z does). The visuals are diagrams built in code; no photos, no footage, no evidence cards by default — unless the topic owns real source material, in which case the B-roll rule in "House rules" applies.
- Use video-pipeline when the video **tells a story about real events, people or numbers** (news, a company, a launch). That one is photo- and evidence-first.
- Both share the same backbone: raw-to-script → claim-verifier → Gate A → storyboard → Gate B → Remotion + GSAP build → video-qa-gate. This skill is the style + grammar layer on top of that backbone.

## Non-negotiables

1. **No invented facts.** Every number, name, date and claim maps to a verified claim id (claim-verifier). Diagrams make invented numbers look *more* credible, not less.
2. **One graphic idea per scene.** A scene builds in stages synced to the VO sentence, never all at once.
3. **Word-timed captions.** The active word gets the restrained selection-style box (bold + thin corner-dotted outline, the speedy_devv v20/v23 grammar) exactly when the voice says it (whisper word timings). Never beat-time captions. The heavy flood box behind the active word is banned (voice note upload-77, 2026-11-10).
4. **No brand name or wordmark in the video.** NEVER "The Wrapper Economy" name, logo, or wordmark on any frame — that is a permanent rule (his DeepSeek v1 feedback, 2026-11-08), and it overrides the reference video's own brand-mark habit. Source credits live in the description only, never on frames.
5. **Only two human gates** (A: script + hook, B: storyboard + visuals). Everything else runs without asking.
6. **Script first.** A proper script (60 or 90 s) is shown to him BEFORE building. Build only on his approval.

## House rules (permanent, update 2026-11-10 — these override the reference wherever they conflict)

- **Static solid backgrounds ONLY (voice note upload-77, 2026-11-10).** White/black/one solid colour per beat — the cream stage `#F4EBCE` is flat, no gradient. NO ShaderBackground, Pixelfx backdrop, animated gradient, particles, or drifting texture. Camera movement lives on the photo/diagram layer, never the backdrop. Pattern interrupt = solid-to-solid colour flip.
- **Captions: ONE system everywhere (upload-77).** Inter 800 word-synced, max 2 lines; active word = BOLD + restrained selection-style box (thin corner-dotted outline, speedy_devv v20/v23 grammar), NEVER the black-on-#FFD400 yellow flood box (banned). See "The caption system" below.
- **B-ROLL = REAL EVIDENCE (2026-11-10 04:36, #17/#18 feedback).** Every video with real source material (benchmark tables, charts, screenshots, press images, official graphics) MUST show it as B-roll — full-screen or large, readable, held long enough to read, at the exact moment the VO talks about it. Never let a beat that owns a real image play over a bare solid stage with only text. Rebuilding a chart as our own readable component is still the rule for screenshots (never just zoom one) — but the rebuilt component IS the B-roll. A storyboard beat with a real image in `03-assets/evidence/` and no visual using it is a storyboard bug. This qualifies the "no photos, no evidence cards" default below: that default holds only when there is NO real source material for the beat.
- **NEW-MODEL RULE (2026-11-10 04:42).** Every video on a newly launched model covers (1) what people will use it for, (2) benchmarks with honest losses + cost alongside score, (3) pricing per-token AND cost per task, (4) how/where to access it. B-rolls = proper launch images. Missing any of the four = script not done.
- **WATERMARK (2026-11-10 03:40).** All NEW builds carry "@thewrapper.economy", bottom-right, Inter 700 ~30px, white 55–65% opacity, no box/animation, never over faces/captions. Finished videos NOT rebuilt for it.
- **HOLD THE REVEAL (upload-69).** NEVER show the hero in the opening — no wordmark/logo/name/answer in frame 1; hero gets a proper reveal later (the payoff, in this skill's 7-beat structure).
- **PROMISE RULE (upload-70).** Never promise "link in the description" or "comment X and I'll DM you the link" unless true at post time; comment-to-DM is NOT live (ManyChat not connected).
- **SCRIPTS FROM HIS THOUGHTS + GATE A (upload-61/63).** Script first, short, just what the video targets; he marks changes; redo; build only from the approved script. "Take decisions on your own" covers pipeline decisions, NEVER inventing the script's perspective.
- **FEEDBACK→SKILLS LOOP + NO-REBUILD (upload-72/73).** Every feedback updates the skills; delivered videos are NOT rebuilt for minor feedback — a rule applies to future videos only; re-edit only if the storyboard is completely wrong.
- **EVIDENCE-FIRST (upload-48).** Claim → proof shown on screen at the exact moment spoken.
- **NVIDIA RULES (upload-49).** Privacy SHOWN — a face that must not appear = a figure with a BLURRED face; never just zoom a screenshot — rebuild its text as our own readable component; validate against official sources BEFORE the full build; every plot point gets a storytelling visual.
- **PHYSICAL HERO = REAL PHOTO/PRESS-RENDER PNG (upload-37), never a drawn vector/emoji/SVG; code graphics for diagrams only.**
- **DEEPSEEK v1 RULES (2026-11-08).** NEVER "The Wrapper Economy" name in a video; vary transitions (never the same twice in a row); camera movement in every shot; visuals must LOOK like the thing; build proper visuals; sync exact, never before the voice; first 3 seconds a top-notch showstopper.
- **CONTINUITY + MOVING NUMBERS (speedy_devv v35–v39 study, 2026-11-10).** Videos >~90s need a continuity device (persistent nav/pipeline bar, or recurring proof object); a number that changes over time is shown MOVING — a ticking counter is proof, a printed number is a claim; one continuous scale = one shot, zoom does the cutting, one solid stage. See "Continuity" below.
- **HOUSE DEFAULTS (unchanged).** 9:16 1080×1920 30fps; Anton/Archivo Black hero; Inter 800 captions; −14 LUFS; no source/credit text on any frame (credits in description/publish pack only); originality — style/format/grammar only, never copy a reference creator's topic/title/hook/script.

## The visual system (reference-measured)

- Canvas: 9:16, 1080×1920, 30 fps. Cream background `#F4EBCE`, flat (no gradient).
- Palette (exact hexes, sampled from frames): cream bg `#F4EBCE` · warm black `#12100C` · orange `#FF6416` · blue `#226BFF` · purple `#7957F8` · pink `#F35589` · green `#17855C` · tan `#F2C67C` (idle gaps) · warm grey `#D1C9AE` (empty cells) · card cream `#FEF1CB`.
- Per-request colours are fixed: Request 1 blue, Request 2 purple, Request 3 pink. Green = cached / done / useful work. Orange = the accent, the active word, the cost / waiting. Grey = empty / idle / unmanaged.
- Typography: bold grotesque sans (Inter / Archivo-class) for titles and captions; monospace for code and numbers (K/V matrices, token counts, block tables). Sizes as % of frame height (1080×1920 px in brackets): section titles 5.6% (~108 px), all caps, 2 lines, centred, top 12–22% of height · big number 14.8% (~284 px), orange · hook label 6.25% (~120 px) · in-scene labels 2–3.6% (~38–69 px) · captions 4% (~77 px) · brand watermark 2.3% (~44 px).
- Titles and numbers enter hard-cut or scale-pop (73 hard-in, 29 scale-pop in the reference). Graphic labels slide or pop. Nothing fades in slowly.
- Layout: title top, graphic in the middle (the stage), captions at y 86–91% (y 1650–1750). No brand mark or wordmark anywhere in the frame (permanent rule — never "The Wrapper Economy" name).
- Cards: cream rounded rectangles (`#FEF1CB`), soft drop shadow, radius ~24 px at 1080 w. Chat bubbles: black pills with cream text (user) / white bubbles with black text. Pills/tags: IDLE = orange outline, BUSY = green outline, CACHED = green fill.
- Stamps: tilted outline text (FRAGMENTED red, CACHE HIT green), scale-pop with slight rotation.

## The caption system

- One short phrase at a time, centred, below the graphic.
- ~50 px bold sans at 720p (4% of height, ~77 px at 1920). Inactive words: black `#12100C` on transparent (no pill behind the line). **Active word: BOLD + a restrained minimal selection-style box (thin corner-dotted outline, the speedy_devv v20/v23 grammar) — never a heavy flood box behind the active word. The old treatment (white text on a solid orange `#FF6416` rounded highlight box) is banned: it is the same dumb flood box Abhiram rejected in the video-pipeline videos (voice note upload-77, 2026-11-10).** The box jumps word to word as the VO speaks (word-synced from whisper timings, not line-synced).
- Max ~6 words / ~35 chars per line. Typical line is 3–4 words.
- The caption IS the VO transcript. If the VO changes, the captions change with it (same `words.json`).

## The narrative structure (7 beats, reference time map)

1. **Hook (0–3.5 s):** the question as the title — NO wordmark, logo, name or answer in frame 1 (hold the reveal, voice note upload-69, 2026-11-09). The subject is named at the payoff/reveal, not the hook.
2. **Problem setup (4–13 s):** a concrete scenario the viewer recognises (a chatbot, requests arriving), and the thing that grows (tokens, memory).
3. **Problem: the naive way fails (13–20 s):** show the COST — time bars (waiting vs useful work), memory filling. Make the waste visible.
4. **Pivot / definition (20–29.5 s):** name the solution ("That's where an inference engine comes in"), show what it is (a window that fills in stages: model → scheduler → memory), then count the techniques (big number + "KEY TECHNIQUES").
5. **Techniques (29.5–81.5 s):** one scene per technique. Each scene is either a before/after (static vs continuous) or a mechanism diagram (how the trick works, step by step). Name the technique in a section title at the top.
6. **Payoff (81.5–88.7 s):** the one-line takeaway, two-part contrast ("Architecture determines WHAT it can do, the engine determines HOW EFFICIENTLY"). Show the result (all requests served, green checks).
7. **CTA (88.7–92.5 s):** LIKE / SAVE / SHARE with icons + "Follow me for more such AI insights".
- Scene length: ~10 s average, 9 scenes in 92.5 s (5.8 cuts/min). Scene changes follow narration section boundaries, NOT a music beat.
- Transitions: **orange wipe** — a solid orange bar sweeps up from the bottom (0.13–0.3 s) with a near-black frame at the midpoint. No hard cuts between scenes.

## The motion-graphics grammar (a pattern library, not a parts list)

Every graphic is flat vector on the same cream stage. Elements scale-pop or hard-cut in; fills and counters animate left-to-right / cell-by-cell. Build each as a Remotion component (see the remotion skill; GSAP timelines seeked from `useCurrentFrame`, same pattern as the TeraFab v2 build).

**How to use this grammar:** it tells you HOW diagrams move, not WHICH diagram to use. For a new topic, invent the diagram that makes THAT concept clear, then animate it with these moves (pop in, fill cell by cell, draw left-to-right, count up, stamp). The reference's 23 components are examples of the moves applied to LLM inference — they are not the components for your topic. A neural-network video needs a network of dots and connections you design for it; a DeepSeek video needs a team of experts you design for it.

The reference's components (for reference only):

- **GrowthChart:** axes (mono labels, e.g. REQUESTS/SEC vs users) + a curve that draws left-to-right with dots at key points.
- **ChatCards:** stacked cream cards (scale-pop, staggered); chat bubbles pop in one by one as the VO names them.
- **TokenStream:** tokens appear one by one (type-on) + a TOKENS counter that pops in orange.
- **RequestPills:** cream pills with a coloured dot + "Request N / NN tokens"; a dashed arrow drops from each into the grid.
- **MemoryGrid:** card with a grid of empty cells (warm grey); coloured squares fill cell by cell, staggered, in the request's colour.
- **TimeBars:** horizontal segmented bars that fill left-to-right with a moving playhead line; "time →" label beneath.
- **ComparisonBars:** 2–3 horizontal bars growing to different lengths (the cost vs the useful work), staggered, with mono labels.
- **WindowMockup:** macOS-style card (traffic-light dots, title bar) that fills in stages (model → scheduler → memory), with a connector line dropping to a chip icon below.
- **BigNumber:** a huge orange number, scale-pop, holds ~1 s. (No wordmark — hold the reveal, upload-69.)
- **SectionTitle:** big black all-caps title, hard-cut in at top, holds for the whole scene.
- **BatchCompare:** two panels of slot-bars; the "before" panel has tan IDLE gaps, the "after" panel fills solid; a BUSY/IDLE pill pops in.
- **KVMatrix:** grids of small monospace decimals; token pills on the left.
- **RequestTables:** 4 small number grids popping in as a group.
- **BlockTable:** a large empty grid; coloured squares drop in one by one at scattered positions (~0.1 s apart) until a mosaic; a "Block table" card + a "LIKE OS PAGES" label with a green check below.
- **PrefixDiagram:** green CACHED token blocks with a dashed arrow; rows of token blocks where the shared prefix is boxed in orange ("SAME PREFIX"); a system-prompt card.
- **Stamp:** tilted outline text (green CACHE HIT / red FRAGMENTED), scale-pop with rotation.
- **PrefillBar:** a horizontal bar with a short orange segment (the reduced work) vs grey remainder.
- **StackDiagram:** stacked bars (Embedding / Attention / Feed-forward) with "×N" and an up arrow; token pills below.
- **CheckGrid:** small cells filling with green checkmarks one by one.
- **CTARow:** flat icons (thumbs-up, bookmark, paper plane) popping in beside big black LIKE / SAVE / SHARE.
- **OrangeWipe:** the scene transition (orange bar sweeps up, near-black frame at midpoint).
- **CaptionTrack:** the bottom word-by-word captions with the restrained selection-style active-word highlight (driven by `words.json`).
- **ExpertGrid (v42, Prince Gupta, 2026-11-11):** when a mechanism is about sparsity or selection, draw the full grid and light up only the active cells. v42: 896 lavender cells, 16 pink cells lit, "16 awake / 896 asleep experts". The grid IS the explanation. Build as a Remotion component with cells lighting cell by cell.
- **LiveTimerCard (v42, Prince Gupta, 2026-11-11):** a real run card with a live timer, token boxes filling one by one, and the final answer with a green check, labelled with its source ("EXAMPLE RUN FROM THE README", "LAPTOP PRESET"). Use when the claim is a speed or a slowness. The timer is the evidence.

## Continuity, from the speedy_devv set (v35–v39, confirmed 2026-11-10)

- **Long explainers need a continuity device.** Over ~90s: a persistent nav/pipeline bar that marks position (v35's 5-node nav), or a recurring proof object if the video is a story (v37's ticking counter). The nav is a static bar — it marks position, it doesn't travel.
- **Moving numbers are proof.** A counter that ticks on screen (v37's GitHub stars) persuades where a printed number only claims. Build the counter into the diagram whenever the number changes over time.
- **One continuous scale = one long shot, one stage.** When the idea is one continuous scale, hold one shot and let the zoom do the cutting (v38's 74.1s zoom on one black stage) — a scene change is for a new argument, not a new sentence.
- **Hook on the object, not the presenter.** The hook is a 3D thesis object or a giant number (v36's "Let's design Stripe" glass stack); the presenter/host arrives after the question is planted.

## YouTube long-form (16:9) adaptation: Paper Billions TV + Crayon Capital (2026-11-11)

The same flat-vector grammar scales to 16:9 long-form documentaries (10-12 min). Full breakdown: `~/workspace/content-creation/references/youtube-anthropic-ipo-breakdown.md`. Both reference channels are fully faceless (voiceover + illustration, no talking head).

- **Stick figures for characters.** The Crayon stick-figure grammar (white round heads, dot eyes, minimal bodies, suits) is the character system for long-form. It is fast in code, consistent across scenes, and proven at ~1M views per video. Detailed cartoon characters are reserved for the thumbnail only.
- **One illustrated scene per idea.** A scene change is for a new argument, not a new sentence. Median shot 3.5 s, mean 5.6 s, 10.7 cuts per minute; fast cuts in the hook (2.4 s, 3.8 s, 6.0 s); chapter boundaries align with hard cuts.
- **The number IS the visual.** Every key number gets a huge handwritten number on screen at the exact moment the VO says it. Charts are minimal (no gridlines, no axis numbers, no legend). A handwritten/marker font (Caveat or Patrick Hand, open licence) for chart titles, labels, and numbers, white with a black outline for the big numbers.
- **Analogies are drawn, not described.** Every analogy gets one literal drawn object. If the script uses an analogy, the storyboard must name the object.
- **Split-screen panels for lists.** A list becomes 2-3 parallel panels, each with one huge number and one simple illustration.
- **Speech bubbles for dialogue.** A comic-book device that fits the ELI5 tone. Build as Remotion/SVG.
- **Section title cards and punchline cards on solid colour.** A solid-colour screen with one line of handwritten text opens a section; a black screen with one line ends an idea. No chapter title cards with chapter names (chapters live in the description/timestamps).
- **Real screenshots as evidence.** Crayon mixes real screenshots (a tweet, a newspaper) into the illustrated flow. Show the real screenshot, rebuilt as our own readable component (never just zoom one), per the NVIDIA rule. Paper Billions is fully illustrated; Crayon's mix is the more evidence-first option and matches the B-roll rule.
- **Captions stay on.** Both references burn in no captions. We do NOT copy that. Long-form keeps the locked caption system (Inter 800 word-synced, max 2 lines, active word BOLD + restrained selection-style box).
- **No cartoon caricatures of real people.** Paper Billions draws real people as caricatures. We use real photos/press renders for real people, not cartoon caricatures, unless Abhiram explicitly approves a caricature treatment for a specific video.
- **Thumbnails and descriptions are part of the build.** Thumbnail: big bold text (2-4 words + a number) + one dramatic illustrated scene + one dominant colour + one emotion; or the Crayon detective-board grammar (corkboard, red string, pinned notes, a question as text). Description: premise, key numbers + twist, a direct question to the viewer, chapter timestamps, a sources line with a date and named outlets. No disclaimer ("some details may be simplified"); every number maps to a verified claim.

## Audio — sound design is part of the build, not an afterthought

- VO: his voice for finals; Kokoro TTS (af_heart) is an acceptable listenable placeholder, never the final.
- Music: a quiet ambient bed only, ~25 dB under the VO (reference: −42.4 dB mean vs voice). No BPM to sync to; cuts follow narration.
- **SFX on everything that moves.** A soft pop/ding on EVERY text and graphic entrance, a whoosh on EVERY scene transition, and a sound on every motion-graphics element that appears, fills, counts or stamps (reference: 96 SFX, 85 on text/sticker pops — ding ×16, pop ×12, whoosh ×6, typing ×1). A diagram with a lot of moving parts gets a sound per part — the fills, the counters and the stamps each land on a sound. Keep SFX quiet and consistent; one sound per entrance, never two. If a scene has no sound, something is missing.

## Production pipeline (plug into video-pipeline)

**Skill selection first.** When a video task arrives, FIRST pick the skill that fits the requirement, then build with it: explainer-video for a concept explained with diagrams · video-pipeline for a news/tech story with real photos and evidence · cinecode for a documentary or long YouTube video (10+ min) · local-short-video for a short-form reel. Never start building before the skill is chosen — the skill decides the look, the grammar and the pipeline.

1. **raw-to-script:** script.md + hooks.md (60 or 90 s; ~135 words for 50 s, ~230 words for 90 s). The script's beats map 1:1 to the 7-beat structure above. One graphic idea per scene, named in the script. Written to the 5-year-old bar (see above).
2. **claim-verifier:** claims.json + corrections.md. Every number in a diagram maps to a claim id.
3. **Gate A:** he approves the corrected script + hook.
4. **asset-hunter:** mostly skipped — graphics are code-rendered. Only source brand marks / product wordmarks (e.g. a company logo) as real files, with credit in the description — for the reveal only, never in frame 1 (hold the reveal, upload-69).
5. **video-design-system:** use this skill's `references/style-spec.json` — do not re-derive tokens. The reference-derived spec IS the default.
6. **storyboard-builder:** storyboard.md/json — one row per scene (9 scenes for 90 s), each with the graphic component, the build stages, and the word-timed caption chunks.
7. **Gate B:** he approves the storyboard + visuals.
8. **Build:** Remotion + GSAP (remotion skill). 9:16 1080×1920 30 fps. Components from the grammar above. Captions from whisper word timings (`words.json`). Orange wipe transitions between scenes. No photos, no evidence cards by default — EXCEPTION per the house rules above: if the video covers a real launch/model/event with real source material, the B-roll rule applies and the real image (rebuilt as our own readable component for screenshots) IS shown at the exact moment the VO talks about it.
9. **video-qa-gate:** qa-report.md + publish-pack.md. Checks: ffprobe (H.264 1080×1920/30fps/AAC) · loudness −14 LUFS (loudnorm; the VO renders ~−19.5 LUFS raw) · 0 frozen frames (every scene must move continuously — a static diagram held >0.5 s will flag; add a slow zoom or a moving element) · transcript diff vs locked script (whisper number-normalisations are not errors) · frames viewed (every scene + every diagram) · caption word-sync (highlight lands exactly on the spoken word) · palette check (no off-palette colours) · no brand name/wordmark on any frame · no source/credit text on any frame · backgrounds static solid only (no animated backdrop) · no flood box behind the active caption word · "@thewrapper.economy" watermark present on new builds (bottom-right, Inter 700 ~30px, white 55–65% opacity) · no hero/wordmark/name in frame 1 (hold the reveal) · every beat that owns a real image shows it as B-roll. Max 2 fix loops.
10. **Deliver:** light copy (crf 23, ~10 MB) as the attachment + publish-pack.md. Nothing published or queued without his go.

## Build gotchas (from the TeraFab v2 Remotion build)

- `TMPDIR=$HOME/workspace/.hyperframes-tmp` on every render (/tmp is full). chrome-headless-shell is manually installed (`~/.remotion/chrome-headless-shell/`); Remotion's own downloader stalls.
- `public/` symlinks are NOT followed — fonts/audio/assets must be real copies.
- GSAP timelines: paused, built once in `useEffect`, seeked per frame from `useCurrentFrame()` (shot-local seconds inside a `Sequence`). Interpolate (Remotion-native) is fine for counts and fills; GSAP is for pops, sweeps and staggers.
- A static element held >0.5 s flags as frozen — give every diagram a continuous slow motion (a zoom, a filling element, a moving playhead).
- Fonts: load with `@remotion/fonts` `loadFont()` + `staticFile()`; esbuild rejects absolute URLs in `@font-face`.

## Reference files

- `references/llm-inference-reference.mp4` — the reference video (92.5 s).
- `references/llm-inference-breakdown/report.md` — the full shot-by-shot breakdown (start here for detail).
- `references/llm-inference-breakdown/report.html` — the same report as a page.
- `references/llm-inference-breakdown/storyboard.jpg` — the whole video in one grid.
- `references/llm-inference-breakdown/packaging/subtitles.srt` — the caption track (word timings).
- `references/style-spec.json` — the tokens + layout + grammar in machine-readable form.

## Uncertainty (from the breakdown — do not present as fact)

- Voice TTS vs human: unconfirmed (tool leans TTS).
- Exact font family unidentified (bold grotesque sans, Inter/Archivo-class; monospace for code).
- Music tempo/key unknown (bed too quiet to measure).
- The source was likely rendered at 24/25 fps and upscaled to 30 fps (duplicate frames in static moments) — not a defect.
