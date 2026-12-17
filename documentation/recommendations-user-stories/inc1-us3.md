# INC1-US3 — Remove an extra recommendation

[Back to board](index.md)

**Increment:** Increment 1 — Risk parent cards (CAF-1321)

## Contents

1. [User story](#user-story)
2. [Acceptance criteria](#acceptance-criteria)
3. [Prototype](#prototype)
4. [Screenshots](#screenshots)
5. [Documentation](#documentation)

## User story

- **As a:** a stage 4 independent reviewer
- **I need:** to remove a recommendation I no longer need
- **So that:** the risk keeps only the recommendations that still apply

## Acceptance criteria

```gherkin
Feature: Remove an extra recommendation from a risk
  As a stage 4 independent reviewer
  I need to remove a recommendation I no longer need
  So that the risk keeps only the recommendations that still apply

  Scenario: AC1 — Reviewer removes a recommendation when there is more than one
    Given Risk 1 has Recommendation 1 and Recommendation 2
    When the reviewer chooses Remove next to Recommendation 2
    Then Recommendation 2 is removed
    And the Risk field stays on the card
    And the remaining recommendations are numbered again

  Scenario: AC2 — Remove is not shown for the only recommendation
    Given Risk 1 has only Recommendation 1
    Then Remove is not shown for that recommendation
```

## Prototype

- [Add risks and recommendations (A3.a)](/webcaf/2-0/review/task/recommendations/recommendation-a3-a)

## Screenshots

No screenshots linked to this story. See INC1-US1 for layout as-is/to-be, or INC3-US1 for CAF-1025.

## Documentation

- [CAF-1321 recommendations and actions](../CAF-1321/index.md)
