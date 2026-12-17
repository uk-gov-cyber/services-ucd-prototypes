# INC2-US3 — Edit risks and recommendations from reorder

[Back to board](index.md)

**Increment:** Increment 2 — Change the order

## Contents

1. [User story](#user-story)
2. [Acceptance criteria](#acceptance-criteria)
3. [Prototype](#prototype)
4. [Screenshots](#screenshots)
5. [Documentation](#documentation)

## User story

- **As a:** a stage 4 independent reviewer
- **I need:** to return to the A3.a form from the reorder page
- **So that:** I can change the risk and recommendation text before I continue

## Acceptance criteria

```gherkin
Feature: Edit risks and recommendations from the reorder page
  As a stage 4 independent reviewer
  I need to return to the A3.a form from the reorder page
  So that I can change the risk and recommendation text before I continue

  Scenario: AC1 — Edit button returns to the add page
    Given the reviewer is on Change the order of risks and recommendations
    When the reviewer chooses Edit risks and recommendations
    Then the reviewer returns to Add risks and recommendations
    And the reorder form is not submitted

  Scenario: AC2 — Edit sits next to Save and continue
    Given the reorder page has saved risks
    Then a section-break divider sits above the button group
    And Save and continue is the primary button
    And Edit risks and recommendations is a secondary button next to it
```

## Prototype

- [Change the order of risks and recommendations](/webcaf/2-0/review/task/recommendations/reorder-a3-a)
- [Add risks and recommendations (A3.a)](/webcaf/2-0/review/task/recommendations/recommendation-a3-a)

## Screenshots

No screenshots linked to this story. See INC1-US1 for layout as-is/to-be, or INC3-US1 for CAF-1025.

## Documentation

- [CAF-1321 recommendations and actions](../CAF-1321/index.md)
