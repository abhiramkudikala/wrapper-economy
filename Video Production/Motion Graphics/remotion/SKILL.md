---
name: remotion
description: Remotion 4.0.541 local skill for code-driven video builds: composition, animation, captions, and rendering, with house video rules. Use when building video in code.
---

# Remotion (local skill)

> ## House rules outrank this skill (Abhiram's orders — apply to every video build)
> - **Static solid backgrounds ONLY in video** (upload-77, 2026-11-10): white / black / one solid colour per beat. NO ShaderBackground, Pixelfx backdrop, animated gradient, particles, or drifting texture as a video background. Camera movement lives on the photo/diagram layer, never the backdrop.
> - **Captions:** ONE system everywhere — Inter 800 word-synced; active word = BOLD + restrained selection-style box (thin corner-dotted outline), NEVER the black-on-#FFD400 yellow flood box (banned). (upload-77)
> - **Watermark on all NEW video builds:** "@thewrapper.economy", bottom-right, Inter 700 ~30px, white 55–65% opacity, no box/animation, never over faces/captions. (2026-11-10 03:40)
> - **Hold the reveal** (upload-69): never show the hero in the opening frame of a video.
> - **B-roll = real evidence** (2026-11-10 04:36): real source material on screen as B-roll at the moment the VO talks about it; never just zoom a screenshot — rebuild its text as our own readable component.
> - **NEVER "The Wrapper Economy" name in a video; no source/credit text on any video frame** (credits in description only); **originality** — style/format/grammar only, never copy a reference creator's topic/title/hook/script.
> - **No-rebuild rule** (upload-73): delivered videos are NOT rebuilt for minor feedback; these rules apply to future videos only.
> - **Build contract:** sync exact / word-timed from whisper timings only, never before the voice; one display per spoken phrase; 9:16, 1080×1920, 30fps; −14 LUFS. Vary transitions, never the same twice in a row; camera movement in every shot; first 3 seconds a top-notch showstopper.

Build 9:16 videos with Remotion 4.x (React + `useCurrentFrame()` + `interpolate()`).
Source: https://github.com/remotion-dev/skills.git (cloned to
`~/workspace/tools/remotion-skills`, v4.0.541). The repo has NO GSAP coverage —
the GSAP-seek pattern below is a local integration, not a Remotion convention.

## Scaffold

```bash
npx create-video@latest --yes --blank --no-tailwind my-video
cd my-video && npm i
```

Blank template: `src/Root.tsx` registers `<Composition>`, `src/index.ts` is the
entry. Render with `npx remotion render`, preview with `npx remotion studio`.

## Composition (9:16, 30fps)

```tsx
import {Composition} from 'remotion';
<Composition
  id="TeraFab"
  component={MyComposition}
  durationInFrames={1491}   // 49.7s * 30fps
  fps={30}
  width={1080}
  height={1920}
  defaultProps={{title: 'TeraFab'}}
/>
```

## Animation — the Remotion way (preferred)

Drive everything from `useCurrentFrame()` + `interpolate()`. Never use CSS
`transition`/`animation` or Tailwind animation classes — they do not render.
Keep `useCurrentFrame()` in the smallest component that needs it. Keep
`interpolate()` inline in the `style` prop. Use the `scale` / `translate` /
`rotate` CSS properties (not `transform` strings). For scale animations use
`output: 'perceptual-scale'`.

```tsx
import {useCurrentFrame, useVideoConfig, Easing, interpolate} from 'remotion';
const frame = useCurrentFrame();
const {fps} = useVideoConfig();
opacity: interpolate(frame, [0, 2 * fps], [0, 1], {
  extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  easing: Easing.bezier(0.16, 1, 0.3, 1),
}),
scale: interpolate(frame, [0, 100], [0, 1], {
  extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  easing: Easing.spring({damping: 200}),
  output: 'perceptual-scale',
}),
```

`spring()` from `remotion` is the native spring (preferred over GSAP for
Remotion-native motion). `Easing.bezier()` / `Easing.spring()` customize timing.

## Animation — GSAP seek pattern (local integration)

When a composition already exists as a GSAP timeline (e.g. ported from a
HyperFrames build), drive it deterministically from Remotion's frame:

```tsx
import gsap from 'gsap';
const frame = useCurrentFrame();
const {fps} = useVideoConfig();
const tlRef = useRef<gsap.core.Timeline | null>(null);
if (!tlRef.current) {
  tlRef.current = gsap.timeline({paused: true});
  tlRef.current.fromTo(el, {opacity: 0}, {opacity: 1, duration: 0.4}, 0);
}
useEffect(() => { tlRef.current?.seek(frame / fps); }, [frame, fps]);
```

Rules: timeline must be `paused: true`; seek with `frame / fps` (seconds);
no `Date.now()`, no `Math.random()`, no wall-clock, no CSS transitions.
Verify by rendering frames at two different times and viewing them — the
animation must differ between frames and match the timeline position.

## Render contract (every build — a frame must be a pure function of time)
Already holds by construction: `useCurrentFrame()` + `interpolate()` (or the
GSAP-seek pattern above) makes every frame a pure function of the frame
number; CSS `transition`/`animation` and wall-clock are banned; fonts load
at module scope via `loadFont()` with local woff2 (never downloaded at
render time); assets are copied into `public/` (never symlinked). Add:
- **Seeded noise only (mulberry32), never `Math.random()`** — for any
  noise/grain/jitter in Remotion-native motion too, with a fixed seed per
  video. Unseeded randomness makes shapes jitter between frames.
- **No state carried from one frame to the next.** Check: scrubbing to a
  frame out of order must show the same frame as rendering in order.
- **Loops: render frames 0 to N-1.** Frame N-1 must flow into frame 0.
  Drive all loop motion from one phase value (0..1, wraps exactly) using
  whole cycles only — a rotation of 2 full turns loops, 1.5 turns jumps;
  organic drift samples seeded noise around a circle so it ends where it
  began. Frame 0 must be a finished composition.
- **PNG frames into the final encode. Never JPEG.** Final encode crf ≤ 18
  (16 by default, 14 for detailed 3D). Pin three.js / GSAP / any lib version
  in the brief — old examples break on new versions (e.g. three.js r160
  TextGeometry `height` vs `depth`; `PCFSoftShadowMap` removed in three 0.186).
- **One self-contained build, no network except fonts/pinned libs.** A build
  that fetches a remote image/font mid-render fails the contract.
- QA enforces it: render the same frame twice and compare (hashes must
  match). Stills for the lab loop: `npx remotion render [id] out/frames
  --frames=0,30,90 --image-format=png` or `npx remotion still`.
- Motion blur (final render only, not while iterating): render 4 subframes
  per output frame and blend them, spread over half a frame (180° shutter)
  — 4× the render time, so final only. See hyperframes-build for the ffmpeg
  `tmix` line.

## Assets

Place assets in `public/` at the project root; reference with `staticFile()`.

```tsx
import {Audio} from '@remotion/media';
import {staticFile, CanvasImage} from 'remotion';
<Audio src={staticFile('vo_full.wav')} />
<CanvasImage src={staticFile('photo.jpg')} style={{width: 1080, height: 1920}} />
```

Media: `<Video>` / `<Audio>` from `@remotion/media`; images via
`<CanvasImage>`; GIFs via `<AnimatedImage>` (or `@remotion/gif`).
`npx remotion add @remotion/media` installs packages at the right version.

## Local fonts

Install `@remotion/fonts`, put the woff2 in `public/`, load once at module
scope (top-level await is supported):

```tsx
import {loadFont} from '@remotion/fonts';
import {staticFile} from 'remotion';
await loadFont({family: 'Anton', url: staticFile('Anton-Regular.woff2')});
await loadFont({family: 'Inter', url: staticFile('Inter-Variable.woff2'), weight: '800'});
```

Or plain `@font-face` in a CSS file imported by the composition — same
result, fewer moving parts. Never download fonts at render time.
Gotcha: esbuild rejects ABSOLUTE urls in `@font-face` (`url("/fonts/x.woff2")`)
— use `loadFont()` or a relative url instead.

## Assets — symlinks do NOT work in public/

Remotion copies `public/` into a temp bundle dir and does NOT follow symlinks:
font/audio symlinks 404 at render time (`loadFont` fetch fails, renderer
`readFile` 404s). Copy real files into `public/` (fonts are ~100KB total;
audio 2.3MB). Symlinking the big shared media is fine only if the build
copies it in — for the full video, copy (not symlink) every asset the
composition references.

## Rendering

```bash
npx remotion render [composition-id] out/final.mp4
npx remotion render [composition-id] out/frames --frames=0,30,90 --image-format=png
npx remotion still [composition-id] out/thumb.png
```

Use Remotion's bundled browser for rendering. Do NOT set
`--browser-executable` / `browserExecutable` / `chromeMode` unless asked.

## Sandbox gotchas (this machine)

- `/tmp` is 100% FULL. Set `TMPDIR=$HOME/workspace/.hyperframes-tmp` on
  every browser/render command, or Chromium/Playwright crashes with
  "Less than 64MB of free space in temporary directory".
- System Chromium cannot launch here. Remotion downloads its own browser
  (chrome-headless-shell); if it fails, report the error — do not point it
  at the system Chromium.
  - 2026-11-08: Remotion's own downloader stalled on remotion.media (no data
    for 20s, retried, failed). Fix that worked: `curl` the zip
    (`https://remotion.media/chromium-headless-shell-linux-x64-158.0.8127.2.zip?clear`,
    ~102MB, ~2min), unzip into `~/.remotion/chrome-headless-shell/linux64/`
    (folder `chrome-headless-shell-linux64/` with binary `chrome-headless-shell`),
    `chmod +x` the binary, write `~/.remotion/chrome-headless-shell/VERSION`
    with `158.0.8127.2-remotion-v3`. The render then skips the download.
    Verify with `~/.remotion/.../chrome-headless-shell --version`.
  - System Chromium at /opt/meta-chromium/chrome refuses to start here
    ("Hatch WebGL domain policy is required for browser startup") — dead end.
- `npx create-video` may hang on interactive prompts — always pass
  `--yes --blank --no-tailwind`.
- npm works; `git clone` through the proxy works for github.com.
- Fonts: reuse the woff2 files already on disk; never re-download.
- Media: symlink (not copy) large assets from the shared asset folder.
