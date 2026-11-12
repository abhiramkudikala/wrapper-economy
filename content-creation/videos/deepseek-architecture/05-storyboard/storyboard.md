# DeepSeek architecture — storyboard (locked for Gate B)

**Film:** 83.7 s, 9:16, 1080×1920, 30 fps. **VO:** Kokoro af_heart placeholder (his voice for finals) — 248 words, timings from whisper word timings (`03-assets/audio/words.json`). **Style:** explainer-video — cream `#F4EBCE`, heavy black titles, orange `#FF6416` active-word captions, orange wipe transitions.

## The rule for this video (his words)

Proper visualization that explains the concepts — the main thing. **No photos, no B-roll.** Every visual is a motion graphic drawn in code that explains what the voice is saying. Studio quality. Minimalistic, proper typography and captions. Very good SFX. And the first 3 seconds carry the standout image.

## The first 3 seconds (the standout)

- **0.0 s:** "DEEPSEEK" scale-pops in HUGE (black, ~200 px) on the cream stage. Pop SFX.
- **0.3 s:** a brain made of dim tan dots builds below it, staggered pop-in.
- **3.06 s** (on the word "tiny"): ONE small cluster of dots lights up orange — pop + chime — while the rest of the brain stays dark.
- By 3.0 s the viewer has seen: the brand, a giant brain that is mostly asleep, and one orange cluster awake. That image IS the hook.

## Shots (10)

| Shot | Time | What you see | The motion graphic (original, built for this concept) |
|---|---|---|---|
| S01 Hook | 0.00–4.80 | DEEPSEEK + a mostly-asleep brain | BrainDots: a brain outline of dim dots; one orange cluster lights on "tiny" (3.06 s) |
| S02 Problem | 5.22–14.56 | One big brain, all awake | Same brain, ALL dots lit + a "2 + 2 = ?" card + an effort bar filling to full |
| S03 Naive fails | 15.36–24.20 | 671 billion parts | BigNumber count-up 0 → 671B (orange, 284 px) landing on "671" (16.04 s) + a red cost bar |
| S04 Pivot | 24.90–33.86 | One brain becomes a team | BrainSplit: the dots fly out into a 16×16 grid of 256 experts + 1 helper dot (always lit, green); "256 EXPERTS" pops on "256" (28.92 s) |
| S05a Router | 34.52–45.92 | The router picks 8 | Router: a question card + a pointer sweeping the grid, lighting 8 dots blue one by one (on "eight", 37.20 s) + a compare bar: tiny blue 37B vs huge grey 671B (on "37", 44.02 s) |
| S05b Hospital | 45.92–49.10 | The analogy as a picture | HospitalCard: one doctor awake (lit) + the rest asleep (dim, "Zzz") |
| S06 Notebook | 49.58–63.24 | The tiny notebook | NotebookShrink: a big notebook ("EVERY WORD") shrinks into a small one ("A SHORT SUMMARY"); "MLA" pops on "MLA" (62.82 s) |
| S07 Practice | 63.86–73.76 | Learning to think | PracticeLoop: "17 × 3 = ?" types on → thinking steps appear → wrong answer "49" gets a red X (buzz) → steps adjust → right answer "51" gets a green check (ding); tries counter 1 → 2 |
| S08 Payoff | 74.12–80.46 | A smarter team | ThreeCards: "8 EXPERTS" / "TINY NOTEBOOK" / "PRACTICE" pop in, slide together into the DeepSeek wordmark; the brain shows only 8 dots lit |
| S09 CTA | 81.12–83.46 | Like / save / share | Icons pop in + the brand mark, big |

## Typography (minimalistic, per his note)

- Titles: heavy black grotesque, 108 px, all caps, 2 lines max, top 12–22%. One title per scene.
- Big numbers: orange, ~284 px.
- Captions: 77 px, one short phrase at a time, active word in a solid orange rounded box, centred at y 86–91%, above the brand mark. No dark pill (that is the TeraFab style).
- Brand mark: bottom-centre, 44 px.

## SFX (sound design is part of the build)

Pop on every entrance · ding on the right answer and the 671B landing · buzz on the wrong answer · whoosh on every orange wipe and every big move (brain split, notebook shrink, cards combining) · tick on the count-up, the compare bar and the tries counter · typing ticks on the sum · chime on the helper dot, the doctor and the wordmark. One sound per entrance, never two. SFX are synthesized locally (no downloads).

## Transitions

Orange wipe between beats (0.13–0.3 s, near-black frame at midpoint) + whoosh. Hard cuts inside a beat.

## Build stack

Remotion + GSAP (same as the TeraFab v2 build: GSAP timelines seeked from `useCurrentFrame`, shot-local). HyperFrames is the fallback if a shot needs an HTML-first layout. SFX synthesized with numpy + soundfile. Final loudness −14 LUFS. QA per the video-qa-gate skill (0 frozen frames, transcript exact, no source text on frames).

## Gate B

Approve this storyboard and I build the video. One note per shot is enough — say the shot and what to change.
