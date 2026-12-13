## 32. How AI Learns Without an Answer Key (topic 24)

**Editorial score:** 8.8/10 | **Cover:** THE TEXT IS THE TEACHER | **Narration:** 135 words, ~56s before pauses

**Editorial notes:** Self-supervised learning, distinct from inference.

#### Final narration

Nobody needs to write a correct answer for every possible question before training a language model. Much of the initial learning can come from the text itself. Take a sentence and hide what comes next. The model tries to predict the missing continuation, then compares its prediction with the actual text. That difference provides a signal for adjusting its internal settings. Repeating this process across many examples teaches patterns of grammar, relationships, and information found in the training material. It is called self-supervised learning because the examples provide their own training targets. But predicting text does not guarantee truth, and developers often use additional training to improve how models follow instructions. The remarkable part is that ordinary text can become a vast collection of learning exercises. The answer key was already embedded in the material.

**Visual direction:** Original masked continuation examples, prediction error and weight update animation.

**Verification requirements:** Language model training papers; verify next-token objective and distinction from post-training.
