---
name: code-review
description: Review a branch, PR, work in progress or changes since a fixed point for Standards, Spec and Engineering. Verify findings before reporting.
---

## 1. Pin the comparison

Resolve the supplied refs to SHAs. For a standalone review ask for the fixed point if missing. Inspect `git diff --merge-base <fixed-point>` plus untracked files (`git ls-files --others --exclude-standard`) and `git log <fixed-point>..HEAD --oneline`.

For a PR use the pinned target and head, excluding local edits:

- **First review:** full PR (`git diff <target>...<head>`).
- **Follow-up:** review `git diff <last-reviewed-head> <head>` in full PR context. Reset to full for a missing or invalid baseline, rewritten history, material scope change or relevant target change.
- Always recheck prior findings against the full current PR, including resolved threads. With a valid baseline and empty delta, skip discovery and take prior and incoming claims to step 5.

Stop on unresolved required refs or nothing to review.

## 2. Identify the spec source

Use the supplied spec. Otherwise look for the originating spec in this order:

1. Issue references in the commit messages (`#123`, `Closes #45`, GitLab `!67`, etc.), fetched via the workflow in the tracker doc.
2. A path the user passed as an argument.
3. A spec file under `docs/`, `specs/`, or `.scratch/` matching the branch name or feature.
4. Ask the user. If none exists, label requirement coverage unassessed; still compare behaviour assertions.

## 3. Identify the standards sources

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

## 4. Discover independently

For a non-empty comparison launch three fresh read-only subagents in parallel. Give each the same comparison, commit list, repo and spec, without prior conclusions. Require a concrete scenario, file/line evidence and impact per finding. Separate facts from assumptions. An empty list is valid.

- **Standards:** supply the sources and full baseline from step 3. Cite each violated rule and source; label smells as judgement calls.
- **Spec:** cite requirements missing, partial or wrongly implemented and behaviour beyond scope. Compare removed or weakened behaviour assertions with their replacements. Which regressions could now pass?
- **Engineering:** What must be true for the intended outcome? Challenge the spec itself. Trace actual callers through unchanged code and connected systems. Which guarantees does the change invalidate, and who relies on them? Could all checks pass while the outcome is wrong? Is the solution necessary, sufficient and proportionate?

## 5. Challenge and prove

Group duplicates, retaining every source axis. Include prior findings and external comments as hypotheses. Check trivial points directly. Give each substantive claim or related group to a fresh verifier:

> Assume the reviewer may be mistaken. What conditions make this real? Seek evidence for and against actual reachability. Trace producers, callers, guards and effects across system boundaries. Compare with the base. Reproduce where practical. What remains unknown?

Experiment only in disposable copies of the reviewed state. For a defect, try a minimal regression test, confirm the expected failure, then try a fix and rerun. For test effectiveness, introduce just the mistake the test should catch, observe whether it fails for that reason, restore and rerun. Check whether CI runs it. Record results and limits; discard only your experiments.

## 6. Report by impact

Classify evidence separately from severity and scope:

- **Reproduced:** demonstrated experimentally. State precisely what was simulated; injecting an event doesn't establish a real producer.
- **Established:** evidence proves the claim, including a reachable path for behaviour.
- **Unconfirmed:** name the missing premise and ask a question.
- **Dismissed:** cite contrary evidence.

Consolidate by impact, preserving axes. Give trigger, actual and expected behaviour, location and evidence. Request changes only for reproduced or established problems attributable to the change and in scope. Distinguish out-of-scope risks from dismissals. Include significant dismissals, limits, prior finding dispositions and the reviewed baseline and head. Name any incomplete axis; a partial review isn't a pass.
