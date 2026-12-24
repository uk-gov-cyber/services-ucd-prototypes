# INC1-US4 — Use mock A3.a cards when no data is saved

[Back to board](index.md)

**Increment:** Increment 1 — IAR report format (CAF-1531)

## Contents

1. [User story](#user-story)
2. [Acceptance criteria](#acceptance-criteria)
3. [Prototype](#prototype)
4. [Screenshots](#screenshots)
5. [Documentation](#documentation)

## User story

- **As a:** a stage 4 independent reviewer
- **I need:** the CAF-1531 report to show the A3.a mock cards when no A3.a data is saved
- **So that:** I can review the to-be format without filling in the form

## Acceptance criteria

```gherkin
Feature: Use mock A3.a cards when no review data is saved
  As a stage 4 independent reviewer
  I need the CAF-1531 report to show the A3.a mock cards when no A3.a data is saved
  So that I can review the to-be format without filling in the form

  Scenario: AC1 — Empty browser storage shows the mock cards
    Given there is no saved A3.a data in the browser
    When the reviewer opens the CAF-1531 IAR report
    Then A3.a shows 3 mock risks
    And those mock risks are numbered Risk 1, Risk 2 and Risk 3
    And Risk 1 has 4 numbered recommendations
    And Risk 2 has 4 numbered recommendations
    And Risk 3 has 2 numbered recommendations
    And the reviewer does not need Play demo to see that mock text

  Scenario: AC2 — Saved A3.a cards replace the mock cards
    Given A3.a risks and recommendations are saved in the browser
    When the reviewer opens the CAF-1531 IAR report
    Then A3.a shows those saved risks and recommendations
    And the mock cards are not used
```

## Prototype

- [CAF-1531 IAR report format](/webcaf/2-0/review/task/9/iar-report-caf-1531)
- [Add risks and recommendations (A3.a)](/webcaf/2-0/review/task/recommendations/recommendation-a3-a)

## Screenshots

### To-be (CAF-1531 prototype)

![To-be CAF-1531 IAR report. The full table starts with A3.a risks and recommendations. The Risk number column shows Risk 1, then a collapsed Recommendations summary. Risk 2 follows.](../../app/assets/images/caf-1531-to-be-report.png)

## Documentation

- [CAF-1531 IAR report format](../CAF-1531/index.md)
- [CAF-1321 recommendations and actions](../CAF-1321/index.md)
