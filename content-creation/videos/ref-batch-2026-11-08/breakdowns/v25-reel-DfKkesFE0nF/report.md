# v25 — @Jesse Rurka: "and Meta's Muse?" (reel-DfKkesFE0nF)

- **Source:** Instagram reel https://www.instagram.com/reel/DfKkesFE0nF/ — @Jesse Rurka (jesserurka)
- **File:** `references/reel-DfKkesFE0nF.mp4` — 83.7 s, 1080×1920, 60 fps, VP9, 20 MB
- **Engagement (at fetch):** 1,218 likes, 21 comments
- **What it is:** an AI-mascot explainer comparing four always-on AI agents — Claude Duet, ChatGPT's Dots, Grok Bot, and Meta's Muse — by the one thing that actually differs between them: **what wakes them up**.
- **Breakdown folder:** `videos/ref-batch-2026-11-08/breakdowns/v25-reel-DfKkesFE0nF/`

## ⭐ Single biggest strength: STORYTELLING

The video is one clean thesis, argued in a story and then proved in a diagram. The hook asks "What's the actual difference between ChatGPT's dots, Grok Bot, and Meta's Muse?" (0.0–5.4 s), the thesis lands at 12.1 s — "The real difference is what wakes it up" — and everything after is evidence for that one sentence: a concrete morning story (14.3–45.9 s, Nicole wakes at 9:41 to find Duet has already drafted three replies, asked "Does this need you?", and shown her the $640 permit before paying), then a systematic four-way comparison of triggers (53.0–65.1 s: Duet runs on the clock, Dots wakes on events, Grok Bot's 50 bots wake each other, Muse wakes on calendar changes), then the payoff diagram at 70.8–83.7 s that restates the thesis as a picture — four mascots over four parallel wake-timelines — and closes on it: "Not the AI. It's what wakes it up." The mascots are the storytelling device: the same four characters open the video, act out every beat, and close it. Nothing in the 83 seconds is decoration; every scene is either the story, the mechanism, or the proof.

## How rea-video ran (read this first)

- **Run 1 (11:44–13:44 IST): silent death.** `decompose --lang en --no-stems --workers 1` ran ~2 h under extreme machine load (load avg up to 76, 22 parallel decomposes), exited 0 through a `tee` pipe — but the exit code was tee's, not rea-video's — and wrote **no output at all**: empty `shots/`, no `breakdown.json`, no report. No traceback, no error line.
- **Run 2 (13:46–15:07 IST): completed all 17 shots and the storyboard, then stalled in finalize.** It logged all 17 shots with deterministic labels/confidences and wrote `shots/` (230 files) and `storyboard.jpg` (14:49), then sat ~18 min in `finalize()`'s tail (after the storyboard write) burning CPU with no new files and no log output, and was killed by me at 15:07. Likely culprit from the source: `restyle_rendered()` in `packaging.py` seeks a 60 fps VP9 file frame-by-frame with `cv2.VideoCapture` for every text cue on rendered/screen shots — VP9 seeks are slow and the machine was loaded. **No `breakdown.json`, `report.md`, `report.html`, `stems/`, or `packaging/` came out of either run.**
- **What this report is built from instead (manual fallback, per the task):** the tool's real per-shot output (17 shot boundaries + deterministic labels/confidences from `decompose2.log`, the tool's own `shots/` sheets and `storyboard.jpg`), the tool's own audio module run standalone (`manual/audio_analysis.json`: BPM, key, voice/music ratios, SFX), Whisper-tiny transcription with word timings (`manual/transcript_tiny.json`, cross-checked word-for-word against the on-screen karaoke captions — tiny's mishearings "Cloud Duet / Chatchipiti / Grockbot / clouds $20 plan" are corrected to Claude Duet / ChatGPT / Grok Bot / Claude's $20 plan from the visible captions and UI), 84 frames at 1 fps viewed directly, and pixel measurements of the caption type from the frames. **Shot labels below are the tool's deterministic labels; where I disagree with a label I say so and give the evidence.** `breakdown.json` in this folder is hand-built in the tool's schema shape from those sources and is marked `"manual_fallback": true` — it is not a rea-video output file.

## Structure / arc (seconds)

| Time | Beat | What happens |
|---|---|---|
| 0.0–5.4 | **Hook — the question** | Dark stage, spotlight. Four mascots idle/bob. Caption builds word by word: "What's the actual difference between ChatGPT's dots, Grok Bot, and Meta's Muse?" Dots enlarges when named. |
| 5.8–12.0 | **Reframe — "built the same way"** | Stacked 3D UI cards fly in: "Under the hood, they're built the same way. Each one is a chat model like the one you already use, with its own computer and an alarm clock." |
| 12.1–14.0 | **Thesis** | "The real difference is what wakes it up." |
| 14.3–29.6 | **Story, part 1 — the morning** | Rack-focus to a giant blurred clock "Monday, October 19, 9:40" → 9:41. "Imagine you wake up and Claude Duet has already messaged you. Three things need you today, and the replies are drafted." Duet's message card: "Morning, Nicole! … 1. Chicago location: health permit needs your OK and $640 … 2. Hiring: Jenn's other offer expires at 6pm … 3. Northfield: they redlined the $410K renewal and want Net 60." |
| 29.6–45.9 | **Story, part 2 — the mechanism** | "It did that on its own computer in the cloud, so your phone could stay off — but it wasn't awake all night. The model only runs when something wakes it. That's called a trigger." Clock trigger ("every weekday at 9") vs event trigger ("a new message in Slack"). "It wakes, reads what changed in your inbox and calendar, and asks one question: Does this need you? If not, it goes back to sleep without a word. If it does, it drafts the work, and before it sends, pays, or deletes anything, it shows you exactly what it's about to do." Approval card: "$640.00 County health permit — Approve / Not now — Expires in 8 min." |
| 46.1–52.6 | **The catch — cost** | "But every check uses up your plan. That's why Duet only checks every few hours, so something urgent can land right after a check and wait." Usage-limits dashboard + wake/sleep timeline graph. |
| 53.0–65.1 | **The comparison — four triggers** | "So here's what wakes each one. Duet runs on the clock. Dots also wakes on events and can set its own next alarm. Grok Bot lets you run up to about 50 bots that can wake each other up, and Muse lives in WhatsApp too, and wakes when your calendar changes." Dots as "Alfred" (GPT-6 Astra); grid of ~50 bot icons; WhatsApp vs Muse-app chat cards. |
| 65.5–74.5 | **The comparison — price** | "Muse is free to start. Duet comes with Claude's $20 plan by waitlist in the US. Grok Bot with X's $30 Premium, and Dots with ChatGPT Pro, from $100." Pricing cards carousel: Pro $17 / Max $100, "$20 if billed monthly", "Join the waitlist". Source line on screen: "claude.com/pricing · claude.com/product/claude-duet". |
| 75.0–83.7 | **Payoff + CTA** | "So what's the actual difference? Not the AI. It's what wakes it up." Four mascots over four parallel wake-timeline strips (Dots' strip glows lime). "Send this to the friend still trying to pick one, and follow if you want AI to finally make sense." Instagram profile `jesserurka` + DM to Ethan with the Send button. |

Full narration (Whisper-tiny, corrected against on-screen captions — 308 words, ~82 s of speech, ~221 wpm): "What's the actual difference between Claude Duet, ChatGPT's Dots, Grok Bot, and Meta's Muse? Under the hood, they're built the same way. Each one is a chat model like the one you already use, with its own computer and an alarm clock. The real difference is what wakes it up. Imagine you wake up and Claude Duet has already messaged you. Three things need you today, and the replies are drafted. It did that on its own computer in the cloud, so your phone could stay off, but it wasn't awake all night. The model only runs when something wakes it. That's called a trigger. A clock, like every weekday at nine, or an event, like a new message in Slack. It wakes, reads what changed in your inbox and calendar, and asks one question. Does this need you? If not, it goes back to sleep without a word. If it does, it drafts the work, and before it sends, pays, or deletes anything, it shows you exactly what it's about to do. But every check uses up your plan. That's why Duet only checks every few hours, so something urgent can land right after a check and wait. So here's what wakes each one. Duet runs on the clock. Dots also wakes on events and can set its own next alarm. Grok Bot lets you run up to about 50 bots that can wake each other up, and Muse lives in WhatsApp too, and wakes when your calendar changes. Muse is free to start. Duet comes with Claude's $20 plan by waitlist in the US. Grok Bot with X's $30 Premium, and Dots with ChatGPT Pro, from $100. So what's the actual difference? Not the AI. It's what wakes it up. Send this to the friend still trying to pick one, and follow if you want AI to finally make sense."

## The mascot / character system (the core of this video)

Four mascots, one per agent — the characters **are** the explanation:

| Mascot | Agent | Look |
|---|---|---|
| White app-icon tile, orange/red scribble | **Claude Duet** | Claude-orange scribble; appears as the avatar on Duet's message cards and on the $20 pricing chip |
| Yellow triangle, round glasses, black bow tie | **ChatGPT Dots** | Cheerful, slightly smug; enlarges in the hook when named; "Alfred" in the Dots UI |
| Glossy black sphere, two white oval eyes | **Grok Bot** | Minimal, heavy, black; matches xAI's black aesthetic |
| White fluffy hooded ghost, tiny smile | **Meta's Muse** | Soft, friendly, Casper-like; appears on the Muse app/WhatsApp cards |

How the system is used (observed in the frames):

1. **The cast row.** The four mascots stand in a row on the dark stage for the hook (0–10 s) and the payoff (70.8–83.7 s). The video opens and closes on the same cast shot — the characters are the brand of the video.
2. **The mini row above the UI.** In most scenes a small mascot row sits above the floating UI cards, each mascot with a tiny trigger icon beneath it (clock, Slack mark, calendar). It works as a legend: you always know which of the four you're looking at.
3. **The active mascot leaves the row.** When an agent is the subject, its mascot disappears from the mini row and appears *inside* the UI as that agent's avatar — Dots is missing from the row at ~58 s and shows up as "Alfred" in the Dots schedule card; the Claude tile is missing from the row at ~69 s and sits on the $20 pricing chip. The other three stay dimmed in the row. This is the cleanest "who is talking" signal in the video.
4. **The trigger is the mascot's attribute.** The comparison isn't "which AI is smarter" — it's "what wakes each one up", and the video draws that as a property of the character: Duet = clock, Dots = Slack event + self-set alarm, Grok Bot = other bots, Muse = calendar change.
5. **The payoff diagram.** Shot 17 lines all four mascots above four parallel wake-timeline strips; Dots' strip glows lime while the others sit grey. The thesis becomes a picture you can read in one second.
6. **Mascots never speak and never leave the stage.** They idle, bob, get spotlighted, and react (Dots puffs up when named). All exposition is voice + captions + UI cards; the characters carry identity and emotion, not information.

Build rule to steal: **give each thing you compare a persistent character, keep the cast visible as a legend in every scene, and move the active character into the evidence when it's their turn.** The comparison then needs no labels — the audience tracks it by character.

## Shot list (tool's deterministic labels — 17 shots, 83.73 s)

Tool confidence is low throughout (33–58% except shot 9) — these are the tool's best guesses on stylised 3D/UI imagery, not strong verdicts. My review is in the right-hand column.

| # | Time | Dur | Tool label (conf) | What is on screen | My review |
|---|---|---|---|---|---|
| 1 | 0.00–10.32 | 10.3 s | cg_3d (33%) | Hook. Four mascots on the dark stage; caption builds. Slow push-in. | Agree: 3D render. Geometry stable, characters consistent, no flicker/deformation. |
| 2 | 10.32–11.12 | 0.8 s | screen_capture (45%) | Flash transition — stacked chat windows fly in. | **Over-segmentation**: a transition flash, not a real scene. Merge into shot 3. |
| 3 | 11.12–13.98 | 2.9 s | screen_capture (47%) | "Each one is a chat model … with its own computer" — stacked UI cards. | Label is the tool's bucket for flat UI. I judge these **designed mockups animated in 3D**, not screen recordings (see below). |
| 4 | 13.98–14.62 | 0.6 s | cg_3d (58%) | Rack-focus blur transition to the clock. | **Over-segmentation**: a blur transition. Merge into shot 5. |
| 5 | 14.62–19.62 | 5.0 s | cg_3d (49%) | "Imagine you wake up" — giant blurred clock 9:40 → 9:41, laptop. | Agree: 3D stage + DOF. |
| 6 | 19.62–29.62 | 10.0 s | screen_capture (46%) | Duet's message, the three things, replies drafted. | Same mockup-vs-capture note as shot 3. |
| 7 | 29.62–32.20 | 2.6 s | cg_3d (49%) | Trigger intro; Grok Bot morning-briefing card + Slack list. | Agree. |
| 8 | 32.20–45.90 | 13.7 s | screen_capture (46%) | Trigger mechanics; inbox/calendar; "Does this need you?"; $640 approval card. | Same mockup-vs-capture note. Longest take in the video. |
| 9 | 45.90–52.65 | 6.8 s | code_render (81%) | Usage-limits dashboard + wake/sleep timeline graph. | Agree — flat vector UI + graph; the tool's most confident call, and the one flat-graphic scene. |
| 10 | 52.65–59.62 | 7.0 s | screen_capture (40%) | "Duet runs on the clock"; Dots/Alfred Slack wake; GPT-6 Astra. | Same mockup-vs-capture note. |
| 11 | 59.62–60.05 | 0.4 s | code_render (41%) | Flash into the 50-bot grid. | **Over-segmentation**: a flash. Merge into shot 12. |
| 12 | 60.05–62.58 | 2.5 s | screen_capture (34%) | "Up to about 50 bots that can wake each other" — grid of ~50 bot icons. | Same mockup-vs-capture note. |
| 13 | 62.58–65.25 | 2.7 s | screen_capture (52%) | Muse in WhatsApp vs Muse app, side by side. | Same mockup-vs-capture note. |
| 14 | 65.25–67.53 | 2.3 s | cg_3d (35%) | "Muse is free to start" — subscriptions page. | Agree (3D stage framing around a UI card). |
| 15 | 67.53–69.65 | 2.1 s | code_render (58%) | Pricing cards: Pro $17 / Max $100, "$20 if billed monthly". | Flat pricing cards; code_render/motion-graphics is fair. |
| 16 | 69.65–70.82 | 1.2 s | screen_capture (41%) | "Grok Bot with X's $30 Premium" card. | Same mockup-vs-capture note. |
| 17 | 70.82–83.73 | 12.9 s | screen_capture (40%) | Payoff timeline diagram + CTA (profile `jesserurka`, DM to Ethan, Send). | Same mockup-vs-capture note. Longest single idea in the video. |

**Real edit pace (correcting for over-segmentation):** merging the three flash/blur transitions (shots 2, 4, 11) into their neighbours gives **14 real scenes**, average **~6.0 s** per scene, **~10 cuts/min**. Raw tool count is 17 shots / 12.2 cuts/min, average 4.9 s. Either way this is a **slow, deliberate pace** — the video breathes; the longest takes (13.7 s, 12.9 s, 10.3 s, 10.0 s) carry the story beats, and the short shots are transitions, not content cuts.

**Production mix by duration (tool labels):** screen_capture 53.6 s (64.0%) + cg_3d 20.8 s (24.9%) + code_render 9.3 s (11.1%). Weighted tool confidence ≈ 0.46.

## Verdict: how it was made (my judgement, labelled as such)

**3D render + designed UI mockups animated in 3D + flat motion graphics. Not live action, not AI video (my judgement — the tool's labels point the same way but at low confidence).**

Evidence for 3D render (mascot stage): the same four characters hold perfect geometry for 10+ seconds of continuous motion; no flicker, no deformation, no morphing between frames; soft studio spotlight + floor reflections are consistent; the camera push-ins and rack-focus blurs behave like a 3D camera, not a video effect. Cartoon/3D looks alone prove nothing — but stability + consistency + clean DOF do, and the tool agrees (cg_3d on the stage shots).

Evidence the UI is **mockups, not screen recordings** (my disagreement with the tool's `screen_capture` label, 34–52% confidence): the "screens" float and rotate in 3D perspective with depth-of-field blur no screen recording has; the same grey 3D laptop/computer model is reused under different agents' cards; the UI contains fictional products ("GPT-6 Astra", "Claude Opus 5.5", agent "Alfred"); and the video itself disclaims the UI three times in small grey text — "Routine and Slack message illustrative", "Slack wake and self-set alarm illustrative", "Calendar change illustrative; message from Meta's launch video", "Email rows and county form illustrative". A real screen recording would not need "illustrative" disclaimers. The tool's `screen_capture` label is its bucket for "flat UI imagery"; the honest label is **motion-graphics mockups (Figma-style UI rebuilt and animated in 3D/After Effects)**. The one exception I accept as code-rendered is shot 9's flat usage-limits graph (tool: code_render 81%).

Evidence against AI video: no temporal flicker, no warping text (the tiny UI text stays legible and stable — AI video still garbles small text), no character drift. **To confirm:** the creator's own tooling (Blender vs Cinema 4D vs After Effects) is not stated anywhere in the video; and AI-vs-3D on a platform download is formally undecidable from pixels alone because recompression wipes noise evidence. My call is judgement from stability/consistency, not a measurement.

Real material used: the Meta/Claude/X/Slack/WhatsApp brand marks and the claude.com pricing reference are real brands, drawn as vector mockups — no photographic B-roll, no stock footage, no film clips. The server-room shot (~26 s, inside shot 6's span in the 1 fps frames) is a dark 3D corridor, not stock.

## Typography & captions (measured from frames)

**Caption system (the overlay layer — measure this, it's the most copyable thing in the video):**

- **Karaoke word-by-word.** One caption per spoken phrase (1–2 lines), each word lighting up exactly as spoken. Base words are mid-grey; the **active word is white bold**; **keyword words are lime-green bold with an underline** (e.g. `dots,`, `Muse?`, `alarm`, `wakes`, `trigger`, `shows`, `plan`, `clock.`, `WhatsApp`, `waitlist`, `free`). Verified against Whisper word timings: "dots," is spoken 2.9–3.7 s and is lime in the frame at 3 s.
- **Size (measured by pixel thresholding the caption band in 6 frames):** cap height 52–62 px at 1080×1920 → **2.7–3.2% of frame height**; font size ≈ 78–84 px → **~4.1–4.4% of frame height**; line height ≈ 66 px (3.4%). Underline ≈ 6 px thick at 1080.
- **Placement:** centred, **first line top ≈ 17% of frame height** (≈ 330 px at 1920); two-line captions span ≈ 17–25%. Max ~6 words per line, ~2 lines, ~12 words per caption.
- **Style:** geometric/grotesque sans (Inter/SF-like), medium weight for base words, bold for the active/keyword words. **No pill background, no outline, no drop shadow** — the text sits directly on the near-black stage.
- **Colours (sampled from frames):** stage background near-black `#090A0E`; base caption grey ≈ `#A2A4A5`; active word white `#FFFFFF`; keyword lime ≈ `#BCFA35` (chartreuse — sampled from compressed frames, treat as approximate); UI cards white/light-grey with black text; Claude orange, Dots yellow, Grok black, Muse white.
- **Timing:** phrases last 1.5–3.5 s; the caption changes on phrase boundaries, which are also the cut points. The caption is the edit's metronome, not the music.

**In-picture text (not overlay — it IS the picture):** all the UI mockup text (message bodies, schedule cards, pricing, "Monday, October 19, 9:40") is system-sans at small sizes inside the cards; the giant clock "9:40" is the only oversized in-picture type. Disclaimers ("…illustrative", "claude.com/pricing · claude.com/product/claude-duet") sit bottom-left in small grey type. Per the skill rule, none of this counts as an overlay layer.

## B-roll / assets

- **No photographic B-roll.** Everything is built: 3D mascots + 3D stage, 3D laptop/computer, flat UI mockup cards, flat pricing cards, bot-icon grid.
- **Rebuildable in code:** the usage-limits graph (shot 9), the pricing cards (shot 15), the payoff timeline diagram (shot 17), the 50-bot grid (shot 12) — all flat vector layouts.
- **Needs 3D:** the four mascots, the stage, the laptop. In our pipeline these are the Blender/Remotion-3D pieces; the mascots must be modelled once and reused (that reuse is the whole point — the characters are the brand).
- **Real brand assets needed as files:** Meta AI / Claude / ChatGPT / Grok / X / Slack / WhatsApp marks (drawn as vector in the video, not photos).

## Cut pacing & transitions

- 14 real scenes, ~10 cuts/min, average scene ~6.0 s (raw tool: 17 shots, 12.2 cuts/min, 4.9 s avg).
- Cuts land on **phrase boundaries**, not on music beats (tool: `beat_synced_edit: false`; the music is effectively beatless).
- Transitions: mostly hard cuts; two rack-focus/blur transitions (into the clock ~14 s; into the pricing blur ~67–70 s); within shots, continuous motion — slow push-ins, cards sliding/stacking in 3D, the 50-bot grid popping in. **Camera movement in every shot** (slow push or drift) — nothing is a static hold.
- The video never rushes: the three longest takes (13.7 s, 12.9 s, 10.3 s) are the mechanism, the payoff, and the hook.

## Audio / voice / music / SFX

From the tool's own audio module, run standalone (`manual/audio_analysis.json`):

- **Voice: present, male narrator, 62.1% of runtime.** f0 median 164.6 Hz, speech style (not sung). Narration runs 1.5–82.0 s in 18 segments with short gaps; 308 words, ~221 wpm (rapid-fire delivery). RMS −16.8 dBFS, peak −0.7 dBFS, silence ratio 0.001 (never truly silent while the voice runs).
- **Music: present, 64.5% of runtime. Ambient pad, 79.5 BPM** (alternatives 39.8/159.0), **C major** (confidence 0.823), beat strength 0.048 — effectively beatless, no drums. Starts 4.5 s, ends 74.5 s; section changes at 7.5 s, 56.0 s, 75.5 s. **The outro (75.5–83.7 s, payoff + CTA) is dry voice over near-silence** — the music drops out so the thesis and the CTA land clean. Music source (library vs AI-generated): **to confirm** — the tool's sound-source classifier never ran because finalize stalled.
- **SFX: minimal. The tool detected 2 low-confidence events** (a "hit" at 0.48 s, a "ding" at 54.4 s) via its voice-gap method, which under-detects. Honest count: **~2 detectable, effectively SFX-free** — the caption word-lights and card slides have no distinct sound effects; the "pops" are visual only. If you rebuild it, do not add SFX per word; the restraint is part of the calm.
- **Mix:** voice forward, music bed low under narration, music out for the last 8 seconds.

## Colour grade

- Cool, dark, near-black stage (`#090A0E`) with a soft top spotlight pool and floor reflections; desaturated everywhere except the lime accent and the four mascot colours.
- UI cards are bright white/light-grey — maximum contrast against the stage, so the eye goes to the evidence, not the background.
- Pricing section is the brightest stretch (white cards fill the frame); the payoff returns to black with the lime timeline glow.
- No warm/cool shift by section; the grade is one consistent dark stage throughout. Saturation lives only in the mascots, the lime keyword, and the bot grid.

## Build rules (to remake this in our style)

1. **One thesis sentence, stated at ~12 s, demonstrated for 60 s, restated as a diagram at ~75 s.** Write the thesis first; everything else is evidence for it.
2. **Cast of persistent characters (one per thing compared).** Model once, reuse everywhere; mini legend row above the evidence in every scene; active character moves into the evidence; payoff = all characters over one diagram.
3. **Captions:** karaoke word-by-word, top-centre, first line at 17% of frame height; ~80 px font at 1080×1920 (cap height ~2.9% of height); base words grey, active word white bold, keyword lime bold + ~6 px underline; max 2 lines / ~12 words; no pill, no outline, no shadow; caption changes on phrase boundaries.
4. **Pacing:** ~10 cuts/min, ~6 s average scene; longest takes on the story and the payoff; cuts on phrase boundaries, not beats.
5. **Visuals:** dark stage, spotlight, floating 3D UI cards in perspective (never flat full-screen screenshots); slow push-in on every shot; rack-focus blur for the two big transitions; disclaimers in small grey bottom-left type wherever UI is illustrative.
6. **Audio:** single narrator ~221 wpm; beatless ambient pad ~80 BPM, C major, low under voice, **out for the final ~8 s**; essentially no SFX.
7. **Proof over decoration:** every number on screen is a real claim with a source line where it matters ($640 permit, $17/$100/$20/$30, "from $100", claude.com/pricing) — and every invented UI is labelled "illustrative".

## Uncertainty (stated plainly)

- UI mockups vs screen recordings: I judge mockups (evidence above); the tool says `screen_capture` at 34–52%. Low confidence either way; the build rule is the same (rebuild the UI, don't screen-record it).
- Mascots 3D vs AI video: I judge 3D render (stability/consistency); formally undecidable from a recompressed platform download. Tool says `cg_3d` at 33–58%.
- Exact lime hex (≈ `#BCFA35`) is sampled from compressed frames — treat as approximate; to confirm from a clean frame.
- Music source (stock library vs AI-generated): to confirm — the classifier never ran.
- SFX count: 2 detected with low confidence; the true count of designed SFX (if any are buried under the pad) is to confirm by listening, not by this analysis.

## Files in this folder

- `report.md` (this file), `report.html`, `breakdown.json` (hand-built, `manual_fallback: true`)
- `storyboard.jpg` — the tool's own storyboard (17 shots, tool labels/confidences)
- `shots/` — 230 files from rea-video run 2: per-shot sheets, element crops, first/last frames
- `stems/original.wav` — original soundtrack (run 2 used `--no-stems`, so only the original exists)
- `packaging/timeline.json`, `packaging/overlays.ass` — caption timeline rebuilt from the Whisper word timings (phrase-level)
- `manual/` — working evidence: 84 frames at 1 fps, contact sheets, Whisper-tiny transcript + word timings, audio forensics, cut/type measurements, both decompose logs
- `decompose.log`, `decompose2.log` — run 1 (silent death) and run 2 (17 shots, stalled in finalize) logs
