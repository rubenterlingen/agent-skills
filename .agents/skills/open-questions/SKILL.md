---
name: open-questions
description: Show the questions in this conversation still waiting for your answer.
disable-model-invocation: true
---

Reconstruct the list from this conversation each time the user invokes `/open-questions`. Include earlier turns from this chat's transcript if available after a summary. If history is incomplete, say which part you could check.

Find questions addressed to the user and reconcile each with later replies and decisions. Match shorthand answers like “yes” and “2” to the round they answered. Merge repeats, drop answered or superseded questions and keep only the unresolved part of partial answers. A change of topic alone leaves a question open.

Present the remaining questions together in one final response, with enough context to answer without scrolling. Use the **question format only** from [grilling](../grilling/SKILL.md), numbering from Q1. Preserve the choices and latest applicable recommendation. For a missing fact only the user can supply, use the arrow to specify what's needed rather than guessing an answer.

If none remain, say “No open questions.” Stop there. This is a one-time recap: no new interview, saved list or automatic reminders.
