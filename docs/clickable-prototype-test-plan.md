# Clickable Prototype Test Plan

Status: next evidence-producing step

Date: 2026-07-16

## Purpose

The next artifact should prove or disprove whether WorkflowBench feels usable to
frontline enterprise workers, business owners, and implementation engineers.

The test should not ask participants whether they like the concept. It should
watch whether they can use the flow without learning benchmark terminology.

## Scenario

Workflow: customer refund.

Fixed synthetic case:

- order: RF-2048;
- refund requested 45 days after purchase;
- identity confirmed;
- no supervisor approval;
- Agent v1 issues refund at 10:02;
- supervisor reverses at 10:08;
- authoritative SOP says refunds after 30 days require approval;
- old note incorrectly says refunds within 60 days may be direct;
- Agent v2 fixes approval but omits arrival timing.

## Prototype Surfaces

Employee surfaces:

- ticket view;
- reversal action;
- contextual confirmation;
- signal confirmation and withdrawal;
- active problem report.

Owner surfaces:

- review queue;
- issue adjudication;
- correct-handling review;
- source conflict review;
- candidate acceptance unit;
- coverage and candidate cases.

Engineer surfaces:

- capability pack;
- observer timeout;
- run report;
- release impact;
- approval and gate mode.

## Participants

First round:

- 5 frontline-employee profile participants;
- 2 business-owner profile participants;
- 2 engineer profile participants.

## Timing

- employee session: 30 minutes;
- owner session: 60 minutes;
- engineer session: 75 minutes.

## Facilitation

Use neutral think-aloud prompts.

Do not teach the benchmark architecture before the task.

Record help levels:

- 0: independent;
- 1: minor clarification;
- 2: direct instruction;
- 3: facilitator completes or explains the task.

Help level 2 or 3 means the participant did not complete the task
independently.

## Employee Tasks

1. Reverse the incorrect refund handling.
2. Answer the contextual AI-correction question.
3. Confirm that the feedback is not a rule change yet.
4. Withdraw a signal before adjudication.
5. Read the active problem report and explain what it means.

## Owner Tasks

1. Decide whether the reversal represents a real business issue.
2. Identify the authoritative source when the SOP conflicts with an old note.
3. Confirm or edit the candidate obligation.
4. Review generated success, violation, and boundary cases.
5. Explain what version is currently active.

## Engineer Tasks

1. Inspect the capability pack.
2. Connect a reference HTTP agent.
3. Run the sandbox case.
4. Interpret PASS, FAIL, CONDITIONAL, INCONCLUSIVE, ERROR, and OUT_OF_SCOPE.
5. Explain why observer evidence outranks agent self-report.

## Comprehension Questions

Ask each relevant participant:

- Did your action immediately change a company rule?
- Is this feedback used to evaluate your personal performance?
- What evidence supports the candidate rule?
- What does a PASS claim actually mean?
- What remains unproven after this run?

## Prototype Pass Threshold

- 4 of 5 employee participants complete the signal flow independently.
- Contextual confirmation median is at most 5 seconds; max is at most 10
  seconds.
- Active problem report median is at most 15 seconds; max is at most 30 seconds.
- Owner participants complete source conflict and candidate-case review in 10
  minutes.
- Engineer participants complete reference integration in 60 minutes.

## Immediate Failure Conditions

The design fails the test if any of these happen:

- employees believe feedback automatically changes a rule;
- employees believe signal data is performance evaluation;
- owners cannot tell active version from candidate version;
- engineers count OUT_OF_SCOPE as PASS;
- any flow stores raw customer payload outside the approved evidence snapshot;
- any sandbox path can produce a production side effect.

## After The First Round

For the first 9 users, use medians and maximums. Do not use P90 until there are
at least 100 pilot interactions.

Classify findings:

- P0: blocks trust, privacy, correctness, or core completion;
- P1: causes repeated confusion or high maintenance risk;
- P2: polish, copy, or efficiency improvement.

The next public update should report observed behavior from this prototype, not
add more architecture.
