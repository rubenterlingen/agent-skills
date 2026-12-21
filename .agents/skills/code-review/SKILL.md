---
name: code-review
description: Review a branch, PR, work in progress or changes since a fixed point for Standards, Spec and Engineering. Verify findings before reporting.
---

Three-axis review of the changes since a fixed point:

- **Standards**: does the code conform to this repo's documented coding standards?
- **Spec**: does the code faithfully implement the originating issue / spec?
- **Engineering**: will the change achieve the intended outcome?

All three axes run as **parallel sub-agents** so they don't pollute each other's context. Start every sub-agent with a fresh context window.

## Process

### 1. Pin the fixed point

Resolve the required refs to SHAs before starting the review. Stop if any don't resolve.

**Standalone reviews**

Whatever the user said is the fixed point (a commit SHA, branch name, tag, `main`, `HEAD~5`, etc.). If they didn't specify one, ask for it.

Capture the diff command once: `git diff <fixed-point>...HEAD` (three-dot, so the comparison is against the merge-base). Also note the list of commits via `git log <fixed-point>..HEAD --oneline`.

If there are staged or unstaged changes, use `git diff --merge-base <fixed-point>` instead so they're included. Always check untracked files (`git ls-files --others --exclude-standard`). An empty standalone comparison needs no review.

**Pull requests**

Pin exact target and candidate head SHAs, excluding local edits. For an unpublished candidate also pin the remote source tip separately.

- **Baseline:** use only a complete record (§6) for this PR. Missing or incomplete metadata, interrupted coverage, rewritten history or material scope change requires full discovery, even at the same head.
- **Target:** `git diff <target>...<head>` shows only the PR side. Inspect `git diff <previous-target> <target>` separately, starting at the current merge-base without a usable baseline. Check divergence since that base against new dependencies too. Give reviewers relevant target changes; reset to full if they affect the PR. Where compatibility is uncertain, build and test the prospective merge of the pinned commits in isolation. A clean textual merge alone proves no compatibility. Unresolved integration blocks a pass.
- **Discovery:** review the full PR on first review or reset; otherwise review `git diff <last-complete-head> <head>` in full PR context. Only a valid, unaffected baseline with empty delta can carry all three axes forward without discovery. Always take prior and incoming claims, even resolved threads, to §5 against the full current PR.

### 2. Identify the spec source

Use the supplied spec. Otherwise look for the originating spec in this order:

1. Issue references in the commit messages (`#123`, `Closes #45`, GitLab `!67`, etc.), fetched via the workflow in the tracker doc.
2. A path the user passed as an argument.
3. A spec file under `docs/`, `specs/`, or `.scratch/` matching the branch name or feature.
4. If nothing is found, ask the user where the spec is. If there isn't one, label requirement coverage unassessed; still compare behaviour assertions.

### 3. Identify the standards sources

Search the repo for every file that documents how code should be written. When `CODING_STANDARDS.md` or `CONTRIBUTING.md` exists, it must be on the list.

On top of whatever the repo documents, the Standards axis always carries the **smell baseline** below: a fixed set of Fowler code smells (_Refactoring_, ch.3) that applies even when a repo documents nothing. Two rules bind it:

- **The repo overrides.** A documented repo standard always wins; where it endorses something the baseline would flag, suppress the smell.
- **Always a judgement call.** Each smell is a labelled heuristic ("possible Feature Envy"), never a hard violation. Like any standard here, skip anything tooling already enforces.

Each smell reads *what it is* → *how to fix*; match it against the diff:

- **Mysterious Name**: a function, variable, or type whose name doesn't reveal what it does or holds. → rename it; if no honest name comes, the design's murky.
- **Duplicated Code**: the same logic shape appears in more than one hunk or file in the change. → extract the shared shape, call it from both.
- **Feature Envy**: a method that reaches into another object's data more than its own. → move the method onto the data it envies.
- **Data Clumps**: the same few fields or params keep travelling together (a type wanting to be born). → bundle them into one type, pass that.
- **Primitive Obsession**: a primitive or string standing in for a domain concept that deserves its own type. → give the concept its own small type.
- **Repeated Switches**: the same `switch`/`if`-cascade on the same type recurs across the change. → replace with polymorphism, or one map both sites share.
- **Shotgun Surgery**: one logical change forces scattered edits across many files in the diff. → gather what changes together into one module.
- **Divergent Change**: one file or module is edited for several unrelated reasons. → split so each module changes for one reason.
- **Speculative Generality**: abstraction, parameters, or hooks added for needs the spec doesn't have. → delete it; inline back until a real need shows.
- **Message Chains**: long `a.b().c().d()` navigation the caller shouldn't depend on. → hide the walk behind one method on the first object.
- **Middle Man**: a class or function that mostly just delegates onward. → cut it, call the real target direct.
- **Refused Bequest**: a subclass or implementer that ignores or overrides most of what it inherits. → drop the inheritance, use composition.

### 4. Spawn all three sub-agents in parallel

When step 1 calls for discovery, issue all three sub-agent calls together. Give each the same comparison from step 1 (including any untracked files in scope), repo and available spec, without prior conclusions. Use the diff command for the selected review scope, including for incremental reviews. Keep discovery read-only. Require a concrete scenario, file/line evidence and impact per finding. Separate facts from assumptions. An empty list is valid.

**Standards sub-agent prompt** should include:

- The full diff command and commit list.
- The list of standards-source files you found in step 3, **plus the smell baseline from step 3** pasted in full (the sub-agent has no other access to it).
- The brief: "Report, per file/hunk where relevant, (a) every place the diff violates a documented standard: cite the standard (file + the rule); and (b) any baseline smell you spot: name it and quote the hunk. Distinguish hard violations from judgement calls: documented-standard breaches can be hard, but baseline smells are always judgement calls, and a documented repo standard overrides the baseline. Skip anything tooling enforces."

**Spec sub-agent prompt** should include:

- The diff command and commit list.
- The path or fetched contents of the spec, if available.
- The brief: "If there's a spec, report: (a) requirements the spec asked for that are missing or partial; (b) behaviour in the diff that wasn't asked for (scope creep); (c) requirements that look implemented but where the implementation looks wrong. Quote the relevant spec line where available. With or without a spec, compare removed or weakened behaviour assertions with their replacements. Which regressions could now pass?"

**Engineering sub-agent prompt** should include:

- The diff command and commit list.
- The brief: "What must be true for the intended outcome? Challenge the spec itself. Trace actual callers through unchanged code and connected systems. Which guarantees does the change invalidate, and who relies on them? Could all checks pass while the outcome is wrong? Is the solution necessary, sufficient and proportionate?"

### 5. Challenge and prove

Group duplicates, retaining every source axis. Include prior findings and external comments as hypotheses. Check trivial points directly. Give each substantive claim or related group to a fresh verifier:

> Assume the reviewer may be mistaken. What conditions make this real? Seek evidence for and against actual reachability. Trace producers, callers, guards and effects across system boundaries. Compare with the base. Reproduce where practical. What remains unknown?

Experiment only in disposable copies of the reviewed state. For a defect, try a minimal regression test, confirm the expected failure, then try a fix and rerun. For test effectiveness, introduce just the mistake the test should catch, observe whether it fails for that reason, restore and rerun. Check whether CI runs it. Record results and limits; discard only your experiments.

### 6. Aggregate

Classify evidence separately from severity and scope:

- **Reproduced:** demonstrated experimentally. State precisely what was simulated; injecting an event doesn't establish a real producer.
- **Established:** evidence proves the claim, including a reachable path for behaviour.
- **Unconfirmed:** name the missing premise and ask a question.
- **Dismissed:** cite contrary evidence.

Consolidate by impact, preserving axes. Give trigger, actual and expected behaviour, location and evidence. Request changes only for reproduced or established problems attributable to the change and in scope. Distinguish out-of-scope risks from dismissals. Include significant dismissals, limits and prior finding dispositions.

**Review record:** return the exact target/head pair, completed axes (note any carried forward and their source), verification completeness including integration, and separately the outcome and findings. Only all three axes plus completed verification make a baseline. A complete review with findings can anchor a follow-up; completion means neither a pass nor approval. Append partial attempts without advancing the last complete baseline.

Before relying on a review, refresh the pinned refs and check the candidate SHA. On movement, return to §1 within the caller's round limit. Unverified refs or incomplete coverage cannot pass.

## Why three axes

A change can pass one axis and fail another:

- Code that follows every standard but implements the wrong thing → **Standards pass, Spec fail.**
- Code that does exactly what the issue asked but breaks the project's conventions → **Spec pass, Standards fail.**
- Code that follows every standard and implements the spec exactly, but doesn't achieve the intended outcome → **Standards pass, Spec pass, Engineering fail.**

Reviewing them independently stops one axis from masking another.
