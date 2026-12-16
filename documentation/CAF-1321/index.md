# CAF-1321: Risks and recommendations on A3.a

Stage 4 independent review, outcome A3.a. The current review pages are updated. There is no new URL.

## As-is (live structure)

The A3.a page treats each recommendation as the parent. Risk and Recommendation details are children of that recommendation. If more than one recommendation addresses the same risk, the reviewer adds another recommendation and repeats the risk text.

![As-is A3.a page. Recommendation 1 has a risk and recommendation details. The introduction says to repeat the risk for each recommendation.](as-is-before.jpg)

## To-be (prototype)

The same page with GOV.UK summary cards and character counts. Each risk is a summary card at the full page width. The card title is Risk 1, Risk 2, and so on. Inside the card: Risk (up to 250 words) and one or more Recommendation fields (up to 750 words each), labelled Recommendation 1, Recommendation 2. The Risk field placeholder is “Enter the risk”. Each Recommendation field placeholder is “Enter the recommendation”. Remove sits on the right of the risk title. Add another recommendation is a secondary button under the recommendation rows, with a section-break divider above it. Add another risk is a button below the cards.

Save and continue goes to Change the order of risks and recommendations. The reviewer can move risks up or down, and move recommendations within each risk, using SVG up and down arrows. Continue then goes to the check page.

Stored data is a list of `{ risk, details: [], igps }`. Each item is one risk card. Older nested shapes (risk parent with nested recommendations) migrate to that shape on load.

![To-be A3.a page. Stale screenshot of an older layout. Current prototype uses Risk parent cards titled Risk 1, Risk 2, with Recommendation 1 and Recommendation 2 inside each card.](to-be-after.png)

The to-be screenshot (`to-be-after.png`) is stale: it still shows an older layout with nested recommendations and Actions fields. Re-capture it from the current A3.a page when convenient. The prose below describes the live prototype.

## Call to action rules

These are the rules on the A3.a page. Each one can be used as an acceptance criterion. The page opens with one empty risk (blank Risk and one blank Recommendation 1). There is no mock prefill on load; mock text appears only when the reviewer chooses Play demo.

Add another recommendation, Add another risk, and Save and continue are buttons. Remove on the card title is a summary card action when there is more than one risk. Remove for an extra recommendation sits in `govuk-summary-list__actions` to the right of the recommendation key, and only when that risk has more than one recommendation.

Each risk is a summary card. The card title is Risk 1, Risk 2, and so on. Remove sits on the right of that title. The risk and recommendation fields use the GOV.UK character count component.

The Risk textarea placeholder is “Enter the risk”. Each Recommendation textarea placeholder is “Enter the recommendation”. New cards and extra recommendation fields use the same placeholders.

Recommendation labels are always numbered on the card: Recommendation 1, Recommendation 2, and so on, including when there is only one recommendation. Screen reader text includes the risk number (for example “Recommendation 1 for risk 1”).

Each Recommendation field has the hint “If appropriate, you should use language from the relevant IGP(s).”

The introduction still says that if the reviewer makes more than one recommendation for the same risk, they must select Add another risk and repeat the risk. The form also has Add another recommendation on each risk card, which adds another recommendation under that same risk.

### Add another risk

When the reviewer chooses Add another risk, then an empty risk card is added, with a blank Risk field and one blank Recommendation 1. Focus moves to the new Risk field.

### Add another recommendation

When the reviewer chooses Add another recommendation inside a risk card, then a blank Recommendation field is added under that same risk. It does not create a new risk card. A section-break divider sits above the button.

### Remove

Given more than one risk, when the reviewer chooses Remove on the card title, then that risk is removed. The link is read as “Remove risk 1”. Given one risk, then Remove is not shown on the card. Focus moves to a risk that is still there.

Given more than one Recommendation field on a card, when the reviewer chooses Remove to the right of a recommendation key, then that recommendation is removed. The Risk field stays.

### Word limits

A risk can be up to 250 words. Each recommendation field can be up to 750 words. Each field uses the GOV.UK character count and shows how many words are left. When a field is over its limit, it shows how many words are too many.

### Save and continue

When the reviewer chooses Save and continue, then they go to Change the order of risks and recommendations. The form posts the submitted cards, including `a3a-risks` and the indexed `risk-N` and `rec-N-M` fields. Submitted risk cards are listed on the reorder page, including cards whose fields are empty. Empty fields show “Not entered”. A risk with no risk text and no recommendation text is not listed on the check page.

### Reorder

The reorder page is titled Change the order of risks and recommendations. The introduction says the reviewer can change the order of risks, and the order of recommendations within each risk. The check page will use this order.

Each risk is a summary card titled Risk 1, Risk 2, and so on. Inside the card are Risk, Recommendation 1, Recommendation 2, and so on. Empty fields show “Not entered”.

The page hydrates from the posted fields. If browser storage already has the saved risks, it uses that list. If browser storage is empty, it uses the posted `a3a-risks` value, or the indexed `risk-N` and `rec-N-M` fields.

Move up and Move down are SVG up and down arrows. The accessible name is still “Move up” or “Move down”, with the risk or recommendation (for example “Move down risk 1” or “Move up recommendation 2 for risk 1”). The arrows sit on the right of the risk title. The first risk has no Move up. The last risk has no Move down. Given one risk, then that card has no move actions.

Move up and Move down for a recommendation sit to the right of that recommendation. The first recommendation on a card has no Move up. The last has no Move down. Given one recommendation on a card, then that recommendation has no move actions. Recommendations move only within their own risk.

Given Move up or Move down, when the reviewer chooses it, then that risk or recommendation swaps with its neighbour, the cards are numbered again, and a visually hidden status announces the new position. Focus stays on a move control for the item that moved.

Back returns to the A3.a form. Continue goes to the check page. If no risk cards were saved, the page says “You have not added any risks.” and links back to Add risks and recommendations. Continue is hidden in that empty state.

### Change, and Confirm and return

Given the check page, when the reviewer chooses Change, then they return to the A3.a form with the same answers, in the current order. When the reviewer chooses Confirm and return, then Objective A shows how many were added. The stored count is the number of risk cards that have risk text or recommendation text. Extra recommendations under the same risk do not increase that count. The Objective A link still says “recommendation” or “recommendations”.

### Play demo

Given the A3.a page, when the reviewer chooses Play demo in the footer next to Clear data, then the page fills the summary cards with mock data and plays each interaction in turn: add a recommendation, add a risk, the character count, and remove.

## CAF-1025 IGP statements

CAF-1025 uses the same A3.a form, reorder page and check page, with IGP statement checkboxes on each risk.

Open it at Add risks and recommendations (CAF-1025): `/webcaf/review/current/task/recommendations/recommendation-a3-a-v2`. The `?v2` query also turns the checkboxes on.

The introduction then includes “For each risk, select the IGP statements it addresses.” Each risk card has the legend “Which IGP statements does this risk address?” and the hint “Select all that apply.” The reviewer can tick the Achieved and Not achieved statements for that outcome.

On the reorder page and the check page, each risk card lists the selected IGP statements. If none were selected, the page shows “None selected”. Save and continue, reorder, and check keep `?v2` so the IGP rows stay on those pages.

## Why

Grouping one or more recommendations under a risk card lets a reviewer add another recommendation for the same risk without adding a new parent card. The reorder page then lets the reviewer set the order of risks, and of recommendations within each risk, before the check page.

## Where it lives

| Page | URL |
| --- | --- |
| Add risks and recommendations | `/webcaf/review/current/task/recommendations/recommendation-a3-a` |
| Change the order of risks and recommendations | `/webcaf/review/current/task/recommendations/reorder-a3-a` |
| Check those answers | `/webcaf/review/current/task/recommendations/check-a3-a` |
| Add risks and recommendations (CAF-1025) | `/webcaf/review/current/task/recommendations/recommendation-a3-a-v2` |
| Change the order of risks and recommendations (CAF-1025) | `/webcaf/review/current/task/recommendations/reorder-a3-a?v2` |
| Check those answers (CAF-1025) | `/webcaf/review/current/task/recommendations/check-a3-a?v2` |

Files: `app/views/webcaf/2-0/review/task/recommendations/recommendation-a3-a.njk`, `reorder-a3-a.njk` and `check-a3-a.njk`. Posted fields for the reorder page are read in `app/views/webcaf/2-0/review/routes/routes.js`.

Open it from the current independent review: My account, the draft review, Objective A, then **Add recommendation** on A3.a. The other outcomes on that table are still disabled.

**Play demo**, in the footer next to Clear data, runs a mock interaction on this page. It fills the summary cards, reads out the character counts, adds and removes risks and recommendations, and shows the word-limit error.

Peer review, review v1, review v2, the other contributing outcomes, and the IAR report sample are unchanged. Stage 5 TIP actions are unchanged. Those are the organisation’s actions, not the reviewer’s.

The call to action rules above are the behaviour to test. Answers are stored in the browser for this prototype. They are not saved to a server.

## Still open

- The published IAR report is still the sample. A GovAssure lead does not yet see the reviewer’s typed risks in that report.
- Peer review has no risk field.
- Only A3.a can be edited. The other Objective A outcomes still link nowhere useful.
- The documentation to-be screenshot (`to-be-after.png`) still shows an older layout and needs re-capturing from the current UI.
- The page introduction still tells the reviewer to select Add another risk and repeat the risk when they make more than one recommendation for the same risk.
