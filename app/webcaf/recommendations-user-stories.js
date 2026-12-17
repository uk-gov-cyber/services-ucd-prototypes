'use strict'

/**
 * Risks and recommendations user stories — board + detail source data.
 * Keep Gherkin aligned with the live A3.a / reorder prototypes.
 */

const INC1_FORM = {
  label: 'Add risks and recommendations (A3.a)',
  path: '/review/task/recommendations/recommendation-a3-a'
}

const INC2_REORDER = {
  label: 'Change the order of risks and recommendations',
  path: '/review/task/recommendations/reorder-a3-a'
}

const INC3_FORM = {
  label: 'Add risks and recommendations (CAF-1025)',
  path: '/review/task/recommendations/recommendation-a3-a-v2'
}

const INC3_REORDER = {
  label: 'Change the order of risks and recommendations (CAF-1025)',
  path: '/review/task/recommendations/reorder-a3-a?v2'
}

const INC1_AS_IS = {
  label: 'As-is (live)',
  src: '/public/images/caf-1321-as-is-before.jpg',
  alt: 'Live A1.a Board Direction page titled Add risks and recommendations. The introduction says to repeat the risk for each recommendation. Recommendation 1 has Risk and Recommendation details.'
}

const INC1_TO_BE = {
  label: 'To-be (prototype)',
  src: '/public/images/caf-1321-to-be-after.png',
  alt: 'To-be A3.a prototype. Risk 1, Risk 2 and Risk 3 are parent cards with Risk and numbered Recommendations. Add another recommendation and Add another risk are shown.'
}

const INC3_TO_BE = {
  label: 'To-be (CAF-1025)',
  src: '/public/images/caf-1025-to-be-recommendations.png',
  alt: 'To-be A3.a CAF-1025. Risk parent cards with Risk, numbered Recommendations, and IGP statement checkboxes on each risk.'
}

const INC2_REORDER_SCREEN = {
  label: 'Change the order (prototype)',
  src: '/public/images/caf-1321-reorder-a3-a.png',
  alt: 'Change the order of risks and recommendations. Risk 1, Risk 2 and Risk 3 summary cards show Risk and numbered Recommendations with Move up and Move down on each risk and on recommendations where there is more than one. Save and continue and Edit risks and recommendations sit below the cards.'
}

const INCREMENTS = [
  {
    id: 'increment-1',
    shortTitle: 'Increment 1',
    title: 'Increment 1 — Risk parent cards (CAF-1321)',
    goal: 'Move from a Recommendation card that holds Risk and Recommendation details (live as-is) to Risk parent cards with one or more Recommendations.',
    stories: [
      {
        slug: 'inc1-us1',
        id: 'INC1-US1',
        title: 'Show risks as parent cards',
        valueLine: 'As a stage 4 independent reviewer, I need each risk to be a parent card that holds the risk text and its recommendations, so that I can manage recommendations under the risk they address.',
        asA: 'a stage 4 independent reviewer',
        iNeed: 'each risk to be a parent card that holds the risk text and its recommendations',
        soThat: 'I can manage recommendations under the risk they address',
        gherkin: `Feature: Show risks as parent cards with Risk and Recommendation 1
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
    And the introduction says they can change the order on the next page`,
        prototypes: [INC1_FORM],
        screenshots: [INC1_AS_IS, INC1_TO_BE],
        documentation: [{ label: 'CAF-1321 recommendations and actions', slug: 'CAF-1321' }]
      },
      {
        slug: 'inc1-us2',
        id: 'INC1-US2',
        title: 'Add another recommendation under the same risk',
        valueLine: 'As a stage 4 independent reviewer, I need to add more than one recommendation to one risk, so that I do not repeat the risk on a new card.',
        asA: 'a stage 4 independent reviewer',
        iNeed: 'to add more than one recommendation to one risk',
        soThat: 'I do not repeat the risk on a new card',
        gherkin: `Feature: Add another recommendation under the same risk
  As a stage 4 independent reviewer
  I need to add more than one recommendation to one risk
  So that I do not repeat the risk on a new card

  Scenario: AC1 — Reviewer adds a second recommendation
    Given the reviewer is on Add risks and recommendations for A3.a
    And Risk 1 already has Recommendation 1
    When the reviewer chooses Add another recommendation on Risk 1
    Then Recommendation 2 is added under Risk 1
    And no new risk card is created
    And a section-break divider sits above Add another recommendation`,
        prototypes: [INC1_FORM],
        screenshots: [],
        documentation: [{ label: 'CAF-1321 recommendations and actions', slug: 'CAF-1321' }]
      },
      {
        slug: 'inc1-us3',
        id: 'INC1-US3',
        title: 'Remove an extra recommendation',
        valueLine: 'As a stage 4 independent reviewer, I need to remove a recommendation I no longer need, so that the risk keeps only the recommendations that still apply.',
        asA: 'a stage 4 independent reviewer',
        iNeed: 'to remove a recommendation I no longer need',
        soThat: 'the risk keeps only the recommendations that still apply',
        gherkin: `Feature: Remove an extra recommendation from a risk
  As a stage 4 independent reviewer
  I need to remove a recommendation I no longer need
  So that the risk keeps only the recommendations that still apply

  Scenario: AC1 — Reviewer removes a recommendation when there is more than one
    Given Risk 1 has Recommendation 1 and Recommendation 2
    When the reviewer chooses Remove next to Recommendation 2
    Then Recommendation 2 is removed
    And the Risk field stays on the card
    And the remaining recommendations are numbered again

  Scenario: AC2 — Remove is not shown for the only recommendation
    Given Risk 1 has only Recommendation 1
    Then Remove is not shown for that recommendation`,
        prototypes: [INC1_FORM],
        screenshots: [],
        documentation: [{ label: 'CAF-1321 recommendations and actions', slug: 'CAF-1321' }]
      },
      {
        slug: 'inc1-us4',
        id: 'INC1-US4',
        title: 'Add another risk',
        valueLine: 'As a stage 4 independent reviewer, I need to add another risk card, so that I can record recommendations for more than one risk.',
        asA: 'a stage 4 independent reviewer',
        iNeed: 'to add another risk card',
        soThat: 'I can record recommendations for more than one risk',
        gherkin: `Feature: Add another risk
  As a stage 4 independent reviewer
  I need to add another risk card
  So that I can record recommendations for more than one risk

  Scenario: AC1 — Reviewer adds a new risk card
    Given the reviewer is on Add risks and recommendations for A3.a
    When the reviewer chooses Add another risk
    Then a new risk card is added with a blank Risk field
    And the new card has one blank Recommendation 1
    And focus moves to the new Risk field`,
        prototypes: [INC1_FORM],
        screenshots: [],
        documentation: [{ label: 'CAF-1321 recommendations and actions', slug: 'CAF-1321' }]
      },
      {
        slug: 'inc1-us5',
        id: 'INC1-US5',
        title: 'Confirm before removing a risk',
        valueLine: 'As a stage 4 independent reviewer, I need a warning before a risk and its recommendations are deleted, so that I do not lose work by accident.',
        asA: 'a stage 4 independent reviewer',
        iNeed: 'a warning before a risk and its recommendations are deleted',
        soThat: 'I do not lose work by accident',
        gherkin: `Feature: Confirm before removing a risk
  As a stage 4 independent reviewer
  I need a warning before a risk and its recommendations are deleted
  So that I do not lose work by accident

  Scenario: AC1 — Remove risk asks for confirmation
    Given there is more than one risk on the page
    When the reviewer chooses Remove on Risk 1
    Then a confirmation asks "Are you sure you want to remove this risk?"
    And the confirmation says this will remove the risk and its recommendations
    And the risk and its recommendations stay on the page until the reviewer confirms

  Scenario: AC2 — Reviewer confirms remove
    Given the remove risk confirmation is open for Risk 1
    When the reviewer chooses Remove risk
    Then Risk 1 and its recommendations are removed
    And the remaining risks are numbered again

  Scenario: AC3 — Reviewer cancels remove
    Given the remove risk confirmation is open for Risk 1
    When the reviewer chooses Cancel, close, or Escape
    Then Risk 1 and its recommendations stay unchanged

  Scenario: AC4 — Remove is hidden when there is only one risk
    Given there is only one risk on the page
    Then Remove is not shown on that risk card`,
        prototypes: [INC1_FORM],
        screenshots: [],
        documentation: [{ label: 'CAF-1321 recommendations and actions', slug: 'CAF-1321' }]
      },
      {
        slug: 'inc1-us6',
        id: 'INC1-US6',
        title: 'Validate on Save and continue',
        valueLine: 'As a stage 4 independent reviewer, I need clear errors when a risk or recommendation is empty or over the word limit, so that I can fix the fields before I continue.',
        asA: 'a stage 4 independent reviewer',
        iNeed: 'clear errors when a risk or recommendation is empty or over the word limit',
        soThat: 'I can fix the fields before I continue',
        gherkin: `Feature: Validate risks and recommendations on Save and continue
  As a stage 4 independent reviewer
  I need clear errors when a risk or recommendation is empty or over the word limit
  So that I can fix the fields before I continue

  Scenario: AC1 — Empty fields show an error summary and inline errors
    Given the reviewer is on Add risks and recommendations for A3.a
    And a Risk field or Recommendation field is blank or only spaces
    When the reviewer chooses Save and continue
    Then the page stays on Add risks and recommendations
    And an error summary titled "There is a problem" appears above the heading
    And each failed field shows the same error inline
    And each summary link goes to the failed field
    And focus moves to the error summary

  Scenario: AC2 — Over-limit fields show word limit errors
    Given a Risk field has more than 250 words
    Or a Recommendation field has more than 750 words
    When the reviewer chooses Save and continue
    Then the page stays on Add risks and recommendations
    And the error summary and inline messages say the field must be within its word limit

  Scenario: AC3 — Valid form continues to reorder
    Given every Risk and Recommendation field is filled and within its word limit
    When the reviewer chooses Save and continue
    Then the reviewer goes to Change the order of risks and recommendations`,
        prototypes: [INC1_FORM],
        screenshots: [],
        documentation: [{ label: 'CAF-1321 recommendations and actions', slug: 'CAF-1321' }]
      }
    ]
  },
  {
    id: 'increment-2',
    shortTitle: 'Increment 2',
    title: 'Increment 2 — Change the order',
    goal: 'Let the reviewer set the order of risks, and of recommendations within each risk, before check.',
    dependsOn: 'Increment 1 (saved risk cards).',
    stories: [
      {
        slug: 'inc2-us1',
        id: 'INC2-US1',
        title: 'Move risks up and down',
        valueLine: 'As a stage 4 independent reviewer, I need to change the order of risks, so that they appear in the Independent Assurance Review Report in the order I choose.',
        asA: 'a stage 4 independent reviewer',
        iNeed: 'to change the order of risks',
        soThat: 'they appear in the Independent Assurance Review Report in the order I choose',
        gherkin: `Feature: Move risks up and down
  As a stage 4 independent reviewer
  I need to change the order of risks
  So that they appear in the Independent Assurance Review Report in the order I choose

  Scenario: AC1 — Reviewer moves a risk down
    Given the reorder page shows Risk 1 and Risk 2
    When the reviewer chooses Move down on Risk 1
    Then Risk 1 swaps with Risk 2
    And the cards are numbered again
    And a visually hidden status announces the new position

  Scenario: AC2 — First and last risk omit unavailable moves
    Given the reorder page shows more than one risk
    Then the first risk has no Move up
    And the last risk has no Move down

  Scenario: AC3 — One risk has no move actions
    Given the reorder page shows only one risk
    Then that risk card has no Move up or Move down`,
        prototypes: [INC2_REORDER],
        screenshots: [INC2_REORDER_SCREEN],
        documentation: [{ label: 'CAF-1321 recommendations and actions', slug: 'CAF-1321' }]
      },
      {
        slug: 'inc2-us2',
        id: 'INC2-US2',
        title: 'Move recommendations within a risk',
        valueLine: 'As a stage 4 independent reviewer, I need to change the order of recommendations under one risk, so that recommendations for that risk appear in the order I choose.',
        asA: 'a stage 4 independent reviewer',
        iNeed: 'to change the order of recommendations under one risk',
        soThat: 'recommendations for that risk appear in the order I choose',
        gherkin: `Feature: Move recommendations within a risk
  As a stage 4 independent reviewer
  I need to change the order of recommendations under one risk
  So that recommendations for that risk appear in the order I choose

  Scenario: AC1 — Reviewer moves a recommendation down
    Given Risk 1 has Recommendation 1 and Recommendation 2 on the reorder page
    When the reviewer chooses Move down on Recommendation 1
    Then Recommendation 1 swaps with Recommendation 2 under Risk 1
    And recommendations are numbered again under that risk

  Scenario: AC2 — Recommendation moves stay within the risk
    Given Risk 1 and Risk 2 each have recommendations
    When the reviewer moves a recommendation under Risk 1
    Then that recommendation stays under Risk 1
    And it does not move into Risk 2

  Scenario: AC3 — Move controls sit below the recommendation text
    Given a risk has more than one recommendation on the reorder page
    Then Move up and Move down for a recommendation sit below that recommendation text
    And those controls are aligned to the right of the row`,
        prototypes: [INC2_REORDER],
        screenshots: [],
        documentation: [{ label: 'CAF-1321 recommendations and actions', slug: 'CAF-1321' }]
      },
      {
        slug: 'inc2-us3',
        id: 'INC2-US3',
        title: 'Edit risks and recommendations from reorder',
        valueLine: 'As a stage 4 independent reviewer, I need to return to the A3.a form from the reorder page, so that I can change the risk and recommendation text before I continue.',
        asA: 'a stage 4 independent reviewer',
        iNeed: 'to return to the A3.a form from the reorder page',
        soThat: 'I can change the risk and recommendation text before I continue',
        gherkin: `Feature: Edit risks and recommendations from the reorder page
  As a stage 4 independent reviewer
  I need to return to the A3.a form from the reorder page
  So that I can change the risk and recommendation text before I continue

  Scenario: AC1 — Edit button returns to the add page
    Given the reviewer is on Change the order of risks and recommendations
    When the reviewer chooses Edit risks and recommendations
    Then the reviewer returns to Add risks and recommendations
    And the reorder form is not submitted

  Scenario: AC2 — Edit sits next to Save and continue
    Given the reorder page has saved risks
    Then a section-break divider sits above the button group
    And Save and continue is the primary button
    And Edit risks and recommendations is a secondary button next to it`,
        prototypes: [INC2_REORDER, INC1_FORM],
        screenshots: [],
        documentation: [{ label: 'CAF-1321 recommendations and actions', slug: 'CAF-1321' }]
      }
    ]
  },
  {
    id: 'increment-3',
    shortTitle: 'Increment 3',
    title: 'Increment 3 — IGP statements (CAF-1025)',
    goal: 'On Independent review, let the reviewer tick the IGP statements each risk addresses, and show those selections on reorder.',
    dependsOn: 'Increments 1 and 2.',
    outOfScope: 'Peer review.',
    stories: [
      {
        slug: 'inc3-us1',
        id: 'INC3-US1',
        title: 'Select IGP statements on each risk',
        valueLine: 'As a stage 4 independent reviewer, I need to tick the IGP statements each risk addresses, so that recommendations stay linked to the statements that prompted them.',
        asA: 'a stage 4 independent reviewer',
        iNeed: 'to tick the IGP statements each risk addresses',
        soThat: 'recommendations stay linked to the statements that prompted them',
        gherkin: `Feature: Select IGP statements on each risk
  As a stage 4 independent reviewer
  I need to tick the IGP statements each risk addresses
  So that recommendations stay linked to the statements that prompted them

  Scenario: AC1 — Each risk shows IGP checkboxes
    Given the reviewer is on Add risks and recommendations for A3.a with CAF-1025
    Then each risk card has the legend "Which IGP statements does this risk address?"
    And the hint says "Select all that apply"
    And the reviewer can tick Achieved and Not achieved statements for that outcome

  Scenario: AC2 — IGP checkboxes are not required to save
    Given every Risk and Recommendation field is filled and within its word limit
    And no IGP statement is selected on any risk
    When the reviewer chooses Save and continue
    Then the reviewer goes to Change the order of risks and recommendations`,
        prototypes: [INC3_FORM],
        screenshots: [INC3_TO_BE],
        documentation: [
          { label: 'CAF-1025 recommendations, risks and IGPs', slug: 'CAF-1025' },
          { label: 'CAF-1321 recommendations and actions', slug: 'CAF-1321' }
        ]
      },
      {
        slug: 'inc3-us2',
        id: 'INC3-US2',
        title: 'Show selected IGPs on reorder (CAF-1025)',
        valueLine: 'As a stage 4 independent reviewer, I need to see which IGP statements I selected for each risk, so that I can check them before I continue.',
        asA: 'a stage 4 independent reviewer',
        iNeed: 'to see which IGP statements I selected for each risk',
        soThat: 'I can check them before I continue',
        gherkin: `Feature: Show selected IGP statements on the reorder page
  As a stage 4 independent reviewer
  I need to see which IGP statements I selected for each risk
  So that I can check them before I continue

  Scenario: AC1 — Selected statements are listed on each risk
    Given the reviewer saved risks with IGP statements selected on the CAF-1025 form
    When the reviewer is on Change the order of risks and recommendations for CAF-1025
    Then each risk card lists the selected IGP statements

  Scenario: AC2 — None selected when no statements were ticked
    Given a risk was saved with no IGP statements selected
    When the reviewer is on the CAF-1025 reorder page
    Then that risk card shows "None selected"

  Scenario: AC3 — CAF-1025 navigation keeps the IGP variant
    Given the reviewer is on the CAF-1025 reorder page
    When the reviewer chooses Edit risks and recommendations or Back
    Then the reviewer returns to Add risks and recommendations with the CAF-1025 IGP checkboxes`,
        prototypes: [INC3_REORDER, INC3_FORM],
        screenshots: [INC3_TO_BE],
        documentation: [
          { label: 'CAF-1025 recommendations, risks and IGPs', slug: 'CAF-1025' },
          { label: 'CAF-1321 recommendations and actions', slug: 'CAF-1321' }
        ]
      }
    ]
  }
]

function getAllStories () {
  return INCREMENTS.flatMap(increment =>
    increment.stories.map(story => ({
      ...story,
      increment
    }))
  )
}

function getStoryBySlug (slug) {
  return getAllStories().find(story => story.slug === slug) || null
}

function getStorySlugs () {
  return getAllStories().map(story => story.slug)
}

module.exports = {
  INCREMENTS,
  getAllStories,
  getStoryBySlug,
  getStorySlugs
}
