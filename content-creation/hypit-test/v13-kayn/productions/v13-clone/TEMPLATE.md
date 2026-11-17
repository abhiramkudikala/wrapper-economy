# Template: kinetic-type argument reel (from v13 "kayn." structure)

Derived from the v13 test clone (`v13-clone.svml`). This template keeps ONLY
the production structure. The reference's topic (branding advice), hook,
script, wordmark ("kayn."), statue / bandaged-man / Coca-Cola imagery and
proof points are the original creator's content and are STRIPPED OUT here.
Fill it with OUR script (Gate A), OUR evidence and OUR visuals.

## Structure (6 shots, ~16s, 9:16)

| Shot | Length | Picture | Text behaviour |
|---|---|---|---|
| 1 Hook | ~4.7s | One still, slide-in from below + slow zoom-out, on a solid stage | Text builds word by word, synced to voice; one idea per card; line held 1.5-2.5s |
| 2 Thesis card | ~1.1s | Solid-colour card, no image | One punchline line, accent colour, types on |
| 3 Proof, part 1 | ~2.9s | One still in a rounded card, slide-in + zoom-out | Text builds above/below the card |
| 4 Proof, part 2 | ~2.7s | Solid-colour kinetic card, no image | Two text pops, second in accent colour |
| 5 Counter-example | ~2.8s | One still, slide-in + zoom-out | Text builds, punchline line last |
| 6 End card | ~1.9s | Solid-colour card, no image | Wordmark + follow line, pure typography |

## Grammar to reuse

- Kinetic type that builds word by word, synced to voice onsets (never a whole
  sentence fading in at once). Max ~35 characters per line.
- One accent colour, rationed to punchlines only (reference: red, twice).
- One recurring transition motif, used consistently at every beat (reference: a
  4-point starburst wipe; Hypit has no built-in equivalent yet, plain cuts in
  the test — a custom motion/component is needed to reproduce the wipe).
- One still per beat, slide-in + slow zoom-out; faceless/monumental subjects.
- End card as pure typography (wordmark + follow line).
- SFX: one short SFX per text entrance, never more.
- Cut pacing: ~6 shots / 16s, ~2.7s average shot, ~19 cuts/min; perceived pace
  ~1 text pop per second.

## House adaptations (applied when this becomes a real video)

- Canvas 1080x1920 (the test was 720x1280, the reference's native size).
- Caption system: our LOCKED Inter 800 word-synced captions (active word bold
  + restrained selection box). The test used typo:Flow, which has no outline
  child; use the caption-fine path (its recipe supports stroke) for outlined
  text, or black fill on light stages.
- Text size: measure it. Size 58 in an 88%-width frame at 720p wrapped
  mid-word in the test. Size text to the longest line; verify on QA frames.
- Stills: extract at the START of each shot (before on-screen text appears),
  or use clean plates. Mid-shot frames carry baked-in text.
- End card: dedicated frames for the wordmark vs the follow line (the test's
  shared full-frame placement put them in the wrong vertical positions).
- Audio: loudnorm to -14 LUFS in post (the Hypit build passes audio through
  as-is; the test measured -17.54 LUFS).
- Watermark @thewrapper.economy, bottom-right, on any publishable build.
- Voice: Chatterbox default, never cloned. No voice in the template itself
  (the test reused the reference's audio as a timing stand-in only).
- No brand name, hold the reveal, evidence on screen at the spoken moment.
- Gate A script + Gate B storyboard before any publishable build.

## Files

- `v13-clone.svml` — the test clone (reference content intact, TEST ONLY,
  never published). Copy it as the starting point, then replace: the
  `<script>` segments, the `assets/` stills, the typo:Flow strings, the
  canvas size, and the `look.svs` sizes.
- `look.svs` — film background + text sizes/weights.
- `v13-clone.svrun` — Run targeting `final.video`.
- `runs/final.mp4` — the test render (720x1280, 16.10s, $0).
- `runs/qa/` — QA frames (one per shot) + contact sheet.
