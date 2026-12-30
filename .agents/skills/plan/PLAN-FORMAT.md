# Plan format

The shape of a plan and the challenge it has to survive, shared by `plan` and `plan-with-c4`.

## Categories

Every plan accounts for each of these, with a decision or a bullet under **Not relevant**:

- security and privacy
- data and migrations
- failures
- performance
- compatibility and rollback
- monitoring
- accessibility

## Shape

Write the plan with `writing-for-agents`, for the agent that will build it: the tracker's ticket shape, plus these sections:

- **Decisions:** each decision with its reason, including any agreed interface (inputs, results, errors, ordering). Add a short snippet where it is more exact than prose.
- **Not relevant:** one bullet for each category the plan doesn't touch, with a reason where it isn't obvious.
- **Out of scope:** what the grilling ruled out or deferred that a builder could take for part of the ticket, each with its reason.
- **Verification:** first **Tested at**, the agreed seams by entry point, each with what it catches and misses and the closest existing test to model the new one on, or "none"; then the check that proves the goal; then every check with who runs it, the builder before publishing or the user on a real environment. Make each check an automated test wherever a test can prove it; a check by hand covers only what no test in reach can (real data, a real backend), and says why.

Write any agent file the plan produces (a skill, an `AGENTS.md`, a subagent definition) with `writing-for-agents` too. The ticket holds what any builder needs; agent-only details (worktree paths, skills to read) go in the builder's brief, written by whoever delegates the build.

A **spec** has the same sections, but ends where its layers do. It leaves interfaces and seams to the plans of its slices.

## Challenge

Give a fresh subagent the ticket with the draft plan and read-only access to the codebase, without the planning conversation. Ask:

> Walk through implementation. What must be true for the intended outcome? Challenge material factual premises in both ticket and plan against actual callers. Which guarantees would change, and what still relies on them, including unchanged code? Could every proposed check pass while the outcome is wrong? Give a concrete example if so.
>
> What's missing, incorrect or unnecessary? Which behaviour, architecture, scope or verification decisions remain open? Leave ordinary implementation choices to the builder. Return only findings supported by the ticket or code; an empty list is valid.

Reconcile each finding with the facts you gathered, tracing conflicting claims back to source. Correct factual gaps, return user decisions to grilling and update the draft. Repeat with a fresh checker after material changes. Publish when no substantiated gap remains.
