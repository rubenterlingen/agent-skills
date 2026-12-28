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

Create the ticket's branch and its worktree, named per the workspace, in the repo the work lands in. Done when the branch is pushed. Glossary and ADR edits land in this worktree, leaving the shared main checkout untouched; implementation continues on the same branch, so docs and code share one PR.

## 3. Gather the facts

Gather facts through read-only explorer subagents, each briefed with one question, so only their answers enter this chat. Read code here only to check a line you'll quote to the user.

When the ticket moves data between systems, trace it end to end, starting from the workspace's system model: who publishes it, over which channel, how it's serialized, and which consumer reads which field.

Check facts the ticket takes from outside the workspace (a third-party API's limits, a library's behaviour) against primary sources: official docs, source code or specs.

Search the git host's open PRs and remote branches for the code and endpoints the ticket touches: another team's work can change the scope and the merge order.

Done when every cross-system flow is traced from publisher to the field its consumer reads, every outside fact has its primary source, and every overlapping PR or branch is listed for the first round.

## 4. Grill

Call the Skill tool twice, for `grilling` and `domain-modeling`, loading only the docs the workspace names for planning, plus the ADRs that touch the planned area. Open with the overlaps from step 3, and ask the user only what the code can't answer.

When the ticket adds a module, changes an interface, or no existing test seam fits, call the Skill tool with `codebase-design` before proposing the interface or seam. Agree the interface with the user: what callers must know, leaving the internals to the builder.

When a question needs something to look at or try, such as a UI or a state model, offer a `prototype` and wait for the user's yes. Its outcome goes under **Decisions**, since planning has no real code to fold it into.

Agree the test seams in the grilling: existing seams first, the highest seam possible, as few as possible (ideally one). Propose each with one line on what it catches and what it misses, as `tdd` asks. Name each by its concrete entry point: a test that wires its own dependencies below the real startup misses a registration the startup lacks.

Size the ticket as the answers land: one builder should finish it in a single fresh context window. When it's bigger, stop and show the user why, with the slices you'd cut. If they agree to split, ask them to run `to-tickets` in this chat, where the grilling is still in context, with this ticket as the source. Planning this ticket ends there: report its branch and any glossary or ADR commits on it, which the first slice should carry. If they keep it whole, record that under **Decisions** and carry on.

Each time a glossary term or an ADR resolves, commit it on the ticket's branch and push. Done when the grilling frontier is empty, the user has agreed the seams and any interface, and confirms you share an understanding.

## 5. Write the plan

Write the plan with `writing-for-agents`, for the agent that will build it: the tracker's ticket shape, plus three sections:

- **Decisions:** each decision with its reason, including any agreed interface (inputs, results, errors, ordering). Add a short snippet where it is more exact than prose.
- **Out of scope:** what the grilling ruled out or deferred that a builder could take for part of the ticket, each with its reason.
- **Verification:** first **Tested at**, the agreed seams by entry point, each with what it catches and misses and the closest existing test to model the new one on, or "none"; then the check that proves the goal; then every check with who runs it, the builder before publishing or the user on a real environment. Make each check an automated test wherever a test can prove it; a check by hand covers only what no test in reach can (real data, a real backend), and says why.

Write any agent file the plan produces (a skill, an `AGENTS.md`, a subagent definition) with `writing-for-agents` too. The ticket holds what any builder needs; agent-only details (worktree paths, skills to read) go in the builder's brief, written by whoever delegates the build.

Give a fresh subagent the ticket with the draft plan and read-only access to the codebase, without the planning conversation. Ask:

> Walk through implementation. What must be true for the intended outcome? Challenge material factual premises in both ticket and plan against actual callers. Which guarantees would change, and what still relies on them, including unchanged code? Could every proposed check pass while the outcome is wrong? Give a concrete example if so.
>
> What's missing, incorrect or unnecessary? Which behaviour, architecture, scope or verification decisions remain open? Leave ordinary implementation choices to the builder. Return only findings supported by the ticket or code; an empty list is valid.

Reconcile each finding with the evidence from step 3, tracing conflicting claims back to source. Correct factual gaps, return user decisions to grilling and update the draft. Repeat with a fresh checker after material changes. Publish when no substantiated gap remains.

## 6. Publish

Append the plan to the ticket's description under a `## Plan` heading, below the existing text, which stays as written; where the plan changed the scope, add a dated line saying so above `## Plan`. The whole plan, acceptance criteria included, lives in the description; leave the tracker's separate fields for them empty. Then move the ticket to the workspace's planned state. Done when you've told the user the ticket, its branch, and whether the workspace lets a plan this size be built here in this chat.
