# INC1-US2 — Add another recommendation under the same risk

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
- **I need:** to add more than one recommendation to one risk
- **So that:** I do not repeat the risk on a new card

## Acceptance criteria

```gherkin
Feature: Add another recommendation under the same risk
  As a stage 4 independent reviewer
  I need to add more than one recommendation to one risk
  So that I do not repeat the risk on a new card

  Scenario: AC1 — Reviewer adds a second recommendation
    Given the reviewer is on Add risks and recommendations for A3.a
    And Risk 1 already has Recommendation 1
    When the reviewer chooses Add another recommendation on Risk 1
    Then Recommendation 2 is added under Risk 1
    And no new risk card is created
    And a section-break divider sits above Add another recommendation
```

## Prototype

- [Add risks and recommendations (A3.a)](/webcaf/2-0/review/task/recommendations/recommendation-a3-a)

## Screenshots

No screenshots linked to this story. See INC1-US1 for layout as-is/to-be, or INC3-US1 for CAF-1025.

## Documentation

- [CAF-1321 recommendations and actions](../CAF-1321/index.md)
