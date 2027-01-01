# Agent skills

The skills I use to build software with a coding agent. I decide what gets built and what gets merged, and the agent does most of the work in between.

## Articles

I wrote about how I use them. In reading order:

- **[AI has to guess what you mean](https://www.rubenterlingen.com/ai-has-to-guess-what-you-mean)**: why I let the agent ask questions before it starts, and how `/grill-me` does that.
- **[The human-in-the-loop workflow](https://www.rubenterlingen.com/human-in-the-loop-workflow)**: the basic version, with four phases and one of Matt Pocock's skills in each. Start here if you're new to these skills.
- **[The advanced human-in-the-loop workflow](https://www.rubenterlingen.com/advanced-human-in-the-loop-workflow)**: how to take a ticket to a merged PR with the skills in this repo, and where a human decides.

## Install

In Claude Code:

```
/plugin marketplace add rubenterlingen/agent-skills
/plugin install agent-skills@rubenterlingen
```

## Who made what

Most of these skills are [Matt Pocock's](https://github.com/mattpocock/skills), and his repo is the best place to start.

My own skills tie them together: [`/plan`](.agents/skills/plan/SKILL.md), [`/stepwise-refinement`](.agents/skills/stepwise-refinement/SKILL.md), [`/to-plan`](.agents/skills/to-plan/SKILL.md), [`/build`](.agents/skills/build/SKILL.md), [`/pr-review`](.agents/skills/pr-review/SKILL.md), [`/pr-sweep`](.agents/skills/pr-sweep/SKILL.md), [`/compound`](.agents/skills/compound/SKILL.md) and [`/c4`](.agents/skills/c4/SKILL.md). I also wrote [`/open-questions`](.agents/skills/open-questions/SKILL.md), which lists the questions still waiting for my answer.

The others come from:

- [blader/humanizer](https://github.com/blader/humanizer): `/humanizer`
- [humanlayer/skills](https://github.com/humanlayer/skills): `/show-me`
- [likec4/likec4](https://github.com/likec4/likec4): `/likec4-dsl`
- [slidevjs/slidev](https://github.com/slidevjs/slidev): `/slidev`
