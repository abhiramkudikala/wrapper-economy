---
name: paper-reel-local
description: Make a faceless 18-25s vertical reel in the cut-paper style: flat textured paper shapes, a small mascot per scene, a header sign, counters, rubber stamps, and word-by-word paper caption chips, all drawn in code and rendered locally. Use when the user asks for a paper, cutout, or Khan Academy style explainer reel with no face and no footage. For diagram-driven machine explainers use anatomy; for chart/stick-figure shorts use faceless-shorts-tsx.
---

# Paper reel, local

Every spoken line is one scene. Props, stamps, and counters land on the word that names them. Fully local, no paid API keys.

## House rules (override the upstream method)
- **Gate A first.** Script from Abhiram's thought, approved before drawing. Gate B for the scene plan.
- **Voice:** Chatterbox is the locked TTS. Kokoro `af_heart` is the fallback. The upstream default voices are not used.
- **Word timing** for captions comes from local Whisper alignment on the actual generated audio. Never estimate when a voice track exists.
- **No em dashes** in audience-visible text.
- **Never promise "comment a keyword and I'll DM you the link."** The upstream CTA pattern is banned unless comment-to-DM is actually live at post time. End on the payoff instead.
- **Static solid stages only.** Paper textures are elements, not moving backdrops.
- **Editable deliverables mandatory:** script JSON, scene file, word timings, voice takes, and the build project beside `final.mp4`.
- **Never publish or schedule** without Abhiram's go.

## Install (one time)
Upstream is MIT, pinned at `9c5bc57`:
```sh
git clone https://github.com/haiderfarooq3/paper-reel.git vendor/paper-reel
```
Run `$REEL doctor` first (`REEL=<upstream>/skills/paper-reel/bin/reel`). It checks node, ffmpeg, Playwright/Chromium, Whisper, Kokoro, and fonts, and prints the exact install command for anything missing. Stop and fix before drawing.

## Flow
1. **Script (6-8 lines, 18-25s, ~3.5 words/sec):** hook with the payoff in one line → how it works in 2-3 concrete steps → one honest catch → the kicker → end on the payoff. Every factual claim checked against a primary source first. Write numbers the way they are said. Avoid words the TTS mangles, verified by reading the alignment output.
2. **Voice + timing:** generate one take per line with Chatterbox, join into one voice track, then align with local Whisper to get every word's start time. Check the "words heard" count and the heard text. Reword and regenerate only the bad lines.
3. **Scenes:** one scene function per line id, in order. Each scene needs a full-bleed world with one visual metaphor, a 2-5 word header sign, one hero prop cued on a spoken word, the mascot with a different hat per scene, at least three background details, and the paper caption chips drawn last. Keep the bottom-left caption band clear of other text.
4. **Check, then export:** stills at representative timestamps, viewed at phone scale. `$REEL check` must report `text: PASS` and `deterministic: true`. Fix overlaps by moving props, never captions. Then export 1080x1920 30fps at -14 LUFS.
5. **Deliver:** MP4, contact strip, check numbers, the weakest shot, and a caption. State plainly that the mix was not heard and ask Abhiram to listen.

## Provenance
Adapted from `haiderfarooq3/paper-reel`, commit `9c5bc57`, MIT (renderer and tools vendored upstream from the MIT `animate` skill; see upstream NOTICE.md). Changes: Chatterbox voice replaces Kokoro; keyword CTA banned under the promise rule; house rules, Gate A/B, and editable deliverables added.
