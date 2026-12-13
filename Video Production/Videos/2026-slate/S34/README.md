# S34 · How One AI Model Can Train Another

139 written words · 57.5s at 145 wpm · Source verification and production status pending.

## Script

A powerful AI model can help build a smaller one without transferring all of its internal settings. The technique is called distillation. Instead of learning only from ordinary examples, a student model can learn from outputs produced by a teacher model. Those outputs may include answers or probability distributions that reveal which alternatives the teacher considers plausible. The student adjusts its own settings to reproduce useful behavior. If the process works, it can preserve some capabilities while reducing the resources needed to run the model. But the student can also inherit mistakes, biases, or gaps from its teacher. And copying answers does not automatically reproduce every ability. Independent testing still matters. Distillation is a way to compress useful behavior, not a magical transfer of intelligence. A smaller model can learn from a bigger one without becoming an exact copy.

## Edit

**First three seconds**  Send multiple teacher answers into a smaller training set. Test the student on a fresh example outside the set.

**Visual sequence**  Teacher probability bars to student, training comparison and independent evaluation.

**Continuity**  [Open the editable graphic](diagram.svg). Keep the first idea on screen until the next condition is spoken. Reveal each following layer on its meaning, then cut back to the first object for the payoff. Pair the source with the exact claim. The diagram is a concept illustration.

**Audio**  Start dry on the spoken question or decision. Use one soft key for a change in state, a paper sound for evidence and a brief rest before the payoff. Phrase captions follow the recorded track. Keep case and pronunciations consistent.

**Source check**  Hinton distillation paper and model-specific technical reports; verify teacher targets and synthetic data distinction. [Research starting point](https://arxiv.org/abs/1503.02531)

## YouTube package for review

**Cover**  AI TEACHES AI

A smaller model can learn from a larger one. The hard part is finding out which skills transfer.

#Distillation #AI

**Pin**  How would you test what a student model actually learned?

[Original editorial entry](original.md) · [Plain narration](narration.txt). Update the source and asset credits after checking the final cut.
