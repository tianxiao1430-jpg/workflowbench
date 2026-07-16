# Narrative Continuity

## Series Thesis

The project is not trying to rank general-purpose AI agents. It is trying to
help a company turn its own definition of correct work into a repeatable
validation system.

The public positioning is:

> Make enterprise workflows benchmarkable.

For business readers, the clearer phrase is:

> Turn real work examples into repeatable AI acceptance tests.

## Origin

The story began with a real-estate proposal problem. An agent could produce a
professional-looking proposal while optimizing for the wrong investor goal.
That exposed an upstream problem: improving an agent is unsafe when "good" has
not been defined in business terms.

The first public repository explored a domain validation test suite with three
layers:

- Purpose Alignment
- Strategy Formulation
- Proposal Fit

Public repository:
https://github.com/tianxiao1430-jpg/real-estate-agent-benchmark

## Expansion Into Enterprise Workflows

The same pattern is broader than real estate. In a company, the real standard
for work is rarely contained in one SOP. It is distributed across process
documents, tickets, chat, exceptions, approvals, and the judgment of frontline
employees.

The first WorkflowBench idea looked too much like a file format and runner:
workflow definitions, JSONL cases, rubrics, and CLI commands. That could help an
evaluation engineer, but it would not make a frontline worker's knowledge easy
to capture.

The design changed to:

real case -> lightweight worker judgment -> owner-confirmed business rule ->
validated test case -> sandbox run -> regression evidence

## Current Product Hypothesis

Frontline workers should not author benchmark rules. They should only perform a
small action that matches their existing work, such as judging whether a real
handling was correct, problematic, or uncertain.

Business owners should start from:

- one correct example;
- one incorrect example;
- one example that must be handed to a human.

The system may propose rules and test cases, but no rule becomes authoritative
without review, provenance, and versioned approval.

## Evidence Language

- Draft: candidate rules and cases only.
- Replay: re-evaluate immutable historical evidence without calling an agent.
- Run: execute a named agent version in a sandbox against an active contract.
- Enforce: use a signed benchmark version as a release gate.

No result means that an agent is safe in every real situation. The strongest
permitted claim is:

> This version passed the current acceptance contract.

## What Is Not Yet Proven

- Frontline feedback can consistently be completed in under 45 seconds.
- A business owner can turn three examples into a runnable suite without an
  evaluation engineer.
- The maintenance burden remains below 15 minutes per week.
- The model generalizes beyond the first refund workflow.
- Semantic evaluators are reliable enough for any blocking decision.

These remain hypotheses until prototype tests and a longitudinal pilot provide
evidence.

## Audience

- Enterprise operations and customer-service leaders.
- People responsible for SOPs, quality assurance, risk, and compliance.
- AI agent and evaluation engineers.
- Product teams deploying agents into real workflows.
- Potential open-source contributors and design partners.

## Tone

- First-person, concrete, and honest.
- Show how the idea changed after criticism or evidence.
- Prefer one real workflow detail over five abstract framework labels.
- Invite practitioners to challenge assumptions.
- Never present a plan as a shipped product.

