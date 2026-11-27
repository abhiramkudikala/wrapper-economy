# Storyboard V3 — real assets + Whisper word timing

Method copied from the finished videos (`meta-astryx`): real screenshots captured first (`03-assets/manifest.json`), Whisper word timings from the actual voice track (`voice/words.json`), every visual event lands on its word, never before. Camera push-in on every shot, varied transitions, one accent.

| Shot | Time | Real asset | Visual event (word-timed) | On-screen |
|---|---|---|---|---|
| S01 | 0-3s | a01 aa-index | Mono counter rolls 0 to 65 on the word "one"; real index card pops in | 65 / INTELLIGENCE INDEX |
| S02 | 3-12s | a01 aa-index | Real index card slides in; stage flips black to cream | TOP OF THE CHART. |
| S03 | 12-25s | a02 aa-providers | Real providers card pops in on "twenty six"; $26.54 counter rolls on "task" | $26.54 / TASK |
| S04 | 25-38s | a03 carbon-model-card | Real model card pushes in;Limited access punch pops on "limited" | LIMITED ACCESS AT LAUNCH |
| S05 | 38-50s | a04 carbon-access | Real article card pushes in; verdict line pops on "product" | RANKING IS NOT THE PRODUCT. |
| S06 | 50-58s | none | Ink stage, payoff only, no CTA | THE BEST MODEL IS THE ONE YOU CAN CALL. / everything else is a screenshot |

## Mechanics adopted from meta-astryx
- Local woff2 fonts (Anton, Inter 800, JetBrains Mono 700) loaded at runtime.
- `Camera`: slow scale 1 to 1.07 over each shot, origin 50% 45 percent. Movement lives on the asset layer, never the static backdrop.
- `Pop`: scale 1.35 to 1 over 0.22s, fade over 0.1s, same numbers as the finished build.
- Kinetic captions in phrases of up to 4 words, each phrase shown only during its own Whisper span, active word in the locked corner-dotted selection box, top band.
- Stage flips black to cream to black; no animated background anywhere.
- Source footer in mono, 1.4 percent, per act. Credits in manifest and publish pack only.

## Rules checked
- No hero name or chart in frame 1; first frame is the rolling number.
- Real evidence shown full-screen and legible at the exact moment the claim is spoken. Never a zoomed screenshot as decoration.
- Access claim time-bounded to launch; GA began 2026-11-10.
- Watermark bottom-right. Chatterbox default voice. Nothing published without Abhiram's go.
