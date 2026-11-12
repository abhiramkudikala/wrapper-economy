# v22 — @asylum_decoded: "NVIDIA buys Hugging Face for $12.9B" — breakdown

**Video:** `reel-DdRIGIKMfzD.mp4` — Instagram reel, 74.35 s, 1916×1078, **16:9 LANDSCAPE**, 60 fps, VP9, 38.5 MB. @asylum_decoded. 77,612 likes, 160 comments.
**Story:** NVIDIA's $12.9B acquisition of Hugging Face — the $4.5B valuation (2023) → the $500M/$7B offer HF rejected (late 2025) → the $12.9B return offer, framed as "insurance" against OpenAI/Anthropic/Google building their own chips. Ends on the twist that the deal was accepted while the video was being made.

## SINGLE BIGGEST STRENGTH: STORYTELLING

The whole 74 s is a complete three-act business thriller, and every visual device serves it:

- **Hook (0–5 s):** "Nvidia is paying 86 times revenue for a company that doesn't even make chips." The absurd multiple is stated before any context — the viewer has to stay to resolve it.
- **Escalation:** the offer climbs $4.5B (2023) → $7B, rejected → $12.9B, "almost double" (37.7 s). Each step gets its own physical document, so the numbers feel like evidence, not narration.
- **Thesis flip (39.7 s):** "Because this isn't about a website. It's about survival." → reframe at 54 s: "It's not an acquisition. It's insurance."
- **Twist + punchline (68–74 s):** "The deal was accepted while we were making this video" lands on the Jim Carrey typing meme; "Proving Nvidia's AI chips aren't the only things operating at light speed" (70.5–74.1 s) pays off the chip motif from second 0, over a vintage anime clip.
- The story is also **true and sourced** (see Fact-check): 86× = $12.9B / ~$150M ARR, per The Information, Aug 2026; NVIDIA confirmed Sep 3, 2026. The storytelling works because the facts are genuinely dramatic — the video never has to invent stakes.

## METHOD — READ FIRST

**rea-video FAILED: manual fallback.** `rea-video decompose --no-stems --workers 1` ran 1 h 56 m (shot detection: 79 shots; packaging OCR completed) and was then **OOM-killed (exit 137)** in the sample-collection loop, which holds all 79 shots' frames in RAM while ~7 sibling decomposes ran on the same 7.7 GB machine. Output folder was empty. A retry would face the same deterministic memory growth plus the same contention, so per the task brief I did the manual breakdown instead: 1 fps frames (74), ffmpeg `scdet` cut detection, Whisper-tiny transcription with word timings, numpy/scipy audio forensics, thresholded glyph measurement. Whisper-small was also OOM-killed; Whisper-tiny succeeded. All numbers below are measured, not tool output; where a call is judgement it is labelled.

## STRUCTURE / ARC (seconds)

| Beat | Time | What happens |
|---|---|---|
| Hook | 0.0–4.7 | Jensen keynote, captions "Nvidia / 86X / revenue / chips": 86× revenue, no chips |
| Reveal | 4.9–10.5 | Top-down desk → document close-up, number counts up to $12,90,00,00,000, VERIFIED stamp |
| Origin | 10.8–18.4 | White cards "Started in / in 2016." → screen recs: upload UI, GitHub, "2 million models" |
| 2023 valuation | 18.6–24.7 | Giant "2023" → Verge headline "$4.5 billion valuation" → Google/Microsoft/NVIDIA invested (node diagram) |
| First offer | 24.7–32.4 | "Then last year," → cartoon-sky table, clipboard "$500 million / $7 billion" → HF: "No." |
| Return offer | 32.9–39.6 | "Now, months later" → clipboard "$12.9 billion." (yellow highlight) → "Almost double. Why would they do that?" |
| Thesis | 39.7–48.8 | "Isn't about a website. It's about survival." → Spaces UI → OpenAI/Anthropic/Google building own chips "to kill Nvidia" |
| Insurance | 48.8–56.1 | "If Nvidia owns Hugging Face, even if OpenAI wins, Nvidia still wins." → "Not an acquisition. It's insurance." (rapid Jensen cuts) |
| Rejection cost | 56.6–64.3 | "Tried to buy it cheap, got rejected." → Spaces UI "forced to buy the entire open source AI ecosystem for $12.9 billion." → giant "billion." |
| Question | 64.8–67.6 | Suited HF figure, skyline: "Question is, will Hugging Face say no again?" |
| Twist | 68.0–70.3 | "The deal was accepted while we were making this video." — Jim Carrey typing (Bruce Almighty) |
| Punchline | 70.5–74.1 | "Proving Nvidia's AI chips aren't the only things operating at light speed." — vintage anime clip |

## SHOT-BY-SHOT (53 shots, merged scdet; rea-video's 79 was over-segmentation of flash frames)

| # | Time | Dur | Label | Content |
|---|---|---|---|---|
| 01 | 0.00–1.17 | 1.17 | live | Jensen keynote, black stage, caption "Nvidia" |
| 02 | 1.17–1.58 | 0.42 | live | Jensen walking stage, caption "86X" |
| 03 | 1.58–2.08 | 0.50 | live | Jensen close (caption word inferred) |
| 04 | 2.08–2.92 | 0.83 | live | Jensen, caption "revenue" |
| 05 | 2.92–4.92 | 2.00 | live | Jensen holding chip, caption "chips" |
| 06 | 4.92–5.72 | 0.80 | composite | Top-down desk: marble, clipboard, notebook "AI MODELS PEOPLE POSSIBILITIES", plant, laptop, magazine "The Next Chapter in AI" |
| 07 | 5.72–9.10 | 3.38 | composite | Document close-up: count-up $12,80,65,22,050 → $12,90,00,00,000, green VERIFIED stamp, Jensen Huang signature, OCT 2025 |
| 08 | 9.10–10.83 | 1.73 | code | White card "Started in" → giant "in 2016." panning |
| 09 | 10.83–11.83 | 1.00 | code | Giant "in 2016." continues panning |
| 10 | 11.83–13.47 | 1.63 | screen | Dark UI screen rec: file upload "Drop your files here" |
| 11 | 13.47–14.17 | 0.70 | screen | Dark UI: "Files uploaded" |
| 12 | 14.17–15.05 | 0.88 | code | GitHub mark fades in on dark |
| 13 | 15.05–16.85 | 1.80 | screen | Hugging Face model list screen rec, "2 million models" |
| 14 | 16.85–19.73 | 2.88 | code | White cards: "And here's why this" → "And here's why this deal is insane." |
| 15 | 19.73–21.97 | 2.23 | code | Giant "in 2023" panning |
| 16 | 21.97–23.48 | 1.52 | screen | The Verge headline, "$4" blue highlight, rest blurred, Aug 24 2023 |
| 17 | 23.48–24.15 | 0.67 | code | Google "G" logo node on cream grid |
| 18 | 24.15–25.13 | 0.98 | code | NVIDIA eye logo node on cream grid |
| 19 | 25.13–25.97 | 0.83 | code | Node diagram: HF centre, Google/Microsoft/NVIDIA nodes |
| 20 | 25.97–27.22 | 1.25 | code | White card "Then last year," |
| 21 | 27.22–27.88 | 0.67 | composite | Cartoon-sky table scene: hooded figure, face = black circle + HF logo |
| 22 | 27.88–31.17 | 3.28 | composite | POV clipboard "INVESTMENT PROPOSAL $500 million / $7 billion", slow push-in |
| 23 | 31.17–32.80 | 1.63 | composite | HF figure, palm out, captions "said." / "No." |
| 24 | 32.80–34.13 | 1.33 | code | White card "Now, months" |
| 25 | 34.13–35.38 | 1.25 | composite | Two logo-face figures (NVIDIA eye vs HF) in office with skyline |
| 26 | 35.38–37.63 | 2.25 | composite | Clipboard: "NVIDIA is back offering $12.9 billion." yellow highlighter, slow push-in |
| 27 | 37.63–39.72 | 2.08 | code | White card "Why would they do that?" |
| 28 | 39.72–42.80 | 3.08 | screen | HF Spaces UI screen rec ("about / It's / survival") |
| 29 | 42.80–43.55 | 0.75 | code | White card "Right now," |
| 30 | 43.55–44.63 | 1.08 | code | OpenAI logo on black card |
| 31 | 44.63–46.55 | 1.92 | live | Google Gemini phone commercial (hand + Pixel, "Press to imagine") |
| 32 | 46.55–47.05 | 0.50 | live | Chip macro close-up, caption "chips" |
| 33 | 47.05–47.80 | 0.75 | live | Jensen with laptop on stage, caption "Nvidia." |
| 34 | 47.80–48.80 | 1.00 | composite | NVIDIA-eye figure in library, caption "Nvidia" |
| 35 | 48.80–49.88 | 1.08 | composite | NVIDIA-eye figure holds white HF circle, caption "Face," |
| 36 | 49.88–50.92 | 1.03 | live | CNBC news clip: OpenAI CEO speaks to CNBC |
| 37 | 50.92–52.47 | 1.55 | live | Jensen on blue stage, captions "Nvidia" / "wins." |
| 38 | 52.47–54.05 | 1.58 | live | Jensen dark stage, caption "not an" |
| 39 | 54.05–54.38 | 0.33 | live | Flash cut: Jensen garden, caption "it's" |
| 40 | 54.38–54.80 | 0.42 | live | Flash cut: Jensen stage, caption "insurance." |
| 41 | 54.80–55.63 | 0.83 | live | Jensen stage continues, "insurance." |
| 42 | 55.63–56.55 | 0.92 | live | Jensen stage, Microsoft logo in background |
| 43 | 56.55–57.95 | 1.40 | composite | Clipboard "cheap." $500m / $7b, caption "cheap," overlaid |
| 44 | 57.95–59.13 | 1.18 | composite | HF figure, palm out, caption "rejected." |
| 45 | 59.13–59.55 | 0.42 | screen | HF Spaces UI, caption "forced" |
| 46 | 59.55–61.05 | 1.50 | screen | HF Spaces UI, "entire H3-World" / "ecosystem" |
| 47 | 61.05–62.63 | 1.58 | screen | HF Spaces UI continues, "ecosystem" |
| 48 | 62.63–64.88 | 2.25 | code | Giant "billion." on white, panning |
| 49 | 64.88–67.67 | 2.78 | composite | Suited HF figure, NYC skyline window, "Question is" / "say no again?" |
| 50 | 67.67–68.55 | 0.88 | film | Jim Carrey typing (Bruce Almighty), letterboxed, caption "accepted" |
| 51 | 68.55–70.00 | 1.45 | film | Jim Carrey typing continues, caption "this" |
| 52 | 70.00–70.40 | 0.40 | film | Vintage anime clip begins, letterboxed, caption "proving" |
| 53 | 70.40–74.35 | 3.95 | film | Vintage anime clip, captions "chips / things / light" to end |

## LANDSCAPE FRAMING / COMPOSITION (16:9 — explicit)

This is **not** a cropped vertical video: it is composed for landscape throughout, and the composition uses the width.

- **Top-down desk (4.9–9.1 s):** true 90° overhead. Clipboard dead centre; props fill all four corners — plant top-left, laptop top-right, black notebook left, magazine bottom-right — so the wide frame feels full, not empty. Dark marble gives a near-black field that makes the white document pop. The count-up number sits in the document's centre, i.e. frame centre.
- **Clipboard POV (27.9–31.2 s, 35.4–37.6 s, 56.6–58.0 s):** first-person hands enter from the bottom corners holding the clipboard centre-frame; the "other party" (logo-face figure) sits across the table at centre, head in the upper third. The wide frame lets hands + document + counterpart all read at once — this shot would not work in 9:16.
- **Logo-face figures (21–23 s, 34–35 s, 49–50 s, 64–68 s):** single figure, torso centre-frame, head replaced by a black circle carrying the company logo. Background is a wide office/skyline (NYC, One World Trade Center visible at 64.9 s) — the skyline's width sells "corporate power". Caption word sits over the chest, never over the logo.
- **Keynote footage (0–5 s, 47–56 s):** Jensen is framed centre-right with the stage's negative space on the left; the big caption word occupies the centre over his torso. The stage's horizontal light bar sits behind the caption, giving it a baseline.
- **White cards (9–11 s, 16–20 s, 24 s, 32 s, 37 s, 42 s, 62 s):** text is wider than the frame and pans horizontally — the type is cropped left/right by the frame edge, which only works because the frame is wide; the pan is the motion.
- **Screen recordings (11–16 s, 21–23 s, 39–43 s, 59–62 s):** desktop UIs shown full-width, sometimes with a fake depth-of-field blur on everything except the headline (Verge, 22 s) — the blur is the focus device, not a crop.
- **Letterboxed meme clips (67.7–74.4 s):** film/anime clips are pillarboxed/letterboxed inside the 16:9 frame (black bars top/bottom on the anime; the Bruce Almighty clip is a centred 4:3-ish window). The caption word sits over the clip, centred.
- **Text placement rule:** captions sit centre-frame, roughly vertical middle (over the subject's chest/face area); display type is centred but cropped; document text is wherever the document is (centre). Nothing sits in the lower third — no safe-area lower-third captions at all.

## TYPOGRAPHY (measured from 960×540 frames; % of frame height)

One typeface family throughout: a high-contrast Didone serif (Playfair-Display-like), used in two modes.

| Element | Size (%H) | Colour / treatment | Evidence |
|---|---|---|---|
| Caption words (over footage) | cap height **16–19%H**, x-height ~8%H | white, italic, no outline/pill/shadow, centred mid-frame | "Nvidia" 105 px @540 = 19.4%H (f001); "revenue" x-height ~44 px = 8.2%H (f003 crop) |
| Display type (years, "billion.") | **~50–55%H**, wider than frame | black on white, upright, cropped by frame edges, slow horizontal pan, motion blur at edges, fine horizontal scanline texture inside glyphs | "2016." 297 px = 55.0%H (f011); "2023" span 270 px = 50%H (f020); "billion." (f065 crop) |
| Card phrases ("Started in", "Right now,", "Why would they do that?") | **12–16%H** | black italic on white, centred | "Started in" 63 px = 11.7%H (f010); "Right now," span 85 px = 15.7%H (f044) |
| Highlighted money line | **14–17%H** | black on yellow marker box (clipboard); blue highlight behind "$4" (Verge) | "$12.9 billion." 78 px = 14.4%H (f037) |
| Document offer number | **~11–20%H** | black serif on cream highlight strip on paper | "$12,90,00,00,000" (f008); count-up animation 5.7–9.1 s |
| Small caption words on figure shots | ~6–10%H | white italic (same system, smaller — e.g. "Question is", "said.") | "Question is" ~32–50 px (f066) |

Measurement caveat: thin italic strokes + JPEG blur make thresholded masks underestimate some words; the ranges above combine the mask measurements with direct visual reads. The display-type numbers are the solid ones (thick upright glyphs).

## CAPTIONS

- **System:** one content word at a time, white serif italic, centred. Each word appears **exactly on its spoken instant** (verified against Whisper word timings for ~25 words, e.g. "Nvidia" 0.00 s, "86" 1.14 s, "revenue" 2.30 s, "chips" 4.36 s, "said," 31.46 s, "No." 32.42 s, "wins." 53.38 s, "insurance." 55.78 s, "cheap," 57.60 s, "rejected." 58.26 s, "accepted" 68.54 s, "light" 73.56 s) and is replaced by the next word. **Function words are skipped** — only content words get captioned.
- **Two-word exceptions:** "not an" (54.3 s), "Question is" (64.8 s), "Right now," (43.0 s) appear as short phrases.
- **Not word-by-word subtitles:** this is a keyword-caption system, not a transcript. Roughly 1 in 3 spoken words is shown. The full narration is carried by the voice; the captions are emphasis, not accessibility.
- **No burned-in subtitles track** beyond this system; no lower-third, no pill, no outline, no shadow.

## B-ROLL / PRODUCTION VERDICT

Measured mix by runtime (53 shots, durations from merged cuts):

| Source | Share | Shots | What |
|---|---|---|---|
| Live action (real footage) | 19.9% (14.8 s) | 15 | Jensen keynotes, CNBC clip, Gemini phone ad, chip macro |
| Composite (photo + graphic + AI still) | 27.8% (20.7 s) | 12 | Desk top-down, clipboard POVs, logo-face figures |
| Code-rendered graphics | 26.8% (19.9 s) | 14 | White cards, giant years, node diagram, logo cards |
| Screen capture | 16.4% (12.2 s) | 8 | HF site, GitHub, Verge, Spaces UI |
| Film / anime clips | 9.0% (6.7 s) | 4 | Bruce Almighty typing, vintage anime, letterboxed |

**Verdict: NOT primarily an AI video.** It is a mixed-media documentary explainer. Real footage, screen captures and code-rendered cards are verifiable from the frames. The uncertain part is the **composite** layer: the desk/clipboard plates and the flat cartoon sky read as AI-generated stills (too-perfect arrangement, smooth gradient sky with no photographic grain, gibberish-adjacent microcopy), while the hands, office and skyline backgrounds look photographic — so the plates are composites of photo + graphic + (probably) AI imagery. **Judgement, moderate confidence:** AI stills are used as plates, not AI video — nothing in the motion deforms, flickers or warps the way AI video does; the movement is push-ins, pans and cuts over stills. After Instagram recompression, AI-still vs staged-photo is undecidable from pixels alone — to confirm would need the source assets.

**Signature devices (steal these):**
1. **Documents as evidence** — every money claim appears as a physical document first (count-up offer + VERIFIED stamp; clipboard proposal; Verge headline). The claim is shown before it is spoken.
2. **Logo-face figures** — a black circle with the company logo pasted over a person's head turns any stock/office photo into a "character". Cheap, repeatable, instantly legible.
3. **Count-up number** — the offer counts up in Indian digit grouping ($12,80,65,22,050 → $12,90,00,00,000) over ~3 s; the final value lands with the stamp.
4. **Meme-clip punchline** — the twist and punchline are delivered over unrelated famous clips (Jim Carrey typing = speed; vintage anime = "light speed" energy), letterboxed.

## CUT PACING

- **52 cuts in 74.35 s = 42 cuts/min.** Mean shot 1.40 s, median 1.18 s, min 0.33 s, max 3.95 s.
- **Longest holds are the evidence shots:** document close-up 3.38 s (shot 07), clipboard $500m/$7b 3.28 s (shot 22), anime ending 3.95 s (shot 53), Spaces UI 3.08 s (shot 28). The edit slows down exactly where the viewer must read a number.
- **Fastest section:** 54.0–54.8 s, three Jensen cuts in 0.75 s ("not an / it's / insurance") — a stutter-cut emphasis on the reframe.
- **Cuts land on audio onsets:** 42 of 52 cuts have a spectral-flux onset within 0.15 s; 57 of 213 onsets sit within 0.15 s of a cut. The edit is cut to the narration, not to a music beat (there is no beat).
- **Transitions:** hard cuts throughout. No dissolves, wipes or morphs except: the GitHub mark fade-in (~14.2 s), the slow push-ins on clipboard/document shots, and the horizontal pans across giant type. Motion is inside the shot (push/pan), not between shots.

## AUDIO / VOICE / MUSIC / SFX

- **Voice:** single male narrator, continuous English, clear, measured pace (~2.4 words/s; 176 words in 74 s). Full transcript in `whisper-transcript.txt` (Whisper-tiny, language prob 1.0; two mishears: "Anthropic" → "andthropic", "to kill Nvidia" → "to kill in video").
- **Music:** dark cinematic underscore bed under the whole video. **No clear beat:** onset-autocorrelation best candidate ~99 BPM but ACF 0.05 (noise-level) — treat as unmetered. **Key indeterminate** from the mixed track (chroma nearly flat; weak best fit D minor, r = 0.41) — to confirm with stems. Mix: RMS median −18.2 dBFS, peak 0.741; no silence anywhere (quietest 2 s window −25 dB at ~68 s); low-end heavy (low <200 Hz share 0.35–0.62 per 10 s block); almost no >4 kHz energy — a dark, muffled bed that stays under the voice.
- **SFX:** cannot be counted exactly from the mixed track — 213 spectral-flux onsets are voice + music + SFX combined, and the stems were never separated (OOM). Audible design: soft whoosh/impact on hard cuts and on display-card entrances. **Dedicated SFX count: to confirm** (needs stems).
- **Voice/music balance:** voice band (200–4000 Hz) dominates most 10 s blocks (0.46–0.76 energy share). Narration is always intelligible; the bed never competes.

## COLOUR GRADE

- **Near-monochrome black/white alternation is the grade:** dark keynote (mean luminance 0.17) → bright desk/white cards (0.64–0.71) → dark punchline (0.14). The video strobes between black and white acts; that contrast IS the look.
- **Saturation very low** (0.02–0.10 channel spread) except the purple HF Spaces UI (0.18 in the 56–64 s act) and the flat blue cartoon sky (0.10).
- **Cool cast** in the offer/thesis acts (blue channel ≥ red). Warm accents only from the yellow highlighter (#FFD400), the NVIDIA green (#76B900) and the green VERIFIED stamp (#00C853).
- Palette: #000000 black · #FFFFFF white · #F5F1E8 cream paper/grid · #FFD400 yellow highlighter · #76B900 NVIDIA green · #00C853 stamp green · #2E5BFF Verge blue highlight.

## FACT-CHECK (web search, Nov 8 2026)

The video's story checks out against reporting — it is a news explainer, not fiction:

- **$12.9B acquisition: VERIFIED.** The Information (Aug 24, 2026) reported NVIDIA agreed to buy Hugging Face for $12.9B; Reuters corroborated; NVIDIA confirmed Sep 3, 2026 ($12.93B = ~$11.9B to stockholders + ~$1B employee retention), close expected H1 2027. DOJ inquiry reported Oct 28, 2026.
- **86× revenue: VERIFIED.** ~$150M annualised revenue (The Information) → $12.9B / $150M ≈ 86×.
- **$4.5B in 2023: VERIFIED.** Series D, Aug 2023 — the Verge headline shown ("Hugging Face reaches $4.5 billion valuation…", Aug 24, 2023) is genuine.
- **$500M at $7B, rejected, late 2025: VERIFIED** (Futurum/Bloomberg).
- **"2 million models":** older/rounded — late-2026 reporting puts it near 3M. Minor.
- **"The deal was accepted while we were making this video":** consistent with the Sep 2026 agreement; the video was posted after that (the Oct 2026 DOJ probe postdates it — the video does not mention it).

## BUILD RULES (to remake this style)

1. **Framing (16:9):** top-down desk at 90°, subject centred, props in all four corners, dark marble; clipboard POV with hands from bottom corners, counterpart centre; logo-face figures centre-frame against a wide skyline/office. Captions centre-frame, never lower-third.
2. **Captions:** one content word at a time, white high-contrast serif italic, centred, cap height 16–19%H, appearing exactly on its spoken instant; skip function words; two-word phrases only for short pivots ("not an", "Question is").
3. **Display type:** same serif, black on white, 50–55%H, wider than frame, slow horizontal pan, scanline texture inside glyphs.
4. **Evidence device:** every money claim as a physical document — count-up number (Indian grouping), VERIFIED stamp, clipboard proposal with yellow-highlighter key line, real headline screenshot with the number blue-highlighted and the rest blurred.
5. **Logo-face characters:** black circle + company logo over the head; no faces needed.
6. **Cut pacing:** 42 cuts/min, mean 1.40 s; hold 3–3.5 s on evidence shots; stutter-cut (3 cuts in <1 s) on the reframe line.
7. **Audio:** continuous narration over a dark unmetered bed (no beat — cut on narration onsets); whoosh/impact on cuts and card entrances.
8. **Colour:** alternate near-black and near-white acts; keep saturation near zero; one yellow highlighter + one green stamp as the only warm accents.
9. **Ending:** twist line over a famous meme clip (typing = speed), punchline over a second unrelated clip; letterbox both.

## UNCERTAINTY / TO CONFIRM

- AI vs staged photo for the desk/clipboard plates and cartoon sky (see Verdict) — needs source assets.
- Dedicated SFX count and music key/BPM — needs separated stems (never produced; OOM).
- The vintage anime clip's title (1970s–80s style, letterboxed) — not identified.
- Exact serif (looks like Playfair Display; not font-matched).
- Whether the "86X" caption and a few inferred caption words ("times") appear exactly as logged — 1 fps sampling can miss a 0.4 s word.

## FILES IN THIS FOLDER

- `report.md` / `report.html` — this breakdown
- `breakdown.json` — structured data (video, 53 shots with labels, audio, typography, verdict, build rules)
- `storyboard.jpg` — 74-frame contact sheet (1 fps)
- `shots/` — 53 stills, one per shot (`shot_01.jpg` … `shot_53.jpg`)
- `stems/original.wav` — original audio (16 kHz mono); vocals/music stems NOT produced (OOM — see Method)
- `packaging/timeline.json` — caption-word cues (Whisper word timings), display cards, clipboard highlights
- `manual-frames/` — 74 1-fps frames + `audio.wav`
- `whisper-transcript.txt` — full transcript with word timings (Whisper-tiny)
- `audio-analysis.txt`, `audio-key-sfx.txt`, `stage-analysis.txt` — audio + colour forensics
- `measure-type*.txt`, `crop-*.jpg` — typography measurement evidence
- `scdet.log`, `cuts.txt`, `shots-index.json` — cut detection
- `decompose.log` — rea-video log (exit 137)
