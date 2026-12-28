---
name: build
description: Build one planned ticket, given its reference, through to a published PR that passed its local review.
disable-model-invocation: true
icon: hammer
color: green
---

Build one planned **ticket**, from its reference to a published PR waiting for review, and report to whoever started you: the caller, or the user in a chat.

Read the workspace's `AGENTS.md` first, and the `AGENTS.md` and skills of every repo you change. The workspace names the ticket tracker and its ticket states, the git host and its commands, the identity you post under, the marker every agent comment starts with, the worktree rules, and repo-specific setup.

## 1. Take the ticket

Fetch the ticket. Its plan is your spec. Move the ticket to the workspace's in-progress state.

## 2. Build

Work in a worktree per the workspace rules, on the ticket's branch. Planning may already have pushed glossary and ADR commits to it; continue on top of them.

Before you change behaviour, call the Skill tool with `tdd`. Run typechecking and single test files regularly as you go; the full suite waits for step 3. The seams under the ticket's **Tested at** are the pre-agreed seams; you may add a lower seam for a hard edge case, and list it in the report. A decision inside the plan's intent is yours: make it and keep it for the report. A decision only the user can make (a contract, stored data, the ticket's scope, dropping or replacing a seam the ticket names) goes to the report as an open question, or, run in a chat, to the user directly; build what doesn't depend on it, and stop when nothing is left.

Exercise the operation that actually enforces the behaviour through a real caller. If the agreed checks bypass it, add a check there or flag the gap. If evidence contradicts a settled decision, surface the conflict and its consequences for the user before proceeding on that premise.

Push and open the PR as a **draft** as soon as you have a commit, so progress is visible and linked to the ticket. Leave the draft's CI alone: CI and the review bots run once the PR is published, and your local checks stand in for them until then.

Proceed when every acceptance criterion and builder check passes; report blocking questions otherwise.

## 3. Check

Run the repo's prescribed pre-PR checks or, if none, its full build and test suite. Preserve diagnostics even on success. Compare warnings with the same checks on the base; treat new warnings as findings and flag an unavailable baseline. Done when every check passes on the committed head.

## 4. Review

Write the PR description with `pr` and link the ticket. Count every review attempt, including interrupted runs and resets. If a fix or another review is needed after round three, stop and escalate. Apply this gate before publishing:

1. Reconcile approved behaviour deviations with the ticket and PR description. Flag affected dependencies and rollout order. Escalate missing approval or blocked updates.
2. Run [code-review](../code-review/SKILL.md) on the tested commit with target SHA, ticket, PR description, commit messages, diagnostics and prior review records. Use this sibling explicitly; stop on a mandatory conflicting repo copy. Save each §6 record with the round number and dispositions for follow-ups.
3. Close each substantive finding only with a verified fix, evidence disproving it or explicit user acceptance or deferral. Escalate unresolved claims. For fixes, commit, repeat §3's checks, push only if still a draft and repeat the gate with updated claims.
4. Require a complete review of the tested candidate, resolved integration and all substantive findings accounted for.

## 5. Publish

Refresh both remote refs immediately before publishing. If either differs from the passing record, leave the PR in draft and return to §4 within the same round limit. Otherwise publish and move the ticket to the workspace's in-review state. From publish on, CI, bots and comments belong to `pr-sweep`. Report without waiting for them.

## Rules

- Start every comment you post with the workspace's marker.
- Push only to the ticket's branch.
- Never vote on, complete, merge or set auto-complete on a PR: those are the reviewers' and the user's.
- Run a long check in the shell tool's background mode and await it. Judge a background job by its process, not its log.
- Paste every number in the PR description and the report (commits, tests, findings) from a command run on the final head after the last push: `git rev-list --count <target>..HEAD`, the test runner's summary line. Where wording can do without a number, pick wording that can't go stale.
- When a write to the remote (opening the PR, updating its description, posting a comment) is blocked or fails, read the remote's state before retrying: a write reported as rejected has been seen to run anyway.
- Evidence from another repo comes from its freshly fetched remote head, and names that commit. When the fetch fails, that repo's evidence is missing: say so in the report, rather than reading a stale checkout.
- When the same check still fails after three fixes, or the work needs a design decision the ticket doesn't make, stop and report **blocked** with what you tried, rather than grind on.
- When you're told to stop, your next action is the report: commit, push and queue nothing more, end every process you started, and name each branch's head as the remote has it.

## Report

- **PRs:** link and head commit of each.
- **Tests:** what ran locally and the result.
- **Review rounds:** each review record and what it fixed.
- **Decisions:** each one you made, with its reason.
- **Open questions:** multiple choice, recommended option first.
- **Friction:** workarounds, retries, steps that failed.
