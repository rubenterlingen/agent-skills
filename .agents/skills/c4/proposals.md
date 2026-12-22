# Propose

Show the requested design first. Flag material risks or a simpler alternative;
compare a minimal change with a scoped refactor when useful. Keep unrelated cleanup out.

- Start with the existing component view. Introduce a component only for a
  changed responsibility, dependency or contract. Keep existing messaging,
  persistence and shared infrastructure collapsed unless their behavior changes
  or is central to the question. For example, a new command through an existing
  relay changes a route, not the relay. Identify the broker and both hops in
  the relationship details when collapsing an asynchronous path.
- For regeneration, compare the same baseline and implementation revisions.
  Aim for equivalent boundaries, responsibilities, operations, class identities,
  navigation and visual conventions. Allow small wording and placement differences.
  For a blind run, compare only after generation; withhold prior outputs and feedback.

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
  Deleting `proposal.c4` alone must leave a valid baseline without manual cleanup.
  Keep all proposal-only kinds, views, links and references inside that file.
  Permanent views may select existing kinds and relationships but must never
  name proposal-only elements or navigation targets. For a full review, validate
  a temporary copy both with and without the proposal.
  Commit the proposal on the feature branch per repo policy, leaving unrelated edits alone.
- In `diff ... { add { ... } }`, mark **each existing owner whose children change**:
  `extend sender { metadata { c4Review 'proposal' } }`. Use the diff ID as the value.
  This makes hidden changes visible on the owner. Reserve this key for review;
  stop on a metadata collision. Replace a signature by removing the old member,
  adding a fresh ID and recreating affected relationships. Keep unchanged names
  and parameters identical so the renderer can pair unambiguous return-type
  changes into one modified row. Keep overloads and genuine removals distinct.
  During a full review, check As-is, Changes and To-be, including removed rows.
  Approval alone never applies a diff.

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
