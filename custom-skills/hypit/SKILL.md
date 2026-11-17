---
name: hypit
description: Hypit — open-source video system that rebuilds a reference video as an editable SVML (Structured Video Markup Language) project. Use for reference-video ingest: take a reel from ~/workspace/content-creation/references/, extract its production structure (shot timing, caption style, transitions, B-roll placement, motion grammar) as an SVML template, and render it code-rendered with $0 generation cost. Never for copying a creator's topic, hook or script — structure only. Code-rendered mode only; no paid generation, no HypiHub, no signups, no accounts or keys.
---

# Hypit — reference ingest + code-rendered builds

Hypit (github.com/hypit-ai/hypit, v0.3.2 tested 2026-11-13) rebuilds a reference
video as a complete editable project in SVML, with everything anchored to WORDS
instead of seconds. In this operation it automates the reference-ingest step
that used to be manual: watch the reel, write a breakdown, fold techniques into
the editing style. Hypit produces the breakdown as a buildable SVML composition.

## Non-negotiable rules

1. **Originality is absolute.** References teach style, format and visual
   grammar ONLY. Never copy a reference creator's topic, title, hook or script.
   A Hypit clone that contains the reference's actual words, hook or topic is a
   TEST artifact only — it lives in `hypit-test/` and is never published, posted,
   scheduled or queued. The reusable output is a TEMPLATE with the reference's
   content stripped out, filled with OUR script (Gate A) and OUR facts.
2. **Zero budget, code-rendered mode only.** No paid generation. No HypiHub
   credits, no plan, no signup, no account, no API key — for Abhiram or for the
   agent. If any step asks for a paid key, credits or a signup, STOP at that step
   and report it. Never put a credential in any file.
3. **No generation calls in a build.** An SVML used here contains NO seedance,
   gpt-image, fishaudio or other generation import. All media is local
   (extracted stills, our own assets, reference audio for test clones only).
4. **House rules still apply** to anything built with it: static solid
   backgrounds only, one locked caption system (Inter 800 word-synced, active
   word bold with restrained selection box, never the yellow flood box), no brand
   name in a video, hold the reveal, evidence on screen at the spoken moment,
   real media first, no em dashes in audience text, watermark
   @thewrapper.economy on new builds, -14 LUFS, 9:16 1080x1920 30fps. Voice is
   Chatterbox default (locked), never cloned. Gate A (script from his thought
   first) applies to every video, including one built from a Hypit template.
5. **Do not build a publishable video with Hypit yet.** Integration + test only
   (his order, 2026-11-13). A Hypit template becomes a publishable video only
   through the normal pipeline (Gate A script, Gate B storyboard, video-qa-gate).

## Install (sandbox, verified 2026-11-13)

- Node v24.22.1, pnpm 10.33.4, npm 10.9.4. npm global bin is
  `~/.npm-global/bin`, NOT on the default PATH: export
  `PATH="$HOME/.npm-global/bin:$PATH"` first.
- `npx skills add hypit-ai/hypit -g` HANGS in this sandbox (no output, 0.1% CPU
  — do not use). Install the CLI directly:
  `npm install --global @hypit/hypit@0.3.2` (137 packages, ~54s).
  Verify: `hypit version` → `@hypit/hypit 0.3.2`.
- Skill files live in the repo (cloned to `/tmp/hypit` for reading):
  `/tmp/hypit/skills/hypit/SKILL.md` + `references/` (creation, production,
  environment, playbooks). Read those before authoring SVML.
- `hypit` is NOT on the default PATH in fresh shells — use the full path
  `~/.npm-global/bin/hypit` or export PATH as above.

## Runtime profile (local only, $0)

Project-local profile `hypit.runtime.json` (format `hypit.runtime-local@1`).
Endpoints used: `media.local`, `html.local` (code-rendered HTML rasterizer),
`whisperx.local` (local WhisperX, small model, CPU int8). The starter profile
ships a `hypihub.default` endpoint with an API-key reference — REMOVE it
(zero-budget guardrail); the profile must contain no credential reference.

- **html.local needs a browser binary.** Puppeteer's downloader fails in this
  sandbox (egress proxy mangles the TLS handshake to storage.googleapis.com —
  same proxy issue as Edge TTS). Workaround, done once: download Chrome
  Headless Shell 152.0.7928.2 with curl and extract it to
  `~/.cache/hypit/html-rasterizer/chrome/chrome-headless-shell/linux-152.0.7928.2/chrome-headless-shell-linux64/`.
  Verify with `hypit doctor` (html.local usable).
- **whisperx.local needs a Python venv** (`uv sync` of the provider runtime)
  plus model downloads. One-time setup is heavy: ~3GB of deps, 88 min for the
  venv through the slow proxy (7.2GB installed, whisperx 3.8.6), then the
  360MB wav2vec2 alignment model. GOTCHA (hit 2026-11-13, fixed): the first
  prepare run fails at the last step — NLTK's `punkt_tab` download is blocked
  by the egress proxy's SSRF filter (`[pathsec.urlopen]: SSRF attempt to
  restricted IP 198.18.132.242`). Fix: download `punkt_tab.zip` with curl
  from `raw.githubusercontent.com/nltk/nltk_data/gh-pages/packages/
  tokenizers/punkt_tab.zip` and unzip it into the program's
  `nltk_data/tokenizers/` dir (the prepare script skips the download when the
  data is already on disk), then re-run prepare (~3.5 min). The service must
  be STARTED before use: `hypit programs up --endpoint whisperx.local`
  (doctor shows MANAGED_PROGRAM_DOWN otherwise). `hypit transcribe` takes NO
  `--endpoint` flag — it uses the Runtime Profile's selected endpoint.
  VERIFIED 2026-11-14: `hypit transcribe` on the v13 reference → 52 words in
  6 passages, 21.6s; 52/52 words identical to faster-whisper, word starts
  agree to mean 0.100s, max 0.233s (WhisperX ~0.16-0.23s later on 13 words).
  FALLBACK (verified): `~/whispenv` faster-whisper `small`, word timestamps
  on, reproduces a reference transcript exactly (9/9 segments, 52 words,
  ±0.02s). Use it for word timings and author explicit Timeline windows
  instead of the WhisperX alignment step.
- ffmpeg 8.1.2 + ffprobe on PATH. `uv` at `~/.local/bin/uv` (installed via the
  official astral installer; `pip install uv` fails, PEP 668).

## Reference-ingest workflow (per reel)

Project layout (Hypit's convention): a project dir with `package.json`
(`hypit.project: true`), `references/<ref>/{source.mp4, ANALYSIS.md,
TIMELINE.md, transcript.json, evidence/}`, `productions/<target>/{*.svml,
*.svs, *.svrun, assets/, runs/}`, `hypit.runtime.json`.

1. **Pick a short reel** from `~/workspace/content-creation/references/`
   (reel-*.mp4). Copy it to `references/<ref>/source.mp4`.
2. **Probe + boundaries (Hypit CLI, local, instant):**
   `hypit media probe <source>` (duration, size, fps, audio),
   `hypit media boundaries <source>` (visual-change candidates; strong scores
   ≥0.6 are shot boundaries — verified to match a manual breakdown exactly),
   `hypit media tiles <source> --start 0 --end <dur> --every 1 --columns 4
   --rows 4 --cell 360 --to references/<ref>/evidence/overview.jpg`.
   Note: `hypit media frames --at` takes COMMA-SEPARATED times
   (`--at 6.9,7.3,7.8`), not repeated flags.
3. **Transcribe (word times):** `hypit transcribe <source> --endpoint
   whisperx.local --language en --to references/<ref>/transcript.json`
   once WhisperX is ready; until then faster-whisper small from `~/whispenv`
   with `word_timestamps=True` (see fallback above). Cross-check the transcript
   against the manual breakdown if one exists.
4. **Write ANALYSIS.md + TIMELINE.md** (whole-piece model, systems, shot list,
   what transfers vs what does NOT transfer). The existing manual breakdown in
   `videos/ref-batch-2026-11-08/breakdowns/` is the source; Hypit's boundaries
   and tiles corroborate it.
5. **Author the SVML** (`productions/<target>/<target>.svml` + `look.svs`
   recipes + `<target>.svrun` targeting `final.video`):
   - Canvas 720x1280 for a 720p reference test (1080x1920 for a real template).
     Clock 30fps.
   - Assets: `<asset:Image>/<asset:Audio>/<asset:Font>` with local `src`
     paths. Reference an asset:Image DIRECTLY as `{shot-1}` (the Blob) — NOT
     `{shot-1.image}` (`.image` is only for model Surfaces like gpt:Image).
     Fonts: copy the woff2 into `assets/fonts/` and use `<asset:Font>` — no npm
     font download needed.
   - Stills: extract frames at the START of each shot (before on-screen text
     appears) so no baked-in text duplicates the rendered flows. Mid-shot
     frames carry the reference's text baked in.
   - Timeline: ALL durations must be FRAME-EXACT (whole frames at the clock
     rate). `4.73s` fails (`Timeline construction duration must resolve to a
     non-negative exact frame extent`); use `142f`. Convert word times to
     frames (seconds x 30, rounded). `for="12f"` and `from="shot1.start+15f"`
     are valid.
   - Script: `<script>` segments are lowercase `[a-z][a-z0-9_-]{0,63}`.
     `<HOST>` is a BARE turn marker — NEVER close it (`</HOST>` breaks the
     parser with `SCRIPT_SEGMENT_CLOSE: Malformed Segment close`).
   - Text: `<typo:Flow>` with explicit Timeline + absolute Window (`during`)
     needs NO WhisperX alignment. Styles: `<typo:Style recipe={look.text.x}
     font={inter}>` + `<typo:Fill color="..."/>` child. No outline child exists
     on typo:Style — the caption-fine recipe DOES support stroke, so use the
     caption path for outlined text in a production template.
   - Motion: `<visual:Motion>` with `<visual:Pose at="start|6f|end-4f|end">`
     (y, scale, opacity, easing).
   - Film + `<html:Video id="final" composition={main.composition}
     timeline={tl.timeline}/>`.
6. **Build:** `hypit build productions/<target>/<target>.svrun --title <t>
   --follow`. Then `hypit get <build-id> --output final.video --to
   productions/<target>/runs/final.mp4`. Verify with ffprobe + frame QA.
7. **Template:** strip the reference's words, images and wordmark from the
   SVML into a parameterized template (see `productions/v13-clone/
   TEMPLATE.md`). Record what transfers and the known authoring gaps.

## Verified test (2026-11-13, v13 "kayn." branding reel, 16.09s)

- Build `bld_20261113T172004202Z_A32A695155` COMPLETE in 66s (5 requests,
  483 frames rasterized in ~55s, single headless Chromium — NOT 64 parallel).
  Output `productions/v13-clone/runs/final.mp4`: 720x1280, 30fps, h264+AAC,
  16.10s, 512 KB, $0. Audio -17.54 LUFS as passed through (no loudnorm in the
  build; post needs the usual -14 LUFS pass).
- **WhisperX verified 2026-11-14:** after the punkt_tab fix (see Runtime
  profile above), `hypit transcribe` on the reference → 52 words in 6
  passages, 21.6s; 52/52 words identical to the faster-whisper transcript,
  word starts agree to mean 0.100s (max 0.233s).
- Full report: `~/workspace/content-creation/hypit-test/TEST-REPORT.md`.
- Known authoring gaps from the test render (all fixable in authoring, none a
  Hypit failure): text size 58 too big for the 88%-width frame (mid-word wraps
  and clipping); stills extracted mid-slide-in sit low/at edges; end-card
  vertical placement needs dedicated frames; one unexplained small "When"
  artifact at 7.0s; no text outline on the typo path (use caption-fine).
  **ALL FIXED in fix renders v2/v3 (2026-11-14, see TEST-REPORT.md "Fix
  render v2/v3"): 40px captions (measured with the real font, longest line
  549px in a 634px frame), settled stills with baked-in text painted out,
  split shot 1 (seal appears), settle motion (15f), crisp starburst PNG +
  diagonal sweep, red corner starbursts, 180px wordmark, -14.13 LUFS.
  Deliverable: `productions/v13-clone/runs/final-v3.mp4`, frame-by-frame QA
  PASS at t=1, 1.8, 3, 4.7, 5, 7, 8.3, 8.6, 10, 13, 15. v2 failed QA on 3
  points (starburst crossing "brands"; t1a/t1b and t3a/t3b superimposed),
  all fixed in v3.**
- **Authoring rules learned in v2/v3 (do not re-learn them):**
  1. Two text flows must NEVER share one frame while their windows overlap
     — give the second line its own lower frame (`text-frame-2`) so paired
     lines stack instead of superimposing. Check in-between timestamps
     (1.8s, 8.3s), not just round ones; overlaps hide between them.
  2. Baked-in corner art in a still can cross the text band — paint it out
     of the still (white box) rather than moving the text.
  3. `visual:Pose` supports `x` (translateX) as well as `y`, `scale`,
     `rotate`, `opacity` (confirmed in
     `@hypit/visual-track/dist/surface.js`). Diagonal sweeps work.
  4. Measure text width with the real font before sizing (fontTools on the
     woff2, instantiated at the target weight, gives exact advance widths).
     Rendered text runs ~10% wider than the advance sum (v4, 2026-11-14),
     so keep a ~10% safety margin: size lines for ~90% of the frame width.
  5. Settle motion: slide 80px + fade over 15f (0.5s), then hold — the fade
     masks the translation so no canvas background is exposed.
  6. A comment edit that leaves a stray `-->` fails the whole build with a
     one-line MARKUP_OPEN error. Edit header comments as one block.

## Limits in this sandbox (honest)

- **Memory:** 8GB total, typically only ~400-1300MB free. The build ran fine
  alongside the WhisperX install, but Chatterbox (needs ~4.5GB free) cannot
  run in the same window. Do not run a Hypit build and a Chatterbox render
  together.
- **Rendering is single-Chromium, not 64-parallel.** The README's 64-process
  figure is for HypiHub-scale runs; local builds rasterize frames sequentially
  in one browser (~8.8 frames/s at 720p here). A 60s 1080p video will take
  several minutes — acceptable, but slower than Remotion.
- **WhisperX one-time setup is heavy** (~3GB+ downloads, 30+ min through the
  proxy). Faster-whisper is the working fallback.
- **No 1080x1920 test yet.** The test was 720x1280 (the reference's native
  size). A 1080p template build is the next verification before any real use.
- **Starburst-wipe transition: DONE in v3 (2026-11-14).** A crisp 4-point
  star PNG (diagonal points, supersampled 4x) animated with a diagonal
  `visual:Pose` sweep (x/y) over a 12f window straddling the cut; red corner
  starbursts baked into the black-card background. Verified frame by frame
  (mid-wipe at 4.7s and 8.6s). No built-in equivalent exists; this is the
  pattern to copy.
- **SVML is verbose and the error messages are terse** (a bad close tag or a
  non-frame-exact duration fails the whole build in ~4s with one line). Keep a
  working example (v13-clone) as the copy-paste base.

## When to use Hypit vs Remotion

- **Hypit:** reference ingest (structure → SVML template), and code-rendered
  builds where the composition is word-anchored and the template is reused
  across videos (kinetic-type reels, ranking/board formats). Its win is the
  ingest: boundaries + transcript + SVML in one system.
- **Remotion 4.0.541 + GSAP:** everything else — the current renderer for all
  published videos. Remotion stays the default for a one-off video; Hypit is
  the reference-structuring tool and a candidate second renderer for
  template-driven series. Do not migrate a working Remotion build to Hypit.
