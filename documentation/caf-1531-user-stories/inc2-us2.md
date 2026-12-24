# INC2-US2 — Show the same A3.a format on the Stage 5 IARR

[Back to board](index.md)

**Increment:** Increment 2 — Stage 5 IARR

## Contents

1. [User story](#user-story)
2. [Acceptance criteria](#acceptance-criteria)
3. [Prototype](#prototype)
4. [Screenshots](#screenshots)
5. [Documentation](#documentation)

## User story

- **As a:** a Stage 5 organisation lead
- **I need:** the Stage 5 IARR to show the same A3.a risks and numbered recommendations as the CAF-1531 IAR report
- **So that:** the organisation sees the same recorded order

## Acceptance criteria

```gherkin
Feature: Show the same A3.a format on the Stage 5 IARR
  As a Stage 5 organisation lead
  I need the Stage 5 IARR to show the same A3.a risks and numbered recommendations as the CAF-1531 IAR report
  So that the organisation sees the same recorded order

  Scenario: AC1 — Stage 5 IARR lists A3.a risks with numbered recommendations
    Given A3.a risks and recommendations are saved in the browser
    When the organisation lead opens the Stage 5 CAF-1531 IARR
    Then the A3.a outcome heading is "Risks and recommendations for A3.a"
    And each risk is numbered Risk 1, Risk 2, and so on, from the recorded order
    And the recommendations under that risk are a numbered list
    And the full table groups A3.a recommendations by risk
    And the first A3.a column in the full table is "Risk number"
    And each A3.a risk row in the full table is followed by Recommendations in a details component
    And the order matches the saved A3.a order

  Scenario: AC2 — Empty browser storage shows the same mock cards
    Given there is no saved A3.a data in the browser
    When the organisation lead opens the Stage 5 CAF-1531 IARR
    Then A3.a shows 3 mock risks, with 4, 4 and 2 numbered recommendations

  Scenario: AC3 — Other outcomes stay as the sample REC rows
    Given the organisation lead opens the Stage 5 CAF-1531 IARR
    Then outcomes other than A3.a still use the sample recommendation IDs
```

## Prototype

- [Stage 5 CAF-1531 IARR](/webcaf/2-0/tip/iar-report-caf-1531)
- [CAF-1531 IAR report format](/webcaf/2-0/review/task/9/iar-report-caf-1531)

## Screenshots

No screenshots linked to this story. See INC1-US1 for as-is and to-be report screenshots.

## Documentation

- [CAF-1531 IAR report format](../CAF-1531/index.md)
