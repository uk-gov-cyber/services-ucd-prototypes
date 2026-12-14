# CAF-1321: Risks and recommendations on A3.a

Stage 4 independent review, outcome A3.a. The current review pages are updated. There is no new URL.

## As-is (live structure)

The A3.a page treats each recommendation as the parent. Risk and Recommendation details are children of that recommendation. If more than one recommendation addresses the same risk, the reviewer adds another recommendation and repeats the risk text.

![As-is A3.a page. Recommendation 1 has a risk and recommendation details. The introduction says to repeat the risk for each recommendation.](as-is-before.jpg)

## To-be (prototype aligned to live)

The same page with GOV.UK summary cards and character counts. Each recommendation is a summary card at the full page width. Inside the card: Risk (up to 250 words) and one or more Recommendation details fields (up to 750 words each). Remove sits on the right of the recommendation title. Copy and Paste sit on the word-count status row under each Recommendation details field, as `[words remaining] …… [Copy | Paste]`, with Material Icons (`content_copy` / `content_paste`) and a vertical divider between Copy and Paste. Add another recommendation details is a secondary button under the details rows, with a section-break divider above it. Add another recommendation is a button below the cards.

There is no outer Risk card. One recommendation equals one risk field plus one or more recommendation details fields under that same card. Stored data is a flat list of `{ risk, details: [], igps }`. Older nested shapes (risk parent with nested recommendations) migrate to that shape on load.

![To-be A3.a page. Full-width recommendation summary cards. Each card has Risk and Recommendation details.](to-be-after.png)

The to-be screenshot (`to-be-after.png`) is stale: it still shows the older risk-as-parent layout with nested recommendations, Actions fields, and “Copy this recommendation to”. Re-capture it from the current A3.a page when convenient. The prose below describes the live prototype.

## Call to action rules

These are the rules on the A3.a page. Each one can be copied into an acceptance criterion. The page opens with one empty recommendation (blank risk and one blank details field). There is no mock prefill on load; mock text appears only when the reviewer chooses Play demo.

Add another recommendation, Add another recommendation details, and Save and continue are buttons. Copy and Paste are text buttons with icons on the character-count status row for each Recommendation details field. Remove on the card title is a summary card action when there is more than one recommendation. Remove for an extra details field sits in `govuk-summary-list__actions` to the right of the details key, and only when that recommendation has more than one details field.

Each recommendation is a summary card. The card title is Recommendation 1, Recommendation 2, and so on. Remove sits on the right of that title. The risk and recommendation fields use the GOV.UK character count component.

Details labels are numbered only when there is more than one details field on the card: `Recommendation details` when there is one; `Recommendation details 1`, `Recommendation details 2`, and so on when there are several. Screen reader text includes the recommendation number (for example “Recommendation details for recommendation 1” or “Recommendation details 1 for recommendation 1”).

### Add another recommendation

When the reviewer chooses Add another recommendation, then an empty recommendation card is added, with a blank Risk field and one blank Recommendation details field. If more than one recommendation addresses the same risk, the reviewer repeats the risk on the new card (as the intro copy says). To add another details field under the same risk without a new card, they use Add another recommendation details.

### Add another recommendation details

When the reviewer chooses Add another recommendation details inside a recommendation card, then a blank Recommendation details field is added under that same recommendation (same Risk). It does not create a new recommendation card. A section-break divider sits above the button.

### Remove

Given more than one recommendation, when the reviewer chooses Remove on the card title, then that recommendation is removed. The link is read as “Remove recommendation 1”. Given one recommendation, then Remove is not shown on the card. Focus moves to a recommendation that is still there.

Given more than one Recommendation details field on a card, when the reviewer chooses Remove to the right of a details key, then that details field is removed. The Risk field stays.

### Copy

Given a Recommendation details field, when the reviewer chooses Copy, then that field’s text is stored in one shared clipboard buffer for the page (and the system clipboard when available). The visible label briefly shows “Copied”, and a visually hidden status announces that the details were copied. The original field does not change.

### Paste

Given another Recommendation details field, when the reviewer chooses Paste and the buffer has text, then that field is filled with the stored recommendation details. Paste sits to the right of Copy, separated by a vertical divider on the character-count toolbar. The reviewer can edit the pasted text without changing the field they copied from.

Given Paste when the buffer is empty, then nothing is pasted and a visually hidden status says to copy recommendation details first. There is no “copy to risk” or “A new risk” select.

### Word limits

A risk can be up to 250 words. Each recommendation details field can be up to 750 words. Each field uses the GOV.UK character count and shows how many words are left. When a field is over its limit, it shows how many words are too many.

### Save and continue

When the reviewer chooses Save and continue, then the check page lists each recommendation with its risk and each recommendation details field. A recommendation with no risk text and no details is not listed.

### Change, and Confirm and return

Given the check page, when the reviewer chooses Change, then they return to the A3.a form with the same answers. When the reviewer chooses Confirm and return, then Objective A shows how many recommendations were added. Each recommendation card counts as 1.

### Play demo

Given the A3.a page, when the reviewer chooses Play demo in the footer next to Clear data, then the page fills the summary cards with mock data and plays each interaction in turn: add details, add recommendation, copy, paste, the character count, and remove.

## Why

The live service models Recommendation as the parent, with Risk and Recommendation details as children. The prototype matches that structure so reviewers see the same nesting as production. Clipboard copy and paste still let a reviewer reuse recommendation details without inventing a risk-as-parent hierarchy.

## Where it lives

| Page | URL |
| --- | --- |
| Add risks and recommendations | `/webcaf/review/current/task/recommendations/recommendation-a3-a` |
| Check those answers | `/webcaf/review/current/task/recommendations/check-a3-a` |

Files: `app/views/webcaf/2-0/review/task/recommendations/recommendation-a3-a.njk` and `check-a3-a.njk`.

Open it from the current independent review: My account, the draft review, Objective A, then **Add recommendation** on A3.a. The other outcomes on that table are still disabled.

**Play demo**, in the footer next to Clear data, runs a mock interaction on this page. It fills the summary cards, reads out the character counts, adds and removes recommendations, copies and pastes recommendation details, and shows the word-limit error.

Peer review, review v1, review v2, the other contributing outcomes, and the IAR report sample are unchanged. Stage 5 TIP actions are unchanged. Those are the organisation’s actions, not the reviewer’s.

The call to action rules above are the behaviour to test. Answers are stored in the browser for this prototype. They are not saved to a server.

## Still open

- The published IAR report is still the sample. A GovAssure lead does not yet see the reviewer’s typed risks in that report.
- Peer review has no risk field.
- Only A3.a can be edited. The other Objective A outcomes still link nowhere useful.
- The documentation to-be screenshot (`to-be-after.png`) still shows the older risk-as-parent layout and needs re-capturing from the current UI.
