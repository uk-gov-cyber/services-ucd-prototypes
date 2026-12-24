# INC1-US2 — Follow the recorded reorder order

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
- **I need:** A3.a risks and recommendations on the IAR report to follow the order I set
- **So that:** the report shows the order I chose

## Acceptance criteria

```gherkin
Feature: Follow the recorded reorder order on the IAR report
  As a stage 4 independent reviewer
  I need A3.a risks and recommendations on the IAR report to follow the order I set
  So that the report shows the order I chose

  Scenario: AC1 — Risks appear in the saved reorder order
    Given the reviewer saved A3.a risks in a chosen order on Change the order of risks and recommendations
    When the reviewer opens the CAF-1531 IAR report
    Then Risk 1, Risk 2, and so on follow that saved order
    And those numbers are assigned on the report from that recorded order
    And the full table uses the same risk order

  Scenario: AC2 — Recommendations stay in the saved order under each risk
    Given a risk has more than one recommendation in a chosen order
    When the reviewer opens the CAF-1531 IAR report
    Then those recommendations appear as a numbered list in that saved order under that risk
    And in the full table those recommendations appear as a numbered list inside Recommendations
```

## Prototype

- [CAF-1531 IAR report format](/webcaf/2-0/review/task/9/iar-report-caf-1531)
- [Change the order of risks and recommendations](/webcaf/2-0/review/task/recommendations/reorder-a3-a)

## Screenshots

No screenshots linked to this story. See INC1-US1 for as-is and to-be report screenshots.

## Documentation

- [CAF-1531 IAR report format](../CAF-1531/index.md)
- [CAF-1321 recommendations and actions](../CAF-1321/index.md)
