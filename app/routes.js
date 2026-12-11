//
// For guidance on how to create routes see:
// https://prototype-kit.service.gov.uk/docs/create-routes
//
//var NotifyClient = require('notifications-node-client').NotifyClient,
//    notify = new NotifyClient(process.env.NOTIFYAPIKEY);

const govukPrototypeKit = require('govuk-prototype-kit')
const router = govukPrototypeKit.requests.setupRouter()

// Add your routes here
// Tactical
router.use('/registration/current', require('./views/registration/current/routes/routes'))
router.use('/registration/v1', require('./views/registration/v1/routes/routes'))
router.use('/registration/v2-2', require('./views/registration/v2-2/routes/routes'))
router.use('/registration/v3', require('./views/registration/v3/routes/routes'))


// Strategic
router.use('/registration/strategic/', require('./views/registration/strategic/routes/routes'))
router.use('/registration/strategic/ver1/moving-your-parish', require('./views/registration/strategic/ver1/routes/routes'))
router.use('/registration/strategic/ver2/g0-moving-pc', require('./views/registration/strategic/ver2/routes/routes'))

// Webcaf complete
router.use('/webcaf/complete/current', require('./views/webcaf/complete/current/routes/routes'))
router.use('/webcaf/complete/v1', require('./views/webcaf/complete/v1/routes/routes'))
router.use('/webcaf/complete/v-1-3', require('./views/webcaf/complete/v1-3/routes/routes'))
router.use('/webcaf/complete/v2', require('./views/webcaf/complete/v2/routes/routes'))

// Webcaf review
router.use('/webcaf/review/current', require('./views/webcaf/review/current/routes/routes'))
router.use('/webcaf/review/v1', require('./views/webcaf/review/v1/routes/routes'))
router.use('/webcaf/review/v2', require('./views/webcaf/review/v2/routes/routes'))


// Webcaf Peer review
router.use('/webcaf/peer-review/current', require('./views/webcaf/peer-review/current/routes/routes'))
router.use('/webcaf/peer-review/v1', require('./views/webcaf/peer-review/v1/routes/routes'))

// Webcaf TIP
router.post('/webcaf/tip/current/check-email', (req, res) => {
  if (req.body.cancel) {
    return res.redirect('/webcaf/caf-738/')
  }

  const email = typeof req.body.email === 'string' ? req.body.email.trim() : ''
  const errorMessage = emailAddressError(email)

  if (errorMessage) {
    return res.render('webcaf/tip/current/sign-in', {
      errorMessage,
      email,
      remember: req.body.Signin === 'remember'
    })
  }

  if (req.session.data) {
    req.session.data.email = email
  }

  return res.redirect('/webcaf/tip/current/check-email')
})

router.use('/webcaf/tip/current', require('./views/webcaf/tip/current/routes/routes'))
router.use('/webcaf/tip/v1', require('./views/webcaf/tip/v1/routes/routes'))
router.use('/webcaf/tip/v2', require('./views/webcaf/tip/v2/routes/routes'))
router.use('/webcaf/tip/v3', require('./views/webcaf/tip/v3/routes/routes'))

// Webcaf TIP Peer Review
router.use('/webcaf/tip-pr/current', require('./views/webcaf/tip-pr/current/routes/routes'))

router.post('/webcaf/caf-738/feedback', (req, res) => {
  res.redirect('/webcaf/caf-738/feedback-sent')
})

function emailAddressError (email) {
  const value = typeof email === 'string' ? email.trim() : ''
  if (!value) {
    return 'Enter your email address'
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
    return "Email address wasn't recognised"
  }
  return ''
}

const stageSignInParagraphs = {
  '/webcaf/caf-738/self-assessment': 'During stage 3 of the GovAssure process, you will assess your systems, gather supporting evidence and complete your self-assessment against the Cyber Assessment Framework (CAF).',
  '/webcaf/caf-738/have-an-iarr': 'During stage 4 of the GovAssure process, an independent reviewer will verify the content of your self-assessment, supporting evidence and responses against the Cyber Assessment Framework (CAF).',
  '/webcaf/caf-738/have-a-peer-review': 'During stage 4 of the GovAssure process, a peer reviewer will verify the content of your self-assessment, supporting evidence and responses against the Cyber Assessment Framework (CAF).'
}

function stageSignInPath (value) {
  if (typeof value !== 'string' || !value) {
    return ''
  }

  let pathname = value.split('?')[0]
  if (value.includes('://')) {
    try {
      pathname = new URL(value).pathname
    } catch (error) {
      return ''
    }
  }

  pathname = pathname.replace(/\/+$/, '') || '/'
  if (!Object.prototype.hasOwnProperty.call(stageSignInParagraphs, pathname)) {
    return ''
  }
  return pathname
}

function stageSignInLocals (stagePath) {
  if (!stagePath) {
    return { stagePath: '', stageContext: '' }
  }
  return {
    stagePath,
    stageContext: stageSignInParagraphs[stagePath]
  }
}

router.get('/webcaf/complete/current/sign-in', (req, res) => {
  const stagePath = stageSignInPath(req.get('referer'))
  res.render('webcaf/complete/current/sign-in', stageSignInLocals(stagePath))
})

router.post('/webcaf/complete/current/sign-in', (req, res) => {
  if (req.body.cancel) {
    return res.redirect('/webcaf/caf-738/')
  }

  const email = typeof req.body.email === 'string' ? req.body.email.trim() : ''
  const errorMessage = emailAddressError(email)
  const stageLocals = stageSignInLocals(stageSignInPath(req.body.stagePath) || stageSignInPath(req.get('referer')))

  if (errorMessage) {
    return res.render('webcaf/complete/current/sign-in', {
      errorMessage,
      email,
      remember: req.body.waste === 'remember',
      ...stageLocals
    })
  }

  if (req.session.data) {
    req.session.data.email = email
  }

  return res.redirect('/webcaf/complete/current/enter-one-time-code')
})

function oneTimeCodeError (code) {
  const value = typeof code === 'string' ? code.trim() : ''
  if (!value) {
    return 'Enter your one-time code'
  }
  if (!/^\d{3}-\d{3}-\d{3}$/.test(value)) {
    return 'That appears to be wrong, please try again'
  }
  return ''
}

router.post('/webcaf/complete/current/enter-one-time-code', (req, res) => {
  const oneTimeCode = typeof req.body['one-time-code'] === 'string' ? req.body['one-time-code'].trim() : ''
  const errorMessage = oneTimeCodeError(oneTimeCode)

  if (errorMessage) {
    return res.render('webcaf/complete/current/enter-one-time-code', {
      errorMessage,
      oneTimeCode
    })
  }

  if (req.session.data) {
    req.session.data['one-time-code'] = oneTimeCode
  }

  return res.redirect('/webcaf/complete/current/enter-authenticator-code')
})

function authenticatorCodeError (code) {
  const value = typeof code === 'string' ? code.trim() : ''
  if (!value) {
    return 'Enter the security code'
  }
  if (!/^\d{6}$/.test(value)) {
    return 'Please enter your 6-digit code.'
  }
  return ''
}

function renderAuthenticatorCodeError (res, view, code, errorMessage) {
  return res.render(view, {
    errorMessage,
    authenticatorCode: code
  })
}

router.post('/webcaf/complete/current/enter-authenticator-code', (req, res) => {
  const authenticatorCode = typeof req.body['authenticator-code'] === 'string' ? req.body['authenticator-code'].trim() : ''
  const errorMessage = authenticatorCodeError(authenticatorCode)

  if (errorMessage) {
    return renderAuthenticatorCodeError(res, 'webcaf/complete/current/enter-authenticator-code', authenticatorCode, errorMessage)
  }

  if (req.session.data) {
    req.session.data['authenticator-code'] = authenticatorCode
  }

  return res.redirect('/webcaf/complete/current/my-account-dept')
})

router.post('/webcaf/complete/current/set-up-authenticator', (req, res) => {
  const authenticatorCode = typeof req.body['authenticator-code'] === 'string' ? req.body['authenticator-code'].trim() : ''
  const errorMessage = authenticatorCodeError(authenticatorCode)

  if (errorMessage) {
    return renderAuthenticatorCodeError(res, 'webcaf/complete/current/set-up-authenticator', authenticatorCode, errorMessage)
  }

  if (req.session.data) {
    req.session.data['authenticator-code'] = authenticatorCode
  }

  return res.redirect('/webcaf/complete/current/my-account-dept')
})

module.exports = router
