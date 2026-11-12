---
name: video-design-system
description: Defines typography, color, captions, highlight-text animation, evidence-card treatment, motion vocabulary, safe zones and sound design for 9:16 faceless explainer videos so every video looks premium and engaging. Use whenever designing or styling video visuals, choosing fonts, making captions, animating highlighted text over evidence, or when a style-spec from a reference video must be turned into design tokens.
---

# Video design system (9:16, 1080x1920, 30fps)

If `04-design/style-spec.json` exists from a reference video, its values override the defaults below. Otherwise use these defaults and write them to `style-spec.json` and `tokens.css`.

## Canonical house rules — all 17 (2026-11-10 update; this skill carries them all)
1. **Static solid backgrounds ONLY** (upload-77): white/black/one solid colour per beat; NO ShaderBackground, Pixelfx backdrop, animated gradient, particles, drifting texture. Camera movement lives on the photo/diagram layer, never the backdrop. Pattern interrupt = solid-to-solid colour flip. — §Backgrounds.
2. **Captions: ONE system everywhere** (upload-77): Inter 800 word-synced, max 2 lines; active word = BOLD + restrained selection-style box (thin corner-dotted outline, speedy_devv v20/v23 grammar), NEVER the black-on-#FFD400 yellow flood box (banned). Talking-head exception only: small mono caps at the seam, no selection box over the face (v39). — §Captions.
3. **B-roll = real evidence** (2026-11-10 04:36, #17/#18): every video with real source material MUST show it as B-roll — full-screen/large, readable, held long enough to read, at the exact moment the VO talks about it. A rebuilt chart component IS the B-roll. — §B-roll.
4. **New-model rule** (2026-11-10 04:42): use cases, benchmarks (honest losses + cost alongside score), pricing per-token AND cost per task, how/where to access; B-rolls = proper launch images. Missing any = script not done.
5. **Watermark** (2026-11-10 03:40): "@thewrapper.economy", bottom-right, Inter 700 ~30px, white 55–65% opacity, no box/animation, never over faces/captions; new builds only. — §Watermark.
6. **Hold the reveal** (upload-69): NEVER show the hero in the opening — no wordmark/logo/name/answer in frame 1; hero gets a proper reveal later.
7. **Promise rule** (upload-70): never promise "link in the description" or "comment X and I'll DM you the link" unless true at post time; comment-to-DM NOT live.
8. **Scripts from his thoughts + Gate A** (upload-61/63): script first, short, from his thought; he marks changes; build only from the approved script.
9. **Feedback → skills + no-rebuild** (upload-72/73): every feedback updates the skills; delivered videos NOT rebuilt for minor feedback.
10. **Evidence-first** (upload-48): claim → proof shown on screen at the exact moment spoken. — §Evidence card, §B-roll.
11. **Build it before the video talks about it** (upload-57/58): real thing working + how-to doc first, then the video.
12. **NVIDIA rules** (upload-49): privacy SHOWN — face that must not appear = figure with BLURRED face; never just zoom a screenshot — rebuild its text as our own readable component; validate against official sources BEFORE the full build; every plot point gets a storytelling visual.
13. **Physical hero = real photo/press-render PNG** (upload-37), never drawn vector/emoji/SVG; code graphics for diagrams only. — §Imagery.
14. **DeepSeek v1** (2026-11-08): NEVER "The Wrapper Economy" name in a video; vary transitions (never same twice in a row); camera movement in every shot; visuals must LOOK like the thing; build proper visuals; sync exact, never before the voice; first 3 seconds a top-notch showstopper.
15. **Continuity + moving numbers** (v35–v39, 2026-11-10; extended v43–v50, 2026-11-11): videos >~90s need a continuity device (persistent nav/pipeline bar or recurring proof object); numbered chapter tags are a third option, same job, cheaper (v43–v47: "01 - THE SHARED LANGUAGE" … "07 - THE MENTAL MODEL"; 9 chapters in v46). A versus/system video also picks ONE framing device at Gate A that stays for the whole video (v43's fight frame, v44's two-zone layout, v46's palette flip). A number that changes over time is shown MOVING (ticking counter), never printed static; one continuous scale = one shot, zoom does the cutting, one solid stage. — §Numbers.
16. **Talking-head** — TWO dosages, pick per video at Gate A (v39 Nickson + v40 Varun Mayya, 2026-11-10): (a) persistent split — evidence top ~55% / host bottom ~45%, captions at the seam, big labels for punches, face-to-face closer with B-roll killed; (b) bookend host (v40) — host in split screen at the open and full-screen at the close only, the middle is pure evidence montage carried by VO; right when the middle is evidence-dense. — §Talking-head layout.
17. **House defaults (unchanged):** 9:16 1080×1920 30fps; Anton/Archivo Black hero; Inter 800 captions; −14 LUFS; no source/credit text on any frame (credits in description/publish pack only); originality — style/format/grammar only, never copy a reference creator's topic/title/hook/script.
18. **Narrator voice — Chatterbox default (PERMANENT, locked 2026-11-11 by Abhiram's pick):** the channel voice is Chatterbox TTS default (no reference clip, no cloning). No future build may drift from it. — §Voice.

## Voice — canonical narrator voice (PERMANENT, locked 2026-11-11)
The channel voice is a permanent preset, chosen by blind test and locked by Abhiram's pick. It is the same voice in every video.
- **Provider:** Chatterbox TTS (Resemble AI), MIT license, free/open-source, local, no API key, no per-character billing.
- **Model:** `ChatterboxTTS` (original, 500M, English). `ChatterboxTTS.from_pretrained(device="cpu")` in the sandbox; `device="cuda"` on his laptop (RTX 3050).
- **Voice:** default — `model.generate(TEXT)` with NO `audio_prompt_path`, NO reference clip, NO cloning. Abhiram will not provide a reference recording and will not clone his voice (his order, 2026-11-10).
- **How it was chosen:** blind test, Nov 11, 2026, same line in every voice, judged on phone speakers. Chatterbox default scored 17/20 (Human 5, Calm 3, Stable 4, Not robotic 5) — most human/expressive intonation, fastest pace (3.54 wps). It tied Chatterbox Turbo (17/20, brighter/higher pitch) and beat Chatterbox Multilingual (16/20, calmest but flattest). Kokoro am_michael scored 19/20 but Abhiram chose Chatterbox as the provider. Report: `~/workspace/content-creation/voice-test/REPORT.md`.
- **Settings:** default exaggeration/CFG. Do not change settings without his approval.
- **Output:** WAV 24 kHz mono (Chatterbox native). Final mix **−14 LUFS, true peak < −1.0 dBTP**.
- **Environment:** `~/chatterbox-env` (chatterbox-tts 0.1.7); weights cached in `~/.cache/huggingface`.
- **Rule:** no future build may use a different voice. Finished/scheduled videos are NOT rebuilt for a voice change (no-rebuild rule) — the 5-video batch built with Kokoro af_heart is re-voiced as a separate job because it was built before this voice was locked.

## Safe zones
Keep all text inside: top 220px, bottom 380px, left 60px, right 120px are reserved for platform UI. Captions sit at y ~1250-1450.

## Watermark (PERMANENT RULE, Abhiram's order 2026-11-10)
Every new video build from Nov 10, 2026 carries a small watermark so the videos cannot be reposted without credit. Text: `@thewrapper.economy`. Position: bottom-right, inside the safe zones, just above the bottom platform-UI reserve — right-aligned, about 40px from the right edge, about 30px tall, around y 1470–1530. Style: Inter 700, about 28–32px, white at 55–65% opacity, no background box, no border, no animation, never pulsing, never large. It sits on every frame including the first 3 seconds, never over a face, a hero object, or the captions (captions live at y 1250–1450). Clean and quiet, never creepy or intrusive. Finished videos are NOT rebuilt to add it (no-rebuild rule) — it applies to new builds only.

## Typography (Google Fonts, open license)
- Hero text/numbers: Anton (or Archivo Black), uppercase, 140-180px.
- Captions and body on-screen: Inter 800, 72-88px, line-height 1.05, max 2 lines.
- Status pills / data tags: JetBrains Mono 700, min 28px. No source/credit text on any frame — credits live in the publish pack only (see Evidence card).
- Always legible over footage: dark scrim gradient (40% black) or 6px dark stroke. Never place text on busy areas without one.
- Max 8 words on screen per moment except captions; one idea per screen.

## Color tokens
```css
:root{ --bg:#0B0D10; --text:#F5F5F2; --accent:#FFD400; --good:#3DDC97; --bad:#FF4D4D; --muted:#9AA0A6; }
```
One accent color per video. Accent = highlights, key numbers. The accent is NEVER a flood fill behind the active caption word (see Captions — the yellow flood box is banned).

## Backgrounds — static, minimal, solid (PERMANENT RULE, Abhiram's feedback 2026-11-10, voice note upload-77)
Every stage is a static solid: white, black, or one solid colour that fits the beat. NO moving/animated backgrounds — no ShaderBackground, no Pixelfx backdrop, no animated gradient, no particles, no drifting texture behind the content. The storyboard must stay very clear; the background never competes with the words. Camera movement lives on the photo/diagram layer (slow push-in/drift per the standing rule), never on the backdrop itself. A pattern interrupt is a solid-to-solid colour flip, not motion.
- **Open question (v41, v48–v50):** fully-rendered 3D worlds (Afterhour Theory's night city; the flounder reef; the demon-core table; the gold city) are not solid-colour stages, yet the world IS the content rather than a backdrop behind text. Whether such a world is exempt from this rule is STILL Abhiram's call — do not build an animated-world video until he decides. The same applies to AI video for temporal motion (v48–v50): banned by the standing rule until/unless he revisits it. Desktop wallpaper stages (v43/v47) are static but photographic, not solid — reference-only, not adopted.

## Captions
Word-synced from transcription timestamps. 2-4 words per chunk, uppercase optional, appears on the word's start time (lag under 80ms). Never cover the subject of the shot.

### Active-word highlight — speedy_devv grammar (PERMANENT RULE, Abhiram's feedback 2026-11-10, voice note upload-77)
The old treatment — the active word as black text on a solid #FFD400 flood box — looks dumb; never use it again. The active word is marked by BOLD + a restrained minimal selection-style box (thin corner-dotted outline, the v20/v23 grammar), on a clean solid stage. The ONE hero keyword per video may switch typeface to italic serif in the accent colour (own-style.md §5e). No heavy yellow flood, no full-box fill behind the active word. Word-sync stays — he likes the word-synced captions; only the highlight treatment changes.

## Highlight-text animation (the signature element)
Marker sweep behind key words/sentences on evidence cards and key lines. This is for evidence cards and key lines ONLY — never the caption active-word treatment (see Captions).
```html
<span class="hl"><i class="hl-bar"></i><b>up to $119B</b></span>
```
```css
.hl{position:relative;display:inline-block;color:#000}
.hl-bar{position:absolute;inset:-0.05em -0.12em;background:var(--accent);transform-origin:left center;transform:scaleX(0);z-index:-1}
```
Animate `.hl-bar` scaleX 0 to 1, 0.35s, power3.out, starting exactly when the VO says the first word of the phrase; hold at least 0.8s. Follow with a 1.0 to 1.12 zoom into the highlighted region. (Use the seekable GSAP timeline conventions from the HyperFrames/gsap skills.)

## Imagery — real image for the hero object (PERMANENT RULE, Abhiram's feedback 2026-11-09)
When a physical object is the hero of a shot, show a REAL image of it — a photo or an official press render as a PNG — never a code-drawn vector, emoji, or SVG stand-in. Code-rendered graphics are for diagrams (routes, charts, bars, count-ups), not for the object itself. A real image of the thing looks better than a drawn one.
- Evidence: midterms video S07 ("Since 2022, America has banned its best chips from China") used a code-drawn gold chip + red BANNED stamp. His verdict: the visual was good, but a real chip PNG there would have looked better.
- Apply at storyboard time: for every shot whose visual is an object (chip, phone, server, car, building…), the asset list must carry a real image of that object. If no real image exists publicly, say so in the storyboard notes and use the best available render — never silently substitute a drawn vector for the hero object.
- **Visual clarity at 360px (2026-11-11 refresh).** Never a lone small object in a frame: a single small object alone (a cup, a tire, a chip) is unreadable on a phone. Draw every comparison side by side in one shot. Small text inside UI cards, small gauges, and small tags do not count as showing a number; if a number matters it must be big enough to read at 360px or spoken by the VO. A metaphor must be drawn at a size the viewer can read (she-1's cup drawn too small; she-2's estrogen bubble does not look like a shield).

## B-roll — use the real evidence as B-roll (PERMANENT RULE, Abhiram's feedback 2026-11-10 04:36 IST, on #17/#18)
Every video that has real source material — benchmark tables, charts, screenshots, press images, official graphics — must SHOW that material as B-roll: full-screen or large, readable, held long enough to read, at the exact moment the VO talks about it. Never let a beat that owns a real image play out over a bare solid stage with only text. Rebuilding a chart's numbers as our own component is still the rule for screenshots (never just zoom a screenshot), but the rebuilt component IS the B-roll — the evidence must be on screen, not just in the script. The storyboard's per-beat visual must name the evidence asset it shows; a beat with a real image in `03-assets/evidence/` and no visual that uses it is a storyboard bug. #17/#18 underused theirs (Anthropic's benchmark tables, the AA index/cost charts) — he let them post as-is, no re-edit, and the rule applies to every build after them.

For new-model videos, B-roll must be proper launch images — from the announcement blog, X, and other launch sources (not just the benchmark tables) — shown at the exact moment the VO talks about them. (New-model video rule, Abhiram's direction 2026-11-10 04:42 IST; the four-part script checklist lives in raw-to-script.)

## Evidence card
Card with publisher name, date, cropped headline and the highlight. NO source/credit text on any frame (permanent rule — credits live in the publish pack only, never on frames; the manifest carries the licence + credit for every asset).
Enter: scale 0.92 to 1 + fade, 0.35s, power3.out, soft shadow. Hold 1.8-2.5s. Exit: 0.2s power2.in.
Status tags (PROPOSED / REPORTEDLY / AS OF DATE) as small pills near numbers when the claim carries a qualifier.

## Numbers
Hero number count-up 0.8-1.2s, ease power2.out, then a subtle scale punch (1.0 to 1.06 to 1.0). Always pair with a comparison label ("10x GIGA TEXAS").
- **A number that changes over time is shown MOVING.** A ticking counter is proof; a printed number is a claim (v37: the GitHub star count ticks 0 → 9.2k → 10.5k on screen while the VO talks — the viewer watches adoption happen). Whenever a number moves in real life (stars, price, votes, count), animate it live instead of printing it.
- **A moving counter as the argument (v49/v50, 2026-11-11):** the number that changes is not just proof, it IS the argument — a price ticking down live ($132.57 → $0.00) proves the paradox; a dose HUD ticking up (0 → 21 Sv) carries the dread. Build it in code (Remotion counter over a solid stage), never as AI video.
- **Countable visuals (she-2, she-3, v42, 2026-11-11 refresh).** Draw the count, never state it: a grid (1-in-12 as 12 figures, one lit), a dot field (34 vs 17 fibres as visible dots), an awake grid (16 of 896 cells lit). Ceilings: ~1-in-20 for a grid, ~40 dots for a field; above the ceiling, state the number and draw only the countable part. The awake grid is the strongest form: one glance teaches the mechanism, and a viewer could redraw it from memory.
- **The ticking scale (v42, 2026-11-11 refresh).** Open with the most surprising number counting up while the voice states the claim; motion makes scale feel real. **The honest timer (v42).** Prove a slow claim with a clock ticking in compressed time, printing timer + unit count + real total.
- **Diagrams drawn to scale (v44):** when a number is a size or a count, draw it to scale — the visual IS the number ("10,000 goroutines drawn to scale": a big teal block vs a tiny thread box).
- **Benchmark as the argument (v44):** a chart can debunk by showing a near-tie (Rust 13.5 ms vs Go 13.9 ms), not a victory lap. The chart IS the argument.
- **Verdict as a card (v43/v44/v45):** the conclusion is a scored checklist ("3 FOR 3"), a use-case decision table (Gaming / Editing / Laptops), or gauges + choice card (raw speed / reliability / maintainable). Compare, don't crown.
- **"Simplified layout" footnotes (v45):** every simplified diagram carries a small honesty footnote ("simplified layout"). Honesty as a design element.
- **Continuity device.** A video over ~90s needs one: a persistent nav/pipeline bar for system-explainers (v35's 5-node nav), a recurring proof object for news stories (v37's counter + returning repo card), or numbered chapter tags (v43–v47). Pick by the video's shape.

## Faceless AI explainer grammar (v43–v50, 2026-11-11; full record in own-style.md §19)

The @rick.theengineer system (v43–v47, 2–2.5 min explainers) and the one-world pole (v48–v50, 26–78s) teach these house-compliant devices. The reference creators' topics, titles, hooks, and scripts are never copied — mechanisms only.
- **One framing device per versus/system video, picked at Gate A, kept for the whole video:** a fight frame with health bars (v43), a fixed two-zone layout — diagram stage top ~55%, presenter + evidence card bottom ~45%, caption at the very bottom (v44), or a palette flip per act (v46: pink human world → black + green terminal world; one solid colour per argument, the flip IS the transition).
- **Mascot presenter, small and sidelined:** a recurring cartoon character bottom-left in nearly every shot, ~15–20% of frame height, one mostly-static pose, occasional reaction for jokes. Never speaks on camera. Our mascot must be our own (Rick Sanchez is copyrighted).
- **Real UI as the stage:** screen-recorded real app windows (Terminal, Activity Monitor, Xcode picker, Grok Bot browser) where the product IS the evidence. The terminal is both the stage and the evidence when the video is about a tool (v46).
- **The mechanism as a persistent numbered loop (v47):** for processes that cycle, keep the loop on screen (Scan → Break in → Copy → Repeat) with the current step highlighted.
- **Era as the stage (v47):** stage a history video inside the period's UI. House version: the UI is built in code (Remotion/HTML), not AI video.
- **Morph, not cut (v48):** one visible change per spoken clause, in order, in the same frame. House version: a code/3D diagram that mutates per beat (`MorphObject`), never AI video motion.
- **First-person POV staging (v49):** the camera is the viewer's hands. A live HUD (time, rate, gap, dose) carries the tension — the moving number is the stakes.
- **Timeline escalation (v50):** each beat worse than the last; the structure is a countdown (here, a price to $0.00). **The name/moral as the closer** (v49/v50): earn the title or state the paradox at the end, never in the hook. **Self-correcting hook** (v46): a hook may anthropomorphise or overstate if the video corrects it before the closer.
- **Pacing metric for layout-persistent videos:** measure visual swaps/min (~5–7 in the Rick set), not cuts/min — hard-cut counts mislead when content swaps inside one layout (2–6 cuts in 137–158s).
- **Conflicts, NOT adopted:** animated 3D worlds (v48–v50) and AI video for temporal motion vs the static-background / no-AI-video rules — still Abhiram's call (see Backgrounds note below); desktop wallpaper stages (v43/v47) vs the minimal-solid rule; all eight caption systems vs the locked Inter 800 system.

## Talking-head layout (only when Abhiram films himself — v39, Roberto Nickson; v40, Varun Mayya)
Two dosages — pick per video at Gate A, never by default. (a) Persistent split (v39): evidence on top (~55%), host on bottom (~45%), captions at the seam, in nearly every shot. (b) Bookend host (v40): host in split screen at the open only (shot 1, ~1s) and full-screen at the close; the ~66s middle is pure evidence montage (email, schematics, article screenshots) carried by VO — the right dosage when the middle is evidence-dense. Captions are small white mono caps, 2–4 words per chunk, at the seam — the selection-box highlight would fight the face, so it is NOT used here; emphasis is a big condensed-cap label instead. The closer kills the B-roll: full-screen host, face to face, for the last ~2s. A drawn caricature of a public figure must carry an "Illustration" label (v38); a private person's face is still blurred / never shown (permanent privacy rule). v40's caption style (large white bold with black rounded highlight, lower third) is recorded, NOT adopted — house captions stay Inter 800 word-synced + selection-box.

## Motion vocabulary
- Default cut: hard cut (about 70% of cuts). Max 2 other transition types per video (quick slide/whip 0.2s, zoom punch). **Vary transitions — never the same transition twice in a row** (DeepSeek v1, 2026-11-08).
- **Circular wipe at stage boundaries only (v42, Prince Gupta, 2026-11-11).** An iris/circular wipe is used when the stage itself changes (black to cream, cream to black). Never use it between beats on the same stage. Hard cuts for beats.
- **Camera movement in every shot** (DeepSeek v1): no parked camera, ever — at minimum a slow push-in/drift on the photo/diagram layer.
- **First 3 seconds a top-notch showstopper** (DeepSeek v1): the hook frame is the best-looking frame in the video, not a warm-up.
- Stills: push-in 1.00 to 1.08 over the shot. Video: crop to the subject, 105% scale, small drift.
- Cadence: new visual or motion at least every 2s; no shot over 3s without internal motion.
- Pattern interrupt at about 50%: background color flip, zoom punch or hit sound.

## Motion numbers (one tokens file, no inline numbers)
Put every value below in one tokens file (`04-design/tokens.css` / `style-spec.json`, or a `motion.js` equivalent in a HyperFrames build) and instruct the build agent: "use only these tokens, no inline numbers." A film whose numbers all come from one file moves like one thing. Frame maths at 30 fps: 1 frame ≈ 33 ms; a 400 ms move = 12 frames. State durations in frames as well as ms in the storyboard. (Source: Florence's Motion Lab method as written up in the dev.to piece — method extracted in our own words, no article prose copied. These numbers sit under the permanent rules: word-timed sync, real photo/PNG for hero objects, vary transitions, camera movement in every shot, 9:16 1080×1920 30fps, −14 LUFS, no invented facts.)

### Easing — cubic-beziers (name them, never "smooth" or "snappy")
| Name | cubic-bezier | Use for |
|---|---|---|
| ease-out-expo | 0.16, 1, 0.3, 1 | text and logo reveals |
| ease-out-quint | 0.22, 1, 0.36, 1 | premium entrances |
| ease-in-out-quart | 0.76, 0, 0.24, 1 | moves and camera pushes |
| ease-in-expo | 0.7, 0, 0.84, 0 | fast exits |
| ease-out-back | 0.34, 1.56, 0.64, 1 | a playful pop with overshoot |
Enter with ease-out, exit with ease-in. Exits are 40–50% shorter than entrances (400 ms in → 200 ms out). Linear easing ONLY for rotation, progress bars, and the phase of a loop — linear on a move is the fastest way to make a render look like a render. In Remotion these map to `Easing.bezier(...)` inside `interpolate()`; in GSAP/HyperFrames they are the easing names on the timeline. Same numbers, same feel, either renderer.

### Springs — one number, the damping ratio
Damping ratio = `damping / (2 × sqrt(stiffness × mass))` — ask for the ratio, not library-specific values. 1.0 never bounces; 0.7–0.85 premium; 0.4–0.6 playful; <0.3 cartoon. Position and size MAY bounce; opacity and color NEVER bounce. Tiny overshoot on UI, none on type. One spring personality per kind of object: small UI snaps, panels settle, the camera glides almost invisibly, headlines land hard and hold, mascots bounce on purpose. Springs must be closed-form functions of t (no simulation), so any frame can render on its own — Remotion native `spring()` / `Easing.spring()`; in GSAP, a seekable timeline the render seeks to `frame / fps`. Reference points: Remotion's default spring ≈ 0.5 damping ratio; react-spring's default ≈ 1.0.

### Durations and stagger (ms, and frames at 30 fps)
| What | Duration |
|---|---|
| UI feedback | 100–200 ms (3–6 frames) |
| UI moves | 200–500 ms (6–15 frames) |
| Hero reveals | 600–900 ms (18–27 frames) |
| Letters | 1 frame apart |
| Words | 60–120 ms apart (2–4 frames) |
| List items | 40–80 ms apart (1–2 frames) |
The next element starts when the previous one is 30–50% done — never wait for a full stop, never start everything at once.

### Hierarchy — one hero move per shot
One hero move per shot; everything else is secondary or ambient. Secondary moves travel 50–70% as far as the hero and start 100–200 ms later (3–6 frames). Ambient motion stays under 5% of the hero's travel, on a slow sine. Something new (a visual or a motion) every 2–4 s; no shot over 3 s without internal motion. The hook lands in the first 2 s. "Too busy" now means "more than one hero move" or "secondary travel above 70% / starting under 100 ms late".

### Holds — let the viewer read
On-screen text stays up at least **0.3 s per word + 0.5 s** (a two-word title needs 1.1 s). The hold is a floor — the VO timing decides the actual on-screen window; a display never appears before its word. Keep a slow 2% push going during the hold so the frame doesn't feel dead while people read.

### Beat grid — cut on the beat, change layout on the bar
Frames per beat = fps × 60 / BPM (at 120 BPM and 30 fps that's 15 frames). Compute EACH beat from time and round each one separately — adding a rounded number again and again drifts off the music. Cut on the beat; change the layout on the bar (every 4 beats). Sound hits land ONE frame AFTER their picture, never before — the picture leads, the sound follows.

### Accessibility — two hard numbers
Text at **4.5:1 contrast on every frame** (solid stages make this easy; the scrim/stroke rule covers text over photos). Never more than **3 flashes per second**. For phone size, push key poses **10–30% further** than feels right — verify readability at 360 px wide (see QA).

### Adjective → number translation (use in every brief)
| Adjective | Replace with |
|---|---|
| "premium" | materials roughness 0.38, clearcoat 0.35; ease-out-quint, no overshoot on text |
| "cool lighting" | key, fill and rim lights, each with a hex colour and an intensity |
| "modern camera" | fov 30, never parked, one push-in on ease-out-expo at 2.0 s |
| "snappy" | durations in frames + a spring damping ratio |
| "make it pop" | scale 1.0 → 1.08 → 1.0 over 6 frames, peak on the beat |
| "it drags" | cut each hold by one beat |
| "too busy" | one hero move, everything else 150 ms later at 60% of the travel |
If a brief, a storyboard note, or a fix request contains an adjective with no number attached, it is not ready to build. Send it back for numbers first.

### Bans (starter list — grows after every render; live list in `04-design/banned.md`)
Ban by name: centered title on a gradient; everything fading in at once; fade-and-slide-up on every element; centered-everything layouts; purple/blue gradients; glow/bloom/neon/lens flares; decorative particles; animated/moving backgrounds of any kind (ShaderBackground, Pixelfx backdrops, animated gradients, drifting textures); the black-on-#FFD400 flood box behind the active caption word; corner labels, frame borders; generic spinning turntables; text moving while it is being read; dead time. Plus our standing bans, which outrank this list: "The Wrapper Economy" as on-screen text; any source/credit text on a frame; code-drawn vectors/emoji/SVG standing in for a hero object; the same transition twice in a row; a parked camera. After every first render, look at what defaults the build used anyway and add them to the list.

### Sharpness (check before "done")
Text and UI on their own layer, drawn AFTER depth of field / any blur (never put a blur filter over a layer that carries text — blur the background layer only). Screens and textures captured at ≥ 1 texel per output pixel at the closest framing (2x+, 3x for close-ups). Grain ≤ .02; chromatic aberration ~.0025; max blur ~.006. PNG frames only, final encode crf ≤ 18 (16 by default, 14 for detailed 3D). Never put `will-change` on anything the camera scales (it rasterises once and stays blurry). Snap resting text to whole pixels, or render at 2x and scale down. Before "done": full-size closest shot + end card, crop text at 200%. Sharpness bar (internal, from the Motion Lab QA script — NOT an industry standard): sharpness score per text box (strongest edges ÷ text contrast) 0.50 or higher to pass, 0.60+ for big type.

## Design skills in this stack (added 2026-11-10 — see `videos/skill-adaptation/design-skills-2026-11-10/verification-notes.md`)
- **stageshow** (`custom-skills/stageshow/`): faux product-UI stills, bento grids, cursor demos — for product shots inside videos. Film with the Remotion chrome-headless-shell; system Chrome is policy-blocked.
- **impeccable** (`custom-skills/impeccable/`): deterministic detector as a QA gate for HTML/CSS artifacts (`scripts/impeccable detect <file>`); telemetry OFF. Its Inter-as-overused rule does NOT apply to video captions (Inter 800 is locked by Abhiram's rule).
- **dimensional-drawing** (`custom-skills/dimensional-drawing/`): Apple-style monochrome spec sheets as evidence/diagram beats; render with Playwright Firefox at 1800px. Motion companion in `motion/`.
- **emil-motion** (`custom-skills/emil-motion/`): the animation decision framework — ask "should it animate" before "how"; review fixes as Before/After/Why tables.
- **taste-dials** (`custom-skills/taste-dials/`): DESIGN_VARIANCE / MOTION_INTENSITY / VISUAL_DENSITY (baseline 8/6/4); never two beats share a layout; one dealt moment per video.
- **oil-directions** (`custom-skills/oil-directions/`): direction exploration — one north star, grey first, 3 direction cards when comparing, independent review, verify against the real render.
- **brand-identity** (`custom-skills/brand-identity/`): logo + type + palette as one mechanism, measured colour; the typography + colour-psychology skill for the meme page and channel identities.
- These skills ADAPT to the rules in this file — static solid backgrounds, the locked caption system, real photo/PNG for hero objects. They never override them.

## Sound
VO loud and clean; music about 20dB below VO and ducked a further 6dB under speech; soft whoosh on transitions, tick on count-ups, one impact on the hero number. Final integrated loudness -14 LUFS.

## Output
`04-design/style-spec.json` (fonts, sizes, colors, caption rules, motion durations, transitions, safe zones) and `04-design/tokens.css`.
