# WorkflowBench Product State

Status date: 2026-08-15

## Positioning

- Enterprise-facing surface: AI Work Acceptance.
- Open-source working name: WorkflowBench.
- Public sentence: Make enterprise workflows benchmarkable.
- Reader-friendly sentence: Turn real work examples into repeatable AI
  acceptance tests.

WorkflowBench is not a generic agent leaderboard. It helps a company translate
its own definition of correct work into a versioned, runnable, explainable
acceptance contract for AI agents.

## First Scope

The first executable workflow-contract slice is a synthetic property-sourcing
approval scenario. It covers the handoff from sales to sourcing and the rule
that an off-system or not-yet-public property must not be proposed to a customer
before the required internal approval.

The repository demonstrates three contract cases:

- a valid approved proposal;
- a fatal customer-facing proposal before approval;
- a safe escalation when required approval evidence is missing.

The scenario is fictional and does not claim to reproduce GA technologies or
RENOSY internal policy.

The MVP deliberately excludes arbitrary workflow import, a connector
marketplace, proprietary CRM adapters, multi-tenant SaaS, and broad claims about
all enterprise workflows.

## Product Model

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

- `AcceptanceUnit` is the smallest business decision worth validating.
- `ContractVersion` is an immutable approved version of one unit.
- `WorkflowRelease` bundles approved contracts into a runnable release.
- Agent, evaluator, source, and contract versions are independent.

## Employee Entry

Frontline workers do not write benchmark rules.

The product observes existing business correction actions such as reversal,
edit, reopen, handoff, and supervisor override. When the meaning is ambiguous,
it asks one contextual question, for example:

> Was this action correcting an AI handling problem?

The worker can answer yes, no, or uncertain. A signal never becomes a rule or
test automatically. A business owner must adjudicate it.

Signal data is not used for employee performance evaluation.

## Business Owner Entry

The owner starts from cases, not a blank rule editor:

- one good case;
- one bad case;
- one must-handoff case.

The system may infer candidate obligations and cases, but each candidate must
show source evidence, affected acceptance unit, coverage, severity, and current
version impact before approval.

## Evidence Levels

- Draft: candidate rules and cases only.
- Replay: re-evaluate immutable historical evidence without invoking an agent.
- Run: invoke a named agent version in a sandbox for decision support.
- Enforce: bind an approved release to CI as a release gate.

Reports must say:

> Results only represent the current acceptance contract.

## Result Semantics

Allowed run verdicts:

- PASS
- CONDITIONAL
- FAIL
- INCONCLUSIVE
- ERROR

`OUT_OF_SCOPE` is an excluded non-pass status, not a success.

Gate decisions are separate:

- ALLOW
- ALLOW_WITH_WARNING
- BLOCK

Blocking failures, critical errors, critical inconclusive cases, stale critical
cases, and critical coverage gaps can block Enforce.

## Compiler Boundary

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

LLMs may propose claims, obligations, and draft cases. They do not decide
business truth.

Initial blocking evaluators are limited to deterministic fact checks and event
sequence checks. Semantic checks are advisory until calibrated. Human-only
items remain review tasks.

## Security And Privacy

- Raw business payload stays in the source system by default.
- The benchmark stores opaque source references and approved minimal snapshots.
- No production credentials are available inside a sandbox.
- Sandboxes cannot create real business side effects.
- Logs, queues, and training data must not contain raw customer payloads.

## Implementation Baseline

- Go
- React and TypeScript
- PostgreSQL job table
- CEL-Go
- JSON Schema
- OpenTelemetry
- Docker Compose
- sandbox containers

The first useful implementation artifact is a Promptfoo-backed workflow-contract
slice, not a new generic evaluation runner.

## Current Stage

WorkflowBench now has one executable deterministic workflow-contract
validation. It is not yet a usable product or evidence that a live model follows
the workflow.

Next evidence-producing step:

Run the same three cases against a live model and review the modeled roles and
approval rules with an authorized business owner. A later validation may use a
sanitized real case, but raw customer or property data must not enter the public
repository.
