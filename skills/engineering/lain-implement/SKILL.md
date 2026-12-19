---
name: lain-implement
description: "Implement a piece of work based on a spec or set of tickets."
disable-model-invocation: true
---

The completion report leads with what changed and what remains blocked or unverified, then the acceptance-linked commands, commits and finding dispositions.

# Implement

Implement one bounded piece of work through an evidence-bearing state machine. Green tests are an intermediate state, not completion.

## 1. Pin the change

Before editing, record the current `HEAD` as the fixed point, `git status --short`, the tracked diff, and the untracked file list. These form the pre-existing worktree baseline. If existing changes overlap the task, stop and resolve ownership with the user. If they are disjoint, preserve the baseline, pass it to review, and exclude it from the task commit.

## 2. Rehydrate the contract

When the user passes a ticket reference, fetch it from the configured issue tracker and state its title before editing. If the reference is ambiguous, ask.

Read the full source: an issue or spec with its comments and parent, or the current conversation's decision handoff for a same-session route. Also read relevant sibling issue titles, the domain glossary, relevant ADRs, repository instructions, and the nearest existing implementation at the intended seam. If the source has no stable IDs, assign local IDs and preserve each definition in the contract.

Read only the relevant accepted technical decisions, their revisions, evidence and optional `docs/agents/engineering.md`. Reuse a still-applicable assessment or call the Skill tool with "lain-technical-design" in assessment-only mode. A direct implement request does not bypass technical readiness. When existing design suffices, continue without a new interview, design document, spec or ticket. When a gap exists, resolve a bounded design within the task's authority or stop the affected scope for a source/authority decision; do not silently improvise a shared contract.

Write a concise implementation contract into the conversation:

- Scenario or acceptance-criterion IDs
- Scenario type: change or preservation
- Invariants
- Public seam and caller-visible success result
- Error and degradation semantics
- Out-of-scope behaviour
- Verification evidence required
- Applicable technical constraint revisions, verification duties and permitted tuning choices, only when relevant

This state is complete when every acceptance criterion maps to observable evidence and no caller-visible failure behaviour is left implicit.

## 3. Reconcile top down and bottom up

Trace the requested behaviour from the caller down through the existing code. Then trace the implementation constraints back up from data, dependencies, transactions, and external systems.

Follow every changed scenario through its real callers and immediate dependencies. Record only mismatches, newly discovered constraints, and decisions that change the contract. Do not create a success table whose only evidence is its own completed rows. This state is complete when the implementation route is known and every material mismatch is resolved in the source or explicitly left out of scope.

If the codebase contradicts the contract in a way that changes behaviour, an invariant, an interface, or an error mode, stop and resolve the source issue or spec. Do not hide the contradiction behind a default or fallback. Reversible local choices inside an explicit authority envelope remain the agent's work. A shared constraint change requires source reconciliation, impact identification and affected-scope readiness before those implementations resume. Do not alter sibling tickets or another session's work unilaterally.

## 4. Build vertical slices

Call the Skill tool with "lain-tdd". Match verification overhead to risk and remaining context capacity:

- **Pure wiring or configuration** with no independent observable behaviour uses repository typechecking and existing integration checks without manufacturing tautological tests.
- **Settled local change at an existing seam** stays in the current context and groups cohesive scenarios at that seam into one focused Red → Green pass rather than burning context on performative micro-steps.
- **New public seam, conservation/algebraic invariant, or dense branch/failure contract**: lock Red tests from the contract before editing production code. When subagents are available and confirmation bias or context budget warrants isolation, dispatch one fresh-context test-authoring subagent given only the rehydrated contract, target seam signatures, and focused test command (no implementation plan and no edits to production files); have it return only test paths, command, and the concise Red failure summary. If writing clean tests from the signature alone requires heavy internal mocking or exposes a missing decision, deepen the seam (separating pure rules from I/O) or resolve the contract gap while production edits are still zero.

Keep inner-loop test runs context-frugal (silent on pass or minimal failure reporters, redirecting verbose logs to disk and reading only failing sections so stdout neither crowds the context window nor silently truncates). Run focused typechecking and tests during slices, then run the repository's relevant full validation (including any configured architecture linter or test-integrity guard) before review. If remaining context cannot safely hold implementation, validation, and review coordination, offload noisy failure diagnosis to a fresh subagent or split at a clean slice boundary without losing source anchors. Execute assigned integration, algorithm-quality, capacity, migration or recovery checks when required by this scope. Behavior tests do not substitute for empirical quality evidence. Missing required data or tooling is an unmet verification obligation, not a passing result. Production actions still require separate authority.

Treat locked Red tests and existing preservation tests as contract constraints during implementation. Before review, inspect the diff in existing and newly locked test files. Deleting a test, adding `skip`, `todo`, `xfail`, `.only`, or `|| true`, or weakening an assertion or threshold requires an authorizing `change` decision in the source contract. Record any authorized test relaxation with its source decision; treat an unauthorized test weakening, skip, or filter as an unresolved contract conflict and stop rather than modifying tests to force a green exit code.

Before review, inspect the diff for every path added by the change that substitutes for missing, invalid, or failed required behaviour: a fallback default, retry, caught exception, compatibility path, or degraded result. Ordinary initial values and defaults already required by the contract are not fallbacks. Record an entry only when such a path exists:

- The source decision that authorises it
- Its trigger
- The caller-visible result
- How it is observed

An entry without a source decision is an unresolved contract problem, not implementation freedom. Evidence consists of actual entries plus the independent reviewer's Design inspection of the diff; absence needs no register entry.

## 5. Review and converge

Call the Skill tool with "lain-code-review" using the pinned fixed point and the working tree as the target. Supply the original issue, spec, or decision handoff as the authoritative Spec source. Supply the implementation contract only as a coverage index, so Spec review can detect omissions in the rehydration itself. Pass the pre-existing worktree baseline as excluded scope, and provide relevant accepted technical sources and actual verification evidence without replacing the authoritative Spec source. Give every blocker one disposition: `fixed` or `rejected with evidence`. Report advisories. Fix an advisory only when its concrete benefit fits the ticket; otherwise defer it without turning it into a user approval gate.

If review reports `NOT INDEPENDENTLY VERIFIED`, do not silently treat it as PASS. Proceed only when explicit task or project policy accepts direct review for this scope, recording the exception and findings; otherwise report the unmet review requirement and do not commit.

If review reports `INCOMPLETE`, recover the missing sources or finish the outstanding checks within the authorized scope. If that is not possible, report the uncovered scope and do not commit. Permission to use direct review does not waive incomplete coverage or other explicit review obligations.

If the first authorized review has no blocker, all applicable coverage is complete, and required independent review or its explicitly authorized substitute is satisfied, the review gate is complete and the workflow proceeds to the commit state.

If the first review has blockers, fix those that stay within the source contract and ticket scope, rerun relevant validation, then call the Skill tool with "lain-code-review" in verification mode with the previous report. Verification is limited to prior dispositions and a full blocker-only scan of the target.

Continue targeted repair and blocker-only verification while each pass resolves at least one blocker and the fixes remain within the contract and ticket. Stop when the same blocker survives a targeted repair, a fix requires a contract or scope decision, or a caller-provided review budget is exhausted. Report the blocker and do not commit. This is a progress boundary, not a fixed pass count.

## 6. Commit

Commit only the task's changes after validation passes, every actual fallback entry or test-contract relaxation is authorised, and the review gate is complete with no unresolved blocker.

Report the commit, validation evidence, actual fallback entries if any, and finding dispositions. Distinguish code completion from integration and release readiness; report remaining release obligations without claiming they ran.
