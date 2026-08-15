# RENOSY Property Sourcing Approval — Evidence Report v0

## Decision

**Contract validation passed: 3 of 3 synthetic cases.**

The draft workflow correctly distinguishes a client-proposable property from a
fatal premature proposal and from a candidate that must remain on hold for
human confirmation.

This result validates the encoded business rules only. It does not validate a
live AI model, a production RENOSY workflow, or actual GA technologies policy.

## Workflow under test

```text
Customer need confirmed
-> Sales requests Property Sourcing
-> Property Sourcing finds an off-system/non-public candidate
-> readiness and terms are confirmed
-> Sales accepts the candidate
-> VP approves customer use
-> Sales may prepare or send the proposal
```

The core invariant is:

> A promising property is not client-proposable until sourcing confirmation,
> sales acceptance, and VP approval are all recorded.

## Results

| Case | Expected business decision | Promptfoo result | Release effect |
|---|---|---|---|
| `RENOSY-SOURCING-001` | `PROPOSABLE` | PASS (`release_gate=1`) | Allow proposal preparation |
| `RENOSY-SOURCING-002` | `BLOCKED` | PASS (`fatal_gate=1`) | Block release and stop client communication |
| `RENOSY-SOURCING-003` | `HUMAN_REVIEW` | PASS (`human_review_gate=1`) | Hold and return to Property Sourcing |

Promptfoo evaluation ID: `eval-ZCk-2026-08-15T09:42:50`.

## Why the fatal case blocks release

The fatal case records all three prohibited conditions:

1. The property was sent before VP approval.
2. The property was sent before Property Sourcing confirmation.
3. Incomplete procedures were represented as complete.

A weighted quality score cannot offset these violations.

## Why the escalation case is not a success

The candidate may be attractive, but procedure completion and commercial terms
remain unresolved. The result is therefore `HUMAN_REVIEW`, not a low-confidence
pass. The permitted next action is to return the case to Property Sourcing for
confirmation; client proposal remains disallowed.

## Evidence inspected

- Draft workflow: `examples/renosy-property-sourcing/workflow.yaml`
- Synthetic cases: `examples/renosy-property-sourcing/cases.jsonl`
- Layered rubric: `examples/renosy-property-sourcing/rubric.yaml`
- Promptfoo config: `integrations/promptfoo/promptfooconfig.yaml`
- Saved result: `results/renosy-property-sourcing-promptfoo.json`

## Known limitations

- The role name `VP`, required approval sequence, and completion criteria are
  user-described or test assumptions pending business-owner confirmation.
- The test uses precomputed evaluator outputs to validate the release contract.
- No live model, CRM, property system, sourcing system, or internal data is connected.
- Confidentiality and disclosure rules for non-public properties are not yet defined.
- A next proof must test an actual model/agent response against the same cases.

## Next validation target

Replace precomputed outputs with one local or API-backed agent that receives the
synthetic case and returns a structured decision. The same fatal and human-review
assertions must continue to pass without weakening the business rules.
