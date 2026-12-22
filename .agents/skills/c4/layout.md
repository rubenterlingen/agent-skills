# Layout and review

Before editing, capture the affected views at normal browser size. Include parent
and sibling views that select the same elements. Note saved layouts and local edits.
Recheck the saved layout before writing so a concurrent manual edit survives.

## Compare locally

Use a fresh private temporary directory for each comparison. Export the same
project with the same CLI version before editing and again after validation.
Export alone can succeed despite diagnostics.

```sh
tmp=$(mktemp -d)
likec4 export json -o "$tmp/before.json" "$workspace"
# After edits:
likec4 validate "$workspace" &&
  likec4 export json -o "$tmp/after.json" "$workspace" &&
  node "$absolute_skill_dir/check-views.mjs" "$tmp/before.json" "$tmp/after.json"
```

Append only planned view changes, e.g. `+checkout -oldCheckout`. For permanent
edits compare copies without generated views. The [checker](check-views.mjs)
compares saved geometry by ID, not automatic placement. Review every flagged
change against the request. Refresh stale mappings without moving surviving
nodes or routes. Check the viewer's inventory against the final export.

## Trace the flow

- Compare sibling views at the same level. Use the same entry and exit boundaries
  for comparable flows. If one starts at a gateway and another at its caller,
  include the verified caller in both or explain the difference in scope.
- Follow each in-scope route from its caller or trigger through intermediaries to its
  result. Explain intentional boundaries. Check arrow direction against the initiator.
- Click a changed overview arrow. Each underlying operation should appear once.
  If both a parent and a child describe it, keep the child and summarize in the view.
  Keep separate operations even when they share endpoints. A broker's two hops
  need an explicit summary if the overview omits the broker.
- Read each label without opening the details. Prefer “Get cancel link” to “Cancel
  link”. Summarize broad gateways and stores. Keep exceptions visible when they
  change the outcome, and put supporting detail on click.

## Check the rendered result

1. Open the view through its parent when available. Reload the direct URL and
   confirm the changed elements and arrows actually appear. If the CLI and viewer
   disagree, verify the served workspace and refresh it before changing the model.
2. Inspect at fit-to-screen. Check legibility, clipped text, overlapping labels,
   ambiguous arrowheads and crossings. Align related paths and use empty space
   before shrinking text. Split by responsibility if the overview still needs zoom.
3. Compare with the baseline. Resolve unexpected additions, missing callers and
   layout drift in affected views. Preserve user adjustments; if a layout changed
   concurrently, reapply only the intended edit to the latest version.
