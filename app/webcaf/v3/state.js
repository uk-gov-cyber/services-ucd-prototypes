'use strict'

const caf = require('./caf')

function ensureV3 (versionData) {
  if (!versionData.v3 || typeof versionData.v3 !== 'object') {
    versionData.v3 = {}
  }
  return versionData.v3
}

function defaultSystem () {
  return {
    name: 'Microsoft CS version 3',
    description: 'Corporate Microsoft services used by the organisation.',
    owner: 'Joe Bloggs'
  }
}

function emptyAssessment () {
  return {
    status: 'draft',
    created: true,
    system: defaultSystem(),
    cafProfile: '',
    reviewType: '',
    outcomes: {},
    submittedAt: '',
    reference: ''
  }
}

function startAssessment () {
  return {
    status: 'draft',
    created: false,
    system: {
      name: '',
      description: '',
      owner: ''
    },
    cafProfile: '',
    reviewType: '',
    outcomes: {},
    submittedAt: '',
    reference: ''
  }
}

function maybeCreateAssessment (assessment) {
  if (assessment.system && assessment.system.name && assessment.cafProfile && assessment.reviewType) {
    assessment.created = true
  }
  return assessment
}

function getAssessment (versionData) {
  const v3 = ensureV3(versionData)
  if (!v3.assessment) {
    v3.assessment = emptyAssessment()
  }
  if (v3.assessment.created === undefined) {
    v3.assessment.created = Boolean(v3.assessment.system && v3.assessment.system.name)
  }
  return v3.assessment
}

function outcomeAnswer (assessment, code) {
  if (!assessment.outcomes[code]) {
    assessment.outcomes[code] = {
      selected: {},
      comments: {},
      summary: '',
      confirmed: false
    }
  }
  return assessment.outcomes[code]
}

function decorateOutcomeAnswer (outcome, answer, cafProfile) {
  const selected = (answer && answer.selected) || {}
  const status = caf.calculateOutcomeStatus(outcome, selected)
  const profile = caf.profileRequirementMet(outcome, cafProfile, status.outcome_status)
  return {
    ...answer,
    selected,
    status: status.outcome_status,
    statusMessage: status.outcome_status_message,
    profileMet: profile.met,
    profileRequired: profile.required
  }
}

function assessmentProgress (assessment) {
  const outcomes = caf.allOutcomes()
  const completed = outcomes.filter(outcome => assessment.outcomes[outcome.code] && assessment.outcomes[outcome.code].confirmed).length
  return {
    total: outcomes.length,
    completed,
    percent: Math.floor((completed / outcomes.length) * 100)
  }
}

function isOutcomeConfirmed (assessment, code) {
  return Boolean(assessment.outcomes[code] && assessment.outcomes[code].confirmed)
}

function isObjectiveComplete (assessment, objective) {
  for (const principle of objective.principles) {
    for (const outcome of principle.outcomes) {
      if (!isOutcomeConfirmed(assessment, outcome.code)) {
        return false
      }
    }
  }
  return true
}

function allObjectivesComplete (assessment) {
  return caf.caf40.objectives.every(objective => isObjectiveComplete(assessment, objective))
}

function resetAssessment (versionData) {
  const v3 = ensureV3(versionData)
  v3.assessment = startAssessment()
  return v3.assessment
}

function fillSampleAssessment (assessment) {
  for (const outcome of caf.allOutcomes()) {
    const selected = {}
    const isA3a = outcome.code === 'A3.a'
    for (const item of outcome.indicators.achieved || []) {
      selected[item.code] = !isA3a
    }
    for (const item of outcome.indicators['partially-achieved'] || []) {
      selected[item.code] = false
    }
    for (const item of outcome.indicators['not-achieved'] || []) {
      selected[item.code] = isA3a
    }
    assessment.outcomes[outcome.code] = {
      selected,
      comments: isA3a ? { [(outcome.indicators['not-achieved'][0] || {}).code]: 'Legacy assets are not yet fully inventoried.' } : {},
      summary: isA3a
        ? 'Primary infrastructure is identified, but legacy and integration assets are not fully documented.'
        : `The organisation has assessed ${outcome.code} ${outcome.title} against CAF 4.0.`,
      confirmed: true
    }
  }
  if (!assessment.system || !assessment.system.name) {
    assessment.system = defaultSystem()
  }
  if (!assessment.cafProfile) {
    assessment.cafProfile = 'baseline'
  }
  if (!assessment.reviewType) {
    assessment.reviewType = 'independent'
  }
  assessment.created = true
}

function seedSubmittedAssessment (versionData) {
  const assessment = getAssessment(versionData)
  if (assessment.status === 'submitted' && assessmentProgress(assessment).completed === caf.allOutcomes().length) {
    return assessment
  }
  fillSampleAssessment(assessment)
  assessment.status = 'submitted'
  assessment.submittedAt = '24 December 2026'
  assessment.created = true
  if (!assessment.reference) {
    assessment.reference = 'WC3-MSCS-2026'
  }
  return assessment
}

function emptyReview (reviewType) {
  return {
    type: reviewType || 'independent',
    status: 'todo',
    systemConfirmed: false,
    outcomes: {},
    objectives: {},
    period: '',
    method: '',
    evidence: '',
    company: '',
    reports: [],
    finalised: false
  }
}

function reviewKey (reviewType) {
  return reviewType === 'peer_review' ? 'peerReview' : 'review'
}

function getReview (versionData, reviewType) {
  const v3 = ensureV3(versionData)
  const key = reviewKey(reviewType)
  if (!v3[key]) {
    const assessment = v3.assessment && v3.assessment.status === 'submitted'
      ? v3.assessment
      : seedSubmittedAssessment(versionData)
    const type = reviewType || (assessment.reviewType === 'peer_review' ? 'peer_review' : 'independent')
    v3[key] = emptyReview(type)
  }
  return v3[key]
}

function reviewOutcome (review, code) {
  if (!review.outcomes[code]) {
    review.outcomes[code] = {
      igpAnswers: {},
      comments: {},
      decision: '',
      summary: '',
      risks: []
    }
  }
  return review.outcomes[code]
}

function sampleRisksForA3a () {
  const outcome = caf.getOutcome('A3.a')
  const igps = (outcome.indicators['not-achieved'] || []).slice(0, 2).map(item => item.code)
  return [
    {
      risk: 'Legacy and integration assets are not fully identified or owned.',
      details: [
        'Complete the inventory for legacy and integration assets.',
        'Assign accountable owners and a review cadence for those assets.'
      ],
      igps
    },
    {
      risk: 'Asset records are not reviewed often enough to stay current.',
      details: [
        'Set a periodic review of the asset inventory.'
      ],
      igps: igps.slice(0, 1)
    }
  ]
}

function fillSampleReview (versionData, reviewType) {
  const assessment = seedSubmittedAssessment(versionData)
  const review = getReview(versionData, reviewType)
  review.type = reviewType === 'peer_review' ? 'peer_review' : (review.type || 'independent')
  review.systemConfirmed = true
  review.status = 'in-progress'
  for (const outcome of caf.allOutcomes()) {
    const self = decorateOutcomeAnswer(outcome, assessment.outcomes[outcome.code], assessment.cafProfile)
    const igpAnswers = {}
    for (const group of caf.indicatorGroups(outcome)) {
      for (const item of group.items) {
        igpAnswers[item.code] = assessment.outcomes[outcome.code].selected[item.code] ? 'yes' : 'no'
      }
    }
    review.outcomes[outcome.code] = {
      igpAnswers,
      comments: {},
      decision: self.status,
      summary: `Independent review of ${outcome.code} ${outcome.title}.`,
      risks: outcome.code === 'A3.a' && review.type === 'independent' ? sampleRisksForA3a() : (
        outcome.code === 'A3.a' && review.type === 'peer_review'
          ? [{ risk: '', details: ['Complete the inventory for legacy and integration assets.'], igps: [] }]
          : []
      )
    }
  }
  for (const objective of caf.caf40.objectives) {
    review.objectives[objective.code] = {
      goodPractice: `${objective.code} has documented ownership for the in-scope system.`,
      improvement: `${objective.code} needs stronger evidence for the remaining gaps.`
    }
  }
  review.period = '1 April 2026 to 31 March 2027'
  review.method = 'Document review and interviews'
  review.evidence = 'The evidence sampled was sufficient for the in-scope system.'
  review.company = 'HMRC'
  return review
}

function flattenRecommendations (review) {
  const rows = []
  for (const outcome of caf.allOutcomes()) {
    const recorded = review.outcomes[outcome.code]
    if (!recorded || !Array.isArray(recorded.risks)) {
      continue
    }
    let recIndex = 0
    recorded.risks.forEach((risk, riskIndex) => {
      const details = Array.isArray(risk.details) ? risk.details.filter(Boolean) : []
      details.forEach(detail => {
        recIndex += 1
        rows.push({
          id: caf.recId(outcome.code, recIndex - 1),
          outcomeCode: outcome.code,
          outcomeTitle: outcome.title,
          objectiveCode: outcome.objectiveCode,
          riskNumber: riskIndex + 1,
          risk: risk.risk,
          text: detail,
          igps: risk.igps || [],
          priority: recorded.decision === 'Achieved' ? 'other' : 'priority'
        })
      })
    })
  }
  return rows
}

function reportRiskGroups (review) {
  const groups = []
  for (const outcome of caf.allOutcomes()) {
    const recorded = review.outcomes[outcome.code]
    if (!recorded || !recorded.risks || !recorded.risks.length) {
      continue
    }
    recorded.risks.forEach((risk, index) => {
      groups.push({
        number: index + 1,
        label: `Risk ${index + 1}`,
        outcomeCode: outcome.code,
        outcomeTitle: outcome.title,
        risk: risk.risk,
        recommendations: (risk.details || []).filter(Boolean),
        igps: (risk.igps || []).map(code => {
          const match = caf.indicatorGroups(outcome).flatMap(group => group.items).find(item => item.code === code)
          return match ? `${match.code}: ${match.description}` : code
        })
      })
    })
  }
  return groups
}

function getTip (versionData, reviewType) {
  const v3 = ensureV3(versionData)
  const key = reviewType === 'peer_review' ? 'peerTip' : 'tip'
  if (!v3[key]) {
    v3[key] = {
      status: 'todo',
      actions: {}
    }
  }
  return v3[key]
}

function tipRecommendations (versionData, reviewType) {
  const review = getReview(versionData, reviewType)
  return flattenRecommendations(review)
}

module.exports = {
  ensureV3,
  getAssessment,
  resetAssessment,
  maybeCreateAssessment,
  outcomeAnswer,
  decorateOutcomeAnswer,
  assessmentProgress,
  isOutcomeConfirmed,
  isObjectiveComplete,
  allObjectivesComplete,
  fillSampleAssessment,
  seedSubmittedAssessment,
  getReview,
  reviewOutcome,
  fillSampleReview,
  flattenRecommendations,
  reportRiskGroups,
  getTip,
  tipRecommendations,
  emptyAssessment,
  startAssessment
}
