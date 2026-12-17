---
name: open-questions
description: Show the questions in this conversation still waiting for your answer.
disable-model-invocation: true
---

Give a one-time, read-only recap of this conversation. After a summary, recover earlier turns from this chat's transcript when available. If history is incomplete, state which part you checked.

Account for every request already made of the user, including approvals and choices phrased as statements. Merge repeats. Match shorthand replies like “yes” or “2” to their original round and check later instructions for implicit answers. Classify each part:

- **Settled:** clearly answered, superseded or obsolete. Omit settled decisions, including agreements to do the work later.
- **Deferred:** the user explicitly postponed answering a specific question that still needs their input. Under **Deferred**, state that unanswered question and any agreed trigger for revisiting it.
- **Open:** unanswered or ambiguous. A topic change alone leaves it open. Ask only for the unresolved part, naming any ambiguity.

Present all open questions together in one final response using the **question format only** from [grilling](../grilling/SKILL.md), starting at Q1. Give enough context to answer without scrolling. Preserve the original choices. Use the arrow for the latest recommendation actually made in the conversation, or, if none applies, the specific input needed.

If nothing is open, say “No open questions.” Include **Deferred** only when it has entries.
