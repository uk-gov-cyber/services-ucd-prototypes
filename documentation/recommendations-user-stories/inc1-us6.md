# INC1-US6 — Validate on Save and continue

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
- **I need:** clear errors when a risk or recommendation is empty or over the word limit
- **So that:** I can fix the fields before I continue

## Acceptance criteria

```gherkin
Feature: Validate risks and recommendations on Save and continue
  As a stage 4 independent reviewer
  I need clear errors when a risk or recommendation is empty or over the word limit
  So that I can fix the fields before I continue

  Scenario: AC1 — Empty fields show an error summary and inline errors
    Given the reviewer is on Add risks and recommendations for A3.a
    And a Risk field or Recommendation field is blank or only spaces
    When the reviewer chooses Save and continue
    Then the page stays on Add risks and recommendations
    And an error summary titled "There is a problem" appears above the heading
    And each failed field shows the same error inline
    And each summary link goes to the failed field
    And focus moves to the error summary

  Scenario: AC2 — Over-limit fields show word limit errors
    Given a Risk field has more than 250 words
    Or a Recommendation field has more than 750 words
    When the reviewer chooses Save and continue
    Then the page stays on Add risks and recommendations
    And the error summary and inline messages say the field must be within its word limit

  Scenario: AC3 — Valid form continues to reorder
    Given every Risk and Recommendation field is filled and within its word limit
    When the reviewer chooses Save and continue
    Then the reviewer goes to Change the order of risks and recommendations
```

## Prototype

- [Add risks and recommendations (A3.a)](/webcaf/2-0/review/task/recommendations/recommendation-a3-a)

## Screenshots

No screenshots linked to this story. See INC1-US1 for layout as-is/to-be, or INC3-US1 for CAF-1025.

## Documentation

- [CAF-1321 recommendations and actions](../CAF-1321/index.md)
