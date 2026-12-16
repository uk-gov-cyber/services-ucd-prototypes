---
name: SLA access control
overview: Add a GovAssure-lead-only Access & control hub in WebCAF 2-0 (the missing page from the draft), wire it from a GA-lead My account, reuse existing add/delete user flows where possible, and stub the new system-assignment and portfolio-group journeys that today’s Manage users does not cover.
todos:
  - id: sla-hub
    content: Create 2-0 Access & control hub from draft copy (HMRC / Joe Bloggs GA lead) with five CTA links
    status: completed
  - id: sla-entry
    content: Add GA-lead My account entry + complete/index + versions.js quick link
    status: completed
  - id: sla-mock
    content: Add HMRC / users / systems / portfolio seed mock for SLA pages
    status: completed
  - id: sla-user-flows
    content: Wire Add/Delete user to existing complete flows; HMRC captions; reviewer optional end date
    status: completed
  - id: sla-system-portfolio
    content: "Thin pages: add system to user profile; create portfolio group; add users to portfolio"
    status: completed
  - id: sla-docs
    content: Add documentation/SLA + last-updated sync (hub + VERSION_META)
    status: completed
isProject: false
---

# System Level Access (SLA) — first prototype slice

## Context from the attachments

The draft marks a **missing internal page for GA leads only**: “WebCAF’s user access and management for **HMRC**”, with Joe Bloggs as GovAssure lead. Capabilities called out:

- Set up / delete users (own org + sponsored ALB / Quango / Executive Agency)
- Portfolio groups of users aligned to systems / directorates within HMRC
- Independent or peer reviewer access to one or more systems, with optional end date
- Housekeeping: audit allow-list; remove leavers / expired reviewers; external reviewer access expires **3 months after end of Stage 4**

Green CTAs on the draft: **Add a user**, **Add a system to that user’s profile**, **Create a portfolio group of users**, **Add a user(s) to your portfolio group**, **Delete a user**.

The journey map places this page after Cyber Adviser org/system setup, at the HMRC GA Lead branch (Tax / Customs / Borders / VVIP / Fraud portfolios). The ideation board reinforces Lead → systems → SA/TIP, plus Ops / reviewer roles.

```mermaid
flowchart LR
  cyberAdviser[CyberAdviser_org_systems]
  gaLeadHub[GA_lead_Access_and_control]
  addUser[Add_or_Delete_user]
  addSystem[Add_system_to_user]
  portfolio[Portfolio_group_flows]
  reviewer[Reviewer_access_end_date]
  cyberAdviser --> gaLeadHub
  gaLeadHub --> addUser
  gaLeadHub --> addSystem
  gaLeadHub --> portfolio
  gaLeadHub --> reviewer
```

## What already exists (reuse)

| Need | Today |
|------|--------|
| My account + Manage users | [`my-account-dept.html`](app/views/webcaf/2-0/complete/my-account-dept.html) → [`view-users2.html`](app/views/webcaf/2-0/complete/view-users2.html); service nav → `/complete/my-account-dept` |
| Add / check / remove user | [`add-user.html`](app/views/webcaf/2-0/complete/add-user.html), `check-user`, `remove-user` + routes in `complete/routes/routes.js` |
| Roles on add-user | GovAssure lead, Organisation user, Peer reviewer, Independent assurance reviewer |
| Systems list | `view-systems-2`, `add-system-ca` (org systems — **not** per-user assignment) |

**Gaps:** no GA-lead Access & control page; no user↔system assignment; no portfolio groups; no reviewer end-date; mock org is “Other - Support” / CAA / DSIT — not HMRC; Manage users table is DSIT-hardcoded.

## Scope for this plan (default first slice)

Build the **missing hub** plus **thin journeys** for the five CTAs in **2-0 only**. Full multi-step portfolio polish and ALB multi-org switching can follow once the hub and system-assignment pattern land.

Assumptions (stated):
- Entry is a **GA-lead My account** that links to Access & control; Cyber adviser **Manage users** stays as-is.
- Org mock for this journey is **HMRC**; signed-in user **Joe Bloggs** as GovAssure lead.
- Documentation slug **`SLA`** (no CAF ticket number supplied yet) under `documentation/SLA/` + version-contents listing.

## Information architecture

**New hub:** `/webcaf/2-0/complete/access-and-control`  
File: [`app/views/webcaf/2-0/complete/access-and-control.html`](app/views/webcaf/2-0/complete/access-and-control.html)

Content (from draft, GOV.UK patterns — not green “button paint”):
- H1: WebCAF’s user access and management for HMRC
- Lead statement: You are the GovAssure lead user for your organisation – **Joe Bloggs** (HMRC)
- Responsibility paragraph (own org + sponsored ALB/Quango/EA)
- “You can:” bullet list (four capabilities)
- Inset or warning-style housekeeping (audit; remove leavers/expired reviewers; 3-month Stage 4 expiry note)
- Action list as secondary buttons / task links matching the five CTAs

**GA-lead My account:** new or adapted page e.g. [`my-account-ga-lead.html`](app/views/webcaf/2-0/complete/my-account-ga-lead.html)
- Title/copy as GovAssure lead for HMRC (not “Cyber adviser”)
- Sidebar: **Access and control** (primary), organisation details, previous submissions
- Optionally keep a “Manage users” deep-link into the users table used by Access & control
- Point service-nav `accountHome` for this persona at this page when demoing SLA (or document a prototype switcher link from [`complete/index.html`](app/views/webcaf/2-0/complete/index.html) “GovAssure lead → Access and control”)

## CTA journeys

1. **Add a user** → reuse [`add-user.html`](app/views/webcaf/2-0/complete/add-user.html) / check-user; retarget captions/org to **HMRC**; back link to Access & control; after check, return to hub or users list.
2. **Delete a user** → reuse [`remove-user.html`](app/views/webcaf/2-0/complete/remove-user.html) / view-users table; HMRC-flavoured user rows instead of DSIT-only sample where this journey is entered from SLA.
3. **Add a system to that user’s profile** (new) — short flow:
   - Select user (from HMRC allow-list)
   - Select one or more systems (from HMRC mock systems: e.g. MTD Signup / Chocs / Agent Services, ITSA, Corporation Tax — names from ideation board)
   - Check answers → confirmation → back to hub
4. **Create a portfolio group of users** (new, thin) — name + directorate/portfolio + systems in group → check → confirmation.
5. **Add a user(s) to your portfolio group** (new, thin) — pick group → pick users → check → confirmation.

Reviewer **optional end date** and multi-system access: fold into **Add a user** when role is Peer / Independent reviewer (extra fields on add-user or a follow-on page in this slice), matching draft capability 4.

Prototype Kit: static Nunjucks + session/`data` where routes already post; no real auth — GA-lead-only is communicated in copy and entry points, not enforced.

## Mock data

Extend [`app/views/webcaf/2-0/data.js`](app/views/webcaf/2-0/data.js) (or a small `sla-mock.js` required by the new pages) with:
- `organisationName: 'HMRC'`, role GovAssure lead, Joe Bloggs
- Sample users allow-list (mix of org users + reviewers)
- Sample systems / portfolios (Tax / MTD / etc.)
- Optional `portfolioGroups: []` seed for the thin portfolio pages

Keep existing Cyber adviser mocks intact for other journeys.

## Discovery surfaces

- [`app/webcaf/versions.js`](app/webcaf/versions.js): quick link “System Level Access (Access and control)” → hub URL; add `SLA` to `DOCUMENTATION_SLUGS`
- [`documentation/SLA/index.md`](documentation/SLA/index.md) + mirrored [`app/views/documentation/SLA/index.html`](app/views/documentation/SLA/index.html): problem (missing GA-lead access page), as-is Manage users limits, to-be hub + CTAs, link to prototype; note journey-map placement
- Last-updated **14 December 2026** on hub ([`app/views/index.html`](app/views/index.html)) and `VERSION_META` in `versions.js` per [`.cursor/rules/last-updated.mdc`](.cursor/rules/last-updated.mdc)

## Explicitly out of scope for this slice

- 1-0 mirroring
- Live WebCAF `view-profiles` parity
- Real expiry automation (document the 3-month rule in copy only)
- Full ALB multi-org switcher UX beyond the responsibility sentence
- Replacing Cyber adviser Manage users

## Implementation order

1. Mock data + Access & control hub page (draft content → GOV.UK components)
2. GA-lead My account + complete/index entry + version-contents / SLA docs
3. Wire Add / Delete to existing user flows with HMRC context + reviewer end-date fields
4. New thin flows: add system to user; create portfolio; add users to portfolio
5. Pass over copy against draft; update last-updated dates
