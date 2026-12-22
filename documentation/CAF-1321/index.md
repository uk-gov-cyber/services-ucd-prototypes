# CAF-1321: Risks and recommendations on A3.a

Stage 4 independent review, outcome A3.a. The current review pages are updated. There is no new URL.

## As-is (live structure)

The screenshot is the live A1.a – Board Direction page. The heading is Add risks and recommendations. Each recommendation must address a risk you have identified. If you make more than one recommendation for the same risk, you must select Add another recommendation and repeat the risk for each one. Recommendation 1 has Risk and Recommendation details, each showing 200 words remaining.

![Live A1.a Board Direction page titled Add risks and recommendations. The introduction says each recommendation must address a risk, and if there is more than one recommendation for the same risk the user must select Add another recommendation and repeat the risk. Recommendation 1 has empty Risk and Recommendation details fields, each showing 200 words remaining. Remove, Add another recommendation and Continue are shown.](as-is-before.jpg)

## To-be (prototype)

The same page with GOV.UK summary cards and character counts. Each risk is a summary card at the full page width. The card title is Risk 1, Risk 2, and so on. Inside the card: Risk (up to 250 words) and one or more Recommendation fields (up to 750 words each), labelled Recommendation 1, Recommendation 2. The Risk field placeholder is “Enter the risk”. Each Recommendation field placeholder is “Enter the recommendation”. Risk and Recommendation text boxes grow with the text and shrink when text is deleted. Remove sits on the right of the risk title. If there is more than one risk, Remove asks “Are you sure you want to remove this risk?” Add another recommendation is a secondary button under the recommendation rows, with a section-break divider above it. Add another risk is a button below the cards.

Save and continue checks Risk and Recommendation fields. If a field is empty or over its word limit, the page stays. A GOV.UK error summary appears above the heading, and each failed field shows an inline error. IGP checkboxes are not required. A valid save goes to Change the order of risks and recommendations. The reviewer can move risks up or down, and move recommendations within each risk. Each move control shows an arrow and the visible label Move up or Move down. A section-break divider sits above the buttons. Save and continue sits next to Edit risks and recommendations, which returns to the A3.a form. Save and continue then goes to the check page.

Stored data is a list of `{ risk, details: [], igps }`. Each item is one risk card. Older nested shapes (risk parent with nested recommendations) migrate to that shape on load.

![To-be A3.a prototype titled Add risks and recommendations. Risk 1, Risk 2 and Risk 3 are parent summary cards. Each card has a Risk field and numbered Recommendation fields with word counts. Remove is on the right of each risk title. Add another recommendation sits under the recommendations. Add another risk and Save and continue are below the cards.](to-be-after.png)

The screenshot is the current 2.0 A3.a page with the mock cards filled in. Risk 1 and Risk 2 each have 4 recommendations. Risk 3 has 2 recommendations.

## Call to action rules

These are the rules on the A3.a page. Each one can be used as an acceptance criterion. If there is no saved review data, the page opens with mock data already filled in: 3 risks, with 4, 4 and 2 recommendations. The reviewer does not need Play demo to see that mock text. If session storage already has cards, those answers stay. Clear data empties the form on that visit. A later visit with no saved data fills the mock cards again.

Add another recommendation, Add another risk, and Save and continue are buttons. Remove on the card title is a summary card action when there is more than one risk. Remove for an extra recommendation sits in `govuk-summary-list__actions` to the right of the recommendation key, and only when that risk has more than one recommendation.

Each risk is a summary card. The card title is Risk 1, Risk 2, and so on. Remove sits on the right of that title. The risk and recommendation fields use the GOV.UK character count component.

The Risk textarea placeholder is “Enter the risk”. Each Recommendation textarea placeholder is “Enter the recommendation”. New cards and extra recommendation fields use the same placeholders. Risk and Recommendation text boxes grow with the text and shrink when text is deleted. The starting height stays at 3 rows for Risk and 5 rows for Recommendation.

Recommendation labels are always numbered on the card: Recommendation 1, Recommendation 2, and so on, including when there is only one recommendation. Screen reader text includes the risk number (for example “Recommendation 1 for risk 1”).

Each Recommendation field has the hint “If appropriate, you should use language from the relevant IGP(s).”

The introduction says: “Add a risk and recommendation for this contributing outcome. You can add more than one recommendation to the same risk by selecting 'Add another recommendation'.” Then: “You can add another risk by selecting 'Add another risk'.” Then: “You will be able to change the order of risks and recommendations on the next page.” Then: “Use stage 4 guidance (opens in new tab) to support you.” The form also has Add another recommendation on each risk card, which adds another recommendation under that same risk.

### Add another risk

When the reviewer chooses Add another risk, then an empty risk card is added, with a blank Risk field and one blank Recommendation 1. Focus moves to the new Risk field.

### Add another recommendation

When the reviewer chooses Add another recommendation inside a risk card, then a blank Recommendation field is added under that same risk. It does not create a new risk card. A section-break divider sits above the button.

### Remove

Given more than one risk, when the reviewer chooses Remove on the card title, then a confirmation asks “Are you sure you want to remove this risk?” and says “This will remove the risk and its recommendations.” Remove risk confirms and removes that risk and its recommendations. Cancel, close or Escape leaves the risk unchanged. The link is read as “Remove risk 1”. Given one risk, then Remove is not shown on the card. After a confirmed remove, focus moves to a risk that is still there.

Given more than one Recommendation field on a card, when the reviewer chooses Remove to the right of a recommendation key, then that recommendation is removed. The Risk field stays.

### Word limits

A risk can be up to 250 words. Each recommendation field can be up to 750 words. Each field uses the GOV.UK character count and shows how many words are left. When a field is over its limit, it shows how many words are too many.

### Save and continue

When the reviewer chooses Save and continue, the form checks every Risk textarea and every Recommendation textarea. A field fails if it is blank, if it contains only spaces, or if it is over the word limit on the page: 250 words for a risk, 750 words for a recommendation. If any field fails, the page stays, a GOV.UK error summary titled “There is a problem” appears above the heading, and each failed field shows the same inline error. Summary links go to the field ids. Focus moves to the error summary. Example messages are “Enter the risk for risk 1”, “Enter recommendation 1 for risk 1”, “Risk for risk 1 must be 250 words or fewer” and “Recommendation 1 for risk 1 must be 750 words or fewer”. Newly added risks and recommendations are checked in the same way. IGP statement checkboxes are not required. Errors do not appear until Save and continue. If every Risk and Recommendation field is filled and within its word limit, they go to Change the order of risks and recommendations. The form posts the submitted cards, including `a3a-risks` and the indexed `risk-N` and `rec-N-M` fields. Submitted risk cards are listed on the reorder page. A risk with no risk text and no recommendation text is not listed on the check page.

### Reorder

The reorder page is titled Change the order of risks and recommendations. The introduction says the reviewer can change the order of risks, and the order of recommendations within each risk. After that introduction, the page says: “Risks and recommendations will appear in the organisation’s Independent Assurance Review Report (IARR) in this order.”

Each risk is a summary card titled Risk 1, Risk 2, and so on. Inside the card are Risk, Recommendation 1, Recommendation 2, and so on. Empty fields show “Not entered”.

The page hydrates from the posted fields. If browser storage already has the saved risks, it uses that list. If browser storage is empty, it uses the posted `a3a-risks` value, or the indexed `risk-N` and `rec-N-M` fields.

Each move control shows an arrow and the visible label Move up or Move down. The accessible name still includes the risk or recommendation, without repeating the visible label twice (for example “Move down risk 1” or “Move up recommendation 2 for risk 1”). Risk move controls stay on the right of the risk title. The first risk has no Move up. The last risk has no Move down. Given one risk, then that card has no move actions.

Recommendation text uses the full row width. Move up and Move down for a recommendation sit below that recommendation paragraph, aligned to the right of the row. The first recommendation on a card has no Move up. The last has no Move down. Given one recommendation on a card, then that recommendation has no move actions. Recommendations move only within their own risk.

Given Move up or Move down, when the reviewer chooses it, then that risk or recommendation swaps with its neighbour, the cards are numbered again, and a visually hidden status announces the new position. Focus stays on a move control for the item that moved.

Back returns to the A3.a form. A section-break divider sits above the buttons. Save and continue sits next to a secondary button labelled Edit risks and recommendations, which also returns to the A3.a form. On the CAF-1025 variant Back and that button go to Add risks and recommendations (CAF-1025). Save and continue goes to the check page. If no risk cards were saved, the page says “You have not added any risks.” and links back to Add risks and recommendations. Save and continue is hidden in that empty state.

### Change, and Confirm and return

Given the check page, when the reviewer chooses Change, then they return to the A3.a form with the same answers, in the current order. When the reviewer chooses Confirm and return, then Objective A shows how many were added. The stored count is the number of risk cards that have risk text or recommendation text. Extra recommendations under the same risk do not increase that count. The Objective A link still says “recommendation” or “recommendations”.

### Default mock data

Given no saved review data, when the reviewer opens Add risks and recommendations, then Risk 1, Risk 2 and Risk 3 are filled with the mock risks. Risk 1 has 4 recommendations, Risk 2 has 4 recommendations and Risk 3 has 2 recommendations. Given saved cards in session storage, when the reviewer opens the page, then those saved cards stay and the mock data does not replace them.

Given the A3.a page, when the reviewer chooses Clear data, then the saved cards are removed and the next visit to the form shows one empty risk. Given no saved review data after that, when the reviewer opens the page again, then the mock cards are filled in again.

### Play demo

Given the A3.a page, when the reviewer chooses Play demo in the footer next to Clear data, then the demo starts from Risk 1. It adds 2 recommendations to Risk 1, then adds Risk 2 with 3 recommendations, then adds Risk 3 with 3 recommendations, and stops. The filled cards stay on the page. The demo does not reset at the end. If Risk 2 or Risk 3 is already on the page, the demo starts from the current Risk 1 so it does not leave duplicate cards. The page already shows the mock cards before Play demo.

## CAF-1025 IGP statements

CAF-1025 uses the same A3.a form, reorder page and check page, with IGP statement checkboxes on each risk.

Open it at Add risks and recommendations (CAF-1025): `/webcaf/2-0/review/task/recommendations/recommendation-a3-a-v2`. The `?v2` query also turns the checkboxes on.

The introduction then includes “For each risk, select the IGP statements it addresses.” Each risk card has the legend “Which IGP statements does this risk address?” and the hint “Select all that apply.” The reviewer can tick the Achieved and Not achieved statements for that outcome. If there is no saved review data, that page also opens with the same mock risks and recommendations, and with the mock IGP statements already selected on each card.

On the reorder page and the check page, each risk card lists the selected IGP statements. If none were selected, the page shows “None selected”. Save and continue, reorder, check, Back and Edit risks and recommendations keep `?v2` so the IGP rows stay on those pages.

## What changed

- The A3.a introduction says: “Add a risk and recommendation for this contributing outcome. You can add more than one recommendation to the same risk by selecting 'Add another recommendation'.” Then: “You can add another risk by selecting 'Add another risk'.” Then: “You will be able to change the order of risks and recommendations on the next page.” Then: “Use stage 4 guidance (opens in new tab) to support you.”
- Each risk is a summary card at the full page width, titled Risk 1, Risk 2. Risk and one or more Recommendations sit inside that card.
- Add another risk adds a new risk card with a blank Risk field and Recommendation 1.
- Add another recommendation adds another Recommendation under the same risk, with a section-break divider above the button.
- Recommendation labels are always numbered: Recommendation 1, Recommendation 2.
- Risk and Recommendation fields use the placeholders “Enter the risk” and “Enter the recommendation”.
- Risk and Recommendation text boxes grow with the text and shrink when text is deleted. The starting height stays at 3 rows for Risk and 5 rows for Recommendation.
- Remove sits on the right of the risk card title. If there is more than one risk, it opens a modal: “Are you sure you want to remove this risk?” Extra recommendations show Remove to the right of the recommendation key.
- A risk can be 250 words and each recommendation 750 words. Each field uses the GOV.UK character count.
- Save and continue checks that every Risk and Recommendation is filled and within the 250-word and 750-word limits. If a field is empty or over its limit, the page stays. A GOV.UK error summary appears above the heading, and each failed field shows an inline error. IGP checkboxes are not required. A valid save still goes to the reorder page, then the check page.
- On the reorder page, the introduction says the reviewer can change the order, then a paragraph says the risks and recommendations will appear in the organisation’s Independent Assurance Review Report (IARR) in this order. Back returns to the A3.a form. A section-break divider sits above the buttons. Save and continue sits next to a secondary button labelled Edit risks and recommendations, which returns to the matching add page. Each move control shows an arrow and the visible label Move up or Move down. Risk move controls stay on the right of the risk title. Recommendation text uses the full row width, and Move up / Move down sit below that recommendation paragraph, aligned to the right of the row. First and last items omit the unavailable direction. Empty submitted fields show “Not entered”. The page hydrates from the posted fields.
- The CAF-1025 page uses the same form, with IGP statement checkboxes on each risk. Those checkboxes are not required.
- The check page lists each risk with its Risk text and each Recommendation, in the chosen order.

## Why

Grouping one or more recommendations under a risk card lets a reviewer add another recommendation for the same risk without adding a new parent card. The reorder page then lets the reviewer set the order of risks, and of recommendations within each risk, before the check page.

## Where it lives

| Page | URL |
| --- | --- |
| Add risks and recommendations | `/webcaf/2-0/review/task/recommendations/recommendation-a3-a` |
| Change the order of risks and recommendations | `/webcaf/2-0/review/task/recommendations/reorder-a3-a` |
| Check those answers | `/webcaf/2-0/review/task/recommendations/check-a3-a` |
| Add risks and recommendations (CAF-1025) | `/webcaf/2-0/review/task/recommendations/recommendation-a3-a-v2` |
| Change the order of risks and recommendations (CAF-1025) | `/webcaf/2-0/review/task/recommendations/reorder-a3-a?v2` |
| Check those answers (CAF-1025) | `/webcaf/2-0/review/task/recommendations/check-a3-a?v2` |

Files: `app/views/webcaf/2-0/review/task/recommendations/recommendation-a3-a.njk`, `reorder-a3-a.njk` and `check-a3-a.njk`. Posted fields for the reorder page are read in `app/views/webcaf/2-0/review/routes/routes.js`.

Open it from the current independent review: My account, the draft review, Objective A, then **Add recommendation** on A3.a. The other outcomes on that table are still disabled.

If there is no saved review data, the page opens with the mock cards already filled in. **Play demo**, in the footer next to Clear data, starts from Risk 1, adds 2 recommendations to Risk 1, then adds Risk 2 with 3 recommendations and Risk 3 with 3 recommendations, and stops. The filled cards stay on the page. The page does not depend on Play demo to show the mock data.

Peer review, review v1, review v2, and the other contributing outcomes are unchanged. The original IAR report sample is unchanged. Separate CAF-1531 prototype reports show A3.a risks and recommendations in recorded order, including the Stage 5 IARR the organisation opens from View final IARR. Stage 5 TIP actions are unchanged. Those are the organisation’s actions, not the reviewer’s.

The call to action rules above are the behaviour to test. Answers are stored in the browser for this prototype. They are not saved to a server.

## Still open

- Independent review confirmation still opens the sample IAR report from View report. That sample does not show the reviewer’s typed A3.a risks. The CAF-1531 prototype reports show those A3.a risks in this prototype. Stage 5 View final IARR now opens the CAF-1531 IARR.
- Peer review has no risk field.
- Only A3.a can be edited. The other Objective A outcomes still link nowhere useful.
