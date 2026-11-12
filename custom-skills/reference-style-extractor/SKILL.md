---
name: reference-style-extractor
description: Analyzes a reference video the user provides and extracts its editing style (cut rhythm, caption look, zooms, transitions, color palette, audio, hook structure, pacing) into a reusable style-spec, so new videos can match the style without copying the content. Use whenever the user shares a reference/inspiration video or says "edit like this", "copy this style", "reverse engineer this video".
---

# Reference style extractor

Copy style, structure and pacing. Never copy footage, voice, script text, music or branding. Use the file only for private analysis; do not redistribute.

## House rules override the reference (permanent — Abhiram's orders)
- **Originality (standing rule):** extract style/format/grammar ONLY — never copy a reference creator's topic, title, hook, or script. The extracted style-spec must never carry the reference's topic/hook/script as a template to reuse.
- **House rules win over the reference:** if the reference uses a moving/animated background, a flood-box caption highlight, or any other treatment our house rules ban, RECORD it in the style-spec as "observed, NOT adopted" — do not adopt it. Our locks: static solid backgrounds only (upload-77); speedy_devv selection-box caption highlight, never the black-on-#FFD400 flood box (upload-77); watermark "@thewrapper.economy" on new builds (2026-11-10 03:40); hold the reveal — hero never in frame 1 (upload-69); never "The Wrapper Economy" name in a video (DeepSeek v1); physical hero = real photo/press-render PNG (upload-37); B-roll = real evidence shown at the exact moment spoken (2026-11-10 04:36); 9:16 1080×1920 30fps, Inter 800 captions, −14 LUFS, no source/credit text on any frame.
- **Record the continuity + moving-number pattern:** (c) and (d) in step 5 — a video >~90s needs a continuity device, and a number that changes over time must tick, never print static (v35–v39, 2026-11-10).
- **Feedback → skills + no-rebuild** (upload-72/73): a style finding that generalises updates the skills; delivered videos are NOT rebuilt for minor feedback.

## Steps
1. Get the file (user upload, or download a user-supplied URL for private analysis). Record duration, resolution, fps with `ffprobe`.
2. **Cut rhythm**: `ffmpeg -i ref.mp4 -vf "select='gt(scene,0.3)',showinfo" -f null - 2>&1 | grep pts_time` gives cut times. Compute average shot length and the distribution.
3. **Contact sheet**: `ffmpeg -i ref.mp4 -vf "fps=1,scale=360:-1,tile=6x10" sheet.png`, then view it. Also view full-size frames at 0s, 0.5s, 1.5s, 3s (hook) and a few mid frames.
4. **Transcribe** the audio (`npx hyperframes transcribe` or whisper) to get words-per-minute, sentence length and hook wording pattern (not the words themselves).
5. **Visual style by inspection**: caption position/size/weight/case, words per caption, highlight color and animation, text outline/shadow, background treatment, zoom/push-in habits, transition types and their frequency, evidence/screenshot treatment, logo treatment, on-screen number style, color palette (sample dominant colors from frames). **Record four things explicitly: (a) is the background static-solid or moving/animated? (b) is the active-word highlight a restrained selection-style box or a heavy flood box? (c) what is the continuity device — persistent nav bar, recurring proof object, persistent host, bookend host (v40: host at open + close only, evidence montage in the middle), or one recurring character walking through one animated world (v41: one-scene-per-sentence, camera moves inside the scene)? (d) do numbers move (ticking counters) or only print?** Our house rule (voice note upload-77, 2026-11-10): static solid backgrounds only; speedy_devv selection-box highlight, never a flood box. **AI-vs-live-action caveat (v39, 2026-11-10): on platform downloads, pixel forensics misreads real filmed footage as AI video (X compression) — the eye outranks the tool on this axis. If the frames show a consistent real person, place and props across shots, call it live action and say the tool disagreed. Same misread for 3D animation on YouTube downloads (v41: tool kept 38% AI video; by eye 100% 3D render — stable geometry, recurring sets/props, a 34.7s single take no generator holds together).**
6. **Audio**: music presence and level vs VO, SFX types, loudness (`ffmpeg -i ref.mp4 -af ebur128 -f null -`).
7. **Hook anatomy** (0-3s): what is on screen, what is said, what changes, what question it opens.
8. **Structure**: time of each beat, where the pattern interrupt lands, how it ends (loop, CTA).

## Output `04-design/style-spec.json`
```
{ "source":"ref.mp4","duration":0,"aspect":"9:16","avg_shot_s":0,
  "cuts_per_min":0,"wpm":0,
  "captions":{"font_look":"","case":"","size_px":0,"y":0,"words_per_chunk":0,"highlight":"color+animation"},
  "palette":["#"],"transitions":[{"type":"","share":0}],
  "zoom":"push-in 1.0-1.08","evidence_style":"",
  "audio":{"music_db_under_vo":0,"sfx":[""],"lufs":0},
  "hook":{"first_frame":"","words":0,"pattern":""},
  "structure":[{"t":"0-3","job":""}] , "do_not_copy":["footage","voice","script","music","branding"] }
```
Then tell the user in 5 bullets what makes the reference work and what you'll mirror. video-design-system and storyboard-builder read this file.
