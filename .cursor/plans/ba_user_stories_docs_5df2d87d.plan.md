---
name: BA user stories docs
overview: Add a separate Documentation page of independent Gherkin user stories for CAF-1321 and CAF-1025 in three build increments, featured on the version contents page, with copy-friendly story blocks and existing prototype screenshots.
todos:
  - id: add-doc-slug-featured
    content: Add recommendations-user-stories slug + featured Documentation card in versions.js
    status: completed
  - id: write-gherkin-stories
    content: Write Increment 1–3 independent Gherkin stories in md + rendered HTML with snapshots
    status: completed
  - id: copy-blocks
    content: Add per-story copyable Gherkin blocks and Copy buttons
    status: completed
  - id: verify-docs-page
    content: Verify featured link, page content, images, and copy behaviour on /webcaf/2-0/
    status: completed
isProject: false
---

# BA user stories documentation (3 increments)

## Decisions locked in
- **Delivery:** a **separate** Documentation item under the version contents Documentation list (not folded into CAF-1321 / CAF-1025 pages).
- **Audience:** BA handoff for developers; each story independently implementable; acceptance criteria in **Gherkin**.
- **Increment 1:** risk parent card model + add/remove recommendation + add risk + **remove-risk modal** + **Save and continue validation**. **Auto-resizing text boxes** is an **AC** on the form layout story, not its own story.
- **Increment 2:** reorder Move up / Move down + **Edit risks and recommendations**.
- **Increment 3:** IGP checkboxes on each risk for **Independent review only** (peer review out of scope), including how IGPs show on the CAF-1025 reorder page.
- **Copy UX:** each story is a self-contained block with a selectable Gherkin `<pre>` and a **Copy** button that copies that story’s Gherkin/ACs to the clipboard.

## New documentation surface
- Add slug `recommendations-user-stories` (or similar short slug) to [`app/webcaf/versions.js`](app/webcaf/versions.js) `DOCUMENTATION_SLUGS` and a **featured** item at the top of the documentation list:
  - Title: e.g. `Risks and recommendations user stories`
  - Description: e.g. `CAF-1321 and CAF-1025 Gherkin stories in 3 increments for BA and developers.`
  - Href: `/webcaf/{version}/documentation/recommendations-user-stories`
- Create:
  - [`documentation/recommendations-user-stories/index.md`](documentation/recommendations-user-stories/index.md) (source of truth)
  - [`app/views/documentation/recommendations-user-stories/index.html`](app/views/documentation/recommendations-user-stories/index.html) (rendered page, same pattern as CAF-1321)
- Routing is automatic once the slug is in `DOCUMENTATION_SLUGS` via [`app/webcaf/mount-version.js`](app/webcaf/mount-version.js).
- Keep existing CAF-1321 / CAF-1025 pages; link to them from this BA page for screenshots/context.
- Update hub + `VERSION_META` `lastUpdated` to **17 December 2026** only if still needed after this substantive docs change.

## Page structure
1. Intro: purpose, tickets covered, how to use (copy a story into the backlog).
2. Increment nav (in-page links).
3. For each increment: short goal, dependency note (Inc 2 needs Inc 1; Inc 3 needs Inc 1+2).
4. For each user story card:
   - Story ID and title
   - Actor / value sentence (one line)
   - Snapshot(s) where needed (reuse existing images; do not invent new product UI)
   - Gherkin `Feature` / `Scenario` blocks in a `<pre class="app-copy-block">`
   - **Copy story** button (copies the Gherkin for that story only)
5. Small script on the page: click Copy → `navigator.clipboard.writeText` from the adjacent `<pre>`; announce “Copied” for screen readers.

Reuse screenshots already in the prototype:
- Inc 1 as-is: `/public/images/caf-1321-as-is-before.jpg`
- Inc 1 to-be: `/public/images/caf-1321-to-be-after.png`
- Inc 2: link to live reorder page; optional reuse of a to-be crop if a dedicated reorder shot is missing (prefer live link + short caption over inventing a new capture unless one already exists)
- Inc 3: `/public/images/caf-1025-to-be-recommendations.png` and the CAF-1025 reorder link

## Story set (independent Gherkin stories)

### Increment 1 — CAF-1321 form (as-is Recommendation+Risk+Details → Risk parent + Recommendations)
| ID | Story | Notes |
| --- | --- | --- |
| INC1-US1 | Show risks as parent cards with Risk and Recommendation 1 | Snapshot as-is → to-be. AC includes placeholders, numbering, intro copy, character counts, **auto-resize grow/shrink** |
| INC1-US2 | Add another recommendation under the same risk | Independent of US3 |
| INC1-US3 | Remove an extra recommendation | Only when 2+ recommendations; risk stays |
| INC1-US4 | Add another risk | New card with blank Risk + Recommendation 1 |
| INC1-US5 | Confirm before removing a risk | Modal copy from prototype; cancel/close/Escape; hide Remove when only one risk |
| INC1-US6 | Validate on Save and continue | Error summary above H1 + inline errors; empty/whitespace; 250 / 750 limits; continue to reorder when valid |

### Increment 2 — Change the order
| ID | Story | Notes |
| --- | --- | --- |
| INC2-US1 | Move risks up and down | Visible Move up / Move down; first/last rules |
| INC2-US2 | Move recommendations within a risk | Controls below text, right-aligned; do not cross risks |
| INC2-US3 | Edit risks and recommendations from reorder | Secondary button next to Save and continue; returns to matching add page; divider above button group |

### Increment 3 — CAF-1025 IGPs (Independent review)
| ID | Story | Notes |
| --- | --- | --- |
| INC3-US1 | Select IGP statements on each risk | Checkboxes on risk card; not required to save |
| INC3-US2 | Show selected IGPs on reorder (CAF-1025) | “None selected” when empty; keep CAF-1025 variant through navigation |

Gherkin style example (every story follows this shape):

```gherkin
Feature: Add another recommendation under the same risk
  As a stage 4 independent reviewer
  I need to add more than one recommendation to one risk
  So that I do not repeat the risk on a new card

  Scenario: Reviewer adds a second recommendation
    Given the reviewer is on Add risks and recommendations for A3.a
    And Risk 1 already has Recommendation 1
    When the reviewer chooses Add another recommendation on Risk 1
    Then Recommendation 2 is added under Risk 1
    And no new risk card is created
```

## Out of scope for this page
- Peer review IGP / peer recommendation model
- Prototype form behaviour changes
- Committing (unless you ask later)

## Verification
- Featured Documentation list shows the new item and opens the BA page.
- Each increment’s stories render with Gherkin and Copy works for at least one story per increment.
- Snapshots load for Inc 1 and Inc 3.
- CAF-1321 / CAF-1025 featured cards remain available for design detail.
