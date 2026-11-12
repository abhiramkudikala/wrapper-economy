---
name: claude-ai-music-skills
description: Write music-bed briefs and mix/master finished video audio to −14 LUFS with free ffmpeg tooling, adapted from a Suno album pipeline. Use when a video needs a composed music bed brief (for Suno or ElevenLabs generation), or when mixing VO + music + SFX into the final −14 LUFS master — at storyboard time (brief the bed) and at build/QA time (duck, loudness-check, master). Generation itself is NOT free or automatic: Suno needs an account and a paid plan for releasable audio.
---

# Music-bed briefs + free mix/master (adapted)

> **Source:** [bitwize-music-studio/claude-ai-music-skills](https://github.com/bitwize-music-studio/claude-ai-music-skills) (CC0, public domain), adapted for 45–60s faceless explainer videos. Only two parts are adapted here: the **suno-engineer prompt/brief structure** and the **mastering/mix loudness chain** (rebuilt on ffmpeg, no paid tools). The rest of the upstream project — the 53-skill album pipeline, the Python MCP server (80+ tools), parallel research agents, lyric writing, release/promo prep, sheet music — is **deliberately NOT included**: it builds full albums, and our unit is one 45–60s video. Do not re-add it without Abhiram's say-so.

## Permanent rules (never overridden by the upstream skill)

- **Script first, Gate A before building; storyboard approved at Gate B.** Brief the music bed in the storyboard (mood, arc, exclusions) — never generate or master audio before Gate B.
- **Sync exact:** every on-screen display and every SFX lands EXACTLY when the voice says it — word-timed from whisper timings only, never before the voice; one display per spoken phrase.
- **NEVER "The Wrapper Economy" in a video. NO source/credit text on any frame** (credits go in the publish pack only).
- **Real photos/PNGs for hero objects**, never code-drawn vectors/emojis/SVG stand-ins. Code graphics for diagrams only.
- **Vary transitions, never the same twice in a row; camera movement in every shot; visuals must LOOK like the thing; first 3 seconds a top-notch showstopper.**
- **9:16, 1080×1920, 30fps; −14 LUFS; no invented facts** (every number maps to a verified claim id).
- **AUDIO-SPECIFIC:** any new music/SFX must duck under VO the same way (music ~20dB below VO, +6dB duck under speech) and the final mix must still hit −14 LUFS. **Any AI voice must never replace Abhiram's own voice for finals** — Kokoro is the placeholder, his voice is the plan. This skill never generates voice.

## When to use it

| Moment | What it does |
|---|---|
| Storyboard (stage 5) | Write the bed brief (below) into `05-storyboard/storyboard.md` next to the shot list |
| Build (stage 6) | Generate the bed per the brief (Suno or ElevenLabs — see Cost/keys), place SFX, mix with the ffmpeg recipe |
| QA (stage 7) | Run the loudness + QC checks; fix and re-verify before sign-off |

Use it whenever a video needs a composed bed or a verified final mix. Do NOT use it for lyrics, songs with vocals, albums, or anything longer than a video bed — our beds are instrumental, 45–60s, wordless.

## Cost / keys — read this before generating anything

### Suno generation (the upstream default) — NOT free for published videos

- **No Suno account exists and none has been created.** Generation happens manually on Suno's site (the upstream project has no official Suno API and refuses wrapper APIs — generation is a manual hop; the listening/approval gate is permanent and never automated away).
- **Free Suno account:** v6-mini model only. Output is **not releasable** — trial downloads (7 lifetime) are personal-use only, no commercial rights. Free-tier audio is fine for sketches and internal listening tests, **NOT for videos published on his public accounts**.
- **Releasable audio needs Suno Pro/Premier:** v6 (flagship) / v6-wild (experimental character), 10 credits per generation, 20 with Max Mode. Commercial use attaches to the paid subscription that generated it — confirm the plan grants it before publishing.
- **Re-activation in one step (when a Suno plan exists):** create the account / upgrade at suno.com, generate on the Create page in Advanced Mode with the brief below, download WAV, import to `03-assets/audio/`. No key, no API setup, no code — the brief is the interface.
- **Never use a third-party "Suno API" wrapper.** The upstream project documents why: wrappers have no clear chain of rights, so published audio could face a takedown with the risk landing on the publisher. If it isn't Suno's own site, don't use it.

### The parts of this skill that ARE free, right now

- **The bed-brief structure** (below) — free, usable with any generator (Suno, ElevenLabs Music, or a human composer).
- **The mix/master chain** (below) — free, runs on system ffmpeg, no pip installs, no accounts, no credits. This is the part that changes what our audio can do today: verified −14 LUFS masters with proper VO ducking, instead of hand-set levels.

## Part 1 — The bed brief (write at storyboard time)

Adapted from the upstream `suno-engineer` skill. A bed brief has four blocks; write all four into the storyboard before any generation.

### 1. Style box — `[Mood/energy]. [Genre/instrumentation]. [Production notes]`

- Put the mood FIRST, then genre, then production. Every descriptor must add distinct information — collapse synonym-piles ("tense, dramatic, intense, epic" is one mood said four ways).
- 2–3 genre descriptors max; 2–3 instruments max. Example: `"Tense then warm and curious. Minimal electronic, low pulsing synth, soft pads. Modern production, instrumental, no vocals."`
- **Never put a real artist or band name in the brief** — Suno rewrites it and the gate blocks it. Describe the sound instead.
- State tempo and density explicitly — generators default slow/sparse/long when the brief leaves them open: `"~100 BPM, driving"` or `"slow, sparse, 60 seconds"`.

### 2. Structure — section tags with performance cues

For a 45–60s instrumental bed, three sections is enough. Append a brief delivery cue to each tag — this is how the emotional arc is carried; bare `[Intro]`/`[Outro]` tags produce flat output.

```
[Intro - tense, minimal]
[Main Theme - opening up, warm]
[Outro - calm resolve]
[End]
```

Rules: section tags only, no parenthetical stage directions (a sung-lyrics generator would sing them); `[End]` is the strongest stop signal — always close with it. For a bed that must hit a target length, section count is the primary lever: fewer tags = shorter bed; generate slightly long and trim/fade to exact length in the mix.

### 3. Exclude styles — 2–4 items max, bare elements

`no vocals, no drums, no choir` — write bare elements, never "no …" phrasing inside an Exclude Styles field (the field IS the negation). Always record the block even when empty: write `(none)` so a later reader knows it was considered, not skipped. Auto-consider: sparse bed → `aggressive vocals, heavy drums`; a cappella-style → `instruments`.

### 4. Generation settings — fill the table every time

| Setting | Rule for our beds |
|---|---|
| Model | Suno v6 for a finished bed (Pro/Premier); v6-mini only for free sketches (not releasable); v6-wild first pass only if v6 plays the sound too safe |
| Variety | **Off**, always, when the brief was engineered — otherwise the generator rewrites the style box |
| Max Mode | On for beds over ~2:00 (not our case — ours are ≤60s, leave Off) |
| Duration | Auto, unless a target is set; section count + trim is safer than a hard cut |
| Instrumental | **On** — beds are wordless by definition |

Record the brief + settings + generation log (model, date, take rating) in `03-assets/manifest.json` so the bed can be regenerated identically.

### Prompting fixes (when a take misses)

- **Wrong genre:** be more specific with genre (one more subgenre modifier, not five).
- **Too slow/sparse/long:** state tempo, density, and length in the style box.
- **Unwanted element:** add it to Exclude Styles (max 2–4) and lean out the style box.
- **Flat arc:** sharpen the per-section performance cues — the arc lives in the cues, not in a longer adjective list.
- Change ONE thing per regeneration pass. Log each attempt.

## Part 2 — The free mix/master chain (ffmpeg, no installs)

Upstream mastering uses Python (`pyloudnorm`, `matchering`) behind an MCP server — **not installed here and not needed**. The same targets are reachable with system ffmpeg, which is already present. This chain is the free, working replacement.

### Targets (match video-design-system)

- Integrated loudness **−14 LUFS** (±0.5 dB), true peak **< −1.0 dBTP**.
- Music ~20dB below VO, ducked a further 6dB under speech (sidechain from VO).
- SFX under VO, never masking a word.

### Step 1 — Duck the bed under VO (sidechain compression)

```bash
# vo.wav = narration (Kokoro draft or Abhiram's final take)
# bed.wav = music bed, sfx.wav = mixed SFX (or fold SFX into the bed first)
ffmpeg -i vo.wav -i bed.wav -filter_complex \
  "[1:a]sidechaincompress=threshold=0.05:ratio=4:attack=20:release=250:makeup=0[ducked]; \
   [0:a][ducked]amix=inputs=2:duration=first:normalize=0[mix]" \
  -map "[mix]" mix-ducked.wav
```

Notes: this ffmpeg build (8.1.2) names the filter `sidechaincompress` (older builds call it `sidechaincompressor` — if the command fails with "No such filter", swap the name). `threshold`/`ratio` set the duck depth (~6dB under speech); `attack` 20ms keeps the duck from clipping word onsets; `release` 250ms lets the bed breathe back between phrases. If the bed still masks VO, lower the bed first with `volume=0.1` (≈ −20dB) BEFORE the sidechain — ducking is the second 6dB, not the whole 20dB.

### Step 2 — Loudness-normalize the final mix to −14 LUFS

```bash
# Two-pass loudnorm: measure, then normalize (single-pass with dynamic normalization
# is acceptable for short videos, but two-pass is exact)
ffmpeg -i mix-ducked.wav -af loudnorm=I=-14:TP=-1.0:LRA=11:print_format=json -f null - 2>&1 | grep -A12 Parsed
ffmpeg -i mix-ducked.wav -af loudnorm=I=-14:TP=-1.0:LRA=11:measured_I=<I>:measured_TP=<TP>:measured_LRA=<LRA>:measured_thresh=<THRESH>:offset=<OFFSET>:linear=true -ar 48000 final-mix.wav
```

Fill the `measured_*` values from the first pass. `TP=-1.0` caps true peak at −1.0 dBTP. Output 48 kHz to match the video pipeline.

### Step 3 — Verify (never ship on ear alone)

```bash
ffmpeg -i final-mix.wav -af loudnorm=I=-14:TP=-1.0:LRA=11:print_format=json -f null - 2>&1 | grep -E "Input Integrated|Input True Peak|Target Offset"
# Pass: Input Integrated ≈ −14.0 LUFS (±0.5), Input True Peak < −1.0 dBTP
```

### Step 4 — Mono fold-down check (phone-speaker sanity)

```bash
ffmpeg -i final-mix.wav -af "pan=mono|c0=0.5*c0+0.5*c1" -f null -
# Listen to a mono render on a phone speaker: if the bed or an SFX vanishes,
# there is phase cancellation — re-check the source stem, do not just turn it up.
```

### QC checklist (before sign-off)

- [ ] Integrated loudness −14.0 ± 0.5 LUFS; true peak < −1.0 dBTP
- [ ] No clipping or distortion; no internal silence gaps
- [ ] Music sits ~20dB under VO and audibly ducks under speech
- [ ] SFX land exactly on their storyboard word (whisper-timed), never early
- [ ] Bed/SFX vanish-test: mute the bed — VO must stay fully intelligible alone
- [ ] Mono fold-down: nothing essential disappears

Record the measured LUFS/true-peak numbers in `07-qa/qa-report.md`.

## Reference files (upstream, read-only)

Full prompting detail lives in the cloned repo — read it when a brief needs more than the structure above:

| File | Contents |
|---|---|
| `~/workspace/tools/claude-ai-music-skills/reference/suno/best-practices.md` | Full Suno prompting guide (v6 family) |
| `~/workspace/tools/claude-ai-music-skills/reference/suno/models.md` | Model catalog: v6 / v6-wild / v6-mini / Custom Models, tiers, quirks |
| `~/workspace/tools/claude-ai-music-skills/reference/suno/structure-tags.md` | All section tags + performance cues |
| `~/workspace/tools/claude-ai-music-skills/reference/suno/voice-tags.md` | Vocal descriptors (only if a bed ever needs a vocal texture — beds are instrumental by default) |
| `~/workspace/tools/claude-ai-music-skills/reference/suno/genre-list.md` | 500+ genres |
| `~/workspace/tools/claude-ai-music-skills/skills/mastering-engineer/genre-presets.md` | Genre mastering presets (targets per genre; streaming default −14 LUFS) |

Upstream paths use `${CLAUDE_PLUGIN_ROOT}` — read that as `~/workspace/tools/claude-ai-music-skills/`. Upstream MCP tools (`master_audio`, `analyze_audio`, `qc_audio`) are NOT available here; the ffmpeg chain above replaces them.

## What this skill does NOT do

- No lyrics, no songs with vocals, no albums, no release/promo workflow — our unit is one 45–60s instrumental bed.
- No Suno generation from inside the terminal — generation is a manual hop on Suno's site, and the human listening gate stays.
- No voice work of any kind — Abhiram voices finals; Kokoro is the draft placeholder.
- No watermark/fingerprint removal — never describe or perform such a step; Suno's terms prohibit it.
- No third-party Suno wrapper APIs — no clear chain of rights (see Cost/keys).
