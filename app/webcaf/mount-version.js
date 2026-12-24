'use strict'

const path = require('path')
const {
  versionBase,
  startJourneySegment,
  startJourneyBase,
  documentationBase,
  DOCUMENTATION_SLUGS,
  usesCurrentChrome
} = require('./versions')
const recommendationsStories = require('./recommendations-user-stories')
const caf1531Stories = require('./caf-1531-user-stories')

const STORIES_BOARDS = [
  {
    slug: 'recommendations-user-stories',
    INCREMENTS: recommendationsStories.INCREMENTS,
    getStoryBySlug: recommendationsStories.getStoryBySlug,
    getStorySlugs: recommendationsStories.getStorySlugs
  },
  {
    slug: 'caf-1531-user-stories',
    INCREMENTS: caf1531Stories.INCREMENTS,
    getStoryBySlug: caf1531Stories.getStoryBySlug,
    getStorySlugs: caf1531Stories.getStorySlugs
  }
]
const STORIES_BOARD_SLUGS = STORIES_BOARDS.map(board => board.slug)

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

function loadPersonas (version) {
  if (!usesCurrentChrome(version)) {
    return null
  }
  return require(path.join(__dirname, '..', 'views', 'webcaf', version, 'personas.js'))
}

function getActivePersonaState (req, version, personasApi) {
  const versionData = ensureVersionSession(req, version)
  if (!versionData.prototypePersona) {
    versionData.prototypePersona = personasApi.DEFAULT_PERSONA_ID
  }
  const persona = personasApi.getPersonaById(versionData.prototypePersona)
  const orgId = typeof versionData.prototypePersonaOrg === 'string'
    ? versionData.prototypePersonaOrg
    : null
  return {
    persona,
    orgId,
    organisationName: personasApi.getActiveOrganisationName(persona, orgId),
    accountPath: personasApi.getPersonaAccountPath(persona, orgId, versionBase(version))
  }
}

function versionLocalsMiddleware (version) {
  const base = versionBase(version)
  const mock = loadMock(version)
  const personasApi = loadPersonas(version)

  return function versionLocals (req, res, next) {
    res.locals.version = version
    res.locals.versionBase = base
    res.locals.mock = mock
    res.locals.headerSignedOut = !getVersionEmail(req, version)
    // Prototype helper: 3-0 self-assessment task list only. Other journeys keep their own fill-sample links.
    res.locals.showWebcafFillSampleFooterLink = version === '3-0' && (
      req.path === `${base}/complete/draft-assessment` ||
      req.path === `${base}/complete/start-draft-assessment`
    )
    res.locals.headerServiceHref = `${startJourneyBase(version)}/`
    res.locals.startJourneySegment = startJourneySegment(version)
    res.locals.headerAccountHref = `${base}/complete/my-account-dept`
    res.locals.headerSignOutHref = `${base}/complete/sign-out`
    // Service navigation on current chrome versions already separates chrome from content;
    // body class scopes the main padding override in application.scss.
    if (usesCurrentChrome(version)) {
      res.locals.bodyClasses = version === '3-0' ? 'app-webcaf-3-0' : 'app-webcaf-2-0'
      if (personasApi) {
        const { persona, orgId, organisationName, accountPath } = getActivePersonaState(req, version, personasApi)
        res.locals.activePersona = persona
        res.locals.activePersonaOrgId = orgId
        res.locals.activePersonaOrganisationName = organisationName
        res.locals.headerAccountHref = accountPath
        res.locals.personaSwitcherHref = `${base}/complete/org-change`
        res.locals.personaSwitcherRows = personasApi.getSwitcherRows(persona.id, orgId)
      }
    }
    next()
  }
}

function mountPersonaRoutes (router, version) {
  if (!usesCurrentChrome(version)) {
    return
  }
  const base = versionBase(version)
  const personasApi = loadPersonas(version)
  const completeView = `webcaf/${version}/complete`

  function applyPersonaSwitch (req, personaId, orgId) {
    const persona = personasApi.getPersonaById(personaId)
    const versionData = ensureVersionSession(req, version)
    versionData.prototypePersona = persona.id
    if (orgId) {
      versionData.prototypePersonaOrg = orgId
    } else {
      delete versionData.prototypePersonaOrg
    }
    return personasApi.getPersonaAccountPath(persona, orgId, base)
  }

  router.get(`${base}/complete/org-change`, (req, res) => {
    const personaId = typeof req.query.personaId === 'string' ? req.query.personaId.trim() : ''
    if (personaId) {
      const orgId = typeof req.query.orgId === 'string' && req.query.orgId
        ? req.query.orgId.trim()
        : null
      return res.redirect(applyPersonaSwitch(req, personaId, orgId))
    }
    return res.render(`${completeView}/org-change`)
  })

  router.post(`${base}/complete/org-change`, (req, res) => {
    let personaId = typeof req.body.personaId === 'string' ? req.body.personaId.trim() : ''
    let orgId = typeof req.body.orgId === 'string' && req.body.orgId
      ? req.body.orgId.trim()
      : null

    // Modal radios post personaSelection as "personaId" or "personaId:orgId"
    const selection = typeof req.body.personaSelection === 'string'
      ? req.body.personaSelection.trim()
      : ''
    if (selection) {
      const separatorIndex = selection.indexOf(':')
      if (separatorIndex === -1) {
        personaId = selection
        orgId = null
      } else {
        personaId = selection.slice(0, separatorIndex)
        orgId = selection.slice(separatorIndex + 1) || null
      }
    }

    return res.redirect(applyPersonaSwitch(req, personaId, orgId))
  })

  // Soft-guard SLA admin URLs for non–GA-lead personas. Version 3-0 has no SLA.
  if (version === '2-0') {
    router.use(base, (req, res, next) => {
      const slaAdminPath = /\/complete\/(access-and-control|manage-portfolio|sla-)/
      if (!slaAdminPath.test(req.path)) {
        return next()
      }
      const { persona, accountPath } = getActivePersonaState(req, version, personasApi)
      if (persona.id === 'ga-lead') {
        return next()
      }
      return res.redirect(accountPath)
    })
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

  if (usesCurrentChrome(version)) {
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
    return res.redirect(getPostAuthRedirect(req, version, base))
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
    return res.redirect(getPostAuthRedirect(req, version, base))
  })
}

function getPostAuthRedirect (req, version, base) {
  const personasApi = loadPersonas(version)
  if (!personasApi) {
    return `${base}/complete/my-account-dept`
  }
  const { accountPath } = getActivePersonaState(req, version, personasApi)
  return accountPath
}

function mountStartJourneyRedirects (router, version) {
  if (!usesCurrentChrome(version)) {
    return
  }
  const base = versionBase(version)
  router.use(`${base}/caf-738`, (req, res) => {
    res.redirect(301, `${base}/start${req.url}`)
  })
}

function mountLandingRoutes (router, version) {
  if (!usesCurrentChrome(version)) {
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
  const docLocals = {
    version,
    webcafVersionBase: base,
    webcafStartBase: startBase,
    documentationBaseHref: docBase,
    webcafVersionContentsHref: `${base}/`
  }
  for (const board of STORIES_BOARDS) {
    const storiesBoardHref = `${docBase}/${board.slug}`

    const renderStoriesBoard = (req, res) => {
      res.render(`documentation/${board.slug}/index`, {
        ...docLocals,
        increments: board.INCREMENTS,
        storiesBoardHref
      })
    }
    router.get(storiesBoardHref, renderStoriesBoard)
    router.get(`${storiesBoardHref}/`, renderStoriesBoard)

    for (const storySlug of board.getStorySlugs()) {
      const renderStory = (req, res) => {
        const story = board.getStoryBySlug(storySlug)
        if (!story) {
          res.status(404).send('Story not found')
          return
        }
        res.render(`documentation/${board.slug}/story`, {
          ...docLocals,
          story,
          storiesBoardHref
        })
      }
      router.get(`${storiesBoardHref}/${storySlug}`, renderStory)
      router.get(`${storiesBoardHref}/${storySlug}/`, renderStory)
    }
  }

  for (const slug of DOCUMENTATION_SLUGS) {
    if (STORIES_BOARD_SLUGS.includes(slug)) {
      continue
    }
    if (version === '3-0' && slug === 'SLA') {
      continue
    }
    const renderDoc = (req, res) => {
      res.render(`documentation/${slug}/index`, docLocals)
    }
    router.get(`${docBase}/${slug}`, renderDoc)
    router.get(`${docBase}/${slug}/`, renderDoc)
  }
}

function mountWebcafVersion (router, version) {
  mountStartJourneyRedirects(router, version)
  mountAuthRoutes(router, version)
  mountPersonaRoutes(router, version)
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
