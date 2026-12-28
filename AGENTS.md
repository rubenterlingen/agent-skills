# AGENTS.md

Skills live in [`.agents/skills/`](.agents/skills/). `.claude/skills` is a symlink to it,
and [`.agents/.skill-lock.json`](.agents/.skill-lock.json) records each skill's upstream source.
Subagent definitions live in [`agents/`](agents/); `~/.cursor/agents` is a symlink to it.
A procedure that runs both in a chat and as a subagent lives in a skill; its subagent
definition, of the same name, points to the skill and adds only subagent-specific rules.

## Installing and updating skills

- Install a skill only from the exact `owner/repo` the user named or confirmed. Search
  results and install counts are no evidence of origin: skills.sh has ranked malicious
  lookalikes at the top.
- Pin the CLI to the version below; bump it only as a deliberate change of its own.
- Update from upstream with `HOME=$(pwd) npx skills@1.12.2 update -g -y`. A plain
  `npx skills update` reports "No project skills to update".
- Before committing, read every file of a new skill and the full diff of an updated one,
  and say in the PR what changed in each skill's behaviour.
- A skill edited here keeps its upstream hash in the lock file, so `update` won't
  flag the drift. Mention local edits in the PR.
- Run every edit to a skill, a subagent definition or this file through the
  `writing-for-agents` skill.
