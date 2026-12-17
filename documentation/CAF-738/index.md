# CAF-738: WebCAF year 4 start pages

Design expectations for the pre-journey step-by-step and the stage 3, 4 and 5 landing pages. Content is taken from the clean PDF “Step by step and landing page updates”. The CAF-655 requirement check is in `documentation/CAF-655/index.md`.

This prototype does not replace the current WebCAF journeys. It is a new folder with new URLs.

## Why

New users struggle to see what to do at each stage, and to find the right guidance on security.gov.uk. About 20% of users are new each year. Research asked for point-of-need guidance on these pages before WebCAF year 4, from 1 November 2026.

A new user, and a returning user, should be able to see what to prepare and what to do next without being sent to the top of a long guidance page.

## Where it lives

New folder: `app/views/webcaf/caf-738/`

These pages use their own layout. Existing start pages, shared layouts and `app/routes.js` are unchanged. The catalogue home page links to the prototype, with documentation links under the prototype list.

| Prototype URL | Stands in for the live URL | What it is |
| --- | --- | --- |
| `/webcaf/caf-738/` | `https://webcaf.service.security.gov.uk/` | Home page. Step-by-step is the main content |
| `/webcaf/caf-738/self-assessment` | `/self-assessment` | New stage 3 landing. Step-by-step in the right sidebar |
| `/webcaf/caf-738/have-an-iarr` | `/have-an-IARR` | New stage 4 landing for the organisation. Sidebar step-by-step |
| `/webcaf/caf-738/have-a-peer-review` | `/have-a-peer-review` | New stage 4 peer-review landing for the organisation. Sidebar step-by-step |
| `/webcaf/caf-738/tip` | `/TIP` | New stage 5 landing. Sidebar step-by-step |
| `/webcaf/caf-738/review` | `/review/` | Updated independent-reviewer start page. No sidebar |
| `/webcaf/caf-738/peer-review` | `/peer-review/` | Updated peer-reviewer start page. No sidebar |

Links between these seven pages stay inside `/webcaf/caf-738/`. Guidance stays on security.gov.uk. “Add reviewers” stays `https://webcaf.service.security.gov.uk/view-profiles/`, because that screen is not part of this build. Sign in and My account link to the existing current sign-in page for that journey. Sign out links to the existing session-ended page. Those existing pages are not edited.

The header on these pages only says “Complete a WebCAF assessment”, with Guidance, My account and Sign out. The PDF comment about changing “Logout” to “Sign out” on every WebCAF page is a later live-service change. It is not done in this prototype.

## Components

- [Step-by-step navigation](https://design-system.service.gov.uk/patterns/step-by-step-navigation/) on the home page, in the main column. On the four organisation landings, the same steps sit in the right-hand third, with “Part of” linking back to `/webcaf/caf-738/`. The two reviewer pages do not include it.
- [Details](https://design-system.service.gov.uk/components/details/) on the home page. Summary text: “If you are a reviewer”.
- [Inset text](https://design-system.service.gov.uk/components/inset-text/) for every session-timeout warning.
- Start button labelled “Sign in”.

The step-by-step has five stages. Stage 4 is two steps with “or” between them, so screen reader users hear that peer review is the alternative to an independent review.

## Home page

Heading: Assess your cyber security and resilience with WebCAF: step by step.

GovAssure is a 5-stage cyber assurance process used to understand the level of cyber resilience across government. You will use this WebCAF service to complete stages 3, 4 and 5.

Details, “If you are a reviewer”:

- If you are an independent assurance reviewer, sign in to review a WebCAF self-assessment. Links to `/webcaf/caf-738/review`.
- If you are a peer reviewer, sign in to peer review a WebCAF self-assessment. Links to `/webcaf/caf-738/peer-review`.

### Stage 1: Define your organisation’s context and services

Create your scoping document.

| Link | URL | Notes |
| --- | --- | --- |
| Download the scoping document template and 5 Lens Model | `https://www.security.gov.uk/policy-and-guidance/govassure/templates-and-downloads/` | The PDF anchor `#section_1_stage-1-2-` is cut off. This link goes to the templates page until the anchor is confirmed |
| Complete the scoping document | `https://www.security.gov.uk/policy-and-guidance/govassure/stage-1-organisational-context-essential-services-and-mission/#section_3_completing-the-scoping-document-` | As given in the PDF, including the hyphen at the end |
| Categorise essential services | `https://www.security.gov.uk/policy-and-guidance/govassure/stage-1-organisational-context-essential-services-and-mission/#section_4_categorising-essential-services` | Complete in the PDF |
| Get help to identify your essential services | `https://www.security.gov.uk/policy-and-guidance/govassure/stage-1-organisational-context-essential-services-and-mission/#section_5_get-help-to-identify-your-essential-services-` | The PDF anchor ends with a hyphen and may be cut off |

### Stage 2: Identify your in-scope systems and assign Government CAF Profiles

Use your scoping document to identify critical systems, decide which to assess and assign a Basic or Enhanced Government CAF Profile.

| Link | URL |
| --- | --- |
| Decide the systems you will assess | `https://www.security.gov.uk/policy-and-guidance/govassure/stage-2-in-scope-systems-and-assigning-target-caf-profile/#section_3_decide-the-systems-you-will-assess` |
| Document the systems for assessment | `https://www.security.gov.uk/policy-and-guidance/govassure/stage-2-in-scope-systems-and-assigning-target-caf-profile/#section_4_document-the-systems-for-assessment` |
| Choose a Basic or Enhanced Profile | `https://www.security.gov.uk/policy-and-guidance/govassure/stage-2-in-scope-systems-and-assigning-target-caf-profile/#section_5_assign-government-caf-profiles-to-critical-systems` |
| Get your scoping document approved | `https://www.security.gov.uk/policy-and-guidance/govassure/stage-2-in-scope-systems-and-assigning-target-caf-profile/#section_6_get-your-scoping-document-approved` |

### Stage 3: Complete a self-assessment

Assess each system against the CAF and gather supporting evidence. An organisation lead must create and start the self-assessment before other users can contribute.

| Link | URL | Notes |
| --- | --- | --- |
| Start or continue a self-assessment in WebCAF | `/webcaf/caf-738/self-assessment` | Live path `/self-assessment` |
| Preparing for your self-assessment | `https://www.security.gov.uk/policy-and-guidance/govassure/stage-3-self-assessment/#section_3_preparing-for-your-webcaf-self-assessment` | |
| Writing contributing outcome summaries and preparing your evidence | `https://www.security.gov.uk/policy-and-guidance/govassure/stage-3-self-assessment/govassure-detailed-contributing-outcome-summary-guidance/` | On the 2.0 start step-by-step as link 3.3 |
| Completing your self-assessment | `https://www.security.gov.uk/policy-and-guidance/govassure/stage-3-self-assessment/#section_4_completing-your-webcaf-self-assessment` | |
| Submitting your self-assessment | `https://www.security.gov.uk/policy-and-guidance/govassure/stage-3-self-assessment/#section_5_submitting-your-webcaf-self-assessment` | |

### Stage 4: Have an Independent Assurance Review

Work with an independent CRA-accredited third-party reviewer to create your Independent Assurance Review (IAR).

| Link | URL | Notes |
| --- | --- | --- |
| Manage IARs in WebCAF | `/webcaf/caf-738/have-an-iarr` | Live path `/have-an-IARR` |
| Working with your independent reviewer | `https://www.security.gov.uk/policy-and-guidance/govassure/stage-4-independent-assurance-review/` | The PDF comment was cut off. This is the complete stage 4 page from the same document |
| How your independent reviewer will verify your self-assessment | `https://www.security.gov.uk/policy-and-guidance/govassure/stage-4-independent-assurance-review/stage-4-complete-an-independent-assurance-review` | The step comment was cut off. This is the complete reviewer URL from later in the PDF |

### or: Stage 4: Have a Peer Review

The “or” is the logic step in the step-by-step pattern, so it is available to screen reader users. Work with a third-party peer reviewer to create your Peer Review.

| Link | URL |
| --- | --- |
| Manage Peer Reviews in WebCAF | `/webcaf/caf-738/have-a-peer-review` |
| Working with your peer reviewer | `https://www.security.gov.uk/policy-and-guidance/govassure/govassure-guidance/stage-4-have-a-peer-review/#section_1_working-with-your-reviewer` |
| How your peer reviewer will verify your self-assessment | `https://www.security.gov.uk/policy-and-guidance/govassure/govassure-guidance/stage-4-complete-a-peer-review-using-webcaf/` |

### Stage 5: Create a Targeted Improvement Plan

Create and submit your Targeted Improvement Plan (TIP).

| Link | URL |
| --- | --- |
| Start or continue your TIP in WebCAF | `/webcaf/caf-738/tip` |
| How to create and complete your TIP | `https://www.security.gov.uk/policy-and-guidance/govassure/stage-5-final-assessment-and-targeted-improvement-plan-get-well-plan/#section_2_start-creating-your-tip` |
| What happens when you’ve submitted your TIP | `https://www.security.gov.uk/policy-and-guidance/govassure/stage-5-final-assessment-and-targeted-improvement-plan-get-well-plan/#section_6_what-happens-next` |

## Landing pages

Each organisation landing page has the caption “Complete a WebCAF assessment”, one H1, what happens in that stage, a help link that opens in a new tab, the timeout inset, then either “Before you start” or “When the review is complete”, then Sign in. The step-by-step is in the right sidebar.

### Stage 3

H1: Stage 3: Complete a WebCAF self-assessment.

During stage 3 of the GovAssure process, you will assess your systems, gather supporting evidence and complete your self-assessment against the Cyber Assessment Framework (CAF). Your independent or peer reviewer will use the WebCAF service in stage 4 to read your responses and verify your assessment.

Help: [Get help with completing your self-assessment using WebCAF (opens in new tab)](https://www.security.gov.uk/policy-and-guidance/govassure/stage-3-self-assessment/).

Before you start, the organisation will have:

- completed a scoping document
- identified which systems to assess
- chosen the Basic or Enhanced CAF Profile for each system being assessed
- nominated a GovAssure lead to complete the self-assessment
- created a secure evidence repository within your organisation

### Stage 4, organisation, independent review

H1: Stage 4: Have an Independent Assurance Review.

During stage 4, an independent reviewer will verify the self-assessment, supporting evidence and responses against the CAF.

Add reviewers: the organisation lead creates a WebCAF account for each reviewer from Manage users, and selects “Independent assurance reviewer”. Leads can monitor reviews while the reviewer is working. Manage users links to `https://webcaf.service.security.gov.uk/view-profiles/`.

Help: [Get help with an Independent Assurance Review (opens in new tab)](https://www.security.gov.uk/policy-and-guidance/govassure/stage-4-independent-assurance-review/).

When the review is complete, the user can view the completed report and download a PDF or XLS version.

### Stage 4, organisation, peer review

H1: Stage 4: Have a Peer Review.

Same structure as the independent review. The user type is “Peer reviewer”.

Help: [Get help with a Peer Review (opens in new tab)](https://www.security.gov.uk/policy-and-guidance/govassure/govassure-guidance/stage-4-have-a-peer-review/).

### Stage 5

H1: Stage 5: Create a Targeted Improvement Plan (TIP).

In the fifth step of the GovAssure process, you create a TIP by recording actions that address the recommendations in the stage 4 review. There is a separate TIP for each system that has been assessed and reviewed.

The stage 5 page spells this “GovAssure”. The peer-review help link ends with one full stop.

Help:

- [Get help with creating a TIP in WebCAF following an IARR (opens in new tab)](https://www.security.gov.uk/policy-and-guidance/govassure/stage-5-final-assessment-and-targeted-improvement-plan-get-well-plan/)
- [Get help with creating a TIP in WebCAF following a Peer Review (opens in new tab)](https://www.security.gov.uk/policy-and-guidance/govassure/stage-5-create-a-targeted-improvement-plan-tip-peer-review-report/)

Before you start, stages 3 and 4 are complete. That means either a peer review with a finalised report, or an independent assurance review with a finalised report.

### Reviewer start pages

No sidebar step-by-step.

Independent review H1: Stage 4: Review a WebCAF self-assessment.

Use this service to review an organisation’s WebCAF self-assessment against the CAF. Help: [Get help with completing an Independent Assurance Review using WebCAF (opens in new tab)](https://www.security.gov.uk/policy-and-guidance/govassure/stage-4-independent-assurance-review/stage-4-complete-an-independent-assurance-review).

You will be able to:

- confirm the details of the system you are reviewing
- view an organisation’s self-assessment
- give your response to each indicator of good practice (IGP) statement
- provide your independent comments where the organisation has identified alternative controls or exemptions for IGPs
- provide your independent comments where your response is different to the organisation’s selection for IGPs
- write a summary for each contributing outcome
- identify risks and make recommendations for contributing outcomes
- comment on areas of good practice and suggest areas for improvement for each CAF objective
- comment on the quality of the organisation’s self-assessment and supporting evidence
- explain how and when you carried out your review

Before you start: you must be a CRA-accredited independent assurance reviewer, contracted by the organisation, with user rights to read the self-assessment. Have open the scoping document, the evidence repository, and [GovAssure’s stage 4 guidance for reviewers (opens in new tab)](https://www.security.gov.uk/policy-and-guidance/govassure/stage-4-independent-assurance-review/stage-4-complete-an-independent-assurance-review).

Peer review H1: Stage 4: Peer review a WebCAF self-assessment.

Help: [Get help with completing a Peer Review using WebCAF (opens in new tab)](https://www.security.gov.uk/policy-and-guidance/govassure/govassure-guidance/stage-4-complete-a-peer-review-using-webcaf/).

You will be able to:

- confirm the details of the system you are reviewing
- view an organisation’s self-assessment
- give your response to each indicator of good practice (IGP) statement
- write a summary for each contributing outcome
- make recommendations for contributing outcomes
- comment on areas of good practice and suggest areas for improvement
- comment on the quality of the organisation’s self-assessment and supporting evidence
- explain how and when you did your review

Before you start: you must be a peer reviewer assigned by the organisation, with user rights. Have open the scoping document, the evidence repository, and [GovAssure’s stage 4 guidance for peer reviewers (opens in new tab)](https://www.security.gov.uk/policy-and-guidance/govassure/govassure-guidance/stage-4-complete-a-peer-review-using-webcaf/).

### Session timeout, all of these pages

If you are inactive for more than 90 minutes, your session will automatically time out. This is to protect your security. Pages you have saved will be stored securely in WebCAF. Unsaved pages will not be stored.

## Content still to confirm

- Stage 1 download anchor, and the “get help” anchor if the trailing hyphen is incomplete.
- Stage 3 preparing, completing and submitting section anchors.
- Stage 4 “working with your independent reviewer” section anchor.

## Sign-off

| Check | Date |
| --- | --- |
| Content wording checked before build | |
| Content 2-eye review before go-live | |
| Product 3-eye review | |
| Cleared to publish | |
| Definition of done | |

UX and user research sign-off are not required. The prototypes were already created and tested.

## Out of scope

Analytics tags, newsletter comms, the live-service pull request, and changing the header on existing WebCAF pages.
