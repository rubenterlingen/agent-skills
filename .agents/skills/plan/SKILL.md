---
name: plan
description: Plan one ticket in its own chat by grilling with the workspace's docs, until a fresh agent could build it from the ticket alone.
disable-model-invocation: true
icon: book-open
color: purple
---

Plan one **ticket** in this chat, so that a fresh agent can build it from the ticket alone. The chat exists for this ticket only: planning fills it with discarded options, and a builder that never saw them is the proof the plan stands on its own.

Read the workspace's `AGENTS.md` first. It names the ticket tracker and its ticket shape, the ticket states, the docs planning loads, the branch and worktree conventions, and the git host. Where it differs from this skill, it wins.

If the tool can run a skill as a custom mode and this chat isn't in one, tell the user once, at the start: a long planning session stays closer to the skill when it runs as a mode.

## 1. Fetch the ticket

Fetch the ticket the user names and state its title. Without a reference, ask for one.

## 2. Open the ticket's branch

Create the ticket's branch and its worktree, named per the workspace, in the repo the work lands in, and push the branch. Glossary and ADR edits land in this worktree, leaving the shared main checkout untouched; implementation continues on the same branch, so docs and code share one PR.

## 3. Grill

Run `grill-with-docs`, loading only the docs the workspace names for planning, plus the ADRs that touch the planned area.

Each time a glossary term or an ADR resolves, commit it on the ticket's branch and push. Done when the grilling frontier is empty and the user confirms you share an understanding.

## 4. Write the plan

Write the plan with `writing-for-agents`, for the agent that will build it: the tracker's ticket shape, plus a **Decisions** section giving each decision with its reason. Write any agent file the plan produces (a skill, an `AGENTS.md`, a subagent definition) with `writing-for-agents` too.

Agent-only details (worktree paths, skills to read) stay out of the ticket; whoever delegates the build puts them in the builder's brief.

Done when a fresh agent could carry the plan out from the ticket alone. Test it: give a subagent with a fresh context only the ticket text and ask what it would need answered before building. Fold each answer into the ticket until the list is empty.

## 5. Publish

Publish the plan into the ticket's description, move the ticket to the workspace's planned state, and tell the user: the ticket, its branch, and whether the workspace lets a plan this size be built here in this chat.
