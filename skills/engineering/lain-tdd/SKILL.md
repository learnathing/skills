---
name: lain-tdd
description: Test-driven development. Use when the user wants to build features or fix bugs test-first, mentions "red-green-refactor", or wants integration tests.
---

Cycle evidence names the behavior first, then its actual command and observed result.

# Test-Driven Development

TDD proves behaviour through an observable Red → Green transition from an independent oracle, followed by refactoring when code reveals a concrete structural improvement.

When exploring the codebase, read `CONTEXT.md` (if it exists) so test names and interface vocabulary match the project's domain language, and respect ADRs in the area you're touching.

## What a good test is

Tests verify behavior through public interfaces, not implementation details. Code can change entirely; tests shouldn't. A good test reads like a specification: "user can checkout with valid cart" tells you exactly what capability exists, and it survives refactors because it doesn't care about internal structure.

When a contract states an invariant across an input domain (conservation, rounding/remainder rules, encoding round-trips, state transitions) or a dense rule table, prefer a property check (when the repo already uses one) or a plain data table over hand-picked examples that divide cleanly. Exercise zero, empty, remainder, and declared error inputs rather than only convenient happy-path values.

Mock only true third-party boundaries, clocks, or randomness; never mock internal collaborators or owned persistence (database, migrations, cache, queue) when a local test instance, container fixture, or in-process engine exists. Read [mocking.md](mocking.md) when designing boundary doubles and [tests.md](tests.md) only when assertion shape is unclear.

## Seams: where tests go

A **seam** is the public boundary you test at: the interface where you observe behavior without reaching inside. Tests live at seams, never against internals.

Use source-agreed seams when they exist. Otherwise prefer an established repository seam and record it in the cycle evidence. Ask the user only when the choice changes an externally observable or hard-to-reverse interface contract, or when materially different seams encode different caller behaviour. Internal Java visibility or a test seam alone does not make the choice a user decision. Give each proposed or recorded seam a one-line note on what it catches and what it misses.

When the shape of that interface is itself in question (how deep the module is, where the seam belongs, what the interface should expose), call the Skill tool with "lain-codebase-design" for the vocabulary. It is the shared source of the module, interface, depth, seam, adapter, leverage and locality terms, and it is a reference to consult, not a session to run.

Treat heavy test setup as a pre-implementation design signal rather than boilerplate to generate: if testing a rule requires internal mocks, unrelated setup fields, or driving full I/O for every pure branch, separate deterministic rules into an in-process functional core and keep a thin imperative I/O shell verified against real boundaries. Never introduce single-implementation pass-through wrappers or test-only public parameters merely to mock internals.

## Anti-patterns

- **Implementation-coupled**: mocks internal collaborators, tests private methods, or verifies through a side channel (querying the database instead of using the interface). The tell: the test breaks when you refactor but behavior hasn't changed.
- **Tautological**: the assertion recomputes the expected value the way the code does (`expect(add(a, b)).toBe(a + b)`, a snapshot derived by hand the same way, a constant asserted equal to itself), so it passes by construction and can never disagree with the code. Expected values must come from an independent source of truth: a known-good literal, a worked example, the spec.
- **Test-after confirmation**: writing or adjusting implementation first and deriving assertions from that code. Code in context anchors assertions to actual (potentially buggy) behaviour instead of the contract.
- **Speculative bulk tests vs micro-step theater**: writing giant test suites across unsettled seams commits to imagined structure, while splitting one settled seam into single-assertion micro-cycles bloats the session with repeated runner output without improving defect detection. Group cohesive scenarios at one settled seam into a single Red → Green pass; split slices only when an earlier slice resolves an interface or dependency question for the next, or when crossing distinct seams.

## Rules of the loop

- **Change scenario, Red.** Before editing production code for the slice, write the failing behaviour test(s) from the contract. Run a focused command with silent-on-pass or minimal failure output (for example `-q --tb=short`, `--reporter=minimal`, `--silent`, `--bail`/`--maxfail`, or full logs redirected to disk with only the failure summary printed) and keep the command plus the failure proving the requested behaviour is missing. A compile failure is valid only when the slice intentionally introduces a compile-time contract and the diagnostic is the expected one. Setup and unrelated failures are not red evidence.
- **Pure wiring exemption.** When a slice is pure wiring or configuration with no independent observable behaviour to assert, verify it with repository typechecking and existing integration checks instead of manufacturing a tautological or implementation-coupled test, and record that choice in the evidence.
- **Green.** Write the implementation to pass the locked Red test(s) without weakening assertions. Run the same focused command and keep the passing result.
- **Refactor when the slice reveals a concrete improvement.** Change structure without changing observable behaviour, then rerun the focused command and keep the passing result. If no code changes after Green, the Green result is the final focused result. General design inspection belongs to the final Design review, not to a repeated refactor checklist in every cycle.
- **Finish each slice cleanly.** Complete Red and Green, plus any Refactor actually performed, before starting the next slice.
- **Preservation scenario.** Run its focused check before the related implementation and keep the passing baseline. Run it again after the change. Do not fabricate a Red state by breaking behaviour that already works.

## Cycle evidence

For every change scenario, report:

- The seam and scenario or acceptance criterion
- The focused command
- The red failure and why it was the expected failure
- The green result
- The refactor and final passing result when code changed after Green

For every preservation scenario, report the focused command plus its baseline and final passing results.

TDD is complete when every change scenario has cycle evidence, every preservation scenario has baseline and final evidence, and the relevant broader test suite passes.
