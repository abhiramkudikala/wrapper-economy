---
name: elevenlabs-skills
description: Generate sound effects and music beds with ElevenLabs (text-to-SFX v3 and Eleven Music v2.5) for 9:16 explainer videos. Use when a video needs a custom whoosh, tick, impact, ambient bed, or a composed music bed that HyperFrames' bundled assets cannot cover — at storyboard time (plan the sounds) and at build time (generate + mix them in). SFX + music ONLY; never voice — Abhiram voices finals himself and Kokoro is the placeholder.
---

# ElevenLabs SFX + music (adapted)

> **Source:** [elevenlabs/skills](https://github.com/elevenlabs/skills) (MIT license), adapted for this video stack. Only the `sound-effects` and `music` sub-skills are adapted here. The repo's other 10 sub-skills — text-to-speech, speech-to-text, speech-engine, realtime, agents, voice-changer, voice-isolator, dubbing, onboarding, setup-api-key — are **deliberately NOT included**: this stack never generates voice (Abhiram voices finals; Kokoro is the draft placeholder) and never dubs or runs voice agents. Do not re-add them without Abhiram's say-so.

## Permanent rules (never overridden by the upstream skill)

- **Script first, Gate A before building; storyboard approved at Gate B.** Plan every SFX/music cue in the storyboard (which shot, which sound, at which word) — never generate audio before Gate B.
- **Sync exact:** every sound lands EXACTLY when the voice says the word it belongs to — word-timed from whisper timings only, never before the voice; one display/sound per spoken phrase.
- **NEVER "The Wrapper Economy" in a video. NO source/credit text on any frame** (credits go in the publish pack only — see Cost/keys: free-plan audio needs attribution in the publish pack, never on screen).
- **Real photos/PNGs for hero objects**, never code-drawn vectors/emojis/SVG stand-ins. Code graphics for diagrams only.
- **Vary transitions, never the same twice in a row; camera movement in every shot; visuals must LOOK like the thing; first 3 seconds a top-notch showstopper.**
- **9:16, 1080×1920, 30fps; −14 LUFS; no invented facts** (every number maps to a verified claim id).
- **AUDIO-SPECIFIC:** music ~20dB below VO, ducked a further 6dB under speech; SFX sit under VO, never over it; final mix −14 LUFS, true peak < −1.0 dBTP. **Any AI voice must never replace Abhiram's own voice for finals** — this skill generates SFX and music only, never narration.

## When to use it

| Moment | What it does |
|---|---|
| Storyboard (stage 5) | List the SFX/music cues per shot in `05-storyboard/storyboard.md`: cue, prompt, duration, the exact word it lands on |
| Build (stage 6) | Generate the cues, drop them into `03-assets/audio/`, mix per the recipe below |
| QA (stage 7) | Verify levels (music −20dB under VO, duck −6dB, final −14 LUFS) before sign-off |

Use it when HyperFrames' bundled assets or hand-made ffmpeg tones cannot cover a cue — a specific impact, a textured ambient bed, a composed music bed that fits the video's arc. Do NOT use it for narration, voice cloning, dubbing, or any voice work.

## Cost / keys — read this before generating anything

- **No key is set up yet. No account has been created.** Nothing in this skill can generate audio until an `ELEVENLABS_API_KEY` exists. Do not create an account or a key on Abhiram's behalf — that is his call.
- **Free plan (exists, $0):** 10,000 credits/month, shared across all ElevenLabs products. Sound Effects cost ~200 credits per generation (≈50 SFX/month); Eleven Music costs ~900 credits/minute (≈11 min/month). **Free-plan audio has NO commercial license and must be attributed** — it may only be used for non-commercial purposes. That means: free-plan audio is fine for internal tests and drafts, **NOT for videos published on his public accounts**.
- **Published videos need a paid plan:** the commercial license starts at Starter (30,000 credits/month). Anything that ships on Instagram/X/LinkedIn must be generated under a paid plan, or replaced with a licensed/bundled asset.
- **Re-activation in one step (when a key exists):** get the key from the ElevenLabs API keys page, then `export ELEVENLABS_API_KEY="<key>"` (never paste a key into a skill file, chat log, or repo). That single env var unlocks everything below. The CLI also supports `elevenlabs auth login` (OAuth, stores credentials in the OS keyring).
- **Costs are per generation request, not per download.** Re-downloading is free; regenerating usually costs again. Generate deliberately: one good prompt per cue, not a batch of guesses.

## Setup (once a key exists)

```bash
# CLI (recommended) — reads ELEVENLABS_API_KEY automatically
npm install -g @elevenlabs/cli

# Python SDK
pip install elevenlabs

# JavaScript/TypeScript — use @elevenlabs/elevenlabs-js ONLY
# (the old `elevenlabs` npm package v1.x is deprecated; do not install it)
npm install @elevenlabs/elevenlabs-js
```

Paths in this skill are adapted: project audio lives in `~/workspace/content-creation/videos/<slug>/03-assets/audio/`; upstream references live in `~/workspace/tools/elevenlabs-skills/{sound-effects,music}/`. No `~/.claude/` paths are used.

## Sound effects — `text_to_sound_effects.convert`

Model: `eleven_text_to_sound_v3` (set explicitly — follows multi-part prompts more closely than the v2 default). Duration 0.5–30s; `prompt_influence` 0–1 (default 0.3); `loop` for seamless ambient loops.

```bash
elevenlabs text-to-sound-effects convert \
  --text "Soft cinematic whoosh, airy, 0.6 seconds" \
  --model-id eleven_text_to_sound_v3 \
  --output 03-assets/audio/whoosh-transition.mp3
```

```python
from elevenlabs import ElevenLabs
client = ElevenLabs()  # reads ELEVENLABS_API_KEY from the environment
audio = client.text_to_sound_effects.convert(
    text="Soft cinematic whoosh, airy",
    model_id="eleven_text_to_sound_v3",
    duration_seconds=0.6,
    prompt_influence=0.8,
)
with open("03-assets/audio/whoosh-transition.mp3", "wb") as f:
    for chunk in audio:
        f.write(chunk)
```

Output formats: `mp3_44100_128` (default) is fine for our pipeline; use `pcm_44100` or `wav_44100` if the mix needs uncompressed source. Full list in `~/workspace/tools/elevenlabs-skills/sound-effects/SKILL.md`.

### Prompt tips (from upstream, adapted to our sound vocabulary)

- Be specific: "Heavy rain on a tin roof" > "Rain". Combine elements: "Footsteps on gravel with distant traffic". Name mood/style: "Cinematic braam, horror", "8-bit retro jump sound".
- Our three house sounds (video-design-system): **soft whoosh on transitions, tick on count-ups, one impact on the hero number**. Prompt each to match the video's tone, not a generic library default.

### House SFX prompt templates

| Cue | Prompt starter | Settings |
|---|---|---|
| Transition whoosh | "Soft cinematic whoosh, airy, quick swell and release, no impact tail" | 0.5–0.8s, prompt_influence 0.8 |
| Count-up tick | "Short clean UI tick, soft, high, single blip" | 0.3–0.5s, prompt_influence 0.8 |
| Hero-number impact | "Deep cinematic impact hit, low boom with a short tail, dramatic but not harsh" | 1.0–1.5s, prompt_influence 0.7 |
| Ambient bed loop | "Gentle <setting> ambiance, <detail>, calm, even, loopable" (e.g. "quiet office ambiance with soft keyboard taps") | 10s, `loop=True`, prompt_influence 0.5 |
| Pattern-interrupt hit (~50%) | "Short punchy riser into a soft hit, tension then release" | 1.0–2.0s, prompt_influence 0.7 |

One generation per cue per video. If a generation misses, change ONE thing in the prompt and regenerate — do not burn credits on scattershot variants.

## Music beds — `music.compose`

Model: `music_v2_5` (most advanced; pass explicitly). `music_length_ms` sets length; use composition plans for section-by-section control (up to 30 chunks, each 3s–2min, total up to 10 min).

```bash
elevenlabs music compose \
  --prompt "Tense minimal electronic bed, low pulsing synth, sparse, builds slowly, no vocals, no drums" \
  --music-length-ms 60000 \
  --model-id music_v2_5 \
  --output 03-assets/audio/music-bed.mp3
```

```python
audio = client.music.compose(
    prompt="Tense minimal electronic bed, low pulsing synth, sparse, builds slowly, no vocals, no drums",
    music_length_ms=60000,
    model_id="music_v2_5",
)
```

### Bed brief (write this at storyboard time)

Our videos need 45–60s instrumental beds, not songs. Brief every bed with four lines:

1. **Mood/arc:** one line — e.g. "tense for the hook (0–3s), opens up warm and curious by 0:15, resolves calm by 0:50".
2. **Genre + instrumentation:** 2–3 descriptors max — e.g. "minimal electronic, low pulsing synth, soft pads". Never name a real artist or band (the API rejects artist references).
3. **Production notes:** "instrumental, no vocals, no drums" (or name the drums if the video needs them); tempo if it matters ("~100 BPM, driving" / "slow, sparse").
4. **Exclusions:** what must NOT appear — e.g. "no vocals, no choir, no heavy drums".

For a bed that must change across the video, use a **composition plan** instead of one prompt: one chunk per section (`[Intro]`, `[Build]`, `[Resolve]`), each with its own `positive_styles` / `negative_styles` and `duration_ms`. First chunk's styles set the overall tone — put 6–7 styles there. Full plan format in `~/workspace/tools/elevenlabs-skills/music/SKILL.md`.

### Video-to-music (optional, key-gated)

`music.video_to_music` scores uploaded video clips (1–10 files, ≤200 MB total, ≤600s) with a description + up to 10 style tags, `add_sfx` to bake matching SFX in, and `separate_tracks` to get music and SFX as separate files for mixing. Useful only when a bed must follow real footage; the prompt-based compose above is the default.

## Mixing — the non-negotiable recipe

Generated audio is raw material, not a finished mix. Every video:

1. **Place SFX on the word** — whoosh/tick/impact start exactly on the whisper-timed word from the storyboard; never early.
2. **Duck the bed:** music ~20dB below VO at all times, ducked a further 6dB under speech (sidechain from the VO track). SFX duck under VO the same way — a tick never masks a word.
3. **Loudness:** final integrated loudness **−14 LUFS**, true peak < −1.0 dBTP. Verify with ffmpeg `loudnorm` (see `claude-ai-music-skills` for the exact command) — never ship on ear alone.
4. **File hygiene:** keep every generated file in `03-assets/audio/` with a cue name (`whoosh-transition.mp3`, `music-bed.mp3`); record the prompt + model + generation date in `03-assets/manifest.json` so a cue can be regenerated identically.

## Error handling

- **401:** invalid/missing key — check `ELEVENLABS_API_KEY` is exported; never paste the key into a file to "fix" it.
- **422:** invalid parameters — check duration range (0.5–30s SFX), `prompt_influence` 0–1, music length limits.
- **429:** rate limit / credits exhausted — stop, report the balance, do not retry in a loop.
- **`bad_prompt` / `bad_composition_plan`:** the API returns a `prompt_suggestion` — use it, don't argue with it.

## What this skill does NOT do

- No text-to-speech, no voice cloning, no voice changing, no dubbing — Abhiram voices finals; Kokoro is the draft placeholder. If a future task needs TTS, that is a separate decision, not this skill.
- No conversational agents, no realtime voice, no speech-to-text.
- No publishing: attribution for free-plan audio goes in the publish pack (`out/publish-pack.md`), never as on-screen text.
