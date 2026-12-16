---
name: User status column
overview: Add Invited / Active / Removed status to SLA Manage users (mock + session mutations), with a Status column matching the attached design, Resend invite and Reinstate inline feedback, and non-editable Removed users.
todos:
  - id: mock-status
    content: Add status + statusMeta to sla-mock users; session-backed slaUsers clone helpers
    status: completed
  - id: table-status-col
    content: Status column UI (tags, meta, Resend/Reinstate); name plain when Removed; sortable + colspan
    status: completed
  - id: routes-mutations
    content: Wire remove→Removed, add→Invited, resend + reinstate routes; keep flashes
    status: completed
  - id: inline-js
    content: Inline animation for Resend invite and Reinstate with progressive enhancement
    status: completed
  - id: details-lock
    content: Lock Change/Remove on user details when Removed; Reinstate path
    status: completed
  - id: status-filter
    content: Add Filter by status to Manage users GET filters
    status: completed
isProject: false
---

# User status (Invited / Active / Removed)

## Context
- Table today: Name (always linked) | Email | Role — no status ([`sla-view-users.html`](app/views/webcaf/2-0/complete/sla-view-users.html)).
- Mock users in [`sla-mock.js`](app/views/webcaf/2-0/sla-mock.js) have no `status`; add/remove only set success **flashes** and do **not** change the list.
- Attached design: Status tags (Invited pink/red, Active green, Removed grey) + metadata + Resend invite / Reinstate; Removed names are plain text (not links).

## Decisions (locked)
- **Status is a 4th sortable column** (after Role).
- **Remove sets `status: 'Removed'`** and keeps the row (does not delete).
- **Add user sets `status: 'Invited'`** with “added by” = current persona name + today’s date.
- **Reinstate → `Active`** with optional “User reinstated by … on …” meta.
- **Actor names** come from the signed-in persona (`prototypePersona` display name, e.g. Joe Bloggs).
- Seed mock mix: mostly Active, several Invited, a few Removed (so all three states are visible without interacting).

## Data model
Extend each user in mock + session overlay:

```js
status: 'Active' | 'Invited' | 'Removed',
statusMeta: {
  by: 'Joe Bloggs',           // who invited / removed / reinstated
  at: '11 June 2024',         // or “today at 11:59am” style for recent remove
  kind: 'invited' | 'removed' | 'reinstated'  // drives meta copy
}
```

**Session-backed list:** On first status mutation (add/remove/reinstate/resend), clone `mock.sla.users` into `req.session.slaUsers` and read/write that clone thereafter (helpers next to `getSlaUsers` / `findSlaUser` in routes or `sla-mock.js`). Static mock remains the seed.

## Table UI ([`sla-view-users.html`](app/views/webcaf/2-0/complete/sla-view-users.html))
- **Name:** link to user details if Active or Invited; plain text if Removed.
- **Status cell:**
  - Invited → `govuk-tag--red` (or pink equivalent) + “New user added by {by} on {date}” + **Resend invite** link
  - Active → `govuk-tag--green`; show reinstated meta only when `kind === 'reinstated'`
  - Removed → `govuk-tag--grey` + “User removed by {by}, {when}” + **Reinstate** link
- Keep role tags + access-end hint; update empty-state `colspan` to 4.
- Sortable: `aria-sort` + `data-sort-value` on Status.

## Inline animation (Resend / Reinstate)
Small page script (or include under 2-0) for status actions:
1. Click **Resend invite** → prevent full navigation; briefly replace link with “Invite sent” (fade/check), then restore link; optional quiet POST to record resend time in session.
2. Click **Reinstate** → POST/fetch that sets Active + reinstated meta; animate row (tag grey→green, meta update, remove Reinstate, restore name link) without relying on a full-page MoJ banner for that action.

Use progressive enhancement: `href` still hits real routes so it works without JS; JS enhances to inline update.

## Routes ([`routes/routes.js`](app/views/webcaf/2-0/complete/routes/routes.js))
- **POST `/sla-remove-user`:** set user `Removed` + meta (by persona, “today at …”); keep existing MoJ success flash on Manage users.
- **POST `/sla-view-users` (add confirm):** append or mark new user as `Invited` in session list (prototype: push a new user object from form fields) + keep add-success flash.
- **POST `/sla-resend-invite`:** `userId` required; Invited only; update `statusMeta.at` (prototype); redirect or JSON `{ ok: true }` for inline JS.
- **POST `/sla-reinstate-user`:** `userId` required; Removed only → Active + reinstated meta; redirect or JSON for inline JS.
- Soft-guard already covers `sla-*`.

## User details ([`sla-user-details.html`](app/views/webcaf/2-0/complete/sla-user-details.html))
- If Removed: no Change card actions, no warning Remove; show short notice that the user is removed and link/button to Reinstate (same route).
- If Invited/Active: keep current Change / Remove behaviour.

## Filter (light touch)
Extend “Filter by role” area with **Filter by status** (All / Invited / Active / Removed) on the same GET form so Removed/Invited rows are easy to find after pagination.

## Files to touch
- [`app/views/webcaf/2-0/sla-mock.js`](app/views/webcaf/2-0/sla-mock.js) — seed statuses + helpers if useful
- [`app/views/webcaf/2-0/complete/routes/routes.js`](app/views/webcaf/2-0/complete/routes/routes.js) — session users, remove/add/resend/reinstate
- [`app/views/webcaf/2-0/complete/sla-view-users.html`](app/views/webcaf/2-0/complete/sla-view-users.html) — Status column + actions
- [`app/views/webcaf/2-0/complete/sla-user-details.html`](app/views/webcaf/2-0/complete/sla-user-details.html) — lock Removed
- [`app/assets/sass/application.scss`](app/assets/sass/application.scss) — status cell + inline feedback styles
- New small JS (e.g. under `app/assets/javascripts/` or existing application.js) for Resend/Reinstate animation
- Update last-updated hub + `VERSION_META` to **14 December 2026** if not already

## Out of scope
- Real email sending
- Phone column from BUS design
- Separate confirm page for Reinstate
