# INC3-US4 — Open the Stage 5 IARR with IGPs as a separate variation

[Back to board](index.md)

**Increment:** Increment 3 — IGP statements on the report

## Contents

1. [User story](#user-story)
2. [Acceptance criteria](#acceptance-criteria)
3. [Prototype](#prototype)
4. [Screenshots](#screenshots)
5. [Documentation](#documentation)

## User story

- **As a:** a Stage 5 organisation lead
- **I need:** a Stage 5 IARR variation that shows the IGP statements linked to each A3.a risk
- **So that:** I can review that format without changing View final IARR

## Acceptance criteria

```gherkin
Feature: Open the Stage 5 IARR with IGPs as a separate variation
  As a Stage 5 organisation lead
  I need a Stage 5 IARR variation that shows the IGP statements linked to each A3.a risk
  So that I can review that format without changing View final IARR

  Scenario: AC1 — Stage 5 IARR with IGPs uses the same IGP grouping
    Given the organisation lead opens the Stage 5 CAF-1531 IARR with IGPs
    Then each A3.a risk is numbered Risk 1, Risk 2, and so on
    And each A3.a risk shows numbered recommendations
    And each risk lists the IGP statements ticked for that risk
    And in the full table, Recommendations and IGP statements for that risk are in details components
    And a risk with no IGP statements shows "None selected"

  Scenario: AC2 — View final IARR still opens the CAF-1531 IARR without IGPs
    Given the organisation lead is on Stage 5 My account
    When the organisation lead chooses View final IARR
    Then the Stage 5 CAF-1531 IARR without IGPs opens
    And View final IARR does not open the IGP variation
```

## Prototype

- [Stage 5 CAF-1531 IARR with IGPs](/webcaf/2-0/tip/iar-report-caf-1531-igp)
- [Stage 5 CAF-1531 IARR](/webcaf/2-0/tip/iar-report-caf-1531)
- [Stage 5 My account](/webcaf/2-0/tip/my-account)

## Screenshots

No screenshots linked to this story. See INC1-US1 for as-is and to-be report screenshots.

## Documentation

- [CAF-1531 IAR report format](../CAF-1531/index.md)
- [CAF-1025 recommendations, risks and IGPs](../CAF-1025/index.md)
