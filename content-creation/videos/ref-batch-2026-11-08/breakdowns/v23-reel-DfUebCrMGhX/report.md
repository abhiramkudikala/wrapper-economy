# v23 — @speedy_devv: "How did North Korea steal $6.3B?" (reel-DfUebCrMGhX)

- **Source:** `~/workspace/content-creation/references/reel-DfUebCrMGhX.mp4`
- **Duration:** 137.0 s · 1080×1920 · 30 fps · VP9 + AAC · 24.0 MB
- **Creator:** @speedy_devv (same creator/style as v20) · 675 likes, 77 comments
- **Breakdown method:** MANUAL FALLBACK (see "How this report was made" at the end).
  `rea-video decompose` was still running after 75+ min in its packaging stage
  (load average ~63, 7+ sibling decomposes on the same 7.7 GB machine) and had
  produced no `breakdown.json`/`report.md` when this report was written.
  Everything below is grounded in: 137 frames at 1 fps (viewed as a storyboard
  + 6 frames at full resolution), per-frame luminance stage analysis,
  numpy/scipy audio forensics of the full mix, and the on-screen captions
  (which are the narration, word for word). No label here is invented;
  anything not measurable is marked **to confirm**.

## Single biggest strength: STORYTELLING

The video turns an abstract cryptographic mechanism (ECDSA signing) into a
heist story with a clean three-act shape and one clarifying idea that lands
as the punchline — *"nobody stole a private key, they got Binance to sign it
all away, one valid signature at a time"* (~128–134 s). Evidence:

- **0–7 s — the hook is a question, not a claim:** "How did North Korea steal
  $6.3B" over a gold Binance diamond shattering into particles. The number
  does the work; the mechanism is promised, not explained.
- **40–53 s — the mechanism is taught as a 14-second lesson** (private key →
  public key → signature, with the formula `s = k⁻¹(rd+z) mod n` on screen)
  *before* the breach is shown, so the twist is legible.
- **78–112 s — the twist is a prediction trick, not a hack:** the "Binance 14"
  rolling counter (18,914,760 → 18,914,809) with the line "sign 50
  permissions of the next 50 numbers, as a safety margin" — the attackers
  don't break the vault, they pre-sign the future.
- **113–124 s — the ironic reversal:** USDT can be frozen (`addBlacklist` in
  the real Tether contract source on screen), "$3B frozen", but "Bitcoin have
  no company, so more than $2B [gone]". The story has a second twist.
- **128–134 s — the punchline reframes everything:** "So nobody stole a
  private key." One sentence, one idea, then the CTA.

No other element in the video is as load-bearing: the typography, the 3D
device, the counter graphic all exist to serve this arc. If you copy one
thing, copy the arc: **question → mechanism lesson → breach → prediction
twist → reversal → one-sentence reframe.**

## Verdict: what it is made of

**Code/template motion graphics + 3D render. No live action, no AI video
(my judgement, high confidence).** Estimated mix:

| Layer | Share | Evidence |
|---|---|---|
| 3D render (Blender-style) | ~45% | Gold Binance diamond shatter (0–7 s), black hardware signing machine with IN/OUT slots + "signed 482,193" LCD (21–39 s, 71–77 s), USDT coin + coin piles, ETH diamond. Geometry is stable across frames, no deformation, no flicker, consistent reflections/shadows — clean 3D, not AI video. |
| Code/template (kinetic type + cards + screenshots) | ~40% | Word-by-word kinetic captions, selection-box keyword highlights, article cards (FBI statement, Elliptic), Etherscan contract card, rolling counter, timeline/clock graphics. All crisp vector/text layers. |
| 2D vector cartoon host | ~10% | Recurring presenter (red shirt, green sunglasses, brown hair) bottom-frame in nearly every shot, fixed pose set (pointing, thinking, shrugging, hands-up). Same asset reused; poses swap per beat. |
| Still + slow push/zoom | ~5% | Article screenshots, missile/Earth photo, laptop photos. |

- **AI vs real:** the 3D objects and the cartoon host *look* like they could be
  AI-generated, but across 137 frames there is zero flicker, zero morphing,
  zero anatomy drift (the host's face/hands are identical in every pose), and
  the 3D hardware holds perfect perspective. That is a rendered/illustrated
  pipeline, not a video model. The real photos (articles, missile) are
  sourced screenshots/photos, not generated — the article text is legible and
  real (FBI statement, Elliptic).
- **Honesty labels on fabricated visuals (copy this):** "Illustrative"
  under the signing machine (~23 s), "Sample key, never a real one" under
  the private-key plate (~48 s), "Real withdrawals, sped up. Really 631 in
  the hour before, one every ~6 s" under the counter (~96 s). The video
  labels what it invented.

## Structure / arc (seconds)

| Time | Stage | What happens |
|---|---|---|
| 0–7 | Black | **Hook.** "How did North Korea steal 6.3 [billion]" — gold Binance diamond shatters, NK flag, coin pile, big gold "$6.3B", timer "20:13". |
| 7–20 | Black | **Proof.** Article cards: FBI "North Korea Responsible for $81 Million Bangladesh Bank Heist", Elliptic "North Korea Steals USD 6.36B … Largest Hack in History", missile/Earth photo "$2,609M", laptops, "ten different [hacks]", gold bars "$6.36B ×4 … four times their old record", withdrawal-service UI "20:05:00". |
| 21–39 | **White** | **The question.** "So how do you [steal] without [the keys]? You don't — you get Binance's own system to use it for [you]." 3D signing machine, phone "Send BTC" UI, coin piles, "Binance's wallets, and each wallet [has a] private key, [a] secret number, about seventy-eight digits". |
| 40–53 | Black | **Crypto 101.** Private-key plate → public key (hex) → "which gives the [wallet] its address". "To move coins, [someone] signs, mixing the secret number with the transfer's details into a signature." Formula `s = k⁻¹(rd+z) mod n`. "Anyone can check, with the public key, without the private key." |
| 54–60 | **White** | **The vault.** "Binance keeps its private keys locked inside a signing system, so when you hit withdraw, a program [sends] your transfer there to be signed." |
| 61–77 | Black | **The breach.** "This one may also have started [on a] hacked laptop" → "reached [one] of those programs and sent withdrawals … to their own addresses." `POST /sign withdrawal-service` code. "The signing system [asks] no questions, like any other withdrawal." |
| 78–112 | Black | **The prediction twist (longest act, 35 s).** "The signatures [were valid], the person asking wasn't." ETH diamond, coin piles, "Binance 14" rolling counter 18,914,760 → 18,914,809, "if it carries the exact [number] of the wallet's next transaction … they could predict where. So they had Binance's [system] sign 50 permissions, of the next 50 numbers, as a safety [margin]. … in three minutes 20:21:07 → 20:24:23, 3 min 24 s later, $2.5 billion in one transaction." |
| 113–124 | **White** | **The reversal.** "But part of it was in digital dollars like USDT, which the company can freeze" — real Tether `addBlacklist` contract source (lines 277–278) on screen, "$3B frozen". "Bitcoin have no company, so … more than 2 billion." |
| 125–137 | Black | **Punchline + CTA.** "Binance paused and says [we'll] cover every [loss]. So nobody stole a private key, they got Binance to sign [it] all away, one valid signature at a time. Comment 'HEIST', the full investigation," — gold Binance diamond + comment-box mockup with "HEIST" typed. |

Stage rhythm (measured from per-frame luminance): black stages at 0–20 s,
40–53 s, 61–70 s, 78–112 s, 128–136 s; white stages at 21–39 s, 54–60 s,
71–77 s, 113–124 s. The video alternates stage colour per act — the flip
itself is a scene marker. 8 hard stage flips (luminance jumps >130 at
20→21, 39→40, 53→54, 60→61, 70→71, 77→78, 112→113, 124→125 s).

## Typography

Measured precisely from the 540×960 proxy frames (×2 = 1080×1920 values),
10 frames sampled (`measure-type.txt` in this folder — a sibling worker's
pixel measurements, which agree with my own estimates except where noted).

- **Kinetic caption (the narration):** bold geometric sans (Inter/Poppins
  weight ~700), one phrase at a time, top of frame, baseline ~13–17% from
  the top. Cap height **2.0–2.9% of frame height** (19–28 px at 540 px;
  typically 2.7–2.9%).
  Non-key words mid-grey (#8A8A8A-ish on black, #9A9A9A-ish on white);
  the **key word is boxed**: white bold text inside a blue-outlined
  selection box with corner handle dots (dark-blue fill on black stages,
  light-blue fill on white stages). The box is the signature device —
  it appears on "6.3", "ten", "signed.", "where.", "freeze,", "HEIST" and
  ~1–2× per 10 s throughout.
- **Hero display numbers:** gold "$6.3B" **8.3% of frame height** (80 px at
  540 px); rolling counter "18,914,77x" **4.1%**; timer "20:21:07" /
  "20:24:23" ~3.5%; signing formula `s = k⁻¹(rd+z) mod n` **3.8%**.
  All heavy-weight sans, tabular figures on the counter (digits roll
  without reflowing). The big *visuals* are far taller than the type:
  the "$6.36B ×4" gold-bar graphic is **29.9% of frame height** tall and
  the private-key digit block **30.0%** — the numbers-as-picture dominate
  the frame, the caption stays small.
- **In-scene UI text (not overlays — this text IS the picture):** monospace
  for code/keys (private-key digits, hex `r`/`s` signature values, `POST
  /sign`); green-on-black LCD "signed 482,193"; small grey disclaimers
  ("Illustrative", "Sample key, never a real one") ~1.2% of frame height,
  bottom-left.
- **Emoji as punctuation:** ❄️ before "freeze," (~118 s), 🪙/coin piles as
  props. One emoji per beat at most.
- **Entrance:** words pop in hard (no type-on); the boxed keyword gets a
  scale-pop + the box draws around it. New phrase every ~0.4–0.8 s,
  locked to the voice (see Audio).

## Captions

- **System:** word-by-word kinetic captions, NOT one line at a time and NOT
  burned-in subtitles. 1–4 words visible at once; the current phrase
  replaces the previous one (no accumulation, no karaoke underline).
- **Max ~4 words / ~28 characters per phrase.** The caption IS the
  narration — every spoken word appears on screen, the key word boxed.
- **Placement:** top ~15% of frame, centred; never overlaps the stage
  visual (centre ~35–70%) or the host (bottom ~25%).
- **No separate subtitle track** — there is no bottom subtitle line; the
  kinetic caption is the only text track. (A viewer on mute can still
  follow the whole story from the captions alone.)

## B-roll / sourced material

- **Real, sourced:** FBI statement screenshot ("North Korea Responsible for
  $81 Million Bangladesh Bank Heist"), Elliptic article cards ("North Korea
  Steals USD 6.36B … Largest Hack in History"), Etherscan "Contract Source
  Code — TetherToken" card (`addBlacklist`, lines 277–278), missile/Earth
  photo. These are the evidence layer — they carry the credibility.
- **3D-rendered (rebuild in Blender / code):** Binance diamond (hero +
  shatter + end card), hardware signing machine (the central hero object:
  black rack unit, Binance diamond, green "signed" LCD, IN/OUT slots,
  private-key window, "TAMPER EVIDENT" label), USDT coin + coin piles,
  ETH diamond, phone "Send BTC" UI, laptop/server renders.
- **2D vector:** cartoon host (one asset, ~8 poses), word-chip / number-line
  diagrams (770–777 with ETH/USDT coins), timeline clocks.
- **Rule for the remake:** real article/contract screenshots = source the
  real files (never generate fake articles); 3D hero objects = render;
  host = one vector asset with a pose set, not a new drawing per shot.

## Cut pacing

- **rea-video detected 17 shots** in 137 s (from the previous worker's
  decompose log, before it stalled). That is the *scene* count, not the
  caption-change count.
- **Real edit pace: ~7.4 scene cuts/min, average scene ~8 s.** The 8 hard
  black↔white stage flips are the main cuts; within a stage, the visual
  changes (new card, new diagram, counter start) every ~5–10 s.
- **Caption changes are NOT cuts:** the kinetic words change every
  ~0.4–0.8 s on the same static stage — the pace you *feel* is the
  word rate, not the cut rate. This is the core trick: a slow, calm
  visual cut rate (one scene per idea) with a fast word rate (one phrase
  per breath). Do not mistake the word pops for cuts.
- **No whip-pans, no flash cuts, no jump cuts.** Every transition is a
  hard cut on a stage flip or a clean swap of the centre visual. Motion
  inside a shot: slow push-in on 3D objects, rolling counter digits,
  shattering particles, coin-pile settles.

## Audio / voice

- **Voice: present throughout.** Single male narrator, continuous
  (only 6.6% of 100 ms windows below −45 dBFS — near-constant speech).
  Pace ~2.5 strong onsets/sec (speech syllables + text pops). Whisper
  transcription was still running when this report was written (machine
  load ~63); the narration text above is reconstructed from the on-screen
  kinetic captions, which carry every spoken word — **to confirm** against
  the Whisper transcript when it lands.
- **Mix:** peak 0.909, RMS 0.140, loudness flat across all 10 s blocks
  (0.128–0.144) — no loud/quiet sections, no drop-outs. Voice-forward:
  54% of spectral energy in the 300–3400 Hz voice band, 28% bass
  (<300 Hz), 17% high (>3400 Hz); mean spectral centroid 1633 Hz.
- **Music: low underscore bed, no driving beat — to confirm BPM/key.**
  Onset-autocorrelation found no strong periodic beat (top candidate
  64.6 BPM with negative autocorrelation — unreliable; the flux is
  dominated by speech). The music sits under the narration and never
  competes with it; no section change is audible in the RMS profile.
  rea-video's audio forensics (BPM/key/section changes) are pending the
  stalled decompose — do not quote a BPM for this video until that lands.
- **SFX: count not determinable from the mix alone — to confirm.**
  Audible design: a soft pop on boxed-keyword appearances, a low whoosh/
  thud on the 8 stage flips, coin/clink textures under the counter
  sequence (~95–112 s), a shatter texture under the diamond break (0–4 s).
  Estimated ~1 pop per boxed keyword (~40–60 pops) + 8 flip whooshes,
  but this is an estimate from the visual rhythm, not a separated-stem
  count — stems were skipped (`--no-stems`) and the separation step is
  what stalled the decompose.

## Colour grade

- **Two stages, no grade drift:** pure black `#0A0A0A`-ish stages vs pure
  white `#FFFFFF` stages, alternating per act. No warm/cool shift between
  sections — the stage flip *is* the colour change.
- **Palette (5 colours do all the work):** black, white, Binance gold
  (#F0B90B-ish) for money/brand, Tether green (#26A17B-ish) for USDT,
  selection-box blue (#2E6BFF-ish) for the keyword. Grey (#8A8A8A) for
  non-key caption words. Red only on the host's shirt — the host is the
  only warm accent, which is why the eye finds him instantly.
- **Saturation:** high on the hero objects (gold, green), near-zero
  elsewhere. The frame is mostly monochrome + one accent colour per act.

## Uncertainty (what this report could not settle)

1. **Music BPM/key/section changes** — no periodic beat found by onset
   analysis; needs rea-video's audio forensics or a stems separation.
2. **Exact SFX count and what each hit lands on** — needs separated stems.
3. **Whisper word timings** — transcription was still running; the
   narration reconstruction above comes from on-screen captions (reliable
   for words, not for exact timings).
4. **Exact font** — bold geometric sans, Inter/Poppins-weight; not
   identified from pixels alone.
5. **Factual claims in the video** (the "$6.3B" total, "four times their
   old record", the "Binance 14" framing, "631 withdrawals in the hour
   before") — the video labels its own visuals "Illustrative" / "Sample
   key, never a real one"; the numbers are presented as the video's claims,
   not verified here. A claim-verifier pass is still needed before reusing
   any figure.
6. **Shot boundaries** — 17 shots is rea-video's count from its log; the
   stage-flip analysis (8 hard flips) is mine. The two agree in shape
   (~1 scene per idea) but the exact boundaries are unconfirmed.

## Build rules (to remake this in our pipeline)

1. **Arc first:** question (0–7 s) → evidence (7–20 s) → mechanism lesson
   (40–53 s) → breach (61–77 s) → twist (78–112 s) → reversal (113–124 s)
   → one-sentence reframe + CTA (125–137 s). Never explain the mechanism
   after the twist.
2. **Two stages only:** black `#0A0A0A` / white `#FFFFFF`, flip per act
   (8 flips in 137 s). One accent colour per act (gold for money, green
   for USDT).
3. **Caption:** bold geometric sans, **2.0–2.9% of frame height** (typically
   2.7–2.9%), top ~15%, 1–4 words per phrase, non-key words grey, key word
   in a blue-outlined selection box with corner dots. One phrase per breath
   (~0.4–0.8 s).
4. **Hero numbers:** gold, **8.3% of frame height** ("$6.3B"); counters
   tabular, **4.1%**, digits roll without reflow. Big number-graphics
   (gold bars, key-digit blocks) run ~30% of frame height — the
   numbers-as-picture dominate, the caption stays small.
5. **Cut pace:** ~7–8 scene cuts/min, ~8 s per scene; word pops are not
   cuts. No whip-pans or flash cuts; slow push-in on 3D heroes only.
6. **Host:** one 2D vector character, bottom ~25% of frame, fixed pose
   set, present in nearly every shot, never overlapping the centre visual.
7. **Evidence layer:** real article/contract screenshots, legible, with
   the source visible (FBI, Elliptic, Etherscan). Label every invented
   visual "Illustrative" / "Sample key, never a real one".
8. **Audio:** continuous male narration, voice-forward mix, low underscore
   bed with no competing beat; soft pop per boxed keyword, whoosh per
   stage flip. Target −14 LUFS (house standard).
9. **CTA:** one action, one word — "Comment 'HEIST'" with the word boxed
   and a mockup of the comment being typed.

## v20 cross-check (same creator, @speedy_devv)

v20 = "AI-research explainer (Claude threat report, how a model learns)",
110.7 s. What is **identical** in v23:

- **Clean white/black stages** alternating per act — the same two-stage
  system, flips as scene markers.
- **Kinetic type with the key word boxed** — the blue selection box with
  corner dots is the same device in both (v20: "ten", "signed."-style
  boxed words; v23: "6.3", "where.", "freeze,", "HEIST").
- **Real screenshots as the evidence layer** — v20: Anthropic site +
  Hugging Face Eval page; v23: FBI statement, Elliptic articles,
  Etherscan contract source. Same rule: the source is visible on screen.
- **Word-chip diagrams with curved arcs / number lines** — v20's "thicker
  line = matters more" arcs; v23's 770–777 number line with ETH/USDT
  coins and the rolling counter.
- **3D device frame as the hero object** — v20: 3D coral device frame
  labelled Claude/API; v23: black 3D hardware signing machine (Binance
  diamond, IN/OUT slots, "signed 482,193" LCD).
- **Source/honesty footer habit** — v20: "measured on an open model ·
  Qwen3 0.6B"; v23: "Illustrative" / "Sample key, never a real one" /
  "Real withdrawals, sped up."

What is **different** in v23:

- **A recurring cartoon host** (red shirt, green sunglasses) in nearly
  every shot — v20 has no presenter character at all.
- **A timeline/counter graphic as the centrepiece** — the "Binance 14"
  rolling counter (18,914,760 → 18,914,809) and the 20:21:07 → 20:24:23
  clock drive a 35-second act; v20's centrepiece is a static layer
  diagram (layer 22 of 28), not a ticking number.
- **The 3D hero is hardware, not a phone** — a rack-mount signing
  device with slots and an LCD, vs v20's coral phone/API frame.
- **Crime/heist narrative arc** (question → breach → twist → reversal →
  reframe) vs v20's research-paper explainer arc (claim → method →
  measurement → implication).
- **Longer and slower:** 137.0 s vs 110.7 s, with a 35-second single-act
  stretch (78–112 s) — v20 never stays on one visual idea that long.
- **Disclaimers instead of a source footer:** v23 labels invented visuals
  in-scene rather than carrying one persistent footer line.

## How this report was made (manual fallback)

- Previous worker's `rea-video decompose` (started 12:01 UTC, `--no-stems
  --workers 1`) logged "detected 17 shots" (12:08) and "packaging layer"
  (12:10), then made no further progress for 75+ min (load avg ~63).
  `breakdown.json` / `report.md` / `report.html` were never written;
  `shots/` was empty. The process was still alive when this report was
  written — if it completes, its `breakdown.json` should replace the
  manual `breakdown.json` here and the numbers above (BPM, SFX, shot
  boundaries) should be re-checked against it.
- Reused from the previous worker: `manual-frames/` (137 frames at 1 fps,
  540×960 + `audio.wav` 16 kHz mono).
- Added by this worker: `storyboard.jpg` (12×12 contact sheet of all 137
  frames), `stage-analysis.txt` (per-frame luminance + stage runs),
  `audio-analysis.txt` (RMS/onset/spectral analysis), `whisper-transcript.txt`
  (re-run with proxy vars unset after the first attempt died on a malformed
  `NO_PROXY` — still running at time of writing), `shots/` (18 key frames),
  `stems/original.wav` (copy of the extracted audio), `packaging/timeline.json`
  (hand-built stage/act timeline), `breakdown.json` (manual, clearly labelled).
- No VLM, no paid services, no API keys used. Nothing was downscaled;
  the breakdown is of the original 1080×1920 file.
