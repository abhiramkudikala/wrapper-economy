## 34. How One AI Model Can Train Another (topic 26)

**Editorial score:** 8.8/10 | **Cover:** AI TEACHES AI | **Narration:** 139 words, ~58s before pauses

**Editorial notes:** Distillation rather than recursive model collapse.

#### Final narration

A powerful AI model can help build a smaller one without transferring all of its internal settings. The technique is called distillation. Instead of learning only from ordinary examples, a student model can learn from outputs produced by a teacher model. Those outputs may include answers or probability distributions that reveal which alternatives the teacher considers plausible. The student adjusts its own settings to reproduce useful behavior. If the process works, it can preserve some capabilities while reducing the resources needed to run the model. But the student can also inherit mistakes, biases, or gaps from its teacher. And copying answers does not automatically reproduce every ability. Independent testing still matters. Distillation is a way to compress useful behavior, not a magical transfer of intelligence. A smaller model can learn from a bigger one without becoming an exact copy.

**Visual direction:** Teacher probability bars to student, training comparison and independent evaluation.

**Verification requirements:** Hinton distillation paper and model-specific technical reports; verify teacher targets and synthetic data distinction.
