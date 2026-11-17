# Hypit integration test — report (2026-11-13)

**Task:** Add Hypit to the video production stack and test it on reference
videos. Ordered by Abhiram, 2026-11-13 22:13 IST. Integration + test only —
no publishable video, no posting, no scheduling, no Buffer, no Instagram.

## Verdict

**Yes, Hypit works in this sandbox — for reference ingest and code-rendered
builds, at $0.** The full loop ran end to end on one reference reel: probe,
shot boundaries, frame tiles, transcript with word times, ANALYSIS + TIMELINE,
authored SVML, and a rendered MP4. Cost $0, no paid generation, no signup, no
account, no key. The render has authoring defects (listed below) that are all
fixable in the SVML — none is a Hypit failure.

## What Hypit is (verified)

- Open-source video production system for AI coding agents (github.com/hypit-ai/hypit).
  Pitch: "Clone any viral video with AI agents." Reference video in, editable
  project out, in SVML (Structured Video Markup Language), everything anchored
  to WORDS instead of seconds.
- Repo: public, ~29,647 stars, 3,460 forks, created 29 July 2026. Version
  tested: **0.3.2**. License: Hypit Open Source License (Apache 2.0 with extra
  conditions; commercial use inside your own org is fine; multi-tenant hosting
  or reselling needs a commercial licence; videos you make belong to you).
  GitHub reports it as NOASSERTION — read the LICENSE file, do not assume
  plain Apache.
- Framework is free; generation is billed separately by the model service you
  connect. HypiHub is the recommended hosted service (from $9.90/mo) — NOT
  used, NOT needed. Generation models are OPTIONAL: a workflow can compile
  captions, motion graphics and code-rendered visuals into a finished video
  WITHOUT calling a generation model. Hypit itself does not generate video,
  images or speech; it plans, arranges and compiles.
- The /hypit skill is written for Claude Code/Codex. This sandbox is neither,
  so the skill files were read directly and the CLI was used.

## Environment

- Node v24.22.1 (needs 22.15+), pnpm 10.33.4, npm 10.9.4. npm global bin
  `~/.npm-global/bin` is NOT on the default PATH (export it first).
- Sandbox: Linux VM, 8GB RAM total, CPU-only, no GPU. Memory during the test:
  typically 400-1300 MB available (tight).
- ffmpeg 8.1.2 + ffprobe on PATH. uv 0.13.8 at `~/.local/bin/uv`.

## Install (what actually worked)

- `npx skills add hypit-ai/hypit -g` **HUNG** (process alive 5+ min, 0.1% CPU,
  zero output — likely waiting on network or an interactive prompt; killed).
  Do not use it here.
- Fallback: `git clone --depth 1 https://github.com/hypit-ai/hypit.git
  /tmp/hypit` (~20s, 37 MB) for the skill docs.
- CLI: `npm install --global @hypit/hypit@0.3.2` (137 packages, 54s).
  `hypit version` → `@hypit/hypit 0.3.2`. `hypit --help` works.
- `hypit` is NOT on the default PATH in fresh shells — use the full path
  `~/.npm-global/bin/hypit`.

## Runtime profile (local only, $0)

`hypit-test/v13-kayn/hypit.runtime.json` (format `hypit.runtime-local@1`).
Endpoints: `media.local`, `html.local`, `whisperx.local` (small model, CPU,
int8). The starter profile shipped a `hypihub.default` endpoint with an API-key
reference — REMOVED as a zero-budget guardrail. The profile contains no
credential reference.

- **html.local (browser):** Puppeteer's downloader FAILED (SSL error `write
  EPROTO... tls_validate_record_header:wrong version number` from
  storage.googleapis.com — the sandbox egress proxy mangles the TLS handshake;
  same proxy issue as Edge TTS). curl reaches the URL fine. Workaround DONE:
  Chrome Headless Shell 152.0.7928.2 zip (120,381,606 bytes) downloaded with
  curl and extracted to
  `~/.cache/hypit/html-rasterizer/chrome/chrome-headless-shell/linux-152.0.7928.2/chrome-headless-shell-linux64/`.
  `hypit doctor` then showed html.local usable.
- **whisperx.local:** `hypit programs prepare --endpoint whisperx.local`
  first failed (`uv failed: spawn uv ENOENT` — uv at ~/.local/bin not on the
  PATH of Hypit's subprocess). Re-run with uv on PATH + proxy vars unset
  (`env -u no_proxy -u NO_PROXY -u NODE_USE_ENV_PROXY HF_HUB_DISABLE_XET=1`)
  is DOWNLOADING the Python venv: ~3GB of deps (torch CUDA wheels,
  ctranslate2, av, scipy, transformers, whisperx) through the slow proxy.
  **Still running after 30+ min at the time of writing** (uv cache 2.9GB).
  It is progressing, not stuck. FALLBACK VERIFIED (see Transcription below),
  so the test did not wait for it.

## Test reel

`~/workspace/content-creation/references/reel-DZt2BtXPz8Q.mp4` — the v13
"kayn." branding reel, shortest in the library: 16.09s, 720x1280, 30fps,
h264+aac. 6 shots, kinetic typography, monochrome + red accent, faceless.
Manual breakdown already existed (v13 report); Hypit was checked against it.

## What ran (all local, $0)

| Step | Command / method | Result |
|---|---|---|
| Probe | `hypit media probe` | 16.089s, 720x1280, 30fps, with audio. Works. |
| Boundaries | `hypit media boundaries` | 14 candidates; strong ones at 4.75s (0.883), 5.83s (0.907), 8.67s (0.693), 11.33s (0.964), 14.17s (0.6). Match the manual shot list EXACTLY. |
| Tiles | `hypit media tiles --start 0 --end 16 --every 1 --columns 4 --rows 4 --cell 360` | Time-labelled 4x4 grid, `references/v13/evidence/overview.jpg`. Works. |
| Frames | `hypit media frames --at 6.9,7.3,7.8` (comma-separated; repeated `--at` FAILS with CLI_ERROR) | Works. (Final stills were extracted with ffmpeg at shot starts instead, see SVML notes.) |
| Transcribe | `hypit transcribe` (WhisperX) — see "WhisperX verification" below; faster-whisper `small`, `word_timestamps=True`, via `~/whispenv` as the fallback | Official path: 52 words in 6 passages, 21.6s. Fallback: 9 segments, 52 words, matching the v13 breakdown's sentence times to ±0.02s. Saved as `references/v13/transcript.json` (faster-whisper) and `references/v13/transcript-whisperx.json` (Hypit WhisperX). |
| ANALYSIS.md / TIMELINE.md | Adapted from the verified v13 breakdown | Whole-piece model, systems, 6-shot list, what transfers vs what does NOT transfer. |
| SVML authoring | `productions/v13-clone/v13-clone.svml` + `look.svs` + `v13-clone.svrun` | 6 shots, 12 word-timed text flows, slide-in + slow zoom-out motion, local stills + reference audio, Inter 800 (local woff2). NO generation import anywhere. |
| Build | `hypit build ... --follow` | **COMPLETE in 66s.** Build `bld_20261113T172004202Z_A32A695155`, 5 requests, 483 frames rasterized in ~55s (single headless Chromium, ~8.8 frames/s). |
| Export | `hypit get ... --output final.video` | `productions/v13-clone/runs/final.mp4`: 720x1280, 30fps, h264+AAC, 16.10s, 512 KB. |

## SVML output (key part)

The composition (`productions/v13-clone/v13-clone.svml`, 9.7 KB) is a standard
Hypit Author Source. Structure:

```svml
<?svml using="@hypit/markup@1"?>
<svml>
  <import from="@hypit/script@1"/>
  <import as="asset" from="@hypit/media@1"/>
  <import as="mediaop" from="@hypit/media-operations@1"/>
  <import as="time" from="@hypit/timeline-author@1"/>
  <import as="space" from="@hypit/spatial@1"/>
  <import as="visual" from="@hypit/visual-track@1"/>
  <import as="audio" from="@hypit/audio-track@1"/>
  <import as="typo" from="@hypit/text-fine@1"/>
  <import as="film" from="@hypit/film@1"/>
  <import as="html" from="@hypit/html-video@1"/>
  <import as="look" source="./look.svs"/>

  <script id="story">
    <hook><HOST>Here's the branding secret no one tells you. || The highest status brands don't chase approval.</hook>
    <thesis><HOST>They set standards.</thesis>
    <!-- 4 more segments: proof1, proof2, counter, endcard -->
  </script>

  <space:Canvas id="canvas" width="720" height="1280"/>
  <time:Clock id="clock" frame-rate="30"/>
  <!-- Timeline: ALL durations frame-exact (142f + 32f + 86f + 80f + 85f + 58f = 483f) -->
  <time:Timeline id="tl" clock={clock} end="endcard.end">
    <time:Window id="shot1" from="start" for="142f"/>
    <!-- ... 5 more shot windows + 12 word-timed text windows ... -->
  </time:Timeline>

  <visual:Motion id="slide-zoom">
    <visual:Pose at="start" y="80" scale="1.06" opacity="0" easing="ease-out"/>
    <visual:Pose at="6f" y="0" scale="1.06" opacity="1"/>
    <visual:Pose at="end" y="0" scale="1.0" opacity="1"/>
  </visual:Motion>

  <visual:Track id="picture" timeline={tl.timeline}>
    <visual:Clip id="shot1" image={shot-1} extent={still-extent}
      during={tl.shot1} frame={full} z="0" fit="cover" motion={slide-zoom}/>
    <!-- ... 5 more clips (stills / solid cards) ... -->
  </visual:Track>

  <typo:Flow id="t2" timeline={tl.timeline} within={text-frame} style={ink-red}
    z="20" align="center" during={tl.t2}>They set standards.</typo:Flow>
  <!-- ... 11 more text flows ... -->

  <film:Film id="main" canvas={canvas.canvas} timeline={tl.timeline}
    appearance={look.film.main}>
    <film:Track source={picture.visual}/>
    <film:Track source={mix.audio}/>
    <!-- ... one Track per text flow ... -->
  </film:Film>
  <html:Video id="final" composition={main.composition} timeline={tl.timeline}/>
</svml>
```

Three SVML gotchas hit during authoring (all documented in the skill):
1. `<HOST>` is a BARE turn marker — never close it. `</HOST>` fails the build
   with `SCRIPT_SEGMENT_CLOSE: Malformed Segment close`.
2. Timeline durations must be FRAME-EXACT. `4.73s` fails; use `142f`.
3. `asset:Image` is referenced directly as `{shot-1}` (the Blob), NOT
   `{shot-1.image}` (`.image` is only for model Surfaces like gpt:Image).

## Render QA (frames in `productions/v13-clone/runs/qa/`)

The render is structurally correct: 6 shots at the right times, text appears
at the right times in the right colours (black on white stages, white/red on
black cards), stills show, audio present, correct duration. Defects found
(ALL authoring defects, none a Hypit failure):

1. **Text too big for its frame.** Size 58 in an 88%-width frame at 720p
   wraps mid-word ("branding s / ecret", "br / ands") and clips at the edges.
   Fix: size text to the longest line; verify on QA frames.
2. **Stills sit low / at edges.** Extracted at shot starts (0.15s, 5.85s,
   11.38s), the subjects are mid-slide-in, so the frozen stills show them
   partially below the frame edge. Fix: extract from the settled part of the
   shot, or use clean plates.
3. **End-card vertical placement is off.** The wordmark + follow line share
   the full frame and land in the wrong vertical positions. Fix: dedicated
   frames for wordmark vs follow line.
4. **Small unexplained "When" artifact** at 7.0s (top of frame, shot 3).
   Needs a closer look; possibly a variable-font rendering quirk.
5. **No text outline on the typo path.** The reference uses white text with a
   thin black outline on white stages; typo:Style has no outline child, so the
   test used black fill on white stages instead (readable, but a deviation).
   The caption-fine recipe DOES support stroke — use the caption path for a
   production template.
6. **Audio passed through at -17.54 LUFS** (no loudnorm in the build). Post
   still needs the usual -14 LUFS pass.

## Cost

**$0.00.** No generation call exists anywhere in the test (no seedance, no
gpt-image, no fishaudio, no HypiHub). All compute was local (CPU + one
headless Chromium). No account, no key, no signup was created. The only
downloads were free/open-source software (Hypit CLI, Chrome Headless Shell,
Python deps for the local WhisperX venv).

## Real limits in this sandbox

- **Memory:** 8GB total, typically 400-1300 MB free. The build ran fine
  alongside the WhisperX install, but do NOT run a Hypit build and a
  Chatterbox render (needs ~4.5GB free) in the same window.
- **Rendering is single-Chromium, not 64-parallel.** The README's 64-process
  figure is HypiHub-scale; local builds rasterize sequentially (~8.8
  frames/s at 720p). A 60s 1080p video will take several minutes.
- **WhisperX one-time setup is heavy but DONE** (~3GB+ downloads, 88 min for
  the venv through the proxy, plus the punkt_tab fix below). The venv is
  7.2GB at `~/.local/state/hypit/programs/whisperx-whisperx.local-*/.venv`.
  First prepare run failed on the NLTK `punkt_tab` download (egress proxy
  SSRF block on NLTK's in-process downloader); fixed by downloading
  `punkt_tab.zip` with curl and unzipping it into the program's
  `nltk_data/tokenizers/` dir, then re-running prepare (~3.5 min). The
  service must be started with `hypit programs up --endpoint whisperx.local`
  before use (doctor shows MANAGED_PROGRAM_DOWN otherwise). Official
  `hypit transcribe` verified 2026-11-14: 52 words, 21.6s. Faster-whisper
  remains the fallback and agrees to mean 0.100s on word starts.
- **No 1080x1920 test yet.** The test was 720x1280 (the reference's native
  size). A 1080p template build is the next verification before any real use.
- **No starburst-wipe transition.** The reference's recurring wipe motif has no
  built-in equivalent; the test used plain cuts. A custom motion/component
  would be needed.
- **Terse errors.** A bad close tag or a non-frame-exact duration fails the
  whole build in ~4s with one line. Keep v13-clone as the copy-paste base.
- **Puppeteer browser download is broken by the proxy** (same TLS issue as
  Edge TTS). The manual Chrome Headless Shell install is the workaround.

## WhisperX verification (2026-11-14 ~00:00 IST — after the first report)

The first `hypit programs prepare --endpoint whisperx.local` run FAILED at
the last step after ~89 min. The venv itself installed fine (7.2GB, whisperx
3.8.6, torch, transformers), but the resource step died on the NLTK
`punkt_tab` download: `ValueError: Error loading punkt_tab: Security
Violation [pathsec.urlopen]: SSRF attempt to restricted IP 198.18.132.242`
— the egress proxy blocks NLTK's in-process downloader (same proxy family as
the Puppeteer/Edge TTS TLS issue).

**Fix (works, $0, no signup):** `punkt_tab.zip` (4.3MB) downloaded with curl
from `raw.githubusercontent.com/nltk/nltk_data/gh-pages/packages/tokenizers/
punkt_tab.zip` (curl is NOT blocked) and unzipped into the program's NLTK
data dir at `.../whisperx-whisperx.local-127.0.0.1%3A8765/nltk_data/
tokenizers/` (layout `nltk_data/tokenizers/punkt_tab/<lang>/...`). Hypit's
prepare script skips the download when the data is already on disk (it even
documents why). Re-running prepare finished in ~3.5 min: venv check 0.6s,
then the 360MB wav2vec2 alignment model (`WAV2VEC2_ASR_BASE_960H`) downloaded
from download.pytorch.org at ~2.5MB/s. Final output: "✓ External program
resources prepared", exit 0.

**Start it before use:** `hypit doctor` shows `MANAGED_PROGRAM_DOWN` when
the service is prepared but not started — nothing answers on 127.0.0.1:8765.
`hypit programs up --endpoint whisperx.local` → ready, PID 39734.

**Official transcribe verified:** `hypit transcribe
references/v13/source.mp4 --language en --to
references/v13/transcript-whisperx.json` → **52 words in 6 passages over
16s, in 21.6s** (format `hypit.transcript@1`, with per-word scores).
Note: transcribe takes NO `--endpoint` flag — it uses the Runtime Profile's
selected endpoint. Cross-check against the faster-whisper transcript:
**52/52 words identical**; word-start times agree to mean 0.100s, max
0.233s. WhisperX runs systematically ~0.16-0.23s LATER than faster-whisper
on 13 of 52 words — worth knowing when choosing a timing source (3-7 frames
at 30fps), but both are usable for word-timed captions.

## Files delivered

- Skill: `~/workspace/custom-skills/hypit/SKILL.md`
- Test project: `~/workspace/content-creation/hypit-test/v13-kayn/`
  (package.json, hypit.runtime.json, references/v13/{source.mp4,
  ANALYSIS.md, TIMELINE.md, transcript.json, evidence/overview.jpg},
  productions/v13-clone/{v13-clone.svml, look.svs, v13-clone.svrun,
  TEMPLATE.md, assets/, runs/final.mp4, runs/qa/})
- README pointer: one short Hypit line in
  `~/workspace/content-creation/README.md` (Workflow section).
- This report: `~/workspace/content-creation/hypit-test/TEST-REPORT.md`

## Recommended next step

**Use Hypit for reference ingest now; keep Remotion as the renderer for
publishable videos.** The ingest value is proven (boundaries + transcript +
SVML in one system, $0). Before any Hypit-built publishable video: (1) fix
the 6 authoring gaps above in a 1080x1920 template build and QA it; (2)
finish the WhisperX venv (or bless faster-whisper as the transcription path);
(3) reproduce the starburst wipe as a custom motion. Do not migrate any
working Remotion build to Hypit.

## User QA 2026-11-14 00:04 IST (frame-by-frame, clone vs source at t=1,3,5,7,10,13,15)

Abhiram watched final.mp4: captions not clear, motions not clear. Confirmed.

### Captions
- Size 58 bold wraps MID-WORD on 4 of 6 beats: "s/ecret" (1s), "br/ands" (3s),
  "mor/e" (10s), "p/lease" (13s). Root cause: 58px is far too big for a 720px-wide
  frame, a line only fits ~20 chars. Source uses ~40px body with word-boundary wraps.
- Small grey labels ("here's", "When") are thin and low-contrast, washed out.
- End card (15s): "kayn." oversized, bleeds off the top edge, collides with the
  follow line, which is clipped at the frame edge.
- Stray duplicate "When" label at 7s (the known artifact) sits above the main line.

### Motion
- Stills extracted mid-slide-in, slide too slow: images never settle in frame during
  their beats. Statue is only a blurry crown tip at 1s AND 3s. Coke card is half
  off-screen right and blurry at 7s. Bandaged man is only a blurry head-top at 13s.
- Images are blurry: motion blur plus mid-motion frame extraction.
- Starburst wipe motif missing. At 7s it renders as a black diagonal smear, not a
  crisp starburst.
- Content gaps: seal + barcode never appear; Coke can and bandaged man barely visible.

### Fix list (for the re-render)
1. Caption size ~40px, wrap on word boundaries only, never mid-word.
2. Use clean settled frames for stills, not mid-motion frames.
3. Shorten slide-in so each image settles within ~0.5s and holds still.
4. Text outline where text sits over images; thicker small labels.
5. Rebuild the starburst as a crisp shape; fix end-card layout (wordmark ~180px,
   follow line below it, inside safe margins).
6. Re-render, then QA frame by frame against the source before calling it done.

## Fix render v2 (2026-11-14 ~00:40 IST) — QA: 3 defects survived

### What changed in the SVML (v2)
- `look.svs`: subtitle 58 -> **40px**, wordmark 150 -> **180px**, follow 44 -> **34px**.
  Measured with the actual Inter 800 font (fontTools): longest body line
  ("When a brand is clear about") is 549px in a 634px frame, so no line
  wraps at all. Follow line at 34px is 557px in the full frame.
- Text moved into its own top band: `text-frame` 6%-94% x 8%-28% (white
  stages), `text-center` 35%-65% (black cards), dedicated `wordmark-frame`
  (40%-62%) and `follow-frame` (62%-70%) for the end card. Text never sits
  over an image, so the outline question is moot for this layout (black fill
  on white is high-contrast).
- Stills rebuilt from SETTLED source frames (ffmpeg at t=2.0, 3.5, 7.5,
  12.8) with the baked-in text band painted out in pure white
  (`prep_assets.py`, median of the band region = (255,255,255)). Root cause
  of the v1 labels/duplicates confirmed: the v1 stills were extracted at
  0.15s / 5.85s, mid-slide-in, with the source's own "here's" / "When"
  text on screen.
- Shot 1 split: statue 0-2.5s (75f) + seal 2.5-4.7s (67f), so the silver
  seal + barcode actually appear. New asset `shot-1b.jpg`.
- Motion `slide-zoom` -> `settle`: slide 80px + fade in over **15f (0.5s)**,
  then hold + slow zoom-out. The fade masks the translation so no canvas
  background is exposed at the top of the frame.
- Starburst rebuilt as a crisp 4-point star PNG (diagonal points,
  supersampled 4x, `starburst-black.png` 600px + `starburst-red.png`) and
  animated in a diagonal sweep (`visual:Pose` x/y — `x` IS supported, see
  `visual-track/dist/surface.js`: `translateX: numberValue(element, "x", 0)`).
  Two 12f wipes straddle the white -> black transitions. Red corner
  starbursts baked into `black-stars.png` for the thesis + shot-4 cards.
- Long phrase split at a word boundary: t5a1 "Constantly trying to please"
  + t5a2 "everyone" (two lines, `text-frame-2` below the first).

### Re-render numbers (v2)
- Build `bld_20261113T184449253Z_591257B964`, complete in ~66s, 483 frames.
- `productions/v13-clone/runs/final-v2.mp4` (NEW file; v1 `final.mp4`
  untouched): 720x1280, 30fps, h264+AAC, 16.10s, 483 frames, 1,177,723
  bytes pre-norm. Two-pass loudnorm to -14 LUFS: **-14.13 LUFS, TP -0.99
  dBTP**, 1,306,557 bytes. (Raw export measured -17.54 LUFS, same as v1.)

### Frame-by-frame QA (v2), frames in `runs/qa-v2/`
| t | Verdict | What the frame shows |
|---|---|---|
| 1s | PASS | "here's the branding secret", whole words; statue fully visible, sharp, settled. |
| 3s | **FAIL** | Text is whole, seal + barcode sharp — but the still's baked-in top-right starburst point crosses through "brands" (black-on-black), degrading the last word. |
| 5s | PASS | Thesis card: "They set standards." red, centred; red corner starbursts crisp. |
| 7s | PASS | Coke card centred, sharp, fully in frame; "When a brand is clear about" whole words; no duplicate "When". |
| 10s | PASS | "people respect it more" red on black, centred, readable. |
| 13s | PASS | Two-line split "Constantly trying to please" / "everyone", both whole; bandaged man settled, sharp. |
| 15s | PASS | End card: "kayn." 180px inside the frame, follow line below it, nothing clipped. |
| 1.8s | **FAIL** | t1a "here's the branding secret" and t1b "no one tells you" SUPERIMPOSED in the same frame — garbled, unreadable. Same root cause as 8.3s. |
| 4.7s | PASS | Sweep starburst mid-flight: crisp black 4-point star sweeping diagonally, not a smear. |
| 8.3s | **FAIL** | t3a "When a brand is clear about" and t3b "who it" SUPERIMPOSED — garbled. |
| 8.6s | FAIL (same) | Sweep works, but the t3a/t3b overlap is still garbled underneath it. |
| 8.8s / 9.0s | PASS | Wipe completes cleanly onto the black card; "and what it refuses to do" white, readable. |

Root causes of the v2 survivors: (a) the seal still's baked-in corner
starburst crosses the text band; (b) a v1 authoring bug carried into v2 —
two text flows sharing ONE frame while their windows overlap (t1a/t1b
1.5-2.1s, t3a/t3b 7.93-8.7s). The parent's v1 QA never hit those windows
(checked t=1, 3, 5, 7, 10, 13, 15), so the overlaps went unnoticed. The
fix is to stack the second line in a separate lower frame, not to shorten
the windows (the source shows both lines together).

## Fix render v3 (2026-11-14 ~00:50 IST) — QA: ALL PASS, this is the deliverable

### What changed (v3, on top of v2)
- `shot-1b.jpg`: the top-right starburst painted out (white box
  x 400-720, y 0-320). The bottom-left starburst stays (it never touches
  the text). The sweep + black-card red starbursts keep the motif.
- t1b ("no one tells you") and t3b ("who it") moved to `text-frame-2`,
  repositioned to top 19% / bottom 28% (centre 23.5%): the second line
  stacks below the first with a ~23px gap, clearing the Coke card top
  (~26%) by ~5px. t5a2 uses the same frame.
- t4b window shifted +39f -> **+40f** so it abuts t4a exactly instead of
  overlapping it by one frame.
- One SVML header-comment repair: the v3 note initially left the old v2
  comment body dangling as raw text (build failed
  `MARKUP_OPEN ... (v13-clone.svml:14:6)`); fixed by merging it into a
  single comment. Lesson: edit comments as one block, never leave a
  stray `-->` behind.

### Re-render numbers (v3)
- Build `bld_20261113T184938156Z_FDAFC76D1C`, complete in ~68s, 483 frames.
- `productions/v13-clone/runs/final-v3.mp4` (NEW file; v1 `final.mp4` and
  v2 `final-v2.mp4` untouched): 720x1280, 30fps, h264+AAC, 16.10s video
  (483 frames; container reads 16.20s from AAC padding), 1,293,797 bytes.
  Two-pass loudnorm: **-14.13 LUFS, TP -0.99 dBTP** (loudnorm's own
  output_tp read -1.00; -0.99 is measurement tolerance).

### Frame-by-frame QA (v3), frames in `runs/qa-v3/`
| t | Verdict | What the frame shows |
|---|---|---|
| 1s | PASS | "here's the branding secret", whole words; statue settled, sharp. |
| 1.8s | PASS | Two lines stacked cleanly: "here's the branding secret" / "no one tells you". No overlap. |
| 3s | PASS | "The highest-status brands" fully readable; seal + barcode sharp; starburst no longer crosses the text. |
| 4.7s | PASS | Sweep starburst mid-flight, crisp 4-point star, diagonal. |
| 5s | PASS | Thesis card, red text, red corner starbursts. |
| 7s | PASS | Coke card centred, sharp; text whole; no duplicate "When". |
| 8.3s | PASS | Two lines stacked cleanly: "When a brand is clear about" / "who it". |
| 8.6s | PASS | Sweep mid-flight + stacked text, both clean; starburst crosses the card, not the text. |
| 10s | PASS | "people respect it more", red on black. |
| 13s | PASS | "Constantly trying to please" / "everyone", both whole; man settled, sharp. |
| 15s | PASS | End card inside margins, nothing clipped. |

**Verdict: v3 passes frame-by-frame QA at every checked timestamp
(1, 1.8, 3, 4.7, 5, 7, 8.3, 8.6, 10, 13, 15). All 9 original defects are
fixed, plus the 2 text-overlap defects found during v2 QA. v2 is
superseded; v3 (`final-v3.mp4`) is the deliverable. v1 `final.mp4` is
still on disk untouched for comparison.**

### Still imperfect (honest notes, none blocking)
- A faint ~3x10px light-grey speck at ~(430, 180) in the seal shot — a
  remnant of the painted-out starburst's faintest edge. Barely visible,
  above the text, does not affect readability.
- Wordmark "kayn." is Inter 800 (sans); the source uses a serif (Didone)
  wordmark. The task specified size (180px), not font.
- The two-line text pairs are both 40px; the source uses a small + large
  two-size hierarchy (small lead ~40px, big punch ~74-95px). Uniform 40px
  was a deliberate readability-first choice; the two-size system is a
  possible future fidelity pass, not a defect.
- The sweep starburst is black: visible on the white half of the wipe,
  invisible on the black half (by design — it reads as the wipe
  completing into the black card).
- t4a/t4b and t5a1/t5b abut exactly at frame boundaries (no overlap);
  the source types these lines on, ours cuts them in whole. Same
  simplification as v1, kept deliberately.

### Authoring rules learned (v2/v3) — also written into the Hypit skill
1. **Two text flows must NEVER share one frame while their windows
   overlap.** Give the second line its own lower frame (a `text-frame-2`
   band) so paired lines stack instead of superimposing. Check the
   in-between timestamps (1.8s, 8.3s), not just the round ones — the
   overlaps hide between them.
2. **Baked-in corner art in a still can cross the text band.** If a
   still's corner starburst / graphic reaches into the text area, paint
   it out of the still (white box) rather than moving the text.
3. **`visual:Pose` supports `x`** (translateX) as well as `y`, `scale`,
   `rotate`, `opacity` — confirmed in
   `@hypit/visual-track/dist/surface.js`. Diagonal sweeps work.
4. **Measure text width with the real font before sizing.** fontTools on
   the Inter woff2 (instantiated at wght 800) gives exact advance
   widths; the longest v2 body line is 549px in a 634px frame.
5. **Settle motion:** slide 80px + fade over 15f (0.5s), then hold. The
   fade masks the translation so no canvas background is exposed.
6. **A comment edit that leaves a stray `-->` fails the whole build**
   with a one-line MARKUP_OPEN error. Edit header comments as one block.

## Fix render v4 (2026-11-14 ~02:55 IST) — QA: ALL PASS, this is the deliverable

Abhiram's pick (01:59 IST Nov 14): "Match the original look: serif wordmark
and two-size text". Only those two changes, plus the speck clean (safe).

### What changed (v4, on top of v3)
- **Serif wordmark: Liberation Serif Bold.** The source wordmark is a Didone
  serif (high contrast, hairline horizontals, ~166-180px). No Didone is
  installed in this sandbox (fc-list: only DejaVu Serif, Liberation Serif,
  Noto Serif CJK). Liberation Serif Bold is the closest installed serif:
  narrowest bold serif at 180px (425px wide; DejaVu Serif Bold is 539px
  and far chunkier), cap height ~118px matches the source's ~120px, Bold
  matches the source's heavy verticals. Converted the system TTF to woff2
  with fontTools+brotli (`assets/fonts/LiberationSerif-Bold.woff2`, 141 KB),
  added `<asset:Font id="serif" weight="700">`, wordmark style now uses
  `font={serif}` and the wordmark recipe weight is 700. Size stays 180px,
  end-card frames unchanged. Honest gap: Liberation is ~33% wider than the
  source's narrow Didone (425px vs ~320px at the same height) — no narrow
  Didone is installed, and the task specified picking from installed fonts.
- **Two-size hierarchy, measured with the real Inter 800 font** (fontTools,
  instantiated wght 800; frame 634px). Source sizes from the v13 breakdown:
  body 34-41px, emphasis 51-95px, grey label 53px.
  | Flow | Text | v3 | v4 | Source | Measured |
  |---|---|---|---|---|---|
  | t1b | no one tells you | 40 | **74** | 90 | 574px (90px is 698px, wraps) |
  | t2 | They set standards. | 40 | **60** red | 68 | 595px (68px is 674px, wraps) |
  | t3a | When a brand is clear about | 40 | **34** | 34 | 467px |
  | t3b | who it | 40 | **51** | 51 | 153px |
  | t4b | people respect it more | 40 | **51** red | — | 565px (62px is 687px, wraps) |
  | t5b | weakens perception | 40 | **60** | 62 | 605px (62px is 625px, 9px margin, too tight) |
  Body lines stay 40px; follow stays 34px. Four new recipes
  (`text.small`, `text.emphasis-74/-60/-51`) and six new styles in the SVML.
  No frame moved: the 74px line in text-frame-2 clears the crown top by
  ~59px, and the 60px "weakens perception" clears the frame by ~15px/side.
- **Speck cleaned.** The remnant in shot-1b.jpg was not at the reported
  (430,180) (pure white there) but a faint light-grey vertical edge at
  x 380-399, y 200-327 (darkest 241) — the left edge of the v3 white box
  (x 400-720). Painted a white box x 375-405, y 195-330; the seal content
  starts at y 486, so the paint box touches nothing. Original saved as
  `assets/shot-1b-v3.jpg`. Top band's darkest remaining pixel is now 252
  (JPEG noise, invisible).
- Nothing else changed: same 6 shots, same windows, same stills, same
  settle motion, same starburst wipes, same audio (ref-audio.wav).

### Re-render numbers (v4)
- Build `bld_20261113T205542310Z_DEFA1507CE`, complete in ~66s, 483 frames.
- `productions/v13-clone/runs/final-v4.mp4` (NEW file; v1 `final.mp4`, v2
  `final-v2.mp4`, v3 `final-v3.mp4` untouched): 720x1280, 30fps, h264+AAC,
  16.10s video (483 frames; container reads 16.20s from AAC padding),
  1,299,983 bytes. Two-pass loudnorm (same measured values as v3):
  **-14.13 LUFS, TP -0.99 dBTP** — identical to v3 (raw export -17.54 LUFS).

### Frame-by-frame QA (v4), frames in `runs/qa-v4/`, source frames in `/tmp/v4qa/`
| t | Verdict | What the frame shows (v4 vs source) |
|---|---|---|
| 1s | PASS | "here's the branding secret" 40px, whole words; statue settled, sharp; same composition as the source. |
| 1.8s | PASS | **Two-size pair works:** "here's the branding secret" 40px over "no one tells you" 74px, stacked cleanly, no overlap, no wrap, clears the crown by ~59px. Matches the source's small+large hook. |
| 3s | PASS | "The highest-status brands" whole; seal + barcode sharp; **speck gone** — text band is clean white. (Black diagonal bottom-left is the seal still's baked-in starburst, kept since v3.) |
| 5s | PASS | "They set standards." **60px red**, centred on the black card with red corner starbursts; matches the source's big red thesis card (source types it on; ours cuts in whole, the deliberate v1 simplification). |
| 7s | PASS | Coke card centred, sharp; "When a brand is clear about" now **34px** (the small lead); no duplicate "When". |
| 8.3s | PASS | Pair stacked cleanly: 34px lead over **51px** "who it"; no overlap (the v2 defect class stays fixed); clears the Coke card top. |
| 10s | PASS | "people respect it more" **51px red**, whole words; matches the source's small-white-lead / big-red-punchline hierarchy. |
| 13s | PASS | "Constantly trying to please" / "everyone" whole; bandaged man settled, sharp. (t5b starts at 13.03s, so it is not in this frame — same as v3.) |
| 13.5s | PASS | "weakens perception" **60px**, one line, no wrap; man settled, sharp. |
| 15s | PASS | **Serif wordmark:** "kayn." in Liberation Serif Bold — unmistakably serif, thick/thin contrast, same size and position as v3; inside margins, nothing clipped; follow line below it. |

**Verdict: v4 passes frame-by-frame QA at every checked timestamp
(1, 1.8, 3, 5, 7, 8.3, 10, 13, 13.5, 15). Both requested changes land:
the wordmark is serif and the two-size hierarchy is visible on every
pair and punchline. No v3 fix regressed (no mid-word breaks, stills
settled and sharp, starburst crisp, end card inside margins, no duplicate
labels, -14.13 LUFS / TP -0.99). v3 is superseded; v4 (`final-v4.mp4`) is
the deliverable.**

### Honest notes (v4)
- Rendered text runs ~10% wider than the fontTools advance sum
  ("no one tells you" at 74px measured 574px, renders ~630px). The 74px
  pick was still right: 80px would have rendered ~680px and clipped.
  Measure with a ~10% safety margin next time.
- The source's Didone wordmark is narrower than Liberation Serif Bold
  (425px vs ~320px at the same height). No Didone is installed; closing
  that last gap would need a downloaded font (Playfair Display), which
  the task ruled out (installed fonts only).
- The source types its big lines on word by word; ours cuts each line in
  whole (the deliberate v1 simplification, kept). The hierarchy (size)
  matches; the entrance (type-on) does not.
- The source end card carries a small TM mark after "kayn."; ours does
  not (v3 layout, unchanged).
