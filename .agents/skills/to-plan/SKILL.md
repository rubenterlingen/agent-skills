---
name: to-plan
description: Turn the current conversation into a plan on its ticket, challenged by a fresh agent. Use when a grilled ticket is ready to be written down, or when another skill has finished planning one.
---

Write down what this conversation agreed, so that a fresh agent can build it from the ticket alone. Synthesize; the interview is over. Return to the user only for the ticket, when the conversation names none, for a decision the plan can't do without, and for test seams nobody has agreed yet.

The workspace's `AGENTS.md` names the ticket tracker, its ticket shape and the ticket states. Where it differs from this skill, it wins.

## 1. Write

Write the plan in the shape [PLAN-FORMAT.md](PLAN-FORMAT.md) gives, naming any saved C4 proposal and its diff under **Decisions**. Done when every decision in the conversation is in the plan.

## 2. Challenge

Run the challenge in [PLAN-FORMAT.md](PLAN-FORMAT.md). Done when a fresh checker finds no substantiated gap.

## 3. Publish

Append the plan to the ticket's description under a `## Plan` heading, below the existing text, which stays as written; where the plan changed the scope, add a dated line saying so above `## Plan`. Revise a plan that is already there in place. The whole plan, acceptance criteria included, lives in the description; leave the tracker's separate fields for them empty. Then move the ticket to the workspace's planned state; a spec stays out of it, since its slices are what gets built. Done when any C4 proposal is committed and pushed, and you've told the user the ticket, its branch if it has one, and the proposal if there is one.
