# Breakdown — v12: "How Is This Candy Still ₹1?" (reel-Dd1bjwMPiQH)

**Source:** `content-creation/references/reel-Dd1bjwMPiQH.mp4` — Instagram reel, 85.0 s, 720×1280, 30 fps, posted 28/09/2026, **72,141 likes, 164 comments**. Account: **Indian Finance Academy**.

**What it is (one line):** A 2D illustrated shrinkflation explainer set in a kirana shop — why a ₹1 candy can stay ₹1 for 25 years while everything else gets expensive.

## ⭐ SINGLE BIGGEST STRENGTH: STORYTELLING

The video turns a dry economics concept into a tight three-act causal chain with a hidden third option as the twist — and it *proves* every step with a concrete visual instead of asserting it:

- **0–5 s — paradox hook:** "Ever wondered why a candy that cost ₹1 when you were a child can still cost ₹1?" over a June 2001 calendar and the same candy jars. Nostalgia + an impossible-sounding fact in the first sentence.
- **17–22 s — the math makes the dilemma real:** a balance scale tips as the narration works out that a 10% cost rise makes the "mathematically correct new price ₹1.10" — a number the viewer can check in their head.
- **32–35 s — the trap closes:** sugar, milk and wrapper each get a "+10%" weight dropped on them, and the choice is forced: keep ₹1 or double to ₹2.
- **52–55 s — the twist:** "So *instead of doubling* the candy, manufacturers start *squeezing* the candy inward" — a press machine literally crushes the candy while the jar keeps its ₹1 sticker. The word "shrinkflation" only arrives *after* the viewer has already seen the mechanism.
- **61–64 s — the proof:** a biscuit pack's digital readout flips **100 g → 75 g** under a huge teal **SHRINKFLATION** title; then the chocolate factory shows the filling gauge dropping **4.8 g → 4.4 g**.
- **78–81 s — the payoff line:** "All in the pursuit of preserving the magical price tag of 1 Rupee" — back in the same shop from the opening shot, a hand picks up the candy for one coin. The story ends where it started.

The signature device is the **countdown**: at 10 s a giant stopwatch promises "70 SECONDS", then shrinks to a small stopwatch HUD in the top-left corner ticking 70 → 1 for the rest of the video. The promise is made, shown, and kept on screen — that ticking clock is what makes an 85-second economics lesson feel like a race instead of a lecture.

## Method — READ THIS FIRST (manual fallback)

**rea-video did NOT complete.** Attempt 1 (previous worker, before the restart) left only an empty `shots/` folder. Attempt 2 (this run, `decompose … --lang en --no-stems --workers 1`) was killed by a 1500 s timeout with zero output. Attempt 3 (same command, no timeout, log to `decompose.log`) detected **9 shots** and then stalled in shot-forensics for 35+ minutes: 12 sibling rea-video decomposes were running at once on a 4-core / 7.7 GB machine (load average 50–75), and this run got ~8% CPU. It is still running in the background (PID 8680 at time of writing) in case it finishes later — but nothing in this report depends on it.

**What was done instead:** 85 frames extracted at 1 fps and **all 85 viewed**; full caption track read off the frames (the captions *are* the narration, so the script below is a direct read, not a guess); audio forensics with a small numpy script on `stems/original.wav` (onset-envelope BPM, chroma/key, transient peaks, per-10 s RMS). Whisper-small died silently under the same CPU starvation, but **Whisper-tiny completed late and confirmed the caption-derived script almost word for word** (full transcript with word timings in `transcript.txt`; segment timings in `packaging/timeline.json`). One correction it forced: the narration says "while almost **everything else** has become more expensive?" and "instead of doubling **the price of** the candy". Note Whisper mishears "ten-paise" as "10%" and "₹1.10" as "one rupee 10%" — the on-screen captions are authoritative for those. Every number below says how it was obtained; anything unmeasured is marked **to confirm**.

## Verdict — 2D vector illustration animation (code/template render), 100%

| Label | Share | Confidence |
|---|---|---|
| 2D illustration / code-template render | 100% (85.0 s) | **0.85** |
| Live action | 0% | — |
| 3D render | 0% | — |
| AI video | 0% | — |
| Still + pan/zoom | 0% | — |

**Evidence it is drawn, not filmed and not AI video:** geometry is perfectly stable across all 85 s — the same two candy jars, the same shopkeeper hand with the red-yellow kalava thread, the same June 2026 calendar reappear in shot after shot with zero drift; hands are anatomically consistent in every frame (no extra fingers, no melting); all on-screen text renders perfectly (calendars, "SHRINKFLATION", "BISCUITS", "4.8 g"); no flicker, no deformation, no morphing between frames. **Exact authoring tool — to confirm:** most likely After Effects + Illustrator assets (the standard pipeline for this style); stated as judgement, not fact.

## Structure / arc (seconds)

| Time | Beat | What happens on screen |
|---|---|---|
| 0–5 | **Hook** | Candy jars close-up; June 2001 calendar; a ₹1 coin and a candy on the counter. "Ever wondered why a candy that cost ₹1 when you were a child can still cost ₹1?" |
| 5–10 | **Stakes** | June 2026 calendar; ₹1 coin stacks grow tall; chai glass, milk packet. "today, while almost [everything has] become more expensive?" |
| 10–12.5 | **Promise** | Giant stopwatch fills the frame: "70 SECONDS". "We'll answer that in just 70 seconds." |
| 12.5–29.5 | **Math** | Balance scale: cost +10% → correct price ₹1.10. Close-up of the scale pan holding a 10-paise coin and a ₹1 coin. "But ₹1.10 is a terrible retail price: it needs ten-paise change that is barely used." Countdown HUD appears top-left ~14 s. |
| 29.5–41 | **Dilemma** | Factory conveyor; price stickers ₹1 → ₹1.10 → ₹2; sugar sack, milk can, wrapper roll each get a "+10%" weight. "The next practical sticker price is ₹2… choose between keeping the price at ₹1… or doubling it to ₹2." |
| 41–49.5 | **One coin, one candy** | Back at the shop: ₹2 jar vs ₹1 jar, a single coin on the counter, a finger tapping the coin. "But doubling the price can kill the very reason the candy sells so easily: one coin, one candy, no calculation." |
| 49.5–59.5 | **Turn** | Press machine with a big wheel squeezes the candy inward; the jar keeps its ₹1 sticker. "So instead of doubling the candy, manufacturers start squeezing the candy inward. This is a form of shrinkflation…" |
| 59.5–75 | **Evidence** | Biscuit pack: readout flips 100 g → 75 g under the SHRINKFLATION title. Chocolate factory: milk/sugar/chocolate valves, filling gauge 4.8 g → 4.4 g, "-0.4 g" tag. "The recipe gets cheaper. The filling gets thinner. A fraction of a gram disappears. The wrapper gets lighter. Production and transport get tightened wherever possible." |
| 75–85 | **Payoff + end card** | Boxes on a conveyor; return to the shop; a hand picks up the candy for one coin. "All in the pursuit of preserving the magical price tag of 1 Rupee." Fade to the Indian Finance Academy shield logo (~82–85 s). |

## Full script (reconstructed from the on-screen captions)

> Ever wondered why a candy that cost ₹1 when you were a child can still cost ₹1 today, while almost everything else has become more expensive? We'll answer that in just 70 seconds. Let's say that making the candy becomes 10% more expensive, the mathematically correct new price is ₹1.10. But ₹1.10 is a terrible retail price: it needs ten-paise change that is barely used. The next practical sticker price is ₹2. So a 10% rise in cost can force the company to choose between keeping the price at ₹1... or doubling it to ₹2. But doubling the price can kill the very reason the candy sells so easily: one coin, one candy, no calculation. So instead of doubling the price of the candy, manufacturers start squeezing the candy inward. This is a form of shrinkflation, where instead of increasing the price, the company reduces how much product you receive for that price. The recipe gets cheaper. The filling gets thinner. A fraction of a gram disappears. The wrapper gets lighter. Production and transport get tightened wherever possible. All in the pursuit of preserving the magical price tag of 1 Rupee.

~200 words over 0–80.2 s of narration ≈ **150 wpm** (narration ends 80.2 s; the end card 80–85 s is silent). Word-level timings in `transcript.txt`. The caption text is a direct read (50 lines, full list in `packaging/timeline.json`, timings ±1 s from 1 fps sampling; Whisper segment timings are the precise ones).

## Typography

- **Captions:** bold white sans (rounded geometric, Poppins/Montserrat-Bold look), centred, bottom of frame (~90% height). Cap-height ≈ 30 px on 1280 ≈ **2.3% of frame height**; line height ≈ 40 px ≈ **3.1%**. One line at a time, max ~30 characters. **One keyword per line is highlighted yellow** (e.g. "wondered", "child", "still", "₹1.10", "terrible", "doubling", "shrinkflation", "1 Rupee") — this is keyword emphasis, not karaoke word-tracking: the whole line is visible at once and only the emphasis word is yellow. No pill background, no outline, slight drop shadow. Lines appear hard-in with the spoken phrase and stay up 1–3 s.
- **In-picture graphic text (this text IS the picture, not an overlay layer):** "SHRINKFLATION" teal caps ≈ 60 px (**4.7%**); "70 SECONDS" stopwatch numerals ≈ 90 px (**7%**); pink/magenta starburst price stickers ₹1 / ₹1.10 / ₹2 ≈ 50 px (**3.9%**); green 7-segment digital readouts "100 g" / "75 g" / "4.8 g" / "4.4 g"; "SUGAR" / "MILK" / "CHOCOLATE" machine labels; "JUNE 2001" / "JUNE 2026" calendars; "BISCUITS" pack; "SCAN & PAY" QR standee on the counter.
- **Watermark:** "INDIAN FINANCE ACADEMY" small caps grey, top-right, ≈ 1.2% of frame height, present 0–85 s. End card: shield logo (₹ + hands) centred on dark, ~82–85 s.

## Captions system

Word-by-word in the sense that the caption track follows the narration phrase by phrase — but the unit is a **short phrase line (2–6 words)**, not single words and not karaoke highlighting. Each line = one spoken phrase; the emphasis keyword in yellow is the memory hook for that phrase. Max ~30 chars/line keeps it to one line at 720 px wide. No line ever wraps to two rows.

## Cut pacing

- **Hard cuts: 9 shots in 85 s = 6.4 cuts/min, average shot 9.4 s** (shot count is rea-video's own detection; boundaries are my estimates from the 1 fps frames, ±1 s — see `packaging/timeline.json`).
- **But the real pace is much faster than 6.4 cuts/min:** inside each shot the camera never stops — slow pans, push-ins, and dolly moves run continuously, and a new visual beat lands every ~1–2 s (coin stack grows, scale tips, sticker pops, gauge drops, readout flips). The viewer never watches a static frame for more than ~2 s even though the "shot" lasts 9 s.
- **Transitions:** hard cuts between the 9 scenes; *within* scenes, everything is continuous camera movement plus object animation (no wipes, no fades except the final fade to the end card). Cuts do not obviously land on music beats — they land on narration beats (a new sentence = a new camera setup).

## Audio / voice / music / SFX

- **Voice:** English narration throughout, ~150 wpm. Voice character (gender, accent, pitch) — **to confirm**: the agent did not listen to the audio; the captions prove a voiceover exists and give its exact words, not its sound.
- **Music:** one continuous low bed, **no section changes** — RMS is flat 0.128–0.158 across every 10 s block. **BPM ≈ 82.5 (estimate, to confirm)** — onset-envelope autocorrelation peak from a numpy analysis; a 165–176 double-time cluster also scores, so treat as ~82 BPM with a possible double-time feel. **Key: unresolved — to confirm** (chroma is flat across all pitch classes because the mix is voice-led; the best fit, F minor at r = 0.44, is too weak to use).
- **SFX:** a dedicated SFX count **could not be isolated — to confirm**. The mixed track contains **72 strong spectral-flux transients** (threshold mean + 2.5σ), but that count includes speech plosives and music beats, so it is *not* an SFX count. Visual pop moments where an SFX hit is expected (pop/whoosh on each): coin-stack growth ~7–9 s; stopwatch pop ~10 s; scale tilt ~15–17 s; price-sticker pops ~30–32 s and ~42 s; press squeeze ~54 s; 100 g → 75 g flip ~62 s; filling-gauge drop 4.8 → 4.4 g ~69 s; end-card sting ~82 s.
- **Loudness (mixed track):** RMS 0.137, peak 0.856.

## Colour grade

Warm vs cool by location, not by time: the **shop is warm** (tungsten bulb glow, amber-brown counter, orange-red candy) and the **factory is cool dark blue-grey** (steel machines, teal accents). Data is always the same two accents — **teal/green** for numbers that prove the point ("SHRINKFLATION", "100 g", "4.8 g") and **pink/magenta** for prices (₹1 / ₹1.10 / ₹2 starbursts). Dark backgrounds throughout; flat, saturated illustration palette; no photographic grading.

## B-roll / assets

No real photos, no stock footage, no logos of real brands — **everything is drawn**: the shop, jars, coins, calendar, scale, factory, biscuit pack are all original vector illustrations in one consistent style. The only "real" artefacts are generic ones drawn in: a "SCAN & PAY" QR standee and a "MILK" packet. To remake it, every visual is a buildable illustration — nothing needs to be sourced as footage.

## Build rules (for our own videos)

1. **Structure first, concept second:** paradox question (0–5 s) → stakes (5–10 s) → time promise with a visible clock (10 s) → worked math the viewer can check (12–30 s) → forced dilemma with only two bad options (30–45 s) → hidden third option as the twist (50–55 s) → numerical proof (60–75 s) → one-line payoff that repeats the opening image (75–82 s).
2. **Make the promise visible:** if you say "in 70 seconds", put a ticking countdown HUD on screen for the whole video. It converts a duration claim into tension.
3. **One keyword yellow per caption line** (bold white sans, ~2.3% cap-height, bottom-centre, max ~30 chars, 1–3 s per line). The yellow word is the takeaway of that phrase.
4. **Every abstract claim gets a concrete number on screen:** 10% → ₹1.10 → ₹2; 100 g → 75 g; 4.8 g → 4.4 g. Numbers are the evidence; the narration is the argument.
5. **Big in-picture titles sparingly:** one huge title per video ("SHRINKFLATION", teal, ~4.7% height) at the exact second the concept is named — never before.
6. **Cut slow, move constantly:** ~6 cuts/min is fine if the camera pans/pushes continuously and a visual beat lands every 1–2 s. Never hold a static frame.
7. **Two-location colour logic:** warm home/shop vs cool factory/data — keep the palette split by meaning, and reserve one accent colour for prices and one for proof numbers.
8. **End where you started:** same shop, same jars, same ₹1 coin — the payoff line lands on the opening image.

## Uncertainty (what could not be settled)

- Exact authoring tool (After Effects vs another 2D motion tool) — to confirm.
- Music BPM (~82.5 estimate) and key (unresolved) — to confirm with a proper music analysis.
- Dedicated SFX count — not isolable from the mixed track; 72 is the mixed-track transient count, not SFX.
- Voice character (gender/accent/pitch) — not verified by listening.
- Caption timings ±1 s and shot boundaries ±1 s (1 fps sampling; rea-video never returned its shot boundaries; Whisper segment timings are precise).
- Whisper transcription: tiny model completed with word timings (`transcript.txt`); the small-model attempt died silently under machine load. Whisper mishears "ten-paise" as "10%" — captions are authoritative.

## Files in this folder

- `report.md` — this file. `report.html` — same report as a page.
- `breakdown.json` — structured breakdown in the rea-video schema, flagged as manual fallback.
- `transcript.txt` — Whisper-tiny transcription with word timings (en, prob 1.0).
- `storyboard.jpg` — 18 key frames, 0 s → 85 s (6×3 grid).
- `shots/` — `shot_001.jpg` … `shot_009.jpg` (one representative frame per scene) + `sheet_0.jpg` … `sheet_5.jpg` (all 85 1 fps frames in 6 contact sheets).
- `stems/original.wav` — full original audio (44.1 kHz stereo). Vocals/music separation was NOT run (`--no-stems`; the ONNX step is the memory hog).
- `packaging/timeline.json` — 50 caption lines with timings + 9 scenes + persistent layers + in-picture text list.
- `packaging/overlays.ass` — the caption track as subtitles.
- `packaging/sticker_01.jpg` — leftover from the interrupted first run (a sticker crop from its packaging pass).
- `decompose.log` — the stalled rea-video run's log (9 shots detected, then no further progress).
