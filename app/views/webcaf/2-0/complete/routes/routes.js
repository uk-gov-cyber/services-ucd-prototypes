//
// For guidance on how to create routes see:
// https://prototype-kit.service.gov.uk/docs/create-routes
//
//var NotifyClient = require('notifications-node-client').NotifyClient,
//    notify = new NotifyClient(process.env.NOTIFYAPIKEY);


    
const govukPrototypeKit = require('govuk-prototype-kit')
const router = govukPrototypeKit.requests.setupRouter()


// Q: Review type answer
router.post('/review-type-answer', function(request, response) {

  var cafPr = request.session.data['cafprofile']
  if (!cafPr) {
    // No selection made, show error
    response.render('webcaf/current/caf-profile', {
      errorMessage: 'Select a profile for this system',
      cafprofile: cafPr
    })
  } else if (cafPr == "basic" || cafPr == "baseline") {
    response.redirect("draft-assessment3")
  } else {
    response.redirect("enhanced-review")
  }
})


// Q: Objective A navigation routing
router.post('/objective-a-nav-answer', function(request, response) {

    var objA = request.session.data['objective-a-nav']
    if (objA == "yes"){
        response.redirect("objective-b")
    } else {
        response.redirect("draft-assessment4")
    }
})

// Q: Objective B navigation routing
router.post('objective-b-nav-answer', function(request, response) {

    var objB = request.session.data['objective-b-nav']
    if (objB == "yes"){
        response.redirect("objective-c")
    } else {
        response.redirect("draft-assessment4")
    }
})

// Q: Objective C navigation routing
router.post('/objective-c-nav-answer', function(request, response) {

    var objC = request.session.data['objective-c-nav']
    if (objC == "yes"){
        response.redirect("objective-d")
    } else {
        response.redirect("draft-assessment4")
    }
})



// Q: Started assessment routing
router.post('/pathAorB-answer', function(request, response) {

    var pathAB = request.session.data['pathAorB']
    if (pathAB == "yes"){
        response.redirect("draft-assessment3")
    } else {
        response.redirect("view-systems")
    }
})

// Q: View systems routing
router.post('/pathMyaccount-answer', function (request, response) {
  const pathAB = request.body.pathMyaccount || request.session.data.pathMyaccount || 'no'

  if (pathAB === 'yes') {
    return response.redirect('add-system-ca')
  }

  return response.redirect('my-account-dept')
})

// Q: View systems routing
router.post('/pathMyaccountUser-answer', function(request, response) {

    var pathABuser = request.session.data['pathMyaccountUser']
    if (pathABuser == "no"){
        response.redirect("my-account-dept")
    } else {
        response.redirect("add-user")
    }
})

// Q: Remove user routing
router.post('/pathMyaccountRemoveUser-answer', function(request, response) {

    var removeUser = request.session.data['removeUser']
    if (removeUser == "no"){
        response.redirect("view-users")
    } else {
        response.redirect("view-users2")
    }
})

// Q: Remove user routing (with validation)
router.get('/pathMyaccountRemoveUser', function (req, res) {
  // Render the page (pre-populate if user already answered)
  res.render('pathMyaccountRemoveUser', {
    values: { removeUser: req.session.data?.removeUser }
  })
})


// ===== a3a: validation + routing (checkbox groups) =====
const TEMPLATE = 'webcaf/2-0/complete/a3a'; // your actual view path

// Helpers
const toArray = v => Array.isArray(v) ? v : (v ? [v] : []);
const clean = arr =>
  toArray(arr)
    .map(s => String(s).trim())
    .filter(s => s !== '' && s !== '_unchecked');


const equalsSet = (arr, target) => {
  const s = new Set(arr);
  if (s.size !== target.length) return false;
  for (const v of target) if (!s.has(v)) return false;
  return true;
};

// “All achieved” exact set (order-independent)
const ALL_ACHIEVED = ['yes-1','yes-2','yes-3','yes-4','yes-5'];

// ---------- GET /a3a ----------
router.get('/a3a', (req, res) => {
  const values = {
    a3aAc: toArray(req.session?.data?.a3aAc),
    a3aNa: toArray(req.session?.data?.a3aNa)
  };

  res.render(TEMPLATE, {
    hasErrors: false,
    errors: null,
    errorList: null,
    values
  });
});

// ---------- POST /a3a ----------
router.post('/a3a', (req, res) => {
  // Read + clean arrays (remove the hidden empty string)
  const ac = clean(req.body.a3aAc); // e.g. ['yes-2','yes-5'] or []
  const na = clean(req.body.a3aNa); // e.g. ['na','na'] or []

  // add this single line:
console.log(`[A3A] ac=${JSON.stringify(ac)} na=${JSON.stringify(na)} anyNot=${na.length>0} allAch=${equalsSet(ac, ALL_ACHIEVED)}`);

  // Uncomment once to sanity-check incoming values:
  // console.log('RAW:', req.body.a3aAc, req.body.a3aNa, 'CLEAN:', ac, na);

  // 1) VALIDATION: require at least one selection anywhere
  if (ac.length === 0 && na.length === 0) {
    const msg = 'If you are using alternative controls or exemptions for any IGP you must select the statement and provide details.';

    if (!req.session.data) req.session.data = {};
    req.session.data.a3aAc = ac;
    req.session.data.a3aNa = na;

    return res.status(400).render(TEMPLATE, {
      hasErrors: true,
      errors: {
        a3aAc: { text: msg },
        a3aNa: { text: msg }
      },
      // ids from govukCheckboxes are "<name>-<value>"
      errorList: [{ text: msg, href: '#a3aAc-yes-1' }],
      values: { a3aAc: ac, a3aNa: na }
    });
  }

  // 2) Persist (optional, helps checked() + later pages)
  if (!req.session.data) req.session.data = {};
  req.session.data.a3aAc = ac;
  req.session.data.a3aNa = na;

  // 3) ROUTING
  // Any “Not achieved” ticked → Not achieved
  if (na.length > 0) {
    return res.redirect('/webcaf/2-0/complete/a3a-outcome-not-achieved'); // ABSOLUTE path
  }

  // All 5 Achieved ticked (order-independent) → Achieved
  if (equalsSet(ac, ALL_ACHIEVED)) {
    return res.redirect('/webcaf/2-0/complete/a3a-outcome-achieved'); // ABSOLUTE path
  }

  // Fallback (until you add “Partially achieved”)
  return res.redirect('/webcaf/2-0/complete/a3a-outcome-not-achieved'); // ABSOLUTE path
});

// (Optional) legacy endpoint if anything still posts here
router.post('/a3a-answer2', function (request, response) {
  const notachieved = request.session.data['a3aNa'];
  if (notachieved == 'yes') {
    response.redirect('/webcaf/2-0/complete/a3a-outcome-not-achieved'); // ABSOLUTE
  } else {
    response.redirect('/webcaf/2-0/complete/a3a-outcome-achieved');     // ABSOLUTE
  }
});

// a3a Outcome achieved answer routing
router.post('/a3a-outcome-achieved-answer', function(request, response) {
    var a3aAchieved = request.session.data['a3a-achieved']
    if (a3aAchieved === "no") {
        response.redirect("a3a")
    }
    else {
        response.redirect("objective-a-status")
    }
})


// a3a Outcome not achieved answer routing
router.post('/a3a-outcome-not-achieved-answer', function(request, response) {
    var a3aNotAchieved = request.session.data['a3a-not-achieved']
    if (a3aNotAchieved === "no") {
        response.redirect("a3a")
    }
    else {
        response.redirect("objective-a-status")
    }
})


// ===== b3a: validation + routing (checkbox groups) =====

// 1) Set this to where your template lives under app/views.
//    e.g. 'b3a'  → app/views/b3a.html
//         'webcaf/2-0/complete/b3a' → app/views/webcaf/2-0/complete/b3a.html
const TEMPLATE_B3A = 'webcaf/2-0/complete/b3a';

// 2) Helpers (same pattern as a3a)
const toArrayB3A = v => Array.isArray(v) ? v : (v ? [v] : []);
const cleanB3A = arr =>
  toArray(arr)
    .map(s => String(s).trim())
    .filter(s => s !== '' && s !== '_unchecked'); // strip hidden empty + _unchecked

// 3) GET /b3a – render (prefill from session if present)
router.get('/b3a', (req, res) => {
  const values = {
    b3aAc:  toArrayB3A(req.session?.data?.b3aAc),
    b3aPAc: toArrayB3A(req.session?.data?.b3aPAc),
    b3aNAc: toArrayB3A(req.session?.data?.b3aNAc)
  };

  res.render(TEMPLATE_B3A, {
    hasErrors: false,
    errors: null,
    errorList: null,
    values
  });
});

// 4) POST /b3a – validate + route
router.post('/b3a', (req, res) => {
  const ac  = cleanB3A(req.body.b3aAc);   // Achieved selections (values are "yes")
  const pac = cleanB3A(req.body.b3aPAc);  // Partially achieved selections ("yes")
  const nac = cleanB3A(req.body.b3aNAc);  // Not achieved selections ("yes")

  // ✳️ one-line debug (keep while testing):
  // console.log(`[B3A] ac=${ac.length} pac=${pac.length} nac=${nac.length}`);

  // --- Validation: at least one box anywhere ---
  if (ac.length === 0 && pac.length === 0 && nac.length === 0) {
    const msg = 'You must select at least one statement';

    // Persist current (empty) state for Prototype Kit helpers
    if (!req.session.data) req.session.data = {};
    req.session.data.b3aAc  = ac;
    req.session.data.b3aPAc = pac;
    req.session.data.b3aNAc = nac;

    return res.status(400).render(TEMPLATE_B3A, {
      hasErrors: true,
      // Show the same inline error on all three groups so the user can fix it anywhere
      errors: { b3aAc: { text: msg }, b3aPAc: { text: msg }, b3aNAc: { text: msg } },
      // Link to the first Achieved checkbox (id is <name>-<value>):
      errorList: [{ text: msg, href: '#b3aAc-yes' }],
      values: { b3aAc: ac, b3aPAc: pac, b3aNAc: nac }
    });
  }

  // --- Persist for later pages / sticky checkboxes ---
  if (!req.session.data) req.session.data = {};
  req.session.data.b3aAc  = ac;
  req.session.data.b3aPAc = pac;
  req.session.data.b3aNAc = nac;

  // --- Routing rules ---
  // 1) Any Not achieved → Not achieved
  if (nac.length > 0) {
    return res.redirect('b3a-outcome-not-achieved');
  }

  // 2) All 9 Achieved → Achieved
  if (ac.length === 9) {
    return res.redirect('b3a-outcome-achieved');
  }

  // 3) All 6 Partially achieved → Partially achieved
  if (pac.length === 6) {
    return res.redirect('b3a-outcome-partially-achieved');
  }

  // 4) Otherwise → Not achieved (e.g., some Achieved and/or some Partially, but not all)
  return res.redirect('b3a-outcome-not-achieved');
});

// b3a Outcome achieved answer routing
router.post('/b3a-outcome-achieved-answer', function(request, response) {
    var b3aAchieved = request.session.data['b3a-achieved'] 
    if (b3aAchieved === "no") {
        response.redirect("b3a")
    }
    else {
        response.redirect("objective-b-status")
    }
})


// a3a Outcome not achieved answer routing
router.post('/b3a-outcome-not-achieved-answer', function(request, response) {
    var b3aNotAchieved = request.session.data['b3a-not-achieved']
    if (b3aNotAchieved === "no") {
        response.redirect("b3a")
    }
    else {
        response.redirect("objective-b-status")
    }
})

// a3a Outcome not achieved answer routing
router.post('/b3a-outcome-partially-achieved-answer', function(request, response) {
    var b3aParAchieved = request.session.data['b3a-partially-achieved']
    if (b3aParAchieved === "no") {
        response.redirect("b3a")
    }
    else {
        response.redirect("objective-b-status")
    }
})



 
// Add system – validation (POST from add-system-ca)
const {
  validateAddSystem,
  getAddSystemSummary,
  persistAddSystemBody,
  persistSystemName
} = require('../../../../../webcaf/add-system-validation')

const ADD_SYSTEM_TEMPLATE = 'webcaf/2-0/complete/add-system-ca'
const CHECK_SYSTEM_TEMPLATE = 'webcaf/2-0/complete/check-system'

router.get('/check-system', function (req, res) {
  const summary = getAddSystemSummary(req.session?.data || {})
  return res.render(CHECK_SYSTEM_TEMPLATE, { summary })
})

router.post('/check-system', function (req, res) {
  const body = req.body

  persistAddSystemBody(req.session, body)

  const { errors, errorList, valid } = validateAddSystem(body)

  if (!valid) {
    return res.status(400).render(ADD_SYSTEM_TEMPLATE, {
      errors,
      errorList
    })
  }

  return res.redirect('check-system')
})

router.post('/check-system-save', function (req, res) {
  persistSystemName(req.session, req.body)
  return res.redirect('view-systems-2')
})

const slaMockModule = require('../../sla-mock')

function ensureSlaUsersMutable (req, res) {
  if (!req.session.slaUsers) {
    const seed = (res.locals.mock && res.locals.mock.sla && res.locals.mock.sla.users) || []
    req.session.slaUsers = slaMockModule.cloneSlaUsers(seed)
  }
  if (res.locals.mock && res.locals.mock.sla) {
    res.locals.mock.sla.users = req.session.slaUsers
  }
  return req.session.slaUsers
}

function getSlaUsers (req, res) {
  if (req && req.session && req.session.slaUsers) {
    slaMockModule.ensureActiveLastLoggedIn(req.session.slaUsers)
    if (res.locals.mock && res.locals.mock.sla) {
      res.locals.mock.sla.users = req.session.slaUsers
    }
    return req.session.slaUsers
  }
  const users = (res.locals.mock && res.locals.mock.sla && res.locals.mock.sla.users) || []
  return slaMockModule.ensureActiveLastLoggedIn(users)
}

function findSlaUser (req, res, userId) {
  if (!userId) return null
  return getSlaUsers(req, res).find(function (user) {
    return user.id === userId
  }) || null
}

function getSlaActorName (res) {
  if (res.locals.activePersona && res.locals.activePersona.name) {
    return res.locals.activePersona.name
  }
  return 'Joe Bloggs'
}

function formatSlaLongDate (date) {
  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ]
  const d = date || new Date()
  return d.getDate() + ' ' + months[d.getMonth()] + ' ' + d.getFullYear()
}

function formatSlaTodayAt (date) {
  const d = date || new Date()
  const hours = d.getHours()
  const minutes = d.getMinutes()
  const h12 = hours % 12 || 12
  const ampm = hours < 12 ? 'am' : 'pm'
  const mins = minutes < 10 ? ('0' + minutes) : String(minutes)
  return 'today at ' + h12 + ':' + mins + ampm
}

function splitSlaFullName (fullName) {
  const trimmed = (fullName || '').trim()
  const space = trimmed.indexOf(' ')
  if (space === -1) {
    return { firstName: trimmed, lastName: '' }
  }
  return {
    firstName: trimmed.slice(0, space),
    lastName: trimmed.slice(space + 1)
  }
}

function applySlaUserToFormData (data, slaUser) {
  const names = splitSlaFullName(slaUser.name)
  data.firstname = names.firstName
  data.lastname = names.lastName
  data.email = slaUser.email
  data.userRole = slaUser.role
  data.slaReviewerSystems = Array.isArray(slaUser.systems) ? slaUser.systems.slice() : []
  data.slaAccessEnd = slaUser.accessEndDate || ''
  data.userId = slaUser.id
}

function clearSlaAddUserFormData (data) {
  if (!data) return
  delete data.userId
  delete data.firstname
  delete data.lastname
  delete data.email
  delete data.slaUserOrganisation
  delete data.userRole
  delete data.slaReviewerSystems
  delete data.slaAccessEnd
}

function applySlaAssignSystemsFormData (data, slaUser) {
  data.userId = slaUser.id
  data.slaAssignUser = slaUser.id
  data.slaAssignSystems = Array.isArray(slaUser.systems) ? slaUser.systems.slice() : []
}

function clearSlaAssignSystemsFormData (data) {
  if (!data) return
  delete data.userId
  delete data.slaAssignUser
  delete data.slaAssignSystems
}

function normaliseSlaAssignSystems (value) {
  if (Array.isArray(value)) {
    return value.filter(Boolean)
  }
  if (typeof value === 'string' && value) {
    return [value]
  }
  return []
}

function updateSlaUserSystems (req, res, userId, systems) {
  ensureSlaUsersMutable(req, res)
  const slaUser = findSlaUser(req, res, userId)
  if (!slaUser) {
    return null
  }
  slaUser.systems = normaliseSlaAssignSystems(systems)
  return slaUser
}

function applySlaKeyDetailsFormData (data, slaUser) {
  const names = splitSlaFullName(slaUser.name)
  data.userId = slaUser.id
  data.firstname = names.firstName
  data.lastname = names.lastName
  data.email = slaUser.email
}

function clearSlaKeyDetailsFormData (data) {
  if (!data) return
  delete data.userId
  delete data.firstname
  delete data.lastname
  delete data.email
}

function updateSlaUserKeyDetails (req, res, userId, data) {
  ensureSlaUsersMutable(req, res)
  const slaUser = findSlaUser(req, res, userId)
  if (!slaUser) {
    return null
  }
  const firstName = (data.firstname || '').trim()
  const lastName = (data.lastname || '').trim()
  slaUser.name = [firstName, lastName].filter(Boolean).join(' ')
  slaUser.email = (data.email || '').trim()
  return slaUser
}

function applySlaRoleAccessFormData (data, slaUser) {
  data.userId = slaUser.id
  data.userRole = slaUser.role
  data.slaAccessEnd = slaUser.accessEndDate || ''
}

function clearSlaRoleAccessFormData (data) {
  if (!data) return
  delete data.userId
  delete data.userRole
  delete data.slaAccessEnd
}

function isSlaReviewerRole (role) {
  return role === 'Peer reviewer' || role === 'Independent assurance reviewer'
}

function updateSlaUserRoleAccess (req, res, userId, data) {
  ensureSlaUsersMutable(req, res)
  const slaUser = findSlaUser(req, res, userId)
  if (!slaUser) {
    return null
  }
  const role = data.userRole || slaUser.role
  slaUser.role = role
  if (isSlaReviewerRole(role)) {
    slaUser.accessEndDate = (data.slaAccessEnd || '').trim()
  } else {
    delete slaUser.accessEndDate
  }
  return slaUser
}

const SLA_USERS_PAGE_SIZE = 20

function buildSlaUsersListQuery (userSearch, userRole, userStatus, page, options) {
  const includeStatus = !(options && options.includeStatus === false)
  const params = new URLSearchParams()
  if (userSearch) {
    params.set('userSearch', userSearch)
  }
  if (userRole && userRole !== 'all') {
    params.set('userRole', userRole)
  }
  if (includeStatus && userStatus && userStatus !== 'all') {
    params.set('userStatus', userStatus)
  }
  if (page && page > 1) {
    params.set('page', String(page))
  }
  const query = params.toString()
  return query ? ('?' + query) : ''
}

function wantsSlaJson (req) {
  const accept = req.get('Accept') || ''
  return req.query.format === 'json' || accept.indexOf('application/json') !== -1
}

// Shared Manage users list (default shows status column; v2 also has status filter)
function renderSlaViewUsers (req, res, options) {
  const listPath = options.listPath
  const includeStatus = options.includeStatus !== false
  const viewName = options.viewName
  const variant = options.variant
  const queryOptions = { includeStatus }

  const allUsers = getSlaUsers(req, res)
  const userSearch = typeof req.query.userSearch === 'string' ? req.query.userSearch.trim() : ''
  const userRole = typeof req.query.userRole === 'string' && req.query.userRole
    ? req.query.userRole
    : 'all'
  const userStatus = includeStatus && typeof req.query.userStatus === 'string' && req.query.userStatus
    ? req.query.userStatus
    : 'all'
  const search = userSearch.toLowerCase()

  let filteredUsers = allUsers
  if (search) {
    filteredUsers = filteredUsers.filter(function (user) {
      const name = (user.name || '').toLowerCase()
      const email = (user.email || '').toLowerCase()
      return name.includes(search) || email.includes(search)
    })
  }
  if (userRole !== 'all') {
    filteredUsers = filteredUsers.filter(function (user) {
      return user.role === userRole
    })
  }
  if (includeStatus && userStatus !== 'all') {
    filteredUsers = filteredUsers.filter(function (user) {
      return (user.status || 'Active') === userStatus
    })
  }

  const totalCount = filteredUsers.length
  const totalPages = Math.max(1, Math.ceil(totalCount / SLA_USERS_PAGE_SIZE))
  const rawPage = parseInt(req.query.page, 10)
  const currentPage = (rawPage >= 1 && rawPage <= totalPages) ? rawPage : 1
  const startIndex = (currentPage - 1) * SLA_USERS_PAGE_SIZE
  const endIndex = Math.min(startIndex + SLA_USERS_PAGE_SIZE, totalCount)
  const slaUsers = filteredUsers.slice(startIndex, endIndex).map(function (user) {
    return Object.assign({}, user, {
      portfoliosAndSystems: formatSlaUserPortfoliosAndSystemsSortValue(req, res, user),
      portfoliosAndSystemsHtml: formatSlaUserPortfoliosAndSystemsHtml(req, res, user)
    })
  })

  const paginationItems = []
  for (let pageNum = 1; pageNum <= totalPages; pageNum++) {
    paginationItems.push({
      text: String(pageNum),
      href: listPath + buildSlaUsersListQuery(userSearch, userRole, userStatus, pageNum, queryOptions),
      selected: pageNum === currentPage
    })
  }

  // One-time success flash from Add user submit (cleared after display)
  let userAdded = false
  let addedUserFirstname = ''
  let addedUserLastname = ''
  if (req.session && req.session.slaUserAddedFlash) {
    const flash = req.session.slaUserAddedFlash
    userAdded = true
    addedUserFirstname = typeof flash.firstname === 'string' ? flash.firstname : ''
    addedUserLastname = typeof flash.lastname === 'string' ? flash.lastname : ''
    delete req.session.slaUserAddedFlash
  } else if (req.query.userAdded === '1' || req.query.userAdded === 'true') {
    userAdded = true
    addedUserFirstname = typeof req.query.firstname === 'string' ? req.query.firstname : ''
    addedUserLastname = typeof req.query.lastname === 'string' ? req.query.lastname : ''
  }

  // One-time success flash from Remove user confirm (cleared after display)
  let userRemoved = false
  let removedUserName = ''
  if (req.session && req.session.slaUserRemovedFlash) {
    const flash = req.session.slaUserRemovedFlash
    userRemoved = true
    removedUserName = typeof flash.name === 'string' ? flash.name : ''
    delete req.session.slaUserRemovedFlash
  }

  res.locals.slaManageUsersVariant = variant

  return res.render(viewName, {
    slaUsers,
    userSearch,
    userRole,
    userStatus,
    userAdded,
    firstname: addedUserFirstname,
    lastname: addedUserLastname,
    userRemoved,
    removedUserName,
    slaManageUsersVariant: variant,
    slaUsersPagination: {
      items: paginationItems,
      previous: currentPage > 1
        ? {
            text: 'Previous',
            href: listPath + buildSlaUsersListQuery(userSearch, userRole, userStatus, currentPage - 1, queryOptions)
          }
        : undefined,
      next: currentPage < totalPages
        ? {
            text: 'Next',
            href: listPath + buildSlaUsersListQuery(userSearch, userRole, userStatus, currentPage + 1, queryOptions)
          }
        : undefined,
      results: {
        count: totalCount,
        from: totalCount ? startIndex + 1 : 0,
        to: endIndex,
        text: 'users'
      },
      show: totalCount > 0
    }
  })
}

// GA lead Manage users (default) — User status column; search and role filter only
router.get('/sla-view-users', function (req, res) {
  return renderSlaViewUsers(req, res, {
    listPath: 'sla-view-users',
    viewName: 'webcaf/2-0/complete/sla-view-users',
    variant: 'v1',
    includeStatus: false
  })
})

// GA lead Manage users v2 — User status column + status filter (demo alternate)
router.get('/sla-view-users-v2', function (req, res) {
  return renderSlaViewUsers(req, res, {
    listPath: 'sla-view-users-v2',
    viewName: 'webcaf/2-0/complete/sla-view-users-v2',
    variant: 'v2',
    includeStatus: true
  })
})

// GA lead Manage users — submit Add user check → Invited user + success on Manage users
router.post('/sla-view-users', function (req, res) {
  const data = req.session.data || {}
  const firstname = typeof data.firstname === 'string' ? data.firstname.trim() : ''
  const lastname = typeof data.lastname === 'string' ? data.lastname.trim() : ''
  const email = typeof data.email === 'string' ? data.email.trim() : ''
  const organisation = typeof data.slaUserOrganisation === 'string' ? data.slaUserOrganisation.trim() : ''
  const role = typeof data.userRole === 'string' ? data.userRole : 'Organisation user'
  const systems = Array.isArray(data.slaReviewerSystems)
    ? data.slaReviewerSystems.filter(Boolean)
    : (data.slaReviewerSystems ? [data.slaReviewerSystems] : [])
  const accessEndDate = typeof data.slaAccessEnd === 'string' ? data.slaAccessEnd.trim() : ''

  const users = ensureSlaUsersMutable(req, res)
  const nextId = 'u' + (users.length + 1) + '-' + Date.now()
  const fullName = [firstname, lastname].filter(Boolean).join(' ')
  const newUser = {
    id: nextId,
    name: fullName || 'New user',
    email: email,
    organisation: organisation,
    role: role,
    systems: systems,
    status: 'Invited',
    statusMeta: {
      by: getSlaActorName(res),
      at: formatSlaLongDate(new Date()),
      kind: 'invited'
    }
  }
  if (isSlaReviewerRole(role) && accessEndDate) {
    newUser.accessEndDate = accessEndDate
  }
  users.unshift(newUser)

  req.session.slaUserAddedFlash = {
    firstname,
    lastname
  }

  clearSlaAddUserFormData(data)
  if (data) {
    delete data.slaAddUserDeclaration
  }

  return res.redirect('sla-view-users')
})

// GA lead Manage users — user details (Change / Remove live here)
router.get('/sla-user-details', function (req, res) {
  const userId = typeof req.query.userId === 'string' ? req.query.userId : ''
  // Prefer session-backed list so status mutations (and lastLoggedIn backfill) apply
  ensureSlaUsersMutable(req, res)
  const slaUser = findSlaUser(req, res, userId)

  if (!slaUser) {
    return res.redirect('sla-view-users')
  }

  if ((slaUser.status || 'Active') === 'Active' && !slaUser.lastLoggedIn) {
    slaUser.lastLoggedIn = 'today at 9:14am'
  }

  const systemsUpdated = req.query.systemsUpdated === '1' || req.query.systemsUpdated === 'true'
  const keyDetailsUpdated = req.query.keyDetailsUpdated === '1' || req.query.keyDetailsUpdated === 'true'
  const roleAccessUpdated = req.query.roleAccessUpdated === '1' || req.query.roleAccessUpdated === 'true'
  const portfolioGroupsUpdated = req.query.portfolioGroupsUpdated === '1' || req.query.portfolioGroupsUpdated === 'true'
  const reinstateSuccess = req.query.reinstateSuccess === '1' || req.query.reinstateSuccess === 'true'
  const resendInviteSuccess = req.query.resendInviteSuccess === '1' || req.query.resendInviteSuccess === 'true'

  return res.render('webcaf/2-0/complete/sla-user-details', {
    slaUser,
    systemsUpdated,
    keyDetailsUpdated,
    roleAccessUpdated,
    portfolioGroupsUpdated,
    portfolioGroupsDisplay: formatSlaUserPortfolioGroupsDisplay(req, res, slaUser),
    portfolioGroupsHtml: formatSlaUserPortfolioGroupsHtml(req, res, slaUser),
    reinstateSuccess,
    resendInviteSuccess
  })
})

// GA lead — Add systems to a user’s profile (Access and control)
router.get('/sla-add-system-user', function (req, res) {
  const referer = req.get('Referer') || ''
  const returningFromCheck = referer.indexOf('sla-add-system-user-check') !== -1

  if (!returningFromCheck) {
    if (!req.session.data) {
      req.session.data = {}
    }
    if (!res.locals.data) {
      res.locals.data = {}
    }
    clearSlaAssignSystemsFormData(req.session.data)
    clearSlaAssignSystemsFormData(res.locals.data)
  }

  return res.render('webcaf/2-0/complete/sla-add-system-user')
})

router.post('/sla-add-system-user-confirm', function (req, res) {
  return res.render('webcaf/2-0/complete/sla-add-system-user-confirm')
})

// GA lead — Change systems for a user (from user details)
router.get('/sla-change-system-user', function (req, res) {
  const userId = typeof req.query.userId === 'string' ? req.query.userId : ''
  const slaUser = findSlaUser(req, res, userId)

  if (!slaUser) {
    return res.redirect('sla-view-users')
  }

  if (slaUser.status === 'Removed') {
    return res.redirect('sla-user-details?userId=' + encodeURIComponent(slaUser.id))
  }

  if (!req.session.data) {
    req.session.data = {}
  }
  if (!res.locals.data) {
    res.locals.data = {}
  }

  // Prefill from mock on entry; keep in-progress answers when returning from check
  const referer = req.get('Referer') || ''
  const returningFromCheck = referer.indexOf('sla-change-system-user-check') !== -1
  if (!returningFromCheck) {
    applySlaAssignSystemsFormData(req.session.data, slaUser)
  } else {
    req.session.data.userId = slaUser.id
  }
  res.locals.data.userId = req.session.data.userId
  res.locals.data.slaAssignSystems = req.session.data.slaAssignSystems

  return res.render('webcaf/2-0/complete/sla-change-system-user', {
    slaUser
  })
})

router.get('/sla-change-system-user-check', function (req, res) {
  const data = req.session.data || {}
  const userId = typeof data.userId === 'string' ? data.userId : ''
  const slaUser = findSlaUser(req, res, userId)

  if (!slaUser) {
    return res.redirect('sla-view-users')
  }

  return res.render('webcaf/2-0/complete/sla-change-system-user-check', {
    slaUser
  })
})

router.post('/sla-change-system-user-check', function (req, res) {
  const data = req.session.data || {}
  const userId = typeof data.userId === 'string' ? data.userId : ''
  const slaUser = findSlaUser(req, res, userId)

  if (!slaUser) {
    return res.redirect('sla-view-users')
  }

  return res.render('webcaf/2-0/complete/sla-change-system-user-check', {
    slaUser
  })
})

router.post('/sla-change-system-user-confirm', function (req, res) {
  const data = req.session.data || {}
  const userId = typeof data.userId === 'string' ? data.userId : ''

  if (!userId || !findSlaUser(req, res, userId)) {
    return res.redirect('sla-view-users')
  }

  updateSlaUserSystems(req, res, userId, data.slaAssignSystems)
  return res.redirect(
    'sla-user-details?userId=' + encodeURIComponent(userId) + '&systemsUpdated=1'
  )
})

// GA lead — Change key details for a user (from user details)
router.get('/sla-change-key-details', function (req, res) {
  const userId = typeof req.query.userId === 'string' ? req.query.userId : ''
  const slaUser = findSlaUser(req, res, userId)

  if (!slaUser) {
    return res.redirect('sla-view-users')
  }

  if (slaUser.status === 'Removed') {
    return res.redirect('sla-user-details?userId=' + encodeURIComponent(slaUser.id))
  }

  if (!req.session.data) {
    req.session.data = {}
  }
  if (!res.locals.data) {
    res.locals.data = {}
  }

  const referer = req.get('Referer') || ''
  const returningFromCheck = referer.indexOf('sla-change-key-details-check') !== -1
  if (!returningFromCheck) {
    applySlaKeyDetailsFormData(req.session.data, slaUser)
  } else {
    req.session.data.userId = slaUser.id
  }
  res.locals.data.userId = req.session.data.userId
  res.locals.data.firstname = req.session.data.firstname
  res.locals.data.lastname = req.session.data.lastname
  res.locals.data.email = req.session.data.email

  return res.render('webcaf/2-0/complete/sla-change-key-details', {
    slaUser
  })
})

router.get('/sla-change-key-details-check', function (req, res) {
  const data = req.session.data || {}
  const userId = typeof data.userId === 'string' ? data.userId : ''
  const slaUser = findSlaUser(req, res, userId)

  if (!slaUser) {
    return res.redirect('sla-view-users')
  }

  return res.render('webcaf/2-0/complete/sla-change-key-details-check', {
    slaUser
  })
})

router.post('/sla-change-key-details-check', function (req, res) {
  const data = req.session.data || {}
  const userId = typeof data.userId === 'string' ? data.userId : ''
  const slaUser = findSlaUser(req, res, userId)

  if (!slaUser) {
    return res.redirect('sla-view-users')
  }

  return res.render('webcaf/2-0/complete/sla-change-key-details-check', {
    slaUser
  })
})

router.post('/sla-change-key-details-confirm', function (req, res) {
  const data = req.session.data || {}
  const userId = typeof data.userId === 'string' ? data.userId : ''

  if (!userId || !findSlaUser(req, res, userId)) {
    return res.redirect('sla-view-users')
  }

  updateSlaUserKeyDetails(req, res, userId, data)
  return res.redirect(
    'sla-user-details?userId=' + encodeURIComponent(userId) + '&keyDetailsUpdated=1'
  )
})

// GA lead — Change role and access for a user (from user details)
router.get('/sla-change-role-access', function (req, res) {
  const userId = typeof req.query.userId === 'string' ? req.query.userId : ''
  const slaUser = findSlaUser(req, res, userId)

  if (!slaUser) {
    return res.redirect('sla-view-users')
  }

  if (slaUser.status === 'Removed') {
    return res.redirect('sla-user-details?userId=' + encodeURIComponent(slaUser.id))
  }

  if (!req.session.data) {
    req.session.data = {}
  }
  if (!res.locals.data) {
    res.locals.data = {}
  }

  const referer = req.get('Referer') || ''
  const returningFromCheck = referer.indexOf('sla-change-role-access-check') !== -1
  if (!returningFromCheck) {
    applySlaRoleAccessFormData(req.session.data, slaUser)
  } else {
    req.session.data.userId = slaUser.id
  }
  res.locals.data.userId = req.session.data.userId
  res.locals.data.userRole = req.session.data.userRole
  res.locals.data.slaAccessEnd = req.session.data.slaAccessEnd

  return res.render('webcaf/2-0/complete/sla-change-role-access', {
    slaUser
  })
})

router.get('/sla-change-role-access-check', function (req, res) {
  const data = req.session.data || {}
  const userId = typeof data.userId === 'string' ? data.userId : ''
  const slaUser = findSlaUser(req, res, userId)

  if (!slaUser) {
    return res.redirect('sla-view-users')
  }

  return res.render('webcaf/2-0/complete/sla-change-role-access-check', {
    slaUser
  })
})

router.post('/sla-change-role-access-check', function (req, res) {
  const data = req.session.data || {}
  const userId = typeof data.userId === 'string' ? data.userId : ''
  const slaUser = findSlaUser(req, res, userId)

  if (!slaUser) {
    return res.redirect('sla-view-users')
  }

  return res.render('webcaf/2-0/complete/sla-change-role-access-check', {
    slaUser
  })
})

router.post('/sla-change-role-access-confirm', function (req, res) {
  const data = req.session.data || {}
  const userId = typeof data.userId === 'string' ? data.userId : ''

  if (!userId || !findSlaUser(req, res, userId)) {
    return res.redirect('sla-view-users')
  }

  updateSlaUserRoleAccess(req, res, userId, data)
  return res.redirect(
    'sla-user-details?userId=' + encodeURIComponent(userId) + '&roleAccessUpdated=1'
  )
})

// GA lead Manage users — add user only
router.get('/sla-add-user', function (req, res) {
  if (!req.session.data) {
    req.session.data = {}
  }
  if (!res.locals.data) {
    res.locals.data = {}
  }

  const referer = req.get('Referer') || ''
  const returningFromCheck = referer.indexOf('sla-check-user') !== -1
  if (!returningFromCheck) {
    clearSlaAddUserFormData(req.session.data)
    clearSlaAddUserFormData(res.locals.data)
  }

  return res.render('webcaf/2-0/complete/sla-add-user')
})

// GA lead Manage users — confirm remove
router.get('/sla-remove-user', function (req, res) {
  const userId = typeof req.query.userId === 'string' ? req.query.userId : ''
  const removeUser = findSlaUser(req, res, userId)

  if (!removeUser) {
    return res.redirect('sla-view-users')
  }

  if (removeUser.status === 'Removed') {
    return res.redirect('sla-user-details?userId=' + encodeURIComponent(removeUser.id))
  }

  return res.render('webcaf/2-0/complete/sla-remove-user', {
    removeUser,
    backText: 'Back',
    backHref: 'sla-user-details?userId=' + encodeURIComponent(removeUser.id)
  })
})

function slaRemoveReasonLabel (reason, otherText) {
  if (reason === 'no-longer-works') {
    return 'They no longer work for the organisation.'
  }
  if (reason === 'no-longer-needs-access') {
    return 'They no longer need access.'
  }
  if (reason === 'other') {
    const other = typeof otherText === 'string' ? otherText.trim() : ''
    return other || 'Other reason'
  }
  return ''
}

router.post('/sla-remove-user', function (req, res) {
  const data = req.session.data || {}
  const userId = typeof data.userId === 'string' ? data.userId : ''
  const removeReason = typeof data.slaRemoveReason === 'string' ? data.slaRemoveReason : ''
  const removeReasonOther = typeof data.slaRemoveReasonOther === 'string' ? data.slaRemoveReasonOther : ''

  ensureSlaUsersMutable(req, res)
  const removeUser = userId ? findSlaUser(req, res, userId) : null

  if (data) {
    delete data.slaRemoveReason
    delete data.slaRemoveReasonOther
    delete data.slaRemoveDeclaration
    delete data.userId
  }

  if (!removeUser) {
    return res.redirect('sla-view-users')
  }

  removeUser.status = 'Removed'
  removeUser.statusMeta = {
    by: getSlaActorName(res),
    at: formatSlaTodayAt(new Date()),
    kind: 'removed'
  }
  removeUser.removeReason = removeReason
  removeUser.removeReasonOther = removeReasonOther
  removeUser.removeReasonLabel = slaRemoveReasonLabel(removeReason, removeReasonOther)

  req.session.slaUserRemovedFlash = {
    name: typeof removeUser.name === 'string' ? removeUser.name : ''
  }

  return res.redirect('sla-view-users')
})

function handleSlaResendInvite (req, res) {
  const userId = typeof req.body.userId === 'string'
    ? req.body.userId
    : (typeof req.query.userId === 'string' ? req.query.userId : '')

  ensureSlaUsersMutable(req, res)
  const slaUser = findSlaUser(req, res, userId)

  if (!slaUser || slaUser.status !== 'Invited') {
    if (wantsSlaJson(req)) {
      return res.status(400).json({ ok: false, error: 'not-invited' })
    }
    return res.redirect('sla-view-users')
  }

  slaUser.statusMeta = {
    by: (slaUser.statusMeta && slaUser.statusMeta.by) || getSlaActorName(res),
    at: formatSlaLongDate(new Date()),
    kind: 'invited'
  }

  if (wantsSlaJson(req)) {
    return res.json({
      ok: true,
      userId: slaUser.id,
      status: slaUser.status,
      statusMeta: slaUser.statusMeta
    })
  }

  const referer = req.get('Referer') || ''
  if (referer.indexOf('sla-user-details') !== -1 || req.method === 'GET') {
    return res.redirect(
      'sla-user-details?userId=' + encodeURIComponent(userId) + '&resendInviteSuccess=1'
    )
  }

  return res.redirect('sla-view-users')
}

// Resend invite (Invited only) — GET for summary-card action; POST/JSON for Manage users
router.get('/sla-resend-invite', handleSlaResendInvite)
router.post('/sla-resend-invite', handleSlaResendInvite)

// Reinstate removed user — confirm page then POST
router.get('/sla-reinstate-user', function (req, res) {
  const userId = typeof req.query.userId === 'string' ? req.query.userId : ''
  const reinstateUser = findSlaUser(req, res, userId)

  if (!reinstateUser || reinstateUser.status !== 'Removed') {
    return res.redirect('sla-view-users')
  }

  if (!req.session.data) {
    req.session.data = {}
  }
  delete req.session.data.slaReinstateReason
  delete req.session.data.slaReinstateDeclaration

  return res.render('webcaf/2-0/complete/sla-reinstate-user', {
    reinstateUser,
    backHref: 'sla-user-details?userId=' + encodeURIComponent(reinstateUser.id)
  })
})

router.post('/sla-reinstate-user', function (req, res) {
  const data = req.session.data || {}
  const userId = typeof data.userId === 'string'
    ? data.userId
    : (typeof req.body.userId === 'string' ? req.body.userId : '')

  ensureSlaUsersMutable(req, res)
  const slaUser = findSlaUser(req, res, userId)

  if (data) {
    delete data.slaReinstateReason
    delete data.slaReinstateDeclaration
    delete data.userId
  }

  if (!slaUser || slaUser.status !== 'Removed') {
    return res.redirect('sla-view-users')
  }

  slaUser.status = 'Active'
  slaUser.statusMeta = {
    by: getSlaActorName(res),
    at: formatSlaLongDate(new Date()),
    kind: 'reinstated'
  }
  slaUser.lastLoggedIn = formatSlaTodayAt(new Date())
  delete slaUser.removeReason
  delete slaUser.removeReasonOther
  delete slaUser.removeReasonLabel

  return res.redirect(
    'sla-user-details?userId=' + encodeURIComponent(userId) + '&reinstateSuccess=1'
  )
})

const SLA_PORTFOLIO_GROUP_LABELS = {
  p1: 'Tax portfolio',
  p2: 'Customs and borders'
}

// Same system groupings as create/add portfolio pages (and mock portfolios).
const SLA_PORTFOLIO_GROUP_SYSTEMS = {
  p1: [
    'MTD Signup system',
    'MTD Chocs system',
    'MTD Agent Services',
    'ITSA',
    'Corporation Tax'
  ],
  p2: [
    'Reg 4 VAT'
  ]
}

function getSlaPortfolios (req, res) {
  return (res.locals.mock && res.locals.mock.sla && res.locals.mock.sla.portfolios) || []
}

function normaliseSlaUserPortfolioGroups (value) {
  if (Array.isArray(value)) {
    return value.filter(Boolean)
  }
  if (typeof value === 'string' && value) {
    return [value]
  }
  return []
}

function getSlaPortfolioSystems (portfolioId, portfolios) {
  // Prefer live portfolio.systems so Manage can add/remove systems in-session.
  const match = (portfolios || []).find(function (portfolio) {
    return portfolio.id === portfolioId
  })
  if (match && Array.isArray(match.systems)) {
    return match.systems.slice()
  }
  const fromMap = SLA_PORTFOLIO_GROUP_SYSTEMS[portfolioId]
  return fromMap ? fromMap.slice() : []
}

function getSlaAvailableSystems (req, res) {
  const fromMock = (res.locals.mock && res.locals.mock.sla && res.locals.mock.sla.systems) || []
  if (fromMock.length) {
    return fromMock.slice()
  }
  // Same names as create-portfolio fieldset / mock seed.
  return [
    'MTD Signup system',
    'MTD Chocs system',
    'MTD Agent Services',
    'ITSA',
    'Reg 4 VAT',
    'Corporation Tax',
    'Companies House Fraud Platform'
  ]
}

function inferSlaPortfolioGroupIdsFromSystems (systems, portfolios) {
  const userSystems = normaliseSlaUserPortfolioGroups(systems)
  if (!userSystems.length) {
    return []
  }
  const portfolioIds = Object.keys(SLA_PORTFOLIO_GROUP_LABELS)
  return portfolioIds.filter(function (portfolioId) {
    const groupSystems = getSlaPortfolioSystems(portfolioId, portfolios)
    return groupSystems.some(function (systemName) {
      return userSystems.indexOf(systemName) !== -1
    })
  })
}

function getSlaUserPortfolioGroupIds (req, res, slaUser) {
  if (!slaUser) return []
  // Explicit Change-flow save wins (including cleared [])
  if (Array.isArray(slaUser.portfolioGroups)) {
    return slaUser.portfolioGroups.slice()
  }

  const portfolios = getSlaPortfolios(req, res)
  const fromMembership = portfolios
    .filter(function (portfolio) {
      return (portfolio.userIds || []).indexOf(slaUser.id) !== -1
    })
    .map(function (portfolio) {
      return portfolio.id
    })
  const fromSystems = inferSlaPortfolioGroupIdsFromSystems(slaUser.systems, portfolios)

  const merged = []
  fromMembership.concat(fromSystems).forEach(function (id) {
    if (merged.indexOf(id) === -1) {
      merged.push(id)
    }
  })
  return merged
}

function formatSlaPortfolioGroupIds (groupIds, emptyLabel) {
  const labels = normaliseSlaUserPortfolioGroups(groupIds).map(function (id) {
    return SLA_PORTFOLIO_GROUP_LABELS[id] || id
  })
  return labels.length ? labels.join(', ') : (emptyLabel || 'None')
}

function formatSlaPortfolioGroupsHtml (groupIds) {
  const labels = normaliseSlaUserPortfolioGroups(groupIds).map(function (id) {
    return SLA_PORTFOLIO_GROUP_LABELS[id] || id
  })
  if (!labels.length) {
    return 'None'
  }
  if (labels.length === 1) {
    return labels[0]
  }
  return '<ul class="govuk-list govuk-list--bullet govuk-!-margin-bottom-0">' +
    labels.map(function (label) {
      return '<li>' + label + '</li>'
    }).join('') +
    '</ul>'
}

function formatSlaUserPortfolioGroupsDisplay (req, res, slaUser) {
  return formatSlaPortfolioGroupIds(getSlaUserPortfolioGroupIds(req, res, slaUser))
}

function formatSlaUserPortfolioGroupsHtml (req, res, slaUser) {
  return formatSlaPortfolioGroupsHtml(getSlaUserPortfolioGroupIds(req, res, slaUser))
}

function escapeSlaHtml (value) {
  return String(value == null ? '' : value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

// Entries for Manage users "Portfolios and systems" column.
// Prefer portfolio groups with system counts + systems from the group map;
// fall back to unmatched system names (no invented portfolio / fake count).
function getSlaUserPortfoliosAndSystemsEntries (req, res, slaUser) {
  const portfolios = getSlaPortfolios(req, res)
  const groupIds = getSlaUserPortfolioGroupIds(req, res, slaUser)
  const userSystems = normaliseSlaUserPortfolioGroups(slaUser && slaUser.systems)
  const entries = []

  if (groupIds.length) {
    groupIds.forEach(function (id) {
      const label = SLA_PORTFOLIO_GROUP_LABELS[id] || id
      // Same systems list used elsewhere for this portfolio (map / mock).
      const systems = getSlaPortfolioSystems(id, portfolios)
      entries.push({
        title: label + ' (' + systems.length + ')',
        systemsText: systems.length ? systems.join(', ') : ''
      })
    })
    return entries
  }

  if (userSystems.length) {
    return userSystems.map(function (systemName) {
      return {
        title: systemName,
        systemsText: ''
      }
    })
  }
  return []
}

function formatSlaUserPortfoliosAndSystemsSortValue (req, res, slaUser) {
  const entries = getSlaUserPortfoliosAndSystemsEntries(req, res, slaUser)
  if (!entries.length) {
    return 'None'
  }
  return entries.map(function (entry) {
    return entry.systemsText
      ? (entry.title + ' ' + entry.systemsText)
      : entry.title
  }).join(', ')
}

function formatSlaUserPortfoliosAndSystemsHtml (req, res, slaUser) {
  const entries = getSlaUserPortfoliosAndSystemsEntries(req, res, slaUser)
  if (!entries.length) {
    return '<p class="govuk-body-s govuk-!-margin-bottom-0">None</p>'
  }
  return entries.map(function (entry, index) {
    const blockMargin = index === 0 ? '' : ' govuk-!-margin-top-2'
    let html = '<p class="govuk-body-s govuk-!-margin-bottom-0' + blockMargin + '">' +
      escapeSlaHtml(entry.title) +
      '</p>'
    if (entry.systemsText) {
      html += '<p class="govuk-body-s govuk-!-margin-bottom-0 govuk-!-margin-top-1 app-sla-users-table__systems">' +
        escapeSlaHtml(entry.systemsText) +
        '</p>'
    }
    return html
  }).join('')
}

function applySlaUserPortfolioFormData (data, groupIds) {
  data.slaUserPortfolioGroups = normaliseSlaUserPortfolioGroups(groupIds)
}

function clearSlaUserPortfolioFormData (data) {
  if (!data) return
  delete data.userId
  delete data.slaUserPortfolioGroups
  delete data.slaUserPortfolioDeclaration
}

function updateSlaUserPortfolioGroups (req, res, userId, groups) {
  ensureSlaUsersMutable(req, res)
  const slaUser = findSlaUser(req, res, userId)
  if (!slaUser) {
    return null
  }
  slaUser.portfolioGroups = normaliseSlaUserPortfolioGroups(groups)
  return slaUser
}

function selectedSlaPortfolioUserIds (data) {
  const selected = data && data.slaPortfolioUsers
  if (!selected) return []
  if (typeof selected === 'string') return [selected]
  if (Array.isArray(selected)) return selected
  return []
}

function buildSlaPortfolioUserCheckboxItems (req, res) {
  const selectedIds = selectedSlaPortfolioUserIds(req.session.data || {})
  return getSlaUsers(req, res).map(function (user) {
    return {
      value: user.id,
      text: user.name + ' (' + user.role + ')',
      hint: { text: user.email },
      checked: selectedIds.indexOf(user.id) !== -1
    }
  })
}

function selectedSlaManagePortfolioUserIds (data) {
  const selected = data && data.slaManagePortfolioUsers
  if (!selected) return []
  if (typeof selected === 'string') return [selected]
  if (Array.isArray(selected)) return selected
  return []
}

function selectedSlaManagePortfolioSystemNames (data) {
  const selected = data && data.slaManagePortfolioSystems
  if (!selected) return []
  if (typeof selected === 'string') return [selected]
  if (Array.isArray(selected)) return selected.filter(Boolean)
  return []
}

function getSlaPortfolioName (portfolioId) {
  return SLA_PORTFOLIO_GROUP_LABELS[portfolioId] || portfolioId || 'Portfolio group'
}

function getSlaPortfolioMemberUsers (req, res, portfolioId) {
  if (!portfolioId || !SLA_PORTFOLIO_GROUP_LABELS[portfolioId]) {
    return []
  }
  return getSlaUsers(req, res).filter(function (user) {
    if (user.status === 'Removed') {
      return false
    }
    return getSlaUserPortfolioGroupIds(req, res, user).indexOf(portfolioId) !== -1
  })
}

function clearSlaManagePortfolioFormData (data) {
  if (!data) return
  delete data.slaManagePortfolioId
  delete data.slaManagePortfolioUsers
  delete data.slaManagePortfolioSystems
  delete data.slaManagePortfolioUsersDeclaration
  delete data.slaManagePortfolioBaselineUserIds
  delete data.slaManagePortfolioBaselineSystems
}

function buildSlaManagePortfolioSystemCheckboxItems (req, res, selectedSystems) {
  const selected = Array.isArray(selectedSystems) ? selectedSystems : []
  return getSlaAvailableSystems(req, res).map(function (systemName) {
    return {
      value: systemName,
      text: systemName,
      checked: selected.indexOf(systemName) !== -1
    }
  })
}

// All allow-list users (not Removed); current members pre-checked so Manage can add and remove.
function buildSlaManagePortfolioMemberCheckboxItems (req, res, portfolioId, selectedIds) {
  const selected = Array.isArray(selectedIds) ? selectedIds : []
  return getSlaUsers(req, res)
    .filter(function (user) {
      return user.status !== 'Removed'
    })
    .map(function (user) {
      return {
        value: user.id,
        text: user.name + ' (' + user.role + ')',
        hint: { text: user.email },
        checked: selected.indexOf(user.id) !== -1
      }
    })
}

function formatSlaUserNamesByIds (req, res, userIds, emptyLabel) {
  const usersById = {}
  getSlaUsers(req, res).forEach(function (user) {
    usersById[user.id] = user
  })
  const names = (userIds || []).map(function (id) {
    return usersById[id] ? usersById[id].name : id
  }).filter(Boolean)
  return names.length ? names.join(', ') : (emptyLabel || 'None')
}

function formatSlaSystemNames (systemNames, emptyLabel) {
  const names = (systemNames || []).filter(Boolean)
  return names.length ? names.join(', ') : (emptyLabel || 'None')
}

function applySlaManagePortfolioSystems (req, res, portfolioId, keepSystems) {
  const systems = Array.isArray(keepSystems) ? keepSystems.filter(Boolean) : []
  const portfolios = getSlaPortfolios(req, res)
  const portfolio = portfolios.find(function (item) {
    return item.id === portfolioId
  })
  if (portfolio) {
    portfolio.systems = systems.slice()
  }
}

function applySlaManagePortfolioMembership (req, res, portfolioId, keepUserIds, baselineUserIds) {
  ensureSlaUsersMutable(req, res)
  const keepIds = Array.isArray(keepUserIds) ? keepUserIds : []
  const baseline = Array.isArray(baselineUserIds) ? baselineUserIds : []
  const affectedIds = {}

  baseline.concat(keepIds).forEach(function (id) {
    affectedIds[id] = true
  })

  Object.keys(affectedIds).forEach(function (userId) {
    const slaUser = findSlaUser(req, res, userId)
    if (!slaUser) return

    const currentGroups = getSlaUserPortfolioGroupIds(req, res, slaUser)
    const withoutPortfolio = currentGroups.filter(function (id) {
      return id !== portfolioId
    })

    if (keepIds.indexOf(userId) !== -1) {
      if (withoutPortfolio.indexOf(portfolioId) === -1) {
        withoutPortfolio.push(portfolioId)
      }
      slaUser.portfolioGroups = withoutPortfolio
    } else {
      slaUser.portfolioGroups = withoutPortfolio
    }
  })

  const portfolios = getSlaPortfolios(req, res)
  const portfolio = portfolios.find(function (item) {
    return item.id === portfolioId
  })
  if (portfolio) {
    portfolio.userIds = keepIds.slice()
  }
}

// GA lead — Change portfolio groups for a user (from user details)
router.get('/sla-change-user-portfolio', function (req, res) {
  const userId = typeof req.query.userId === 'string' ? req.query.userId : ''
  const slaUser = findSlaUser(req, res, userId)

  if (!slaUser) {
    return res.redirect('sla-view-users')
  }

  if (slaUser.status === 'Removed') {
    return res.redirect('sla-user-details?userId=' + encodeURIComponent(slaUser.id))
  }

  if (!req.session.data) {
    req.session.data = {}
  }
  if (!res.locals.data) {
    res.locals.data = {}
  }

  const referer = req.get('Referer') || ''
  const returningFromCheck = referer.indexOf('sla-change-user-portfolio-check') !== -1
  if (!returningFromCheck) {
    clearSlaUserPortfolioFormData(req.session.data)
    req.session.data.userId = slaUser.id
    applySlaUserPortfolioFormData(req.session.data, getSlaUserPortfolioGroupIds(req, res, slaUser))
  } else {
    req.session.data.userId = slaUser.id
  }
  res.locals.data.userId = req.session.data.userId
  res.locals.data.slaUserPortfolioGroups = req.session.data.slaUserPortfolioGroups

  return res.render('webcaf/2-0/complete/sla-change-user-portfolio', {
    slaUser
  })
})

router.get('/sla-change-user-portfolio-check', function (req, res) {
  const data = req.session.data || {}
  const userId = typeof data.userId === 'string' ? data.userId : ''
  const slaUser = findSlaUser(req, res, userId)

  if (!slaUser) {
    return res.redirect('sla-view-users')
  }

  return res.render('webcaf/2-0/complete/sla-change-user-portfolio-check', {
    slaUser,
    groupsDisplay: formatSlaPortfolioGroupIds(data.slaUserPortfolioGroups, 'None selected')
  })
})

router.post('/sla-change-user-portfolio-check', function (req, res) {
  const data = req.session.data || {}
  const userId = typeof data.userId === 'string' ? data.userId : ''
  const slaUser = findSlaUser(req, res, userId)

  if (!slaUser) {
    return res.redirect('sla-view-users')
  }

  return res.render('webcaf/2-0/complete/sla-change-user-portfolio-check', {
    slaUser,
    groupsDisplay: formatSlaPortfolioGroupIds(data.slaUserPortfolioGroups, 'None selected')
  })
})

router.post('/sla-change-user-portfolio-confirm', function (req, res) {
  const data = req.session.data || {}
  const userId = typeof data.userId === 'string' ? data.userId : ''

  if (!userId || !findSlaUser(req, res, userId)) {
    return res.redirect('sla-view-users')
  }

  updateSlaUserPortfolioGroups(req, res, userId, data.slaUserPortfolioGroups)
  clearSlaUserPortfolioFormData(data)
  return res.redirect(
    'sla-user-details?userId=' + encodeURIComponent(userId) + '&portfolioGroupsUpdated=1'
  )
})

// GA lead — Add users to a portfolio group (per portfolio, from Manage portfolio)
router.get('/sla-add-users-to-portfolio', function (req, res) {
  if (!req.session.data) {
    req.session.data = {}
  }
  const data = req.session.data
  const referer = req.get('Referer') || ''
  const returningFromCheck = referer.indexOf('sla-add-users-to-portfolio-check') !== -1

  if (!returningFromCheck) {
    delete data.slaPortfolioFromUserId
  }

  const queryPortfolioId = typeof req.query.portfolioId === 'string' ? req.query.portfolioId : ''
  const portfolioId = (queryPortfolioId && SLA_PORTFOLIO_GROUP_LABELS[queryPortfolioId])
    ? queryPortfolioId
    : ((data.slaPortfolioGroup && SLA_PORTFOLIO_GROUP_LABELS[data.slaPortfolioGroup])
      ? data.slaPortfolioGroup
      : '')

  if (!portfolioId) {
    return res.redirect('manage-portfolio')
  }

  data.slaPortfolioGroup = portfolioId

  return res.render('webcaf/2-0/complete/sla-add-users-to-portfolio', {
    portfolioId: portfolioId,
    portfolioName: getSlaPortfolioName(portfolioId),
    portfolioSystems: getSlaPortfolioSystems(portfolioId, getSlaPortfolios(req, res)),
    portfolioUserItems: buildSlaPortfolioUserCheckboxItems(req, res),
    fromUserId: ''
  })
})

router.get('/sla-add-users-to-portfolio-check', function (req, res) {
  const data = req.session.data || {}
  const portfolioId = (data.slaPortfolioGroup && SLA_PORTFOLIO_GROUP_LABELS[data.slaPortfolioGroup])
    ? data.slaPortfolioGroup
    : ''

  if (!portfolioId) {
    return res.redirect('manage-portfolio')
  }

  const selectedIds = selectedSlaPortfolioUserIds(data)
  const usersById = {}
  getSlaUsers(req, res).forEach(function (user) {
    usersById[user.id] = user
  })

  const names = selectedIds.map(function (id) {
    return usersById[id] ? usersById[id].name : id
  }).filter(Boolean)

  return res.render('webcaf/2-0/complete/sla-add-users-to-portfolio-check', {
    portfolioId: portfolioId,
    portfolioName: getSlaPortfolioName(portfolioId),
    usersDisplay: names.length ? names.join(', ') : 'None selected',
    fromUserId: '',
    addUsersHref: 'sla-add-users-to-portfolio?portfolioId=' + encodeURIComponent(portfolioId)
  })
})

router.post('/sla-add-users-to-portfolio-check', function (req, res) {
  if (!req.session.data) {
    req.session.data = {}
  }
  const data = req.session.data
  const bodyPortfolioId = typeof req.body.slaPortfolioGroup === 'string'
    ? req.body.slaPortfolioGroup
    : ''
  if (bodyPortfolioId && SLA_PORTFOLIO_GROUP_LABELS[bodyPortfolioId]) {
    data.slaPortfolioGroup = bodyPortfolioId
  }
  return res.redirect('sla-add-users-to-portfolio-check')
})

router.get('/sla-add-users-to-portfolio-confirm', function (req, res) {
  const data = req.session.data || {}
  const queryPortfolioId = typeof req.query.portfolioId === 'string' ? req.query.portfolioId : ''
  const portfolioId = (queryPortfolioId && SLA_PORTFOLIO_GROUP_LABELS[queryPortfolioId])
    ? queryPortfolioId
    : ((data.slaPortfolioGroup && SLA_PORTFOLIO_GROUP_LABELS[data.slaPortfolioGroup])
      ? data.slaPortfolioGroup
      : '')

  if (!portfolioId) {
    return res.redirect('manage-portfolio')
  }

  return res.render('webcaf/2-0/complete/sla-add-users-to-portfolio-confirm', {
    portfolioId: portfolioId,
    portfolioName: getSlaPortfolioName(portfolioId),
    fromUserId: ''
  })
})

router.post('/sla-add-users-to-portfolio-confirm', function (req, res) {
  if (!req.session.data) {
    req.session.data = {}
  }
  const data = req.session.data
  const portfolioId = (data.slaPortfolioGroup && SLA_PORTFOLIO_GROUP_LABELS[data.slaPortfolioGroup])
    ? data.slaPortfolioGroup
    : ''

  if (!portfolioId) {
    return res.redirect('manage-portfolio')
  }

  return res.redirect(
    'sla-add-users-to-portfolio-confirm?portfolioId=' + encodeURIComponent(portfolioId)
  )
})

// GA lead — Manage systems and users in a portfolio group (from Manage portfolio)
router.get('/sla-manage-portfolio-users', function (req, res) {
  if (!req.session.data) {
    req.session.data = {}
  }
  const data = req.session.data
  const referer = req.get('Referer') || ''
  const returningFromCheck = referer.indexOf('sla-manage-portfolio-users-check') !== -1

  const queryPortfolioId = typeof req.query.portfolioId === 'string' ? req.query.portfolioId : ''
  const portfolioId = (queryPortfolioId && SLA_PORTFOLIO_GROUP_LABELS[queryPortfolioId])
    ? queryPortfolioId
    : ((data.slaManagePortfolioId && SLA_PORTFOLIO_GROUP_LABELS[data.slaManagePortfolioId])
      ? data.slaManagePortfolioId
      : '')

  if (!portfolioId) {
    return res.redirect('manage-portfolio')
  }

  data.slaManagePortfolioId = portfolioId

  const members = getSlaPortfolioMemberUsers(req, res, portfolioId)
  const memberIds = members.map(function (user) {
    return user.id
  })
  const currentSystems = getSlaPortfolioSystems(portfolioId, getSlaPortfolios(req, res))

  if (!returningFromCheck) {
    data.slaManagePortfolioUsers = memberIds.slice()
    data.slaManagePortfolioBaselineUserIds = memberIds.slice()
    data.slaManagePortfolioSystems = currentSystems.slice()
    data.slaManagePortfolioBaselineSystems = currentSystems.slice()
    delete data.slaManagePortfolioUsersDeclaration
  } else {
    if (!Array.isArray(data.slaManagePortfolioBaselineUserIds)) {
      data.slaManagePortfolioBaselineUserIds = memberIds.slice()
    }
    if (!Array.isArray(data.slaManagePortfolioBaselineSystems)) {
      data.slaManagePortfolioBaselineSystems = currentSystems.slice()
    }
  }

  return res.render('webcaf/2-0/complete/sla-manage-portfolio-users', {
    portfolioId: portfolioId,
    portfolioName: getSlaPortfolioName(portfolioId),
    portfolioSystemItems: buildSlaManagePortfolioSystemCheckboxItems(
      req,
      res,
      selectedSlaManagePortfolioSystemNames(data)
    ),
    memberUserItems: buildSlaManagePortfolioMemberCheckboxItems(
      req,
      res,
      portfolioId,
      selectedSlaManagePortfolioUserIds(data)
    )
  })
})

router.get('/sla-manage-portfolio-users-check', function (req, res) {
  const data = req.session.data || {}
  const portfolioId = (data.slaManagePortfolioId && SLA_PORTFOLIO_GROUP_LABELS[data.slaManagePortfolioId])
    ? data.slaManagePortfolioId
    : ''

  if (!portfolioId) {
    return res.redirect('manage-portfolio')
  }

  const keepIds = selectedSlaManagePortfolioUserIds(data)
  const baselineIds = Array.isArray(data.slaManagePortfolioBaselineUserIds)
    ? data.slaManagePortfolioBaselineUserIds
    : getSlaPortfolioMemberUsers(req, res, portfolioId).map(function (user) {
      return user.id
    })
  const addIds = keepIds.filter(function (id) {
    return baselineIds.indexOf(id) === -1
  })
  const removeIds = baselineIds.filter(function (id) {
    return keepIds.indexOf(id) === -1
  })

  const keepSystems = selectedSlaManagePortfolioSystemNames(data)
  const baselineSystems = Array.isArray(data.slaManagePortfolioBaselineSystems)
    ? data.slaManagePortfolioBaselineSystems
    : getSlaPortfolioSystems(portfolioId, getSlaPortfolios(req, res))
  const addSystems = keepSystems.filter(function (name) {
    return baselineSystems.indexOf(name) === -1
  })
  const removeSystems = baselineSystems.filter(function (name) {
    return keepSystems.indexOf(name) === -1
  })

  return res.render('webcaf/2-0/complete/sla-manage-portfolio-users-check', {
    portfolioId: portfolioId,
    portfolioName: getSlaPortfolioName(portfolioId),
    systemsDisplay: formatSlaSystemNames(keepSystems, 'None'),
    addSystemsDisplay: formatSlaSystemNames(addSystems, 'None'),
    removeSystemsDisplay: formatSlaSystemNames(removeSystems, 'None'),
    keepUsersDisplay: formatSlaUserNamesByIds(req, res, keepIds, 'None'),
    addUsersDisplay: formatSlaUserNamesByIds(req, res, addIds, 'None'),
    removeUsersDisplay: formatSlaUserNamesByIds(req, res, removeIds, 'None')
  })
})

router.post('/sla-manage-portfolio-users-check', function (req, res) {
  if (!req.session.data) {
    req.session.data = {}
  }
  const data = req.session.data
  const bodyPortfolioId = typeof req.body.slaManagePortfolioId === 'string'
    ? req.body.slaManagePortfolioId
    : ''
  if (bodyPortfolioId && SLA_PORTFOLIO_GROUP_LABELS[bodyPortfolioId]) {
    data.slaManagePortfolioId = bodyPortfolioId
  }
  // Empty checkbox groups omit the field; treat as cleared selection.
  if (!Object.prototype.hasOwnProperty.call(req.body, 'slaManagePortfolioSystems')) {
    data.slaManagePortfolioSystems = []
  }
  if (!Object.prototype.hasOwnProperty.call(req.body, 'slaManagePortfolioUsers')) {
    data.slaManagePortfolioUsers = []
  }
  return res.redirect('sla-manage-portfolio-users-check')
})

router.get('/sla-manage-portfolio-users-confirm', function (req, res) {
  const data = req.session.data || {}
  const queryPortfolioId = typeof req.query.portfolioId === 'string' ? req.query.portfolioId : ''
  const portfolioId = (queryPortfolioId && SLA_PORTFOLIO_GROUP_LABELS[queryPortfolioId])
    ? queryPortfolioId
    : ((data.slaManagePortfolioId && SLA_PORTFOLIO_GROUP_LABELS[data.slaManagePortfolioId])
      ? data.slaManagePortfolioId
      : '')

  if (!portfolioId) {
    return res.redirect('manage-portfolio')
  }

  return res.render('webcaf/2-0/complete/sla-manage-portfolio-users-confirm', {
    portfolioName: getSlaPortfolioName(portfolioId)
  })
})

router.post('/sla-manage-portfolio-users-confirm', function (req, res) {
  if (!req.session.data) {
    req.session.data = {}
  }
  const data = req.session.data
  const portfolioId = (data.slaManagePortfolioId && SLA_PORTFOLIO_GROUP_LABELS[data.slaManagePortfolioId])
    ? data.slaManagePortfolioId
    : ''

  if (!portfolioId) {
    return res.redirect('manage-portfolio')
  }

  const keepIds = selectedSlaManagePortfolioUserIds(data)
  const baselineIds = Array.isArray(data.slaManagePortfolioBaselineUserIds)
    ? data.slaManagePortfolioBaselineUserIds
    : getSlaPortfolioMemberUsers(req, res, portfolioId).map(function (user) {
      return user.id
    })
  const keepSystems = selectedSlaManagePortfolioSystemNames(data)

  applySlaManagePortfolioSystems(req, res, portfolioId, keepSystems)
  applySlaManagePortfolioMembership(req, res, portfolioId, keepIds, baselineIds)
  clearSlaManagePortfolioFormData(data)

  return res.redirect('sla-manage-portfolio-users-confirm?portfolioId=' + encodeURIComponent(portfolioId))
})

//End of Routes.js
module.exports = router

  