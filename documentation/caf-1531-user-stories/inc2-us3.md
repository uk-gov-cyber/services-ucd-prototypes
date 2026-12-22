# INC2-US3 — Keep Stage 5 as-is sample, peer review and TIP action lists

[Back to board](index.md)

**Increment:** Increment 2 — Stage 5 IARR

## Contents

1. [User story](#user-story)
2. [Acceptance criteria](#acceptance-criteria)
3. [Prototype](#prototype)
4. [Screenshots](#screenshots)
5. [Documentation](#documentation)

## User story

- **As a:** a business analyst
- **I need:** the Stage 5 as-is IARR sample, the peer review report and the TIP action lists to stay unchanged
- **So that:** CAF-1531 only updates the Independent Assurance Review report format

## Acceptance criteria

```gherkin
Feature: Keep Stage 5 as-is sample, peer review and TIP action lists unchanged
  As a business analyst
  I need the Stage 5 as-is IARR sample, the peer review report and the TIP action lists to stay unchanged
  So that CAF-1531 only updates the Independent Assurance Review report format

  Scenario: AC1 — The as-is Stage 5 IARR sample stays available
    Given a user opens the as-is Stage 5 IARR sample
    Then that page stays the original Stage 5 sample
    And it does not use the CAF-1531 A3.a risk grouping

  Scenario: AC2 — Peer review report is unchanged
    Given Peer Review does not record risks
    Then the peer review report is unchanged
    And CAF-1531 applies to the Independent Assurance Review report only

  Scenario: AC3 — TIP action lists still review one sample recommendation at a time
    Given the organisation is adding TIP actions
    Then the TIP action lists still review one sample recommendation at a time
    And those lists do not yet group several recommendations under one A3.a risk
```

## Prototype

- [As-is Stage 5 IARR sample](/webcaf/2-0/tip/iar-report-v6)
- [Peer review report](/webcaf/2-0/peer-review/task/9/iar-report-v6)
- [Stage 5 CAF-1531 IARR](/webcaf/2-0/tip/iar-report-caf-1531)

## Screenshots

No screenshots linked to this story. See INC1-US1 for as-is and to-be report screenshots.

## Documentation

- [CAF-1531 IAR report format](../CAF-1531/index.md)
