# TEST — emil-motion audit of the AI-bubble video (#16, re-cut 2026-11-10)

Source: `videos/ai-bubble/05-storyboard/storyboard.md`. 7 shots. Transitions: none / slide / whip / black-cut / fade / slide / punch. Camera drift on every shot (scale 1.08–1.12 + translate, strictly monotonic). Pattern interrupt: S04 flips the stage black at ~39%. Hook: hero Anton text word-pops with the VO.

## Framework questions
1. **Should it animate?** Camera drift on every shot = seen every time. By the frequency table that is the "reduce to almost nothing" band. VERDICT: passes as AMBIENT motion — the drift is <5% of hero travel on a slow sine (our motion-numbers rule), not a hero move. It keeps pixels moving without competing. If the drift ever exceeds ~12% scale or stops being monotonic, it fails this test.
2. **Purpose?** Hook word-pops = feedback + explanation (once). Pattern interrupt = state indication (once). Transitions = spatial consistency (shot changes). All named. Pass.
3. **Easing?** NOT NAMED in the storyboard — the build's easings live in the tokens file, but the storyboard never says which curve each move uses. Finding (see table).
4. **How fast?** Word-pops are word-timed (60–120 ms apart, in range). Transitions 0.2s whip/slide, in range. Pass.

## Review table

| Before | After | Why |
|---|---|---|
| Storyboard names no easing per move ("push-in", "slide") | Name the curve per move: reveals `ease-out-expo`, camera pushes `ease-in-out-quart`, exits `ease-in-expo` at 40–50% of entrance | Our own rule: name the curve, never "smooth" — an unnamed easing is an unmade decision |
| Camera drift on every shot, scale 1.08–1.12 | Keep, but cap at 1.08 and label it AMBIENT in the storyboard | Drift is the exception to the frequency rule only while it stays ambient; labelling it stops the next build from turning it into a hero move |
| "slide" used twice (S02 out, S06) | Keep — not consecutive, so the no-repeat rule holds; note it in the storyboard | A repeated transition is only a failure when consecutive; silent repeats still deserve one line |

## What the framework did NOT change
- Transitions never repeat consecutively — already compliant.
- One hero move per shot, pattern interrupt at ~39% — already compliant.
- No ease-in on entrances anywhere in the build — already compliant.
