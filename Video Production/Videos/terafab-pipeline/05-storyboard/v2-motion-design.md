# TeraFab v2 — motion-graphics + typography redesign

His feedback (2026-11-08 11:37 IST): use Remotion as well, use GSAP, where
are the motion graphics, when the VO says a scale claim show it visually,
don't show the source of the images, improve the typography. Remotion skills:
https://github.com/remotion-dev/skills.git (being installed).

## The 10× vs 20× note
He said "20× larger". The verified script says **10× Giga Texas**
(100M sq ft vs 10M sq ft — SpaceX's own description, verified Nov 7).
The graphic shows **10×** (the verified number). If he meant a different
figure, the claim-verifier has to verify it first — no invented numbers.

## Motion graphics (new — the core of v2)
Every scale/size claim gets a VISUAL, not just text. All driven by GSAP
timelines seeked from Remotion's current frame (deterministic, no
wall-clock, no Math.random).

| Beat | VO moment | Motion graphic |
|---|---|---|
| HOOK 0–4.49 | "The whole world is stuck in line for chips." | Kinetic type: EVERYONE / WAITS. pop in word-by-word (scale 1.3→1 + fade, stagger 0.06s). Wafer macro slow zoom. |
| B1 4.62–14.71 | "Two-year wait… booked through 2027… 2028… every tech giant, in the same queue." | **Timeline graphic**: horizontal line 2026 → 2027 → 2028; a "YOU ARE HERE" dot at 2026; a queue of dots (tech giants) stretching past 2028; the 2027 (3nm) and 2028 (2nm) markers light up exactly when the VO says them. Replaces the static TSMC logo card as the beat's visual anchor (logo still appears). |
| B2 15.02–24.37 | "his own chip factory… Tesla. SpaceX. xAI." | Logo cards slide in from alternating sides with a scale punch + stagger, exactly on each spoken name (already word-timed — now with GSAP punch). "NOT FOR SALE." / "FOR HIM." as kinetic type (words pop). |
| B3 24.64–25.70 | "Two and a half miles long." | **Length bar**: a horizontal line draws itself (scaleX 0→1) with end ticks and a "2.5 MILES" label; a small scale marker. Over the dimmed site aerial. |
| B3 25.70–28.38 | "Ten times the size of Giga Texas." | **Footprint comparison**: dark grid (site-plan style). Small rect "GIGA TEXAS". Large rect "TERAFAB" grows from the same origin to 10× the AREA (sides √10 ≈ 3.16×) with a "10×" counter ticking up. This is the graphic he asked for. |
| B3 28.38–29.98 | "Up to a hundred and nineteen billion dollars." | **Stacked money bar**: Phase 1 $16.8B segment, then Phases 2–4 stack on top to $119B; the bar fills left→right with a "$119B" count-up. PROPOSED pill stays. |
| B4 33.38–35.84 | "a hundred thousand wafers a month." | **Dot-grid fill**: 10×10 grid (each dot = 1,000 wafers); dots light up in sequence to 100 as the count-up runs 0→100K. |
| B4 36.38–43.59 | "About what TSMC's entire 2-nanometre line makes today." | **Equal-bars graphic**: two horizontal bars, "TERAFAB 100K/mo" and "TSMC 2NM LINE 100K/mo", growing to the SAME length with an "=" between them. The point is they're equal. |
| CLOSER 43.80–49.71 | "Musk builds a world where he never has to." | TERAFAB letters stagger in (0.05s each) over the Earth pull-back. |

## Typography (improved)
- Hero numbers much bigger: 10× / $119B / 100K at **200–220px** Anton
  (was 110px mid displays). Phrases at 150px. Leading 0.95, tight tracking.
- Kinetic type everywhere: hero words pop (scale + fade, stagger), not plain
  fade/slide. Numbers count up with a scale punch.
- Captions: **72px** (was 80px), line-height 1.0, max 2 lines. Active word
  in accent (text-colour only — the v1 yellow background highlight stays
  dead; flag it if he reacts).
- Evidence cards: headline 52px, quote 44px, more padding. No source text
  (see below).

## No source/credit text on frames (his order)
Removed from every frame: photo credit tags ("Photo: …"), "Aerial
footage: Joe Tegtmeyer", evidence-card publisher mastheads + "Source:"
footers, evidence-strip "— Publisher, Date" suffixes. All credits move to
the video description / publish pack only. Evidence cards become clean
quote cards (headline + verbatim quote + marker sweep). If he wants the
publisher names back on the cards, that's a one-line change.

## Architecture (Remotion + GSAP)
- Remotion composition: 1080×1920, 30fps, 1492 frames (49.73s).
- One React component per shot; the main composition sequences them by
  frame ranges from storyboard.json (times × 30).
- GSAP: `useMemo` timeline (paused) + `tl.seek(frame / fps)` in render —
  deterministic and seekable. No `Date.now()`, no `Math.random()`, no
  network fetches. (Smoke-tested by the setup agent.)
- VO: Remotion `<Audio>` with the existing `vo_full.wav` (Kokoro placeholder).
- Fonts: local @font-face (Anton, Inter variable, JetBrains Mono variable).
- Assets: reuse the 9:16-cropped photos + logos from `06-build/assets/`
  (already sized); evidence quotes are HTML (no screenshot images).
- Render: `npx remotion render` (TMPDIR=$HOME/workspace/.hyperframes-tmp;
  /tmp is full; system Chromium can't launch). Then loudnorm to -14 LUFS,
  QA gate, deliver. Max 2 QA fix loops.
