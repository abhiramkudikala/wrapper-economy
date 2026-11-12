---
name: remotion-extras
description: The genuinely-new capabilities from the official Remotion skills (remotion-dev/skills, v4.0.541) that our local remotion skill does NOT cover: word-level captions, map animations, @remotion/effects, animated text highlights, scene transitions, motion blur, audio visualisation, Lottie, 3D, transparent renders and Mediabunny media probing. Use when a Remotion build needs captions, a map/route shot, a named effect, a highlight annotation, a transition between scenes, or media metadata — not for basic Remotion scaffolding, composition, animation or rendering (see remotion skill).
---

# Remotion extras (official skills, adapted)

> ## House rules outrank this skill (Abhiram's orders — apply to every video build)
> - **Static solid backgrounds ONLY in video** (upload-77, 2026-11-10): white / black / one solid colour per beat. NO ShaderBackground, Pixelfx backdrop, animated gradient, particles, or drifting texture as a video background. Camera movement lives on the photo/diagram layer, never the backdrop.
> - **Captions:** ONE system everywhere — Inter 800 word-synced; active word = BOLD + restrained selection-style box (thin corner-dotted outline), NEVER the black-on-#FFD400 yellow flood box (banned). (upload-77) — see §1: the Basic Captions element's styling must be set to this system, not the upstream default.
> - **Watermark on all NEW video builds:** "@thewrapper.economy", bottom-right, Inter 700 ~30px, white 55–65% opacity, no box/animation, never over faces/captions. (2026-11-10 03:40)
> - **Hold the reveal** (upload-69): never show the hero in the opening frame of a video.
> - **B-roll = real evidence** (2026-11-10 04:36): real source material on screen as B-roll at the moment the VO talks about it; never just zoom a screenshot — rebuild its text as our own readable component.
> - **NEVER "The Wrapper Economy" name in a video; no source/credit text on any video frame** (credits in description only — map-tile attribution is the one licence-required exception, §2); **originality** — style/format/grammar only, never copy a reference creator's topic/title/hook/script.
> - **No-rebuild rule** (upload-73): delivered videos are NOT rebuilt for minor feedback; these rules apply to future videos only.
> - **Build contract:** sync exact / word-timed from whisper timings only, never before the voice; one display per spoken phrase; 9:16, 1080×1920, 30fps; −14 LUFS. Vary transitions, never the same twice in a row; camera movement in every shot; first 3 seconds a top-notch showstopper.

Source: https://github.com/remotion-dev/skills (cloned to
`~/workspace/tools/remotion-skills`, v4.0.541; Remotion License — source-available,
not MIT; the skill text is used here as reference, not copied verbatim).
Local skill `remotion` already covers: scaffold, Composition, `useCurrentFrame()` +
`interpolate()`, the GSAP-seek pattern, assets/`staticFile()`, fonts, rendering,
and this machine's sandbox gotchas. **Do not re-read the official repo for those —
this file holds only what is genuinely new.**

## Permanent rules (our stack — these override the source wherever they conflict)
- **Script first (Gate A), storyboard first (Gate B).** Nothing here bypasses a gate.
- **Sync exact.** Every on-screen display lands EXACTLY when the voice says it —
  word-timed from whisper timings only, never before the voice; one display per spoken phrase.
- **NEVER "The Wrapper Economy" in a video. NO source/credit text on any frame**
  (credits in the publish pack only). Exception: map tiles legally require attribution —
  keep the provider attribution on map shots and note it in the publish pack; it is a
  licence requirement, not a credit tag.
- **Real photos/PNGs for hero objects**, never code-drawn vectors/emojis/SVG stand-ins.
  Code graphics are for diagrams only. (MapLibre/Mapbox plates and route lines are
  diagrams, not hero objects.)
- **Vary transitions, never the same twice in a row; camera movement in every shot;
  visuals must LOOK like the thing; first 3 seconds a top-notch showstopper.**
- **9:16, 1080×1920, 30fps; −14 LUFS; no invented facts** (every number maps to a
  verified claim id).

## When to use it
- **FITS: explainer** (map/route shots, highlighted evidence text, audio-reactive
  visuals, Lottie diagrams), **person/company special** (map flyovers, transitions),
  **news/story** (captions on a Remotion build, transitions).
- **DOES NOT FIT: series** episodes built in HyperFrames (use hyperframes-build);
  use this only when the build renderer is Remotion.
- Install packages at the project's Remotion version with `npx remotion add <pkg>`.

## 1. Captions (`@remotion/captions`) — NEW
All captions are JSON in the `Caption` type:
```ts
import type {Caption} from "@remotion/captions";
type Caption = {
  text: string; startMs: number; endMs: number;
  timestampMs: number | null; confidence: number | null;
  pageBreakAfter?: boolean;
};
```
- **Transcribe:** `@remotion/whisper-webgpu` runs Whisper locally (needs a compatible
  GPU; ONNX Runtime does not work on Linux arm64). On this machine prefer the
  HyperFrames `transcribe` step for word timings and convert its output to `Caption[]`
  — do not assume WebGPU works here; test once before relying on it.
- **Display:** use the Basic Captions element — fetch its source from
  https://www.remotion.dev/elements/captions/basic-captions and copy
  `basic-captions.tsx` into the project unchanged.
- **Rules:** keep each clip's video and captions inside the same `<Sequence>` (or
  `<TransitionSeries.Sequence>`) and put `trimBefore`, `durationInFrames` and
  `playbackRate` on that shared parent, so trimming/speed affects both. Inline the
  captions array literally in the `captions` prop (the Caption editor writes back to
  that literal; a variable leaves it nothing to update). Import from `.srt` with the
  official import-srt flow when the captions already exist as SRT.
- **Sync:** caption chunks follow the same word-timing rule as hyperframes-build —
  active word in the accent colour, chunk appears on the word's start time.
  **House caption system (upload-77) overrides the upstream default styling:**
  Inter 800, word-synced; the active word is BOLD + a restrained
  selection-style box (thin corner-dotted outline) — NEVER the black-on-#FFD400
  yellow flood box. Set the Basic Captions element's styles to this system;
  do not ship the upstream accent-colour/highlight default as-is.

## 2. Maps — NEW
Choose exactly one technique per shot. Full detail in
`~/workspace/tools/remotion-skills/skills/remotion-maps/techniques/<name>/TECHNIQUE.md`.
- **Static map (simplest, preferred when nothing animates):** export/request a map
  image at final aspect ratio and at least render resolution, store in `public/`,
  render with `<CanvasImage>` + `staticFile()`. Add labels/markers as ordinary
  Remotion elements.
- **MapLibre (free, no API key — preferred for animated routes):** `npm i maplibre-gl
  @turf/turf`. Prefer `@turf/turf` for great-circle routes, distances, route slicing
  and positions along routes — never hand-roll them. Use GeoJSON sources + MapLibre
  layers for lines/markers/labels (no DOM `Marker`s). Core rules: `interactive: false`,
  `fadeDuration: 0`; drive animation from `useCurrentFrame()`; `delayRender()` /
  `continueRender()` around map loading; `preserveDrawingBuffer: true`, render with
  `--gl=angle`; apply the frame-0 camera with `jumpTo()`, wait for `idle`; never add a
  `mapInstance.remove()` cleanup. Coordinates are `[longitude, latitude]`. Keep the
  live camera static by default; move it per-frame only after rendering a short MP4
  and checking for shimmer. No 3D buildings.
- **Mapbox:** nicer default styles, round globe when zoomed out, 3D buildings —
  **requires a Mapbox key** (account + key; do not create accounts without being asked).
- **MapTiler:** annotations drawable on top of geographic features (borders, rivers,
  labels). Requires a MapTiler key/account — same rule as Mapbox.
- **CesiumJS:** terrain/mountain flythroughs, "flight simulator" perspective.
- **Attribution + accuracy:** keep the tile provider's attribution visible; verify the
  current terms of the chosen style/tile provider before rendering; record the source
  and effective date of custom or disputed geography.

## 3. Built-in effects (`@remotion/effects`) — NEW
Apply `effects` directly on `<Img>`, `<CanvasImage>`, `<AnimatedImage>`, `<Solid>`,
`<HtmlInCanvas>` (from `remotion`), `<Video>` (from `@remotion/media`), `<Gif>`
(`@remotion/gif`), `<RemotionRiveCanvas>`, and `@remotion/shapes` components.
Ordinary HTML elements, `<AbsoluteFill>` and `<Sequence>` do NOT accept `effects` —
wrap their content in `<HtmlInCanvas>` and put `effects` on the wrapper.
Useful built-ins: `vignette()`, `glow()`, `dropShadow()`, `lightLeak()`, `colorCorrection()`,
`levels()`, `curves()`, `lut()` (3D `.cube` grades), `blur()`, `zoomBlur()`,
`pixelate()`, `chromaticAberration()`, `noise()`, `halftone()`, `scanlines()`.
Prefer a built-in effect over a CSS approximation when one matches. Read
`~/workspace/tools/remotion-skills/skills/remotion-markup/effects.md` before applying
one (imports, parameters, setup) and `color-correction.md` for grades.

## 4. Text highlights & annotations (`@remotion/rough-notation`) — NEW
Animated hand-drawn annotations: `<Highlight>`, `<Circle>`, `<Underline>`,
`<StrikeThrough>`, `<CrossedOff>`, `<Box>`, `<Bracket>`. Drive `progress` from
`useCurrentFrame()` so the annotation is deterministic:
```tsx
import {Highlight} from '@remotion/rough-notation';
import {interpolate, useCurrentFrame} from 'remotion';
const frame = useCurrentFrame();
<Highlight color="rgba(255, 236, 79, 0.62)"
  progress={interpolate(frame, [15, 40], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}>
  important
</Highlight>
```
Keep `progress` inline and hardcoded for Studio interactivity. In our design system
this is the Remotion equivalent of the marker-sweep highlight — start it exactly on
the word timestamp of the first word of the phrase.

## 5. Scene transitions (`@remotion/transitions`) — NEW
`<TransitionSeries>` arranges scenes; `<TransitionSeries.Transition>` (crossfade,
slide, wipe…) shortens the timeline (both scenes play during it);
`<TransitionSeries.Overlay>` renders an effect (e.g. light leak) on top of the cut
without shortening the timeline. Keep the outer `<TransitionSeries>` visible in the
timeline. **Our rule still applies: vary transitions, never the same twice in a row,
and hard cuts are the default (~70%).**
```tsx
import {TransitionSeries, linearTiming} from '@remotion/transitions';
import {fade} from '@remotion/transitions/fade';
<TransitionSeries>
  <TransitionSeries.Sequence name="Opening" durationInFrames={60}><Chapter title="Introduction" /></TransitionSeries.Sequence>
  <TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: 15})} />
  <TransitionSeries.Sequence name="Feature" durationInFrames={60}><Chapter title="Features" /></TransitionSeries.Sequence>
</TransitionSeries>
```

## 6. Motion blur, audio visualisation, Lottie, 3D — NEW
- **Motion blur / trails:** read `motion-blur.md` in the official repo first — the
  preferred approach is HTML-in-canvas; check the preview requirements before using it.
- **Audio visualisation:** read `audio-visualization.md` for spectrum bars, waveforms
  and bass-reactive effects driven by the audio track.
- **Lottie:** read `lottie.md` for embedding Lottie animations (diagrams only — never
  as a stand-in for a real hero object).
- **3D:** read `3d.md` for Three.js / React Three Fiber in Remotion (the same stack
  `animated-shorts` uses for its cartoon world).
- **SFX:** read `sfx.md` before adding sound effects. **Voiceover:** the official
  `voiceover.md` uses ElevenLabs TTS (paid) — do NOT use it; our voiceover comes from
  the HyperFrames TTS step or the user's own voice.

## 7. Media probing & transparent renders — NEW
- **Mediabunny** (`mediabunny`): get audio duration, video duration and video
  dimensions in the browser/Node — see `get-audio-duration.md`,
  `get-video-duration.md`, `get-video-dimensions.md` in
  `~/workspace/tools/remotion-skills/skills/remotion-multimedia/`. Use it instead of
  shelling out to ffprobe when the value is needed inside a Remotion script.
- **Transparent video:** see `transparent-videos.md` in `remotion-render/` for
  rendering with an alpha channel (overlays, lower-thirds for reuse).
- **Silence detection / FFmpeg helpers:** `silence-detection.md` and `ffmpeg.md` in
  `remotion-markup/` cover trimming silent segments and clip operations — prefer
  these documented flows over ad-hoc ffmpeg flags.
- **Measuring text/DOM:** `measuring-text.md` / `measuring-dom-nodes.md` for fitting
  text to containers and checking overflow (useful for evidence cards and captions).
- **Parameters:** `parameters.md` for making a composition parametrisable with a Zod
  schema; `calculate-metadata.md` for dynamic duration/dimensions/props.

## 8. Studio preview — small addition to `remotion`
Open Remotion Studio as soon as the project can run, before building the
composition, and keep it open while working so changes can be steered:
`npx remotion studio` (add `--no-open` only if the preview URL will be opened
elsewhere). Useful flags: `--port=<number>`, `--log=<level>`, `--force-new`.

## Deliberately NOT adapted (NO FIT)
- `remotion-best-practices` — a router over the other skills; our `video-pipeline`
  skill is the router here.
- `remotion-docs` — "search the Remotion docs"; no reusable knowledge.
- `remotion-interactivity` — structuring markup for interactive Studio editing /
  Player apps. We render MP4s; we do not ship interactive players.
- `remotion-saas` — building a SaaS app with the Remotion Player. Out of scope.
- `remotion-license` — licence info only; no build knowledge.
- `remotion-upgrade` — a single command (`npx remotion upgrade`); no skill needed.
- `remotion-create` / `remotion-render` / `remotion-markup` core — already covered by
  the local `remotion` skill (scaffold, Composition, interpolate, assets, fonts,
  render); only the extras above were taken.
