# CAF-1531 IAR report user stories

CAF-1531 user stories in 3 increments.

## Board

Rendered at `/webcaf/{version}/documentation/caf-1531-user-stories` as a single-column `docs-board-grid` layout (full width of `.app-docs-stories`), with increments stacked in order (1 → 2 → 3):

| Section | Stories |
| --- | --- |
| Increment 1 — IAR report format (CAF-1531) | [INC1-US1](inc1-us1.md) … [INC1-US5](inc1-us5.md) |
| Increment 2 — Stage 5 IARR | [INC2-US1](inc2-us1.md) … [INC2-US3](inc2-us3.md) |
| Increment 3 — IGP statements on the report | [INC3-US1](inc3-us1.md) … [INC3-US4](inc3-us4.md) |

Each card shows story ID, short title, and the As a… value line, and links to `/webcaf/{version}/documentation/caf-1531-user-stories/{slug}`.

## Increment goals

1. **Increment 1 — IAR report format (CAF-1531)** — Show each recorded A3.a risk with its numbered recommendations on the Independent Assurance Review report, in the order from Change the order of risks and recommendations. Depends on CAF-1321 risk parent cards and reorder. Out of scope: other contributing outcomes still use the sample REC rows. Peer review.
2. **Increment 2 — Stage 5 IARR** — Stage 5 View final IARR opens the CAF-1531 IARR with the same A3.a risks and numbered recommendations. Depends on Increment 1. Out of scope: Stage 5 TIP action lists still review one sample recommendation at a time. Grouping those lists under one A3.a risk is still open.
3. **Increment 3 — IGP statements on the report** — On the IGP variation, show the IGP statements ticked for each A3.a risk, including None selected when no statements were ticked. Depends on Increments 1 and 2, and CAF-1025 IGP checkboxes. Out of scope: whether the IGP variation becomes the live IAR report format. Stage 5 View final IARR still opens the CAF-1531 IARR without IGPs.

## Related documentation

- [CAF-1531 IAR report format](../CAF-1531/index.md)
- [CAF-1321 recommendations and actions](../CAF-1321/index.md)
- [CAF-1025 recommendations, risks and IGPs](../CAF-1025/index.md)
- [Risks and recommendations user stories](../recommendations-user-stories/index.md)

## Story detail pages

Each story page includes Contents links for:

1. User story (As a / I need / So that)
2. Acceptance criteria (Gherkin, copyable)
3. Prototype
4. Screenshots (where available)
5. Documentation (related design notes)

Source data for the rendered board and detail pages lives in `app/webcaf/caf-1531-user-stories.js`.
