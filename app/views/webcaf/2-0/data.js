'use strict'

const sla = require('./sla-mock')
const personasModule = require('./personas')
const reviewerMyAccountRows = require('./reviewer-my-account-rows')

module.exports = {
  orgfullName: 'Joe Bloggs',
  orgRole: 'Cyber adviser',
  orgEmail: 'joe.bloggs@example.com',
  orgType: 'Executive agency',
  organisationName: 'GSU Support',
  firstname: 'Joe',
  lastname: 'Bloggs',
  email: 'joe.bloggs@email.com',
  sla,
  reviewerMyAccountRows,
  personas: personasModule.personas,
  personasMeta: {
    defaultId: personasModule.DEFAULT_PERSONA_ID
  }
}
