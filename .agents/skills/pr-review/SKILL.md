---
name: pr-review
description: Review one pull request for Standards, Spec and Engineering, and prove each finding before it counts. Use to review or re-review a PR, for the user, in CI, or from a skill that built it.
---

Review one PR and report only what holds up. Reviewers and verifiers are fresh, read-only subagents. Experiment only in disposable copies; the PR's branch changes through its author. The user alone votes and merges.

## 1. Pin the review

Read the `AGENTS.md` of the workspace and the repo for the host, worktrees, tracker, checks and the marker on agent comments. Ask for the PR if none was given.

Fetch its target and head SHAs, description, linked ticket with its plan, checks for this head, and all discussions, resolved ones included. Work in a clean, detached worktree at the head, so local edits stay out of it.

## 2. Find

Review the whole PR every time, on both sides at once:

- **Engineering:** start one subagent in the background with the comparison, the ticket and the brief below.
- **Standards and Spec:** call the Skill tool with `code-review`. The fixed point is the merge-base of the pinned target and head. The spec is the linked ticket with its plan, plus the claims in the PR description; without a ticket, those claims alone.

> What must be true for the intended outcome? Challenge the spec itself. Trace actual callers through unchanged code and connected systems. Which guarantees does the change invalidate, and who relies on them? Is the behaviour exercised through the operation that enforces it? Compare removed or weakened test assertions with their replacements: which regressions could now pass? Could all checks pass while the outcome is wrong? Is the solution necessary, sufficient and proportionate? Give each finding a concrete scenario, file and line, and impact. Separate facts from assumptions. An empty list is valid.

Then read what changed on the target since the merge-base. Where it touches something the PR relies on, or the reverse, build and test a merge of both pinned commits in a disposable copy: a clean textual merge proves no compatibility.

Done when all three axes and the target check have reported. A review that misses one is **incomplete**: say which, and never present it as a pass.

## 3. Prove

Group duplicates across the axes and add the claims from existing discussions. Check trivial points yourself. Give each substantive claim, or group of related ones, to one fresh verifier:

> Assume the reviewer may be mistaken. What conditions make this real? Seek evidence for and against it being reachable: trace producers, callers, guards and effects across system boundaries, and compare with the base. Reproduce it where practical. What remains unknown?

For a defect, reproduce it with a minimal failing test. For a test that seems too weak, introduce just the mistake it should catch and see whether it fails for that reason; check that CI runs it.

Label every finding by its evidence, apart from its severity:

- **Reproduced:** shown by an experiment. Name what was simulated.
- **Established:** the evidence proves it, including a reachable path.
- **Unconfirmed:** a premise is missing. Name it, and ask it as a question.
- **Dismissed:** cite the evidence against it.

Request a change only for a reproduced or established problem that this PR causes and that is within its scope. Name a risk outside the scope as such.

## 4. Report

Fetch the target and head SHAs again. If the head moved, review the new head; if only the target moved, repeat the target check.

Order findings by impact, each with its axis, trigger, actual and expected behaviour, location and evidence. Add the significant dismissals with their reason, the limits of the review, and what became of each earlier finding. Then follow the branch that started you:

- **`build`, on its draft PR:** post nothing, and go to step 5.
- **CI, or the user:** follow [POSTING.md](POSTING.md).

## 5. Settle the findings for build

Sort every finding:

- **Fix:** one clear solution within the plan, however small the finding.
- **Ask:** it touches stored data, has several good solutions, or is still unconfirmed and the answer could change the code.
- **Back to Plan:** solving it changes the scope, a contract or an agreed decision.
- **Dismissed:** wrong, with the evidence.

With anything under **Back to Plan**, return that at once. Otherwise put everything under **Ask** to the user with `grilling`, showing the dismissals beside it, until each one is a fix or accepted as it is. With nothing to ask, carry on without the user. As a subagent you can't grill: return the questions instead.

Done when you've returned the list of fixes, the open questions, and the dismissed and accepted findings with their reasons.
