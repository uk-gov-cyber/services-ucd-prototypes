'use strict'

const { createReviewRouter } = require('../../../../../webcaf/v3/review-routes')

module.exports = createReviewRouter({ journey: 'review', isPeer: false })
