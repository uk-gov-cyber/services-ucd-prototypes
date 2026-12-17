# INC1-US1 — Show risks as parent cards

[Back to board](index.md)

**Increment:** Increment 1 — Risk parent cards (CAF-1321)

## Contents

1. [User story](#user-story)
2. [Acceptance criteria](#acceptance-criteria)
3. [Prototype](#prototype)
4. [Screenshots](#screenshots)
5. [Documentation](#documentation)

## User story

- **As a:** a stage 4 independent reviewer
- **I need:** each risk to be a parent card that holds the risk text and its recommendations
- **So that:** I can manage recommendations under the risk they address

## Acceptance criteria

```gherkin
Feature: Show risks as parent cards with Risk and Recommendation 1
  As a stage 4 independent reviewer
  I need each risk to be a parent card that holds the risk text and its recommendations
  So that I can manage recommendations under the risk they address

  Scenario: AC1 — A3.a form uses risk parent cards
    Given the reviewer is on Add risks and recommendations for A3.a
    Then each risk is a summary card titled Risk 1, Risk 2, and so on
    And each card has a Risk field with placeholder "Enter the risk"
    And each card has Recommendation 1 with placeholder "Enter the recommendation"
    And Recommendation labels are numbered including when there is only one recommendation
    And each Recommendation has the hint about using language from the relevant IGP(s)
    And the Risk field uses a character count of up to 250 words
    And each Recommendation field uses a character count of up to 750 words
    And Risk and Recommendation text boxes grow with the text and shrink when text is deleted
    And the introduction tells the reviewer they can add another recommendation to the same risk
    And the introduction tells the reviewer they can add another risk
    And the introduction says they can change the order on the next page
```

## Prototype

- [Add risks and recommendations (A3.a)](/webcaf/2-0/review/task/recommendations/recommendation-a3-a)

## Screenshots

### As-is (live)

![Live A1.a Board Direction page titled Add risks and recommendations. The introduction says to repeat the risk for each recommendation. Recommendation 1 has Risk and Recommendation details.](../../app/assets/images/caf-1321-as-is-before.jpg)

### To-be (prototype)

![To-be A3.a prototype. Risk 1, Risk 2 and Risk 3 are parent cards with Risk and numbered Recommendations. Add another recommendation and Add another risk are shown.](../../app/assets/images/caf-1321-to-be-after.png)

## Documentation

- [CAF-1321 recommendations and actions](../CAF-1321/index.md)
