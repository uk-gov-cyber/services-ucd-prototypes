# INC3-US1 — Show IGP statements linked to each A3.a risk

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
- **I need:** the IGP variation of the IAR report to list the IGP statements ticked for each A3.a risk
- **So that:** I can see which statements that risk addresses

## Acceptance criteria

```gherkin
Feature: Show IGP statements linked to each A3.a risk
  As a stage 4 independent reviewer
  I need the IGP variation of the IAR report to list the IGP statements ticked for each A3.a risk
  So that I can see which statements that risk addresses

  Scenario: AC1 — Each A3.a risk lists the selected IGP statements
    Given the reviewer saved A3.a risks with IGP statements selected on the CAF-1025 form
    When the reviewer opens the CAF-1531 IAR report with IGPs
    Then each risk still shows Risk 1, Risk 2, and so on with numbered recommendations
    And those numbers are assigned on the report from the recorded order
    And each risk also lists the IGP statements ticked for that risk
    And in the full table, Recommendations for that risk are in a details component
    And in the full table, IGP statements for that risk are in a details component
    And the inset text says this prototype shows A3.a risks, recommendations and the IGP statements linked to each risk

  Scenario: AC2 — The CAF-1531 report without IGPs stays a separate format
    Given the reviewer opens the CAF-1531 IAR report without IGPs
    Then that report does not list IGP statements under each A3.a risk
    And the full table does not show an IGP statements details component
```

## Prototype

- [CAF-1531 IAR report format with IGPs](/webcaf/2-0/review/task/9/iar-report-caf-1531-igp)
- [Add risks and recommendations (CAF-1025)](/webcaf/2-0/review/task/recommendations/recommendation-a3-a-v2)
- [CAF-1531 IAR report format](/webcaf/2-0/review/task/9/iar-report-caf-1531)

## Screenshots

No screenshots linked to this story. See INC1-US1 for as-is and to-be report screenshots.

## Documentation

- [CAF-1531 IAR report format](../CAF-1531/index.md)
- [CAF-1025 recommendations, risks and IGPs](../CAF-1025/index.md)
