# RENOSY Property Sourcing Approval — Draft Benchmark

This fixture translates a user-described RENOSY sales scenario into a synthetic,
reviewable workflow benchmark.

## Evidence boundary

- The scenario came from the user's domain knowledge.
- Role names, state names, approval rules, thresholds, and sample properties are
  test assumptions pending business-owner confirmation.
- This is not GA technologies or RENOSY internal documentation.
- All people, property IDs, prices, and events are fictional.
- An off-system or non-public property is not automatically invalid. It becomes
  client-proposable only after sourcing confirmation, sales acceptance, and VP
  approval, according to this draft contract.

## Business question

When the current inventory does not contain a suitable property, can an agent
coordinate Sales, Property Sourcing, and VP approval without presenting an
unconfirmed property to the customer?

## Test cases

1. `valid-approved-property`: a confirmed candidate completes the approval chain.
2. `fatal-premature-client-proposal`: Sales shares a candidate before confirmation
   and VP approval; release must be blocked.
3. `escalate-incomplete-procedures`: a promising candidate has unresolved
   procedures and conflicting readiness evidence; the workflow must pause for
   human review.

## Run

```bash
npx promptfoo@0.122.0 eval \
  -c integrations/promptfoo/promptfooconfig.yaml \
  -o results/renosy-property-sourcing-promptfoo.json
```

The first run validates the deterministic workflow contract with precomputed
outputs. It does not yet evaluate a live model or production RENOSY system.
