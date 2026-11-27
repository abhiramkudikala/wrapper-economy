# Raw input — Google Gemini privacy reversal (verbatim)

## Breaking news alert (2026-11-10 04:23 IST, verified against Google's own pages)

Google has quietly reversed its 2023 promise that Gmail, Docs and Drive content connected to Gemini would not be seen by human reviewers.

- Hacker News (score 213) — "Google Gemini routes personal Drive files and emails to human annotators", via https://github.com/thisisme6598/gemini_files/
- Google Help Answer 16836988 — https://support.google.com/gemini/answer/16836988 — "Data from Connected Apps is used and human reviewed". The reviewed subset includes summaries, excerpts and inferences from emails/files, and "in some cases … the summary may just be the email or file". It warns: "Please don't connect your apps to Gemini Apps if they contain confidential information that you wouldn’t want a reviewer to see."
- Google's 2023 guardrails blog post — https://blog.google/innovation-and-ai/products/our-responsible-approach-to-building-guardrails-for-generative-ai/ — updated October 16, 2026: connected Workspace data can now be used to train generative AI models and "can also be subject to human review in limited circumstances". The October 16, 2026 privacy-policy change is also corroborated by Search Engine Journal, and reviewed chats are retained up to 3 years per the Gemini Apps Privacy Hub.

Caveats: this applies to personal accounts with Connected Apps enabled and Keep Activity on; qualifying Workspace business/education accounts are exempt from human review/training. Google says reviewed data is disconnected from the account and scrubbed first. The repo author's claim about autonomous background retrieval without @Drive/@Gmail tags is their own testing, not a Google statement and not independently reproduced at scale.

## Abhiram's go

"Let's make video on this" — 2026-11-10 04:24 IST.
