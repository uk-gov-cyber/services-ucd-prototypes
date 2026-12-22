# CAF-1025: Link recommendations to one risk, and to IGP statements

Proposal for stage 4 independent review and peer review.

The ticket asks for two changes that belong together. A reviewer records recommendations that each include a risk, and can link each recommendation to the indicator of good practice (IGP) statements it addresses.

[CAF-1321](/documentation/CAF-1321) already provides the A3.a recommendation form: each risk is a parent summary card with Risk and one or more Recommendations as children. That pattern is on A3.a only. The small change on this page adds the IGP checkboxes to each risk on that A3.a page.

## As-is

Review and recommendations are separate tasks. On Objective A, each contributing outcome has a Review link and an Add recommendation link. The IGP statements are answered on the review page. The recommendation is written later, on another page. Nothing joins a recommendation to the statements that prompted it.

### Objective A

Independent review, Objective A. Add recommendation is a separate link from Review.

![Objective A table. Each outcome has a Review link and an Add recommendation link.](caf-1025-outcome-table.png)

### IGP statements

Independent review, A3.a asset management review. The reviewer answers Yes or No to each IGP statement. There is no recommendation on this page.

![A3.a asset management review. The page shows the organisation summary and the first IGP statements, each with Yes and No.](caf-1025-igp-review.png)

### Independent review recommendations

Independent review, A3.a add risks and recommendations (CAF-1321 without IGP checkboxes). Each risk is a summary card with Risk and one or more Recommendations inside it. The only mention of IGPs is the hint "If appropriate, you should use language from the relevant IGP(s)." The reviewer cannot select a statement.

![Independent review A3.a add risks and recommendations. Risk 1, Risk 2 and Risk 3 are parent summary cards. Each card has a Risk field and numbered Recommendation fields with word counts. The recommendation hint mentions IGPs. There is no list of IGP statements to select.](caf-1025-review-recommendations.png)

### Peer review recommendations

Peer review, A3.a add recommendations. There is no risk field. Each recommendation has a Title (up to 50 words) and Recommendation details (up to 200 words). Add another recommendation starts another block. The details label says to use language from the relevant IGPs. The reviewer types that information again for every recommendation.

![Peer review A3.a add recommendations. Recommendation 1 has a Title field and Recommendation details. There is no risk and no list of IGP statements.](caf-1025-peer-recommendations.png)

## To-be screenshot

Independent review, A3.a, after the small change. Each risk card still has Risk and one or more Recommendations (from CAF-1321). Inside that card, the reviewer ticks the IGP statements that risk addresses. In this example the mock cards are filled: Risk 1 and Risk 2 each have 4 recommendations, Risk 3 has 2, and Achieved and Not achieved statements are selected on each risk. The statement text is the hint under each checkbox. Check your answers lists the selected statements under that risk.

![To-be A3.a Add risks and recommendations (CAF-1025). Risk 1, Risk 2 and Risk 3 are parent summary cards with Risk and numbered Recommendations. Each risk has IGP statement checkboxes. Achieved and Not achieved statements are selected. Add another risk and Save and continue sit below the cards.](caf-1025-to-be-recommendations.png)

## Design

Each risk is a parent card with Risk and one or more Recommendations (CAF-1321). On each risk the reviewer ticks the IGP statements that risk addresses. The options are the statements already shown on the review page for that outcome. They still write the recommendation in their own words. If more than one recommendation addresses the same risk, they add another recommendation under that same risk.

Use the GOV.UK checkboxes component. The legend is "Which IGP statements does this risk address?" The hint is "Select all that apply." A risk can address more than one statement. A statement can be linked from more than one risk. The statements are the ones for that contributing outcome. The checkboxes are not required.

Risk and Recommendation text boxes grow with the text and shrink when text is deleted. A risk can be up to 250 words. Each recommendation can be up to 750 words. Each field uses the GOV.UK character count.

When the reviewer chooses Remove on a risk card title (when there is more than one risk), a confirmation asks “Are you sure you want to remove this risk?” and says “This will remove the risk and its recommendations.”

Check your answers lists each risk with its Risk text, each Recommendation, then the statements ticked under that risk.

## Small change

Independent review, A3.a only. This is the change on the to-be screenshot.

The checkboxes sit inside each risk card. The options are the IGP statements from the A3.a review page. Check your answers lists the selected statements under that risk. Peer review stays as it is. No new page.

This does not meet the whole ticket. Peer reviewers still have no risk, and the other outcomes stay as they are.

## Error states and reorder

The CAF-1025 page is the same A3.a form as CAF-1321, with IGP statement checkboxes on each risk. Open it at Add risks and recommendations (CAF-1025).

When the reviewer chooses Save and continue, the form checks every Risk textarea and every Recommendation textarea. A field fails if it is blank, if it contains only spaces, or if it is over the word limit: 250 words for a risk, 750 words for a recommendation. If any field fails, the page stays. A GOV.UK error summary titled “There is a problem” appears above the heading. Each failed field shows the same inline error. Example messages are “Enter the risk for risk 1”, “Enter recommendation 1 for risk 1”, “Risk for risk 1 must be 250 words or fewer” and “Recommendation 1 for risk 1 must be 750 words or fewer”. Summary links go to the field ids. Focus moves to the error summary. Errors appear only after Save and continue. Newly added risks and recommendations are checked too. IGP statement checkboxes are not required.

If every Risk and Recommendation field is filled and within its word limit, Save and continue goes to Change the order of risks and recommendations. On that page a divider sits above the buttons. Save and continue sits next to a secondary button labelled Edit risks and recommendations. That button returns to Add risks and recommendations (CAF-1025). The top Back link remains and also returns there. There is no Change link on the reorder page.

## Medium change

Use the same pattern on every contributing outcome, in independent review and in peer review.

- Independent review already has the Risk parent card on A3.a (Risk + one or more Recommendations + IGP checkboxes on each risk). Copy that pattern to the other outcomes.
- Peer review A3.a has no risk field. Give it the same Risk card pattern (Risk + Recommendations + IGP checkboxes). The ticket includes peer reviewers. Confirm this with the team before building it, because the current peer review screens do not ask for a risk.
- Objective A counts filled risk cards. Extra recommendations under the same risk do not increase that count. The Objective A link still says “recommendation” or “recommendations”.

## Large change

Show the same grouping after the review is submitted.

- The independent assurance review report shows each recommendation with its risk, details, and the IGP statements it is linked to.
- The peer review report shows the same grouping.
- A GovAssure lead sees that grouping.
- Stage 5 targeted improvement plan receives it, so the organisation does not type the link again.

The original report samples in this prototype do not show what the reviewer just typed. Separate CAF-1531 report variations show A3.a risks, recommendations and, in the IGP variation, the statements linked to each risk. See [CAF-1531](../CAF-1531/index.md).

## Pages

| Page | URL |
| --- | --- |
| Independent review, Objective A | `/webcaf/2-0/review/task/7/outcome-review-a` |
| Independent review, A3.a IGP statements | `/webcaf/2-0/review/task/7/review-a3-a` |
| Independent review, add risks and recommendations (CAF-1321) | `/webcaf/2-0/review/task/recommendations/recommendation-a3-a` |
| Independent review, add risks and recommendations (CAF-1025) | `/webcaf/2-0/review/task/recommendations/recommendation-a3-a-v2` |
| Independent review, change the order of risks and recommendations (CAF-1025) | `/webcaf/2-0/review/task/recommendations/reorder-a3-a?v2` |
| Independent review, check your answers (CAF-1025) | `/webcaf/2-0/review/task/recommendations/check-a3-a?v2` |
| Peer review, add recommendations | `/webcaf/2-0/peer-review/task/recommendations/recommendation-A3-a` |

## Still to agree

- Whether every recommendation must have at least one IGP statement selected.
- Whether peer review should gain a risk field. The ticket includes peer reviewers. The current peer review page has no risk.
- Whether a recommendation can link only to statements on the same contributing outcome.
- Whether the IGP variation should be the live IAR report. CAF-1531 already has prototype report pages, including Stage 5, that show A3.a risks and the IGP statements linked to each risk.
