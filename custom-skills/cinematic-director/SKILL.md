---
name: cinematic-director
description: Directorial craft for shot planning inside our video pipeline — turns an approved script into a beat sheet, a director's book (the rules that govern the whole video), a shot plan with camera language, blocking and continuity anchors, keyframe prompts for first frames, and a QC/repair pass when a shot looks wrong. Use when a storyboard needs real camera thinking (shot sizes, angles, moves, screen direction, the 30° rule), when a person/company special needs a coherent visual treatment, when a shot feels like a slideshow, or when diagnosing why a built scene looks off. Do NOT use for AI video generation prompts — we build in HyperFrames code, not video models. Runs before storyboard-builder (it feeds the shot plan in) and after it (QC on the built result).
---

# Cinematic director (adapted from DirectorSKILL)

**Source:** [wuwangzhang1216/DirectorSKILL](https://github.com/wuwangzhang1216/DirectorSKILL) (v2.1.0, MIT). Full reference library lives locally at `~/workspace/tools/director-skill/` — `references/cinematic-language.md` (shot grammar, lenses, continuity geometry), `references/blocking-and-staging.md`, `references/lighting-and-color.md`, `references/editing-and-assembly.md`, `references/failure-modes.md` (coded F1–F19), `references/genre-playbooks.md`, `assets/shot-plan-template.md`, `assets/director-book-template.md`, `assets/beat-sheet-template.md`, `assets/keyframe-prompt-template.md`, `assets/qc-checklist.md`. Read only the one file a task needs; never load the whole library.

**What it adds that storyboard-builder lacks:** storyboard-builder formats shots and times them; this skill decides *why* each shot exists and *where the camera is*. Camera language (size ladder, lens, angle, one named move), blocking before framing, continuity geometry (axis of action, screen direction, eyeline match, the 30° rule), a motion budget, a director's book that keeps every shot consistent, and a coded failure diagnosis when a scene looks like a slideshow.

## Permanent rules (never overridden by the source skill)

- Script first, shown to Abhiram before building (Gate A); storyboard approved before the final build (Gate B). This skill feeds Gate B — it never skips it.
- Sync exact: every on-screen display lands EXACTLY when the voice says it — word-timed from whisper timings only, never before the voice; one display per spoken phrase.
- NEVER "The Wrapper Economy" in a video. NO source/credit text on any frame (credits in the publish pack only).
- Real photos/PNGs for hero objects, never code-drawn vectors/emojis/SVG stand-ins. Code graphics for diagrams only.
- Vary transitions, never the same twice in a row; camera movement in every shot; visuals must LOOK like the thing; first 3 seconds a top-notch showstopper.
- 9:16, 1080×1920, 30fps; −14 LUFS; no invented facts (every number maps to a verified claim id).
- Our build target is HyperFrames code (HTML/CSS/JS → MP4), NOT an AI video model. The source skill's video-model adapters (Runway/Veo/Kling/Sora prompt shapes S1–S4) and generation retry budgets do NOT apply. "Regenerate the clip" in the source becomes "rebuild the HyperFrames scene" here.

## House rules (permanent, update 2026-11-10)

- **Static solid backgrounds ONLY (voice note upload-77, 2026-11-10).** White/black/one solid colour per beat for every code-built stage, title card and diagram. NO ShaderBackground, Pixelfx backdrop, animated gradient, particles, or drifting texture. Camera movement lives on the photo/diagram layer, never the backdrop. Pattern interrupt = solid-to-solid colour flip. (A real photograph is the picture itself, not a backdrop.)
- **Captions: ONE system everywhere (upload-77).** Inter 800 word-synced, max 2 lines; active word = BOLD + restrained selection-style box (thin corner-dotted outline, speedy_devv v20/v23 grammar), NEVER the black-on-#FFD400 yellow flood box (banned). EXCEPTION: talking-head format uses small mono captions at the seam, no selection box over the face (v39 Nickson).
- **B-ROLL = REAL EVIDENCE (2026-11-10 04:36, #17/#18 feedback).** Every video with real source material (benchmark tables, charts, screenshots, press images, official graphics) MUST show it as B-roll — full-screen or large, readable, held long enough to read, at the exact moment the VO talks about it. Never let a beat that owns a real image play over a bare solid stage with only text. Rebuilding a chart as our own readable component is still the rule for screenshots (never just zoom one) — but the rebuilt component IS the B-roll. A storyboard beat with a real image in `03-assets/evidence/` and no visual using it is a storyboard bug. Shot plans must name the B-roll shot for every evidence beat.
- **NEW-MODEL RULE (2026-11-10 04:42).** Every video on a newly launched model covers (1) what people will use it for, (2) benchmarks with honest losses + cost alongside score, (3) pricing per-token AND cost per task, (4) how/where to access it. B-rolls = proper launch images. Missing any of the four = script not done.
- **WATERMARK (2026-11-10 03:40).** All NEW builds carry "@thewrapper.economy", bottom-right, Inter 700 ~30px, white 55–65% opacity, no box/animation, never over faces/captions. Finished videos NOT rebuilt for it. Shot plans must keep the bottom-right corner clear of faces and captions.
- **HOLD THE REVEAL (upload-69).** NEVER show the hero in the opening — no wordmark/logo/name/answer in frame 1; hero gets a proper reveal later. The first frame is the control point (hard rule 7) — and it must tease, never name or show the hero.
- **PROMISE RULE (upload-70).** Never promise "link in the description" or "comment X and I'll DM you the link" unless true at post time; comment-to-DM is NOT live (ManyChat not connected).
- **SCRIPTS FROM HIS THOUGHTS + GATE A (upload-61/63).** Script first, short, just what the video targets; he marks changes; redo; build only from the approved script. "Take decisions on your own" covers pipeline decisions, NEVER inventing the script's perspective. This skill feeds Gate B — it never skips it.
- **FEEDBACK→SKILLS LOOP + NO-REBUILD (upload-72/73).** Every feedback updates the skills; delivered videos are NOT rebuilt for minor feedback — a rule applies to future videos only; re-edit only if the storyboard is completely wrong.
- **EVIDENCE-FIRST (upload-48).** Claim → proof shown on screen at the exact moment spoken — the shot plan must carry the proof visual for every claim beat.
- **NVIDIA RULES (upload-49).** Privacy SHOWN — a face that must not appear = a figure with a BLURRED face; never just zoom a screenshot — rebuild its text as our own readable component; validate against official sources BEFORE the full build; every plot point gets a storytelling visual.
- **PHYSICAL HERO = REAL PHOTO/PRESS-RENDER PNG (upload-37), never a drawn vector/emoji/SVG; code graphics for diagrams only.**
- **DEEPSEEK v1 RULES (2026-11-08).** NEVER "The Wrapper Economy" name in a video; vary transitions (never the same twice in a row); camera movement in every shot; visuals must LOOK like the thing; build proper visuals; sync exact, never before the voice; first 3 seconds a top-notch showstopper.
- **CONTINUITY + MOVING NUMBERS (speedy_devv v35–v39 study, 2026-11-10).** Videos >~90s need a continuity device (persistent nav/pipeline bar, or recurring proof object) — name it in the director's book; a number that changes over time is shown MOVING — a ticking counter is proof, a printed number is a claim; one continuous scale = one shot, zoom does the cutting, one solid stage. Continuity anchors (hard rule 6) and the continuity bible (Mode G) are where the device lives.
- **TALKING-HEAD (v39 Nickson).** Split screen evidence top ~55% / host bottom ~45%, captions at the seam, big labels for punches, face-to-face closer with B-roll killed; talking-head captions small mono, no selection box over the face.
- **HOUSE DEFAULTS (unchanged).** 9:16 1080×1920 30fps; Anton/Archivo Black hero; Inter 800 captions; −14 LUFS; no source/credit text on any frame (credits in the publish pack only); originality — style/format/grammar only, never copy a reference creator's topic/title/hook/script.

## Hard rules (from the source, kept)

1. **Story function first.** A shot with no story function is deleted, not improved. If you cannot say what the audience now understands that they didn't a second ago, cut the shot.
2. **Blocking before framing.** Decide what bodies/objects do in space, then place the camera. A well-blocked scene reads even shot flat.
3. **One dominant camera move and one primary action per shot.** Two moves, or two unrelated actions, means two shots. Camera movement in every shot is a permanent house rule (DeepSeek v1, 2026-11-08) — "no move at all" is NOT a legitimate choice here; a shot whose subject action carries it still gets at least a slow creep/push-in.
4. **Every action has an end state.** "He turns" is not a shot. "He turns until his profile is against the window, then stops" is. Every shot's `visual` must name its end state.
5. **Behavior, not emotion.** Never direct "he is afraid." Direct what fear looks like on a body.
6. **Continuity is engineered.** Name the invariants — identity, wardrobe, light direction, era, geography, prop state — and repeat them verbatim across every shot of a scene.
7. **The first frame is the control point.** In HyperFrames the scene's opening composition decides everything that follows. Fix the first frame before animating.
8. **Cut geometry:** on the same axis, change shot size by at least two steps (e.g. WS → MCU, not WS → MS); change the angle by 30°+ and one size step is enough. A deliberate match cut or a repeated bookend setup is exempt — and must be labelled deliberate.
9. **Never cross the axis / break screen direction** between adjacent shots unless a neutral shot or cutaway earns the reversal.
10. **Answer the size of the question.** A one-shot fix gets one shot, not a full production package.

## Workflow (use only the modes the video needs)

| Mode | What it produces | When |
|---|---|---|
| B — Beat sheet | Beats (change in pressure/balance), not shots. Each beat: story function, state in/out, visual action, pressure delta, shot family (establishing, relation, close-up, insert/detail, reaction, transition, aftermath, POV, reveal). | Every video, before the shot plan. For explainers, beats are the script's structural blocks — hook, claim, evidence, turn, close. Template: `~/workspace/tools/director-skill/assets/beat-sheet-template.md`. |
| C — Director's book | The reusable rule set: tone, lens/framing policy, allowed move set, lighting logic + key direction, palette, editing rhythm + target average shot length, sound direction, and the **invariant clauses** pasted verbatim into every shot. | Person/company specials and series (one book per series, reused across episodes). Skip for one-off explainers — the video-design-system style-spec already plays this role. Template: `~/workspace/tools/director-skill/assets/director-book-template.md`. |
| D — Shot plan | The shot table (see mapping below). Build rows only after beats (B) and rules (C or style-spec) exist. | Every video, as the input to storyboard-builder. |
| E — Keyframe prompts | First-frame (and, where a transformation needs it, last-frame) descriptions for the scene's control frames. Used as the brief for asset-hunter image prompts and as the HyperFrames scene's opening composition. | When a shot's opening frame must be designed precisely (hero shots, evidence reveals, person/company specials). Template: `~/workspace/tools/director-skill/assets/keyframe-prompt-template.md`. |
| G — Continuity bible | Character/location/prop sheets with verbatim identity strings, so a recurring person, place or object holds across shots and episodes. | Series and person/company specials. See also `drama-skills` for the serial version of this. |
| J — QC & repair | Diagnose a built scene that looks wrong: name the failure mechanism, apply the cheapest fix first (re-time → re-block → rebuild the first frame → re-plan the shot → cut the shot). After three failed attempts at the same shot, change the shot, not the animation. | When hyperframes-build output looks like a slideshow, a face/object drifts, or a cut jars. Failure codes F1–F19: `~/workspace/tools/director-skill/references/failure-modes.md` (read only the symptom's code section). |

Modes A (subtext analysis) and H (sound plan) are used only for person/company specials; the video-design-system already owns sound for explainers. Mode F (AI video motion prompts) and Mode I (edit plan for generated clips) do NOT apply — we do not generate video with models.

## Shot-plan → storyboard.json mapping

The shot plan is the directorial draft; storyboard-builder turns it into `05-storyboard/storyboard.json`. Map every column:

| Shot-plan column | storyboard.json field | Notes |
|---|---|---|
| `#` | `shot` | Stable story-order id (`S07`); a split becomes `S07a`/`S07b`, never a renumber. |
| `Sec` (in/out + duration) | `start`, `end` | Draft from ~2.5 words/sec; locked to whisper word timestamps after VO. |
| `Beat / function` | `beat` | Beat id + the job this shot does. Empty = the shot should not exist. |
| `Frame content` | `visual` (+ `framing`) | What is in frame: subject placement + the 2–3 set/prop elements that must be there. Must name the end state. |
| `Blocking start → move → end` | `motion` | Start state → single action → end state. End state must equal the next shot's start state, or the cut is doing unaccounted work — say so. |
| `Size / Angle` | `visual.framing` | One size off the ladder (EWS/WS/MS/MCU/CU/ECU) + angle/height. 9:16: stage in depth, scale the subject up, rethink every wide shot — vertical is not cropped horizontal. |
| `Lens` | — (note in storyboard.md) | Focal length in mm + reason. For code-built scenes it guides the field-of-view/compression feel, not a real lens. |
| `Move` | `motion` | Exactly one named move with distance + duration. `locked` is NOT allowed — the permanent house rule is camera movement in every shot, so a shot whose subject action carries it still gets at least a slow creep/push-in; say why that move, not why none. |
| `Light dir` / `Light / atmos` | — (note in storyboard.md / style-spec) | Key direction relative to camera + what the light does in this frame that it did not do in the last one. Light direction may not change between shots of the same moment unless a source in the world changed. |
| `Continuity anchors` | `highlight.claim` + visual notes | Named items that must match adjacent shots: identity, costume, prop state, light state. Copy verbatim from the continuity bible / director's book. |
| `Risk` (Green/Amber/Red) | — (flag in storyboard.md gaps) | Grade before building. One Red in five is a plan; three Reds in five means re-plan on paper first. A Red shot gets a split plan written before build. |
| `Transition` | `transition_in` | How you leave the shot and on which frame/word. Must vary — never the same transition twice in a row. |
| `Gen note` | — (build note for hyperframes-build) | The one thing that will go wrong + the instruction that prevents it + the split plan if it still fails. "Regenerate" reads as "rebuild the HyperFrames scene". |

Coverage check before handing to storyboard-builder: every beat has ≥1 shot; every shot has exactly one job; read the Frame-content column alone — it must tell the story; read Blocking alone — each end state is the next row's start state; count moving shots against the move budget; track screen direction down the page; the scene has an entry the audience can orient in and an exit they can leave on.

## Director style lenses (optional, specials only)

The source ships 20 director lenses (`~/workspace/tools/director-skill/references/director_styles/`, one file each, with a machine-readable style-parameter block). Use at most ONE lens per video, and only for person/company specials where a coherent cinematic treatment is the point — never for straight explainers or news. If a lens is named, load exactly that one file and apply its parameters to the director's book, shot plan and keyframes. If no module exists for a named director, say so in one line, name the nearest module and the axis on which it differs — never silently substitute. Lenses describe methods (camera grammar, lighting logic, editing rhythm), never specific shots, lines or characters from real films — do not copy those.

Useful starting lenses for our specials: Fincher (procedural investigation, restrained dread — good for fraud/company teardowns), Villeneuve (monumental scale, geometric symmetry — good for scale stories like fabs/data centres), Wong Kar-wai (urban loneliness, neon, fragmented memory — good for founder stories).

## When to use it

- **Explainer (AI/tech):** Modes B + D only — beat sheet and shot plan feeding storyboard-builder. Keep it light; the design system already owns the look.
- **News/story:** B + D, plus J when a built scene looks off.
- **Person/company special:** Full pass B → C → D → E → G, optionally one director lens. This is where the skill earns its keep.
- **Series (Sakhi 28 Days, ONE WRONG TAP):** C (one director's book per series) + G (continuity bible) + D per episode; episode arcs themselves come from `drama-skills`.

## When NOT to use it

- Do not use it to write AI video-generation prompts (Runway/Veo/Kling/Sora shapes S1–S4) — we build in HyperFrames, not video models.
- Do not use it as a substitute for storyboard-builder: the shot plan is the input, `storyboard.json` is still the deliverable and Gate B still happens.
- Do not apply a director lens to a straight explainer or a news video.
- Do not load the full reference library — one file per question, per the routing table in the source SKILL.md.

## Output

- `05-storyboard/shot-plan.md` — the shot table (compact 3-column variant is fine for chat-width review) + coverage check + risk flags. This is the input storyboard-builder works from.
- For specials/series: `04-design/directors-book.md` and `04-design/continuity-bible.md` alongside `style-spec.json`.
- QC notes go into `07-qa/qa-report.md` via video-qa-gate, with the failure code named.
