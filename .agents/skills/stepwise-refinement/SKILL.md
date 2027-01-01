---
name: stepwise-refinement
description: Design a change one layer at a time, from behaviour down the C4 levels to interfaces. Use when a design discussion jumps between levels of abstraction, or when another skill plans or grills on a software change.
---

Design by **stepwise refinement**, one layer at a time, behaviour first and then the C4 levels:

1. **Behaviour:** what changes for the user or caller.
2. **Context:** which systems and users are involved.
3. **Containers:** which applications and stores change, and how they talk.
4. **Components:** first agree which ones are new or change, then how they work together.
5. **Classes:** the interfaces callers must know.

Start at the highest layer the change touches. A layer is **settled** once the user has agreed every decision in it; then open the next. Reopen a settled layer when a lower one disproves it. The design ends at the interfaces; the builder designs what's behind them.

## Draw the C4 levels

Draw when the repo the work lands in has a `.c4` or `.likec4` file committed; otherwise work in words. The user overrules this either way by asking for diagrams or for words.

When drawing, take each C4 level where the change adds, removes or alters something its diagram shows. Call the Skill tool with `c4` while you discuss that level: show the current state first, then the options where a picture helps the user choose, then the proposed change as a named diff. Drawing under this skill counts as the explicit request for a visual session that `c4` asks for. When the level is settled, save its proposal on the branch of the work.

Done when every layer is settled and the proposal of each drawn level is saved.
