'use strict'

const govukPrototypeKit = require('govuk-prototype-kit')
const router = govukPrototypeKit.requests.setupRouter()
const { ensureVersionSession } = require('../../../../../webcaf/mount-version')
const caf = require('../../../../../webcaf/v3/caf')
const state = require('../../../../../webcaf/v3/state')
const personasApi = require('../../personas')

const VERSION = '3-0'
const BASE = '/webcaf/3-0'
const VIEW = 'webcaf/3-0/complete'

function versionData (req) {
  return ensureVersionSession(req, VERSION)
}

function assessmentLocals (req) {
  const assessment = state.getAssessment(versionData(req))
  const decoratedOutcomes = {}
  for (const outcome of caf.allOutcomes()) {
    decoratedOutcomes[outcome.code] = state.decorateOutcomeAnswer(
      outcome,
      assessment.outcomes[outcome.code] || { selected: {}, comments: {}, summary: '', confirmed: false },
      assessment.cafProfile
    )
  }
  const progress = state.assessmentProgress(assessment)
  const objectiveStatuses = {}
  const displayObjectives = caf.caf40.objectives.map(objective => ({
    ...objective,
    displayTitle: caf.capfirst(objective.title),
    principles: objective.principles.map(principle => ({
      ...principle,
      displayTitle: caf.capfirst(principle.title),
      ncscHref: caf.principleNcscHref(objective, principle),
      outcomes: principle.outcomes.map(outcome => ({
        ...outcome,
        displayTitle: caf.capfirst(outcome.title),
        slug: caf.outcomeSlug(outcome.code)
      }))
    }))
  }))
  for (const objective of caf.caf40.objectives) {
    objectiveStatuses[objective.code] = state.isObjectiveComplete(assessment, objective)
  }
  return {
    assessment,
    objectives: displayObjectives,
    progress,
    profileLabel: caf.profileLabel(assessment.cafProfile),
    reviewTypeLabel: caf.reviewTypeLabel(assessment.reviewType),
    decoratedOutcomes,
    objectiveStatuses,
    canStartObjectives: Boolean(assessment.created),
    allObjectivesComplete: state.allObjectivesComplete(assessment),
    cutoffPeriodStart: '2026',
    cutoffPeriodEnd: '2027',
    cutoffTime: '11:59pm',
    cutoffDate: '31 March 2027',
    review: versionData(req).v3 && versionData(req).v3.review
  }
}

function selectedFromBody (body) {
  const values = body.indicators
  const list = Array.isArray(values) ? values : (values ? [values] : [])
  const selected = {}
  for (const code of list) {
    selected[code] = true
  }
  return selected
}

function commentsFromBody (body, outcome) {
  const comments = {}
  for (const group of caf.indicatorGroups(outcome)) {
    for (const item of group.items) {
      const value = body[`comment-${item.code}`]
      if (typeof value === 'string' && value.trim()) {
        comments[item.code] = value.trim()
      }
    }
  }
  return comments
}

const SYSTEM_TYPE_LABELS = {
  directly_delivers_public_services: 'It directly delivers public services',
  supports_other_critical_systems: 'It provides core infrastructure essential for other critical systems to function',
  is_critical_for_day_to_day_operations: 'It provides corporate services or functions required for day-to-day operations for example, payroll'
}

const SYSTEM_OWNER_LABELS = {
  owned_by_organisation_being_assessed: 'The organisation being assessed',
  owned_by_another_government_organisation: 'Another government organisation',
  owned_by_third_party_company: 'Third-party company'
}

function asList (value) {
  if (Array.isArray(value)) {
    return value
  }
  return value ? [value] : []
}

function applyCyberAdviserLocals (req, res) {
  const data = versionData(req)
  data.prototypePersona = 'cyber-adviser'
  delete data.prototypePersonaOrg
  const persona = personasApi.getPersonaById('cyber-adviser')
  res.locals.activePersona = persona
  res.locals.activePersonaOrgId = null
  res.locals.activePersonaOrganisationName = persona.organisationName
  res.locals.headerAccountHref = personasApi.getPersonaAccountPath(persona, null, BASE)
  res.locals.personaSwitcherRows = personasApi.getSwitcherRows(persona.id, null)
}

function systemFormLocals (req) {
  const assessment = state.getAssessment(versionData(req))
  const captured = assessment.system.detailsCaptured
  return {
    ...assessmentLocals(req),
    systemForm: captured
      ? {
          name: assessment.system.name,
          systemType: assessment.system.systemType,
          lastAssessed: assessment.system.lastAssessed,
          systemOwner: assessment.system.systemOwner,
          hostingType: assessment.system.hostingType,
          corporateServices: assessment.system.corporateServices || [],
          corporateServicesOther: assessment.system.corporateServicesOther || ''
        }
      : {}
  }
}

router.get('/', (req, res) => {
  res.redirect(`${BASE}/complete/my-account-ga-lead`)
})

router.get('/my-account', (req, res) => {
  res.redirect(res.locals.headerAccountHref || `${BASE}/complete/my-account-ga-lead`)
})

for (const page of ['my-account-ga-lead', 'my-account-org-user']) {
  router.get(`/${page}`, (req, res) => {
    res.render(`${VIEW}/${page}`, assessmentLocals(req))
  })
}

router.get('/my-account-dept', (req, res) => {
  const data = versionData(req)
  data.prototypePersona = 'cyber-adviser'
  delete data.prototypePersonaOrg
  const persona = personasApi.getPersonaById('cyber-adviser')
  res.locals.activePersona = persona
  res.locals.activePersonaOrgId = null
  res.locals.activePersonaOrganisationName = persona.organisationName
  res.locals.headerAccountHref = personasApi.getPersonaAccountPath(persona, null, BASE)
  res.locals.personaSwitcherRows = personasApi.getSwitcherRows(persona.id, null)
  res.render(`${VIEW}/my-account-dept`, assessmentLocals(req))
})

router.get('/draft-assessments', (req, res) => {
  applyCyberAdviserLocals(req, res)
  res.render(`${VIEW}/draft-assessments`, assessmentLocals(req))
})

router.get('/submitted-assessments', (req, res) => {
  applyCyberAdviserLocals(req, res)
  res.render(`${VIEW}/submitted-assessments`, assessmentLocals(req))
})

router.get('/review-list', (req, res) => {
  applyCyberAdviserLocals(req, res)
  res.render(`${VIEW}/review-list`, assessmentLocals(req))
})

router.get('/tip-list', (req, res) => {
  applyCyberAdviserLocals(req, res)
  res.render(`${VIEW}/tip-list`, assessmentLocals(req))
})

router.get('/view-systems', (req, res) => {
  const data = versionData(req)
  data.prototypePersona = 'cyber-adviser'
  delete data.prototypePersonaOrg
  const persona = personasApi.getPersonaById('cyber-adviser')
  res.locals.activePersona = persona
  res.locals.activePersonaOrgId = null
  res.locals.activePersonaOrganisationName = persona.organisationName
  res.locals.headerAccountHref = personasApi.getPersonaAccountPath(persona, null, BASE)
  res.locals.personaSwitcherRows = personasApi.getSwitcherRows(persona.id, null)
  res.render(`${VIEW}/view-systems`, assessmentLocals(req))
})

router.post('/view-systems', (req, res) => {
  if (req.body.addAnotherSystem === 'yes') {
    return res.redirect(`${BASE}/complete/system-details`)
  }
  if (req.body.addAnotherSystem === 'no') {
    return res.redirect(`${BASE}/complete/my-account-dept`)
  }
  return res.redirect(`${BASE}/complete/view-systems`)
})

const SELECTABLE_SYSTEMS = [
  'Microsoft CS version 3',
  'Urban Traffic Control System',
  'Universal Credit',
  'Clare test',
  'Peer review system'
]

router.get('/start-draft-assessment', (req, res) => {
  state.resetAssessment(versionData(req))
  res.render(`${VIEW}/draft-assessment`, {
    ...assessmentLocals(req),
    draftJourneyLabel: 'Start a draft assessment'
  })
})

router.get('/select-system', (req, res) => {
  res.render(`${VIEW}/select-system`, {
    ...assessmentLocals(req),
    selectableSystems: SELECTABLE_SYSTEMS
  })
})

router.post('/select-system', (req, res) => {
  const assessment = state.getAssessment(versionData(req))
  const name = typeof req.body.system === 'string' ? req.body.system.trim() : ''
  if (name && SELECTABLE_SYSTEMS.includes(name)) {
    assessment.system.name = name
    assessment.system.detailsCaptured = true
  }
  state.maybeCreateAssessment(assessment)
  res.redirect(`${BASE}/complete/draft-assessment`)
})

router.get('/system-details', (req, res) => {
  applyCyberAdviserLocals(req, res)
  res.render(`${VIEW}/system-details`, systemFormLocals(req))
})

router.post('/system-details', (req, res) => {
  const assessment = state.getAssessment(versionData(req))
  const name = (req.body.name || req.body.systemName || '').trim()
  if (name) {
    assessment.system.name = name
  }
  const systemType = req.body.system_type || ''
  if (systemType) {
    assessment.system.systemType = systemType
    assessment.system.description = SYSTEM_TYPE_LABELS[systemType] || systemType
  } else if (typeof req.body.systemDescription === 'string') {
    assessment.system.description = req.body.systemDescription.trim()
  }
  const systemOwner = req.body.system_owner || ''
  if (systemOwner) {
    assessment.system.systemOwner = systemOwner
    assessment.system.owner = SYSTEM_OWNER_LABELS[systemOwner] || systemOwner
  } else if (typeof req.body.systemOwner === 'string') {
    assessment.system.owner = req.body.systemOwner.trim()
  }
  if (req.body.last_assessed) {
    assessment.system.lastAssessed = req.body.last_assessed
  }
  if (req.body.hosting_type) {
    assessment.system.hostingType = req.body.hosting_type
  }
  assessment.system.corporateServices = asList(req.body.corporate_services)
  assessment.system.corporateServicesOther = typeof req.body.corporate_services_other === 'string'
    ? req.body.corporate_services_other.trim()
    : ''
  assessment.system.detailsCaptured = true
  res.redirect(`${BASE}/complete/caf-profile`)
})

router.get('/caf-profile', (req, res) => {
  res.render(`${VIEW}/caf-profile`, assessmentLocals(req))
})

router.post('/caf-profile', (req, res) => {
  const assessment = state.getAssessment(versionData(req))
  assessment.cafProfile = req.body.cafProfile === 'enhanced' ? 'enhanced' : 'baseline'
  if (assessment.cafProfile === 'enhanced') {
    assessment.reviewType = 'independent'
    state.maybeCreateAssessment(assessment)
    return res.redirect(`${BASE}/complete/review-type`)
  }
  state.maybeCreateAssessment(assessment)
  res.redirect(`${BASE}/complete/draft-assessment`)
})

router.get('/review-type', (req, res) => {
  res.render(`${VIEW}/review-type`, assessmentLocals(req))
})

router.post('/review-type', (req, res) => {
  const assessment = state.getAssessment(versionData(req))
  const value = req.body.reviewType
  if (value === 'peer_review' || value === 'self' || value === 'self_assessment' || value === 'not_decided' || value === 'independent') {
    assessment.reviewType = value === 'self_assessment' ? 'self' : value
  } else {
    assessment.reviewType = 'independent'
  }
  state.maybeCreateAssessment(assessment)
  res.redirect(`${BASE}/complete/draft-assessment`)
})

router.get('/draft-assessment', (req, res) => {
  res.render(`${VIEW}/draft-assessment`, {
    ...assessmentLocals(req),
    draftJourneyLabel: 'Edit draft self-assessment'
  })
})

router.get('/objective/:code', (req, res) => {
  const objective = caf.getObjective(req.params.code)
  if (!objective) {
    return res.status(404).send('Objective not found')
  }
  const locals = assessmentLocals(req)
  if (!locals.canStartObjectives) {
    return res.redirect(`${BASE}/complete/draft-assessment`)
  }
  const nextCode = caf.nextObjectiveCode(objective.code)
  res.render(`${VIEW}/objective`, {
    ...locals,
    objective: locals.objectives.find(item => item.code === objective.code),
    nextObjective: nextCode ? locals.objectives.find(item => item.code === nextCode) : null,
    isFinalObjective: !nextCode
  })
})

router.post('/objective/:code', (req, res) => {
  const objective = caf.getObjective(req.params.code)
  if (!objective) {
    return res.status(404).send('Objective not found')
  }
  if (req.body.action === 'confirm') {
    const nextCode = caf.nextObjectiveCode(objective.code)
    if (nextCode) {
      return res.redirect(`${BASE}/complete/objective/${nextCode.toLowerCase()}`)
    }
  }
  res.redirect(`${BASE}/complete/draft-assessment`)
})

router.get('/fill-sample', (req, res) => {
  const assessment = state.getAssessment(versionData(req))
  state.fillSampleAssessment(assessment)
  res.redirect(`${BASE}/complete/draft-assessment`)
})

router.get('/outcome/:slug', (req, res) => {
  const outcome = caf.outcomeFromSlug(req.params.slug)
  if (!outcome) {
    return res.status(404).send('Outcome not found')
  }
  const locals = assessmentLocals(req)
  const answer = state.outcomeAnswer(locals.assessment, outcome.code)
  res.render(`${VIEW}/outcome-igp`, {
    ...locals,
    outcome: {
      ...outcome,
      displayTitle: caf.capfirst(outcome.title)
    },
    objective: locals.objectives.find(item => item.code === outcome.objectiveCode),
    slug: caf.outcomeSlug(outcome.code),
    groups: caf.indicatorGroups(outcome).map(group => ({
      ...group,
      showComments: group.key !== 'not-achieved'
    })),
    answer
  })
})

router.post('/outcome/:slug', (req, res) => {
  const outcome = caf.outcomeFromSlug(req.params.slug)
  if (!outcome) {
    return res.status(404).send('Outcome not found')
  }
  const assessment = state.getAssessment(versionData(req))
  const answer = state.outcomeAnswer(assessment, outcome.code)
  answer.selected = selectedFromBody(req.body)
  answer.comments = commentsFromBody(req.body, outcome)
  answer.confirmed = false
  res.redirect(`${BASE}/complete/outcome/${caf.outcomeSlug(outcome.code)}/confirm`)
})

router.get('/outcome/:slug/confirm', (req, res) => {
  const outcome = caf.outcomeFromSlug(req.params.slug)
  if (!outcome) {
    return res.status(404).send('Outcome not found')
  }
  const locals = assessmentLocals(req)
  const answer = state.outcomeAnswer(locals.assessment, outcome.code)
  res.render(`${VIEW}/outcome-confirm`, {
    ...locals,
    outcome: {
      ...outcome,
      displayTitle: caf.capfirst(outcome.title)
    },
    objective: locals.objectives.find(item => item.code === outcome.objectiveCode),
    slug: caf.outcomeSlug(outcome.code),
    answer,
    decorated: state.decorateOutcomeAnswer(outcome, answer, locals.assessment.cafProfile)
  })
})

router.post('/outcome/:slug/confirm', (req, res) => {
  const outcome = caf.outcomeFromSlug(req.params.slug)
  if (!outcome) {
    return res.status(404).send('Outcome not found')
  }
  const assessment = state.getAssessment(versionData(req))
  const answer = state.outcomeAnswer(assessment, outcome.code)
  if (req.body.confirmOutcome === 'back_to_achieved') {
    return res.redirect(`${BASE}/complete/outcome/${caf.outcomeSlug(outcome.code)}`)
  }
  answer.summary = typeof req.body.summary === 'string' ? req.body.summary.trim() : ''
  answer.confirmed = true
  res.redirect(`${BASE}/complete/objective/${String(outcome.objectiveCode).toLowerCase()}`)
})

router.get('/submit', (req, res) => {
  const locals = assessmentLocals(req)
  if (!locals.allObjectivesComplete) {
    return res.redirect(`${BASE}/complete/draft-assessment`)
  }
  res.render(`${VIEW}/submit`, locals)
})

router.post('/submit', (req, res) => {
  const assessment = state.getAssessment(versionData(req))
  if (!state.allObjectivesComplete(assessment)) {
    return res.redirect(`${BASE}/complete/draft-assessment`)
  }
  assessment.status = 'submitted'
  assessment.submittedAt = '24 December 2026'
  if (!assessment.reference) {
    assessment.reference = 'WC3-MSCS-2026'
  }
  const data = versionData(req)
  data.v3.review = null
  data.v3.peerReview = null
  data.v3.tip = null
  data.v3.peerTip = null
  res.redirect(`${BASE}/complete/confirmation`)
})

router.get('/confirmation', (req, res) => {
  res.render(`${VIEW}/confirmation`, assessmentLocals(req))
})

router.get('/submitted', (req, res) => {
  res.render(`${VIEW}/submitted`, assessmentLocals(req))
})

router.get('/previous-govassure-submissions', (req, res) => {
  applyCyberAdviserLocals(req, res)
  res.render(`${VIEW}/previous-govassure-submissions`)
})

const MANAGE_USERS = [
  {
    id: 'khidr-dsit',
    name: 'Khidr Suleman',
    firstName: 'Khidr',
    lastName: 'Suleman',
    role: 'GovAssure lead',
    roleValue: 'organisation_lead',
    tagClass: 'govuk-tag--green',
    email: 'khidr.suleman@dsit.gov.uk',
    canChange: true
  },
  {
    id: 'katherine-brown',
    name: 'Katherine Brown',
    firstName: 'Katherine',
    lastName: 'Brown',
    role: 'Organisation user',
    roleValue: 'organisation_user',
    tagClass: 'govuk-tag--yellow',
    email: 'katherine.brown@dsit.gov.uk',
    canChange: true
  },
  {
    id: 'dharshana-vanderbona',
    name: 'Dharshana Vanderbona',
    firstName: 'Dharshana',
    lastName: 'Vanderbona',
    role: 'GovAssure lead',
    roleValue: 'organisation_lead',
    tagClass: 'govuk-tag--green',
    email: 'dharshana.vanderbona@digital.cabinet-office.gov.uk',
    canChange: true
  },
  {
    id: 'khidr-digital-uk',
    name: 'Khidr Suleman',
    firstName: 'Khidr',
    lastName: 'Suleman',
    role: 'GovAssure lead',
    roleValue: 'organisation_lead',
    tagClass: 'govuk-tag--green',
    email: 'khidr.suleman@digital.uk',
    canChange: true
  },
  {
    id: 'pandora-bankes2',
    name: 'Pandora Bankes2',
    firstName: 'Pandora',
    lastName: 'Bankes2',
    role: 'GovAssure lead',
    roleValue: 'organisation_lead',
    tagClass: 'govuk-tag--green',
    email: 'pandora.bankes2@dsit.gov.uk',
    canChange: true
  },
  {
    id: 'vijayanathan-jagadeesan',
    name: 'Vijayanathan Jagadeesan',
    firstName: 'Vijayanathan',
    lastName: 'Jagadeesan',
    role: 'Cyber adviser',
    roleValue: 'cyber_advisor',
    tagClass: 'govuk-tag--blue',
    email: 'vijayanathan.jagadeesan@dsit.gov.uk',
    canChange: false
  }
]

function findManageUser (id) {
  return MANAGE_USERS.find(user => user.id === id)
}

router.get('/view-users', (req, res) => {
  applyCyberAdviserLocals(req, res)
  res.render(`${VIEW}/view-users`, {
    ...assessmentLocals(req),
    manageUsers: MANAGE_USERS,
    addNewUserError: false
  })
})

router.post('/view-users', (req, res) => {
  applyCyberAdviserLocals(req, res)
  if (req.body.addNewUser === 'yes') {
    return res.redirect(`${BASE}/complete/add-user`)
  }
  if (req.body.addNewUser === 'no') {
    return res.redirect(`${BASE}/complete/my-account-dept`)
  }
  res.render(`${VIEW}/view-users`, {
    ...assessmentLocals(req),
    manageUsers: MANAGE_USERS,
    addNewUserError: true
  })
})

router.get('/add-user', (req, res) => {
  applyCyberAdviserLocals(req, res)
  res.render(`${VIEW}/add-user`, assessmentLocals(req))
})

router.post('/add-user', (req, res) => {
  res.redirect(`${BASE}/complete/view-users`)
})

router.get('/change-user', (req, res) => {
  applyCyberAdviserLocals(req, res)
  const manageUser = findManageUser(req.query.id)
  if (!manageUser || !manageUser.canChange) {
    return res.redirect(`${BASE}/complete/view-users`)
  }
  res.render(`${VIEW}/change-user`, {
    ...assessmentLocals(req),
    manageUser
  })
})

router.post('/change-user', (req, res) => {
  res.redirect(`${BASE}/complete/view-users`)
})

router.get('/remove-user', (req, res) => {
  applyCyberAdviserLocals(req, res)
  const manageUser = findManageUser(req.query.id)
  if (!manageUser || !manageUser.canChange) {
    return res.redirect(`${BASE}/complete/view-users`)
  }
  res.render(`${VIEW}/remove-user`, {
    ...assessmentLocals(req),
    manageUser
  })
})

router.post('/remove-user', (req, res) => {
  res.redirect(`${BASE}/complete/view-users`)
})

router.get('/sign-in-reviewer', (req, res) => {
  versionData(req).prototypePersona = 'indy-reviewer'
  res.redirect(`${BASE}/complete/sign-in`)
})

module.exports = router
