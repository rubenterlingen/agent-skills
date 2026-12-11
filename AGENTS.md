# AGENTS.md

Skills live in [`.agents/skills/`](.agents/skills/). `.claude/skills` is a symlink to it,
and [`.agents/.skill-lock.json`](.agents/.skill-lock.json) records each skill's upstream source.
Subagent definitions live in [`agents/`](agents/); `~/.cursor/agents` is a symlink to it.
A procedure that runs both in a chat and as a subagent lives in a skill; its subagent
definition, of the same name, only points at the skill and adds the model pin and the
subagent-only rules.

## Updating skills

- Update from upstream with `HOME=$(pwd) npx skills@latest update -g -y`. A plain
  `npx skills update` reports "No project skills to update".
- Read the full diff of every updated `SKILL.md` and its files before committing,
  and say in the PR what changed in each skill's behaviour.
- A skill edited here keeps its upstream hash in the lock file, so `update` won't
  flag the drift. Mention local edits in the PR.
- Run every edit to a skill, a subagent definition or this file through the
  `writing-for-agents` skill.
