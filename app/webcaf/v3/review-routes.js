'use strict'

const govukPrototypeKit = require('govuk-prototype-kit')
const { ensureVersionSession } = require('../mount-version')
const caf = require('./caf')
const state = require('./state')

const VERSION = '3-0'
const BASE = '/webcaf/3-0'

function createReviewRouter (options) {
  const router = govukPrototypeKit.requests.setupRouter()
  const journey = options.journey
  const isPeer = options.isPeer
  const journeyBase = `${BASE}/${journey}`
  const view = 'webcaf/3-0/review'

  function versionData (req) {
    return ensureVersionSession(req, VERSION)
  }

  function locals (req) {
    const data = versionData(req)
    const assessment = state.seedSubmittedAssessment(data)
    const reviewType = isPeer ? 'peer_review' : 'independent'
    const review = state.getReview(data, reviewType)
    const decoratedOutcomes = {}
    for (const outcome of caf.allOutcomes()) {
      decoratedOutcomes[outcome.code] = state.decorateOutcomeAnswer(
        outcome,
        assessment.outcomes[outcome.code],
        assessment.cafProfile
      )
    }
    return {
      assessment,
      review,
      objectives: caf.caf40.objectives,
      decoratedOutcomes,
      profileLabel: caf.profileLabel(assessment.cafProfile),
      reviewTypeLabel: caf.reviewTypeLabel(review.type),
      journeyBase,
      isPeer,
      recommendations: state.flattenRecommendations(review),
      riskGroups: state.reportRiskGroups(review)
    }
  }

  function parseRisks (body, existing, peer) {
    const risks = []
    const current = existing && existing.length ? existing : [{ risk: '', details: [''], igps: [] }]
    current.forEach((risk, index) => {
      const n = index + 1
      const details = []
      ;(risk.details || ['']).forEach((detail, detailIndex) => {
        const value = body[`rec-${n}-${detailIndex + 1}`]
        if (typeof value === 'string' && value.trim()) {
          details.push(value.trim())
        }
      })
      const extra = body[`rec-${n}-new`]
      if (typeof extra === 'string' && extra.trim()) {
        details.push(extra.trim())
      }
      const igpValues = body[`igp-${n}`]
      const igps = Array.isArray(igpValues) ? igpValues : (igpValues ? [igpValues] : [])
      const riskText = peer ? '' : ((body[`risk-${n}`] || risk.risk || '').trim())
      if (riskText || details.length) {
        risks.push({ risk: riskText, details: details.length ? details : [''], igps })
      }
    })
    if (!peer && typeof body['risk-new'] === 'string' && body['risk-new'].trim()) {
      risks.push({
        risk: body['risk-new'].trim(),
        details: [(body['rec-new-1'] || '').trim()].filter(Boolean),
        igps: []
      })
    }
    if (peer && typeof body['peer-new'] === 'string' && body['peer-new'].trim()) {
      risks.push({ risk: '', details: [body['peer-new'].trim()], igps: [] })
    }
    return risks
  }

  router.get('/', (req, res) => {
    res.redirect(`${journeyBase}/my-account`)
  })

  router.get('/my-account', (req, res) => {
    res.render(`${view}/my-account`, locals(req))
  })

  router.get('/my-account-dpt-trade', (req, res) => {
    res.render(`${view}/my-account-dpt-trade`, locals(req))
  })

  router.get('/sign-in', (req, res) => {
    versionData(req).prototypePersona = isPeer ? 'peer-reviewer' : 'indy-reviewer'
    res.redirect(`${BASE}/complete/sign-in`)
  })

  router.get('/task-list', (req, res) => {
    res.render(`${view}/task-list`, locals(req))
  })

  router.get('/fill-sample', (req, res) => {
    state.fillSampleReview(versionData(req), isPeer ? 'peer_review' : 'independent')
    res.redirect(`${journeyBase}/task-list`)
  })

  router.get('/system-and-scope', (req, res) => {
    res.render(`${view}/system-and-scope`, locals(req))
  })

  router.post('/system-and-scope', (req, res) => {
    const review = state.getReview(versionData(req), isPeer ? 'peer_review' : 'independent')
    review.systemConfirmed = true
    review.status = 'in-progress'
    res.redirect(`${journeyBase}/task-list`)
  })

  router.get('/objective/:code', (req, res) => {
    const objective = caf.getObjective(req.params.code)
    if (!objective) {
      return res.status(404).send('Objective not found')
    }
    const review = state.getReview(versionData(req), isPeer ? 'peer_review' : 'independent')
    res.render(`${view}/objective`, {
      ...locals(req),
      objective,
      notes: review.objectives[objective.code] || {}
    })
  })

  router.post('/objective/:code', (req, res) => {
    const review = state.getReview(versionData(req), isPeer ? 'peer_review' : 'independent')
    review.objectives[req.params.code] = {
      goodPractice: (req.body.goodPractice || '').trim(),
      improvement: (req.body.improvement || '').trim()
    }
    res.redirect(`${journeyBase}/task-list`)
  })

  router.get('/outcome/:slug', (req, res) => {
    const outcome = caf.outcomeFromSlug(req.params.slug)
    if (!outcome) {
      return res.status(404).send('Outcome not found')
    }
    const data = locals(req)
    res.render(`${view}/outcome-review`, {
      ...data,
      outcome,
      slug: caf.outcomeSlug(outcome.code),
      groups: caf.indicatorGroups(outcome),
      selfAnswer: data.decoratedOutcomes[outcome.code],
      reviewAnswer: state.reviewOutcome(data.review, outcome.code)
    })
  })

  router.post('/outcome/:slug', (req, res) => {
    const outcome = caf.outcomeFromSlug(req.params.slug)
    if (!outcome) {
      return res.status(404).send('Outcome not found')
    }
    const review = state.getReview(versionData(req), isPeer ? 'peer_review' : 'independent')
    const recorded = state.reviewOutcome(review, outcome.code)
    recorded.decision = req.body.decision || ''
    recorded.summary = (req.body.summary || '').trim()
    recorded.igpAnswers = {}
    for (const group of caf.indicatorGroups(outcome)) {
      for (const item of group.items) {
        recorded.igpAnswers[item.code] = req.body[`igp-${item.code}`] || ''
      }
    }
    const needsRecs = isPeer
      ? recorded.decision !== 'Achieved'
      : recorded.decision === 'Not achieved' || recorded.decision === 'Partially achieved' || recorded.decision === 'Achieved'
    if (!isPeer || needsRecs) {
      return res.redirect(`${journeyBase}/outcome/${caf.outcomeSlug(outcome.code)}/recommendations`)
    }
    res.redirect(`${journeyBase}/objective/${outcome.objectiveCode}`)
  })

  router.get('/outcome/:slug/recommendations', (req, res) => {
    const outcome = caf.outcomeFromSlug(req.params.slug)
    if (!outcome) {
      return res.status(404).send('Outcome not found')
    }
    const data = locals(req)
    const recorded = state.reviewOutcome(data.review, outcome.code)
    if (!recorded.risks.length && outcome.code === 'A3.a') {
      state.fillSampleReview(versionData(req), isPeer ? 'peer_review' : 'independent')
    }
    const refreshed = state.reviewOutcome(state.getReview(versionData(req), isPeer ? 'peer_review' : 'independent'), outcome.code)
    const risks = refreshed.risks.length ? refreshed.risks : [{ risk: '', details: [''], igps: [] }]
    res.render(`${view}/recommendations`, {
      ...data,
      outcome,
      slug: caf.outcomeSlug(outcome.code),
      risks,
      igpItems: caf.indicatorGroups(outcome).flatMap(group => group.items)
    })
  })

  router.post('/outcome/:slug/recommendations', (req, res) => {
    const outcome = caf.outcomeFromSlug(req.params.slug)
    if (!outcome) {
      return res.status(404).send('Outcome not found')
    }
    const review = state.getReview(versionData(req), isPeer ? 'peer_review' : 'independent')
    const recorded = state.reviewOutcome(review, outcome.code)
    recorded.risks = parseRisks(req.body, recorded.risks, isPeer)
    if (!isPeer) {
      return res.redirect(`${journeyBase}/outcome/${caf.outcomeSlug(outcome.code)}/reorder`)
    }
    res.redirect(`${journeyBase}/outcome/${caf.outcomeSlug(outcome.code)}/check`)
  })

  router.get('/outcome/:slug/reorder', (req, res) => {
    const outcome = caf.outcomeFromSlug(req.params.slug)
    if (!outcome) {
      return res.status(404).send('Outcome not found')
    }
    const data = locals(req)
    const recorded = state.reviewOutcome(data.review, outcome.code)
    const index = Number(req.query.index)
    if (req.query.move === 'up' && index > 0) {
      const swap = recorded.risks[index - 1]
      recorded.risks[index - 1] = recorded.risks[index]
      recorded.risks[index] = swap
    }
    if (req.query.move === 'down' && index < recorded.risks.length - 1) {
      const swap = recorded.risks[index + 1]
      recorded.risks[index + 1] = recorded.risks[index]
      recorded.risks[index] = swap
    }
    res.render(`${view}/reorder`, {
      ...data,
      outcome,
      slug: caf.outcomeSlug(outcome.code),
      risks: recorded.risks
    })
  })

  router.get('/outcome/:slug/check', (req, res) => {
    const outcome = caf.outcomeFromSlug(req.params.slug)
    if (!outcome) {
      return res.status(404).send('Outcome not found')
    }
    const data = locals(req)
    res.render(`${view}/check-recommendations`, {
      ...data,
      outcome,
      slug: caf.outcomeSlug(outcome.code),
      risks: state.reviewOutcome(data.review, outcome.code).risks
    })
  })

  router.get('/review-details', (req, res) => {
    res.render(`${view}/review-details`, locals(req))
  })

  router.post('/review-details', (req, res) => {
    const review = state.getReview(versionData(req), isPeer ? 'peer_review' : 'independent')
    review.period = (req.body.period || '').trim()
    review.company = (req.body.company || '').trim()
    review.method = (req.body.method || '').trim()
    review.evidence = (req.body.evidence || '').trim()
    if (isPeer) {
      review.objectives.overall = {
        goodPractice: (req.body.goodPractice || '').trim(),
        improvement: (req.body.improvement || '').trim()
      }
    }
    res.redirect(`${journeyBase}/task-list`)
  })

  router.get('/create-report', (req, res) => {
    res.render(`${view}/create-report`, locals(req))
  })

  router.post('/create-report', (req, res) => {
    const review = state.getReview(versionData(req), isPeer ? 'peer_review' : 'independent')
    review.status = 'completed'
    review.reports.push({
      version: review.reports.length + 1,
      created: '24 December 2026'
    })
    res.redirect(`${journeyBase}/report`)
  })

  router.get('/report', (req, res) => {
    const review = state.getReview(versionData(req), isPeer ? 'peer_review' : 'independent')
    if (!Object.keys(review.outcomes).length) {
      state.fillSampleReview(versionData(req), isPeer ? 'peer_review' : 'independent')
    }
    res.render(`${view}/report`, { ...locals(req), showIgp: false })
  })

  router.get('/report-igp', (req, res) => {
    const review = state.getReview(versionData(req), isPeer ? 'peer_review' : 'independent')
    if (!Object.keys(review.outcomes).length) {
      state.fillSampleReview(versionData(req), isPeer ? 'peer_review' : 'independent')
    }
    res.render(`${view}/report`, { ...locals(req), showIgp: true })
  })

  router.get('/revisions', (req, res) => {
    res.render(`${view}/revisions`, locals(req))
  })

  router.post('/reopen', (req, res) => {
    const review = state.getReview(versionData(req), isPeer ? 'peer_review' : 'independent')
    review.status = 'in-progress'
    review.finalised = false
    res.redirect(`${journeyBase}/task-list`)
  })

  router.get('/finalise', (req, res) => {
    res.render(`${view}/finalise`, locals(req))
  })

  router.post('/finalise', (req, res) => {
    const data = versionData(req)
    const review = state.getReview(data, isPeer ? 'peer_review' : 'independent')
    review.finalised = true
    review.status = 'completed'
    state.getTip(data, isPeer ? 'peer_review' : 'independent')
    res.redirect(`${journeyBase}/confirmation`)
  })

  router.get('/confirmation', (req, res) => {
    res.render(`${view}/confirmation`, locals(req))
  })

  // Documentation aliases used by CAF-1321, CAF-1025 and CAF-1531
  router.get('/task/recommendations/recommendation-a3-a', (req, res) => {
    res.redirect(`${journeyBase}/outcome/a3a/recommendations`)
  })
  router.get('/task/recommendations/recommendation-a3-a-v2', (req, res) => {
    res.redirect(`${journeyBase}/outcome/a3a/recommendations`)
  })
  router.get('/task/recommendations/reorder-a3-a', (req, res) => {
    res.redirect(`${journeyBase}/outcome/a3a/reorder`)
  })
  router.get('/task/recommendations/check-a3-a', (req, res) => {
    res.redirect(`${journeyBase}/outcome/a3a/check`)
  })
  router.get('/task/7/outcome-review-a', (req, res) => {
    res.redirect(`${journeyBase}/objective/A`)
  })
  router.get('/task/7/review-a3-a', (req, res) => {
    res.redirect(`${journeyBase}/outcome/a3a`)
  })
  router.get('/task/9/iar-report-caf-1531', (req, res) => {
    res.redirect(`${journeyBase}/report`)
  })
  router.get('/task/9/iar-report-caf-1531-igp', (req, res) => {
    res.redirect(`${journeyBase}/report-igp`)
  })
  router.get('/task/9/iar-report-v5', (req, res) => {
    res.redirect(`${journeyBase}/report`)
  })
  router.get('/task/9/iar-report-v6', (req, res) => {
    res.redirect(`${journeyBase}/report`)
  })
  router.get('/task/recommendations/recommendation-A3-a', (req, res) => {
    res.redirect(`${journeyBase}/outcome/a3a/recommendations`)
  })

  return router
}

module.exports = {
  createReviewRouter
}
