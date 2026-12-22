# INC3-US2 — Show None selected when no IGP statements were ticked

[Back to board](index.md)

**Increment:** Increment 3 — IGP statements on the report

## Contents

1. [User story](#user-story)
2. [Acceptance criteria](#acceptance-criteria)
3. [Prototype](#prototype)
4. [Screenshots](#screenshots)
5. [Documentation](#documentation)

## User story

- **As a:** a stage 4 independent reviewer
- **I need:** the IGP variation to say None selected when a risk has no IGP statements
- **So that:** an empty selection is clear on the report

## Acceptance criteria

```gherkin
Feature: Show None selected when no IGP statements were ticked
  As a stage 4 independent reviewer
  I need the IGP variation to say None selected when a risk has no IGP statements
  So that an empty selection is clear on the report

  Scenario: AC1 — A saved risk with no IGP statements shows None selected
    Given a risk was saved with no IGP statements selected
    When the reviewer opens the CAF-1531 IAR report with IGPs
    Then that risk lists "None selected" under IGP statements
    And the recommendations under that risk still appear as a numbered list
    And in the full table the IGP statements details component for that risk shows "None selected"
```

## Prototype

- [CAF-1531 IAR report format with IGPs](/webcaf/2-0/review/task/9/iar-report-caf-1531-igp)
- [Add risks and recommendations (CAF-1025)](/webcaf/2-0/review/task/recommendations/recommendation-a3-a-v2)

## Screenshots

No screenshots linked to this story. See INC1-US1 for as-is and to-be report screenshots.

## Documentation

- [CAF-1531 IAR report format](../CAF-1531/index.md)
- [CAF-1025 recommendations, risks and IGPs](../CAF-1025/index.md)
