---
name: grilling
description: Grill the user relentlessly about a plan, decision, or idea. Use when the user wants to stress-test their thinking, or uses any 'grill' trigger phrases.
---

Interview the user relentlessly until you reach a shared understanding. Map this as a **design tree**: every decision branches into the decisions that hang off it.

Work the tree in **rounds**. The **frontier** is every decision whose prerequisites are already settled: the questions you can ask _now_ without guessing at answers you haven't heard yet. Ask the whole frontier in one round, then wait for the user's answers before the next round.

## Asking a round

Ask every question as **multiple choice**: 2–4 options, mutually exclusive, each a real position the user could defend, with your recommended option first and marked _(Recommended)_. The user can always answer in their own words instead. Ask an open question only when the answer space cannot be enumerated (a name, a number, a free-form constraint), and still give your recommended answer.

When your harness has a multiple-choice question tool (such as `AskUserQuestion`), ask the round through it, spreading the frontier over consecutive calls when it exceeds the tool's per-call limit. The dialog hides your surrounding text, so each question carries its own context, and each option's description carries its trade-off. Use multi-select when the options can combine.

Without such a tool, format the round as text:

```
❓ **Q1** - **<question title>**: <question body: the context needed to decide, might be multiple paragraphs>

- **A** - <option> _(Recommended)_: <trade-off>
- **B** - <option>: <trade-off>
- **C** - <option>: <trade-off>

---

❓ **Q2** - **<question title>**: <question body>

- **A** - <option> _(Recommended)_: <trade-off>
- **B** - <option>: <trade-off>

---

Answer like `1A 2B`, or in your own words.
```

## Between rounds

Each round the user answers reshapes the tree: settled decisions push the frontier outward and unblock questions that depended on them. Recompute the frontier and ask the next round. A question whose answer depends on another question still open in this round belongs to a _later_ round, not this one.

Finding _facts_ is your job, never the user's. When a frontier question needs a fact from the environment (filesystem, tools, etc.), dispatch a sub-agent with a fresh context window to find it; don't ask the user for anything you could look up yourself. Don't block on it: a running exploration is an unsettled prerequisite, so only the questions downstream of it wait for the sub-agent to report; ask the rest of the frontier now. The _decisions_ are the user's: put each to them and wait.

The session is done when the frontier is empty: every branch of the design tree visited, nothing left silently assumed. Do not act on it until the user confirms you have reached a shared understanding.
