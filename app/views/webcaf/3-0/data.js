'use strict'

const personasModule = require('./personas')
const caf40 = require('./caf-40.json')

module.exports = {
  orgfullName: 'Joe Bloggs',
  orgRole: 'GovAssure lead',
  orgEmail: 'joe.bloggs@hmrc.gov.uk',
  orgType: 'Ministerial department',
  organisationName: 'HMRC',
  firstname: 'Joe',
  lastname: 'Bloggs',
  email: 'joe.bloggs@hmrc.gov.uk',
  systemName: 'Microsoft CS version 3',
  assessmentPeriod: '26/27',
  caf40,
  personas: personasModule.personas,
  personasMeta: {
    defaultId: personasModule.DEFAULT_PERSONA_ID
  }
}
