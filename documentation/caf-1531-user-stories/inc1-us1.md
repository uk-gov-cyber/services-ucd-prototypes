# INC1-US1 — Show A3.a risks and numbered recommendations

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
- **I need:** the automated IAR report to show each A3.a risk with its numbered recommendations
- **So that:** the report matches how risks and recommendations are now recorded

## Acceptance criteria

```gherkin
Feature: Show A3.a risks and numbered recommendations on the IAR report
  As a stage 4 independent reviewer
  I need the automated IAR report to show each A3.a risk with its numbered recommendations
  So that the report matches how risks and recommendations are now recorded

  Scenario: AC1 — A3.a outcome lists each risk with numbered recommendations
    Given A3.a risks and recommendations are saved in the browser
    When the reviewer opens the CAF-1531 IAR report
    Then the A3.a outcome heading is "Risks and recommendations for A3.a"
    And each risk is numbered Risk 1, Risk 2, and so on, from the recorded order
    And the A3.a outcome says that number can be used to point to a risk
    And each risk shows the recorded risk text
    And the recommendations under that risk are a numbered list
    And several recommendations can sit under the same risk

  Scenario: AC2 — The rest of the report sample stays the same
    Given the reviewer opens the CAF-1531 IAR report
    Then the header, outcomes, comments and other recommendation rows stay as on the IAR sample
    And the inset text says this prototype shows A3.a risks and recommendations in the order recorded on the A3.a form
    And the inset text says other outcomes still use the sample recommendations
```

## Prototype

- [CAF-1531 IAR report format](/webcaf/2-0/review/task/9/iar-report-caf-1531)
- [As-is IAR sample](/webcaf/2-0/review/task/9/iar-report-v5)
- [Add risks and recommendations (A3.a)](/webcaf/2-0/review/task/recommendations/recommendation-a3-a)

## Screenshots

### As-is (IAR sample)

![As-is IAR report sample full table of recommendations. Priority recommendations use sample Rec numbers such as REC-21 and a shared sample risk description starting with R14.](../../app/assets/images/caf-1531-as-is-report.png)

### To-be (CAF-1531 prototype)

![To-be CAF-1531 IAR report. The full table starts with A3.a risks and recommendations. The Risk number column shows Risk 1, then a collapsed Recommendations summary. Risk 2 follows.](../../app/assets/images/caf-1531-to-be-report.png)

## Documentation

- [CAF-1531 IAR report format](../CAF-1531/index.md)
- [CAF-1321 recommendations and actions](../CAF-1321/index.md)
