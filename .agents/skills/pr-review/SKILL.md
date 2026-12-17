---
name: pr-review
description: Review or re-review a published pull request, verify findings and agree on exact comments before posting.
disable-model-invocation: true
---

Review one PR on the user's behalf. Keep the conversation and publishing here. Delegate investigation to fresh, read-only reviewers in the background where supported. Only experiment in disposable copies. Leave the author's branch untouched. The user alone votes and merges.

When the user authorizes further investigation or preparation, start it in that turn. Report work as underway only after it has started; if blocked, name the blocker.

## 1. Pin the review

Read the workspace and repo instructions for the host, worktrees, tracker, checks and posting conventions. Ask for the PR if missing. Fetch its target and head SHAs, description, linked requirements, all non-deleted discussions (including resolved ones) and checks for this revision. Distinguish a stale green build from one covering this head.

Use a clean, detached review worktree at the head. Read the local review record (step 6). Check its PR identity against the host.

## 2. Delegate the review

Run [code-review](../code-review/SKILL.md) once per review, including follow-ups without new commits. Use this sibling explicitly; if repo instructions require an older two-axis copy, surface the conflict and stop. Supply pinned refs, review history, discussions, checks and the linked requirements plus explicit PR claims as spec. Save its §6 record even for a partial run; if incomplete, report the gaps and stop.

Match its report to every prior finding: fixed, partially fixed, still present, intentionally unchanged or previously mistaken. Identify new findings separately.

## 3. Test exact suggestions

Verify the exact code the author will receive. Apply inline replacements together to a clean copy of the reviewed head, preserving any existing lines used as insertion anchors. Build and run relevant checks. Distinguish a regression test that intentionally fails on the reviewed head from suggestions that pass together. If you can't verify the code, offer prose instead. Discard only your own experiments.

## 4. Agree with the user

Wait for all relevant investigations. Report verified findings by severity, evidence, impact and location, noting significant dismissals and unresolved limits. Give a recommendation, not a vote. If there's nothing to post, record the review and stop.

Choose the least intrusive feedback that gives the author what they need:

1. **Question** for unclear intent. Stop there until answered. A question never warrants a contribution PR.
2. **Comment** when explanation and evidence suffice.
3. **Tested inline suggestions** for directly applicable changes. Prefer several non-overlapping suggestions, even across files, when practical to apply together.
4. **Copyable example** in a comment for code that doesn't fit inline, including a short new test file. Give its path and, for a failing test, the observed failure.
5. **Contribution PR** only as a last resort when reconstructing the change from comments would materially burden the author. Explain why the lighter options fall short. File count alone isn't a reason.

Use `grilling` to propose one decision per finding. A finding can need several threads when suggestions replace different ranges. Group them for approval, show both counts and flag suggestions that must be applied together. Show each file and range or existing thread, exact wording including the workspace marker, and complete tested code inline or via a local preview. Prefer replying to an existing discussion over starting a duplicate.

Let the user accept all, select individual actions, revise or decline. Wait for explicit approval of the final wording and actions. Approval of a review process is not approval to post. Approving a reply alone never authorizes reopening or resolving its thread.

For a contribution PR, separately show the diff, test results, proposed title, description and target (the author's source branch). Obtain explicit approval of the scope and target before pushing a separate branch from the reviewed head or opening the PR. Leave adoption to the author; offering a fix doesn't resolve the finding.

## 5. Publish only approved actions

Re-fetch the head, target, PR state and affected threads before writing. If either SHA changed, return to step 1 and renew approval. If a discussion changed, reconcile it and reconfirm affected actions. Stop on a closed PR. Anchor inline comments to the reviewed lines.

Read back each action from the host. Match the author, full text (including code), file and range or parent thread, and any approved status change. Record the returned IDs by finding. After partial success or an ambiguous error, reconcile against the host before retrying only confirmed missing actions. If uncertain, stop and report the discrepancy. Report verified counts, links and outstanding actions.

## 6. Remember locally

At the end of verification and after decisions or posting, update `_reviews/<repo>-<pr>.md` in the workspace's private, ignored storage outside the reviewed checkout. If unavailable, use private agent storage or report that no record was saved. Qualify colliding names with host and owner.

Keep each `code-review` record with the canonical PR URL, date, evidence and thread IDs, significant dismissals and reasons, experiments and results, user decisions and pending actions. Keep attempts distinguishable even at the same head. The host owns discussion text and live status. Never carry posting approval over to a new revision.
