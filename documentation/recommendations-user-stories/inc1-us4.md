# INC1-US4 — Add another risk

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
- **I need:** to add another risk card
- **So that:** I can record recommendations for more than one risk

## Acceptance criteria

```gherkin
Feature: Add another risk
  As a stage 4 independent reviewer
  I need to add another risk card
  So that I can record recommendations for more than one risk

  Scenario: AC1 — Reviewer adds a new risk card
    Given the reviewer is on Add risks and recommendations for A3.a
    When the reviewer chooses Add another risk
    Then a new risk card is added with a blank Risk field
    And the new card has one blank Recommendation 1
    And focus moves to the new Risk field
```

## Prototype

- [Add risks and recommendations (A3.a)](/webcaf/2-0/review/task/recommendations/recommendation-a3-a)

## Screenshots

No screenshots linked to this story. See INC1-US1 for layout as-is/to-be, or INC3-US1 for CAF-1025.

## Documentation

- [CAF-1321 recommendations and actions](../CAF-1321/index.md)
