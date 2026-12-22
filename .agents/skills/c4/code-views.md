# Code views

Use exact implementation names on class cards, including prefixes, suffixes
and casing. A component labeled “Send order email handler” might link to
`SendOrderEmailCommandHandler`. Put host and change details outside the name.

Derive the class list from the union of the parent component view's As-is and
To-be nodes, not from the changed files. Map each stereotyped component to its
verified implementation, even when unchanged. Skip conceptual components,
external systems and uncertain mappings. Use explicit selectors to keep
unrelated classes out. Show unchanged classes as name-only cards with relevant
relationships. Show signatures only for public contract changes.

Stop at those implementations by default. For each extra card, ask: **What
in-scope change would a reviewer miss if this were a signature, arrow or
detail on an existing card?** Add it only if the answer identifies a changed
public contract or transfer of responsibility that needs a separate owner.
Name that change on the card or arrow. An implementation edit alone is insufficient.

- Keep commands, DTOs and stored records in signatures or relationship details
  unless their structure is itself under review.
- Describe downstream behavior such as delivery deduplication on the relevant
  operation. Expand its handlers and services only for a delivery-focused review.
- Show a supporting repository when its removal or changed API explains a
  dependency change. Omit unchanged repositories behind services.
- Apply the same scope test before adding a parent component solely to expose
  a supporting class. Expand further on explicit request.

Nest a class under its owning component. Give shared code one stable identity
outside its runtime hosts. When the caller moves, change the incoming arrows,
not the class. Connect runtime components to the shared class with “Implemented by”.
Scope one class view to the entry component. For new views use
`classes-<parent-view-id>` (e.g. `orders` → `classes-orders`); retain existing
IDs to preserve links. Use native `navigateTo` when the
destination lives as long as the referring view. For proposal-only destinations
add relative details links preserving `?diff=<id>` inside `proposal.c4` via
`extend`, leaving permanent views independent of the review.
Keep navigation out of the renderer: no custom clicks, centering or highlighting.
Keep the native node shape, typography and diff treatment. Highlight individual
member changes inside the card, without a second background or status border.

The `classes-` prefix enables [class cards](assets/customization.tsx).
For new class layouts prefer a top-down tree with the main call chain centered.
Set `routing spline` on class views so the shared renderer can draw straight
segments between card boundaries, including diagonals. Stock LikeC4 may curve them. Use solid
lines for calls, e.g. `relationship calls { line solid }` and `a -[calls]-> b`.
Match the same kind in diff removals. Keep these defaults local to class
diagrams; preserve distinct notation for other relationship semantics.
Balance side dependencies around it and place shared callees beneath their
callers. Prefer native layout and ranks; preserve manual positioning. Treat
centering as a layout goal, not a guarantee of `autoLayout TopBottom`.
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
}
```

`c4Omitted` counts known members
left out of the model. Cards prioritize changes and show up to four ordinary rows.
On request, add a stock member view without the prefix for full detail or callers.
Connect modeled members where possible; otherwise connect their owners.
Label calls, injection, implementation, inheritance, events
and data access distinctly. Link to source or give repo-relative paths in descriptions.
Leave bodies in source and machine-specific paths out of shared files.
