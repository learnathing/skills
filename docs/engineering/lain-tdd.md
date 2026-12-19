## What it does

`lain-tdd` proves behaviour through an observable Red and Green transition from an independent oracle at agreed public seams, followed by refactoring when code reveals a concrete structural improvement. It drops performative micro-step loops and verbose runner dumps so test runs do not crowd the [context window](https://www.aihero.dev/ai-coding-dictionary/context-window).

The tests describe behaviour through interfaces and survive internal refactoring. The skill is a model-invoked reference that [lain-implement](https://aihero.dev/skills-implement) drives, and it can also be invoked directly.

## When to reach for it

Type `/lain-tdd`, or the [agent](https://www.aihero.dev/ai-coding-dictionary/agent) reaches for it when a feature, bug fix, or integration test should be built test-first.

| Your situation | Where to go |
| --- | --- |
| Concrete behaviour with an independent expected result | `lain-tdd` |
| The behaviour or failure semantics are unsettled | [lain-to-spec](https://aihero.dev/skills-to-spec) |
| The interface shape itself is the design question | [lain-codebase-design](https://aihero.dev/skills-codebase-design) |
| A whole ticket needs context, validation, review, and commit | `lain-implement` |
| Wiring with no independent behaviour to assert | Use repository validation without manufacturing a tautological test |

## Prerequisites

The source spec or issue should name the seams. When it does not, `lain-tdd` uses an established repository seam. It waits for confirmation only when the choice changes an externally observable or hard-to-reverse interface contract, or materially different seams encode different caller behaviour. Java `public` visibility and internal test seams remain implementation choices. [lain-codebase-design](https://aihero.dev/skills-codebase-design) supplies vocabulary when a seam needs design work.

## Red, green, refactor

| State | Completion evidence |
| --- | --- |
| Red | Cohesive behaviour checks written from the contract before production edits fail for the expected missing behaviour under a low-noise focused command |
| Green | The same command passes without weakening assertions |
| Refactor | A concrete structural improvement revealed by the slice is made without changing behaviour, and the same command still passes |

Cohesive scenarios sharing one settled seam run in one Red and Green pass rather than 15 single-assertion micro-cycles that burn context tokens without improving defect detection. Split slices only when an earlier slice resolves an interface or dependency uncertainty for the next, or when crossing distinct seams. When a slice reveals no concrete structural change, Green is the final focused result. General readability and rule ownership are checked once by the final Design review.

Awkward test setup is treated as a pre-implementation design signal rather than boilerplate to generate. When testing pure rules would require internal mocks or full I/O scaffolding, separate deterministic decisions into an in-process functional core (exercised with data tables or property checks for conservation, round-trip, or dense rule invariants) and verify the thin imperative shell against real persistence or boundary fixtures.

A compile failure can be valid Red evidence when the slice intentionally introduces a compile-time contract and the diagnostic is the expected one. Setup errors and unrelated compilation failures do not count.

Preservation scenarios use a different proof: the focused check is green before the related change and remains green afterwards. Deliberately breaking compatible behaviour to manufacture Red evidence would make the metric less truthful, not more rigorous.

The retained test must observe the agreed seam, use an independent expected result, and avoid mocks of internal modules or owned databases when real local test fixtures exist. Mocks belong at true external third-party boundaries, clocks, or randomness.

## Common questions

**Does every Green result need another test run?**

Only when code changes after Green. A real refactor needs a post-refactor passing result. If no code changed, rerunning the same command produces runtime cost without new evidence.

**What if the agent writes implementation before the test?**

The cycle has no independent red evidence and is incomplete. Deriving tests from newly written code anchors assertions to actual defects instead of the contract.

**Does every small change need 10 separate Red-Green cycles?**

No. Cohesive scenarios at one settled seam run in one Red and Green pass with a silent-on-pass or minimal failure reporter, keeping runner noise out of the conversation. Pure wiring with no independent behaviour uses repository typechecking and integration checks directly.

**Should the first test be browser or end-to-end?**

Use the fastest agreed seam that can observe the scenario. A high-level browser seam is appropriate only when lower seams cannot prove the behaviour or the browser interaction is itself the contract.

**Does it know about sibling tickets?**

No. The source issue must carry its spec trace, exclusions, and relevant pointers. [lain-to-tickets](https://aihero.dev/skills-to-tickets) owns that fresh-context contract.

## It's working if

- The seam comes from the source contract or an established public interface; a new public seam is confirmed before the first test.
- The same focused command produces red and green evidence, plus post-refactor evidence when code changed after Green.
- Preservation scenarios have baseline and final green evidence.
- Red fails for the expected missing behaviour, not a compile or setup error.
- Tests describe caller capabilities and survive internal renames.
- A reported refactor names a concrete structural change and its final passing result.
- Mocks appear only at true external boundaries, and any unavoidable stub for owned persistence records what real SQL or constraint checks remain uncovered.
- Heavy test setup triggers separating pure rules from I/O before implementation rather than piling up mock scaffolding or test-only shallow wrappers.
- Cycle evidence starts from the tested behavior and keeps actual Red/Green results distinct from preservation checks.

## Where it fits

`lain-tdd` is the implementation engine inside the main chain:

```txt
lain-grill-with-docs → lain-to-spec → lain-to-tickets → lain-implement → lain-code-review
```

[lain-to-spec](https://aihero.dev/skills-to-spec) agrees verification seams, `lain-implement` drives the cycles, and [lain-code-review](https://aihero.dev/skills-code-review) independently checks the resulting design. [lain-ask-matt](https://aihero.dev/skills-ask-matt) routes the complete set.
