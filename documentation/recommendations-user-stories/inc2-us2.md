# INC2-US2 — Move recommendations within a risk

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
- **I need:** to change the order of recommendations under one risk
- **So that:** recommendations for that risk appear in the order I choose

## Acceptance criteria

```gherkin
Feature: Move recommendations within a risk
  As a stage 4 independent reviewer
  I need to change the order of recommendations under one risk
  So that recommendations for that risk appear in the order I choose

  Scenario: AC1 — Reviewer moves a recommendation down
    Given Risk 1 has Recommendation 1 and Recommendation 2 on the reorder page
    When the reviewer chooses Move down on Recommendation 1
    Then Recommendation 1 swaps with Recommendation 2 under Risk 1
    And recommendations are numbered again under that risk

  Scenario: AC2 — Recommendation moves stay within the risk
    Given Risk 1 and Risk 2 each have recommendations
    When the reviewer moves a recommendation under Risk 1
    Then that recommendation stays under Risk 1
    And it does not move into Risk 2

  Scenario: AC3 — Move controls sit below the recommendation text
    Given a risk has more than one recommendation on the reorder page
    Then Move up and Move down for a recommendation sit below that recommendation text
    And those controls are aligned to the right of the row
```

## Prototype

- [Change the order of risks and recommendations](/webcaf/2-0/review/task/recommendations/reorder-a3-a)

## Screenshots

No screenshots linked to this story. See INC1-US1 for layout as-is/to-be, or INC3-US1 for CAF-1025.

## Documentation

- [CAF-1321 recommendations and actions](../CAF-1321/index.md)
