---
name: lain-implement
description: "Implement a piece of work based on a spec or set of tickets."
disable-model-invocation: true
---

The completion report leads with what changed and what remains blocked or unverified, then the commit, checks and review dispositions.

# Implement

Implement one bounded ticket or settled request.

- Pin the starting `HEAD` as the fixed point and record pre-existing uncommitted paths. If they overlap the task, stop and ask; otherwise preserve them and exclude them from review and commit.
- Fetch a referenced ticket from the configured tracker and state its title; ask if ambiguous. Read the authoritative ticket, spec or conversation handoff, plus relevant `CONTEXT.md` terms, ADRs and accepted design constraints when present.
- Stop the affected work and report when a caller-visible failure behaviour is undecided, the code contradicts the contract, or the plan must change: a shared constraint, a sibling ticket, or work no ticket covers. If the work came from tickets, record the finding in this one, leave the spec and other tickets alone, and tell the user to run `/lain-to-tickets` to reconcile the plan. Do not add an unauthorized fallback, skip or weaken a test, or take a tracker or production action without authority.
- For behaviour or interface changes, call the Skill tool with "lain-tdd".
- Run the relevant full checks and any integration, quality or migration check the ticket assigns. A required check that could not run is unmet, not passed.
- Call the Skill tool with "lain-code-review" on the working tree against the fixed point, supplying the authoritative source and the pre-existing exclusions. Docs, comments and local renames that leave behaviour, interfaces, schemas, configuration and agent instructions unchanged need no independent review.
- Fix in-scope blockers or reject them with evidence, rerun checks, then call the Skill tool with "lain-code-review" in verification mode with the prior report. Repeat only while each pass leaves fewer blockers; otherwise stop without committing.
- Commit only this task's changes, with required checks met and any required review at `PASS`. `NOT INDEPENDENTLY VERIFIED` may be committed only when the user or project policy accepts direct review; `INCOMPLETE` may not.
