# System Level Access (SLA)

GovAssure leads need a dedicated Access and control page to manage who can use WebCAF for their organisation and sponsored bodies. Cyber advisers set up the organisation and systems; GA leads then manage users, system-level access and portfolio groups.

## User stories

1. **As a GA Lead**, I need an access system — baked into and across WebCAF — which allows **me** to choose which users in my government department or organisation can only see and use the systems, or groups of systems, that I have authorised them to see, so that they only have access to their designated systems that I want them to see **only**, and nothing else.

2. **As a GA Lead**, I need an access system baked into and across WebCAF that also allows me to give time-limited access to externally contracted independent reviewers, to only see, access and review the stage 4 part of self-assessments for systems that I want them to do (or that a system owner or portfolio or group leader has contracted them to review). After the time-limited access has expired, the external reviewer loses access to stage 4 and also cannot access any system information **at all** (Secure by Design principle and north star vision).

## Coverage in this prototype

Honest check of the 2-0 Access and control screens against those stories. Admin journeys are largely built; runtime enforcement of “only those systems” and post-expiry lockout is not.

### Met or partial

- **GA Lead owns who can use WebCAF for the organisation** — Met. Access and control hub and Manage users. Soft-guard keeps non–GA-lead personas off `sla-*` URLs. Where: `/webcaf/2-0/complete/access-and-control`, `/webcaf/2-0/complete/sla-view-users`.
- **Choose users in the department or organisation (and sponsored bodies)** — Met in admin UI. Add user from Manage users (not the Access and control hub); list, user details, remove and reinstate. Where: `sla-add-user`, `sla-view-users`, `sla-user-details`, `sla-remove-user`, `sla-reinstate-user`.
- **Authorise specific systems on a user’s profile** — Met in admin UI. Change systems from user details; reviewers can get systems on add. Hub card “Add a system to that user’s profile” exists but is visually hidden (`govuk-!-display-none`); route `sla-add-system-user` remains. Where: `sla-change-system-user`, `sla-user-details` (and hidden `sla-add-system-user`).
- **Authorise groups of systems** — Partial. Portfolio groups hold systems and users; Manage portfolio lists groups and links to manage-members / add-users flows; user details has a Portfolio groups card with **Change** → bespoke `sla-change-user-portfolio` (groups inferred from systems/membership). Membership does not clearly grant runtime system access. Where: `access-and-control`, `sla-create-portfolio`, `sla-manage-portfolio-users`, `sla-add-users-to-portfolio`, `sla-change-user-portfolio`.
- **User status lifecycle (Invited / Active / Removed)** — Met. Add sets Invited; remove sets Removed (row kept); Resend invite (Invited) and Reinstate (Removed) on user details; filters by status on Manage users. Removed users are locked (no Change actions). Where: `sla-view-users`, `sla-user-details`, `sla-reinstate-user`.
- **Time-limited access field for reviewers** — Partial. Optional access end date for Peer and Independent assurance reviewers; shown on list and details. Not required and not auto-enforced. Where: add user, change role and access, Manage users.
- **Independent assurance reviewer as a role** — Partial. Role exists with external-looking personas; no contract or engagement model. Where: personas and add or change role flows.
- **Policy copy about expiry after Stage 4** — Partial. Hub guidance says external reviewer access expires 3 months after Stage 4 ends. Guidance only.

### Not met

- **Users only see and use authorised systems when working in WebCAF** — Assigned systems are not enforced on assessment or systems journeys. Soft-guard is admin-only.
- **Stage 4 only for external independent reviewers** — No stage or scope flag. Review journeys are not limited to stage 4.
- **Automatic expiry and total lockout after the end date** — No auto-expire; no post-expiry denial of all system information (SbD north star).
- **System owner or portfolio leader as assigners** — Only the GA Lead admin journey assigns reviewers in this prototype.
- **Baked into WebCAF as a full access system** — Admin model yes; runtime RBAC no.

## Role switcher (2-0)

The default signed-in persona is **Joe Bloggs**, **HMRC**, **GovAssure lead**. The MoJ header user line (name, role, organisation) appears only after a successful sign-in (`headerSignedOut` false once session email is set). Switch roles using:

- MoJ identity bar **Change** on My account pages
- My organisations table — **Login as {role}** / **Logged in as {role}** at `/webcaf/2-0/complete/org-change`
- Footer link **Switch user type** (same page)

Personas: GovAssure lead (HMRC), Organisation user (HMRC), Peer reviewer, Independent assurance reviewer (Cabinet Office / Department for Business & Trade), **Cyber adviser** (**GSU Support**, org type **Executive agency** — renamed from Other - Support). Organisation captions and related copy use `organisationName` from the active persona.

## Two separate Manage users areas

These are not merged:

- **Cyber adviser** — My account → Manage users → `view-users2` (create GovAssure leads and other user types; GSU Support)
- **GovAssure lead** — My account → Manage portfolio + Manage users → `access-and-control` / `sla-view-users` (organisation allow-list, systems, portfolios, reviewer end dates, user status)

## As-is

Before the SLA work, Manage users under My account supported add, check and remove at organisation level. Roles included GovAssure lead, Organisation user, Peer reviewer and Independent assurance reviewer. There was no GA-lead Access and control hub, no assigning systems to a user’s profile, no portfolio groups of users, no optional end date for reviewer access, and no Invited / Active / Removed status on the allow list.

## To-be (2-0 prototype)

### Entry

- My GovAssure lead account (HMRC): `/webcaf/2-0/complete/my-account-ga-lead`
- Manage portfolio: `/webcaf/2-0/complete/access-and-control` (sidebar label; URL unchanged)
- Manage users: `/webcaf/2-0/complete/sla-view-users`
- Role switcher: `/webcaf/2-0/complete/org-change`

**Manage portfolio** lists portfolio groups (Tax portfolio; Customs and borders) with systems in each row. Primary CTA **Create portfolio** opens `sla-create-portfolio`. Each row has **Manage** → `sla-manage-portfolio-users` (edit current members) and **Add** → `sla-add-users-to-portfolio?portfolioId=` (portfolio-specific add-users page for that group only). Missing `portfolioId` redirects to Manage portfolio. Soft-guard still redirects non–GA-lead personas away from `access-and-control` and `sla-*` URLs.

### Actions

1. **Add a user** (from Manage users) — name, email, role. Peer and Independent assurance reviewers can also select systems and an optional access end date. Confirm creates an **Invited** user on the allow list.
2. **Add a system to that user’s profile** — journey still available at `sla-add-system-user` but not linked from the visible hub. Change systems from user details uses `sla-change-system-user`.
3. **Create a portfolio group of users** — name, directorate or portfolio, systems in the group, check, confirm.
4. **Add users to a portfolio group** — choose a group, choose users, check, confirm (bulk; not the same as the per-user change flow).
5. **View / change / remove a user** — open a user from Manage users (`sla-user-details`). Change key details, role and access, systems, or **portfolio groups** (`sla-change-user-portfolio` — bespoke, groups inferred from systems/membership). Remove (`sla-remove-user`) sets status to **Removed** (row kept). Removed users cannot be changed; they can be reinstated (`sla-reinstate-user`). Invited users can **Resend invite** from user details.

### Manage users list

- Columns: **Name and email** | **Role** | **Portfolios and systems** | **User status** (sortable)
- Name is a link; email sits under the name
- Portfolios: one line per portfolio with `(system count)`; fall back to unmatched system names or None
- Role shown as coloured tags at 16px; column widths adjusted (fixed table layout)
- Filters: search (name or email), role, status; pagination (20 per page)
- Status meta on the list (added / removed / reinstated / last logged in). **Resend invite** and **Reinstate** live on user details. Reinstate uses a confirm page with optional reason and declaration. Removed users have no Change actions
- Return link: **Return to my account** → `my-account-ga-lead` (also on some confirm pages)

### Journey map placement

After the Cyber adviser has set up the organisation and systems, HMRC GA leads use Access and control before system owners and reviewers work on self-assessments, reviews and TIPs.

## What this prototype does not do

- Enforce assigned systems when users work on assessments or systems lists (story 1 north star)
- Limit external independent reviewers to stage 4 only
- Automatically expire reviewer access after Stage 4 or after the end date, or lock them out of all system information afterwards (story 2 SbD north star)
- Let system owners or portfolio leaders assign reviewer access
- Real RBAC beyond persona soft-guards on SLA admin URLs
- Full ALB multi-org switching beyond the responsibility sentence and independent reviewer org rows
- Change or merge the Cyber adviser Manage users journey (`view-users2`)
- Surface “Add a system to that user’s profile” on the Access and control hub (route kept; card hidden)
