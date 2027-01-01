---
name: plan
description: Plan one ticket, in its own chat, until a fresh agent could build it from the ticket alone.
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

Call the Skill tool with `grilling`. When the repo the work lands in has a `GLOSSARY.md` or `GLOSSARY-MAP.md` at its root, call it with `domain-modeling` too; in any other repo, agreed terms and decisions go in the plan alone. Load only the docs the workspace names for planning, plus the ADRs that touch the planned area. Open with the overlaps from step 3, and ask the user only what the code can't answer.

Plan by **stepwise refinement**, one layer at a time, behaviour first and then the C4 levels:

1. **Behaviour:** what changes for the user or caller.
2. **Context:** which systems and users are involved.
3. **Containers:** which applications and stores change, and how they talk.
4. **Components:** which ones are new or change, and how they work together.
5. **Classes:** the interfaces callers must know.

Start at the highest layer this ticket changes. A layer is settled once the user has agreed every decision in it; then open the next. Reopen a settled layer when a lower one disproves it. The plan ends at the interfaces; the builder designs what's behind them.

Plan the C4 levels in words, unless the repo the work lands in has a `.c4` or `.likec4` file committed. Then also draw each level where the ticket adds, removes or changes something its diagram shows: call the Skill tool with `c4` while you grill on that level, and show the current state first, then the options where a picture helps the user choose, then the proposed change as a named diff. The user's request for this skill is the request for a visual session. When a drawn level is settled, save its proposal on the ticket's branch.

In each layer, go through the **categories** in [PLAN-FORMAT.md](PLAN-FORMAT.md) and grill on the ones the ticket touches.

When the ticket adds a module, changes an interface, or no existing test seam fits, call the Skill tool with `codebase-design` before proposing the interface or seam. Agree the interface with the user.

When a question needs something to look at or try, such as a UI or a state model, offer a `prototype` and wait for the user's yes. Its outcome goes under **Decisions**, since planning has no real code to fold it into.

Agree the test seams in the grilling: existing seams first, the highest seam possible, as few as possible (ideally one). Propose each with one line on what it catches and what it misses, as `tdd` asks. Name each by its concrete entry point: a test that wires its own dependencies below the real startup misses a registration the startup lacks.

Size the ticket as the answers land: one builder should finish it in a single fresh context window. When it's bigger, show the user why, with the slices you'd cut. If they keep it whole, record that under **Decisions** and carry on. If they agree to split, this plan becomes a **spec**: settle the layers down to the components, take it through steps 5 and 6, then ask the user to run `to-tickets` in this chat, where the grilling is still in context, with this ticket as the source. Leave `ready-for-agent` off the new tickets: each first gets its own plan, which starts below the layers the spec settled. Report this ticket's branch and any glossary or ADR commits on it, which the first slice should carry.

Each time a glossary term or an ADR resolves, commit it on the ticket's branch and push. Done when the grilling frontier is empty, every layer is settled, the proposal of each drawn level is saved, the user has agreed the seams, and confirms you share an understanding.

## 5. Write and challenge the plan

Write the plan in the shape [PLAN-FORMAT.md](PLAN-FORMAT.md) gives, naming any saved C4 proposal and its diff under **Decisions**, then run its challenge. Done when a fresh checker finds no substantiated gap.

## 6. Publish

Append the plan to the ticket's description under a `## Plan` heading, below the existing text, which stays as written; where the plan changed the scope, add a dated line saying so above `## Plan`. Revise a plan that is already there in place. The whole plan, acceptance criteria included, lives in the description; leave the tracker's separate fields for them empty. Then move the ticket to the workspace's planned state; a spec stays out of it, since its slices are what gets built. Done when any C4 proposal is committed and pushed, and you've told the user the ticket, its branch, the proposal if there is one, and whether the workspace lets a plan this size be built here in this chat.
