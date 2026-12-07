# CAF-655: Improve the start pages for stages 3, 4 and 5

Requirement check against the CAF-738 prototype at `/webcaf/caf-738/`. The written screens and year-4 copy are in `documentation/CAF-738/index.md`.

The prototype meets the page and signposting requirements that can be built in this repo. It does not meet the definition of done for the live service, and the sign-off dates are still blank.

## What the ticket asks for

New and returning users need granular guidance at the point of need, on the pre-journey page and the stage 3, 4 and 5 start pages, before WebCAF year 4 on 1 November 2026. About 20% of users are new each year. User research and the prototypes were already done. Content still needs a check of year-4 wording, including Basic, Enhanced and CAF 4.0. Newsletter comms and the live pull request sit outside this prototype.

## Met in the prototype

| Requirement | Where |
| --- | --- |
| Pre-journey landing page shows what to do, and when | `/webcaf/caf-738/` step-by-step, including stages 1 and 2 as preparation |
| Stage 3 start page | `/webcaf/caf-738/self-assessment` |
| Stage 4 start page | `/webcaf/caf-738/have-an-iarr` and `/webcaf/caf-738/have-a-peer-review`, plus reviewer pages `/review` and `/peer-review` |
| Stage 5 start page | `/webcaf/caf-738/tip` |
| Guidance sits beside the journey | Step-by-step links, Before you start lists, and help links on each landing page |
| Year-4 profile names | Copy says Basic or Enhanced. It does not say Baseline |
| Development screens | Built in this repo and can be hosted from it. The current WebCAF journeys are left unchanged |
| UX and user research sign-off | The ticket says these are not required |

The action on each landing page is “Sign in”, which is the year-4 content. The ticket name “Start now” is the current live landing page, not the button label on these new pages.

## Not met

| Requirement | Why it is still open |
| --- | --- |
| In-service screens refreshed for 1 November 2026 | The existing start pages and the live service are unchanged. There is no pull request into the live service |
| Every signposting link opens the relevant section, not the top of a long guidance page | Some PDF anchors were cut off, so those links open the guidance page from the top. Listed below |
| Content wording checked before build | No date |
| Content 2-eye review before go-live | No date |
| Product 3-eye review | No date |
| Cleared to publish | No date |
| Definition of done | No date |
| CAF 4.0 named and checked | The pages do not name a CAF version. Content still needs to confirm CAF 4.0 wording |
| Newsletter and outputs | Not part of this prototype |
| Approval to push to live | Not done |

The Heroku mockup links and the content spreadsheet were not in the ticket text pasted here, so this check uses the clean content PDF and the pages in `/webcaf/caf-738/`.

## Links that still open a guidance page from the top

These fail the definition of done until the section addresses are confirmed:

- Stage 1, download the scoping document template. The PDF anchor `#section_1_stage-1-2-` is cut off.
- Stage 1, get help to identify essential services. The anchor ends in a hyphen and may be cut off.
- Stage 3, preparing, completing and submitting. All three open `stage-3-self-assessment/` with no section.
- Stage 3 landing help link. Same page, no section.
- Stage 4, working with your independent reviewer. The section anchor in the PDF was cut off.
- Stage 4 organisation help link for an independent review. Opens the stage 4 guidance page from the top.

These links do have a section, or a complete page URL from the PDF:

- Stage 2, all four links.
- Stage 4 peer review, working with your reviewer, and how they verify.
- Stage 5 step-by-step, how to create the TIP, and what happens next.
- Reviewer help links and the GovAssure guidance links in the Before you start lists.

## Sign-off

| Check | Date |
| --- | --- |
| Content wording checked before build | |
| Content 2-eye review before go-live | |
| UX | Not required |
| User research | Not required |
| Product 3-eye review | |
| Cleared to publish | |
| Definition of done | |
