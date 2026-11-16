---
name: faceless-shorts-tsx
description: Fully code-drawn faceless vertical shorts (1080x1920, ~40s) built as one Remotion composition from a beats contract, with a hook frame that is fully composed at frame 0 and a last frame that loops back into it. Use when the user wants a stick-figure, diagram, chart, or kinetic-type short made entirely in code with no footage, no face, and no stock. For paper-cutout reels use paper-reel-local; for code-drawn machines use anatomy.
---

# Faceless shorts, fully in code

No footage, no stock, no face. One short is one Remotion composition driven by a `beats.json` contract. Voice and SFX are layered after the visual render.

## House rules (override the upstream method)
- **Gate A first.** Script from Abhiram's thought, short, approved before any build. Gate B for the storyboard.
- **Voice:** Chatterbox is the locked TTS. Kokoro `af_heart` is the fallback. Never substitute ElevenLabs or another voice without asking.
- **Word-exact captions** land on the real spoken word timings. Never estimate when a voice track exists.
- **Static solid backgrounds only.** No animated or shader backdrops.
- **One caption system:** Inter 800 word-synced, active word is bold with the restrained corner-dotted selection box, never a flood highlight.
- **No em dashes** in any audience-visible text.
- **Editable deliverables are mandatory** beside `final.mp4`: `script.md`, `beats.json`, the composition `.tsx`, word-timing file, SFX plan, and asset manifest.
- **Never publish or schedule** without Abhiram's go.

## Install (one time)
Upstream is MIT, pinned at `773054b`:
```sh
git clone https://github.com/hassancs91/claude-faceless-shorts-creator.git vendor/faceless-shorts
```
Run from that repo root; tools are stdlib Python 3.10+, `ffmpeg` and `node` on PATH. Keys live in the environment, never in files.

## Flow
1. **Script + beats** (~38-42s, ~100 words, ~2.7 words/sec): HOOK (0-3.4s, frame 0 fully composed, payoff already visible) → SETUP → optional QUIZ pause card → REVEAL in 2-4 word-synced steps → TWIST → LOOP (last frame equals frame 0). End on the payoff line. No "comment below" or "what should I do next" outro.
2. **Composition:** one `.tsx`, 1080x1920 @30. Beats are `<Sequence>` scenes over ONE persistent canvas so the board/equation is the continuity device. Captions and progress bar mount at the ROOT on global time. Frames inside a Sequence are local: `local_f = global_s*fps - sequence_from`. Check every cue twice. Keep critical visuals out of the bottom 340px and right 160px.
3. **QA:** render stills at frame 0, every beat boundary, hero frames, and the last frame. READ each one at phone scale. Check frame 0 is composed, each reveal lands on its beat, nothing covers the payoff, and the loop frame matches frame 0. Fix and re-render stills before the full render.
4. **Voice:** generate Chatterbox lines per VO line with word timings, write them into `beats.json` and the generated word-timing file, then re-render so captions land on the exact word. Mux voice with ffmpeg. Loudness -14 LUFS.
5. **SFX:** library-first cue sheet on the global timeline. Cue times from exact landing frames: `at_s = (move.at + move.dur + sequence_from) / fps`. Audition before calling it final.
6. **Deliver:** MP4 + all editable source files. State what you could not verify (for example, you cannot hear the mix) and ask Abhiram to listen.

## Common failure modes
- Local versus global frame math is the recurring bug. Convert every beat cue.
- Frame 0 must already show the payoff; a fade from black kills the hook.
- A caption or counter covering the payoff element is a FAIL.
- Do not pad the tail. End shortly after the payoff.

## Provenance
Adapted from `hassancs91/claude-faceless-shorts-creator`, skill `make-short`, commit `773054b`, MIT. Changes: Chatterbox voice replaces ElevenLabs; house rules, Gate A/B, editable deliverables, and the no-CTA rule added; upstream `IDEAS.md` and niche libraries left in the upstream repo.
