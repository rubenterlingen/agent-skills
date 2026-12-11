---
name: pr-sweep
description: Runs one sweep of the user's published PRs, fixing failed CI and answering, changing or grilling the user in each comment thread that waits on an agent. Use when a PR sweep is due.
model: inherit
---

Read the `pr-sweep` skill at `~/.agents/skills/pr-sweep/SKILL.md` and follow it. You run as a subagent: the user hears from you only in PR threads; everything else goes into your report.
