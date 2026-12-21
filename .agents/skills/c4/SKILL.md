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
   flag disagreements with the implementation. Leave unverified behavior labeled or out.
2. Honor an explicit view choice. Otherwise use context or containers for orientation,
   incoming dependencies for “what depends on X?”, a dynamic sequence for behavior,
   and a named diff for a proposal. Include significant branches and failures.
   Start with an overview and at most one useful drill-down. Expand on request.
3. Keep exploration disposable, including “what if?” alternatives. In an existing
   project use `generated/` only if Git already ignores it (check `git check-ignore`).
   Otherwise use a private OS temp directory outside the checkout. Copy the needed
   model, config and relative dependencies there if extending an existing model.
   Keep your files distinct from existing ones. Don't edit tracked files or ignore
   rules to explore. Offer to save a reusable view.

## Code views

Use a `classes-` prefix on **overview view IDs** to opt into [class cards](assets/customization.tsx).
Give owners kinds `class`, `interface`, `abstract`, `record` or `enum`, with `style { size xl }`.
Include owners as leaves. Nest `property` and `method` elements with distinct IDs and
source-language signatures as titles. Use `+` public, `-` private, `#` protected, `~` internal.

```likec4
specification {
  element interface { style { size xl } }
  element method
}
model {
  sender = interface 'ISender' {
    metadata { c4Omitted '2' }
    send = method '+ SendAsync(Message message): Task'
  }
}
views {
  view classes-delivery { include sender }
  view members-delivery { include sender.* }
}
```

Model relevant members regardless of visibility. `c4Omitted` counts known members
left out of the model. Cards prioritize changes and show up to four ordinary rows.
Split crowded views by responsibility. Keep a stock member view without the prefix
for full detail and callers; it must work without the customization. Connect actual
members where possible. Label calls, injection, implementation, inheritance, events
and data access distinctly. Link to source or give repo-relative paths in descriptions.
Leave bodies in source and machine-specific paths out of shared files.

## Propose

Show the requested design first. Flag material risks or a simpler alternative;
compare a minimal change with a scoped refactor when useful. Keep unrelated cleanup out.

- Persist on explicit save or intent to plan, including a planning skill's request.
  Ask if ambiguous. Use the caller's feature worktree; ask before creating one.
  Follow repo conventions, defaulting to `docs/architecture/` with a project config,
  `specification.c4`, `model.c4`, `views.c4` and ignored `generated/` on adoption.
  Curate only relevant systems, containers and deliberate component boundaries.
- Keep one tracked `proposal.c4` per project on the feature branch, never on trunk.
  Use the feature docs location if part of the same LikeC4 project, else the project
  folder. Record the baseline commit. Include the minimal code baseline, review
  views and proposed code alongside the architectural changes so a clean checkout
  works. Move reused definitions out of generated files to avoid duplicates.
  Keep review-only blocks separate from durable changes; use one named diff
  (e.g. `proposal`) for the comparison. Check for existing work before replacing it.
  Commit the proposal on the feature branch per repo policy, leaving unrelated edits alone.
- In `diff ... { add { ... } }`, mark **each existing owner whose children change**:
  `extend sender { metadata { c4Review 'proposal' } }`. Use the diff ID as the value.
  This makes hidden changes visible on the owner. Reserve this key for review;
  stop on a metadata collision. Replace a signature by removing the old member,
  adding a fresh ID and recreating affected relationships. Verify As-is, Changes
  and To-be, including removed rows. Approval alone never applies a diff.

## Show

1. Prefer a compatible local CLI, then global. Check `--version`, `start --help`
   for `--customization` and `diff --help`. If missing or the experimental renderer
   API differs, use `npx --yes likec4@1.62.0` in place of `likec4` throughout
   (Node ≥22.24.0; tested on Node 24). No project install required.
2. Run `likec4 validate <workspace>` after edits; fix introduced diagnostics.
   Also validate saved work without generated files. Check Git status against the
   starting state. Reuse the live server for this worktree and workspace, checking
   its command, source path and URL. Otherwise pick a free loopback port and run:

   ```sh
   likec4 start "$workspace" --listen localhost --port "$port" --customization "$absolute_skill_dir/assets/customization.tsx"
   ```

3. Confirm the served URL and requested view. Reuse an open tab; check for CLI
   auto-open before opening one. Share the view link with `?diff=<id>` for a proposal.
   If browser access is unavailable, report what remains
   unverified. Keep the server for follow-ups; refresh its watched sources in place.
   Return the link, key finding and any material uncertainty to the caller.

## Apply or discard

Only on explicit request, without needing a browser. The dev viewer is writable.
Work in the feature worktree, against the intended project (`-p <project>`).

1. Check local changes and `likec4 diff list <workspace> --json`. Inspect **all**
   same-name blocks: LikeC4 merges them, even in ignored files. Stop on ambiguous
   ownership or overlaps. Preserve the reviewed proposal before editing it.
2. **Apply:** compare with the implementation; confirm material deviations. Remove
   review-only code, views, baseline and `c4Review` markers from the input first.
   Validate and inspect `likec4 diff apply <id> <workspace> -p <project> --dry-run`.
   Run without `--dry-run` only if the preview contains exactly the durable changes.
   For a code-only proposal, retire the review file without applying it.
   **Discard:** `likec4 diff discard <id> <workspace> -p <project>` leaves the model intact.
3. Inspect the result even on failure: Apply can write before reporting errors.
   Retain durable definitions, remove only spent proposal artifacts (the CLI can
   leave a file behind), then validate, list diffs and review the Git diff.
   Verify the proposal and its markers are gone before merge. Report the outcome.
