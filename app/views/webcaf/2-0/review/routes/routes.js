//
// For guidance on how to create routes see:
// https://prototype-kit.service.gov.uk/docs/create-routes
//
//var NotifyClient = require('notifications-node-client').NotifyClient,
//    notify = new NotifyClient(process.env.NOTIFYAPIKEY);


    
const govukPrototypeKit = require('govuk-prototype-kit')
const router = govukPrototypeKit.requests.setupRouter()

//Dinamically render report version history
router.get('/webcaf/2-0/review/report-history', function(req, res) {
  const reportVersions = [
    {
      version: "2 (current)",
      ref: "IARR-2024-0002",
      date: "29 November 2024",
      author: "Alex Smith",
      status: "Current"
    },
    {
      version: "1",
      ref: "IARR-2024-0001",
      date: "15 November 2024",
      author: "Alex Smith",
      status: "Superseded"
    }
  ];

  const rows = reportVersions.map(v => {
    return [
      { text: v.version },
      { text: v.ref },
      { text: v.date },
      { text: v.author },
      { html: v.status === "Current"
          ? "<strong class='govuk-tag govuk-tag--green'>Current</strong>"
          : "<strong class='govuk-tag govuk-tag--grey'>Superseded</strong>"
        },
      { html:
          `<a class='govuk-link' href='/webcaf/2-0/review/report/${v.ref}'>View</a><br>
           <a class='govuk-link' href='/webcaf/2-0/review/report/${v.ref}/download-pdf'>Download PDF</a>`
      }
    ];
  });

  res.render('report-history2', { rows });
});

//Show reopening logic
router.get('/webcaf/2-0/review/draft-review', function (req, res) {

  const reopened = req.query.reopened === 'true';

  // Mock version or fetch real version
  const latestVersion = 3;

  res.render('webcaf/2-0/review/draft-review', {
    reopened,
    latestVersion
  });
});


 
function firstPostedValue (value) {
  if (Array.isArray(value)) {
    return value.length ? value[0] : ''
  }
  return value
}

function postedList (value) {
  if (value == null || value === '' || value === '_unchecked') {
    return []
  }
  const list = Array.isArray(value) ? value : [value]
  return list.filter(function (item) {
    return item && item !== '_unchecked'
  })
}

function hasPostedText (item) {
  const details = Array.isArray(item.details) ? item.details : []
  return String(item.risk || '').trim() || details.some(function (detail) {
    return String(detail || '').trim()
  })
}

function mapPostedA3aItem (item) {
  const details = Array.isArray(item.details) && item.details.length
    ? item.details.map(function (detail) {
      return detail && typeof detail === 'object' ? (detail.detail || detail.text || '') : (detail || '')
    })
    : [item.detail || '']
  return {
    risk: item.risk || item.title || '',
    details: details,
    igps: Array.isArray(item.igps) ? item.igps : []
  }
}

function parsePostedA3aRisks (data, options) {
  const sessionData = data || {}
  const includeEmpty = options && options.includeEmpty

  if (typeof sessionData['a3a-risks'] === 'string' && sessionData['a3a-risks'].trim()) {
    try {
      const parsed = JSON.parse(sessionData['a3a-risks'])
      if (Array.isArray(parsed) && parsed.length) {
        const mapped = parsed.map(mapPostedA3aItem)
        return includeEmpty ? mapped : mapped.filter(hasPostedText)
      }
    } catch (err) {
      // Fall through to indexed field names from the rec form POST.
    }
  }

  const indexes = []
  Object.keys(sessionData).forEach(function (key) {
    const riskMatch = /^risk-(\d+)$/.exec(key)
    const recMatch = /^rec-(\d+)-(\d+)$/.exec(key)
    const igpMatch = /^igp-(\d+)$/.exec(key)
    const index = riskMatch
      ? Number(riskMatch[1])
      : recMatch
        ? Number(recMatch[1])
        : igpMatch
          ? Number(igpMatch[1])
          : null
    if (index !== null && indexes.indexOf(index) === -1) {
      indexes.push(index)
    }
  })
  indexes.sort(function (a, b) { return a - b })

  return indexes.map(function (index) {
    const detailIndexes = []
    Object.keys(sessionData).forEach(function (key) {
      const match = new RegExp('^rec-' + index + '-(\\d+)$').exec(key)
      if (match) {
        detailIndexes.push(Number(match[1]))
      }
    })
    detailIndexes.sort(function (a, b) { return a - b })
    const details = detailIndexes.length
      ? detailIndexes.map(function (detailIndex) {
        return String(firstPostedValue(sessionData['rec-' + index + '-' + detailIndex]) || '')
      })
      : ['']
    return {
      risk: String(firstPostedValue(sessionData['risk-' + index]) || ''),
      details: details,
      igps: postedList(sessionData['igp-' + index])
    }
  }).filter(function (item) {
    return includeEmpty || hasPostedText(item)
  })
}

function postedRisks (req, options) {
  return parsePostedA3aRisks(req.session && req.session.data, options)
}

function postedRisksJson (req, options) {
  return JSON.stringify(postedRisks(req, options)).replace(/</g, '\\u003c')
}

function wantsCaf1025 (req) {
  return req.query && Object.prototype.hasOwnProperty.call(req.query, 'v2')
}

// CAF-1025 is the same A3.a page as CAF-1321, with IGP statement checkboxes.
router.get('/task/recommendations/recommendation-a3-a-v2', function (req, res) {
  res.render('webcaf/2-0/review/task/recommendations/recommendation-a3-a', { cafVersion: 'v2' })
})

router.get('/task/recommendations/reorder-a3-a', function (req, res) {
  const includeEmpty = { includeEmpty: true }
  res.render('webcaf/2-0/review/task/recommendations/reorder-a3-a', {
    cafVersion: wantsCaf1025(req) ? 'v2' : undefined,
    postedRisks: postedRisks(req, includeEmpty),
    postedRisksJson: postedRisksJson(req, includeEmpty)
  })
})

router.get('/task/recommendations/reorder-a3-a-v2', function (req, res) {
  const includeEmpty = { includeEmpty: true }
  res.render('webcaf/2-0/review/task/recommendations/reorder-a3-a', {
    cafVersion: 'v2',
    postedRisks: postedRisks(req, includeEmpty),
    postedRisksJson: postedRisksJson(req, includeEmpty)
  })
})

router.get('/task/recommendations/check-a3-a', function (req, res) {
  res.render('webcaf/2-0/review/task/recommendations/check-a3-a', {
    postedRisksJson: postedRisksJson(req)
  })
})

router.get('/task/recommendations/check-a3-a-v2', function (req, res) {
  res.redirect('/webcaf/2-0/review/task/recommendations/check-a3-a?v2')
})

module.exports = router

  