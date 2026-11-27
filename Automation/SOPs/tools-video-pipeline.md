# Video Pipeline Research — Faceless Reels/Shorts (stock + captions + TTS)

Research date: 2026-09-21. Target output: 9:16 (1080×1920) MP4s, 30–60s, stock footage + word-level captions + neural voiceover.

## Building blocks

| Component | Best open option | Notes |
|---|---|---|
| **Render engine** | **moviepy + FFmpeg** (Python) | Scriptable, no lock-in. Remotion (React) is the alternative if the team prefers JS + programmatic text layouts |
| **Voiceover** | **Piper TTS** | `pip install piper-tts`; ONNX, CPU-only, ~9x realtime; voices on HF (`rhasspy/piper-voices`); en_US-lessac/amy medium ~60MB. Caveat: Open Home Foundation seeking maintainers (2026) — still actively released (v1.8.0, Sep 2026) |
| **Alt voiceover** | Coqui XTTS / edge-tts | Coqui = better quality but heavier; edge-tts = free Microsoft voices via API (UNVERIFIED stability) |
| **Captions** | **faster-whisper** | Word-level timestamps → burned-in karaoke-style captions, the faceless-news standard |
| **Stock footage** | **Pexels Video API** (free key) + Pixabay fallback | Free developer keys; rate limits apply (UNVERIFIED exact quota — check console) |
| **Music bed** | CC0 lo-fi from public sources | Mix at ~10% under narration |
| **Editor fallback (manual)** | **CapCut** | Free tier: full timeline editor, auto-captions (capped), 1080p export, **no watermark on standard exports**; Pro ~$8–20/mo (regional) adds unlimited AI caps + 4K. Not scriptable — manual polish only |

## Ready-made open-source pipelines (don't reinvent)

- **github.com/AbdullahNaveed/ai-shorts-generator** — closest to our needs: topic → script → Pexels stock (or AI visuals via fal) → AI voiceover → auto captions → 1080×1920 `final.mp4` + script.json platform copy; has batch mode (`batch 7`), library fetch, review dashboard. Study this first.
- **github.com/mutonby/openshorts** — self-host Docker, viral-moment detection, faster-whisper captions, FFmpeg assembly, publishes to TikTok/Reels/Shorts. More for clipping long video than news-generation.
- **github.com/calesthio/OpenMontage** — agentic video studio (700+ skill files), zero-key defaults: Piper TTS + Pexels/Archive.org + Remotion + FFmpeg. Heavyweight but good pattern library.
- **github.com/LeFrancilien/remotion-reels-starter** — minimal Remotion 9:16 template, JSON-driven variants, `npx remotion render`.

## Recommended pipeline (scriptable, all-open)

1. **Script**: LLM writes 40–60s script from approved draft (hook first 3s, curiosity gap, reveal at end per our doctrine) → `script.txt`
2. **Voiceover**: Piper TTS (en_US-lessac-medium or amy) → `voice.wav`; measure duration → drives edit timing
3. **B-roll**: Pexels API keyword search → download 3–5 vertical clips → scene-cut to script beats, zoom-pan (Ken Burns) via FFmpeg
4. **Captions**: faster-whisper on `voice.wav` → word-level ASS → burned karaoke captions (big, centered-lower, high-contrast)
5. **Assemble**: moviepy/FFmpeg — 1080×1920, captions, hook text overlay frame 0–3s, music at −20dB, loudness normalize, export H.264
6. **Package**: emit `final.mp4` + caption text + hashtags → hand to scheduler (Publer/Metricool accept video via API)

All steps are cron-able on the Linux sandbox. GPU not required.

## CapCut status (2026)

ByteDance-owned; free tier genuinely usable (1080p, no watermark on standard exports, auto-captions with monthly caps); Pro ~$7.99–19.99/mo depending on region/subscription channel — UNVERIFIED exact India price. Best use: **human review/polish pass** on pipeline output, not the pipeline itself.

## Sources

- github.com/AbdullahNaveed/ai-shorts-generator (crawled Sep 2026): end-to-end OSS pipeline design
- github.com/mutonby/openshorts (Sep 2026): faster-whisper + FFmpeg assembly, self-host
- github.com/calesthio/OpenMontage (2026): zero-key stack (Piper + Pexels + Remotion + FFmpeg)
- piper-tts 1.8.0, libraries.io (Sep 2026): releases, maintainer search notice
- github.com/septa-serpenta-seraph/vesper SKILL.md (Sep 2026): Piper CPU performance (9x realtime), install notes
- github.com/jxl0424/youtubeshortautomation (Sep 2026): Pexels→Pollinations fallback, edge-tts zero-setup, moviepy render
- iconpolls.com CapCut review (Apr 2026), gamsgo.com CapCut pricing (2026), pixelpulseservices.com (Sep 2026), mobileappdaily.com (2026): free tier scope, Pro pricing ranges, watermark status

---
> Related: [STRATEGY_SYNTHESIS.md](STRATEGY_SYNTHESIS.md) — unified 30-day plan, cadence table, and scheduler pick.
