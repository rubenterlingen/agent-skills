---
name: c4
description: Open or refresh a live LikeC4 view of architecture, callers, code or behavior. Visualize a proposed change, save it for review, or apply or discard a named proposal on request.
---

Answer the developer's question in the viewer. A calling skill keeps control of the plan.
Start a visual session only on explicit request; a caller may refresh an active one.
Use `likec4-dsl` for DSL and CLI syntax before writing or changing LikeC4 files.

## Find the smallest useful view

1. Note Git status and locate the worktree, LikeC4 workspace and project. Reuse an accurate
   view, then existing elements, before modeling anything new. Check the code,
   registrations and call sites. Use ADRs, Structurizr and other diagrams for intent;
   flag disagreements with the implementation. Verify systems and routes separately.
   Keep a confirmed system even if its caller or destination is unknown. Label
   uncertain routes explicitly or omit them.
2. Honor an explicit view choice. Otherwise use context or containers for orientation,
   incoming dependencies for “what depends on X?”, a dynamic sequence for behavior,
   and a named diff for a proposal. Include significant branches and failures.
   For a change, overlay the diff on the existing component view. Expand only
   components relevant to the question. Add at most one linked class drill-down
   by default; further views need a request.
3. Keep exploration disposable, including “what if?” alternatives. In an existing
   project use `generated/` only if Git already ignores it (check `git check-ignore`).
   Otherwise use a private OS temp directory outside the checkout. Copy the needed
   model, config and relative dependencies there if extending an existing model.
   Keep your files distinct from existing ones. Don't edit tracked files or ignore
   rules to explore. Before saving a permanent view, name the recurring question
   that existing views and their click-through details cannot answer.

## Model one level at a time

Establish the current behavior before comparing changes. In an incremental review,
show the requested level and wait for feedback before drilling down.

- During live refinement, use the developer's visual feedback. Skip browser
  automation and layout comparisons unless requested. For a full review or
  publication, follow [layout and review](layout.md) starting before edits.
- Reuse the established domain name for each component across views and hosts.
  Otherwise strip project prefixes, split PascalCase, preserve domain acronyms
  and use sentence case with a single role suffix (`ShopOrderController` →
  “Order controller”, `SendOrderEmailCommandHandler` → “Send order email handler”).
  Strip only known project or framework terms, not meaningful domain words.
- Use explicit element kinds `controller`, `service`, `handler`, `repository`
  or `connector` when the role is known; otherwise use `component`. Keep the
  role in the DSL title for stock LikeC4. The shared renderer shows it once
  as a muted stereotype above the name, e.g. «Service» above “Email”.
- Match neighboring components’ size, colors, capitalization and description
  visibility. Use selectors that leave no visible tags or styling just for filtering.
- Define each interaction once at the deepest modeled owner. Let parent views
  summarize it. Customize wording in the view, keeping distinct operations separate.
- Use short action labels. Put the precise operation and protocol in the relationship;
  add a description only for new information such as a condition or failure.
- For classes, members or linking stereotyped components to their implementations,
  follow [code views](code-views.md). Keep generated detail
  separate from durable architecture and usable in stock LikeC4.
- For a proposed change, save, apply or discard, follow [proposals](proposals.md).
  Keep comparison changes in a named diff, separate from the baseline.

## Show

1. Prefer a compatible local CLI, then global. Check `--version`, `start --help`
   for `--customization` and `diff --help`. If missing or the experimental renderer
   API differs, use `npx --yes likec4@1.62.0` in place of `likec4` throughout
   (Node ≥22.24.0; tested on Node 24). No project install required.
2. Run `likec4 validate <workspace>` after substantial changes, not every tweak.
   Honor requests to skip verification. Fix introduced diagnostics.
   Also validate saved work without generated files. Check Git status against the
   starting state. Reuse the live server for this worktree and workspace, checking
   its command, source path and URL. Otherwise pick a free loopback port and run:

   ```sh
   likec4 start "$workspace" --listen localhost --port "$port" --customization "$absolute_skill_dir/assets/customization.tsx"
   ```

3. Reuse an open tab; check for CLI auto-open first. During live refinement,
   report the edit briefly and leave visual review to the developer.
4. Share the direct view link (`?diff=<id>` for a proposal), key finding and any
   material uncertainty. Keep the server running for follow-ups.
