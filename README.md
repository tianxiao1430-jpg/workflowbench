# WorkflowBench

Make enterprise workflows benchmarkable.

WorkflowBench is an open-source product and implementation baseline for turning
real enterprise work into repeatable AI acceptance tests.

The project is not a generic agent leaderboard. It is a way for a company to
capture its own definition of correct work from SOPs, tickets, real examples,
worker corrections, owner review, and sandboxed regression runs.

## Current Status

This repository contains the public build log, v3.0 product spec, and the first
executable synthetic workflow-contract validation. It is not production
software yet.

What exists:

- a concrete WorkflowBench v3.0 specification;
- a synthetic property-sourcing approval workflow covering Sales, Property
  Sourcing, and VP approval;
- three Promptfoo-backed contract cases: approved, fatal premature proposal,
  and human review;
- a saved deterministic result in which all three encoded release gates pass;
- evidence boundaries: Draft, Replay, Run, and Enforce;
- acceptance result semantics: PASS, CONDITIONAL, FAIL, INCONCLUSIVE, ERROR,
  and OUT_OF_SCOPE;
- lifecycle rules for worker signals, business-owner review, immutable
  contract versions, releases, runs, reports, and gates;
- a first clickable-prototype test plan;
- the first build-log article in English and Chinese.

What remains unproven:

- whether a live model obeys the same release gates;
- whether a business owner confirms the draft roles, states, and approval rules;
- whether frontline workers can submit useful feedback in a few seconds;
- whether business owners can maintain tests without evaluation engineers;
- whether the maintenance burden stays low over several weeks;
- whether semantic evaluators can ever be trusted for blocking release gates.

## Start Here

- [WorkflowBench v3.0 Spec](docs/workflowbench-v3.0-spec.md)
- [Clickable Prototype Test Plan](docs/clickable-prototype-test-plan.md)
- [Product State](context/product-state.md)
- [Narrative Continuity](context/narrative.md)
- [Synthetic Property-Sourcing Benchmark](examples/renosy-property-sourcing/README.md)
- [Business Evidence Report](reports/renosy-property-sourcing-report.md)
- [Issue 001 English Draft](articles/001-from-real-estate-to-workflowbench.en.md)
- [Issue 001 Chinese Draft](articles/001-from-real-estate-to-workflowbench.zh.md)

## Core Idea

The benchmark should begin inside real work:

```text
real case
-> lightweight worker signal
-> owner-confirmed business rule
-> validated case
-> sandbox run
-> regression evidence
```

Frontline workers should not write rules. They should only make small judgments
that fit the work they already do, such as reversing an incorrect agent action
or confirming that a handling was wrong.

Business owners should not start from a blank evaluator editor. They should
start from three examples:

- one correctly handled case;
- one incorrectly handled case;
- one case that must be handed to a human.

The system may propose rules and cases, but no rule becomes authoritative
without provenance, review, versioning, and explicit activation.

## Repository Layout

- `docs/`: public product and implementation specs.
- `context/`: stable narrative and current product decisions.
- `articles/`: canonical long-form drafts in English and Chinese.
- `examples/`: synthetic workflow, cases, rubric, and assertions.
- `integrations/`: Promptfoo execution configurations.
- `results/`: saved machine-readable evaluation evidence.
- `reports/`: business-readable release decisions and limitations.

## Current Validation

The current repository contains one executable contract-validation slice:

```text
synthetic property criteria
-> Property Sourcing confirmation
-> Sales acceptance
-> VP approval
-> client-proposable decision
```

Promptfoo 0.122.0 ran three precomputed contract outputs against the encoded
release assertions: 3 passed, 0 failed, 0 errors. This proves that the draft
contract is executable. It does not prove live-model behavior or represent GA
technologies / RENOSY internal policy.

The next validation step is to run the same cases against a live model without
weakening the fatal or human-review gates.

## Public Claim Boundary

The strongest current claim is:

> WorkflowBench can encode and execute one synthetic property-sourcing approval
> contract through Promptfoo with explicit fatal and human-review semantics.

It is not yet a proven product. The contract is still pending business-owner
confirmation, and no live-model result is included.
