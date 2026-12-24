'use strict'

const govukPrototypeKit = require('govuk-prototype-kit')
const { ensureVersionSession } = require('../mount-version')
const state = require('./state')

const VERSION = '3-0'
const BASE = '/webcaf/3-0'

function createTipRouter (options) {
  const router = govukPrototypeKit.requests.setupRouter()
  const journey = options.journey
  const journeyBase = `${BASE}/${journey}`
  const view = 'webcaf/3-0/tip'

  function versionData (req) {
    return ensureVersionSession(req, VERSION)
  }

  function locals (req) {
    const data = versionData(req)
    const assessment = state.seedSubmittedAssessment(data)
    const reviewType = options.isPeerTip ? 'peer_review' : 'independent'
    const review = state.getReview(data, reviewType)
    if (!review.finalised) {
      state.fillSampleReview(data, reviewType)
      review.finalised = true
      review.status = 'completed'
      if (!review.reports.length) {
        review.reports.push({ version: 1, created: '24 December 2026' })
      }
    }
    const tip = state.getTip(data, options.isPeerTip ? 'peer_review' : 'independent')
    const recommendations = state.tipRecommendations(data, options.isPeerTip ? 'peer_review' : 'independent')
    return {
      assessment,
      review,
      tip,
      recommendations,
      priority: recommendations.filter(item => item.priority === 'priority'),
      other: recommendations.filter(item => item.priority === 'other'),
      journeyBase,
      isPeerTip: options.isPeerTip
    }
  }

  router.get('/', (req, res) => {
    res.render(`${view}/task-list`, locals(req))
  })

  router.get('/my-account', (req, res) => {
    res.render(`${view}/my-account`, locals(req))
  })

  router.get('/sign-in', (req, res) => {
    versionData(req).prototypePersona = 'ga-lead'
    res.redirect(`${BASE}/complete/sign-in`)
  })

  router.get('/recommendations/:type', (req, res) => {
    const data = locals(req)
    const list = req.params.type === 'other' ? data.other : data.priority
    res.render(`${view}/recommendations`, { ...data, list, listType: req.params.type === 'other' ? 'other' : 'priority' })
  })

  router.get('/recommendation/:id', (req, res) => {
    const data = locals(req)
    const recommendation = data.recommendations.find(item => item.id === req.params.id)
    if (!recommendation) {
      return res.status(404).send('Recommendation not found')
    }
    res.render(`${view}/action`, {
      ...data,
      recommendation,
      action: data.tip.actions[recommendation.id] || {}
    })
  })

  router.post('/recommendation/:id', (req, res) => {
    const data = versionData(req)
    const tip = state.getTip(data, options.isPeerTip ? 'peer_review' : 'independent')
    tip.status = 'in-progress'
    tip.actions[req.params.id] = {
      actioned: req.body.actioned || '',
      action: (req.body.action || '').trim(),
      owner: (req.body.owner || '').trim(),
      targetDate: (req.body.targetDate || '').trim(),
      reason: (req.body.reason || '').trim()
    }
    const recommendations = state.tipRecommendations(data, options.isPeerTip ? 'peer_review' : 'independent')
    const currentIndex = recommendations.findIndex(item => item.id === req.params.id)
    const next = recommendations[currentIndex + 1]
    if (next) {
      return res.redirect(`${journeyBase}/recommendation/${next.id}`)
    }
    res.redirect(`${journeyBase}/review-answers`)
  })

  router.get('/review-answers', (req, res) => {
    res.render(`${view}/review-answers`, locals(req))
  })

  router.get('/submit', (req, res) => {
    res.render(`${view}/submit`, locals(req))
  })

  router.post('/submit', (req, res) => {
    const tip = state.getTip(versionData(req), options.isPeerTip ? 'peer_review' : 'independent')
    tip.status = 'submitted'
    res.redirect(`${journeyBase}/confirmation`)
  })

  router.get('/confirmation', (req, res) => {
    res.render(`${view}/confirmation`, locals(req))
  })

  router.get('/view-report', (req, res) => {
    res.render(`${view}/report`, locals(req))
  })

  router.get('/iar-report-caf-1531', (req, res) => {
    res.redirect(`${BASE}/review/report`)
  })

  router.get('/iar-report-caf-1531-igp', (req, res) => {
    res.redirect(`${BASE}/review/report-igp`)
  })

  router.get('/iar-report-v6', (req, res) => {
    res.redirect(`${BASE}/review/report`)
  })

  return router
}

module.exports = {
  createTipRouter
}
