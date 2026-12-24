//
// For guidance on how to create routes see:
// https://prototype-kit.service.gov.uk/docs/create-routes
//

const fs = require('fs')
const path = require('path')

const govukPrototypeKit = require('govuk-prototype-kit')
const router = govukPrototypeKit.requests.setupRouter()
const { appViewsDir } = require('govuk-prototype-kit/lib/utils/paths')
const {
  VERSIONS,
  VERSION_META,
  versionFromPath,
  DEFAULT_VERSION,
  versionBase,
  versionContents,
  listVersionsNewestFirst,
  listOtherVersionsNewestFirst,
  CURRENT_VERSION,
  FUTURE_VERSIONS
} = require('./webcaf/versions')
const { mountWebcafVersion, mountLegacyRedirects, getVersionEmail } = require('./webcaf/mount-version')

router.use((req, res, next) => {
  const version = versionFromPath(req.path)
  if (version) {
    return next()
  }

  const email = getVersionEmail(req, DEFAULT_VERSION)
  res.locals.headerSignedOut = !email
  res.locals.version = DEFAULT_VERSION
  res.locals.versionBase = versionBase(DEFAULT_VERSION)
  res.locals.headerServiceHref = `${versionBase(DEFAULT_VERSION)}/caf-738/`
  res.locals.headerAccountHref = `${versionBase(DEFAULT_VERSION)}/complete/my-account-dept`
  res.locals.headerSignOutHref = `${versionBase(DEFAULT_VERSION)}/complete/sign-out`
  next()
})

router.get('/', (req, res) => {
  res.render('index', {
    versions: listVersionsNewestFirst(),
    currentVersion: CURRENT_VERSION,
    futureVersions: FUTURE_VERSIONS,
    otherVersions: listOtherVersionsNewestFirst(),
    versionMeta: VERSION_META
  })
})

for (const version of VERSIONS) {
  const renderContents = (req, res) => {
    res.render('webcaf/version-contents', {
      version,
      meta: VERSION_META[version],
      contents: versionContents(version),
      versionBase: versionBase(version)
    })
  }
  router.get(`/webcaf/${version}`, renderContents)
  router.get(`/webcaf/${version}/`, renderContents)
}

// Registration (unchanged)
router.use('/registration/current', require('./views/registration/current/routes/routes'))
router.use('/registration/v1', require('./views/registration/v1/routes/routes'))
router.use('/registration/v2-2', require('./views/registration/v2-2/routes/routes'))
router.use('/registration/v3', require('./views/registration/v3/routes/routes'))

router.use('/registration/strategic/', require('./views/registration/strategic/routes/routes'))
router.use('/registration/strategic/ver1/moving-your-parish', require('./views/registration/strategic/ver1/routes/routes'))
router.use('/registration/strategic/ver2/g0-moving-pc', require('./views/registration/strategic/ver2/routes/routes'))

// WebCAF versioned journeys (1-0, 2-0, ...)
for (const version of VERSIONS) {
  mountWebcafVersion(router, version)
}

// Old current / caf-738 URLs redirect to 1-0
mountLegacyRedirects(router)

// Older WebCAF journey folders (unchanged)
router.use('/webcaf/complete/v1', require('./views/webcaf/complete/v1/routes/routes'))
router.use('/webcaf/complete/v-1-3', require('./views/webcaf/complete/v1-3/routes/routes'))
router.use('/webcaf/complete/v2', require('./views/webcaf/complete/v2/routes/routes'))

router.use('/webcaf/review/v1', require('./views/webcaf/review/v1/routes/routes'))
router.use('/webcaf/review/v2', require('./views/webcaf/review/v2/routes/routes'))

router.use('/webcaf/peer-review/v1', require('./views/webcaf/peer-review/v1/routes/routes'))

router.use('/webcaf/tip/v1', require('./views/webcaf/tip/v1/routes/routes'))
router.use('/webcaf/tip/v2', require('./views/webcaf/tip/v2/routes/routes'))
router.use('/webcaf/tip/v3', require('./views/webcaf/tip/v3/routes/routes'))

function prototypeViewExists (requestPath) {
  let urlPath = decodeURI(requestPath).normalize().replace(/^\//, '')
  if (urlPath === '') {
    urlPath = 'index'
  }

  const candidates = [urlPath, `${urlPath}/index`]
  const extensions = ['.html', '.njk']

  for (const candidate of candidates) {
    const resolved = path.resolve(appViewsDir, candidate)
    if (!resolved.startsWith(appViewsDir)) {
      continue
    }
    for (const ext of extensions) {
      if (fs.existsSync(resolved + ext)) {
        return true
      }
    }
  }

  return false
}

// Unknown GET/HEAD (no explicit route, no matching view): show 404 (do not redirect to /)
router.use((req, res, next) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    return next()
  }
  if (prototypeViewExists(req.path)) {
    return next()
  }
  res.status(404)
  res.render('404')
})

module.exports = router
