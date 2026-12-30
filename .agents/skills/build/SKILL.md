---
name: build
description: Build one planned ticket, given its reference, through to a published PR that was reviewed locally.
disable-model-invocation: true
icon: hammer
color: green
---

Build one planned **ticket**, from its reference to a published PR waiting for review, and report to whoever started you: the caller, or the user in a chat.

Read the workspace's `AGENTS.md` first, and the `AGENTS.md` and skills of every repo you change. The workspace names the ticket tracker and its ticket states, the git host and its commands, the identity you post under, the marker every agent comment starts with, the worktree rules, and repo-specific setup.

## 1. Take the ticket

Fetch the ticket. Its plan is your spec. Move the ticket to the workspace's in-progress state.

## 2. Implement

Work in a worktree per the workspace rules, on the ticket's branch. Planning may already have pushed glossary and ADR commits, and a C4 proposal, to it; continue on top of them.

Call the Skill tool with `implement` for this ticket, once. While it runs, and for every later fix:

- **Seams:** the seams under the ticket's **Tested at** are the pre-agreed ones. You may add a lower seam for a hard edge case; list it in the report.
- **Real caller:** exercise the operation that actually enforces the behaviour through a real caller. If the agreed checks bypass it, add a check there or flag the gap.
- **Your decisions:** a decision inside the plan's intent is yours. Make it and keep it for the report.
- **Back to Plan:** stop when the work needs a change of scope, a contract or an agreed decision, including dropping or replacing a seam the ticket names, or when evidence contradicts one. Report the conflict and its consequences; the ticket goes back to `plan` with its branch.
- **The user's decisions:** any other choice only the user can make, such as one about stored data or behaviour that differs from the plan, goes to the user in a chat, or into the report as an open question. Build what doesn't depend on it, and stop when nothing is left.

Done when every acceptance criterion and every builder check under **Verification** passes on the committed head.

## 3. Open the draft

If the plan names a C4 proposal, apply it with `c4`, adjusted to what was built, and commit it, so the review sees the diagrams.

Record each deviation the user approved in the ticket, and flag affected dependencies and rollout order. One still waiting for approval is an open question and keeps the PR in draft. Then push, write the PR description with `pr`, link the ticket and open the PR as a **draft**. Leave the draft's CI alone: CI and the review bots run once the PR is published, and your local checks stand in for them until then. Done when the draft links the ticket and its description covers every deviation.

## 4. Review

Call the Skill tool with `pr-review` on the draft, once, and act on what it returns:

- **Back to Plan:** leave the PR in draft and report.
- **Open questions**, because you run as a subagent: leave the PR in draft and report them, with the list of fixes.
- **Fixes:** call the Skill tool with `implement` once more, with the whole list as its spec. This time its `code-review` covers only the fixes, instead of all commits of this session: the fixed point is the head that `pr-review` reviewed. Where a fix changes the design, update the PR's C4 diagrams too.
- **Nothing to fix:** go on.

Done when every fix is committed and every other finding is in the report with its reason.

## 5. Check

Run the repo's prescribed pre-PR checks or, if none, its full build and test suite. Compare warnings with the same checks on the base; treat a new warning as a failure, and flag an unavailable baseline. After a fix, run the checks again. Done when every check passes on the committed head.

## 6. Publish

Push, update the PR description to what was built, and record any deviation approved since the draft in the ticket. Fetch the target and source branches again:

- **Target moved** since the review: where the new commits touch something this PR relies on, or the reverse, merge the target in and repeat step 5.
- **Source moved** by someone else: leave the PR in draft and report.

Publish the PR and move the ticket to the workspace's in-review state. From here CI, its `pr-review`, bots and comments belong to `pr-sweep`. Report without waiting for them.

## Rules

- Start every comment you post with the workspace's marker.
- Push only to the ticket's branch.
- Never vote on, complete, merge or set auto-complete on a PR: those are the reviewers' and the user's.
- Run a long check in the shell tool's background mode and await it. Judge a background job by its process, not its log.
- Paste every number in the PR description and the report (commits, tests, findings) from a command run on the final head after the last push: `git rev-list --count <target>..HEAD`, the test runner's summary line. Where wording can do without a number, pick wording that can't go stale.
- When a write to the remote (opening the PR, updating its description, posting a comment) is blocked or fails, read the remote's state before retrying: a write reported as rejected has been seen to run anyway.
- Evidence from another repo comes from its freshly fetched remote head, and names that commit. When the fetch fails, that repo's evidence is missing: say so in the report, rather than reading a stale checkout.
- When the same check still fails after three fixes, stop and report **blocked** with what you tried, rather than grind on.
- When you're told to stop, your next action is the report: commit, push and queue nothing more, end every process you started, and name each branch's head as the remote has it.

## Report

- **PRs:** link and head commit of each.
- **Tests:** what ran locally and the result.
- **Review:** what `pr-review` found: fixed, accepted by the user, or dismissed with the reason.
- **Decisions:** each one you made, with its reason.
- **Open questions:** multiple choice, recommended option first.
- **Friction:** workarounds, retries, steps that failed.
