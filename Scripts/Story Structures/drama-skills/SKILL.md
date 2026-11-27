---
name: drama-skills
description: Serial storytelling craft for multi-episode video series — story engine, episode map, character sheets with continuity locks, and shot discipline (one duty per shot, start → single action → end state, frozen keyframe = the shot's first frame). Use when planning or writing a series (Sakhi "28 Days Inside Your Cycle", the parked ONE WRONG TAP series, any multi-episode arc), when a recurring character, location or prop must hold across episodes, or when an episode's shots need tighter discipline than a one-off explainer. Does NOT generate images or video — it plans them; production stays in HyperFrames via the video pipeline.
---

# Drama skills (adapted from zenstory-ai/drama-skills)

**Source:** [zenstory-ai/drama-skills](https://github.com/zenstory-ai/drama-skills) (12 skills, MIT) — a Chinese AI short-drama production system (idea → episodes → storyboards → image/video prompts → production → edit → review). Full source lives locally at `~/workspace/tools/drama-skills/`; the adapted parts below come from `skills/short-drama-develop/SKILL.md` (story engine, episode map, serial character memory), `skills/short-drama-storyboard/SKILL.md` (shot discipline, frozen keyframes, continuity locks), `skills/short-drama-breakdown/SKILL.md` (measuring reference series — mechanisms only, never copied expression), and `docs/character-consistency-across-shots.md` (the three-layer consistency system). The other nine source skills (write, image-prompts, video-prompts, produce, edit, review, assets, novel-analyze, and the `short-drama` router/dashboard) target paid AI image/video generation and do NOT apply here.

**What it adds that our stack lacks:** video-pipeline is built for one-off explainers. A series needs different machinery: a story engine that keeps producing conflict episode after episode, an episode map with exact in/out states and handoffs, character sheets that survive 28 episodes, and continuity locks — verbatim phrases that pin the visible facts that must not drift. That is what this skill adds.

## Permanent rules (never overridden by the source skill)

- Script first, shown to Abhiram before building (Gate A); storyboard approved before the final build (Gate B). Series planning happens before Gate A of episode 1 — the series bible is approved once, then each episode still passes Gates A and B on its own.
- Sync exact: every on-screen display lands EXACTLY when the voice says it — word-timed from whisper timings only, never before the voice; one display per spoken phrase.
- NEVER "The Wrapper Economy" in a video. NO source/credit text on any frame (credits in the publish pack only).
- Real photos/PNGs for hero objects, never code-drawn vectors/emojis/SVG stand-ins. Code graphics for diagrams only.
- Vary transitions, never the same twice in a row; camera movement in every shot; visuals must LOOK like the thing; first 3 seconds a top-notch showstopper.
- 9:16, 1080×1920, 30fps; −14 LUFS; no invented facts (every number maps to a verified claim id).
- **Originality rule (permanent, Abhiram's correction):** references teach style/format/visual grammar ONLY — never copy a reference creator's topic, title, hook, or script. When studying a reference series (breakdown), extract the *mechanism* (what problem it solves for the viewer, under what conditions it works, where it fails) — never its plot beats, lines, or characters.
- Our build target is HyperFrames code, NOT AI video models. The source's image/video prompt generation, production (paid generation calls), and editing stages do NOT apply. No paid API calls, no accounts.

## House rules (permanent, update 2026-11-10)

- **Static solid backgrounds ONLY (voice note upload-77, 2026-11-10).** White/black/one solid colour per beat for every code-built stage, title card and diagram in a series episode. NO ShaderBackground, Pixelfx backdrop, animated gradient, particles, or drifting texture. Camera movement lives on the photo/diagram layer, never the backdrop. Pattern interrupt = solid-to-solid colour flip. The serial medium never overrides this: a recurring set/location is a locked visual, not an animated backdrop layer.
- **Captions: ONE system everywhere (upload-77).** Inter 800 word-synced, max 2 lines; active word = BOLD + restrained selection-style box (thin corner-dotted outline, speedy_devv v20/v23 grammar), NEVER the black-on-#FFD400 yellow flood box (banned). EXCEPTION: talking-head format uses small mono captions at the seam, no selection box over the face (v39 Nickson). (Series-specific caption placement, e.g. womens-health top-centre karaoke, is a placement choice inside this one system — never a second system.)
- **HOLD THE REVEAL (upload-69).** NEVER show the hero in the opening — no wordmark/logo/name/answer in frame 1 of any episode; the hero gets a proper reveal later. Episode 1's cold open teases; it does not name the answer. Each episode's `hook_next` teases the next episode, never spoils it.
- **PROMISE RULE (upload-70).** Never promise "link in the description" or "comment X and I'll DM you the link" unless true at post time; comment-to-DM is NOT live (ManyChat not connected). A "next episode" tease is a promise too: only tease an episode that will actually post.
- **SCRIPTS FROM HIS THOUGHTS + GATE A (upload-61/63).** Script first, short, just what the episode targets; he marks changes; redo; build only from the approved script. "Take decisions on your own" covers pipeline decisions, NEVER inventing the script's perspective. The series bible is approved once, then each episode still passes Gates A and B on its own.
- **FEEDBACK→SKILLS LOOP + NO-REBUILD (upload-72/73).** Every feedback updates the skills; delivered videos are NOT rebuilt for minor feedback — a rule applies to future videos only; re-edit only if the storyboard is completely wrong. (A series bible change applies to future episodes, never to delivered ones.)
- **DEEPSEEK v1 RULES (2026-11-08).** NEVER "The Wrapper Economy" name in a video; vary transitions (never the same twice in a row); camera movement in every shot; visuals must LOOK like the thing; build proper visuals; sync exact, never before the voice; first 3 seconds a top-notch showstopper.
- **HOUSE DEFAULTS (unchanged).** 9:16 1080×1920 30fps; Anton/Archivo Black hero; Inter 800 captions; −14 LUFS; no source/credit text on any frame (credits in the publish pack only); originality — style/format/grammar only, never copy a reference creator's topic/title/hook/script. The serial medium never overrides these house rules.

## Part 1 — Story engine (from short-drama-develop)

Before writing episode 1, write the engine — the system that keeps manufacturing choices, costs and state changes. A series without an engine repeats itself by episode 4.

`series/<slug>/series-bible.md`:
- **Dramatic promise:** what the viewer repeatedly gets (one sentence).
- **Protagonist:** who they are, what they want, their strategy, their bottom line.
- **Opposition:** who/what pushes back, how it counter-attacks, the cost of quitting.
- **State that changes:** what each episode must change — power, information, relationship, exposure, resources, time, or cost. If an episode changes none of these, it is filler.
- **Engine termination:** what ends the series (a date, a decision, a reveal) — so the arc closes instead of petering out.
- **Recurring payoff:** the thing the viewer comes back for every episode (for Sakhi: one question → myth-bust → plain mechanism + one number → validation; for ONE WRONG TAP: one tap, one consequence, one rule).
- **Tone / scale boundaries:** what the series will and will not show (e.g. Sakhi protagonist Anu is faceless on screen — behind/silhouette/hands only, never a photo/real person).

Candidate directions must differ in *mechanism* (different protagonist strategy, different source of opposition, different cost) — not just a different title or job. Present 2–3, Abhiram picks one, unpicked options do not enter the bible.

## Part 2 — Episode map (from short-drama-develop)

`series/<slug>/episode-map.jsonl` — one line per episode:

```json
{"ep": 1, "title": "...", "in_state": "what is true when the episode opens",
 "opening": "hook in the first 3 seconds", "pursuit": "what the protagonist tries this episode",
 "resistance": "what pushes back", "turn": "the change in the situation",
 "result": "the episode's own dramatic result, landed before the end",
 "released_info": "what the viewer learns", "out_state": "what is true when it closes",
 "hook_next": "the specific decision, danger or question episode N+1 inherits",
 "payoff": "the recurring payoff, delivered"}
```

Rules:
- Every episode lands its own result first, then leaves one specific hook. A hook is a decision, a danger, or a question — never "tune in next time".
- Adjacent episodes hand off exactly: episode N+1's `in_state` = episode N's `out_state`. If they don't match, the map is broken.
- Episode 1's opening is compared across three entries — chronological, payoff-first, cold open — and the strongest is picked; for an adaptation, the strongest moment goes as early as the viewer can get it.
- No fixed plot-point percentages or minute marks as quality gates — causality decides, not a formula.

## Part 3 — Character sheet + continuity locks (from short-drama-assets / character-consistency doc)

`series/<slug>/characters.md` — one sheet per recurring person, place, or prop:

- **Identity:** who/what it is — never changes across episodes.
- **Variant:** identity unchanged, but outfit, injury, time of day, weather, open/closed or held state changed. "Changed coat" is a variant, not a new character.
- **Continuity lock:** only the visible facts that do NOT change with the plot and that a viewer would notice drifting, written as a minimal phrase in prompt language (e.g. "small gold hoop in left ear", "navy-blue college backpack, left strap frayed"). The lock is pasted **verbatim** into every shot where it applies. Facts that change with the plot stay in the shot's state description, not in the lock.

Three layers of reference (adapted to our asset flow):
- `IMG-*` = an asset-manifest entry (the prompt/brief for the image) — it does NOT prove the image exists.
- `PLAN-*` = a real image Abhiram will supply or asset-hunter will fetch — named, but not yet in the project.
- `REF-*` = a real image already in `03-assets/` and checked. Only `REF-*` images go into a build.

Every shot that needs a recurring person/place/prop names its locks and its `REF-*` (or flags the missing `PLAN-*` as a gap for Gate B). Never silently fall back to a generated stand-in for a locked identity.

## Part 4 — Shot discipline (from short-drama-storyboard)

Use this on every series episode, and on any one-off video whose shots feel loose. It tightens storyboard-builder; it does not replace it.

- **One duty per shot.** Each shot carries exactly one job (reveal, reaction, evidence, turn, aftermath…). Two jobs = two shots, or one shot re-blocked so the second job disappears. A cut must bring a change in information, power, emotion, space, or rhythm — cut same-meaning shots.
- **Start → single action → end state.** Every shot is written as three states: where the subject starts, the ONE main action, where it ends. End state must be the next shot's credible start state. For handoffs, object passes, or pick-ups/put-downs: name who touches what, how, and where the object lands — never bridge with an off-screen teleport.
- **Frozen keyframe = the shot's first frame only.** The keyframe description contains ONLY what is visible in that first instant. Anything that appears only at the end (a word, a pose, a prop state) is deleted from it. If the end composition must be pinned, write a separate closing keyframe — never mix the two.
- **Dialogue/VO timing from words, not from shot count.** Estimate full speaking time from the actual VO words first, then fit actions, pauses, and the end reaction around it — never size a shot by dividing the script's word count. (In our pipeline the draft estimate is ~2.5 words/sec; the lock is the whisper timestamps after VO.)
- **Scene blocking anchors first.** For a scene with people or a recurring place, write the scene's fixed anchors before the shots: the fixed points, each person's position relative to them and to each other, the axis and the camera's working side, and which shot changes the blocking. Every shot then locks orientation, position, eyeline, held objects, entrances/exits, and screen direction against those anchors.
- **Shot-count hygiene:** no shot shorter than the action it must show (overloaded shots get split, merged, or cut); a long action is split at a visible state-closure point; adjacent shots differ in size/angle per the 30° rule (see `cinematic-director`).
- **Every scene in the script gets a shot.** If a scene is deliberately unshot, write it at the top of the storyboard: `- Unshot scene: <id> (reason: …)`.

## Mapping to our pipeline

| Drama-skills artifact | Our location | Pipeline stage |
|---|---|---|
| `series-bible.md` (engine, promise, termination) | `videos/series/<slug>/series-bible.md` | Before episode 1, Gate A of the series |
| `episode-map.jsonl` | `videos/series/<slug>/episode-map.jsonl` | Series planning; each episode's `result` + `hook_next` feeds its script |
| `characters.md` (sheets + locks) | `videos/series/<slug>/characters.md`; locks copied into `03-assets/manifest.json` notes | Asset-hunter + storyboard-builder |
| Per-episode shot discipline | `05-storyboard/storyboard.json` — `visual` carries start→action→end; `on_screen` carries only what is visible at that moment | Storyboard-builder, Gate B |
| Frozen keyframe (first frame) | HyperFrames scene opening composition; asset-hunter image brief | Asset-hunter + hyperframes-build |

## When to use it

- **Series (the main fit):** Sakhi "28 Days Inside Your Cycle" (28 daily episodes, one per cycle day, each ending teasing tomorrow's topic; protagonist Anu — 21, second-year college student in Hyderabad, faceless on screen) and the parked ONE WRONG TAP series. Write the bible + episode map once, then run each episode through the normal pipeline.
- **Person/company specials:** the character-sheet + continuity-lock machinery for a recurring real person across a multi-part special.
- **Any video whose shots feel loose:** apply Part 4 shot discipline to the storyboard before Gate B.

## When NOT to use it

- Single one-off explainers and news videos: the story engine and episode map are series machinery — do not build them for a standalone video.
- Do not use it to generate image/video prompts for paid AI models (Seedance, Kling, MiniMax, GPT-Image, Nano Banana) — we build in HyperFrames; asset-hunter owns real-media sourcing.
- Do not use it to write dialogue-heavy drama scripts: our series are faceless explainers with VO, not acted drama. The shot discipline and engine transfer; the drama script format does not.
- Do not copy a reference series' topics, titles, hooks, or scripts — mechanisms only (see the originality rule above).
- Do not load the whole 12-skill source suite — the adapted parts above are the install; the source repo stays at `~/workspace/tools/drama-skills/` for deep reference only (`skills/short-drama-develop/references/episode-design.md`, `skills/short-drama-storyboard/references/shot-craft.md`, `skills/short-drama-storyboard/references/blocking-playbooks.md`, `docs/character-consistency-across-shots.md`).

## Output

- `videos/series/<slug>/series-bible.md`, `episode-map.jsonl`, `characters.md` — approved once, before episode 1's Gate A.
- Per episode: the normal pipeline outputs, with shot discipline applied in `05-storyboard/storyboard.json` and locks named in the Gate B message's gap list where a `REF-*` is still missing.
