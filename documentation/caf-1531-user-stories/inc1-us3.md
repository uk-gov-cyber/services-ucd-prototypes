# INC1-US3 — Group A3.a recommendations by risk in the full table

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
- **I need:** the full table of recommendations to group A3.a recommendations under each risk
- **So that:** several recommendations share one risk instead of repeating the risk on separate rows

## Acceptance criteria

```gherkin
Feature: Group A3.a recommendations by risk in the full table
  As a stage 4 independent reviewer
  I need the full table of recommendations to group A3.a recommendations under each risk
  So that several recommendations share one risk instead of repeating the risk on separate rows

  Scenario: AC1 — Full table shows A3.a risks with nested recommendations
    Given the reviewer opens the CAF-1531 IAR report
    Then the full table of recommendations has the heading "A3.a risks and recommendations"
    And the introduction says these risks and recommendations are shown in the order recorded for A3.a
    And the introduction says each risk is numbered Risk 1, Risk 2, and so on, from that order
    And the introduction says the reviewer does not type these numbers
    And the introduction says several recommendations can sit under the same risk
    And the introduction says Recommendations for each risk are in a details component
    And the first A3.a column is "Risk number"
    And each A3.a row is numbered Risk 1, Risk 2, and so on
    And the contributing outcome is "A3.a Asset management"
    And the Risk description is the recorded risk text
    And the Risk description does not add an R14-style prefix
    And a following row shows Recommendations in a details component
    And that details component is collapsed by default
    And expanding it shows the recommendations as a numbered list

  Scenario: AC2 — Other outcomes stay as the sample REC rows
    Given the reviewer opens the CAF-1531 IAR report
    Then outcomes other than A3.a still use the sample recommendation IDs such as REC-15
```

## Prototype

- [CAF-1531 IAR report format](/webcaf/2-0/review/task/9/iar-report-caf-1531)
- [As-is IAR sample](/webcaf/2-0/review/task/9/iar-report-v5)

## Screenshots

### To-be (CAF-1531 prototype)

![To-be CAF-1531 IAR report. The full table starts with A3.a risks and recommendations. The Risk number column shows Risk 1, then a collapsed Recommendations summary. Risk 2 follows.](../../app/assets/images/caf-1531-to-be-report.png)

## Documentation

- [CAF-1531 IAR report format](../CAF-1531/index.md)
