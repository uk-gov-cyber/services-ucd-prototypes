# System Level Access (SLA)

GovAssure leads need a dedicated Access and control page to manage who can use WebCAF for their organisation and sponsored bodies. Cyber advisers set up the organisation and systems; GA leads then manage users, system-level access and portfolio groups.

## User stories

1. **As a GA Lead**, I need an access system — baked into and across WebCAF — which allows **me** to choose which users in my government department or organisation can only see and use the systems, or groups of systems, that I have authorised them to see, so that they only have access to their designated systems that I want them to see **only**, and nothing else.

2. **As a GA Lead**, I need an access system baked into and across WebCAF that also allows me to give time-limited access to externally contracted independent reviewers, to only see, access and review the stage 4 part of self-assessments for systems that I want them to do (or that a system owner or portfolio or group leader has contracted them to review). After the time-limited access has expired, the external reviewer loses access to stage 4 and also cannot access any system information **at all** (Secure by Design principle and north star vision).

## Coverage in this prototype

Honest check of the 2-0 Access and control screens against those stories. Admin journeys are largely built; runtime enforcement of “only those systems” and post-expiry lockout is not.

### Met or partial

- **GA Lead owns who can use WebCAF for the organisation** — Met. Access and control hub and Manage users. Soft-guard keeps non–GA-lead personas off `sla-*` URLs. Where: `/webcaf/2-0/complete/access-and-control`, `/webcaf/2-0/complete/sla-view-users`.
- **Choose users in the department or organisation (and sponsored bodies)** — Met in admin UI. Add a user is on the Access and control hub and on Manage users. The add journey asks “Which organisation is this user for?” with the signed-in organisation name (HMRC for the default persona), ALB, Quango or Executive Agency. Nothing is pre-selected. Check details shows Organisation with Change. The choice is stored on the new user record. Manage users and user details do not show organisation. Mock data has no named sponsored organisations. List, user details, remove and reinstate still apply. Where: `sla-add-user`, `sla-view-users`, `sla-user-details`, `sla-remove-user`, `sla-reinstate-user`.
- **Authorise specific systems on a user’s profile** — Met in admin UI. Hub action “Add a system to that user’s profile” is visible and opens `sla-add-system-user`. Change systems from user details uses `sla-change-system-user`. Reviewers can get systems on add. User details shows assigned systems. Where: `sla-add-system-user`, `sla-change-system-user`, `sla-user-details`.
- **Authorise groups of systems** — Partial. Portfolio groups hold systems and users; Manage portfolio lists groups and links to manage-members / add-users flows; user details has a Portfolio groups card with **Change** → bespoke `sla-change-user-portfolio` (groups inferred from systems/membership). Membership does not clearly grant runtime system access. Where: `access-and-control`, `manage-portfolio`, `sla-create-portfolio`, `sla-manage-portfolio-users`, `sla-add-users-to-portfolio`, `sla-change-user-portfolio`.
- **User status lifecycle (Invited / Active / Removed)** — Met on user details and on Manage users v2. Add sets Invited; remove sets Removed (row kept); Resend invite (Invited) and Reinstate (Removed) on user details. Removed users are locked (no Change actions). Default Manage users (`sla-view-users`) has no User status column, no last logged in, and no Filter by status. Status, last logged in and Filter by status are on v2 (`sla-view-users-v2`). Footer on the default list: **Manage users with status filter (v2)**. Where: `sla-view-users`, `sla-view-users-v2`, `sla-user-details`, `sla-reinstate-user`.
- **Time-limited access field for reviewers** — Partial. Optional access end date for Peer and Independent assurance reviewers. The list shows Access ends [date] when a date is set. User details shows reviewer systems, and Access ends [date] or No access end date. Not required and not auto-enforced. User details has no Stage 4-only note. Where: add user, change role and access, Manage users, user details.
- **Independent assurance reviewer as a role** — Partial. Role exists with external-looking personas; no contract or engagement model. Where: personas and add or change role flows.
- **Policy copy about expiry after Stage 4** — Partial. Housekeeping rules sit in a details section on the hub, with draft wording that includes external reviewer access expiring 3 months after Stage 4 ends. Guidance only.

### Not met

- **Users only see and use authorised systems when working in WebCAF** — Assigned systems are not enforced on assessment or systems journeys. Soft-guard is admin-only.
- **Stage 4 only for external independent reviewers** — No stage or scope flag. Review journeys are not limited to stage 4. No Stage 4-only note was added on user details.
- **Automatic expiry and total lockout after the end date** — No auto-expire engine; no post-expiry denial of all system information (SbD north star).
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
- **GovAssure lead** — My account → Access and control + Manage users → `access-and-control` / `sla-view-users` (organisation allow-list, systems, portfolios, reviewer end dates). Default Manage users does not show user status; v2 does.

## As-is

Before the SLA work, Manage users under My account supported add, check and remove at organisation level. Roles included GovAssure lead, Organisation user, Peer reviewer and Independent assurance reviewer. There was no GA-lead Access and control hub, no assigning systems to a user’s profile, no portfolio groups of users, no optional end date for reviewer access, and no Invited / Active / Removed status on the allow list.

## To-be (2-0 prototype)

### Entry

- My GovAssure lead account (HMRC): `/webcaf/2-0/complete/my-account-ga-lead`
- Access and control: `/webcaf/2-0/complete/access-and-control`
- Manage users (default, no status column): `/webcaf/2-0/complete/sla-view-users`
- Manage users with status filter (v2): `/webcaf/2-0/complete/sla-view-users-v2`
- Manage portfolio: `/webcaf/2-0/complete/manage-portfolio`
- Role switcher: `/webcaf/2-0/complete/org-change`

The My account related links are **Access and control** and **Manage users**. Soft-guard still redirects non–GA-lead personas away from `access-and-control` and `sla-*` URLs.

### Access and control hub

H1 is **Access and control**. There is no HMRC caption and no “You are the GovAssure lead…” identity line.

One details section, **About your role**, contains:

- You are responsible for setting up new users for both your own organisation and any ALB, Quango or Executive Agency which is sponsored and funded by your government department.
- **You can:**
  - Set up a new user.
  - Delete an existing user.
  - Set up a group of users to get access to a specific portfolio of systems or a directorate within [organisation]. This group can be aligned to business units and systems.
  - Set up an independent or peer reviewer with specific access (single or multiple systems) and an optional end date for revoking access.

**What would you like to do?** is a 7-item icon action list:

1. **Manage portfolio groups** → `manage-portfolio`
2. **Manage users** → `sla-view-users`
3. **Add a user** → `sla-add-user`
4. **Add a system to that user’s profile** → `sla-add-system-user` (visible)
5. **Create a portfolio group of users** → `sla-create-portfolio`
6. **Add a user(s) to your portfolio group of users** → `manage-portfolio`
7. **Delete a user** → `sla-view-users`

**WebCAF housekeeping rules to follow:** is a details section below the list, with draft wording.

### Manage portfolio

**Manage portfolio** lists portfolio groups (Tax portfolio; Customs and borders) with systems in each row. Primary CTA **Create portfolio** opens `sla-create-portfolio`. Each row has **Manage** → `sla-manage-portfolio-users` (edit current members) and **Add** → `sla-add-users-to-portfolio?portfolioId=` (portfolio-specific add-users page for that group only). Missing `portfolioId` redirects to Manage portfolio. Back and **Return to Access and control** go to the hub.

### Actions

1. **Add a user** (from Access and control or Manage users) — organisation (own organisation name, ALB, Quango or Executive Agency; nothing pre-selected), name, email, role. Peer and Independent assurance reviewers can also select systems and an optional access end date. Check details shows Organisation with Change. Confirm creates an **Invited** user on the allow list and stores organisation on that record. Organisation is not shown on Manage users or user details.
2. **Add a system to that user’s profile** — visible on the hub; `sla-add-system-user`. Change systems from user details uses `sla-change-system-user`.
3. **Create a portfolio group of users** — name, directorate or portfolio, systems in the group, check, confirm.
4. **Add users to a portfolio group** — from the hub this opens Manage portfolio, then choose a group, choose users, check, confirm (bulk; not the same as the per-user change flow).
5. **View / change / remove a user** — Delete a user on the hub opens Manage users. Open a user from the list (`sla-user-details`). Change key details, role and access, systems, or **portfolio groups** (`sla-change-user-portfolio` — bespoke, groups inferred from systems/membership). Remove (`sla-remove-user`) sets status to **Removed** (row kept). Removed users cannot be changed; they can be reinstated (`sla-reinstate-user`). Invited users can **Resend invite** from user details.

### Manage users list

Default (`sla-view-users`):

- Columns: **Name and email** | **Role** | **Portfolios and systems** (sortable)
- No **User status** column, no last logged in, and no Filter by status
- Name is a link; email sits under the name
- Role shown as coloured tags; Access ends [date] under the role when a reviewer end date is set
- Portfolios: one line per portfolio with `(system count)`; fall back to unmatched system names or None
- Header actions: **Add a user**, **Manage portfolio**
- Filters: search (name or email), role; pagination (20 per page)
- Organisation is not shown on the list
- Footer: **Manage users with status filter (v2)**
- Return link: **Return to my account**

v2 (`sla-view-users-v2`):

- Same columns plus **User status**
- Status badges Invited / Active / Removed, with added / removed / reinstated / last logged in meta
- Filter by status, as well as search and role
- Footer: **Manage users without status filter (v1)**

**Resend invite** and **Reinstate** live on user details. Reinstate uses a confirm page with optional reason and declaration. Removed users have no Change actions.

### User details

- Key details, role and access, systems, portfolio groups, and status
- Reviewer systems are visible; Peer and Independent assurance reviewers show Access ends [date] or No access end date
- Organisation is not shown
- No Stage 4-only note

### Journey map placement

After the Cyber adviser has set up the organisation and systems, HMRC GA leads use Access and control before system owners and reviewers work on self-assessments, reviews and TIPs.

## What this prototype does not do

- Enforce assigned systems when users work on assessments or systems lists (story 1 north star)
- Limit external independent reviewers to stage 4 only
- Automatically expire reviewer access after Stage 4 or after the end date, or lock them out of all system information afterwards (story 2 SbD north star)
- Let system owners or portfolio leaders assign reviewer access
- Real RBAC beyond persona soft-guards on SLA admin URLs
- Named sponsored organisations, or showing organisation on Manage users or user details after add
- Change or merge the Cyber adviser Manage users journey (`view-users2`)
