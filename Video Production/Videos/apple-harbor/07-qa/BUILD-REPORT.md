# Apple Harbor — Build Report

**Status: VISUAL TRACK COMPLETE, VO BLOCKED ON MEMORY. No final.mp4 yet.**

Gate A approved by Abhiram 2026-11-11 21:25 IST ("Go for it"). Hook H1 confirmed.
Script: 207 words, 6 paragraphs, 9 shots. Draft duration 71.7s (2151 frames, 30fps).

## What is DONE

### Claims + design + storyboard
- `02-claims/claims.json` — 14 claims (c1-c14) with CONFIRMED/REPORTED status + 10 things the video cannot claim. Every Harbor feature is REPORTED at best; Apple announced NOTHING.
- `04-design/style-spec.json` — Apple blue #0A84FF accent, dark #0B0D10 stage, white flip at S06 (30.6-43.3s).
- `05-storyboard/storyboard.json` + `storyboard.md` — 9 shots, draft timings at 3.0 wps.
- `01-script/spoken.txt` — 207 words + 4 em dashes (VO pauses; captions skip them).

### Assets (all real, verified, credited in `03-assets/manifest.json`)
- MacBook Pro M5 press hero (Apple Newsroom, 1960x1102, black bg) — S02/S09 full-bleed.
- Mac Studio M5 press hero (Apple Newsroom, 1960x1102, white bg) — S06 white-stage card.
- Mac Studio running LM Studio (bonus, same release).
- Logos: Exo (360x240, dark card), Ollama (black line art, WHITE card only), LM Studio (dark card), Claris (dark card).
- No AI-generated media. No screenshots zoomed. All logos used as provided.

### Composition (`06-remotion/src/Harbor.tsx`)
- 9 shots, TypeScript clean (`npx tsc --noEmit` exit 0, noUnusedLocals on).
- Locked caption system: Inter 800 word-synced, max 2 lines, active word BOLD + blue selection box (#0A84FF outline, 4 corner dots, light blue fill). No yellow flood.
- Watermark @thewrapper.economy on every frame (dark ink on the white stage).
- Source pills on every leak claim (leak rule): S01 "LEAK · @aaronp613 · 10 NOV 2026", S02 "9TO5MAC · 10 NOV 2026", S03 "LEAKED COPY · 9TO5MAC", S04 "LEAKED COPY · INTEL TB5 BRIEF", S08 "MACRUMORS / APPLEINSIDER · 10 NOV 2026".
- No em dash in any visible text (Harbor.tsx: 0; captions skip em-dash tokens). No Wrapper Economy brand name in the video (only the @thewrapper.economy watermark, as ordered).
- Static minimal backgrounds only (dark #0B0D10, white flip S06). No animated backdrops.
- Transitions vary, never the same twice in a row: none, punch, slide, whip, slide, punch, whip, slide, punch.
- Hold the reveal: frame 1 is kinetic text only, no Mac photo, no HARBOR name.

### Visual verification (16 stills, all 9 shots)
- `06-remotion/out/stills/` — s30, s120, s180, s360, s405, s540, s545, s620, s750, s894, s1100, s1218, s1350, s1500, s1600, s1830, s2100.
- Every shot verified: hook, HARBOR reveal, privacy diagram (lock + data dots + cloud with red X), clustering (2 Macs + cable + 80 Gbps + pooled bar), unified-memory comparison (PC 16GB VRAM + 64GB RAM vs Mac 192GB pool, drawn to scale), bandwidth white stage (512 GB + 1.2 TB/s + token-read diagram), logo cards (Exo/Ollama/LM Studio), Claris caveat (APPLE ANNOUNCED NOTHING + LEAK tag + Claris card), closer (WILL APPLE LET YOU HAVE IT?).
- Contact sheet: `06-remotion/out/qa-contact-sheet.png`.

### Defects found and fixed (lab loop)
1. Caption active-word fill was orange `rgba(255,122,26,0.25)` (car-chips leftover). Fixed to blue `rgba(10,132,255,0.25)` in components.tsx. Verified on re-rendered stills.
2. SourcePill clipped off the left edge mid-pop (1.35 overshoot on a left-aligned pill). Fixed to 1.12 overshoot. Verified (s620: pill fully visible).
3. S07 sat empty for 3.67s before FREE (blackdetect flagged 3 segments in 43-47s). Added title "BUT HERE'S THE PART" popping on "But" (0). Verified (s1350, s1500). Blackdetect now clean except the S04 opening (see nits).

### Silent video (visual track, rendered)
- `06-remotion/out/final-silent.mp4` — 1080x1920, 30fps, 2151 frames, 71.7s, h264, 6.58 MB.
- Freeze check: 0 freezes (clean).
- Black check: 1 segment, 14.3-15.33s (1.03s, S04 opening before Mac A pops). Acceptable (captions present, whip enter in motion, comparable to car-chips S07's 1.37s). Not a defect.

### Audio pipeline (ready, VO-gated)
- `03-assets/audio/render_voiceover_chatterbox.py` — 26 sentences, chunked, resume-safe, Chatterbox default, no prompt/clone.
- `03-assets/audio/word_timings.py` — faster-whisper tiny, writes words.json.
- `06-remotion/compute_timings.py` — aligns script to whisper words, writes timings.json.
- `06-remotion/lock_timings.py` — recomputes shot boundaries + pop times from real timings, updates storyboard.json.
- `06-remotion/gen_captions.py` — regenerates captions.ts from real timings.
- `06-remotion/qa_sync.py` — 35 before/after checks, keyed by word index (survives re-voicing).
- `06-remotion/make_sfx.py` — SFX + bed GENERATED: `out/sfx.wav`, `out/bed.wav` (71.7s, 32 events, peak limited 0.7). SFX times are DRAFT (3.0 wps); regenerate from timings.json after the VO lands.
- `06-remotion/mix_and_norm.sh` + `loudnorm_pass.py` — mix VO+SFX+bed, two-pass loudnorm to -14 LUFS, TP < -1.0 dBTP, final-light.mp4 + thumbnail.

## What is BLOCKED

### VO render — memory
- Chatterbox needs MemAvailable >= ~4.5 GB. Measured 1.4-1.7 GB all evening (2026-11-11 21:25-16:15 IST). The box is otherwise quiet; the low available memory is the sandbox's shared-memory ceiling, not a runaway process.
- DO NOT force a render: it OOM-kills (proven on this VM for single-shot and concurrent renders). Wait for a quiet window with MemAvailable >= 4.5 GB, then run `render_voiceover_chatterbox.py` under `~/chatterbox-env`.
- No time can be promised. The memory situation has not improved all evening.

## Steps to finish (when memory allows)
1. `cd ~/workspace/content-creation/videos/apple-harbor/03-assets/audio && ~/chatterbox-env/bin/python render_voiceover_chatterbox.py` (26 chunks, resume-safe; check `ps aux | grep render_voiceover` first — run ONLY when no other Chatterbox process is running).
2. `~/whispenv/bin/python word_timings.py` (writes words.json).
3. `cd ../06-remotion && python3 compute_timings.py` (writes timings.json; review any MISMATCHES it prints).
4. `python3 lock_timings.py` (prints new F() ranges + pop times; updates storyboard.json).
5. Edit Harbor.tsx: update the 9 F() ranges, the 35 pop times, and durationInFrames to the printed values.
6. `python3 gen_captions.py` (regenerates captions.ts from real timings).
7. `python3 make_sfx.py` (regenerate SFX from the real pop times — update the EVENTS list from lock_timings.py output first).
8. Re-render: `npx remotion render Harbor out/final-silent.mp4 --codec=h264 --crf=18 --image-format=jpeg --concurrency=1 --overwrite`.
9. Compress VO: `ffmpeg -y -i ../03-assets/audio/vo_full.wav -af compand=... public/vo_comp.wav` (match the car-chips vo_comp.wav chain; check its properties first).
10. `bash mix_and_norm.sh` then `python3 loudnorm_pass.py` (writes out/final.mp4 at -14 LUFS, final-light.mp4, thumbnail.png).
11. `python3 qa_sync.py` (35 before/after pairs in out/qa-sync/ — view each pair: display ABSENT 0.2s before, PRESENT 0.1s after).
12. Run the video-qa-gate skill (duration, sync count, LUFS, transcript check).
13. Deliver out/final.mp4 + QA report. Do NOT post/schedule/queue.

## Open nits
- S04 opening: 1.03s of dark stage before Mac A pops (14.3-15.3s). Captions present, whip enter in motion. Acceptable, not a defect.
- S05 Mac card: "UNIFIED MEMORY · 192 GB" label wraps to two lines. Cosmetic, not a defect.
- S03 cloud diagram is abstract (two grey blobs + red X). Reads as a cloud with an X, but it is the weakest diagram in the video. If Abhiram flags it, rebuild the cloud as a cleaner SVG.
- S07 Exo logo is small (360px source, shown at 200px). Do not upscale past 2x. Acceptable.
- Draft timings (3.0 wps) are a placeholder. The real VO will be slower/faster; all timings re-derive from whisper. Do NOT present draft timings as final.
- SFX event times are draft; regenerate from real timings (step 7 above).

## Confirmation (per the task)
- Sources on screen: YES — 5 source pills, one per leak claim, landing on the spoken word (verified in stills s30/s180/s360/s620/s1830).
- No em dash in any visible text: YES — Harbor.tsx has 0 em dashes; captions skip em-dash tokens; the 4 em dashes exist only in spoken.txt (VO pauses) and code comments.
- No brand name in the video: YES — no "Wrapper Economy" text anywhere; only the @thewrapper.economy watermark (ordered).
- No 120 Gbps claim: YES — the video shows only "80 Gbps" (S04). The brief's 120 Gbps figure (display Bandwidth Boost only) is never shown or spoken.
- Apple announced nothing: YES — S08 states "APPLE ANNOUNCED NOTHING" and "MAY NEVER REACH YOU". No release date, no price, no model list, no performance numbers are claimed.
