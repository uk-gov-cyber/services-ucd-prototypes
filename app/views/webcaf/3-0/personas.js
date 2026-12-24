'use strict'

/**
 * Prototype personas for 3-0 role switching (header identity + My organisations).
 * Default signed-in user is Joe Bloggs, HMRC, GovAssure lead.
 */
const personas = [
  {
    id: 'cyber-adviser',
    name: 'Joe Bloggs',
    email: 'joe.bloggs@example.com',
    role: 'Cyber adviser',
    organisationName: 'Other - Support',
    orgType: 'Ministerial department',
    contactName: 'Lucy Dobson',
    contactRole: 'GDS GovAssure Team',
    contactEmail: 'lucy.dobson@cabinetoffice.gov.uk',
    accountHref: 'complete/my-account-dept',
    capabilities: ['systems', 'manage-users-cyber', 'assessments']
  },
  {
    id: 'ga-lead',
    name: 'Joe Bloggs',
    email: 'joe.bloggs@hmrc.gov.uk',
    role: 'GovAssure lead',
    organisationName: 'HMRC',
    orgType: 'Ministerial department',
    accountHref: 'complete/my-account-ga-lead',
    capabilities: [
      'manage-users-org',
      'assessments',
      'org-details'
    ]
  },
  {
    id: 'org-user',
    name: 'Amira Khan',
    email: 'amira.khan@hmrc.gov.uk',
    role: 'Organisation user',
    organisationName: 'HMRC',
    orgType: 'Ministerial department',
    accountHref: 'complete/my-account-org-user',
    capabilities: ['assessments']
  },
  {
    id: 'peer-reviewer',
    name: 'Priya Nair',
    email: 'priya.nair@companieshouse.gov.uk',
    role: 'Peer reviewer',
    organisationName: 'HMRC',
    orgType: 'Ministerial department',
    accountHref: 'peer-review/my-account',
    capabilities: ['review-sa', 'peer-report'],
    systems: ['Companies House Fraud Platform'],
    accessEndDate: ''
  },
  {
    id: 'indy-reviewer',
    name: 'Simon Wolensky',
    email: 'simon.wolensky@example-reviewer.co.uk',
    role: 'Independent assurance reviewer',
    organisationName: 'Cabinet Office',
    orgType: 'Ministerial department',
    accountHref: 'review/my-account',
    capabilities: ['review-sa', 'iar-report', 'multi-org'],
    organisations: [
      {
        id: 'cabinet-office',
        name: 'Cabinet Office',
        accountHref: 'review/my-account'
      },
      {
        id: 'dbt',
        name: 'Department for Business & Trade',
        accountHref: 'review/my-account-dpt-trade'
      }
    ]
  }
]

const DEFAULT_PERSONA_ID = 'ga-lead'

function getPersonaById (id) {
  return personas.find(persona => persona.id === id) || personas.find(persona => persona.id === DEFAULT_PERSONA_ID)
}

function getPersonaAccountPath (persona, orgId, versionBase) {
  const base = versionBase || '/webcaf/3-0'
  if (orgId && Array.isArray(persona.organisations)) {
    const org = persona.organisations.find(item => item.id === orgId)
    if (org && org.accountHref) {
      return `${base}/${org.accountHref}`
    }
  }
  return `${base}/${persona.accountHref}`
}

function getActiveOrganisationName (persona, orgId) {
  if (orgId && Array.isArray(persona.organisations)) {
    const org = persona.organisations.find(item => item.id === orgId)
    if (org) {
      return org.name
    }
  }
  return persona.organisationName
}

/**
 * Rows for My organisations switcher table.
 * Multi-org personas expand to one row per organisation.
 */
function getSwitcherRows (activePersonaId, activeOrgId) {
  const rows = []
  for (const persona of personas) {
    if (Array.isArray(persona.organisations) && persona.organisations.length) {
      for (const org of persona.organisations) {
        const isActive = persona.id === activePersonaId &&
          (activeOrgId ? activeOrgId === org.id : org.id === persona.organisations[0].id)
        rows.push({
          personaId: persona.id,
          orgId: org.id,
          organisationName: org.name,
          role: persona.role,
          isActive
        })
      }
    } else {
      rows.push({
        personaId: persona.id,
        orgId: null,
        organisationName: persona.organisationName,
        role: persona.role,
        isActive: persona.id === activePersonaId
      })
    }
  }
  return rows
}

module.exports = {
  DEFAULT_PERSONA_ID,
  personas,
  getPersonaById,
  getPersonaAccountPath,
  getActiveOrganisationName,
  getSwitcherRows
}
