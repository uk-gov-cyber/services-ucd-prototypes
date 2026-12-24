'use strict'

const { createReviewRouter } = require('../../../../../webcaf/v3/review-routes')

module.exports = createReviewRouter({ journey: 'peer-review', isPeer: true })
