---
name: Persona role switcher
overview: Build a 2-0 role switcher (MoJ identity bar Change + My organisations Login as, footer Switch user type). Default persona is Joe Bloggs HMRC GovAssure lead. Keep Cyber adviser Manage users (view-users2) and GA-lead Access and control / org Manage users (sla-view-users) as separate areas — no nav merge.
todos:
  - id: personas-mock
    content: Add personas.js with persona records (permissions, orgs, accountHref, identity-bar fields); wire into data.js
    status: completed
  - id: session-persona
    content: Persist prototypePersona in 2-0 session; default ga-lead; drive header, identity bar, and accountHome from active persona
    status: completed
  - id: identity-org-switch
    content: Shared moj-identity-bar partial + evolve org-change My organisations table (Login as / Logged in) for all personas; footer Switch user type links here
    status: completed
  - id: keep-nav-separate
    content: Keep GA-lead sidebar Access and control + Manage users (sla-view-users); Cyber adviser Manage users stays on view-users2 — no merge
    status: completed
  - id: account-variants
    content: Org-user My account + wire peer/indy/cyber homes to persona data; soft-guard SLA admin URLs by persona
    status: completed
  - id: sla-docs-switch
    content: Update documentation/SLA (index.html + index.md) and complete/index for role switcher, two Manage users areas, soft guards; sync last-updated
    status: completed
isProject: false
---

# Persona role switcher (2-0)

## Goal

- **Default logged-in user:** Joe Bloggs, HMRC, **GovAssure lead**.
- **Build the role switcher** using patterns already in the prototype:
  - **MoJ identity bar** — Logged in / Role / Organisation + **Change**
  - **My organisations** table — **Logged in** vs **Login as …**
  - **Footer (2-0):** **Switch user type** → same My organisations page
- **Do not merge** Access and control with Manage users. Keep two distinct user-management areas.

## Two separate Manage users areas (no merge)

| Who | Entry | Path | Purpose |
|-----|--------|------|---------|
| **Cyber adviser** | My account sidebar **Manage users** | [`view-users2`](app/views/webcaf/2-0/complete/view-users2.html) (+ add-user flow) | Create / manage GovAssure leads and other user types across the support journey |
| **GovAssure lead** | My account sidebar **Access and control** + **Manage users** | [`access-and-control`](app/views/webcaf/2-0/complete/access-and-control.html) hub; list at [`sla-view-users`](app/views/webcaf/2-0/complete/sla-view-users.html) | Org-perspective allow-list: add/remove users for **their organisation**, assign systems, portfolios, reviewer end dates |

On [`my-account-ga-lead.html`](app/views/webcaf/2-0/complete/my-account-ga-lead.html) keep **both** sidebar links as today:

- Access and control → `access-and-control`
- Manage users → `sla-view-users` (org SLA list — not `view-users2`)

Cyber adviser My account keeps Manage users → `view-users2`.

## Existing patterns to reuse

1. **Identity bar** (e.g. reviewer My account): Logged in / Role / Organisation + **Change**
2. **My organisations** ([`org-change.html`](app/views/webcaf/2-0/complete/org-change.html)): **Logged in** vs **Login as {role}**

```mermaid
flowchart TB
  footerLink[Footer_Switch_user_type]
  identityChange[Identity_bar_Change]
  orgTable[My_organisations_Login_as]
  sessionPersona[session_prototypePersona]
  myAccount[My_account_by_persona]
  footerLink --> orgTable
  identityChange --> orgTable
  orgTable --> sessionPersona --> myAccount
  myAccount --> identityBar[moj-identity-bar_shows_active]
```

## 1. Mock data: personas and permissions

Add [`app/views/webcaf/2-0/personas.js`](app/views/webcaf/2-0/personas.js); export via [`data.js`](app/views/webcaf/2-0/data.js). Keep [`sla-mock.js`](app/views/webcaf/2-0/sla-mock.js) for the HMRC allow-list.

| id | Name | Role label | Organisation | accountHref | Permissions (prototype) |
|----|------|------------|--------------|-------------|-------------------------|
| `ga-lead` | Joe Bloggs | GovAssure lead | HMRC | `complete/my-account-ga-lead` | Access and control + org Manage users (`sla-view-users`); assessments; org details |
| `org-user` | Amira Khan | Organisation user | HMRC | `complete/my-account-org-user` | Continue drafts; view assessments sent for review — no Access and control / org Manage users |
| `peer-reviewer` | Priya Nair (or existing peer mock) | Peer reviewer | Align with peer journey org | `peer-review/my-account` | Review SA; peer report |
| `indy-reviewer` | Simon Wolensky (match identity bar) | Independent assurance reviewer | DBT / Cabinet Office | `review/my-account` | Review SA; IAR; multi-org Change |
| `cyber-adviser` | Joe Bloggs | Cyber adviser | Other - Support | `complete/my-account-dept` | Systems; **Manage users** via `view-users2` |

Each record: `id`, `name`, `email`, `role`, `organisationName`, `accountHref`, `capabilities[]`, optional `systems[]`, `accessEndDate`, optional `organisations[]` for multi-org (indy/peer).

Default session persona: **`ga-lead`**.

## 2. Session and locals

In [`mount-version.js`](app/webcaf/mount-version.js) for `2-0`:

- `prototypePersona` on version session (default `ga-lead`).
- Locals: `activePersona`, `headerAccountHref`, `genericHeaderUser` (and/or identity bar from persona).
- POST/GET from My organisations **Login as** sets persona + redirects to `accountHref`.
- Service nav **My account** follows `activePersona.accountHref`.

## 3. Shared MoJ identity bar

New include e.g. [`app/views/includes/webcaf-identity-bar.njk`](app/views/includes/webcaf-identity-bar.njk):

- Renders `moj-identity-bar` from `activePersona`.
- **Change** → `/webcaf/2-0/complete/org-change`.
- Use on GA lead, org-user, cyber adviser account pages; refactor reviewer My accounts to the same partial + persona data.

## 4. Evolve My organisations (org-change) as the switcher

Rewrite [`org-change.html`](app/views/webcaf/2-0/complete/org-change.html) to be **data-driven** from `mock.personas`:

- Caption **My organisations**.
- One row per persona (and per org where needed): Organisation name | Action.
- Current: **Logged in** / **Logged in as {role}**.
- Others: **Login as {role}** → set session → persona home.
- Cover HMRC GA lead / org user, Other - Support Cyber adviser, and reviewer rows in one table.

Footer **Switch user type** and identity-bar **Change** both land here.

## 5. Nav: keep separate (explicit non-goal)

**Out of this slice:** merging Access and control into a single Manage users link.

**In scope:** leave GA-lead sidebar with both links; leave Cyber adviser on `view-users2`. Soft-guard only: non–`ga-lead` hitting `access-and-control` / `sla-*` redirects to their My account with a short notice. Cyber adviser `view-users2` remains available for the cyber-adviser persona.

## 6. My account variations + guards

- **GA lead:** `my-account-ga-lead` + identity bar + Access and control + Manage users (`sla-view-users`).
- **Organisation user:** new `my-account-org-user.html` (drafts / sent for review only).
- **Peer / Indy:** existing journey My accounts, persona-driven identity bar.
- **Cyber adviser:** `my-account-dept` + identity bar + Manage users (`view-users2`).

## 7. Footer (2-0)

- Keep Manage your prototype / Clear data.
- Add **Switch user type** → evolved org-change.

## 8. Docs — update SLA documentation page

Update both surfaces so they stay in sync:

- [`app/views/documentation/SLA/index.html`](app/views/documentation/SLA/index.html) (the Documentation → System Level Access page you highlighted)
- [`documentation/SLA/index.md`](documentation/SLA/index.md)

**Content to add / revise:**

- **Role switcher** — default persona is Joe Bloggs / HMRC / GovAssure lead; switch via MoJ identity bar **Change**, My organisations **Login as**, and footer **Switch user type** → `complete/org-change`.
- **Two separate Manage users areas** (do not merge):
  - Cyber adviser: My account → Manage users → `view-users2` (create GA leads and other types)
  - GA lead: My account → Access and control + Manage users → `access-and-control` / `sla-view-users` (org allow-list)
- **Entry** — keep GA-lead links; add switcher entry points and note soft-guards for non–GA-lead hitting `sla-*`.
- **What this prototype does not do** — keep “does not change Cyber adviser Manage users”; adjust the old “copy and entry points only” line if soft-guards land; still no real RBAC / auto-expiry.
- Also light notes on [`complete/index.html`](app/views/webcaf/2-0/complete/index.html) for the switcher.
- Last-updated hub + `VERSION_META` → **14 December 2026** if needed.

## Out of scope

- Merging Access and control with Manage users
- Real RBAC
- 1-0 mirroring
- Auto-expiring reviewer access

## Implementation order

1. `personas.js` + session default `ga-lead`
2. Shared identity-bar include; evolve org-change to data-driven Login as / Logged in
3. Footer Switch user type → org-change
4. Wire account homes + soft guards; keep nav separate
5. Docs / last-updated
