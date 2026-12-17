# INC2-US1 — Move risks up and down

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
- **I need:** to change the order of risks
- **So that:** they appear in the Independent Assurance Review Report in the order I choose

## Acceptance criteria

```gherkin
Feature: Move risks up and down
  As a stage 4 independent reviewer
  I need to change the order of risks
  So that they appear in the Independent Assurance Review Report in the order I choose

  Scenario: AC1 — Reviewer moves a risk down
    Given the reorder page shows Risk 1 and Risk 2
    When the reviewer chooses Move down on Risk 1
    Then Risk 1 swaps with Risk 2
    And the cards are numbered again
    And a visually hidden status announces the new position

  Scenario: AC2 — First and last risk omit unavailable moves
    Given the reorder page shows more than one risk
    Then the first risk has no Move up
    And the last risk has no Move down

  Scenario: AC3 — One risk has no move actions
    Given the reorder page shows only one risk
    Then that risk card has no Move up or Move down
```

## Prototype

- [Change the order of risks and recommendations](/webcaf/2-0/review/task/recommendations/reorder-a3-a)

## Screenshots

![Change the order (prototype)](caf-1321-reorder-a3-a.png)

**Change the order (prototype)** — Change the order of risks and recommendations. Risk 1, Risk 2 and Risk 3 summary cards show Risk and numbered Recommendations with Move up and Move down on each risk and on recommendations where there is more than one. Save and continue and Edit risks and recommendations sit below the cards.

## Documentation

- [CAF-1321 recommendations and actions](../CAF-1321/index.md)
