---
name: compound
description: Learn from one merged ticket, and turn what the user picks into PRs or new tickets.
disable-model-invocation: true
icon: sprout
color: orange
---

Make the next ticket easier than this one: find what slowed this **ticket** down or got **missed**, and improve the skills, coding standards, automated checks, glossary and ADRs with it.

Read the workspace's `AGENTS.md` first. It names the ticket tracker, the git host, the marker every agent comment starts with, the worktree rules and the repo that holds the skills.

## 1. Gather the evidence

Take the ticket or merged PR the user names; ask for one if they gave neither. Read:

- the ticket, with its plan;
- the PR: diff, commits, checks and every discussion, resolved ones included;
- the sessions that planned, built, reviewed and swept it: search the session logs on this machine, for each agent tool in use, on the ticket's reference and the branch name.

Done when each of those phases has its session, or you've noted which one has no log here.

## 2. Look back

Call the Skill tool with `retro` for those sessions. Give it these candidates as well, and hold its list for step 3:

- **Misses:** each right finding from CI, a bot, a colleague or the user after the PR was published. Which local review or check should have caught it, and what would make it do so next time?
- **Plan changes:** each decision that was reopened after planning. Which question in the plan would have settled it?
- **The CI review:** did `pr-review` in CI find anything proven on this PR that the local one had missed?
- **A production fix:** when the ticket fixes a problem in production, find the ticket and PR that introduced it, and ask the same of those: why did their plan, tests and reviews miss it?

Back each candidate with the place in a log, comment or commit where it shows. Drop one that an existing rule or check already covers, unless that rule failed to fire; then the rule is the candidate.

Done when each of `retro`'s categories and each point above has its candidates, or none.

## 3. Choose with the user

Use `grilling` to go through every candidate, most costly first: what happened, the improvement, where it lands, and its size:

- **Small:** no decision is left open after this grilling, and a reviewer can take in the change at once. It becomes a PR straight away.
- **Big:** it needs a plan of its own. It becomes a ticket.

Done when the user has kept or dropped each one.

## 4. Deliver

**Small.** In the repo the improvement belongs to, on a branch of its own from the latest default branch, following that repo's `AGENTS.md`:

- code, including lint rules and checks: call the Skill tool with `implement`, with the agreed improvement as its spec;
- anything an agent reads, such as a skill, `AGENTS.md` or the coding standards: write it with `writing-for-agents`;
- a glossary term or an ADR: `domain-modeling`.

Keep improvements for one repo together in one PR unless the user wants them apart. Run the repo's checks, write the description with `pr`, link the ticket it came from, and publish the PR. The user merges it.

**Big.** Create a ticket in the tracker: the problem, the evidence, what was agreed in the grilling, and a link to the ticket it came from. It starts at `plan`.

Done when every kept improvement has its PR or ticket.

## Report

Each kept improvement with its PR or ticket, each dropped one in a line, whether the CI review found anything new or not (the user decides by it whether to keep it on for their own PRs), and the phases whose logs were missing.
