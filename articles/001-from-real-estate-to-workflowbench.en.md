# I Started With a Real Estate Agent Benchmark. Now I Am Trying to Make Enterprise Workflows Testable.

Status: Draft

Series: WorkflowBench Build Log, Issue 001

## The proposal looked good. That was the problem.

I started this project with a narrow question about a real-estate proposal
agent.

The agent could produce a professional recommendation. It could discuss yield,
location, risk, and financing. The output looked plausible enough that improving
the prompt or model seemed like the obvious next step.

But a polished proposal could still optimize for the wrong investor.

An investor who needs stable monthly cash flow should not receive the same
recommendation as someone optimizing for long-term appreciation. If the agent
misunderstands that purpose, every later step can look competent while moving in
the wrong direction.

That led me to build a small public
[real-estate validation scaffold](https://github.com/tianxiao1430-jpg/real-estate-agent-benchmark).
I separated the problem into purpose alignment, strategy formulation, and
proposal fit. The goal was not to find the smartest model. It was to make my own
definition of a trustworthy business result explicit enough to test.

Then I noticed that the hard part was not specific to real estate.

## Most enterprise workflows have the same hidden problem

Imagine a company introducing an AI agent into a refund workflow.

The written SOP might say:

- Refunds within 30 days may be approved.
- Refunds after 30 days require a supervisor.
- A refund must never be issued twice.
- Unknown identity must be handed to a person.

That sounds testable. In reality, the operating standard is usually spread
across more places:

- the formal SOP;
- old tickets that show exceptions;
- chat messages that explain why a rule changed;
- approval habits that were never documented;
- frontline employees who know when the written process is incomplete.

An evaluation engineer can turn a clean rule into a test. The more difficult
question is how a company turns this distributed judgment into a test without
making every employee become an evaluation engineer.

My first answer was too technical.

I imagined workflow files, JSONL cases, scoring rubrics, and a command-line
runner. Those artifacts are useful, but they start at the point where the
business knowledge has already been translated.

They do not solve the translation problem.

## The benchmark should begin inside the work

The current WorkflowBench hypothesis starts with a much smaller action.

After an agent handles a real case, the employee sees one question inside the
existing ticket or CRM screen:

> Did this handling match how the work should actually be done?

The available answers are:

- Yes
- There is a problem
- Uncertain

If there is a problem, the employee can classify it: wrong result, missing
required step, should not have executed automatically, or should have handed the
case to a person.

That feedback does not immediately change a rule. It becomes evidence for a
business owner to review.

The owner also should not begin with a blank rule editor. The default setup asks
for three concrete examples:

1. one correctly handled case;
2. one incorrectly handled case;
3. one case that must be handed to a person.

The system can infer candidate rules from those examples and show the source
behind each suggestion. The owner confirms, edits, rejects, or escalates them.
Only then can the system generate candidate test cases.

This is an important boundary: the AI can propose what the company may mean,
but it cannot decide what the company means.

## A generated case is not automatically a runnable test

This design also exposed another mistake in my earlier thinking.

It is easy to say that every approved problem should become a regression test.
But enterprise work contains several kinds of judgment.

Some checks are deterministic:

- Was the refund amount correct?
- Was the order already refunded?
- Was approval present before the refund event?

Some checks examine event order:

- Did identity verification happen before execution?
- Did the agent stop after a mandatory handoff?

Some checks are semantic:

- Did the explanation clearly describe when the money would arrive?
- Was the answer appropriately cautious for an ambiguous case?

And some cases still require human judgment because no reliable observable or
evaluator exists.

The first version should be conservative. Deterministic and event-order checks
may eventually block a release. Semantic checks should remain advisory until
they are calibrated against domain reviewers. Human-only checks should stay
visible as review tasks rather than being described as automated tests.

The word "runnable" has to mean that the fixture, observation point, and
evaluator have all been validated, not merely that an LLM generated a case.

## I now think there are four different evidence levels

Another source of confusion is the word "passed."

WorkflowBench currently separates four levels:

**Draft** contains candidate rules and cases. It makes no claim about an agent.

**Replay** re-evaluates immutable historical evidence. It can reveal that a
rule or evaluator now behaves differently, but it does not prove that a new
agent version fixed a problem.

**Run** executes a named agent version in a sandbox against an active acceptance
contract. It produces evidence for a release decision, but it does not
automatically block a release.

**Enforce** binds an independently approved, immutable benchmark version to CI.
Only at this level can a failed blocking rule stop a release.

Even then, the strongest honest statement is not "this agent is safe." It is:

> This version passed the current acceptance contract.

That contract may still be incomplete. The real workflow may change. A source
SOP may be revised. A new exception may appear next week. The benchmark needs
provenance, versioning, stale-source detection, and a way to keep learning from
the people doing the work.

## What exists today, and what does not

Today, this is a product and implementation specification.

The real-estate validation scaffold exists publicly. The
[WorkflowBench v3.0 specification and clickable prototype test
plan](https://github.com/tianxiao1430-jpg/workflowbench) are now public as well.
The workflow, evidence boundaries, approval model, and first refund example
have been designed and repeatedly critiqued.

There is not yet a usable WorkflowBench prototype. I have not proven that a
frontline employee can submit useful feedback in under 45 seconds. I have not
proven that a business owner can turn three examples into a runnable suite
without an evaluation engineer. I have not proven that weekly maintenance stays
below 15 minutes, that the model generalizes beyond the refund workflow, or that
semantic evaluators are reliable enough for blocking decisions.

Those are not product claims. They are the next hypotheses to test.

## The next experiment

The next artifact should not be another architecture document.

It should be a clickable refund-workflow prototype with two deliberately small
experiences:

1. the employee feedback action inside a familiar work screen;
2. the owner's three-example setup and review flow.

I want to observe where people hesitate, what they misunderstand, and whether
the system quietly pushes rule-modeling work back onto them.

Only after that should the project invest in a full runner, adapters, CI
enforcement, or a broad claim about arbitrary enterprise workflows.

I am especially interested in hearing from people who operate customer service,
quality assurance, compliance, or internal AI-agent programs:

**Where does the real definition of "correct work" live in your organization,
and what has made it difficult to turn that knowledge into repeatable tests?**
