---
name: pr-sweep
description: Run one sweep of the user's published PRs, fixing failed CI and answering, changing or grilling the user in each comment thread that waits on an agent.
disable-model-invocation: true
icon: git-pull-request
color: blue
---

Run one **sweep** of the user's published PRs, and report to whoever started it: the caller, or the user in a chat.

Read the workspace's `AGENTS.md` first. It names the git host and its commands (listing PRs, reading threads, replying, setting a thread's status), the repos to sweep, the user's identity, the **marker** every agent comment starts with, the thread statuses, the automated reviewers, and the worktree rules. Agents post under the user's identity, so the marker is the only way to tell the user's comments from an agent's.

## 1. Find the PRs

List every open PR the user created, in the repos the workspace names, fresh on every sweep. Drop the drafts: a draft belongs to the agent building it, and comments on it wait until it's published.

## 2. Check the builds

For each PR, read its latest CI run and its gates afresh on every sweep, whatever the briefing says; a push starts CI by itself. A PR is **green** only when every check passed: a failed check that doesn't block, or an expired build, leaves it not green, reported with the reason it doesn't block. Triage a failure as you would a bot's comment (step 4):

- **The build agent's** (the workspace names the known ones): re-queue the run once.
- **The change's:** fix it.
- **A gate that posts its findings as threads:** handle those threads.

Done when every PR is green, or each failure is re-queued, fixed, or left to its threads.

## 3. Find the threads

In each PR, take the open threads (active or waiting on someone) that hold text comments. Handle a thread when its latest text comment is:

- **the user's:** authored by the user's identity, without the marker;
- **a colleague's:** any other person, with no marker reply after it;
- **a bot's:** an automated reviewer the workspace names, with no reply after it.

Every other thread waits on someone else; a thread whose latest comment carries the marker waits on the user or a colleague.

## 4. Handle each thread

Start every reply with the marker.

Work in the PR's worktree, per the workspace rules; create it on a local branch tracking the PR's branch if it's missing. Read the repo's `AGENTS.md` and skills before changing code. Pull first; when the branch has moved on in a way you can't reconcile, skip the thread and report it.

For every **change**, CI fixes included, exercise the enforcing operation and escalate contradictory evidence as in [build §2](../build/SKILL.md). Commit locally and apply its checks and review gate (§§3–4), including ticket and PR reconciliation for approved behaviour changes. Supply review history, including partial attempts. Keep all rounds local: on escalation leave the remote branch untouched and ask in the thread. Before pushing, refresh target and remote source; on movement reassess within the same round limit. Push only the passing candidate and verify it on the host. Reply with the change and hash and mark only verified fixes fixed.

### The user's comment

- **Clear:** make the change, or reply with the answer and leave the thread open for the user to close.
- **Unclear:** grill the user in the thread. Find every fact yourself first (code, git history, the ticket), then post one reply holding one round in the `grilling` format, and set the thread to waiting. When the user answers in the thread, the next sweep continues: another round while questions remain, then the change, without waiting for a further go.
- **Domain docs:** when an answer settles a term or a decision, record it on the same branch with `domain-modeling`.

### A colleague's comment

Answer a colleague only on the user's word. Post a reply addressed to the user, holding a grilling round on how to handle the comment with your recommended handling first, and set the thread to waiting. When the user answers in the thread, act on it: reply to the colleague, make the change, or both.

### A bot's comment

Triage it yourself:

- **Right:** make the change. A right finding is a **miss**: the local checks should have caught it before publish. In the same push, close the gap on the PR's branch:
  - a rule the repo's analyzer has but leaves off: switch it on where the repo configures its analyzers;
  - anything else: add or sharpen the rule in the repo's coding standards, unless a standard already plainly covers the finding;
  - add one line to the PR description saying the PR also changes the coding standards or analyzer configuration, so reviewers see they approve a repo-wide rule.
- **Disproved or explicitly accepted or deferred by the user:** cite the evidence or decision and set the thread to won't-fix. A standards exception also needs the overriding ticket decision and evidence that nothing depends on what the standard protects. Escalate missing evidence or disputed scope to the user.
- **Needs the user's decision** (a contract, stored data, the ticket's scope): grill the user in the thread, as for an unclear comment.

Done when every thread step 3 found is changed, answered, grilled, set to won't-fix, or skipped with its reason.

## Rules

- Push only to branches of PRs the user created.
- Never vote on, complete, abandon, publish or set auto-complete on a PR, and never add reviewers: the PR's lifecycle is the user's.
- Tell a query that returned nothing from one that failed: keep its stderr visible and print a count of what it returned.
- When a write to the remote (a reply, a thread status, a re-queue) is blocked or fails, read the remote's state before retrying: a write reported as rejected has been seen to run anyway, and a retried reply posts twice.
- Evidence from another repo comes from its freshly fetched remote head, and names that commit. When the fetch fails, that repo's evidence is missing: a won't-fix resting on it lacks evidence, so grill the user in the thread instead.

## Report

Report every PR that isn't green first. Per PR: its CI and gates and what you did about a failure, each miss and the rule you added for it, each thread handled and what you did (answered, changed with the commit, grilled, won't fix), and each thread skipped with the reason. Then friction: workarounds, retries, steps that failed. When nothing needed handling, say so in one line.
