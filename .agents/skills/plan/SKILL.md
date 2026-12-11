---
name: plan
description: Plan one ticket in its own chat by grilling with the workspace's docs, until a fresh agent could build it from the ticket alone.
disable-model-invocation: true
icon: book-open
color: purple
---

Plan one **ticket** in this chat, so that a fresh agent can build it from the ticket alone. The chat exists for this ticket only: planning fills it with discarded options, and a builder that never saw them is the proof the plan stands on its own.

Read the workspace's `AGENTS.md` first. It names the ticket tracker and its ticket shape, the ticket states, the docs planning loads, the branch and worktree conventions, and the git host. Where it differs from this skill, it wins.

If the tool can run a skill as a custom mode and this chat isn't in one, tell the user once, at the start: a mode keeps the skill's instructions in force on every turn, where an attached skill fades as a long planning session grows.

## 1. Fetch the ticket

Fetch the ticket the user names and state its title. Without a reference, ask for one.

## 2. Open the ticket's branch

Create the ticket's branch and its worktree, named per the workspace, in the repo the work lands in, and push the branch. Glossary and ADR edits land in this worktree, leaving the shared main checkout untouched; implementation continues on the same branch, so docs and code share one PR.

## 3. Grill

Gather facts through read-only explorer subagents, each briefed with one question, so only their answers enter this chat. Read code here only to check a line you'll quote to the user.

When the ticket moves data between systems, trace it end to end before the first round, starting from the workspace's system model: who publishes it, over which channel, how it's serialized, and which consumer reads which field. Ask the user only after the trace, and only what the code can't answer.

Before the first round, also search the git host's open PRs and remote branches for the code and endpoints the ticket touches. Bring each overlap into the first round: another team's work can change the scope and the merge order.

Run `grill-with-docs`, loading only the docs the workspace names for planning, plus the ADRs that touch the planned area.

Agree the test seams in the grilling, by `to-spec`'s step 2: existing seams first, the highest seam possible, as few as possible (ideally one). Propose each with one line on what it catches and what it misses, as `tdd` asks. Name each by its concrete entry point, such as "`GET v1/SmsTemplates` through the BFF's real startup (`WebApplicationFactory`)": a test that wires its own dependencies below the real startup misses a registration the startup lacks.

Each time a glossary term or an ADR resolves, commit it on the ticket's branch and push. Done when the grilling frontier is empty, the user has agreed the seams, and confirms you share an understanding.

## 4. Write the plan

Write the plan with `writing-for-agents`, for the agent that will build it: the tracker's ticket shape, plus a **Decisions** section giving each decision with its reason, and a **Verification** section. Verification opens with **Tested at**, the agreed seams by entry point, each with what it catches and misses; then the check that proves the goal, then lists each check with who runs it: the builder before publishing, or the user on a real environment. Make each check an automated test wherever a test can prove it; a check by hand covers only what no test in reach can (real data, a real backend), and says why. Write any agent file the plan produces (a skill, an `AGENTS.md`, a subagent definition) with `writing-for-agents` too.

Agent-only details (worktree paths, skills to read) stay out of the ticket; whoever delegates the build puts them in the builder's brief.

Done when a fresh agent could carry the plan out from the ticket alone. Test it: give a subagent with a fresh context only the ticket text and ask what it would need answered before building. Fold each answer into the ticket until the list is empty.

## 5. Publish

Append the plan to the ticket's description under a `## Plan` heading, below the existing text, which stays as written; where the plan changed the scope, add a dated line saying so above `## Plan`. The whole plan, acceptance criteria included, lives in the description; leave the tracker's separate fields for them empty. Then move the ticket to the workspace's planned state, and tell the user: the ticket, its branch, and whether the workspace lets a plan this size be built here in this chat.
