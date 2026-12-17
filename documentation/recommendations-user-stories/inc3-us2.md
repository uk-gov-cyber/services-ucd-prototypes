# INC3-US2 — Show selected IGPs on reorder (CAF-1025)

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
- **I need:** to see which IGP statements I selected for each risk
- **So that:** I can check them before I continue

## Acceptance criteria

```gherkin
Feature: Show selected IGP statements on the reorder page
  As a stage 4 independent reviewer
  I need to see which IGP statements I selected for each risk
  So that I can check them before I continue

  Scenario: AC1 — Selected statements are listed on each risk
    Given the reviewer saved risks with IGP statements selected on the CAF-1025 form
    When the reviewer is on Change the order of risks and recommendations for CAF-1025
    Then each risk card lists the selected IGP statements

  Scenario: AC2 — None selected when no statements were ticked
    Given a risk was saved with no IGP statements selected
    When the reviewer is on the CAF-1025 reorder page
    Then that risk card shows "None selected"

  Scenario: AC3 — CAF-1025 navigation keeps the IGP variant
    Given the reviewer is on the CAF-1025 reorder page
    When the reviewer chooses Edit risks and recommendations or Back
    Then the reviewer returns to Add risks and recommendations with the CAF-1025 IGP checkboxes
```

## Prototype

- [Change the order of risks and recommendations (CAF-1025)](/webcaf/2-0/review/task/recommendations/reorder-a3-a?v2)
- [Add risks and recommendations (CAF-1025)](/webcaf/2-0/review/task/recommendations/recommendation-a3-a-v2)

## Screenshots

### To-be (CAF-1025)

![To-be A3.a CAF-1025. Risk parent cards with Risk, numbered Recommendations, and IGP statement checkboxes on each risk.](../../app/assets/images/caf-1025-to-be-recommendations.png)

## Documentation

- [CAF-1025 recommendations, risks and IGPs](../CAF-1025/index.md)
- [CAF-1321 recommendations and actions](../CAF-1321/index.md)
