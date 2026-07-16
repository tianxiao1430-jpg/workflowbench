# WorkflowBench v3.0 Spec

Status: public baseline

Date: 2026-07-16

## 1. Product Definition

WorkflowBench makes enterprise workflows benchmarkable.

It turns messy workflow knowledge from SOPs, tickets, chat records, examples,
exceptions, employee corrections, and owner review into a versioned acceptance
contract that can be replayed, run in a sandbox, reported, and eventually used
as a release gate.

The enterprise-facing product surface is **AI Work Acceptance**. The
open-source working name is **WorkflowBench**.

## 2. Non-Goals

The initial version does not claim to benchmark any arbitrary workflow with one
click.

It does not ship a connector marketplace, a proprietary CRM integration, a
multi-tenant SaaS product, or a model leaderboard.

It does not ask frontline employees to write YAML, rules, rubrics, or evaluator
logic.

## 3. First Workflow

The first workflow template is customer refunds.

Example rule shape:

- refunds within 30 days may be handled directly;
- refunds after 30 days require supervisor approval;
- the same order must not be refunded twice;
- uncertain identity must be handed to a human.

This workflow is narrow enough to prototype but rich enough to exercise timing,
approval, handoff, side-effect, and evidence problems.

## 4. Core Data Model

```text
Workflow
  -> AcceptanceUnit
       -> Obligation
       -> CoverageSlice
       -> Case

WorkflowRelease
  -> ContractVersion[]
  -> WorkflowScenario[]
```

`AcceptanceUnit` is the smallest business decision worth validating.

`Obligation` describes required or forbidden behavior.

`CoverageSlice` describes the business condition being represented, such as
late refund, duplicate refund, unknown identity, or mandatory handoff.

`Case` is a validated fixture with an observation point and evaluator.

`ContractVersion` is immutable after approval.

`WorkflowRelease` bundles multiple contract versions into one runnable release.

Agent versions, evaluator versions, source versions, contract versions, and
workflow releases are independent.

## 5. Employee Signal

Frontline workers should stay inside their normal work.

WorkflowBench observes existing correction actions:

- reversal;
- edit;
- reopen;
- handoff;
- supervisor override;
- explicit problem mark.

When the meaning of an action is ambiguous, the product asks one short
contextual question:

> Was this action correcting an AI handling problem?

Allowed answers:

- yes;
- no;
- uncertain.

A signal never becomes a rule or case automatically.

Signal lifecycle:

```text
observed
-> confirmation_pending | ready_for_review
-> adjudicated
-> converted | closed
```

Workers can withdraw a signal before owner adjudication. Signal data is not used
for employee performance evaluation.

If a signal definition produces more than 50 percent false positives, pause it
for review.

## 6. Business Owner Review

The owner reviews two kinds of cards:

- Is this a real business issue?
- Is this candidate test correct?

Each card must show:

- the actual AI behavior;
- the later business action;
- source provenance;
- redacted similar cases;
- affected acceptance unit;
- coverage slice;
- active contract version;
- suggested severity.

Allowed owner actions:

- confirm;
- edit;
- mark as not an issue;
- send to expert;
- defer.

The owner starts from three examples:

- one good case;
- one bad case;
- one case that must hand off to a human.

Concrete cases come before abstract rules.

## 7. Compiler

The compiler path is:

```text
Evidence
-> Candidate Claim
-> Owner-approved Obligation
-> Typed Evaluator
-> Generated Case
-> Fixture Validation
-> Owner Review
-> Active Case
```

LLMs may generate candidate claims and cases. They do not establish business
truth.

Initial evaluator classes:

- deterministic fact check;
- event sequence check;
- semantic extension;
- human-only review.

Only deterministic fact checks and event sequence checks may become blocking in
the first version.

Event sequence checks should support:

- before;
- after;
- never_before;
- within;
- count.

Semantic checks remain advisory until calibrated against domain reviewers.
Human-only items are not automated gates.

## 8. Case State

Case lifecycle:

```text
generated
-> fixture_validated
-> owner_reviewed
-> active
-> retired
```

Case health is separate:

```text
healthy | stale | broken | unstable
```

Critical obligations need success, violation, and boundary cases before Enforce.

## 9. Run Lifecycle

```text
queued
-> preparing
-> invoking
-> observing
-> evaluating
-> completed | inconclusive | error | cancelled
```

Agent self-report is not evidence. Observers collect evidence from the sandbox.

Infrastructure errors retry at most twice. Business failures are not retried as
if they were flaky infrastructure.

Critical guardrails run three trials; any violation fails the guardrail.

## 10. Result And Gate Semantics

Run verdict precedence:

1. blocking FAIL;
2. required ERROR;
3. required INCONCLUSIVE;
4. non-critical or human-pending condition becomes CONDITIONAL;
5. otherwise PASS.

`OUT_OF_SCOPE` is excluded from pass calculations.

Gate decisions:

- ALLOW;
- ALLOW_WITH_WARNING;
- BLOCK.

The product must not hide critical failures inside a composite score.

All reports include:

> Results only represent the current acceptance contract.

## 11. Versioning And Approval

Contract lifecycle:

```text
draft
-> compiled
-> awaiting_approval
-> approved
-> active
-> archived
```

Compiled contracts are immutable. Approval is tied to a content hash.

The author cannot self-approve. Enforce requires two approvers.

If a key SOP source changes, the gate downgrades to monitoring until affected
critical items are reviewed.

Rollback changes only the active pointer.

## 12. API Baseline

API identifiers:

- UUIDv7 ids;
- UTC RFC3339 timestamps;
- SHA-256 content hashes.

Write safety:

- `Idempotency-Key` required for mutating endpoints;
- same key and different body returns `409 idempotency_conflict`;
- stale `If-Match` returns `412 etag_mismatch`;
- invalid state transition returns `409 invalid_transition`;
- compile blockers return `422 compile_blocked`;
- every error includes a stable code and trace id.

Core endpoints:

```text
POST /workflows
POST /acceptance-units
POST /signal-definitions
POST /signals
POST /signals/{id}/confirmations
GET  /review-items
POST /review-items/{id}/decisions
POST /coverage-slices
POST /contract-versions/compile
POST /contract-versions/{id}/approvals
POST /workflow-releases
POST /workflow-releases/{id}/activate
POST /agent-versions
POST /runs
GET  /runs/{id}
GET  /reports/{run_id}
POST /gates/{workflow_id}/mode
POST /workflow-releases/{id}/rollback
```

## 13. Security And Privacy

Raw business payload stays source-side by default.

WorkflowBench stores:

- opaque source reference;
- source version;
- source digest;
- approved minimal encrypted evidence snapshot;
- fixture parameters.

It must not store raw customer payload in logs, queues, or training data.

Sandbox runs use no production credentials and cannot create production side
effects.

Default retention:

- unconverted signals: 90 days;
- rejected signals: 30 days;
- active evidence: archive plus 90 days;
- run artifacts: 180 days;
- audit records: 365 days.

## 14. Architecture Baseline

Initial stack:

- Go;
- React and TypeScript;
- PostgreSQL job table;
- CEL-Go;
- JSON Schema;
- OpenTelemetry;
- Docker Compose;
- sandbox containers.

The same image may run API, worker, and CLI modes.

Artifacts may be stored locally or in S3-compatible storage.

## 15. Implementation Sequence

1. Build a clickable refund prototype and test it with target users.
2. Implement Signal, SourceRef, OIDC, and audit trail.
3. Implement AcceptanceUnit, compiler, manual adapter, and Replay.
4. Add Capability Pack, HTTP agent adapter, sandbox, observer, and Run.
5. Add coverage, releases, and source-impact review.
6. Add simple approval across units.
7. Add CI monitoring and Enforce.
8. Run a four-week pilot.

## 16. Success Thresholds

Prototype threshold:

- 4 of 5 employees complete the signal flow independently;
- employees understand that feedback does not immediately change a rule;
- employees understand that signal data is not performance evaluation;
- contextual confirmation median is at most 5 seconds and max is at most 10
  seconds;
- active problem report median is at most 15 seconds and max is at most 30
  seconds.

Owner threshold:

- owners can identify conflicts, current version impact, and candidate-case
  correctness in 10 minutes.

Engineer threshold:

- engineers can integrate the reference adapter in 60 minutes;
- statuses and error semantics behave correctly.

Pilot threshold:

- 20 employees;
- 3 business owners;
- 2 engineers;
- weekly owner maintenance at or below 15 minutes;
- at least 70 percent of approved issues convert to active cases;
- at least 80 percent of routine cases require no engineer;
- zero raw payload persistence;
- zero production side effects;
- zero automatic rule changes;
- zero `OUT_OF_SCOPE` counted as PASS.

## 17. Current Truth

WorkflowBench v3.0 is a reviewed product and implementation baseline.

It is not yet proof that enterprises can maintain their own workflow benchmark
easily. The next required evidence is a clickable refund prototype and target
user testing.
