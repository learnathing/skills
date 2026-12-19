---
"lain-mattpocock-skills": minor
---

Let the plan change during implementation. `lain-to-tickets` now handles existing tickets in a separate reconcile step instead of splitting the work afresh: one session updates the spec, manifest and affected tickets, reopens the owning ticket for a defect or revised constraint, rechecks finished tickets behind a reopened one, and gives unplanned work its own ticket. It asks the user only when caller-visible behaviour, scope or an irreversible choice changes.

`lain-implement` records such a finding in its own ticket, leaves the spec and other tickets alone, and points the user to `/lain-to-tickets`. Previously it stopped with no next step.
