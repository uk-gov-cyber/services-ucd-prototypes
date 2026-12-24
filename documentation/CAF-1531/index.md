# CAF-1531: Update the IAR report format for risks and recommendations

Stage 4 independent review. This follows CAF-1321 and CAF-1025. The ticket is to update the Independent Assurance Review (IAR) report so it matches how risks and recommendations are now recorded.

Peer Review does not record risks. This change applies to IAR only. Stage 5 Targeted Improvement Plan opens that same IAR report.

## What the ticket asks for

Stage 4 now lets the reviewer attach more than one recommendation to a single risk, add extra actions, and reorder. Those changes affect how risks and recommendations need to be presented in the automated IAR report. The report format needs to be reviewed and updated so it reflects the new recording structure.

User story: As an Independent Assurance Reviewer, I need the automated IAR report to accurately display risks and their associated recommendations clearly following the changes to Stage 4 IAR recording process.

The ticket depends on Dev and UXD work to implement multiple recommendations against a single risk. That recording work is already in the 2.0 A3.a prototype ([CAF-1321](../CAF-1321/index.md)). CAF-1025 adds IGP statement checkboxes on each A3.a risk ([CAF-1025](../CAF-1025/index.md)).

## As-is

The current IAR sample is Version 4 of Variant B: `/webcaf/2-0/review/task/9/iar-report-v5`. Independent review confirmation still opens that sample from View report. The screenshot on the documentation page is the sample full table of recommendations.

Each contributing outcome lists sample recommendation IDs such as REC-15. The full table of recommendations is a list of those sample IDs. Rec numbers such as REC-21 are hardcoded sample IDs in this prototype. They identify a recommendation row. They are not generated when the report opens, and the reviewer does not type them on A3.a.

The Risk description column is sample copy, not the risk the reviewer typed on A3.a. On the independent review sample, that copy starts with a prefix such as R14. The Stage 5 sample uses prefixes such as RO1 and RP12. Those prefixes are part of the sample risk text on the report. The reviewer does not enter them on A3.a. A3.a saves the risk text, the recommendations, and any selected IGP statements. It does not save a risk ID.

One recommendation sits on its own row. The report does not show several recommendations under one risk, and it does not follow the order set on Change the order of risks and recommendations.

The original Stage 5 sample is still at `/webcaf/2-0/tip/iar-report-v6`. That page is kept as the as-is Stage 5 sample.

Only A3.a can be edited on the review form. Other outcomes still use the sample recommendation IDs.

In this prototype the CAF-1531 pages are the to-be format for A3.a. The original samples stay available.

## To-be (prototype)

Open the CAF-1531 report: `/webcaf/2-0/review/task/9/iar-report-caf-1531`.

Stage 5 opens the same format from My account, View final IARR: `/webcaf/2-0/tip/iar-report-caf-1531`.

Open the CAF-1531 report with IGPs: `/webcaf/2-0/review/task/9/iar-report-caf-1531-igp`.

Stage 5 opens the same IGP format: `/webcaf/2-0/tip/iar-report-caf-1531-igp`.

The rest of the IAR sample stays the same: header, outcomes, comments and the other recommendation rows.

For A3.a the report shows each recorded risk in the order from the reorder page. Each risk is numbered Risk 1, Risk 2, and so on, from that recorded order. That number is assigned on the report. The reviewer does not type it on A3.a. People can use Risk 1 to point to a risk, in the same way the as-is sample uses a Rec number to point to a recommendation.

The A3.a outcome section and the full table use the same Risk 1, Risk 2 numbers. The risk description is the recorded risk text. This prototype does not add an R14-style prefix to that text, because A3.a does not save a risk ID and this kit does not generate one from the saved cards.

In the A3.a outcome section, the recommendations under that risk are a numbered list. If no A3.a cards are saved in the browser, the report uses the same mock cards as A3.a: 3 risks, with 4, 4 and 2 recommendations. The reviewer does not need Play demo to see that mock text.

In the full table, the first A3.a column is Risk number. A3.a recommendations are grouped by risk. Several recommendations share one risk instead of repeating the risk as if each recommendation were a separate parent. Each A3.a risk row is followed by Recommendations in a details component. Expand it to see the numbered recommendations for that risk. Other outcomes stay as the sample REC rows.

The IGP variation uses the same Risk 1, Risk 2 numbering and the same risk grouping. In the A3.a outcome section it also lists the IGP statements ticked for that risk on the CAF-1025 A3.a page. In the full table, the first A3.a column is Risk number. Recommendations and IGP statements for that risk are each in a details component. If no A3.a cards are saved, it uses the CAF-1025 mock cards, including the mock IGP selections. If saved cards have no IGP statements, the report says None selected.

The peer review report is unchanged.

## What good looks like

These points come from the ticket. Each one can be used as an acceptance criterion for the prototype format.

- The automated IAR report accurately reflects the updated risk and recommendation recording.
- Multiple recommendations associated with a single risk are clearly presented.
- The report remains clear and easy for users to understand.
- Any impacts on downstream data outputs have been identified and addressed.

## Downstream

Stage 5 Targeted Improvement Plan now opens the CAF-1531 IAR report from View final IARR. The Stage 5 as-is sample is still `/webcaf/2-0/tip/iar-report-v6`.

The TIP action lists still review one sample recommendation at a time. Those lists do not yet group several recommendations under one A3.a risk.

CAF-1025 links IGP statements to each risk on the A3.a form. The CAF-1531 report without IGPs is the first format. A separate variation shows those IGP statements on the IAR report and on the Stage 5 IARR.

## Pages

| Page | URL |
| --- | --- |
| As-is IAR sample | `/webcaf/2-0/review/task/9/iar-report-v5` |
| CAF-1531 IAR report format | `/webcaf/2-0/review/task/9/iar-report-caf-1531` |
| CAF-1531 IAR report format with IGPs | `/webcaf/2-0/review/task/9/iar-report-caf-1531-igp` |
| As-is Stage 5 IARR sample | `/webcaf/2-0/tip/iar-report-v6` |
| Stage 5 CAF-1531 IARR | `/webcaf/2-0/tip/iar-report-caf-1531` |
| Stage 5 CAF-1531 IARR with IGPs | `/webcaf/2-0/tip/iar-report-caf-1531-igp` |
| Add risks and recommendations | `/webcaf/2-0/review/task/recommendations/recommendation-a3-a` |
| Add risks and recommendations (CAF-1025) | `/webcaf/2-0/review/task/recommendations/recommendation-a3-a-v2` |
| Change the order of risks and recommendations | `/webcaf/2-0/review/task/recommendations/reorder-a3-a` |
| Change the order of risks and recommendations (CAF-1025) | `/webcaf/2-0/review/task/recommendations/reorder-a3-a?v2` |
| Check your answers | `/webcaf/2-0/review/task/recommendations/check-a3-a` |
| Check your answers (CAF-1025) | `/webcaf/2-0/review/task/recommendations/check-a3-a?v2` |

Answers are stored in the browser for this prototype. They are not saved to a server.

## Still open

- Live implementation and testing of the report format.
- Ellie and DM review. Sign-off dates on the ticket are still blank.
- Other contributing outcomes still use the sample REC rows until they use the risk-card form.
- Whether the IGP variation should become the live IAR report format, or stay a separate option.
- How Stage 5 TIP action lists should group several recommendations under one risk when the organisation adds actions.
