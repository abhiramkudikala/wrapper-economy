## 25. What Happens Inside AI When You Ask a Question? (topic 22)

**Editorial score:** 9.1/10 | **Cover:** INSIDE THE ANSWER | **Narration:** 135 words, ~56s before pauses

**Editorial notes:** Inference walkthrough, distinct from tokenization and training.

#### Final narration

When you ask a language model a question, it does not search a tiny encyclopedia hidden inside its brain. First, your message is broken into pieces called tokens. Those pieces become numerical representations that the model can process. Inside its layers, attention helps the system combine information from relevant parts of the available context. Other calculations transform those representations using patterns learned during training. At the end, the model produces a distribution of possible next tokens. A decoding process selects one, adds it to the text, and repeats. Some systems also call external tools or retrieve documents, but those are additional capabilities. The basic language model is generating a continuation, not retrieving a guaranteed fact. What feels like a single instant of understanding is actually a sequence of calculations constructing an answer piece by piece.

**Visual direction:** Continuous camera through token IDs, embeddings, attention layers, probability bars and streaming text.

**Verification requirements:** Transformer architecture and causal language model documentation; verify sampling and attention depiction, no claim of human thought.
