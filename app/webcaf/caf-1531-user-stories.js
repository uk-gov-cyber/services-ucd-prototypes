'use strict'

/**
 * CAF-1531 IAR report user stories — board + detail source data.
 * Keep Gherkin aligned with the live CAF-1531 IAR report prototypes.
 */

const INC1_REPORT = {
  label: 'CAF-1531 IAR report format',
  path: '/review/task/9/iar-report-caf-1531'
}

const INC1_AS_IS_REPORT = {
  label: 'As-is IAR sample',
  path: '/review/task/9/iar-report-v5'
}

const INC1_REORDER = {
  label: 'Change the order of risks and recommendations',
  path: '/review/task/recommendations/reorder-a3-a'
}

const INC1_FORM = {
  label: 'Add risks and recommendations (A3.a)',
  path: '/review/task/recommendations/recommendation-a3-a'
}

const INC1_CONFIRMATION = {
  label: 'Independent review confirmation',
  path: '/review/confirmation'
}

const INC2_ACCOUNT = {
  label: 'Stage 5 My account',
  path: '/tip/my-account'
}

const INC2_IARR = {
  label: 'Stage 5 CAF-1531 IARR',
  path: '/tip/iar-report-caf-1531'
}

const INC2_AS_IS_IARR = {
  label: 'As-is Stage 5 IARR sample',
  path: '/tip/iar-report-v6'
}

const INC2_PEER_REPORT = {
  label: 'Peer review report',
  path: '/peer-review/task/9/iar-report-v6'
}

const INC3_REPORT_IGP = {
  label: 'CAF-1531 IAR report format with IGPs',
  path: '/review/task/9/iar-report-caf-1531-igp'
}

const INC3_FORM = {
  label: 'Add risks and recommendations (CAF-1025)',
  path: '/review/task/recommendations/recommendation-a3-a-v2'
}

const INC3_IARR_IGP = {
  label: 'Stage 5 CAF-1531 IARR with IGPs',
  path: '/tip/iar-report-caf-1531-igp'
}

const INC1_AS_IS = {
  label: 'As-is (IAR sample)',
  src: '/public/images/caf-1531-as-is-report.png',
  alt: 'As-is IAR report sample full table of recommendations. Priority recommendations use sample Rec numbers such as REC-21 and a shared sample risk description starting with R14.'
}

const INC1_TO_BE = {
  label: 'To-be (CAF-1531 prototype)',
  src: '/public/images/caf-1531-to-be-report.png',
  alt: 'To-be CAF-1531 IAR report. The full table starts with A3.a risks and recommendations. The Risk number column shows Risk 1, then a collapsed Recommendations summary. Risk 2 follows.'
}

const INCREMENTS = [
  {
    id: 'increment-1',
    shortTitle: 'Increment 1',
    title: 'Increment 1 — IAR report format (CAF-1531)',
    goal: 'Show each recorded A3.a risk with its numbered recommendations on the Independent Assurance Review report, in the order from Change the order of risks and recommendations.',
    dependsOn: 'CAF-1321 risk parent cards and reorder.',
    outOfScope: 'Other contributing outcomes still use the sample REC rows. Peer review.',
    stories: [
      {
        slug: 'inc1-us1',
        id: 'INC1-US1',
        title: 'Show A3.a risks and numbered recommendations',
        valueLine: 'As a stage 4 independent reviewer, I need the automated IAR report to show each A3.a risk with its numbered recommendations, so that the report matches how risks and recommendations are now recorded.',
        asA: 'a stage 4 independent reviewer',
        iNeed: 'the automated IAR report to show each A3.a risk with its numbered recommendations',
        soThat: 'the report matches how risks and recommendations are now recorded',
        gherkin: `Feature: Show A3.a risks and numbered recommendations on the IAR report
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
    And the inset text says other outcomes still use the sample recommendations`,
        prototypes: [INC1_REPORT, INC1_AS_IS_REPORT, INC1_FORM],
        screenshots: [INC1_AS_IS, INC1_TO_BE],
        documentation: [
          { label: 'CAF-1531 IAR report format', slug: 'CAF-1531' },
          { label: 'CAF-1321 recommendations and actions', slug: 'CAF-1321' }
        ]
      },
      {
        slug: 'inc1-us2',
        id: 'INC1-US2',
        title: 'Follow the recorded reorder order',
        valueLine: 'As a stage 4 independent reviewer, I need A3.a risks and recommendations on the IAR report to follow the order I set, so that the report shows the order I chose.',
        asA: 'a stage 4 independent reviewer',
        iNeed: 'A3.a risks and recommendations on the IAR report to follow the order I set',
        soThat: 'the report shows the order I chose',
        gherkin: `Feature: Follow the recorded reorder order on the IAR report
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
    And in the full table those recommendations appear as a numbered list inside Recommendations`,
        prototypes: [INC1_REPORT, INC1_REORDER],
        screenshots: [],
        documentation: [
          { label: 'CAF-1531 IAR report format', slug: 'CAF-1531' },
          { label: 'CAF-1321 recommendations and actions', slug: 'CAF-1321' }
        ]
      },
      {
        slug: 'inc1-us3',
        id: 'INC1-US3',
        title: 'Group A3.a recommendations by risk in the full table',
        valueLine: 'As a stage 4 independent reviewer, I need the full table of recommendations to group A3.a recommendations under each risk, so that several recommendations share one risk instead of repeating the risk on separate rows.',
        asA: 'a stage 4 independent reviewer',
        iNeed: 'the full table of recommendations to group A3.a recommendations under each risk',
        soThat: 'several recommendations share one risk instead of repeating the risk on separate rows',
        gherkin: `Feature: Group A3.a recommendations by risk in the full table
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
    Then outcomes other than A3.a still use the sample recommendation IDs such as REC-15`,
        prototypes: [INC1_REPORT, INC1_AS_IS_REPORT],
        screenshots: [INC1_TO_BE],
        documentation: [
          { label: 'CAF-1531 IAR report format', slug: 'CAF-1531' }
        ]
      },
      {
        slug: 'inc1-us4',
        id: 'INC1-US4',
        title: 'Use mock A3.a cards when no data is saved',
        valueLine: 'As a stage 4 independent reviewer, I need the CAF-1531 report to show the A3.a mock cards when no A3.a data is saved, so that I can review the to-be format without filling in the form.',
        asA: 'a stage 4 independent reviewer',
        iNeed: 'the CAF-1531 report to show the A3.a mock cards when no A3.a data is saved',
        soThat: 'I can review the to-be format without filling in the form',
        gherkin: `Feature: Use mock A3.a cards when no review data is saved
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
    And the mock cards are not used`,
        prototypes: [INC1_REPORT, INC1_FORM],
        screenshots: [INC1_TO_BE],
        documentation: [
          { label: 'CAF-1531 IAR report format', slug: 'CAF-1531' },
          { label: 'CAF-1321 recommendations and actions', slug: 'CAF-1321' }
        ]
      },
      {
        slug: 'inc1-us5',
        id: 'INC1-US5',
        title: 'Keep the as-is IAR sample and confirmation report',
        valueLine: 'As a stage 4 independent reviewer, I need the original IAR sample and View report on independent review confirmation to stay available, so that I can still open the as-is report while the CAF-1531 format is a separate prototype page.',
        asA: 'a stage 4 independent reviewer',
        iNeed: 'the original IAR sample and View report on independent review confirmation to stay available',
        soThat: 'I can still open the as-is report while the CAF-1531 format is a separate prototype page',
        gherkin: `Feature: Keep the as-is IAR sample and confirmation View report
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
    And that sample does not show the reviewer’s typed A3.a risks`,
        prototypes: [INC1_AS_IS_REPORT, INC1_CONFIRMATION, INC1_REPORT],
        screenshots: [INC1_AS_IS],
        documentation: [
          { label: 'CAF-1531 IAR report format', slug: 'CAF-1531' },
          { label: 'CAF-1321 recommendations and actions', slug: 'CAF-1321' }
        ]
      }
    ]
  },
  {
    id: 'increment-2',
    shortTitle: 'Increment 2',
    title: 'Increment 2 — Stage 5 IARR',
    goal: 'Stage 5 View final IARR opens the CAF-1531 IARR with the same A3.a risks and numbered recommendations.',
    dependsOn: 'Increment 1.',
    outOfScope: 'Stage 5 TIP action lists still review one sample recommendation at a time. Grouping those lists under one A3.a risk is still open.',
    stories: [
      {
        slug: 'inc2-us1',
        id: 'INC2-US1',
        title: 'Open the CAF-1531 IARR from View final IARR',
        valueLine: 'As a Stage 5 organisation lead, I need View final IARR to open the CAF-1531 IARR, so that I can read A3.a risks and recommendations in the updated report format.',
        asA: 'a Stage 5 organisation lead',
        iNeed: 'View final IARR to open the CAF-1531 IARR',
        soThat: 'I can read A3.a risks and recommendations in the updated report format',
        gherkin: `Feature: Open the CAF-1531 IARR from View final IARR
  As a Stage 5 organisation lead
  I need View final IARR to open the CAF-1531 IARR
  So that I can read A3.a risks and recommendations in the updated report format

  Scenario: AC1 — View final IARR opens the CAF-1531 IARR
    Given the organisation lead is on Stage 5 My account
    When the organisation lead chooses View final IARR
    Then the Stage 5 CAF-1531 IARR opens
    And that page uses the CAF-1531 A3.a format
    And View final IARR does not open the IGP variation`,
        prototypes: [INC2_ACCOUNT, INC2_IARR],
        screenshots: [],
        documentation: [
          { label: 'CAF-1531 IAR report format', slug: 'CAF-1531' }
        ]
      },
      {
        slug: 'inc2-us2',
        id: 'INC2-US2',
        title: 'Show the same A3.a format on the Stage 5 IARR',
        valueLine: 'As a Stage 5 organisation lead, I need the Stage 5 IARR to show the same A3.a risks and numbered recommendations as the CAF-1531 IAR report, so that the organisation sees the same recorded order.',
        asA: 'a Stage 5 organisation lead',
        iNeed: 'the Stage 5 IARR to show the same A3.a risks and numbered recommendations as the CAF-1531 IAR report',
        soThat: 'the organisation sees the same recorded order',
        gherkin: `Feature: Show the same A3.a format on the Stage 5 IARR
  As a Stage 5 organisation lead
  I need the Stage 5 IARR to show the same A3.a risks and numbered recommendations as the CAF-1531 IAR report
  So that the organisation sees the same recorded order

  Scenario: AC1 — Stage 5 IARR lists A3.a risks with numbered recommendations
    Given A3.a risks and recommendations are saved in the browser
    When the organisation lead opens the Stage 5 CAF-1531 IARR
    Then the A3.a outcome heading is "Risks and recommendations for A3.a"
    And each risk is numbered Risk 1, Risk 2, and so on, from the recorded order
    And the recommendations under that risk are a numbered list
    And the full table groups A3.a recommendations by risk
    And the first A3.a column in the full table is "Risk number"
    And each A3.a risk row in the full table is followed by Recommendations in a details component
    And the order matches the saved A3.a order

  Scenario: AC2 — Empty browser storage shows the same mock cards
    Given there is no saved A3.a data in the browser
    When the organisation lead opens the Stage 5 CAF-1531 IARR
    Then A3.a shows 3 mock risks, with 4, 4 and 2 numbered recommendations

  Scenario: AC3 — Other outcomes stay as the sample REC rows
    Given the organisation lead opens the Stage 5 CAF-1531 IARR
    Then outcomes other than A3.a still use the sample recommendation IDs`,
        prototypes: [INC2_IARR, INC1_REPORT],
        screenshots: [],
        documentation: [
          { label: 'CAF-1531 IAR report format', slug: 'CAF-1531' }
        ]
      },
      {
        slug: 'inc2-us3',
        id: 'INC2-US3',
        title: 'Keep Stage 5 as-is sample, peer review and TIP action lists',
        valueLine: 'As a business analyst, I need the Stage 5 as-is IARR sample, the peer review report and the TIP action lists to stay unchanged, so that CAF-1531 only updates the Independent Assurance Review report format.',
        asA: 'a business analyst',
        iNeed: 'the Stage 5 as-is IARR sample, the peer review report and the TIP action lists to stay unchanged',
        soThat: 'CAF-1531 only updates the Independent Assurance Review report format',
        gherkin: `Feature: Keep Stage 5 as-is sample, peer review and TIP action lists unchanged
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
    And those lists do not yet group several recommendations under one A3.a risk`,
        prototypes: [INC2_AS_IS_IARR, INC2_PEER_REPORT, INC2_IARR],
        screenshots: [],
        documentation: [
          { label: 'CAF-1531 IAR report format', slug: 'CAF-1531' }
        ]
      }
    ]
  },
  {
    id: 'increment-3',
    shortTitle: 'Increment 3',
    title: 'Increment 3 — IGP statements on the report',
    goal: 'On the IGP variation, show the IGP statements ticked for each A3.a risk, including None selected when no statements were ticked.',
    dependsOn: 'Increments 1 and 2, and CAF-1025 IGP checkboxes.',
    outOfScope: 'Whether the IGP variation becomes the live IAR report format. Stage 5 View final IARR still opens the CAF-1531 IARR without IGPs.',
    stories: [
      {
        slug: 'inc3-us1',
        id: 'INC3-US1',
        title: 'Show IGP statements linked to each A3.a risk',
        valueLine: 'As a stage 4 independent reviewer, I need the IGP variation of the IAR report to list the IGP statements ticked for each A3.a risk, so that I can see which statements that risk addresses.',
        asA: 'a stage 4 independent reviewer',
        iNeed: 'the IGP variation of the IAR report to list the IGP statements ticked for each A3.a risk',
        soThat: 'I can see which statements that risk addresses',
        gherkin: `Feature: Show IGP statements linked to each A3.a risk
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
    And the full table does not show an IGP statements details component`,
        prototypes: [INC3_REPORT_IGP, INC3_FORM, INC1_REPORT],
        screenshots: [],
        documentation: [
          { label: 'CAF-1531 IAR report format', slug: 'CAF-1531' },
          { label: 'CAF-1025 recommendations, risks and IGPs', slug: 'CAF-1025' }
        ]
      },
      {
        slug: 'inc3-us2',
        id: 'INC3-US2',
        title: 'Show None selected when no IGP statements were ticked',
        valueLine: 'As a stage 4 independent reviewer, I need the IGP variation to say None selected when a risk has no IGP statements, so that an empty selection is clear on the report.',
        asA: 'a stage 4 independent reviewer',
        iNeed: 'the IGP variation to say None selected when a risk has no IGP statements',
        soThat: 'an empty selection is clear on the report',
        gherkin: `Feature: Show None selected when no IGP statements were ticked
  As a stage 4 independent reviewer
  I need the IGP variation to say None selected when a risk has no IGP statements
  So that an empty selection is clear on the report

  Scenario: AC1 — A saved risk with no IGP statements shows None selected
    Given a risk was saved with no IGP statements selected
    When the reviewer opens the CAF-1531 IAR report with IGPs
    Then that risk lists "None selected" under IGP statements
    And the recommendations under that risk still appear as a numbered list
    And in the full table the IGP statements details component for that risk shows "None selected"`,
        prototypes: [INC3_REPORT_IGP, INC3_FORM],
        screenshots: [],
        documentation: [
          { label: 'CAF-1531 IAR report format', slug: 'CAF-1531' },
          { label: 'CAF-1025 recommendations, risks and IGPs', slug: 'CAF-1025' }
        ]
      },
      {
        slug: 'inc3-us3',
        id: 'INC3-US3',
        title: 'Use mock IGP selections when no A3.a data is saved',
        valueLine: 'As a stage 4 independent reviewer, I need the IGP variation to use the CAF-1025 mock cards when no A3.a data is saved, so that I can review the IGP format without filling in the form.',
        asA: 'a stage 4 independent reviewer',
        iNeed: 'the IGP variation to use the CAF-1025 mock cards when no A3.a data is saved',
        soThat: 'I can review the IGP format without filling in the form',
        gherkin: `Feature: Use mock IGP selections when no A3.a data is saved
  As a stage 4 independent reviewer
  I need the IGP variation to use the CAF-1025 mock cards when no A3.a data is saved
  So that I can review the IGP format without filling in the form

  Scenario: AC1 — Empty browser storage shows mock risks and mock IGP selections
    Given there is no saved A3.a data in the browser
    When the reviewer opens the CAF-1531 IAR report with IGPs
    Then A3.a shows 3 mock risks, with 4, 4 and 2 numbered recommendations
    And each mock risk lists the CAF-1025 mock IGP statements for that risk
    And in the full table each mock risk has Recommendations and IGP statements in details components`,
        prototypes: [INC3_REPORT_IGP, INC3_FORM],
        screenshots: [],
        documentation: [
          { label: 'CAF-1531 IAR report format', slug: 'CAF-1531' },
          { label: 'CAF-1025 recommendations, risks and IGPs', slug: 'CAF-1025' }
        ]
      },
      {
        slug: 'inc3-us4',
        id: 'INC3-US4',
        title: 'Open the Stage 5 IARR with IGPs as a separate variation',
        valueLine: 'As a Stage 5 organisation lead, I need a Stage 5 IARR variation that shows the IGP statements linked to each A3.a risk, so that I can review that format without changing View final IARR.',
        asA: 'a Stage 5 organisation lead',
        iNeed: 'a Stage 5 IARR variation that shows the IGP statements linked to each A3.a risk',
        soThat: 'I can review that format without changing View final IARR',
        gherkin: `Feature: Open the Stage 5 IARR with IGPs as a separate variation
  As a Stage 5 organisation lead
  I need a Stage 5 IARR variation that shows the IGP statements linked to each A3.a risk
  So that I can review that format without changing View final IARR

  Scenario: AC1 — Stage 5 IARR with IGPs uses the same IGP grouping
    Given the organisation lead opens the Stage 5 CAF-1531 IARR with IGPs
    Then each A3.a risk is numbered Risk 1, Risk 2, and so on
    And each A3.a risk shows numbered recommendations
    And each risk lists the IGP statements ticked for that risk
    And in the full table, Recommendations and IGP statements for that risk are in details components
    And a risk with no IGP statements shows "None selected"

  Scenario: AC2 — View final IARR still opens the CAF-1531 IARR without IGPs
    Given the organisation lead is on Stage 5 My account
    When the organisation lead chooses View final IARR
    Then the Stage 5 CAF-1531 IARR without IGPs opens
    And View final IARR does not open the IGP variation`,
        prototypes: [INC3_IARR_IGP, INC2_IARR, INC2_ACCOUNT],
        screenshots: [],
        documentation: [
          { label: 'CAF-1531 IAR report format', slug: 'CAF-1531' },
          { label: 'CAF-1025 recommendations, risks and IGPs', slug: 'CAF-1025' }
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
