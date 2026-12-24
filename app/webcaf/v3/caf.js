'use strict'

const caf40 = require('../../views/webcaf/3-0/caf-40.json')

const STATUS_SCORES = {
  Achieved: 3,
  'Partially achieved': 2,
  'Not achieved': 1
}

function allOutcomes () {
  const outcomes = []
  for (const objective of caf40.objectives) {
    for (const principle of objective.principles) {
      for (const outcome of principle.outcomes) {
        outcomes.push({
          ...outcome,
          objectiveCode: objective.code,
          objectiveTitle: objective.title,
          principleCode: principle.code,
          principleTitle: principle.title
        })
      }
    }
  }
  return outcomes
}

function getOutcome (code) {
  return allOutcomes().find(outcome => outcome.code === code) || null
}

function getObjective (code) {
  return caf40.objectives.find(objective => objective.code === String(code || '').toUpperCase()) || null
}

function capfirst (value) {
  const text = String(value || '').toLowerCase()
  return text ? text.charAt(0).toUpperCase() + text.slice(1) : ''
}

function slugify (value) {
  return String(value || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

function principleNcscHref (objective, principle) {
  const objectiveSlug = (objective.code === 'B' || objective.code === 'D')
    ? slugify(objective.code)
    : slugify(`${objective.code} ${objective.title}`)
  const principleSlug = slugify(`${principle.code} ${principle.title}`)
  return `https://www.ncsc.gov.uk/collection/cyber-assessment-framework/caf-objective-${objectiveSlug}/principle-${principleSlug}`
}

function nextObjectiveCode (code) {
  const codes = caf40.objectives.map(objective => objective.code)
  const index = codes.indexOf(String(code || '').toUpperCase())
  return index >= 0 && index < codes.length - 1 ? codes[index + 1] : null
}

function outcomeSlug (code) {
  return String(code || '').toLowerCase().replace('.', '')
}

function outcomeFromSlug (slug) {
  const value = String(slug || '').toLowerCase()
  return allOutcomes().find(outcome => outcomeSlug(outcome.code) === value) || null
}

function indicatorGroups (outcome) {
  return [
    { key: 'achieved', legend: 'Achieved statements', hint: 'You will achieve this outcome if you select all statements.', items: outcome.indicators.achieved || [] },
    { key: 'partially-achieved', legend: 'Partially achieved statements', hint: 'You will partially achieve this outcome if you select all statements.', items: outcome.indicators['partially-achieved'] || [] },
    { key: 'not-achieved', legend: 'Not achieved statements', hint: 'You will not achieve this outcome if you select any of these statements.', items: outcome.indicators['not-achieved'] || [] }
  ].filter(group => group.items.length)
}

function selectionKey (items, selected) {
  if (!items.length || items.every(item => !selected[item.code])) {
    return 'none'
  }
  if (items.every(item => selected[item.code])) {
    return 'all'
  }
  return 'some'
}

function calculateOutcomeStatus (outcome, selected) {
  const achieved = selectionKey(outcome.indicators.achieved || [], selected || {})
  const partial = selectionKey(outcome.indicators['partially-achieved'] || [], selected || {})
  const notAchieved = selectionKey(outcome.indicators['not-achieved'] || [], selected || {})
  const rule = caf40.assessmentRules[`${achieved}_${partial}_${notAchieved}`]
  return rule || {
    outcome_status: 'Not achieved',
    outcome_status_message: caf40.assessmentRules.none_none_none.outcome_status_message
  }
}

function profileKey (cafProfile) {
  return cafProfile === 'enhanced' ? 'enhanced' : 'baseline'
}

function profileLabel (cafProfile) {
  return cafProfile === 'enhanced' ? 'Enhanced' : 'Basic'
}

function profileRequirementMet (outcome, cafProfile, status) {
  const requirement = outcome.minProfile && outcome.minProfile[profileKey(cafProfile)]
  if (!requirement) {
    return { met: 'Yes', required: 'N/A' }
  }
  if (!status) {
    return { met: 'Not met', required: requirement }
  }
  const met = STATUS_SCORES[status] >= STATUS_SCORES[requirement] ? 'Yes' : 'Not met'
  return { met, required: requirement }
}

function recId (outcomeCode, index) {
  return `REC-${String(outcomeCode).replace('.', '').toUpperCase()}${index + 1}`
}

function reviewTypeLabel (reviewType) {
  if (reviewType === 'peer_review') {
    return 'Peer Review'
  }
  if (reviewType === 'self' || reviewType === 'self_assessment') {
    return 'No review, self-assessment only'
  }
  if (reviewType === 'not_decided') {
    return 'Not decided'
  }
  return 'Independent Assurance Review'
}

module.exports = {
  caf40,
  allOutcomes,
  getOutcome,
  getObjective,
  capfirst,
  principleNcscHref,
  nextObjectiveCode,
  outcomeSlug,
  outcomeFromSlug,
  indicatorGroups,
  calculateOutcomeStatus,
  profileLabel,
  profileRequirementMet,
  recId,
  reviewTypeLabel
}
