---
"lain-mattpocock-skills": minor
---

Cut `lain-implement` from about 1,400 words to about 300. It keeps the boundaries a model cannot infer (pre-existing work, stop conditions, authority) and the commit gate, and hands the detail to `lain-tdd` and `lain-code-review`. The implementation contract table, top-down and bottom-up reconciliation step, fallback register, inner-loop log guidance and separate test-authoring subagent are gone, including the parts of the TDD hardening that lived in this skill. Docs, comments and local renames that change no behaviour, interface, schema, configuration or agent instruction no longer need independent review. A required check that could not run blocks the commit without stopping unrelated work.

No evaluation showed the removed rules lowering correctness, and none showed them helping. Restore an individual rule when a real failure traces to its absence, and cite that failure.
