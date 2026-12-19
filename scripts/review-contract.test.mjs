// Structural contract regression checks, not model behavior or context-capacity tests.
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import test from "node:test";

const read = (relative) => readFileSync(new URL(`../${relative}`, import.meta.url), "utf8");
const review = read("skills/engineering/lain-code-review/SKILL.md");
const implement = read("skills/engineering/lain-implement/SKILL.md");
const sha256 = (text) => createHash("sha256").update(text).digest("hex");

// These bodies are deliberately unchanged from f3a1dbfe. Review any intentional
// contract edit before updating its digest; a matching digest is not evidence of execution.
const briefDigests = {
  Standards: "9d836caed16779c171c682b10cc06f9263da494fe93dddb54ffd37f14e4a8b37",
  Spec: "e08b5e07852d27a1e38c7cdb990cd356836983f4dbeb49ce54fa0955a84257bb",
  Design: "3a9cb925e1a4d1b256191c9ce0f38771a39dbd56133d64a51653b36e5ef75efe",
};

test("one independent reviewer covers all axes without an automatic topology router", () => {
  assert.match(review, /Use one independent sub-agent in a fresh review context for all applicable axes/);
  assert.match(review, /calling agent remains the coordinator; do not spawn an aggregator/);
  assert.match(review, /Do not add a complexity classifier or automatically switch reviewer counts/);
  assert.match(review, /Explicit user or project requirements for additional independent or specialist review remain separate obligations/);
  assert.doesNotMatch(review, /Dispatch three independent reviews|Spawn the applicable axes in parallel|Each axis runs in an independent sub-agent/);
  assert.doesNotMatch(review, /^disable-model-invocation:/m);
});

for (const [axis, digest] of Object.entries(briefDigests)) {
  test(`${axis} responsibility is preserved verbatim`, () => {
    const match = review.match(new RegExp(`### ${axis} brief\\n\\n(.*?)(?=\\n##)`, "s"));
    assert.ok(match, `Missing ${axis} brief`);
    assert.equal(sha256(match[1].trim()), digest);
  });
}

test("incomplete coverage reaches the implementer's commit gate", () => {
  assert.match(review, /\*\*PASS\*\*: applicable review coverage and required independent review are complete, with no verified blocker/);
  assert.match(review, /\*\*INCOMPLETE\*\*: required sources, checks, or finding verification remain unfinished/);
  assert.match(review, /Report every applicable non-pass state/);
  const commitGate = implement.split("\n").find((line) => line.includes("`PASS`"));
  assert.ok(commitGate, "Missing commit gate");
  assert.match(commitGate, /\bcommit/i);
  assert.match(commitGate, /`INCOMPLETE`[^.;]*\bnot\b/);
});

test("missing independent review retains the explicit exception boundary", () => {
  assert.match(review, /report `NOT INDEPENDENTLY VERIFIED` rather than PASS/);
  assert.match(implement, /`NOT INDEPENDENTLY VERIFIED`[^.;]*\bonly\b[^.;]*\bpolicy\b/);
  assert.match(review, /Multiple lenses from the same reviewer are not independent corroboration/);
});

test("context recovery preserves source authority without an invented capacity gate", () => {
  assert.match(review, /Include conversation-only decisions with their exact definitions and origins/);
  assert.match(review, /Across truncation or compaction, retain source anchors and revisions, unresolved findings, and outstanding checks/);
  assert.match(review, /Re-read the necessary originals/);
  assert.match(review, /Missing capacity telemetry alone is not a blocker/);
  assert.match(review, /A supplied or identified source that cannot be read is a coverage gap/);
  assert.match(review, /A legitimately absent spec disclosed under step 2 is not itself incomplete coverage/);
});

test("repair verification still covers unchanged task hunks", () => {
  assert.match(review, /first report each previous finding as `resolved`, `unresolved`, or `rejected with supporting evidence`/);
  assert.match(review, /full blocker-only scan of the current target, including unchanged task hunks/);
  assert.match(implement, /verification mode[^.]*\bprior report\b/);
  assert.match(review, /Do not turn advisories into blockers by accumulation/);
});

test("docs and indexes describe the same review default and coverage gap", () => {
  const page = read("docs/engineering/lain-code-review.md");
  const implementationPage = read("docs/engineering/lain-implement.md");
  assert.match(page, /one independent reviewer/);
  assert.match(page, /`INCOMPLETE`/);
  assert.match(implementationPage, /`INCOMPLETE`/);
  for (const file of ["README.md", "skills/engineering/README.md"]) {
    const line = read(file).split("\n").find((item) => item.startsWith("- **[lain-code-review]"));
    assert.ok(line, `${file}: missing review entry`);
    assert.match(line, /one independent reviewer/i);
    assert.doesNotMatch(line, /run as independent sub-agents/);
  }
  for (const text of [page, implementationPage]) {
    let previous = -1;
    for (const heading of ["What it does", "When to reach for it", "Common questions", "It's working if", "Where it fits"]) {
      const index = text.indexOf(`## ${heading}\n`);
      assert.ok(index > previous, `Missing or misordered ${heading}`);
      previous = index;
    }
    assert.doesNotMatch(text, /\]\((?!https:\/\/)[^)]+\)/);
    assert.ok(!text.includes("\u2014"));
  }
});

// Invocation and hand-off interface only. Process wording belongs to the called skills.
test("lain-implement stays user-invoked and hands off to the skills that own the detail", () => {
  assert.match(implement, /^disable-model-invocation: true$/m);
  assert.match(read("skills/engineering/lain-implement/agents/openai.yaml"), /allow_implicit_invocation:\s*false/);
  for (const skill of ["lain-tdd", "lain-code-review"]) {
    assert.ok(implement.includes(`Skill tool with "${skill}"`), `Missing call to ${skill}`);
  }
  const reviewCall = implement.split("\n").find((line) => line.includes('"lain-code-review"'));
  for (const input of ["fixed point", "authoritative source", "pre-existing"]) {
    assert.ok(reviewCall.includes(input), `Review call omits ${input}`);
  }
});

test("a plan change goes from the implementer to the user-invoked reconcile step", () => {
  const tickets = read("skills/engineering/lain-to-tickets/SKILL.md");
  assert.match(implement, /tell the user to run `\/lain-to-tickets`/);
  const step = tickets.match(/^### (\d+)\. Reconcile\b/m);
  assert.ok(step, "Missing reconcile step");
  const beforeFirstStep = tickets.slice(tickets.indexOf("## Process"), tickets.indexOf("### 1."));
  assert.match(beforeFirstStep, new RegExp(`already exist[^.]*step ${step[1]}\\b`));
  assert.match(tickets.slice(step.index), /--phase=tracking/);
});

test("TDD and review keep low-noise runs, the pre-implementation design signal, and anti-tampering gates", () => {
  const tdd = read("skills/engineering/lain-tdd/SKILL.md");
  const mocking = read("skills/engineering/lain-tdd/mocking.md");
  const rubrics = read("skills/engineering/lain-code-review/review-rubrics.md");
  const engineeringPolicy = read("skills/engineering/lain-setup-matt-pocock-skills/engineering.md");
  assert.match(tdd, /Pure wiring exemption/);
  assert.match(tdd, /pre-implementation design signal/);
  assert.match(tdd, /Group cohesive scenarios at one settled seam into a single Red/);
  assert.match(tdd, /silent-on-pass or minimal failure output/);
  assert.match(tdd, /never mock internal collaborators or owned persistence/);
  assert.doesNotMatch(mocking, /Databases \(sometimes/);
  assert.match(mocking, /Owned persistence/);
  assert.match(rubrics, /Verification integrity/);
  assert.match(rubrics, /unauthorized test deletion, skip\/only filtering, or assertion weakening used to reach green, is a blocker/);
  assert.match(engineeringPolicy, /silent on pass or minimal failure reporters/);
});
