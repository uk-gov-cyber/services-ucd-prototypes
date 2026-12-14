'use strict'

const SUMMARY_REQUIRED_MSG = 'This field is required.'

const ADD_SYSTEM_FIELDS = [
  {
    name: 'govsysmanual',
    summaryLabel: 'System name',
    href: '#system-name',
    fieldMessage: 'You must add a new system name'
  },
  {
    name: 'systype',
    summaryLabel: 'System description',
    href: '#system-description',
    fieldMessage: 'You must select a system description'
  },
  {
    name: 'govassureYear',
    summaryLabel: 'Previous GovAssure self-assessments',
    href: '#system-last-assessed',
    fieldMessage: 'You must select one option'
  },
  {
    name: 'sysowner',
    summaryLabel: 'System ownership',
    href: '#system-owner',
    fieldMessage: 'You must select a system owner'
  },
  {
    name: 'hosting',
    summaryLabel: 'System hosting and connectivity',
    href: '#system-hosting',
    fieldMessage: 'You must select one option'
  },
  {
    name: 'corporateServices',
    summaryLabel: 'Corporate services',
    href: '#system-corporate-services',
    fieldMessage: 'You must select all that apply',
    isArray: true
  }
]

function trimField (body, name) {
  const value = body[name]
  return typeof value === 'string' ? value.trim() : ''
}

function fieldIsEmpty (body, field) {
  if (field.isArray) {
    return toArrayValue(body.corporateServices).length === 0
  }
  return !trimField(body, field.name)
}

function validateAddSystem (body) {
  const errors = {}
  const errorList = []

  for (const field of ADD_SYSTEM_FIELDS) {
    if (fieldIsEmpty(body, field)) {
      errors[field.name] = { text: field.fieldMessage }
      errorList.push({
        text: `${field.summaryLabel}: ${SUMMARY_REQUIRED_MSG}`,
        href: field.href
      })
    }
  }

  return { errors, errorList, valid: errorList.length === 0 }
}

const ADD_SYSTEM_MOCK_DEFAULTS = {
  govsysmanual: 'Corporate support and IT services platform',
  systype: 'It provides core infrastructure essential for other critical systems to function',
  govassureYear: 'No, it has not been assessed before',
  sysowner: 'The organisation being assessed',
  hosting: 'Cloud hosted',
  corporateServices: [
    'Email and communication',
    'Office productivity',
    'Help desk / IT support'
  ]
}

const CORPORATE_SERVICE_LABELS = {
  finance: 'Finance and accounting'
}

function toArrayValue (value) {
  if (Array.isArray(value)) {
    return value.filter(item => item && String(item).trim() !== '')
  }
  if (typeof value === 'string' && value.trim() !== '') {
    return [value.trim()]
  }
  return []
}

function corporateServiceLabel (value) {
  return CORPORATE_SERVICE_LABELS[value] || value
}

function formatCorporateServices (value) {
  const items = toArrayValue(value).map(corporateServiceLabel)
  if (!items.length) {
    return ''
  }
  return items.join('<br>')
}

function pickString (data, name, fallback) {
  const value = data?.[name]
  if (typeof value === 'string' && value.trim() !== '') {
    return value.trim()
  }
  return fallback
}

function pickCorporateServices (data, fallback) {
  const items = toArrayValue(data?.corporateServices)
  return items.length ? items : fallback
}

function getAddSystemSummary (data, mockOverrides = {}) {
  const defaults = { ...ADD_SYSTEM_MOCK_DEFAULTS, ...mockOverrides }
  const corporateServices = pickCorporateServices(data, defaults.corporateServices)

  return {
    govsysmanual: pickString(data, 'govsysmanual', defaults.govsysmanual),
    systype: pickString(data, 'systype', defaults.systype),
    govassureYear: pickString(data, 'govassureYear', defaults.govassureYear),
    sysowner: pickString(data, 'sysowner', defaults.sysowner),
    hosting: pickString(data, 'hosting', defaults.hosting),
    corporateServicesHtml: formatCorporateServices(corporateServices)
  }
}

function persistSystemName (session, body) {
  if (!session.data) {
    session.data = {}
  }

  const fromBody = trimField(body, 'name')
  const fromSession = pickString(session.data, 'govsysmanual', '')
  const name = fromBody || fromSession

  if (name) {
    session.data.name = name
    session.data.govsysmanual = name
  }

  return name
}

function persistAddSystemBody (session, body) {
  if (!session.data) {
    session.data = {}
  }

  for (const field of ADD_SYSTEM_FIELDS) {
    if (field.isArray) {
      continue
    }
    const value = trimField(body, field.name)
    if (value) {
      session.data[field.name] = value
    }
  }

  const corporateServices = toArrayValue(body.corporateServices)
  if (corporateServices.length) {
    session.data.corporateServices = corporateServices
  }

  const otherCorporate = trimField(body, 'AddNexCorporate')
  if (otherCorporate) {
    session.data.AddNexCorporate = otherCorporate
  }
}

module.exports = {
  ADD_SYSTEM_FIELDS,
  ADD_SYSTEM_MOCK_DEFAULTS,
  SUMMARY_REQUIRED_MSG,
  trimField,
  validateAddSystem,
  getAddSystemSummary,
  persistAddSystemBody,
  persistSystemName,
  formatCorporateServices
}