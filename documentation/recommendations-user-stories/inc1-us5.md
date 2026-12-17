# INC1-US5 — Confirm before removing a risk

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
- **I need:** a warning before a risk and its recommendations are deleted
- **So that:** I do not lose work by accident

## Acceptance criteria

```gherkin
Feature: Confirm before removing a risk
  As a stage 4 independent reviewer
  I need a warning before a risk and its recommendations are deleted
  So that I do not lose work by accident

  Scenario: AC1 — Remove risk asks for confirmation
    Given there is more than one risk on the page
    When the reviewer chooses Remove on Risk 1
    Then a confirmation asks "Are you sure you want to remove this risk?"
    And the confirmation says this will remove the risk and its recommendations
    And the risk and its recommendations stay on the page until the reviewer confirms

  Scenario: AC2 — Reviewer confirms remove
    Given the remove risk confirmation is open for Risk 1
    When the reviewer chooses Remove risk
    Then Risk 1 and its recommendations are removed
    And the remaining risks are numbered again

  Scenario: AC3 — Reviewer cancels remove
    Given the remove risk confirmation is open for Risk 1
    When the reviewer chooses Cancel, close, or Escape
    Then Risk 1 and its recommendations stay unchanged

  Scenario: AC4 — Remove is hidden when there is only one risk
    Given there is only one risk on the page
    Then Remove is not shown on that risk card
```

## Prototype

- [Add risks and recommendations (A3.a)](/webcaf/2-0/review/task/recommendations/recommendation-a3-a)

## Screenshots

No screenshots linked to this story. See INC1-US1 for layout as-is/to-be, or INC3-US1 for CAF-1025.

## Documentation

- [CAF-1321 recommendations and actions](../CAF-1321/index.md)
