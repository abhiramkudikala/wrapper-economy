## Tokenization

**V1 editorial score:** 7.6/10 | **Build priority:** 8 | **Status:** editorially finalized, factual clearance pending.

**Title:** Why AI Struggles to Spell Strawberry

**Cover:** AI READS DIFFERENTLY

**Narration:** 134 written words, approximately 55.4s before pauses and spoken-number expansion.

How many R's are in strawberry? Three. It sounds like a ridiculous question to ask a powerful AI.

But the way language models process text is different from the way you read it.

Before your message reaches the model, a program called a tokenizer breaks it into pieces. Those pieces might be entire words, parts of words, or individual characters.

The model receives numerical identifiers for those pieces rather than a simple list of letters.

That can make spelling and character counting surprisingly awkward, although models can still learn to solve those tasks.

Tokenization also affects how much text fits into a conversation and how much an API request costs. Different languages can require different numbers of tokens.

The same sentence can have a different computational footprint depending on how the machine reads it.

**Editorial notes / viewer payoff:** Remove unsupported single-token strawberry claim and fixed number grouping; do not imply modern ChatGPT always fails.

**Visual direction:** 0–5s: strawberry letter count; 5–25s: live tokenizer output for exact encoding; 25–45s: token IDs and English/Hindi comparison; final: token meter and API cost relationship.

**Verification requirements:** OpenAI tokenizer/tiktoken documentation; run actual encoding on exact strings and record model/encoding/version, whitespace and counts; verify API billing separately from subscriptions.
