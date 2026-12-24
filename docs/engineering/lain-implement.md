## What it does

`lain-implement` builds one bounded issue or settled request and commits it. It states the boundaries of the work and the gate in front of the commit, and leaves how to build the change to the agent.

Green tests do not end the job. Nothing is committed until the required checks are met and a code review has passed. Only docs, comments and local renames that leave behavior, interfaces, schemas, configuration and agent instructions unchanged skip that review. A check that could not run counts as unmet.

## When to reach for it

You invoke this by typing `/lain-implement`, and the agent won't reach for it on its own.

| Situation | Reach for |
| --- | --- |
| A ready ticket, or a settled change inside existing design | `/lain-implement`, once per ticket |
| A shared interface, data, failure or migration decision is still open | [lain-technical-design](https://github.com/learnathing/skills/blob/main/docs/engineering/lain-technical-design.md) |
| One concrete behavior to build test-first, without the commit gate | [lain-tdd](https://aihero.dev/skills-tdd) |

Give several tickets a separate session each, or separate worktrees.

## Boundaries, then a gate

**Your existing work stays yours.** The skill records the starting commit and any uncommitted files. It asks when they overlap the task, and otherwise keeps them out of both the review and the commit.

**Some discoveries stop the work.** The agent stops the affected part and reports when:

- what the caller should see on failure was never decided
- the code contradicts the issue or spec
- the plan would have to change: a shared constraint, a sibling ticket, or work no ticket covers

It does not get past these with a fallback nobody asked for, or by skipping or weakening a test. When the work came from tickets, it records the finding in its own ticket, leaves the spec and the other tickets alone, and asks you to run [lain-to-tickets](https://aihero.dev/skills-to-tickets) to reconcile the plan.

**The gate is the review.** [lain-code-review](https://aihero.dev/skills-code-review) sends the change and its original source to one independent [subagent](https://www.aihero.dev/ai-coding-dictionary/subagent). Blockers are fixed, or rejected with evidence, and reviewed again while each pass leaves fewer of them.

| Review result | Commit? |
| --- | --- |
| `PASS` | Yes, once the required checks are met |
| `FAIL` | No. Repair and review again, or stop and report |
| `INCOMPLETE` | No. Missing coverage cannot be waived |
| `NOT INDEPENDENTLY VERIFIED` | Only when you or project policy accept direct review |

## Common questions

**Does a small change need the whole process?**

No. A settled change needs no interview, spec or design note first. The narrow set of changes named at the top of this page also skips the independent review.

**Where did the contract table, fallback register and step-by-step build rules go?**

They were removed. They cost attention on every run without a demonstrated benefit, and the parts that matter already live in `lain-tdd` and `lain-code-review`. A removed rule comes back when a real failure can be traced to its absence.

**What happens when a database, container or credential is unavailable?**

The agent can continue with the work that does not depend on it. The check that needed it stays unmet, so the ticket is not committed as finished.

**What do the open items in the final report mean for me?**

Each one says which behavior or check it affects, why it is still open and what happens next. Only the ones you have to decide come with options and a recommendation. The rest are for your information, such as a problem that belongs to another ticket or a check that could not run.

**Does it close the issue or deploy?**

No, unless you separately authorize it.

## It's working if

- The ticket's title is stated before the first edit.
- Your unrelated uncommitted changes are still there afterwards, and absent from the commit.
- An undecided failure case comes back to you as a question rather than as a default in the code.
- The review result appears before the commit does.
- The final report is in your working language and leads with what changed and what is still unverified.
- You can act on each open item without asking what it means.

## Where it fits

`lain-implement` is a chain step: `lain-grill-with-docs → lain-to-spec → lain-to-tickets → lain-implement → lain-code-review`. [lain-to-tickets](https://aihero.dev/skills-to-tickets) supplies a ticket that a fresh session can pick up, or a settled request supplies the work directly. After the last ticket of a larger build, run `lain-code-review` once more over the whole branch, because per-ticket review cannot see how the tickets interact. [lain-ask-matt](https://aihero.dev/skills-ask-matt) maps the complete set.
