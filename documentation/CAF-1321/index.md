# CAF-1321: Several actions on one recommendation, and several recommendations on one risk

Stage 4 independent review, outcome A3.a. The current review pages are updated. There is no new URL.

## As-is, before this change

The A3.a page asked the reviewer to type the risk again for every recommendation. There was no action field.

![As-is A3.a page. Recommendation 1 has a risk and recommendation details. The introduction says to repeat the risk for each recommendation.](as-is-before.jpg)

## To-be, after this change

The same page with mock data. Each risk is a summary card at the full page width. Each recommendation is a summary card inside the risk. Actions are a summary list. Remove risk and Remove recommendation sit on the right of the card title. Remove sits on the right of an action row when that recommendation has more than one action. Copy recommendation is a link. On a desktop, those links are 19px. Add another action, Add another recommendation and Add another risk stay as buttons. Risk, recommendation and action fields use the GOV.UK character count.

In this example, Risk 1 has two recommendations. The first has two actions. Risk 2 has its own risk text and a copy of the first recommendation, including both actions.

![To-be A3.a page. Two full-width summary cards. Risk 1 has two recommendation cards and three actions. Risk 2 has a copy of the first recommendation and both actions. Character counts show the words remaining.](to-be-after.png)

## Call to action rules

These are the rules on the A3.a page. Each one can be copied into an acceptance criterion. The page opens with one risk, one recommendation and one action.

Add another action, Add another recommendation, Add another risk, and Save and continue are buttons. Copy recommendation is a link. Remove risk and Remove recommendation are summary card actions. Remove is a summary list action on an action row.

Each risk is a summary card. The card title is Risk 1, Risk 2, and so on. Remove risk sits on the right of that title. Each recommendation is a summary card inside the risk. Remove recommendation sits on the right of the recommendation title. Actions are a summary list under an Actions heading. The risk, recommendation and action fields use the GOV.UK character count component.

### Add another action

Given a recommendation, when the reviewer chooses Add another action, then an empty action is added to that recommendation. The risk text and the recommendation text stay as they are.

### Remove an action

Given a recommendation with more than one action, when the reviewer chooses Remove on that action row, then that action is removed. The link is read as “Remove action 1 for recommendation 1, risk 1”. Given a recommendation with one action, then Remove is not shown. The last action on a recommendation cannot be removed. Focus moves to an action that is still there.

### Add another recommendation

Given a risk, when the reviewer chooses Add another recommendation, then an empty recommendation with one empty action is added to that risk. The reviewer is not asked to type the risk again.

### Remove recommendation

Given a risk with more than one recommendation, when the reviewer chooses Remove recommendation, then that recommendation and its actions are removed. The link is read as “Remove recommendation 1 for risk 1”. Given a risk with one recommendation, then Remove recommendation is not shown. Focus moves to a recommendation that is still there.

### Copy recommendation

Given a recommendation, when the reviewer has not chosen a risk and chooses Copy recommendation, then the page shows “Select a risk to copy this recommendation to” and nothing is copied. That message is hidden when the page loads, and it hides again once a risk is chosen.

Given a recommendation and its actions, when the reviewer chooses A new risk and then Copy recommendation, then a new risk is added. The new risk has no risk text yet. It contains a copy of the recommendation and every action. The copy can be edited without changing the original.

Given another risk already on the page, when the reviewer chooses that risk and then Copy recommendation, then the same recommendation and its actions are added to that risk. The current risk is not listed in its own copy list.

### Add another risk

When the reviewer chooses Add another risk, then an empty risk is added, with one empty recommendation and one empty action.

### Remove risk

Given more than one risk, when the reviewer chooses Remove risk, then that risk, its recommendations and its actions are removed. The link is read as “Remove risk 1”. Given one risk, then Remove risk is not shown. Remove risk sits on the right of the risk card title. Focus moves to a risk that is still there.

### Word limits

A risk can be up to 250 words. A recommendation can be up to 750 words. An action can be up to 1,500 words. Each field uses the GOV.UK character count and shows how many words are left. When a field is over its limit, it shows how many words are too many.

### Save and continue

When the reviewer chooses Save and continue, then the check page lists each risk, the recommendations under that risk, and the actions under each recommendation. An empty action is not listed. A recommendation with no text and no actions is not listed. A risk with no text and no recommendations is not listed.

### Change, and Confirm and return

Given the check page, when the reviewer chooses Change, then they return to the A3.a form with the same answers. When the reviewer chooses Confirm and return, then Objective A shows how many recommendations were added. Two recommendations on one risk count as 2 recommendations added.

### Play demo

Given the A3.a page, when the reviewer chooses Play demo in the footer next to Clear data, then the page fills the summary cards with mock data and plays each interaction in turn: add, copy, the copy error, the character count, and remove.

## Why

Reviewers were typing the same risk again for every recommendation. They also could not record more than one action against one recommendation. User research asked for both, so a reviewer can attach repeated information once and reuse it.

## Where it lives

| Page | URL |
| --- | --- |
| Add risks, recommendations and actions | `/webcaf/review/current/task/recommendations/recommendation-a3-a` |
| Check those answers | `/webcaf/review/current/task/recommendations/check-a3-a` |

Files: `app/views/webcaf/review/current/task/recommendations/recommendation-a3-a.njk` and `check-a3-a.njk`.

Open it from the current independent review: My account, the draft review, Objective A, then **Add recommendation** on A3.a. The other outcomes on that table are still disabled.

**Play demo**, in the footer next to Clear data, runs a mock interaction on this page. It fills the summary cards, reads out the character counts, adds and removes a recommendation, an action and a risk, copies a recommendation, and shows the 1,500-word error.

Peer review, review v1, review v2, the other contributing outcomes, and the IAR report sample are unchanged. Stage 5 TIP actions are unchanged. Those are the organisation’s actions, not the reviewer’s.

The call to action rules above are the behaviour to test. Answers are stored in the browser for this prototype. They are not saved to a server.

## Still open

- The published IAR report is still the sample. A GovAssure lead does not yet see the reviewer’s typed risks and actions in that report.
- Peer review has no risk field and no action field.
- Only A3.a can be edited. The other Objective A outcomes still link nowhere useful.
