# S25 · What Happens Inside AI When You Ask a Question?

135 written words · 55.9s at 145 wpm · Source verification and production status pending.

## Script

When you ask a language model a question, it does not search a tiny encyclopedia hidden inside its brain. First, your message is broken into pieces called tokens. Those pieces become numerical representations that the model can process. Inside its layers, attention helps the system combine information from relevant parts of the available context. Other calculations transform those representations using patterns learned during training. At the end, the model produces a distribution of possible next tokens. A decoding process selects one, adds it to the text, and repeats. Some systems also call external tools or retrieve documents, but those are additional capabilities. The basic language model is generating a continuation, not retrieving a guaranteed fact. What feels like a single instant of understanding is actually a sequence of calculations constructing an answer piece by piece.

## Edit

**First three seconds**  Split an original phrase at documented token boundaries. Show the next text fragment arriving and joining the input for the next pass.

**Visual sequence**  Continuous camera through token IDs, embeddings, attention layers, probability bars and streaming text.

**Continuity**  [Open the editable graphic](diagram.svg). Keep the first idea on screen until the next condition is spoken. Reveal each following layer on its meaning, then cut back to the first object for the payoff. Pair the source with the exact claim. The diagram is a concept illustration.

**Audio**  Start dry on the spoken question or decision. Use one soft key for a change in state, a paper sound for evidence and a brief rest before the payoff. Phrase captions follow the recorded track. Keep case and pronunciations consistent.

**Source check**  Transformer architecture and causal language model documentation; verify sampling and attention depiction, no claim of human thought. [Research starting point](https://help.openai.com/en/articles/7842364-how-chatgpt-and-our-foundation-models-are-developed)

## YouTube package for review

**Cover**  INSIDE THE ANSWER

A question goes in once. An answer grows a piece at a time.

#LLMs #AILiteracy

**Pin**  At which point in that process would you expect a fact check?

[Original editorial entry](original.md) · [Plain narration](narration.txt). Update the source and asset credits after checking the final cut.
