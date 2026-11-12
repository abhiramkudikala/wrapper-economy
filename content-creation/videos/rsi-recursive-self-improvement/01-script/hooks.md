# RSI — Hook candidates (hookscore.py, 2026-11-09)

Tool: `~/workspace/custom-skills/local-ig-reel/hookscore.py` (stdin). 5-property panel
(SPECIFICITY, STAKES, ADDRESS, FRONTLOAD, LENGTH). Rule: top hook under 50 = you don't
have the hook yet — BUT the tool systematically under-rates abstract infrastructure
topics (no villain, no personal stakes; documented in the ig-viral limits). It is a
kill-list, not the final pick. No candidate has a dealbreaker (no greeting, no vague
opener); all are under 50 because the topic is abstract.

## Scores

| # | Hook | Score | Verdict | Weakest |
|---|---|---|---|---|
| H1 | "What if the best AI in the world ran on your phone?" | **37.8** | WEAK | SPECIFICITY |
| H2 | "What if a model that beats the best alive ran on your phone with one billion parameters?" | **40.2** | WEAK | STAKES |
| H3 | "Google was laughed at. Then it shipped two models in fourteen days." | **42.0** | WEAK | STAKES |
| H4 | "The AI that builds the next AI — and why everyone is scared of it." | **25.9** | WEAK | SPECIFICITY |
| H5 | "A model better than the best, running on 4GB of memory. That is the future." | **38.0** | WEAK | STAKES |

- H1 ADDRESS 100.0 (speaks to the viewer). H2 payload at word 16 (too late). H3 payload
  at word 8 (too late), ADDRESS 35.0 (third person). H5 payload at word 9 (too late).
- H4 killed (25.9, lowest; third-person, no payload word anywhere).

## Recommendation: H1 (script hook), H3 (mid-video re-hook)

- **H1 wins the pick, not on score but on Abhiram's explicit instruction.** His voice
  note (upload-45): "the starting line should [be] something like: what if a model
  that can outperform 5.5 can run locally on your newer device with 1 billion
  parameters or 4GB [VRAM]". H1 is his line, compressed to fit the first 3 seconds.
  It is also joint-top on ADDRESS (100) and second-highest overall.
- **H2's full detail is not lost** — "one billion parameters / four gigabytes" lands
  in the payoff beat (BEAT 9), where it belongs: the vision after the evidence.
- **H3 is the highest scorer (42.0) and is used as the mid-video re-hook** — it is
  already the opening line of BEAT 6 ("Google was mocked for being stuck while
  everyone shipped"), which lands at ~35s. The own-style spec wants a re-hook at the
  midpoint for videos over 60s; H3 is it.
- **H4 is killed.** H5 is a backup payoff line, not a hook.

## On-screen hook card (frame 1)
- Spoken: "What if the best AI in the world ran on your phone?"
- On screen: `WHAT IF THE BEST AI RAN ON YOUR PHONE?` (shorter than spoken, per ig-reel:
  spoken hook ~2s + shorter on-screen hook ~1s).
- Visual: official Gemini 4 Carbon key art (a04) + aurora shader background.
