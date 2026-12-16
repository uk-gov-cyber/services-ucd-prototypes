---
name: SLA docs user stories
overview: Update the System Level Access documentation to include the two attached GA Lead user stories and a coverage check of the current 2-0 prototype against them, keeping markdown and HTML in sync.
todos:
  - id: add-stories
    content: Add User stories section (both GA Lead stories) to SLA md + html
    status: completed
  - id: coverage-check
    content: Add Met/partial vs Not met coverage against current 2-0 SLA prototype
    status: completed
  - id: refresh-as-is-to-be
    content: Refresh As-is, To-be, Actions, and gaps list to match built flows
    status: completed
  - id: last-updated
    content: Confirm hub + VERSION_META lastUpdated is 14 December 2026
    status: completed
isProject: false
---

# SLA docs: user stories + coverage check

## Goal
Update [documentation/SLA/index.md](documentation/SLA/index.md) and the rendered twin [app/views/documentation/SLA/index.html](app/views/documentation/SLA/index.html) so the page documents the attached user stories and honestly maps today’s prototype to them. **Docs only** — no new enforcement screens in this change.

## Findings (current prototype vs stories)

**Story 1 — GA Lead authorises users to only see/use designated systems (or groups)**
- **Covered (admin UI):** Access and control hub; Manage users; assign/change systems on a user; portfolio groups; roles; Invited/Active/Removed; soft-guard so only GA lead opens `sla-*`.
- **Partial:** Portfolios model groups of systems + users, but membership does not clearly grant runtime system access; “baked into WebCAF” is admin-side only.
- **Not met:** Real RBAC — assigned systems are not enforced when users browse assessments / systems elsewhere.

**Story 2 — Time-limited external independent reviewers; stage-4 only; then nothing (SbD)**
- **Partial:** Independent assurance reviewer role; optional access end date; systems selectable; hub copy about expiry 3 months after Stage 4.
- **Not met:** Stage-4-only scope; auto-expiry / total post-expiry lockout; system owner or portfolio leader as assigners; enforcement in review journeys.

Key surfaces already built: `access-and-control`, `sla-view-users`, `sla-user-details`, add/change/remove/systems/portfolio pages, [`sla-mock.js`](app/views/webcaf/2-0/sla-mock.js), SLA routes in [`routes.js`](app/views/webcaf/2-0/complete/routes/routes.js).

## Documentation structure (both `.md` and `.html`)

Keep existing intro + CTAs. Insert / refresh sections in this order:

1. **User stories** (new) — quote both stories as GOV.UK body copy (preserve meaning; light punctuation cleanup only).
2. **Coverage in this prototype** (new, CAF-655 style) — two subsections or tables:
   - **Met / partial** with short “Where” links into 2-0 (`access-and-control`, `sla-view-users`, `sla-user-details`, add/change systems, portfolios, reviewer end date).
   - **Not met** — enforcement of system allow-list; stage-4-only reviewer scope; automatic expiry and full lockout after end date; non–GA-lead assigners.
3. **Role switcher** / **Two separate Manage users areas** — keep, minor accuracy only if needed.
4. **As-is / To-be** — rewrite so As-is is pre-SLA baseline; To-be matches what is **actually built now** (not the old “no Access and control hub” claim):
   - Manage users with status (Invited / Active / Removed), filters, pagination
   - User details with Change key details / role-access / systems; Remove → Removed status
   - Resend invite / Reinstate
   - Dedicated change pages + check answers
5. **Actions** — update list item 5 to match current Change/Remove behaviour; mention status lifecycle briefly.
6. **What this prototype does not do** — align bullets with story gaps (RBAC enforcement, stage-4-only, auto-expire lockout, etc.).

Use list/paragraph coverage like existing SLA HTML (avoid relying on markdown tables in HTML if the rendered page doesn’t already use them; CAF-655 uses tables in `.md` — for SLA HTML prefer definition lists or short bullet “Need / Coverage / Where” blocks so both files stay readable). Prefer the same content in both files.

## Housekeeping
- Update hub + `VERSION_META` last-updated to **14 December 2026** if not already ([`app/views/index.html`](app/views/index.html), [`app/webcaf/versions.js`](app/webcaf/versions.js)).
- Do not edit the plan file under `.cursor/plans/`.
- Do not implement missing product behaviours unless a follow-up asks for them.

## Out of scope
- Building runtime system filtering, stage-4-only reviewer UX, or auto-expiry demos
- Changing Access and control product copy beyond what documentation needs to describe accurately
