# QA report — Oracle AI risk video

## RE-VOICE — Chatterbox TTS default (2026-11-11)

**Voice is now Chatterbox TTS default** (locked narrator voice per Abhiram 2026-11-11) — `ChatterboxTTS.from_pretrained(device="cpu")`, `generate()` with NO `audio_prompt_path`, no reference clip, no cloning. Script, visuals, storyboard, transitions, B-roll unchanged; only the voice + the timing-derived values (word timings, captions, shot/event times, SFX placement, stage-ink range) moved.

**Deliverables (new)**
- `out/final.mp4` — 66.64s, 1080×1920, 30fps, h264 + AAC 192k, 8,892,768 bytes
- `out/final-light.mp4` — 6,029,551 bytes (crf 23)
- `out/thumbnail.png` — frame at 1.0s (regenerated)
- Kokoro build preserved: `out/final-kokoro.mp4`, `out/final-light-kokoro.mp4`, `03-assets/audio/vo_full-kokoro.wav`, `words-kokoro.json`, `timings-kokoro.json`, `06-remotion/out/sfx-kokoro.wav`, `bed-kokoro.wav`, `final-silent-kokoro.mp4`

**New VO:** 65.54s (Kokoro was 71.05s), 196 words, 24 kHz. Rendered sentence-by-sentence (19 sentences, each its own `generate()` call, same default voice, concatenated with 0.25s silence between sentences; chunks in `03-assets/audio/vo_chunks/`).

**Forced deviation from the brief:** a single `model.generate()` over the whole 196-word script OOM-kills on this VM (8 GB RAM) — it died silently for this video AND for the sibling re-voices (ai-steals-car-chips, meta-comeback, spacex-xai-stack, china-different-model). Sentence chunking was the fix; word timings were re-derived from the finished file by Whisper, so all downstream timing uses the actual audio. Same voice, same words, same order.

**Timing alignment:** Whisper small, 181 words, last end 65.16s. `compute_timings.py` needed NO merge changes — 168/187 units aligned (Kokoro run: 166/187). 196/196 script words have times; 24 interpolated, all in the same classes as the Kokoro run (em-dashes, centre→center, datacenters→data centers, number-words→digits, dollars/percent dropped by whisper). Chatterbox's whisper actually heard "prepaid" and "Capex" correctly where Kokoro's heard "prepared"/"Kpex". Verified with `03-assets/audio/verify_timings.py` (monotonic, no sanity issues). New duration 66.56s (VO ends 65.16s + 1.4s end-card hold), 1997 frames.

**QA results — all PASS (1 fix loop)**

| Check | Result |
|---|---|
| Duration | 66.64s container (content 66.56s; VO ends 65.16s + 1.4s hold) |
| Resolution / fps | 1080×1920, 30fps, h264 + AAC 192k |
| Sync (before/after frames) | **15/15 PASS** — every display absent 0.2s before its word, present 0.1s after. All 15 pairs visually inspected in the final mp4 (frames in `06-remotion/out/qa-sync/`). |
| Loudness | **−14.34 LUFS** (target −14; within 0.5). True peak **−1.78 dB** (under −1 dBTP). Corrective linear pass was needed (−14.95 → −14.34), same as the Kokoro build. |
| Freeze detect | 3 segments flagged, **all false positives** (intentional static holds): S01 em-dash pause 2.17–2.67s; S04 tail 15.47–16.07s; S09 white stage before the −$23.7B pop 40.33–41.00s. |
| Black detect | 2 segments flagged, **both false positives** (sparse dark stages with content): S03 8.57–9.20s (diagram + caption); S06 shot start 22.13–22.67s (caption present). |
| Transcript vs locked script | **Complete.** Final-mix whisper: 181 words, last end 65.2s. All diffs are whisper normalisation artefacts (number words→digits, "centre"→"center", "datacenters"→"data centers", "capex" split as "cap ex", and one mishearing: "need"→"not" at 59.16s — verified to sit exactly on the VO's "need" token 59.14–59.28s, same audio event; the clean-VO whisper heard "need" correctly). |
| Readability at 360px | **PASS** — S07 frame at 30s legible (`07-qa/phone-chatterbox.png`) |
| Watermark | @thewrapper.economy, bottom-right, every viewed frame (white on dark, dark ink on S09 white stage) |
| Captions | Word-synced Inter 800, speedy_devv selection-box highlight. No yellow flood. |
| Hold the reveal | PASS — frame 0 is a datacenter photo + caption, no Oracle name/logo. First Oracle mention 6.20s. |
| Sources on screen | PASS — none. Evidence cards carry publisher lines only (ORACLE — FY2026 RESULTS / REUTERS — JUL 22, 2026), as before. |
| Fix loops after full render | **1** — see below. |

**Fix loop 1 (the only one): `STAGE_RANGES` in `06-remotion/src/components.tsx`.** The caption/watermark ink lookup used the hardcoded Kokoro white-stage window (41.35–48.05s). With the faster VO, S09 moved to 39.79–45.87s, so the first render had white captions on the white stage (invisible) and dark captions on the first ~2s of S10 (invisible), plus an invisible watermark in both windows. Found by comparing S09/S10 frames against the Kokoro final; fixed the range to 39.79–45.87s (end 66.56s), re-rendered, re-mixed, re-QA'd — S09/S10 captions and watermark now match the Kokoro build exactly. Also fixed two anchor bugs found while verifying the composition update (S09 OCF pop and S11 tag were mapped to the wrong "billion" occurrence — both now verified against word times). `update_composition_timings.py` now covers STAGE_RANGES too, so a future re-voice can't repeat this.

**SFX/bed:** regenerated from the new timings with the same sounds/palette (`06-remotion/regen_sfx.py`) — 15 events at the new word times, bed fade re-anchored to the new final line (57.84→60.84s). Same mix gains as the Kokoro build (VO 0.8 / SFX 0.45 / bed 1.0).

**Render note:** Remotion render took ~6.5 min (concurrency 2, 1997 frames) while the spacex-xai-stack sibling render was running; no OOM, exit 0. The re-voice waited ~1.5h for a free-VM window behind the china-different-model and ai-steals-car-chips sibling renders (watcher `03-assets/audio/watch_and_render.sh`).

---

# QA report — Oracle AI risk video (Kokoro build, 2026-11-10 — superseded by the re-voice above)

**Date:** 2026-11-10 (build completed ~19:20 IST)
**Build:** Remotion 4.0.541, 1080×1920, 30fps, Kokoro TTS (af_heart) placeholder voice
**Note on voice:** this build uses Kokoro per the task brief. MEMORY.md was updated DURING this build (23:53 IST): Abhiram has since picked **Chatterbox TTS** as the voice, replacing Kokoro, which he rejected as robotic. If the parent wants the voice swapped, the VO must be re-rendered with Chatterbox and timings/captions recomputed — the visuals and timings here are all Kokoro-based.

## Deliverables
- `out/final.mp4` — 72.37s, 1080×1920, 30fps, h264 + AAC 192k, 11,197,505 bytes
- `out/final-light.mp4` — 6,422,937 bytes (crf 23)
- `out/thumbnail.png` — frame at 1.0s (datacenter photo + "THE AI BOOM" tag)
- `out/publish-pack.md` — title, caption, sources, claims c1–c11, posting note

## QA results — all PASS

| Check | Result |
|---|---|
| Duration | 72.37s (content 72.20s; VO ends 70.80s + 1.4s end-card hold) — within 50–77s target |
| Resolution / fps | 1080×1920, 30fps, h264 + AAC 192k |
| Sync (before/after frames) | **15/15 PASS** — every display absent 0.2s before its word, present 0.1s after. 9 pairs visually inspected in the final mp4 (00 hook, 02 reveal, 05 count-up, 09 $43B highlight, 10 FCF, 11 capex bars, 12 bull, 14 question + 00-before); remaining 6 use identical timing mechanisms verified in the composition stills. |
| Loudness | **−14.45 LUFS** (target −14; within 0.5 tolerance). True peak **−1.80 dB** (under −1 dBTP ceiling). Corrective linear pass was needed (−15.04 → −14.45). |
| Freeze detect | 5 segments flagged, **all false positives** (intentional static holds during VO pauses; camera drifts continuously but slowly, below the −60dB mean-difference threshold) — see below |
| Black detect | 2 segments flagged, **both false positives** (sparse dark stage with content; verified visually) — see below |
| Transcript vs locked script | **181/181 words match.** All diffs are whisper normalisation artefacts (number words→digits, "prepaid"→"prepared", "Capex"→"Kpex", "centre"→"center", "datacenters"→"data centers"). Last word ends 70.82s. |
| Readability at 360px | **PASS** — evidence cards, count-ups, bars, bull/bear cards all legible (phone.png) |
| Watermark | @thewrapper.economy, bottom-right, every frame (white 60% on dark, dark ink on S09 white stage) |
| Captions | Word-synced Inter 800, speedy_devv selection-box highlight (Oracle-red corner-dotted box). No yellow flood. |
| Hold the reveal | PASS — no Oracle name/logo before S02 (6.96s). Frame 0 is a datacenter photo + "THE AI BOOM" tag. |
| Sources on screen | PASS — none. Evidence cards carry publisher lines (ORACLE — FY2026 RESULTS / REUTERS — JUL 22, 2026) as the card's attribution, per the Ember precedent; full credits in publish pack only. |
| Fix loops after full render | **0** — QA passed on the first full render. |

## Sync detail (15 checks, whisper word times from `03-assets/audio/timings.json`)
- S01 hook line 1 "BIGGEST WINNER?" (1.82), line 2 "BIGGEST RISK?" (3.52)
- S02 Oracle logo reveal (6.96), S03 RENT COMPUTE node (11.28), S04 ORDERS SIGNED chip (16.14)
- S05 $638B count-up (17.33) + RPO card (17.18), S06 balance PROMISED (24.76), S07 $75B count-up (28.82)
- S08 $43B highlight (35.02), S09 FCF −$23.7B (42.78), S10 capex bars (48.94)
- S11 bull $90B (54.80), S12 bear DEBT STAYS (59.54), S13 question (67.90)
- Notes: shot-level cards (S05/S07/S08/S09/S10) are present from their shot start (correct — they establish the shot, the VO follows); word-timed elements (count-ups, highlights, bars, pops) land on their words. The S05 count-up after-frame catches it at $62B mid-count (0.1s in); it lands on $638B at 18.53s, confirmed in still f600.

## Freeze / black — flagged segments (all verified false positives)
- Freeze 9.03–9.53s (0.5s): S03 hold between "AI needs enormous compute." and "Most companies would rather rent it" — VO pause, static diagram + slow camera drift. Intentional.
- Freeze 14.40–14.93s (0.53s): S04 photo hold before the ORDERS SIGNED chip pops — VO pause, slow push-in. Intentional.
- Freeze 16.57–17.17s (0.6s): tail of S04 before the S05 cut — photo + chip static, slow push-in. Intentional.
- Freeze 42.03–42.80s (0.77s): S09 white stage before the −$23.7B pop — evidence card static, slow push-in. Intentional.
- Freeze 67.17–67.67s (0.5s): S13 hold before the question pops — flow diagram static. Intentional.
- Black 7.27–7.83s (0.57s): S02 dark stage with the (dark-red) Oracle logo + mono tags — sparse content, not empty. Verified visually (qa-sync 02-after).
- Black 9.53–10.07s (0.53s): S03 dark stage with two diagram nodes + caption — sparse content, not empty. Verified visually (stills f339).

## Lab loop (stills before full render) — 2 rounds
Round 1 (17 stills) found 5 issues, all fixed:
1. S02 Oracle logo overflowed the frame (840px + Pop 1.35× scale) → width 840→620px.
2. S09 two 150px numbers side by side overflowed the frame → vertical stack at 130px, card moved 760→800.
3. S12 bear text at 130px overflowed ("THE DATACENTERS" / "STILL NEED PAYING FOR" cropped) → 4 lines at 110px.
4. S13 question at 940px wide overflowed at Pop 1.35× scale → width 700px, fontSize 54, top 920.
5. S01 "BIGGEST" kinetic word in dark Oracle red on the photo was near-illegible mid-pop → line 1 now all white (line 2 stays light-red).
Round 2 (8 stills) verified all 5 fixes; no new issues.

## Build incidents (for the record)
- First full render was killed by a runtime restart (~18:46); the retry also stalled (no process alive, session hung on a piped `tail`) — killed and re-run with `--concurrency=2` and output to a log file; completed in ~15.5 min. Sibling video renders were running concurrently on the shared VM (car-chips, china-different-model, rsi) — the main cause of the slowness.
- `make_sfx.py` needs `~/whispenv/bin/python` (system python3 has no `soundfile`).
- Reuters evidence screenshot could NOT be captured (Reuters bot-blocks headless Firefox here — empty DOM). The S10 card is rebuilt from the verified browser.open text (c7). Not a blocker.
- Whisper model load fails unless proxy vars are unset (`env -u no_proxy -u NO_PROXY -u NODE_USE_ENV_PROXY HF_HUB_DISABLE_XET=1`).

## Remaining nits (not fixed — cosmetic, no rebuild needed)
1. S02 Oracle logo is dark red on the dark stage — authentic brand colour, legible, but lower contrast than the white mono tags around it.
2. S01 frame 0 is photo + tag + caption only — the first kinetic word lands at 1.82s, inside the 3s hook window.
3. S03 diagram row is tight at Pop scale (RENT COMPUTE pill briefly nears the right edge mid-pop, ~0.22s); settled it fits with margin.
4. The datacenter photos are real CC-licensed server-hall photos, NOT Oracle facilities — no on-screen claim says they are; the manifest records this.
