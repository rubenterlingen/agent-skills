---
name: plan
description: Plan one ticket in words, in its own chat, until a fresh agent could build it from the ticket alone.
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

Create the ticket's branch and its worktree, named per the workspace, in the repo the work lands in. When the ticket already has one, because `build` sent it back, continue on it and reopen only what its report says no longer holds. Done when the branch is pushed. Glossary and ADR edits land in this worktree, leaving the shared main checkout untouched; implementation continues on the same branch, so docs and code share one PR.

## 3. Gather the facts

Gather facts through read-only explorer subagents, each briefed with one question, so only their answers enter this chat. Read code here only to check a line you'll quote to the user.

When the ticket moves data between systems, trace it end to end, starting from the workspace's system model: who publishes it, over which channel, how it's serialized, and which consumer reads which field.

Check facts the ticket takes from outside the workspace (a third-party API's limits, a library's behaviour) against primary sources: official docs, source code or specs.

Search the git host's open PRs and remote branches for the code and endpoints the ticket touches: another team's work can change the scope and the merge order.

Done when every cross-system flow is traced from publisher to the field its consumer reads, every outside fact has its primary source, and every overlapping PR or branch is listed for the first round.

## 4. Grill

Call the Skill tool with `grill-with-docs`, loading only the docs the workspace names for planning, plus the ADRs that touch the planned area. Open with the overlaps from step 3, and ask the user only what the code can't answer.

Plan by **stepwise refinement**, one layer at a time:

1. **Behaviour:** what changes for the user or caller.
2. **Modules:** which ones are new or change.
3. **Interactions:** how they work together.
4. **Interfaces:** what callers must know.

Start at the highest layer this ticket changes. A layer is settled once the user has agreed every decision in it; then open the next. Reopen a settled layer when a lower one disproves it. The plan ends at the interfaces; the builder designs what's behind them.

In each layer, go through the **categories** in [PLAN-FORMAT.md](PLAN-FORMAT.md) and grill on the ones the ticket touches.

When the ticket adds a module, changes an interface, or no existing test seam fits, call the Skill tool with `codebase-design` before proposing the interface or seam. Agree the interface with the user.

When a question needs something to look at or try, such as a UI or a state model, offer a `prototype` and wait for the user's yes. Its outcome goes under **Decisions**, since planning has no real code to fold it into.

Agree the test seams in the grilling: existing seams first, the highest seam possible, as few as possible (ideally one). Propose each with one line on what it catches and what it misses, as `tdd` asks. Name each by its concrete entry point: a test that wires its own dependencies below the real startup misses a registration the startup lacks.

Size the ticket as the answers land: one builder should finish it in a single fresh context window. When it's bigger, show the user why, with the slices you'd cut. If they keep it whole, record that under **Decisions** and carry on. If they agree to split, this plan becomes a **spec**: settle the layers down to the interactions, take it through steps 5 and 6, then ask the user to run `to-tickets` in this chat, where the grilling is still in context, with this ticket as the source. Leave `ready-for-agent` off the new tickets: each first gets its own plan, which starts below the layers the spec settled. Report this ticket's branch and any glossary or ADR commits on it, which the first slice should carry.

Each time a glossary term or an ADR resolves, commit it on the ticket's branch and push. Done when the grilling frontier is empty, every layer is settled, the user has agreed the seams, and confirms you share an understanding.

## 5. Write and challenge the plan

Write the plan in the shape [PLAN-FORMAT.md](PLAN-FORMAT.md) gives, then run its challenge. Done when a fresh checker finds no substantiated gap.

## 6. Publish

Append the plan to the ticket's description under a `## Plan` heading, below the existing text, which stays as written; where the plan changed the scope, add a dated line saying so above `## Plan`. Revise a plan that is already there in place. The whole plan, acceptance criteria included, lives in the description; leave the tracker's separate fields for them empty. Then move the ticket to the workspace's planned state; a spec stays out of it, since its slices are what gets built. Done when you've told the user the ticket, its branch, and whether the workspace lets a plan this size be built here in this chat.
