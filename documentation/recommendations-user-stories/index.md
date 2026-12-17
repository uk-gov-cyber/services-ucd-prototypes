# Risks and recommendations user stories

CAF-1321 and CAF-1025 user stories in 3 increments.

## Board

Rendered at `/webcaf/{version}/documentation/recommendations-user-stories` as a single-column `docs-board-grid` layout (full width of `.app-docs-stories`), with increments stacked in order (1 → 2 → 3):

| Section | Stories |
| --- | --- |
| Increment 1 — Risk parent cards (CAF-1321) | [INC1-US1](inc1-us1.md) … [INC1-US6](inc1-us6.md) |
| Increment 2 — Change the order | [INC2-US1](inc2-us1.md) … [INC2-US3](inc2-us3.md) |
| Increment 3 — IGP statements (CAF-1025) | [INC3-US1](inc3-us1.md), [INC3-US2](inc3-us2.md) |

Each card shows story ID, short title, and the As a… value line, and links to `/webcaf/{version}/documentation/recommendations-user-stories/{slug}`.

## Increment goals

1. **Increment 1 — Risk parent cards (CAF-1321)** — Move from a Recommendation card that holds Risk and Recommendation details (live as-is) to Risk parent cards with one or more Recommendations.
2. **Increment 2 — Change the order** — Let the reviewer set the order of risks, and of recommendations within each risk, before check. Depends on Increment 1.
3. **Increment 3 — IGP statements (CAF-1025)** — On Independent review, let the reviewer tick the IGP statements each risk addresses, and show those selections on reorder. Depends on Increments 1 and 2. Out of scope: peer review.

## Related documentation

- [CAF-1321 recommendations and actions](../CAF-1321/index.md)
- [CAF-1025 recommendations, risks and IGPs](../CAF-1025/index.md)

## Story detail pages

Each story page includes Contents links for:

1. User story (As a / I need / So that)
2. Acceptance criteria (Gherkin, copyable)
3. Prototype
4. Screenshots (where available)
5. Documentation (related design notes)

Source data for the rendered board and detail pages lives in `app/webcaf/recommendations-user-stories.js`.
