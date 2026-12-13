# Start here · Muse and Hermes

[Open all 58 episodes](../../Video%20Production/Videos/2026-slate/README.md) · [Read the first five scripts](../../Video%20Production/Videos/batch-01-2026-12-11/READ-SCRIPTS.md) · [See the five covers](../../Video%20Production/Videos/batch-01-2026-12-11/covers.jpg)

## Paste this into a new agent

> Muse, edit The Wrapper Economy using the NVIDIA pilot as our reference. Read AGENTS.md, tools/editorial/MUSE.md, tools/editorial/nvidia-style/PROMPT.md and the assigned episode’s README. Match the ID, revision and review state to the live queue. Keep approved words intact. Let a short question stand alone in white on black. Show how things work with original diagrams. Use real subjects and evidence when identity or proof matters. Cut stock that adds nothing. Send the opening proof, timed shot plan and source gaps before the full edit. Preserve finished work. Wait for Abhiram’s approval of the exact cut before scheduling.

## Editing direction for every new video

[Copy the full prompt](nvidia-style/PROMPT.md) · [Study the frames and rebuild the example](nvidia-style/README.md) · [Reuse the focus animation](nvidia-style/focus.mjs)

Watch the 12.47s and 56.20s cuts in the V2 study. Let the viewer answer the question before you show the next piece of evidence. The one-line shot temporarily replaces every visual overlay, including the watermark and lower caption. Keep the SRT or VTT intact. The study demonstrates timing and carries no episode or release approval. These are internal editing instructions. Put relevant proof links and media credits in the public description.

## One-time setup

Use the latest checkout of the private repository. Run from its root. Python 3.10 or newer handles the editorial commands without an API key or additional packages. Replace python3 with py -3 on Windows. The edit workstation supplies the channel’s existing Kokoro, faster-whisper, FFmpeg and pinned Remotion or HyperFrames project. Keep credentials outside Git.

```sh
python3 tools/editorial/muse.py check
python3 tools/editorial/muse.py brief S02
```

The second command prints a self-contained editing assignment with the source text. It works for S01–S50 and LF01–LF08. Give the printed assignment to Hermes, Muse or another model. The five first boards also include exact claim IDs. The slate’s source records are dated. If a master document names an older workflow, use [the V4 overlay](../../Video%20Production/Videos/2026-slate/reference/TWE_VISUAL_QUALITY_FEEDBACK_SYSTEM_V4.md) and current director decisions.

## First five Shorts

The batch lives under `Video Production/Videos/batch-01-2026-12-11`. The date identifies the originating review. Each episode has a director-facing README, narration.txt, board.json, editable SVGs, cover.jpg and youtube.md. All assets resolve locally when the batch stays together. Open SVGs as documents in Inkscape with the adjacent assets directory. Install the bundled Inter variable font for editing. Use each SVG as a set of editable layers. The picture shows its end state.

1. Check the live tracker for an existing master with the same topic and angle. Link it in review.csv. A completed master gets a targeted defect review. A new script is a versioned alternative. Review the exact narration and any claim qualifications with Abhiram. Use a separate working folder for any revision. Record the SHA-256 in manifest.json for the approved text.
2. On script approval, synthesize the plain text in Kokoro using af_heart. Start near 145 wpm, check the listed names and render one coherent reading. Keep pauses across related sentences natural. If a paragraph ends in a comma or lacks sentence punctuation, join it to the next paragraph for speech. Render uncompressed mono WAV, then align with faster-whisper using word_timestamps=True. Preserve a copy of raw output. If the transcript compresses a spoken number or splits a brand, listen and reconcile only the working alignment against the exact approved words. Never invent a missing spoken word.
3. Open [openings.html](../../Video%20Production/Videos/batch-01-2026-12-11/openings.html) from the local checkout. Select the episode. Scrub the silent concept and attach its aligned voice WAV for an audible test. The file stays on the workstation. These are three-second concept proofs with original sound cues. Wrong timing or an unclear promise goes back to the opening, then its transition. Record the independent viewer’s expected payoff before explaining the story.
4. Align the caption and cue files with the command below. Build the low-resolution edit in a new episode work folder. Use the board as scene direction, cut redundant holds, and split longer entries at spoken clauses. Each new graphic must support the words being spoken. Mask any later figure in the supplied SVG until its cue. A source summary should look like an editorial reconstruction. Give a genuine document a readable crop and a six-to-eight-frame highlight. Credit every used adaptation in the description.
5. Complete visual review and obtain approval before the full encode. Retain the editable project, dependency lockfile, final alignment, asset register, review evidence, exact master and publish copy. Follow the final QA and queue procedure below.

### Alignment

Supply a JSON array of word records, a root object with a words list, or a segments list with word records. Each item uses word, start and end, in seconds. The example uses a fresh local output directory. Passing an existing directory stops the command to preserve prior versions.

```sh
python3 tools/editorial/muse.py align S02 local/S02/words.json local/S02/aligned-v1
```

The output contains captions.srt, captions.vtt and cues.json. The first five boards get shot trigger frames rounded up to the first frame at or after the spoken word. Other IDs have subtitles and an empty trigger list until a board is added. The caption splitter is a first pass. Read aloud and measure final glyphs in the renderer. For numerals, keep the source word timings and the spoken meaning aligned. Record reviewed display contractions separately.

### Other drafts and eight documentaries

S06–S50 have a preserved original entry, a clean spoken track, an editorial opening and an original diagram. Research links give a starting point. Inspect each target passage and scope, collect rights and real named assets, and record a beat map before recording. Preserve both S09 versions until the director selects one. The documentary READMEs carry the original long-form scripts, chapter visuals and checks. The seven chapter offsets in chapters.json are estimates. Use the [long-form system](../../Video%20Production/Videos/2026-slate/reference/TWE_LONGFORM_EDITING_SYSTEM_V1.md) with V4 overrides. Start LF01 with the engineering cost of changing chips. Proof the first 3 seconds, the first 60 seconds and a 20–30 second sequence of code, libraries and migration risk before locking the full production. Never substitute the matching Short for a film.

## Visual and sound settings

| Setting | Short | Documentary |
|---|---|---|
| Frame and rate | 1080 × 1920 at 30 fps | 1920 × 1080 at 30 fps |
| Proposed foreground bounds | x 72–930, y 120–1620 | x 96–1824, y 86–994 |
| Caption | Inter 800, 68 px, y 1340–1540 | Inter 800, 44 px, lower band |
| Evidence | Upper or middle, distinct from captions | Leave screen time for the entire relevant passage |
| Rhythm | One object, a change at a spoken clause | Wide, medium, detail, with room for the argument |

Keep the background static and allow at least 24 px between independent elements. White #F3F1E8 on #0B1014, with #FFD340 reserved for an active relationship. Cap captions at two lines, phrase-level timing and a solid backplate over detail. Verify glyph bounds, strokes, masks, transforms and safe areas on every frame in the edit. A phone-sized preview is the final readability test. Keep named subjects and actual marks legible. Only stock that remains faceless throughout can enter the cut. Check usage terms for the precise publisher, context, adaptation and credits. If a portrait cannot be cleared, use a sourced authorship line or a factual name label and take the replacement through visual review.

The bundled WAV files are original. Use key for a transaction, paper for a receipt, trace for a route and land for a single consequential number. Rest means leave the voice exposed. Keep effects below consonants. A music bed is optional. Start it about 20 dB under the voice, duck further where intelligibility suffers and retain proof of the music license. Check the final integrated mix near −14 LUFS with true peak below −1 dBTP. Encode H.264 yuv420p with AAC at 48 kHz.

```sh
python3 tools/editorial/studio.py cut local/S02/master.mp4 --kind short --deep
```

Use the existing media checker for the produced file. Verify the format, word-for-word narration, audio, black and frozen frames, sampled pictures, reveal timing, caption alignment and cover. Compare mute and audio-only playbacks. Watch the final encode at normal speed on phone and headphones. The local inventory checker covers files and references; confidence in narration, rights, collision-free motion and editorial impact requires the actual cut.

## Release and feedback

Add a review.csv row for every decision at A/S, H, B, V, R and Release. Use the exact revision, reviewer, date, outcome, evidence path, exception and next action. Capture time-specific objections in feedback.csv. Patch only the affected work and recheck dependent gates. A substantive spoken change goes back to A. A timing change reopens the affected visual and export checks.

After the director approves the exact release, Muse checks the live YouTube queue in Buffer, the public channel and the current time zone. Use the next empty approved daily slot at 19:00 Asia/Kolkata unless directed otherwise. Confirm episode ID, file hash, account, title, thumbnail frame, unlisted draft or queued duplicate, source credits, audience setting and timezone. Archive the returned post ID and scheduled time before another attempt. After publication, verify the public link, playback and captions. Add the reviewed pinned comment where the platform allows. No scheduling runs from the commands in this folder.

Enter the real YouTube data at 24h, 72h and 7d in observations.csv. Preserve blank cells for missing data and use zero only for measured zeros. Views count starts and replays. Engaged views, stayed-to-watch, average view duration, average percentage viewed, shares and the first visible retention drop help interpret that count. [YouTube Shorts definitions](https://support.google.com/youtube/answer/10059070) · [Analytics guide](https://support.google.com/youtube/answer/12220281)

```sh
python3 tools/editorial/muse.py measure "Video Production/Videos/2026-slate/observations.csv"
```

Score each Short at 500 public views within seven days. Compare videos at the same age. An early drop suggests testing clearer opening action. A later fall during a diagram suggests giving the viewer a smaller step. Strong retention with low reach calls for another comparable observation before changing the format. Record one hypothesis per next upload. A miss gives no basis for automatic deletion or reupload.

## Local editorial generation

The [editor brief](muse-editor.md) works independently in any agent. The optional adapter uses a local Ollama server on 127.0.0.1, with a model already downloaded on the edit workstation. Select a locally installed model with enough context for the assignment. The example uses qwen3:8b. If the workstation needs a different model, substitute its local tag. The first download needs a network connection and adequate disk and memory. [Local setup](https://docs.ollama.com/quickstart) · [Generate API](https://docs.ollama.com/api/generate)

```sh
ollama list
ollama pull qwen3:8b
python3 tools/editorial/muse.py review S02 --model qwen3:8b --out local/S02/review-v1.md
python3 tools/editorial/muse.py draft local/assignment.md --model qwen3:8b --out local/candidate-v1.md
```

For a new commission, supply an original angle, format, viewer stakes, dated facts with URLs and locators, conflicting evidence, rights records and available asset paths in assignment.md. The editor uses what it receives. Research any gaps separately and store the evidence with the result. A new candidate remains a proposal until reviewed. The local adapter writes to a fresh destination. There is no model key, cloud scheduler or model-dependent storage layer. Editorial results depend on the chosen model and sources.
