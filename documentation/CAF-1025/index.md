# CAF-1025: Link recommendations to one risk, and to IGP statements

Proposal for stage 4 independent review and peer review.

The ticket asks for two changes that belong together. A reviewer records recommendations that each include a risk, and can link each recommendation to the indicator of good practice (IGP) statements it addresses.

[CAF-1321](/documentation/CAF-1321) already provides the A3.a recommendation form: each Recommendation is a parent summary card with Risk and one or more Recommendation details as children, plus Copy and Paste on the details word-count row. That pattern is on A3.a only. The small change on this page adds the IGP checkboxes to that A3.a page.

## As-is

Review and recommendations are separate tasks. On Objective A, each contributing outcome has a Review link and an Add recommendation link. The IGP statements are answered on the review page. The recommendation is written later, on another page. Nothing joins a recommendation to the statements that prompted it.

### Objective A

Independent review, Objective A. Add recommendation is a separate link from Review.

![Objective A table. Each outcome has a Review link and an Add recommendation link.](caf-1025-outcome-table.png)

### IGP statements

Independent review, A3.a asset management review. The reviewer answers Yes or No to each IGP statement. There is no recommendation on this page.

![A3.a asset management review. The page shows the organisation summary and the first IGP statements, each with Yes and No.](caf-1025-igp-review.png)

### Independent review recommendations

Independent review, A3.a add risks and recommendations (CAF-1321 without IGP checkboxes). Each recommendation is a summary card with Risk and Recommendation details inside it. The only mention of IGPs is the hint "If appropriate, you should use language from the relevant IGP(s)." The reviewer cannot select a statement.

![Independent review A3.a. Older screenshot: Risk 1 contains recommendation 1. Current CAF-1321 uses Recommendation as the parent card. The recommendation hint mentions IGPs. There is no list of statements.](caf-1025-review-recommendations.png)

The screenshot above is stale relative to CAF-1321: it still shows Risk as the outer card. The live CAF-1321 page uses Recommendation as the parent. Re-capture when convenient.

### Peer review recommendations

Peer review, A3.a add recommendations. There is no risk field. Each recommendation is a title and a details box. Add another recommendation starts another block. The details label says to use language from the relevant IGPs. The reviewer types that information again for every recommendation.

![Peer review A3.a. Recommendation 1 has a title and details. There is no risk and no list of IGP statements.](caf-1025-peer-recommendations.png)

## To-be screenshot

Independent review, A3.a, after the small change. Each recommendation card still has Risk and Recommendation details (from CAF-1321). Inside that card, the reviewer ticks the IGP statements that recommendation addresses. In this example, Achieved statement 1 and Not achieved statement 1 are selected.

![To-be A3.a page. Older screenshot with Risk as parent and nested Recommendation 1 plus Actions. Current prototype uses Recommendation as the parent card; IGP checkboxes sit inside it. Achieved statement 1 and Not achieved statement 1 are selected.](caf-1025-to-be-recommendations.png)

The to-be screenshot is stale: it still shows Risk wrapping nested recommendations and Actions. The live prototype (CAF-1321 + CAF-1025) uses Recommendation as the parent card, with IGP checkboxes inside that card. Re-capture when convenient.

## Design

Each recommendation is a parent card with its own Risk and Recommendation details (CAF-1321). On each recommendation the reviewer ticks the IGP statements that recommendation addresses. The options are the statements already shown on the review page for that outcome. They still write the recommendation in their own words. If more than one recommendation addresses the same risk, they add another recommendation card and repeat the risk text.

Use the GOV.UK checkboxes component. The legend is "Which IGP statements does this recommendation address?" The hint is "Select all that apply." A recommendation can address more than one statement. A statement can be linked from more than one recommendation. The statements are the ones for that contributing outcome.

Check your answers lists each recommendation with its risk, each recommendation details field, then the statements ticked under that recommendation.

## Small change

Independent review, A3.a only. This is the change on the to-be screenshot.

The checkboxes sit inside each recommendation card. The options are the IGP statements from the A3.a review page. Check your answers lists the selected statements under that recommendation. Peer review stays as it is. No new page.

This does not meet the whole ticket. Peer reviewers still have no risk, and the other outcomes stay as they are.

## Medium change

Use the same pattern on every contributing outcome, in independent review and in peer review.

- Independent review already has the Recommendation parent card on A3.a (Risk + Recommendation details + IGP checkboxes). Copy that pattern to the other outcomes.
- Peer review A3.a has no risk field. Give it the same Recommendation card pattern (Risk + details + IGP checkboxes). The ticket includes peer reviewers. Confirm this with the team before building it, because the current peer review screens do not ask for a risk.
- Objective A still counts recommendations. Each recommendation card counts as 1.

## Large change

Show the same grouping after the review is submitted.

- The independent assurance review report shows each recommendation with its risk, details, and the IGP statements it is linked to.
- The peer review report shows the same grouping.
- A GovAssure lead sees that grouping.
- Stage 5 targeted improvement plan receives it, so the organisation does not type the link again.

The report samples in this prototype do not show what the reviewer just typed. That work is separate from the A3.a form.

## Pages

| Page | URL |
| --- | --- |
| Independent review, Objective A | `/webcaf/review/current/task/7/outcome-review-a` |
| Independent review, A3.a IGP statements | `/webcaf/review/current/task/7/review-a3-a` |
| Independent review, add risks and recommendations (CAF-1321) | `/webcaf/review/current/task/recommendations/recommendation-a3-a` |
| Independent review, add risks and recommendations (CAF-1025) | `/webcaf/review/current/task/recommendations/recommendation-a3-a-v2` |
| Independent review, check your answers (CAF-1025) | `/webcaf/review/current/task/recommendations/check-a3-a?v2` |
| Peer review, add recommendations | `/webcaf/peer-review/current/task/recommendations/recommendation-A3-a` |

## Still to agree

- Whether every recommendation must have at least one IGP statement selected.
- Whether peer review should gain a risk field. The ticket includes peer reviewers. The current peer review page has no risk.
- Whether a recommendation can link only to statements on the same contributing outcome.
- The report and targeted improvement plan wording. Those screens are the large change.
