---
"lain-mattpocock-skills": minor
---

Make reports understandable without a follow-up question. `lain-implement` writes its completion report in the user's working language and explains each open, blocked or out-of-scope item in full: the affected behaviour or check, why it is open and the next step. Options and a recommendation appear only for items the user must decide. `lain-wait-what` re-pitches in the user's language instead of English.

`lain-to-spec` no longer points at visual guidance that producers stopped loading. It states inline when a Mermaid diagram is worth adding, and keeps the source revision, error branches and text equivalent. The wiring test now rejects that kind of leftover pointer.

The change follows one user's session logs from 24 November to 24 December 2026: 11 "what does this mean" questions, at least 5 of them right after a `lain-implement` report. No model evaluation was run. Markdown remains the only authoritative format for specs and tickets.
