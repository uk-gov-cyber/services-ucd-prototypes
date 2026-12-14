'use strict'

const path = require('path')
const {
  versionBase,
  startJourneySegment,
  startJourneyBase,
  documentationBase,
  DOCUMENTATION_SLUGS
} = require('./versions')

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

function oneTimeCodeError (code) {
  const value = typeof code === 'string' ? code.trim() : ''
  if (!value) {
    return 'Enter your one-time code'
  }
  if (!/^\d{9}$/.test(value) && !/^\d{3}-\d{3}-\d{3}$/.test(value)) {
    return 'That appears to be wrong, please try again'
  }
  return ''
}

function authenticatorCodeError (code) {
  const value = typeof code === 'string' ? code.trim() : ''
  if (!value) {
    return 'Enter the security code'
  }
  if (!/^\d{6}$/.test(value)) {
    return 'Enter your 6-digit code'
  }
  return ''
}

function ensureVersionSession (req, version) {
  if (!req.session) {
    req.session = {}
  }
  if (!req.session.data) {
    req.session.data = {}
  }
  if (!req.session.data.versions || typeof req.session.data.versions !== 'object') {
    req.session.data.versions = {}
  }
  if (!req.session.data.versions[version] || typeof req.session.data.versions[version] !== 'object') {
    req.session.data.versions[version] = {}
  }
  return req.session.data.versions[version]
}

function getVersionEmail (req, version) {
  const versionData = req.session && req.session.data && req.session.data.versions && req.session.data.versions[version]
  const email = versionData && typeof versionData.email === 'string' ? versionData.email.trim() : ''
  return email
}

function clearVersionAccountSession (req, version) {
  if (!req.session || !req.session.data || !req.session.data.versions || !req.session.data.versions[version]) {
    return
  }
  delete req.session.data.versions[version].email
  delete req.session.data.versions[version]['one-time-code']
  delete req.session.data.versions[version]['authenticator-code']
}

function stageSignInParagraphs (version) {
  const startBase = startJourneyBase(version)
  return {
    [`${startBase}/self-assessment`]: 'During stage 3 of the GovAssure process, you will assess your systems, gather supporting evidence and complete your self-assessment against the Cyber Assessment Framework (CAF).',
    [`${startBase}/have-an-iarr`]: 'During stage 4 of the GovAssure process, an independent reviewer will verify the content of your self-assessment, supporting evidence and responses against the Cyber Assessment Framework (CAF).',
    [`${startBase}/have-a-peer-review`]: 'During stage 4 of the GovAssure process, a peer reviewer will verify the content of your self-assessment, supporting evidence and responses against the Cyber Assessment Framework (CAF).'
  }
}

function stageSignInPath (value, version) {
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
  const paragraphs = stageSignInParagraphs(version)
  if (!Object.prototype.hasOwnProperty.call(paragraphs, pathname)) {
    return ''
  }
  return pathname
}

function stageSignInLocals (stagePath, version) {
  if (!stagePath) {
    return { stagePath: '', stageContext: '' }
  }
  return {
    stagePath,
    stageContext: stageSignInParagraphs(version)[stagePath]
  }
}

function loadMock (version) {
  return require(path.join(__dirname, '..', 'views', 'webcaf', version, 'data.js'))
}

function versionLocalsMiddleware (version) {
  const base = versionBase(version)
  const mock = loadMock(version)

  return function versionLocals (req, res, next) {
    res.locals.version = version
    res.locals.versionBase = base
    res.locals.mock = mock
    res.locals.headerSignedOut = !getVersionEmail(req, version)
    res.locals.headerServiceHref = `${startJourneyBase(version)}/`
    res.locals.startJourneySegment = startJourneySegment(version)
    res.locals.headerAccountHref = `${base}/complete/my-account-dept`
    res.locals.headerSignOutHref = `${base}/complete/sign-out`
    // Service navigation on 2-0 already separates chrome from content;
    // body class scopes the main padding override in application.scss.
    if (version === '2-0') {
      res.locals.bodyClasses = 'app-webcaf-2-0'
    }
    next()
  }
}

function mountJourneyRouters (router, version) {
  const journeysWithRoutes = ['complete', 'review', 'peer-review', 'tip', 'tip-pr']
  for (const journey of journeysWithRoutes) {
    const routesPath = path.join(__dirname, '..', 'views', 'webcaf', version, journey, 'routes', 'routes.js')
    router.use(`${versionBase(version)}/${journey}`, require(routesPath))
  }
}

function mountAuthRoutes (router, version) {
  const base = versionBase(version)
  const completeView = `webcaf/${version}/complete`
  const tipView = `webcaf/${version}/tip`
  const locals = versionLocalsMiddleware(version)

  router.use(base, locals)

  router.get(`${base}/complete/sign-out`, (req, res) => {
    clearVersionAccountSession(req, version)
    res.redirect(`${base}/complete/sign-in`)
  })

  if (version === '2-0') {
    router.get(`${base}/complete/session-ended`, (req, res) => {
      clearVersionAccountSession(req, version)
      res.locals.headerSignedOut = true
      res.render(`${completeView}/session-ended`)
    })
  }

  router.post(`${base}/tip/check-email`, (req, res) => {
    if (req.body.cancel) {
      return res.redirect(`${startJourneyBase(version)}/`)
    }

    const email = typeof req.body.email === 'string' ? req.body.email.trim() : ''
    const errorMessage = emailAddressError(email)

    if (errorMessage) {
      return res.render(`${tipView}/sign-in`, {
        errorMessage,
        email,
        remember: req.body.Signin === 'remember'
      })
    }

    ensureVersionSession(req, version).email = email
    return res.redirect(`${base}/tip/check-email`)
  })

  const startSegment = startJourneySegment(version)
  const startBase = startJourneyBase(version)

  router.post(`${base}/${startSegment}/feedback`, (req, res) => {
    res.redirect(`${startBase}/feedback-sent`)
  })

  router.get(`${base}/complete/sign-in`, (req, res) => {
    const stagePath = stageSignInPath(req.get('referer'), version)
    res.render(`${completeView}/sign-in`, stageSignInLocals(stagePath, version))
  })

  router.post(`${base}/complete/sign-in`, (req, res) => {
    if (req.body.cancel) {
      return res.redirect(`${startJourneyBase(version)}/`)
    }

    const email = typeof req.body.email === 'string' ? req.body.email.trim() : ''
    const errorMessage = emailAddressError(email)
    const stageLocals = stageSignInLocals(
      stageSignInPath(req.body.stagePath, version) || stageSignInPath(req.get('referer'), version),
      version
    )

    if (errorMessage) {
      return res.render(`${completeView}/sign-in`, {
        errorMessage,
        email,
        remember: req.body.waste === 'remember',
        ...stageLocals
      })
    }

    ensureVersionSession(req, version).email = email
    return res.redirect(`${base}/complete/enter-one-time-code`)
  })

  router.post(`${base}/complete/enter-one-time-code`, (req, res) => {
    const oneTimeCode = typeof req.body['one-time-code'] === 'string' ? req.body['one-time-code'].trim() : ''
    const errorMessage = oneTimeCodeError(oneTimeCode)

    if (errorMessage) {
      return res.render(`${completeView}/enter-one-time-code`, {
        errorMessage,
        oneTimeCode
      })
    }

    ensureVersionSession(req, version)['one-time-code'] = oneTimeCode
    return res.redirect(`${base}/complete/enter-authenticator-code`)
  })

  router.post(`${base}/complete/enter-authenticator-code`, (req, res) => {
    const authenticatorCode = typeof req.body['authenticator-code'] === 'string' ? req.body['authenticator-code'].trim() : ''
    const errorMessage = authenticatorCodeError(authenticatorCode)

    if (errorMessage) {
      return res.render(`${completeView}/enter-authenticator-code`, {
        errorMessage,
        authenticatorCode
      })
    }

    ensureVersionSession(req, version)['authenticator-code'] = authenticatorCode
    return res.redirect(`${base}/complete/my-account-dept`)
  })

  router.post(`${base}/complete/set-up-authenticator`, (req, res) => {
    const authenticatorCode = typeof req.body['authenticator-code'] === 'string' ? req.body['authenticator-code'].trim() : ''
    const errorMessage = authenticatorCodeError(authenticatorCode)

    if (errorMessage) {
      return res.render(`${completeView}/set-up-authenticator`, {
        errorMessage,
        authenticatorCode
      })
    }

    ensureVersionSession(req, version)['authenticator-code'] = authenticatorCode
    return res.redirect(`${base}/complete/my-account-dept`)
  })
}

function mountStartJourneyRedirects (router, version) {
  if (version !== '2-0') {
    return
  }
  const base = versionBase(version)
  router.use(`${base}/caf-738`, (req, res) => {
    res.redirect(301, `${base}/start${req.url}`)
  })
}

function mountLandingRoutes (router, version) {
  if (version !== '2-0') {
    return
  }
  const base = versionBase(version)
  const renderLanding = (req, res) => {
    res.render(`webcaf/${version}/landing`)
  }
  router.get(`${base}/landing`, renderLanding)
  router.get(`${base}/landing/`, renderLanding)
}

function mountDocumentationRoutes (router, version) {
  const base = versionBase(version)
  const docBase = documentationBase(version)
  const startBase = startJourneyBase(version)

  for (const slug of DOCUMENTATION_SLUGS) {
    const renderDoc = (req, res) => {
      res.render(`documentation/${slug}/index`, {
        version,
        webcafVersionBase: base,
        webcafStartBase: startBase,
        documentationBaseHref: docBase,
        webcafVersionContentsHref: `${base}/`
      })
    }
    router.get(`${docBase}/${slug}`, renderDoc)
    router.get(`${docBase}/${slug}/`, renderDoc)
  }
}

function mountWebcafVersion (router, version) {
  mountStartJourneyRedirects(router, version)
  mountAuthRoutes(router, version)
  mountLandingRoutes(router, version)
  mountDocumentationRoutes(router, version)
  mountJourneyRouters(router, version)
}

function mountLegacyRedirects (router) {
  const redirects = [
    ...DOCUMENTATION_SLUGS.map(slug => ({
      from: `/documentation/${slug}`,
      to: `/webcaf/1-0/documentation/${slug}`
    })),
    { from: '/webcaf/caf-738', to: '/webcaf/1-0/caf-738' },
    { from: '/webcaf/complete/current', to: '/webcaf/1-0/complete' },
    { from: '/webcaf/review/current', to: '/webcaf/1-0/review' },
    { from: '/webcaf/peer-review/current', to: '/webcaf/1-0/peer-review' },
    { from: '/webcaf/tip/current', to: '/webcaf/1-0/tip' },
    { from: '/webcaf/tip-pr/current', to: '/webcaf/1-0/tip-pr' }
  ]

  for (const { from, to } of redirects) {
    router.use(from, (req, res) => {
      const suffix = req.url === '/' ? '/' : req.url
      res.redirect(301, `${to}${suffix}`)
    })
  }
}

module.exports = {
  mountWebcafVersion,
  mountLegacyRedirects,
  getVersionEmail,
  ensureVersionSession,
  clearVersionAccountSession,
  emailAddressError,
  oneTimeCodeError,
  authenticatorCodeError
}
