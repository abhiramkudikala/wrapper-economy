# S31 · Why Transformers Changed the Way AI Learns Language

135 written words · 55.9s at 145 wpm · Source verification and production status pending.

## Script

Before Transformers, many language systems processed a sentence through a chain of steps. Each step carried information forward, and that made it harder to parallelize parts of training. In 2017, Google researchers introduced a different architecture built around attention. Attention lets a model weigh relationships between positions in a sequence, rather than relying entirely on information passed through a recurrent chain. During training, many positions can be processed together, making better use of parallel hardware. That helped researchers scale language models, although attention itself can become expensive as sequences grow. And a chatbot generating text still typically produces tokens in sequence. The breakthrough was not that computers suddenly understood language like humans. It was that researchers found a more scalable way to learn relationships within language. That architectural change helped make systems like ChatGPT possible.

## Edit

**First three seconds**  Match one pronoun to a noun earlier in the sentence. Reveal the training comparison separately from sequential text generation.

**Visual sequence**  Original sequential RNN diagram versus parallel attention during training, contextual word example.

**Continuity**  [Open the editable graphic](diagram.svg). Keep the first idea on screen until the next condition is spoken. Reveal each following layer on its meaning, then cut back to the first object for the payoff. Pair the source with the exact claim. The diagram is a concept illustration.

**Audio**  Start dry on the spoken question or decision. Use one soft key for a change in state, a paper sound for evidence and a brief rest before the payoff. Phrase captions follow the recorded track. Keep case and pronunciations consistent.

**Source check**  Attention Is All You Need, recurrent network references; verify training parallelism versus autoregressive inference. [Research starting point](https://arxiv.org/abs/1706.03762)

## YouTube package for review

**Cover**  THE OLD BOTTLENECK

A word can depend on another word many places away. Transformers changed how models learn those links.

#Transformers #MachineLearning

**Pin**  Which sentence would be confusing without its first few words?

[Original editorial entry](original.md) · [Plain narration](narration.txt). Update the source and asset credits after checking the final cut.
