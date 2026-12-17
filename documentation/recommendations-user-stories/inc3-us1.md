# INC3-US1 — Select IGP statements on each risk

[Back to board](index.md)

**Increment:** Increment 3 — IGP statements (CAF-1025)

## Contents

1. [User story](#user-story)
2. [Acceptance criteria](#acceptance-criteria)
3. [Prototype](#prototype)
4. [Screenshots](#screenshots)
5. [Documentation](#documentation)

## User story

- **As a:** a stage 4 independent reviewer
- **I need:** to tick the IGP statements each risk addresses
- **So that:** recommendations stay linked to the statements that prompted them

## Acceptance criteria

```gherkin
Feature: Select IGP statements on each risk
  As a stage 4 independent reviewer
  I need to tick the IGP statements each risk addresses
  So that recommendations stay linked to the statements that prompted them

  Scenario: AC1 — Each risk shows IGP checkboxes
    Given the reviewer is on Add risks and recommendations for A3.a with CAF-1025
    Then each risk card has the legend "Which IGP statements does this risk address?"
    And the hint says "Select all that apply"
    And the reviewer can tick Achieved and Not achieved statements for that outcome

  Scenario: AC2 — IGP checkboxes are not required to save
    Given every Risk and Recommendation field is filled and within its word limit
    And no IGP statement is selected on any risk
    When the reviewer chooses Save and continue
    Then the reviewer goes to Change the order of risks and recommendations
```

## Prototype

- [Add risks and recommendations (CAF-1025)](/webcaf/2-0/review/task/recommendations/recommendation-a3-a-v2)

## Screenshots

### To-be (CAF-1025)

![To-be A3.a CAF-1025. Risk parent cards with Risk, numbered Recommendations, and IGP statement checkboxes on each risk.](../../app/assets/images/caf-1025-to-be-recommendations.png)

## Documentation

- [CAF-1025 recommendations, risks and IGPs](../CAF-1025/index.md)
- [CAF-1321 recommendations and actions](../CAF-1321/index.md)
