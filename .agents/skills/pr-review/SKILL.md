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

- **First review:** review the merge-base of target and head through head.
- **Follow-up:** review the delta from the last reviewed head to this one, with the full PR for context. Recheck every finding in the record and review threads against the code, replies and relevant experiments, even on resolved threads or without new commits. Classify each as fixed, partially fixed, still present, intentionally unchanged or previously mistaken. Identify new findings separately.
- **Fall back to a full review** if the baseline is missing, history was rewritten, the target changed in a way that invalidates the comparison or scope changed materially. Still revisit prior threads.

Proceed when the comparison resolves and the review scope is explicit. An empty delta needs only follow-up checks.

## 2. Discover candidates

For a non-empty comparison, run the repo's `code-review` skill (otherwise `../code-review/SKILL.md`) and an independent Engineering reviewer in parallel. Supply the pinned comparison, repo and same spec to all three axes, without each other's conclusions. The spec is the linked requirements plus explicit PR claims. Without a ticket, pass those claims as the spec. If neither exists, ask the user and label any unassessed scope.

- **Standards and Spec:** use `code-review`'s two fresh reviewers and keep their reports separate.
- **Engineering:** ask a fresh reviewer:

> You're responsible for maintaining this change in production. What would have to be true for it to work correctly, and where could those assumptions break down? Trace changed behaviour through the codebase and connected systems. Is the solution necessary, sufficient and proportionate? What could go wrong that the checks or other reviewers might miss?
>
> For each finding give a concrete scenario, resulting behaviour, impact and file/line evidence. Separate observed facts from assumptions. An empty list is valid.

Keep the separate reports as internal inputs. Treat findings, including existing bot comments, as hypotheses. Keep the source axes when grouping duplicates.

## 3. Challenge and prove

Give each substantive candidate or closely related group to a fresh verifier. Check trivial points directly. Ask:

> Assume the reviewer may be mistaken. What would have to be true for this finding to be a real problem? Establish whether those conditions can occur. Seek evidence both for and against it. Trace actual callers, guards and effects, including other systems where relevant. Compare with the target. Where practical, reproduce it. What remains unknown?

For claims about test effectiveness, identify the mistake the test should catch. Where practical, introduce just that mistake in isolation, check whether the test fails for the expected reason, then restore and rerun. Verify the PR pipeline actually runs the test. Record what ran, what failed and what couldn't be checked.

Classify the actual claim separately from its severity. If a simulation proves only part of a claim, record that limit and assess production reachability separately:

- **Reproduced:** demonstrated experimentally. State what was simulated; injecting an event doesn't prove a real producer sends it.
- **Established:** a complete, reachable path in the code supports the claim.
- **Unconfirmed:** a necessary assumption remains unverified. Ask a question, not for a fix.
- **Dismissed:** contradicted by evidence or outside the agreed scope.

Only request changes for reproduced or established findings attributable to the PR. For a behavioural defect, explain the trigger, actual behaviour, impact and expected outcome. Where practical, supply a minimal regression test that fails for the expected reason on the reviewed head. Try a temporary fix to confirm it goes green, even if you'll share only the test. State exactly what you verified.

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

Re-fetch the head, PR state and affected threads before writing. If the head changed, return to step 1 and renew approval. If a discussion changed, reconcile it and reconfirm affected actions. Stop on a closed PR. Anchor inline comments to the reviewed lines.

Read back each action from the host. Match the author, full text (including code), file and range or parent thread, and any approved status change. Record the returned IDs by finding. After partial success or an ambiguous error, reconcile against the host before retrying only confirmed missing actions. If uncertain, stop and report the discrepancy. Report verified counts, links and outstanding actions.

## 6. Remember locally

At the end of verification and after decisions or posting, update `_reviews/<repo>-<pr>.md` in the workspace's private, ignored storage outside the reviewed checkout. If unavailable, use private agent storage or report that no record was saved. Qualify colliding names with host and owner.

Record the canonical PR URL, date, target and reviewed head SHAs, concise findings with evidence and thread IDs, significant dismissals and reasons, experiments and results, user decisions and pending actions. Keep prior revisions distinguishable. The host owns discussion text and live status. Never carry posting approval over to a new revision.
