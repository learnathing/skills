---
"lain-mattpocock-skills": patch
---

Adopt upstream fixes: the GitHub wayfinder frontier query reads the map's sub-issues through the API instead of `gh issue list`, which cannot scope to a map and stops at 30 issues; glossary definitions bold the other terms they mention; and `lain-domain-modeling` says what happens to an ADR when the code moves on, keeping the old ADR as superseded rather than deleting it. Record each disposition, including the upstream changes not taken, in the upstream sync ledger.
