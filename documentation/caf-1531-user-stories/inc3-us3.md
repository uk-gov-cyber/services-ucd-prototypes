# INC3-US3 — Use mock IGP selections when no A3.a data is saved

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
- **I need:** the IGP variation to use the CAF-1025 mock cards when no A3.a data is saved
- **So that:** I can review the IGP format without filling in the form

## Acceptance criteria

```gherkin
Feature: Use mock IGP selections when no A3.a data is saved
  As a stage 4 independent reviewer
  I need the IGP variation to use the CAF-1025 mock cards when no A3.a data is saved
  So that I can review the IGP format without filling in the form

  Scenario: AC1 — Empty browser storage shows mock risks and mock IGP selections
    Given there is no saved A3.a data in the browser
    When the reviewer opens the CAF-1531 IAR report with IGPs
    Then A3.a shows 3 mock risks, with 4, 4 and 2 numbered recommendations
    And each mock risk lists the CAF-1025 mock IGP statements for that risk
    And in the full table each mock risk has Recommendations and IGP statements in details components
```

## Prototype

- [CAF-1531 IAR report format with IGPs](/webcaf/2-0/review/task/9/iar-report-caf-1531-igp)
- [Add risks and recommendations (CAF-1025)](/webcaf/2-0/review/task/recommendations/recommendation-a3-a-v2)

## Screenshots

No screenshots linked to this story. See INC1-US1 for as-is and to-be report screenshots.

## Documentation

- [CAF-1531 IAR report format](../CAF-1531/index.md)
- [CAF-1025 recommendations, risks and IGPs](../CAF-1025/index.md)
