# INC2-US1 — Open the CAF-1531 IARR from View final IARR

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
- **I need:** View final IARR to open the CAF-1531 IARR
- **So that:** I can read A3.a risks and recommendations in the updated report format

## Acceptance criteria

```gherkin
Feature: Open the CAF-1531 IARR from View final IARR
  As a Stage 5 organisation lead
  I need View final IARR to open the CAF-1531 IARR
  So that I can read A3.a risks and recommendations in the updated report format

  Scenario: AC1 — View final IARR opens the CAF-1531 IARR
    Given the organisation lead is on Stage 5 My account
    When the organisation lead chooses View final IARR
    Then the Stage 5 CAF-1531 IARR opens
    And that page uses the CAF-1531 A3.a format
    And View final IARR does not open the IGP variation
```

## Prototype

- [Stage 5 My account](/webcaf/2-0/tip/my-account)
- [Stage 5 CAF-1531 IARR](/webcaf/2-0/tip/iar-report-caf-1531)

## Screenshots

No screenshots linked to this story. See INC1-US1 for as-is and to-be report screenshots.

## Documentation

- [CAF-1531 IAR report format](../CAF-1531/index.md)
