## What it does

`lain-to-tickets` turns ready plans, specs or settled conversations into tracer-bullet vertical implementation slices. Each ticket has a source contract, blocking edges and required evidence. It publishes only the exact validated breakdown approved by the user.

Run it again when implementation shows the plan is wrong. With tickets already in place, it updates the spec and the affected tickets instead of splitting the work afresh.

A published readiness snapshot is not the ticket's permanent execution state. The same artifact can retain its contract while showing what has actually been implemented, checked and left open.

## When to reach for it

You invoke `/lain-to-tickets`; the agent does not invoke it automatically. Use it when a ready delivery needs several implementation sessions, or when existing tickets need to change. A small settled change can use [implement](https://aihero.dev/skills-implement) directly. Unresolved shared design or prerequisite evidence belongs in design or a decision map, not a ready implementation ticket.

## Ownership and shared constraints

`Owns` gives each delivery scenario exactly one owner. Shared invariants and technical decisions may apply to several tickets without duplicating delivery ownership.

| Optional field | Purpose |
| --- | --- |
| `Applies` | Exact constraint revisions affecting this ticket's owned scenarios |
| `Verifies` | Constraints whose verification scenario this ticket owns |
| `Technical trace` | Exact definitions of applicable constraints |

Relevant tickets point to accepted sources and describe actual verification duties. Explain how a constraint applies to this ticket separately from its exact canonical definition. Ordinary schema-v1 tickets remain valid without optional registry fields. Changing provisional names into tracker IDs does not change scenario-based applicability.

## Publication and tracking

| Phase | What the validator checks | What a pass does not establish |
| --- | --- | --- |
| `publication`, the default | Ready label, unchecked acceptance, exact source definitions, ownership, dependencies and shared constraints | Approval, comprehension, source currency or actual execution |
| Explicit `--phase=tracking` | A non-empty configured live status, Current state fields, checked or unchecked acceptance, and the same contract/graph checks | New publication readiness, completion, dependency release or authorization |

Once implementation starts, Current state appears after the outcome: execution, verification, the checked source/revision, and remaining duties. This keeps an implemented but unreviewed result visible without resetting its status or checkboxes to satisfy draft validation. Relevant historical sources must still be read, but obsolete Comments or fenced examples cannot satisfy missing current fields in tracking mode.

Use native tracker lifecycle state when available, and update its existing summary within authority. Do not create competing states or remote labels as a side effect. A readiness label alone is not enough to claim a ticket or release a dependency.

## When the plan changes mid-build

One session edits the spec, manifest and tickets. Sessions implementing a ticket write only to that ticket and report what they found.

| What came up | What happens |
| --- | --- |
| A defect in finished work | The ticket that owns it is reopened on the tracker, not duplicated |
| A shared constraint is revised | The spec changes first, then every ticket that uses it, finished ones included |
| A finished ticket depends on a reopened one | It is rechecked, and reopened if affected. The validator cannot detect this case |
| Work nobody planned | It gets its own delivery ID and ticket, marked as blocking the current milestone or not |

The agent settles internal gaps itself. It asks you once, with the affected tickets listed, when caller-visible behavior, scope or an irreversible choice changes. A new ticket counts as a scope change.

## Structure, comprehension and integration

A fresh cold reader receives representative ticket shapes and only their declared pointers, then reconstructs the behavior and shared constraints. Missing independent sampling is disclosed. A complete template is not a substitute for understanding.

Prefer an early real integration path and assign later quality, migration or lifecycle checks to the relevant slices. After a mid-build change the validator runs again on the whole set, with staged copies standing in for a remote tracker's issues. New tickets, and tickets whose contract changed, get a fresh cold-reader check. Current blockers and material limitations update the current section before history is appended.

## Common questions

**Does a green tracking check mean the ticket is done?**

No. It verifies the structure of a live record, not whether its evidence supports completion. Independent review, integration and release duties retain their own requirements.

**Does every new ticket need a progress table?**

No. A new untouched draft needs no invented execution record. Once any ticket in the set has started, the session reconciling the plan records that the others have not, because tracking validation reads the whole set. After work starts, keep the current state compact; use real evidence links rather than copied logs.

**Can I just ask the agent to fix the tickets?**

You can, but without `/lain-to-tickets` these rules are not loaded, because the agent does not invoke this skill on its own. The risk is a second ticket for work that already has an owner, or a finished ticket that still describes the old contract.

**Is per-ticket review sufficient?**

Not for multi-ticket delivery. Integrate and check as slices land, then run final [code review](https://aihero.dev/skills-code-review) from the branch point.

## It's working if

- Tickets remain complete, observable vertical slices.
- Each source scenario has one owner and dependencies are acyclic.
- Tickets split from an existing issue are attached to it as sub-issues where the tracker supports them.
- Draft validation still runs on the exact approved artifacts.
- A developer can distinguish implementation from remaining review or integration work.
- Source revisions, limitations and superseded decisions stay traceable.
- After a mid-build change, the spec and the tickets agree, and no delivery ID has two tickets.
- Each ticket puts the outcome before its machine fields, in one contract.

## Where it fits

[To-spec](https://aihero.dev/skills-to-spec) supplies the contract; this skill prepares it for implementation sessions. [Technical design](https://github.com/learnathing/skills/blob/main/docs/engineering/lain-technical-design.md) owns readiness and shared-constraint serialization. [Ask Matt](https://aihero.dev/skills-ask-matt) routes the set.
