# INC1-US5 — Keep the as-is IAR sample and confirmation report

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
- **I need:** the original IAR sample and View report on independent review confirmation to stay available
- **So that:** I can still open the as-is report while the CAF-1531 format is a separate prototype page

## Acceptance criteria

```gherkin
Feature: Keep the as-is IAR sample and confirmation View report
  As a stage 4 independent reviewer
  I need the original IAR sample and View report on independent review confirmation to stay available
  So that I can still open the as-is report while the CAF-1531 format is a separate prototype page

  Scenario: AC1 — The as-is IAR sample stays available
    Given the reviewer opens the as-is IAR sample
    Then the sample still lists sample recommendation IDs such as REC-15
    And the sample still uses hardcoded Rec numbers such as REC-21
    And the sample risk description still starts with sample copy such as R14
    And the sample does not show the typed A3.a risks

  Scenario: AC2 — Independent review confirmation still opens the sample
    Given the reviewer is on independent review confirmation
    When the reviewer chooses View report
    Then the original IAR sample opens
    And that sample does not show the reviewer’s typed A3.a risks
```

## Prototype

- [As-is IAR sample](/webcaf/2-0/review/task/9/iar-report-v5)
- [Independent review confirmation](/webcaf/2-0/review/confirmation)
- [CAF-1531 IAR report format](/webcaf/2-0/review/task/9/iar-report-caf-1531)

## Screenshots

### As-is (IAR sample)

![As-is IAR report sample full table of recommendations. Priority recommendations use sample Rec numbers such as REC-21 and a shared sample risk description starting with R14.](../../app/assets/images/caf-1531-as-is-report.png)

## Documentation

- [CAF-1531 IAR report format](../CAF-1531/index.md)
- [CAF-1321 recommendations and actions](../CAF-1321/index.md)
