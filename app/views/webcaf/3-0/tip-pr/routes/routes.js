'use strict'

const { createTipRouter } = require('../../../../../webcaf/v3/tip-routes')

module.exports = createTipRouter({ journey: 'tip-pr', isPeerTip: true })
