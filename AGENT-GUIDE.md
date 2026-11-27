# Agent Guide: How to Make a Video for The Wrapper Economy

This is the full operating guide for an AI coding agent (for example
OpenCode) working from this repo after cloning it. It is written so the
agent can make videos at Musebot's editing level. Every rule here is
grounded in the sources listed at the end. If a source is silent on a
point, this guide says so instead of guessing.

Owner: Abhiram. Channel: The Wrapper Economy, Instagram @thewrapper.economy
(Creator account). Content manager: the agent reading this file.

## 0. The three laws

1. **Zero budget.** Everything works with free and open-source tools only.
   No paid tool, API, or subscription anywhere. If a step asks for a paid
   key, credits, or a signup, stop at that step and report it.
2. **No em dashes (U+2014) in any text the audience sees.** Captions,
   on-screen text, scripts, publish packs, carousel slides, LinkedIn and X
   posts. Use commas, full stops, or restructure the sentence. Hyphens in
   compound words are fine.
3. **Do not invent facts, numbers, or claims.** Every number, name, date,
   and quote on screen or in the voiceover maps to a verified claim. If a
   claim cannot be verified, label it "reportedly" or drop it.

## 0a. Growth rules (18 Nov 2026)

Abhiram's takeaways from the growth playbook. These are standing rules,
same weight as the three laws above.

- **LinkedIn: carousels always.** Every LinkedIn post carries a carousel
  (doc/image) or exact media. Never post text-only on LinkedIn. A carousel
  made for Instagram goes on LinkedIn too when the topic fits, or make a
  separate LinkedIn version. LinkedIn text is crisp, clear, straight,
  sharp: proper information but NOT essay-length, not tiny like X, never
  a wall of text that overwhelms the reader.
- **Instagram Reels: 25-35 seconds.** Shorter videos for better
  engagement and completion (down from 60-90s). The intro must be very
  clear and proper, with the strong hook in the first second. Every
  script must give the viewer a reason to save the post, send it to
  someone, or comment.
- **Comments: mature questions, not cheap tricks.** Drive comments with
  a real question that makes someone actually open the comment section
  and answer. No engagement-bait.
- **X outbound is Abhiram's job.** He does 10-20 comments a day
  manually on bigger accounts in the niche. The agent handles the
  posting, not the replies.
- **DM automation: OpenReply.** "DM to get the link" is a proven
  Instagram growth driver. OpenReply is the approved pick, setup after
  2026-11-28. Never promise a DM reply in any post until the automation
  is live and tested.
- **Weekly targets.** Targets and the baseline live in
  `content-creation/growth-targets.md`. Measure every Sunday. A missed
  target means fixing the craft problem behind it (hook, length, save
  reason, question), not posting more.

## 0b. The Wrapper Economy swing workflow

From 2 December 2026 the main channel runs three 30–40s hook tests or trailers per week and one qualified 8–12 minute film every 10–14 days. Use the [account’s skill routes](accounts/wrapper-economy/skill-routing.md) and [runnable editorial checks](tools/editorial/README.md). Keep the verbatim thought, script, claims, assets, storyboard and QA in the existing episode folders.

During intake, use the last ten comparable public uploads per proof channel for the swing decision. Weekly discovery can also inspect the last twenty. Three distinct videos at 3× qualify the topic. Before committing to the film, compare the test Short’s **72h** stayed-to-watch with the preceding twenty comparable Shorts at **72h**. The separate opening experiment compares three pairs at **7d**. Save ten titles and three cover concepts before the film script. Abhiram approves the exact script, storyboard/visuals and finished release package. The [existing research kit](content-creation/research/creator-performance-2026-11-27) supplies the scorecard and experiment design.

## 1. The pipeline

The pipeline is the video-pipeline skill. Pick the skill that fits before
building anything. The skill decides the look, the grammar, and the
pipeline.

| Step | Skill | Output |
|---|---|---|
| 1 | raw-to-script | script.md, hooks.md |
| 1b | reference-style-extractor (only if a reference video is given; run in parallel) | style-spec.json |
| 2 | claim-verifier | claims.json, corrections.md |
| Gate A | Abhiram approves the corrected script and hook | |
| 3 | asset-hunter | manifest.json plus media and evidence shots |
| 4 | video-design-system | tokens plus style-spec (reference-derived or default) |
| 5 | storyboard-builder (plus cinematic-director for person/company specials; drama-skills for serial/story arcs) | storyboard.md/json |
| Gate B | Abhiram approves the storyboard and visuals | |
| 6 | hyperframes-build, or remotion for code-driven builds | final.mp4 |
| 7 | video-qa-gate (plus the lab loop below) | qa-report.md, publish-pack.md |

Skill selection first, every time:

- **Per-account first.** Before picking a skill, read the account profile
  in `accounts/<slug>/` (`profile.md` for niche, audience, and voice;
  `skill-routing.md` for the skill table for that account;
  `accounts/registry.md` for which account is ACTIVE). A new account
  starts from `accounts/_template/`. The narrative style guides in
  `styles/` go deeper on look and voice; the account profile is the
  routing decision.
- **video-pipeline** for a news or tech story with real photos and
  evidence cards.
- **explainer-video** for a concept explained with diagrams (flat-vector
  motion graphics, cream stage).
- **cinecode** for a documentary or long YouTube video (10 minutes or more).
- **local-short-video** for a short-form reel script plus the open-source
  production pipeline.
- **womens-health-explainer** for a Sakhi women's-health reel.
- **hypit** for reference ingest: a reference reel in, an SVML structure
  template out. Code-rendered mode only, never for copying a creator's
  topic, hook, or script.

## 2. Intake: start from his thought

1. Create the project folder and save the raw input verbatim to
   `00-raw/thoughts.md`. Never edit the raw input.
2. Ask at most ONE clarifying question, and only if the topic itself is
   ambiguous. Otherwise proceed and record assumptions in `project.json`.
3. Read the thought back short. A few words, never a long paragraph:
   "Are you thinking in this way? Are you speaking about this topic?"
   He approves, or corrects the direction.
4. Fix dictation errors from context. Transcription mishears names
   ("Higgsville" for Higgsfield, "Mask" for Musk). Resolve from context,
   list uncertain entities in the claim ledger, never silently guess.
5. State the story spine as: "Everyone X. Meanwhile Y did Z. Because W."
   If it cannot be said that way, the story is not ready. Sharpen it first.

## 3. Gate A: the script

Gate A is the first human gate and it is absolute. Nothing is built before
Abhiram has seen the script.

- **Scripts come from HIS thoughts, never invented.** "Take decisions on
  your own" covers pipeline decisions, never inventing the script's
  perspective. This is the rule that came out of his 2026-11-09 feedback
  that batch scripts felt like the agent's invention, not his views.
- Draft the script SHORT, just what the video targets. He marks changes,
  the script is redone from his feedback, and the video is edited from
  that approved script.
- The Gate A message is short and mobile-readable: up to 5 bullets of
  "you said / sources say" corrections, the corrected script, 3 hook
  options with a recommendation. Then wait for approval.
- The script is about 2.5 spoken words per second, 110 to 140 words for
  45 to 60 seconds. The finished Wrapper Economy videos run 50 to 77
  seconds, with the UPI reels at 89.9 and 83.4 seconds on approved
  scripts that ran long.
- Structure for 45 to 60 seconds: 0 to 3s hook, 3 to 15s problem, 15 to
  30s turn, 30 to 45s proof, 45 to 55s implication, 55 to 60s closer.
  Put a new fact or visual shift near the midpoint as a pattern
  interrupt, not a filler phrase.
- Hook: write 5, score each 0 to 2 on curiosity gap, specificity, stakes,
  clarity to a stranger, and visual-ability, pick 1, keep 2 as
  alternates. Below 7 out of 10 means rewrite. No throat-clearing ("In
  this video", "Today we'll"). Never name or show the hero in the hook.
  The hook is at most 12 words.
- Writing rules: spoken English, sentences up to about 12 words,
  short-short-long rhythm. One idea per beat. At most 2 numbers per beat,
  and every number gets a comparison ("ten times Giga Texas" beats
  "100 million sq ft"). Explain jargon in one clause or drop it. Active
  verbs. Banned: "So" chains, "game-changer", "revolutionary", "insane"
  as filler, "let's dive in", "but wait". On-screen text adds a new beat
  of information, it never repeats the voiceover word for word. The
  closer is one short, repeatable line that echoes the hook.
- The script output format is `01-script/script.md`: hook, beats with
  voiceover, on-screen text, B-roll, and evidence claim ids, then a
  closer, then production notes (word count, estimated duration,
  unverified claim ids). Also write `hooks.md` with the 5 hooks, scores,
  pick, and why.
- **New-model videos, the four-part checklist.** Every video about a
  newly launched model must cover all four in the script: (1) what people
  will use it for, (2) benchmarks with honest losses plus cost alongside
  score, (3) pricing per-token AND cost per task, (4) how and where to
  access it. Missing any of the four means the script is not done.
  B-roll for these videos must be proper launch images, from the
  announcement blog, X, and other launch sources.

## 4. Claims: verify before building

- Run claim-verifier after the script draft. Every number, name, date,
  and quote maps to a verified claim id in `02-claims/claims.json`.
  Corrections go in `02-claims/corrections.md`.
- Validate everything against official sources BEFORE the full build.
  Never say an unverified thing for attention.
- If claim-verifier corrects something, update the script, then re-verify
  only the changed claims. If a late fact changes, re-run claim-verifier
  on that claim before rebuilding.
- Carry the verifier's qualifiers into the voiceover ("up to",
  "proposed", "reportedly"). Attribute bold claims ("Musk calls it...").
- **Build it before the video talks about it.** For anything a video
  talks about, first make the real thing work and write the how-to doc,
  then put it in the video. If either is missing, flag it as a gap at
  Gate B.
- The UPI reels are the worked example of this discipline. Reel 1
  (the free-first trap) corrected his brief in the open: no "90 percent
  adopted" (real figure about 1 in 3 Indians onboarded), no "now
  charging" as a live fact (the 0.4 percent fee was announced in
  September, deferred in October, not live), no "GST on UPI" (the real
  story is Karnataka using UPI data for GST notices in July 2025).
  Reel 2 corrected "Super Cash" to the app super.money, and used "they
  expire" with no number for Navi Coins because the expiry figures
  conflicted. The do-not-claim list lives in each Gate A script file.

## 5. Gate B: the storyboard

- Build ONLY from the Gate A approved script. If a beat has no approved
  script source, stop. Do not invent a new angle in the storyboard.
- One shot per about 1.5 to 3 seconds. Every beat has at least 2 visual
  changes. One visual per spoken phrase.
- Draft timing from words at about 2.5 words per second. After the
  voiceover is generated, re-time every shot to the real word timestamps.
  The storyboard has two states: `draft` and `locked`.
- Every beat names its ONE visual (one object, one diagram, one number)
  and the beat's single idea. If a beat needs two visuals to make sense,
  split the beat.
- The Gate B message is the storyboard table, the asset contact sheet,
  the gap list, and 2 to 3 specific questions at most. Then wait for
  approval, then lock.
- The per-shot build brief (fill it before stage 6): GOAL in one
  sentence, OUTPUT (renderer plus size), TIME in seconds and frames,
  LOOK (hex palette, one accent colour, typeface, weight, size,
  tracking), MOTION (cubic-beziers, springs as damping ratios, durations
  in frames, numbers only), SHOTS (frame ranges, one hero move per shot,
  handoff), MODEL/CAMERA for 3D only, IDENTITY LOCK (what may never
  change), ASSETS from `03-assets/manifest.json` (if something is
  missing, stop and ask, never draw a convincing fake), BANNED (copy in
  `04-design/banned.md`), QA (stills at named frames, contact sheet,
  review, then the full render), SYNC (word timings from the whisper
  transcript, every display lands exactly on its word's start time,
  never before, one display per spoken phrase).
- **Beat structure (Abhiram's answers, editing-style-profile Q1 to Q3).**
  One visual per spoken phrase. Working range: 14 to 16 beats at 50s,
  17 to 19 at 60s, 20 to 22 at 77s. The beat count must fall out of the
  script, not be fixed in advance. Do not pad to hit a number. Average
  body shot length about 3.3 seconds. Hook is the exception: 2 to 3
  micro-beats at 0.5 to 0.8 seconds each in the first 1.5 seconds, OR one
  held frame with fast type-on resolving inside 1.5 seconds. The hook
  must still obey hold-the-reveal. Speed comes from type and cut rhythm,
  never from showing the answer early. A hold over about 10 seconds works
  only when the diagram animates while the voiceover runs. Never hold a
  static card that long. If the diagram is not animating, cut.
- **Sync rule (locked by the existing rule, not a new choice).** Beats
  cut on the keyword, synced to the voice. A new display lands on the
  onset of the stressed word, never a frame early, never mid-word. The
  beat holds through the end of the spoken phrase. Exception: if a phrase
  runs longer than about 4 seconds, split it at a comma.

## 6. Assets: real media first

- Real media first, with credit. Real footage, screenshots, official
  media. AI-generated visuals only as a labeled last resort, never for
  real events, people, or evidence.
- Every asset's licence and credit is recorded in
  `03-assets/manifest.json` and appears in the publish pack. Never
  rendered on a frame.
- Sources that work: Wikimedia Commons (best for hero images, licence
  plus resolution), Openverse (CC, commercial licence type), Pinterest
  via yt-dlp or gallery-dl, and the bundled image-search CLI (topical,
  no licence data). Helper: `~/workspace/tools/fetch-image.sh <source>
  <url-or-query> <out-stem>`. Instagram photo and carousel posts fail on
  yt-dlp 2026.10.26, reels work. One Instagram fetch at a time, at least
  60 seconds pause, retry once, never with cookies or login.
- A physical object that is the hero of a shot gets a REAL photo or
  press-render PNG, never a drawn vector, emoji, or SVG. Code graphics
  are for diagrams only.
- Never just zoom a screenshot. Rebuild its text as our own readable
  component. The rebuilt component IS the B-roll.
- Privacy must be SHOWN. A person whose face must not appear is shown
  as a figure with a BLURRED face. No face of a private person anywhere.
- Visual clarity at 360 pixels wide: never a lone small object in a
  frame. Draw every comparison side by side in one shot. If a number
  matters it must be big enough to read at 360 pixels or spoken by the
  voiceover. Small text inside UI cards, small gauges, and small tags do
  not count as showing a number.

## 7. Design tokens

- Canvas: 9:16, 1080x1920, 30fps.
- Colours: background `#0B0D10`, text `#F5F5F2`, accent `#FFD400`,
  good `#3DDC97`, bad `#FF4D4D`, muted `#9AA0A6`. One accent colour per
  video.
- Hero text and numbers: Anton or Archivo Black, uppercase, 140 to
  180 pixels.
- Captions and body on-screen: Inter 800, 72 to 88 pixels, line-height
  1.05, max 2 lines.
- Status pills and data tags: JetBrains Mono 700, minimum 28 pixels.
- Max 8 words on screen per moment except captions. One idea per
  screen.
- Safe zones: keep all text inside top 220 pixels, bottom 380 pixels,
  left 60 pixels, right 120 pixels reserved for platform UI. Captions
  sit at y about 1250 to 1450.
- Text legibility: dark scrim gradient (40 percent black) or 6 pixel
  dark stroke over footage. Never place text on busy areas without one.
- On-screen text stays up at least 0.3 seconds per word plus 0.5
  seconds. A two-word title needs 1.1 seconds. The hold is a floor, the
  voiceover timing decides the actual on-screen window. A display never
  appears before its word.
- Put every motion value in one tokens file (`04-design/tokens.css` or
  `style-spec.json`, or a `motion.js` equivalent). Instruct the build
  agent: use only these tokens, no inline numbers.
- Motion: default cut is a hard cut (about 70 percent of cuts). Max 2
  other transition types per video (quick slide or whip 0.2 seconds, zoom
  punch). Vary transitions, never the same twice in a row. A circular
  wipe is used only at stage boundaries. One hero move per shot.
  Camera movement in every shot, at minimum a slow push-in or drift on
  the photo or diagram layer. Stills push in 1.00 to 1.08 over the shot.
  Hero number count-up 0.8 to 1.2 seconds, ease power2.out, then a
  subtle scale punch (1.0 to 1.06 to 1.0). A number that changes over
  time is shown MOVING, a ticking counter is proof, a printed number is
  a claim.
- Sound: voiceover loud and clean, music about 20 dB below the voiceover
  and ducked a further 6 dB under speech, soft whoosh on transitions,
  tick on count-ups, one impact on the hero number. Final integrated
  loudness -14 LUFS.

## 8. Build: Remotion (publishable videos)

Remotion 4.0.541 plus GSAP is the renderer for published videos. Remotion
stays the default for a one-off video. Do not migrate a working Remotion
build to Hypit.

- **Project layout.** Every video folder uses the same layout:

```
videos/<slug>/
  project.json            stage status, assumptions, decisions
  00-raw/thoughts.md      verbatim input, never edited
  01-script/              script.md, hooks.md (gate-a-script.md)
  02-claims/              claims.json, corrections.md
  03-assets/              manifest.json, video/, images/, evidence/, logos/, audio/
  04-design/              style-spec.json, tokens.css, banned.md
  05-storyboard/          storyboard.md, storyboard.json (timings-locked.json)
  06-build/               HyperFrames project (or 06-remotion/ for Remotion builds)
  07-qa/                  qa-report.md
  08-publish/             publish-pack.md
  out/                    final.mp4, final-light.mp4, thumbnail.png, publish-pack.md
```

Note: the two UPI reels carry both `06-build/` and `06-remotion/`, and
their `08-publish/` folder holds the publish pack while `out/` also
carries a copy. The layout above is the canonical form; the UPI folders
are the concrete example to copy.

- **Install dependencies first.** `node_modules/` is not in the repo (it
  is gitignored). After cloning, run `pnpm install` inside each
  `06-remotion/` project before rendering. Do not commit `node_modules/`,
  and do not symlink it to another project's folder. The old repo carried
  absolute symlinks to one shared `node_modules` that broke on any other
  machine; they were removed in the Nov 17 reorg.

- **Voiceover.** Render with Kokoro af_heart, the working voice since
  2026-11-16. Local kokoro_onnx in `~/kokoroenv`, model
  `~/.cache/hyperframes/tts/models/kokoro-v1.0.onnx`, speed 1.0, lang
  en-us. The UPI reels used per-reel scripts in the project root
  (`render_vo_kokoro.py`, `word_times.py`, `lock_timings.py`,
  `gen_captions.py`). Label every build with the voice used.
- **Word timings.** faster-whisper `small`, CPU int8, from `~/whispenv`,
  `word_timestamps=True`. If a model download fails, use
  `env -u no_proxy -u NO_PROXY -u NODE_USE_ENV_PROXY
  HF_HUB_DISABLE_XET=1`. Captions are script-derived, so on-screen
  spellings stay exact even when the recogniser mishears a proper noun.
- **Re-time to the real voice.** The draft storyboard timing (2.5 words
  per second) is an estimate. The UPI reels show why: Reel 1 drafted
  at 81.6 seconds and rendered at 89.9 seconds because Kokoro runs
  slower than the estimate. Re-lock every shot to the real word
  timestamps (`05-storyboard/timings-locked.json`) before the full
  render.
- **Render environment.** `TMPDIR=$HOME/workspace/.hyperframes-tmp` on
  every render, `/tmp` is full. Chrome headless shell is manually
  installed at `~/.remotion/chrome-headless-shell/`; Remotion's own
  downloader stalls. `public/` symlinks are NOT followed, fonts, audio,
  and assets must be real copies. Fonts load with `@remotion/fonts`
  `loadFont()` plus `staticFile()`; esbuild rejects absolute URLs in
  `@font-face`. GSAP timelines are paused, built once in `useEffect`,
  seeked per frame from `useCurrentFrame()` (shot-local seconds inside
  a `Sequence`). Interpolate is fine for counts and fills; GSAP is for
  pops, sweeps, and staggers.
- **A static element held longer than 0.5 seconds flags as frozen.**
  Give every diagram a continuous slow motion (a zoom, a filling
  element, a moving playhead).
- **Loudness.** Final mix -14 LUFS, true peak below -1.0 dBTP, via
  two-pass loudnorm. Reel 1 measured -14.01 LUFS with true peak -1.49
  dBTP. Reel 2 measured -14.0 LUFS with true peak -1.4 dBTP. If a
  loudnorm pass re-measures above -1.0 dBTP after AAC encoding, redo
  pass 2 with more headroom (the leaderboard build needed TP -1.5 in
  pass 2 to land at -1.21 dBTP).
- **Light copy.** Deliver a light copy (crf 23, about 10 MB) as the
  attachment alongside the final. The UPI reels' light copies are
  `out/final-light.mp4`.
- **Thumbnail.** The thumbnail is a frame from the video, usually frame
  0 or the hook frame, with the hook as text readable at 2 cm size. The
  UPI reels use frame 0.

## 9. Build: Hypit (reference ingest and template builds)

Hypit (github.com/hypit-ai/hypit, v0.3.2 tested 2026-11-13) rebuilds a
reference video as an editable SVML project, with everything anchored to
words instead of seconds. Code-rendered mode only. No paid generation, no
HypiHub, no signup, no account, no API key.

- Install: `npm install --global @hypit/hypit@0.3.2`. Do not use
  `npx skills add hypit-ai/hypit -g`, it hangs in this sandbox. Verify
  with `hypit version`, which prints `@hypit/hypit 0.3.2`. Hypit is not
  on the default PATH in fresh shells, use `~/.npm-global/bin/hypit`
  or export the npm global bin onto PATH.
- Reference-ingest workflow per reel: copy the reel to
  `references/<ref>/source.mp4`, probe it (`hypit media probe`,
  `hypit media boundaries`, `hypit media tiles`), transcribe it for word
  times (faster-whisper small from `~/whispenv` is the working fallback
  when WhisperX is not ready), write ANALYSIS.md and TIMELINE.md, author
  the SVML, build with `hypit build`, fetch with `hypit get`.
- SVML authoring rules learned the hard way: all durations must be
  frame-exact (whole frames at the clock rate, `142f` not `4.73s`).
  Script segments are lowercase `[a-z][a-z0-9_-]{0,63}`. `<HOST>` is a
  bare turn marker, never close it. Two text flows must never share one
  frame while their windows overlap, give the second line its own lower
  frame. Measure text width with the real font before sizing, and keep
  a 10 percent safety margin (rendered text runs about 10 percent wider
  than the advance sum). Settle motion is a slide of 80 pixels plus fade
  over 15 frames (0.5 seconds), then hold. Reference an asset Image
  directly as `{shot-1}`, not `{shot-1.image}`. Extract stills at the
  start of each shot, before on-screen text appears, so no baked-in text
  duplicates the rendered flows.
- **Originality is absolute.** References teach style, format, and visual
  grammar only. Never copy a reference creator's topic, title, hook, or
  script. A Hypit clone that contains the reference's actual words, hook,
  or topic is a TEST artifact only. It lives in `hypit-test/` and is
  never published, posted, scheduled, or queued. The reusable output is
  a TEMPLATE with the reference's content stripped out, filled with OUR
  script (Gate A) and OUR facts.
- **Do not build a publishable video with Hypit yet.** Integration and
  test only, per his order of 2026-11-13. A Hypit template becomes a
  publishable video only through the normal pipeline (Gate A script,
  Gate B storyboard, video-qa-gate). The leaderboard video ("The
  leaderboard is branding", 28.6 seconds, 720x1280, Kokoro af_heart,
  -14.16 LUFS, true peak -1.21 dBTP) is the first original-content build
  on the Hypit pipeline and the proof that a template carries new
  content. A 1080p Hypit template build has not been verified yet.
- **No generation calls in a build.** An SVML used here contains no
  seedance, gpt-image, fishaudio, or other generation import. All media
  is local.
- Rendering is single-Chromium, not 64-parallel. About 8.8 frames per
  second at 720p here. A 60 second 1080p video takes several minutes.
  Acceptable, but slower than Remotion.

## 10. QA gate

Run the lab loop before the full render: render stills at named frames
plus a contact sheet, score them 1 to 10 on the QA scorecard (hook in
first 2 seconds, readability at 360 pixels wide, motion quality, variety,
composition, brand accuracy, sound sync, everything 8 or above), fix the
3 worst things WITH frame numbers, repeat 2 to 4 rounds, then render the
full thing. Stills rounds do NOT count against the max-2-fix-loops rule.
A fix loop is a change plus a full re-render AFTER the full video exists.
After the full render, at most 2 fix loops, then deliver with remaining
issues listed.

The QA checks, as run on the UPI reels:

- **Format:** ffprobe, H.264 1080x1920, 30fps, AAC.
- **Loudness:** -14 LUFS integrated, true peak below -1.0 dBTP.
- **Black frames:** blackdetect. Verify every flagged segment by viewing
  the frame. The UPI reels flag black stages with caption only, which
  are false positives, not empty frames.
- **Frozen frames:** freezedetect. Verify every flagged segment. Slow
  camera drift on a solid stage flags and is a false positive. A real
  freeze is a fail.
- **Transcript against the locked script:** transcribe the final audio
  with faster-whisper small and diff it against the locked script. A
  ratio around 0.95 or above passes when every diff is an ASR
  proper-noun artifact (Jio heard as Geo, PhonePe as PhoneP, lakh as
  lac). Prompt-biased re-transcription confirms the voiceover says the
  right words. Captions are script-derived, so on-screen spellings are
  exact.
- **Sync frames:** every display lands exactly on its spoken word.
  Check the landing frames shot by shot (the UPI QA reports list the
  landing frame or second for every shot).
- **Frames viewed:** every scene and every diagram, at full size and at
  360 pixels wide. ffmpeg review one-liners, outputs to `07-qa/`:
  contact sheet `ffmpeg -i out/final.mp4 -vf
  "fps=2,scale=270:-1,tile=6x5" -frames:v 1 07-qa/contact.png`,
  action strip `ffmpeg -ss 4.1 -i out/final.mp4 -vf
  "scale=320:-1,tile=12x1" -frames:v 1 07-qa/strip.png`, phone test
  `ffmpeg -i out/final.mp4 -vf "fps=1,scale=360:-1,tile=5x3"
  -frames:v 1 07-qa/phone.png`.
- **Caption word-sync:** the highlight lands exactly on the spoken
  word. Caption gaps at voiceover pauses are expected; the chunk system
  only shows a chunk while its words are being spoken.
- **Palette check:** no off-palette colours.
- **Rule audit:** no brand name or wordmark on any frame, no source or
  credit text on any frame, backgrounds static solid only, no flood box
  behind the active caption word, watermark present on new builds, no
  hero or wordmark or name in frame 1, every beat that owns a real image
  shows it as B-roll, no link or DM promise, every on-screen number maps
  to a verified claim.
- Notes point at frames, not feelings ("the punch at frame 84 peaks
  late, move it 2 frames earlier").
- After every video, any fix that worked goes into `04-design/banned.md`
  and, if it generalises, into the skill files.

## 11. Publish pack and scheduling

The publish pack (`08-publish/publish-pack.md`, copy in `out/`) holds:

- The video file and its length, format, voice, loudness.
- The thumbnail (`out/thumbnail.png`).
- The caption: hook first line, at most 150 words, one goal (saves or
  shares), close with a question or fightable claim, max 5 hashtags.
  Write 2 to 3 distinct options and recommend one.
- The pinned sources comment, with outlet names and dates. The connector
  cannot post comments, so the pinned comment is pasted in the Instagram
  app by hand.
- The post-publish checklist, which is Abhiram's manual steps: hide like
  count and view count in the Instagram app (the connector cannot), hide
  share count via the connector after publishing, paste the pinned
  sources comment.

Scheduling:

- Instagram @thewrapper.economy, 1 video a day, 19:00 IST, via Buffer.
  Buffer free caps at 10 scheduled posts per channel, so top the queue
  up as slots free. The queue was full at 10 of 10 through Nov 26, 2026,
  which is why the UPI reels waited for Nov 27 and Nov 28 slots.
- **Approval before scheduling EVERYTHING.** Topic plus exact text plus
  visual, every time. Nothing is scheduled or published without his go.
- The native Instagram scheduler is the preferred path over Buffer in
  principle, because Buffer caps the queue, but it returned a 403 for
  one video on this account, so it is proven blocked there. Do not assume
  it works. The move decision (move the Buffer posts now, or use native
  only for new posts) is still open.
- Time-sensitive and trending posts go out IMMEDIATELY when they are
  real. Explainers can go later.
- X posts are drafts only, he posts manually (X bans automation
  accounts). Short and sharp, at most 280 characters.
- LinkedIn: at most 150 words, opinion in the first 3 lines, at most 3
  hashtags, human rewrite mandatory.
- Reddit: parked, manual only. No Reddit connector exists yet.

## 12. The locked rules (all of them, in one place)

1. **Static solid backgrounds only.** White, black, or one solid colour
   per beat. No ShaderBackground, Pixelfx backdrop, animated gradient,
   particles, or drifting texture. Camera movement lives on the photo
   or diagram layer, never the backdrop. A pattern interrupt is a
   solid-to-solid colour flip, not motion.
2. **One caption system everywhere.** Inter 800 word-synced, max 2
   lines. Active word is BOLD plus a restrained selection-style box
   (thin corner-dotted outline, the speedy_devv v20/v23 grammar), never
   the black-on-#FFD400 yellow flood box. That flood box is banned.
   Talking-head format only: small mono captions at the seam, no
   selection box over the face.
3. **B-roll is real evidence.** Every video with real source material
   must show it as B-roll, full-screen or large, readable, held long
   enough to read, at the exact moment the voiceover talks about it. A
   rebuilt chart component IS the B-roll. A storyboard beat with a real
   image in `03-assets/evidence/` and no visual using it is a storyboard
   bug. Flag it at Gate B, never ship it.
4. **New-model rule.** Uses, benchmarks with honest losses plus cost
   alongside score, pricing per-token AND cost per task, how and where
   to access. B-rolls are proper launch images. Missing any of the four
   means the script is not done.
5. **Watermark.** "@thewrapper.economy", bottom-right, Inter 700 about
   30 pixels, white 55 to 65 percent opacity, no box, no animation,
   never over faces or captions. New builds only. Finished videos are
   NOT rebuilt for it.
6. **Hold the reveal.** NEVER show the hero in the opening. No wordmark,
   logo, name, or answer in frame 1. The hero gets a proper reveal
   moment later, like a character reveal. Showing the hero up front
   kills the curiosity.
7. **Promise rule.** Never promise "link in the description" or "comment
   X and I'll DM you the link" unless it is true at post time.
   Comment-to-DM is NOT live. OpenReply is the approved pick, with setup
   after 2026-11-28, and ManyChat is the fallback. Do not claim it works
   until that setup is live.
8. **Scripts from his thoughts plus Gate A.** Script first, short, from
   his thought. He marks changes. Build only from the approved script.
9. **Feedback becomes a rule, and no rebuild.** Every feedback updates
   the skills. Delivered videos are NOT rebuilt for minor feedback. A
   rule applies to future videos only. Re-edit only if the storyboard is
   completely wrong.
10. **Evidence-first.** Claim to proof shown on screen at the exact
    moment spoken.
11. **Build it before the video talks about it.** The real thing working
    plus the how-to doc first, then the video.
12. **Privacy shown.** A face that must not appear is a figure with a
    BLURRED face. Never just zoom a screenshot, rebuild its text as our
    own readable component. Validate against official sources BEFORE the
    full build. Every plot point gets a storytelling visual.
13. **Physical hero is a real photo or press-render PNG**, never a drawn
    vector, emoji, or SVG. Code graphics are for diagrams only.
14. **DeepSeek v1 rules.** NEVER "The Wrapper Economy" name in a video.
    Vary transitions, never the same twice in a row. Camera movement in
    every shot. Visuals must LOOK like the thing. Build a proper visual
    where the concept demands it. Sync exact, never before the voice.
    First 3 seconds a top-notch showstopper.
15. **Continuity plus moving numbers.** Videos over about 90 seconds
    need a continuity device (persistent nav or pipeline bar, recurring
    proof object, or numbered chapter tags). A number that changes over
    time is shown MOVING, a ticking counter is proof, a printed number
    is a claim. One continuous scale is one shot, zoom does the cutting,
    one solid stage.
16. **Talking-head, two dosages, pick per video at Gate A.** (a)
    Persistent split, evidence top about 55 percent, host bottom about
    45 percent, captions at the seam, big labels for punches,
    face-to-face closer with B-roll killed. (b) Bookend host, host in
    split screen at the open and full-screen at the close only, the
    middle is pure evidence montage carried by voiceover. Right when the
    middle is evidence-dense.
17. **House defaults.** 9:16 1080x1920 30fps, Anton or Archivo Black
    hero, Inter 800 captions, -14 LUFS, no source or credit text on any
    frame (credits in the description or publish pack only), originality
    (style, format, grammar only, never copy a reference creator's
    topic, title, hook, or script).
18. **No em dashes in audience-visible text.** Never. Use commas, full
    stops, or restructure.
19. **Zero budget.** Free and open-source tools only.
20. **Media mandatory on every post.** No text-only posts, ever. Source
    real media first with credit. Generate an image only as the worst
    case last resort. He must approve the visual BEFORE it is attached
    or queued.
21. **Approval before scheduling everything.** Topic plus exact text plus
    visual.
22. **Leak videos show the source on screen.** For a leak or rumour
    video, the source must be visible on screen at the moment each claim
    is made: outlet name plus date, and the leaker handle. This is a
    deliberate exception to the no-source-text-on-frames rule. For a
    leak, the source IS the credibility. Label the story LEAK
    UNCONFIRMED until more than one source verifies it.
23. **Voice.** Kokoro af_heart is the working voice. Chatterbox was
    deleted on 2026-11-17 on his order. Do not reinstall it. Label every
    build with the voice used. If Kokoro fails, stop, report the failure
    plainly, and get his pick instead of silently switching voice.
    Fish Audio is not a ready fallback: it needs a free account and API
    key he has not created, and its free tier is personal use only, so
    do not use it for published videos without his key and his approval.
    The Sakhi female voice is undecided. See `styles/sakhi.md`.

## 13. Open questions: do NOT guess these

- **Editing-style-profile Q4 to Q16 are unanswered.** Q4 kinetic type
  behaviour, Q5 standard transitions, Q6 how numbers are shown, Q7 SFX
  on every cut or emphasis only, Q8 music bed rule, Q9 how a chart or
  sourced number is shown, Q10 what "proof on screen" physically looks
  like, Q11 standard treatment for press renders and official images,
  Q12 repeating visual signature, Q13 what takes the most wall-clock
  time, Q14 HyperFrames blocks reused or rebuilt per script, Q15 when QA
  fails on sync, manual nudge or regenerate timing, Q16 the 2 to 3
  creators whose EDITING is the target benchmark. These are Abhiram's
  verbatim answers to give. Never fill them from references. The
  reference findings in section H of that skill are observed techniques,
  not his answers, and must never be presented as such.
- **Whether fully-rendered 3D worlds are exempt from the
  static-background rule.** Still his call. Do not build an animated
  world video until he decides. The same applies to AI video for temporal
  motion.
- **The Sakhi female voice.** Undecided since Chatterbox Turbo was
  deleted. Do not assume one.
- **The Sakhi visuals route.** Undecided: a proper 3D build in Blender,
  or a reference screenshot or video from Abhiram to match. Do not
  present either as decided.
- **The Buffer to native scheduler move.** Open: move the 9 scheduled
  posts now, or leave them and use native only for new posts. No pick
  recorded.
- **The voice question for finals.** The finished videos carry the
  Kokoro placeholder. Whether finals use his own voice or a different AI
  voice is still open.
- **Voice-model and video-generation gaps.** Built-in video generation
  is blocked for his account in India (region restriction, lasting, do
  not retry). Veo API is dead. Runway is not connected. Meta Imagine
  has no connector, do not claim it. Image generation works through the
  built-in image tool and Canva.

## 14. Worked examples in this repo

- **UPI Reel 1, "The UPI trap"** (`content-creation/videos/upi-trap-pattern/`):
  89.9 seconds, 204 words, 12 shots, Kokoro af_heart, -14.01 LUFS,
  true peak -1.49 dBTP, QA PASS. Three-case framing device (UPI, Jio,
  Android), one solid colour per case, pattern interrupt to Jio blue at
  shot 8. Hook opens on the word "FREE" only, the three logos land one
  by one on their spoken words.
- **UPI Reel 2, "How UPI actually works"**
  (`content-creation/videos/upi-how-it-works/`): 83.4 seconds, 219
  words, 13 shots, Kokoro af_heart, -14.0 LUFS, true peak -1.4 dBTP,
  QA PASS. Framing device is a palette flip per act (black for the
  mechanism, deep green `#0C3B2E` for the money), continuity device is
  the rails motif. Hook opens on the railway photo plus "WHY 40 UPI
  APPS?", no logo, no name.
- **"The leaderboard is branding"**
  (`content-creation/videos/leaderboard-is-branding/`): 28.6 seconds,
  720x1280, Hypit code-rendered build, Kokoro af_heart, -14.16 LUFS,
  true peak -1.21 dBTP. The proof that a Hypit template carries new
  content: the ranking bars are rebuilt as a clean code component, never
  the dense source chart.
- **"The model you cannot use"**
  (`content-creation/videos/model-you-cannot-use/`): ~58 seconds, Gate A
  and Gate B approved 2026-11-17, built in the account signature style
  (v20 grammar) from `accounts/wrapper-economy/`. Fable 5.2 tops the
  Artificial Analysis Intelligence Index at 65 and costs $26.54 per task
  at max; Gemini 4 Carbon was number one at launch with access limited
  through Fairwind, then general availability from November 10. Render
  pending at the time of indexing; not published.
- **The posting plan** (`content-creation/POSTING-PLAN-wrapper-economy.md`)
  shows the finished-video catalogue with captions, hashtags, sources,
  and md5 hashes for the first 17 days.

## 15. Sources

- `content-creation/README.md`, `STRUCTURE.md`, `WORKFLOW.md`,
  `POSTING-PLAN-wrapper-economy.md`, `own-style.md`
- `content-creation/videos/IDEAS-BANK.md`, `content-creation/videos/FEEDBACK-LOG.md`
- `your_files/wrapper-economy-brief.md`
- Skills: `video-design-system`, `editing-style-profile`,
  `local-short-video`, `video-pipeline`, `explainer-video`, `cinecode`,
  `hypit`, `storyboard-builder`, `raw-to-script`,
  `local-content-writing`, `local-viral-hooks`, `local-caption-writer`
- The UPI reels and the leaderboard video, listed in section 14.

## 16. Source gaps and conflicts found while writing this guide

- **Voice conflict in the skills.** `video-design-system` still says
  Chatterbox default is the locked permanent voice (locked 2026-11-11).
  `local-short-video` says Chatterbox was deleted on 2026-11-16 on his
  order and Kokoro af_heart is the working voice, not a locked permanent
  pick. This guide follows the newer skill and the deletion order.
  The design-system skill needs a correction pass.
- **No exact Remotion render command was found in the sources read.**
  The UPI projects carry per-reel Python scripts (`render_vo_kokoro.py`,
  `word_times.py`, `lock_timings.py`, `gen_captions.py`) and the render
  environment notes in section 8. Copy the scripts from an existing
  project folder rather than inventing a command line.
- **The project layout in STRUCTURE.md has no `08-publish/` folder**,
  but both UPI reels have one, and their `out/` also carries a
  publish-pack copy. This guide records the layout as built.
- **VIDEOS-INDEX.md and SKILLS-INDEX.md do not exist yet.** The README
  points to them as part of the reorg. They are not written by this
  guide.
- **The 2026-11-10 skills sweep left open items** (recorded in
  FEEDBACK-LOG.md): animated-shorts' painted 3D town versus the
  static-background ban, IG caption scope across skills, X and LinkedIn
  2-a-day drafting cadence versus his order killing the draft routines,
  and `ShaderBackground.tsx` still existing in shared-components. None
  of these is resolved here.
