# 06-remotion — Remotion scaffold + smoke test

Remotion 4.0.541, React 19.3.1, Node 24.22.1. Scaffolding: `npx create-video@latest --yes --blank --no-tailwind 06-remotion`.

## Layout

- `src/Root.tsx` — registers compositions
- `src/Composition.tsx` — `SmokeTest` composition (2s, 1080×1920, 30fps)
- `public/fonts/` — real copies (NOT symlinks) of Anton-Regular, Inter-Variable, JetBrainsMono-Variable woff2 from `06-build/fonts/`
- `public/vo_full.wav` — real copy (2.3 MB) of the TeraFab voiceover from `03-assets/audio/`
- `out/smoke-test.mp4` — rendered smoke test (164 KB, 1080×1920, 30fps, H.264 + AAC, 2.005s)
- `out/verify-f10.png`, `out/verify-f45.png` — frames proving the GSAP seek works

## What the smoke test proves

A GSAP timeline (`paused: true`) is SEEKED from Remotion's current frame
(`tl.seek(frame / fps)` in a `useEffect`). Frame 10 shows the text mid-fade-in
(white); frame 45 shows "TEST" turned yellow (the 1.2s colour tween) at the
scale-punch peak, with the Remotion-native progress bar at ~75%. Anton and
JetBrains Mono render correctly; the VO audio track is in the MP4.

## Render command (worked)

```bash
cd 06-remotion
TMPDIR=$HOME/workspace/.hyperframes-tmp npx remotion render SmokeTest out/smoke-test.mp4
```

## Gotchas (also in ~/workspace/custom-skills/remotion/SKILL.md)

1. Remotion's own browser download stalls on remotion.media through the
   sandbox proxy. Fixed by curling the chrome-headless-shell zip (~102 MB)
   and installing it manually at `~/.remotion/chrome-headless-shell/linux64/`
   + VERSION file `158.0.8127.2-remotion-v3`. System Chromium is a dead end
   here ("Hatch WebGL domain policy is required for browser startup").
2. `public/` symlinks are NOT followed by Remotion's bundler/renderer —
   fonts and audio must be real files in `public/`.
3. esbuild rejects absolute urls in `@font-face` — use `@remotion/fonts`
   `loadFont()` with `staticFile()` instead.
4. `/tmp` is full — always set `TMPDIR=$HOME/workspace/.hyperframes-tmp`.

## Next step (NOT done — out of scope for this task)

Build the full TeraFab composition in this project from
`../05-storyboard/storyboard.json` + `../03-assets/` (copy the media into
`public/`; port the GSAP timeline per shot, or rewrite motion with
Remotion-native `interpolate()`/`spring()`).
