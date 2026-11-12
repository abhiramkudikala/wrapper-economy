# Blind voice test — The Wrapper Economy narrator voice

**Date:** 2026-11-11 (test run overnight Nov 10–11)
**Sample line (identical in every render):** "What if the AI race starts making your next car more expensive — or harder to manufacture?"
**Method:** Each voice rendered the exact same line, no other changes. Audio was analysed acoustically (F0/pitch track, pace, dynamic range, pause structure, spectral centroid) — not a human ear test. Scores are 1–5 per criterion, from the acoustic evidence. Abhiram should listen to the top 2 on phone speakers and pick one.

## Results

### 1. Kokoro `am_michael` — TOTAL 19/20 — TOP 2
- File: `~/workspace/content-creation/voice-test/kokoro-am_michael/sample.wav`
- Duration 5.97s, pace 2.85 wps (slowest, most measured), 24 kHz
- F0 mean 122 Hz, std 37 Hz, range 74–400 Hz; dynamic range 20.2 dB (widest); silence 0.22; centroid 3236 Hz
- Human 5 — good pitch variation + widest dynamic range + natural pauses
- Calm 5 — slowest pace, most measured delivery
- Stable 5 — consistent, controlled, most narrator-like
- Not robotic 4 — clearly natural intonation, slightly less pitch variation than Chatterbox
- One line: The calmest, most stable, most narrator-like voice. Best balance of human + calm + stable.

### 2. Chatterbox default (no reference clip, no cloning) — TOTAL 17/20 — TOP 2
- File: `~/workspace/content-creation/voice-test/chatterbox-default/sample.wav`
- Duration 4.80s, pace 3.54 wps (fastest), 24 kHz
- F0 mean 141 Hz, std 43 Hz (highest pitch variation), range 60–267 Hz; dynamic range 15.2 dB; silence 0.10; centroid 2578 Hz
- Human 5 — highest pitch variation, most expressive intonation
- Calm 3 — fastest pace, fewest pauses; hurried, less calm than am_michael
- Stable 4 — consistent loudness, moderate dynamic range
- Not robotic 5 — most natural intonation contour of the four
- One line: The most human/expressive intonation, but the fastest and least calm. Best prosody, weakest pacing.
- Note: Chatterbox 0.1.7 installed in `~/chatterbox-env` (pip install took ~30 min; CUDA torch stack ~6 GB; model weights ~3 GB in `~/.cache/huggingface`). Render took ~23 min total (mostly the one-time model download). Future renders reuse the cached weights and will be much faster.

### 3. Kokoro `af_bella` — TOTAL 15/20
- File: `~/workspace/content-creation/voice-test/kokoro-af_bella/sample.wav`
- Duration 5.46s, pace 3.11 wps, 24 kHz
- F0 mean 208 Hz, std 36 Hz, range 68–400 Hz; dynamic range 16.2 dB; silence 0.13; centroid 4136 Hz (brightest — clearest on phone speakers)
- Human 4 / Calm 3 / Stable 4 / Not robotic 4
- One line: Bright and clear on phone speakers, good variation, but faster and fewer pauses than am_michael; a female voice, which changes the channel's narrator identity.

### 4. Kokoro `am_onyx` — TOTAL 10/20
- File: `~/workspace/content-creation/voice-test/kokoro-am_onyx/sample.wav`
- Duration 5.70s, pace 2.98 wps, 24 kHz
- F0 mean 90 Hz, std 12 Hz (very flat/monotone), range 60–124 Hz; dynamic range 17.3 dB; silence 0.27; centroid 1885 Hz (darkest — most muffled on phone speakers)
- Human 2 / Calm 3 / Stable 3 / Not robotic 2
- One line: Deep voice, but the flattest pitch (std 12 Hz) — the most monotone/robotic of the four, and the darkest on phone speakers. Not recommended.

## Kitten TTS 2
- NOT tested. Not installed in this workspace (checked system Python and the whispenv). Per the task, it was not installed and did not block the test.

## Top 2 (for Abhiram to pick)
1. **Kokoro `am_michael`** (19/20) — calmest, most stable, most narrator-like.
2. **Chatterbox default** (17/20) — most human intonation, but faster/less calm.

## Addendum — Chatterbox variants (2026-11-11, after Abhiram confirmed Chatterbox as the provider)

Abhiram chose Chatterbox as the provider (not Kokoro am_michael) and asked to hear the other Chatterbox model default voices. Same sample line, same method, no reference clip, no cloning. Nano is NOT available in chatterbox-tts 0.1.7 (no nano module in the package) — not tested.

### Chatterbox Turbo default — TOTAL 17/20 (same as Chatterbox default)
- Files: `voice-test/chatterbox-turbo/sample.wav` (458K) + `sample.mp3`
- Duration 4.88s, pace 3.48 wps, 24 kHz
- F0 mean 218.3 Hz, std 44.2 Hz (highest pitch variation), range 65–351 Hz; dynamic range 43.2 dB (narrowest — most consistent loudness); silence 0.07; centroid 2573 Hz (brightest — clearest on phone speakers)
- RMS 0.043, peak 0.459 (−6.8 dB) — noticeably quieter output than the other two; level is normalised to −14 LUFS in production so this is not a blocker
- Human 5 / Calm 3 / Stable 4 / Not robotic 5
- One line: Same total as the original Chatterbox default, but a different character — higher-pitched (218 Hz mean vs 143 Hz), brightest on phone speakers, most consistent loudness. Expressive, but the higher pitch gives it less narrator gravitas.
- Verdict: **about the same as Chatterbox default (17/20)** — not better, not worse, just a different voice.

### Chatterbox Multilingual V3 default (English) — TOTAL 16/20
- Files: `voice-test/chatterbox-multilingual/sample.wav` (496K) + `sample.mp3`
- Duration 5.28s, pace 3.22 wps (slowest of the three Chatterbox voices), 24 kHz
- F0 mean 170.6 Hz, std 35.5 Hz, range 115–274 Hz; dynamic range 52.2 dB; silence 0.12 (most pauses); centroid 2112 Hz (darkest — least bright on phone speakers)
- RMS 0.126, peak 0.994 (−0.1 dB) — loud, near full scale; watch for clipping on peaks in production
- Human 4 / Calm 4 / Stable 4 / Not robotic 4
- One line: The calmest of the three Chatterbox voices (slowest pace, most pauses), but the least expressive (lowest pitch variation) and the darkest on phone speakers.
- Verdict: **slightly worse than Chatterbox default (17/20)** — calmer, but less expressive and less clear on phone speakers.

### Chatterbox Nano
- NOT tested. Not available in chatterbox-tts 0.1.7 (no nano module in the installed package). Do not block on it.

### How the variants were run
- `chatterbox-tts` 0.1.7 in `~/chatterbox-env`, device="cpu". Turbo: `ChatterboxTurboTTS.from_pretrained(device="cpu")`, `generate(TEXT)` with NO `audio_prompt_path`. Multilingual: `ChatterboxMultilingualTTS.from_pretrained(device="cpu")`, `generate(TEXT, language_id="en")` with NO `audio_prompt_path`.
- Turbo model weights (~3.8 GB) downloaded from Hugging Face on first use (~23 min through the proxy). Multilingual uses the same `ResembleAI/chatterbox` repo; its tokenizer needed a one-time Chinese segmenter model (`spacy_ontonotes.zip`, 33 MB) that timed out on first load — fixed by downloading it directly with curl into `~/.pkuseg/` and verifying the SHA256 hash, then re-running. Render script: `voice-test/render-chatterbox-variants.py` (Turbo) and `voice-test/render-chatterbox-multilingual.py` (MTL). Analysis: `voice-test/analyse.py` (same metrics as the first test; F0/pace match the first test's method closely — Chatterbox default re-measured at F0 mean 142.7 Hz / std 43.5 / pace 3.54 wps, vs 141 / 43 / 3.54 in the first test).
- No voice was cloned. No reference recording was used. No video was rebuilt. Nothing was published, scheduled, or queued.

## How the test was run
- Kokoro: `kokoro-onnx` 0.6.1 + onnxruntime in `~/whispenv`, model `~/.cache/hyperframes/tts/models/kokoro-v1.0.onnx`, voices `~/.cache/hyperframes/tts/voices/voices-v1.0.bin`, speed 1.0, lang en-us. Same setup as previous Wrapper Economy videos.
- Chatterbox: `chatterbox-tts` 0.1.7 in `~/chatterbox-env`, `ChatterboxTTS.from_pretrained(device="cpu")`, `model.generate(TEXT)` with NO `audio_prompt_path` (default voice, no cloning). Install required `TMPDIR=~/tmp` (system /tmp is a 512M tmpfs and the first install failed with "No space left on device").
- Analysis: `/tmp/voice-test/analyse.py` (F0 via autocorrelation, RMS/dynamic range, silence fraction, spectral centroid). All files are the same text, so differences are the voice, not the words.
- No voice was cloned. No reference recording was used. No video was rebuilt. Nothing was published, scheduled, or queued.
