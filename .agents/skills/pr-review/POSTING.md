# Posting a review

How a finished `pr-review` reaches the PR, in CI or for the user. Start every comment with the workspace's marker.

## In CI

Post without asking, on the user's PRs and on colleagues' alike:

- each reproduced or established problem within the PR's scope, as one inline comment on the reviewed line: trigger, impact, evidence and, when verified, the fix;
- each unconfirmed point whose answer could change the code, as a question.

Follow the marker with `pr-review:`, so that `pr-sweep` can tell a finding from an agent's reply. Where a discussion already covers the finding, open or resolved, leave it there. Post comments only: the review neither votes nor blocks. With nothing to post, or an incomplete review, say so in the job's output.

## For the user

### 1. Test exact suggestions

Verify the exact code the author will receive. Apply inline replacements together to a clean copy of the reviewed head, preserving any existing lines used as insertion anchors. Build and run relevant checks. Distinguish a regression test that intentionally fails on the reviewed head from suggestions that pass together. If you can't verify the code, offer prose instead.

### 2. Agree on the comments

Report the findings and give a recommendation, not a vote. If there's nothing to post, stop.

Choose the least intrusive feedback that gives the author what they need:

1. **Question** for unclear intent. Stop there until answered.
2. **Comment** when explanation and evidence suffice.
3. **Tested inline suggestions** for directly applicable changes. Prefer several non-overlapping suggestions, even across files, when practical to apply together.
4. **Copyable example** in a comment for code that doesn't fit inline, including a short new test file. Give its path and, for a failing test, the observed failure.
5. **Contribution PR** only as a last resort, when reconstructing the change from comments would materially burden the author. Explain why the lighter options fall short; file count alone isn't a reason.

Use `grilling` to propose one decision per finding. A finding can need several threads when suggestions replace different ranges: group them for approval, show both counts and flag suggestions that must be applied together. Show each file and range or existing thread, the exact wording including the marker, and complete tested code inline or via a local preview. Prefer replying to an existing discussion over starting a duplicate.

Let the user accept all, select individual actions, revise or decline. Wait for explicit approval of the final wording and actions: approval of a review is not approval to post, and approval of a reply doesn't cover reopening or resolving its thread.

For a contribution PR, separately show the diff, test results, proposed title, description and target (the author's source branch). Obtain explicit approval of the scope and target before pushing a separate branch from the reviewed head or opening the PR. Leave adoption to the author; offering a fix doesn't resolve the finding.

### 3. Post what was approved

Fetch the head, target, PR state and affected threads again. If either SHA changed, return to step 1 of the review and renew approval. If a discussion changed, reconcile it and reconfirm the affected actions. Stop on a closed PR. Anchor inline comments to the reviewed lines.

Read back each action from the host: author, full text including code, file and range or parent thread, and any approved status change. After partial success or an ambiguous error, compare with the host before retrying only what is confirmed missing. If uncertain, stop and report the discrepancy. Report verified counts, links and outstanding actions.
