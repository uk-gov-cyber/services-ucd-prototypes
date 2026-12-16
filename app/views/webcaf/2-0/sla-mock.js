'use strict'

/**
 * Mock data for System Level Access (SLA) — GA lead Access & control journeys.
 * Kept separate so Cyber adviser mocks in data.js stay unchanged.
 *
 * Manage users list: 25 users (5 original + 20). Paginated at 20 per page
 * via MoJ pagination on sla-view-users.
 * Each user has status: Active | Invited | Removed (+ optional statusMeta).
 */

function cloneSlaUsers (users) {
  return JSON.parse(JSON.stringify(users || []))
}

const slaMock = {
  "organisationName": "HMRC",
  "orgfullName": "Joe Bloggs",
  "orgRole": "GovAssure lead",
  "orgEmail": "joe.bloggs@hmrc.gov.uk",
  "firstname": "Joe",
  "lastname": "Bloggs",
  "email": "joe.bloggs@hmrc.gov.uk",
  "users": [
    {
      "id": "u1",
      "name": "Joe Bloggs",
      "email": "joe.bloggs@hmrc.gov.uk",
      "role": "GovAssure lead",
      "systems": [
        "MTD Signup system",
        "MTD Chocs system",
        "MTD Agent Services"
      ],
      "status": "Active"
    },
    {
      "id": "u2",
      "name": "Amira Khan",
      "email": "amira.khan@hmrc.gov.uk",
      "role": "Organisation user",
      "systems": [
        "ITSA",
        "Corporation Tax"
      ],
      "status": "Invited",
      "statusMeta": {
        "by": "Joe Bloggs",
        "at": "11 June 2024",
        "kind": "invited"
      }
    },
    {
      "id": "u3",
      "name": "Tom Rees",
      "email": "tom.rees@hmrc.gov.uk",
      "role": "Organisation user",
      "systems": [
        "Reg 4 VAT"
      ],
      "status": "Removed",
      "statusMeta": {
        "by": "Joe Bloggs",
        "at": "today at 11:59am",
        "kind": "removed"
      },
      "removeReason": "no-longer-needs-access",
      "removeReasonLabel": "They no longer need access."
    },
    {
      "id": "u4",
      "name": "Sam Okoye",
      "email": "sam.okoye@example-reviewer.co.uk",
      "role": "Independent assurance reviewer",
      "systems": [
        "MTD Signup system"
      ],
      "accessEndDate": "31 March 2027",
      "status": "Active"
    },
    {
      "id": "u5",
      "name": "Priya Nair",
      "email": "priya.nair@companieshouse.gov.uk",
      "role": "Peer reviewer",
      "systems": [
        "Companies House Fraud Platform"
      ],
      "accessEndDate": "",
      "status": "Invited",
      "statusMeta": {
        "by": "Joe Bloggs",
        "at": "3 December 2024",
        "kind": "invited"
      }
    },
    {
      "id": "u6",
      "name": "Helen Cartwright",
      "email": "helen.cartwright@hmrc.gov.uk",
      "role": "Organisation user",
      "systems": [
        "ITSA"
      ],
      "status": "Active",
      "statusMeta": {
        "by": "Joe Bloggs",
        "at": "10 May 2024",
        "kind": "reinstated"
      }
    },
    {
      "id": "u7",
      "name": "Marcus Ellison",
      "email": "marcus.ellison@dfe.gov.uk",
      "role": "Peer reviewer",
      "systems": [
        "MTD Agent Services"
      ],
      "accessEndDate": "15 June 2027",
      "status": "Active"
    },
    {
      "id": "u8",
      "name": "Fatima Rahman",
      "email": "fatima.rahman@hmrc.gov.uk",
      "role": "GovAssure lead",
      "systems": [
        "Corporation Tax",
        "ITSA"
      ],
      "status": "Active"
    },
    {
      "id": "u9",
      "name": "Owen Griffiths",
      "email": "owen.griffiths@assurance-partners.co.uk",
      "role": "Independent assurance reviewer",
      "systems": [
        "MTD Chocs system"
      ],
      "accessEndDate": "30 September 2027",
      "status": "Active"
    },
    {
      "id": "u10",
      "name": "Chloe Bennett",
      "email": "chloe.bennett@hmrc.gov.uk",
      "role": "Organisation user",
      "systems": [
        "Reg 4 VAT",
        "Corporation Tax"
      ],
      "status": "Removed",
      "statusMeta": {
        "by": "Amira Khan",
        "at": "2 December 2024",
        "kind": "removed"
      },
      "removeReason": "no-longer-works",
      "removeReasonLabel": "They no longer work for the organisation."
    },
    {
      "id": "u11",
      "name": "James Whitfield",
      "email": "james.whitfield@cabinetoffice.gov.uk",
      "role": "Peer reviewer",
      "systems": [
        "MTD Signup system"
      ],
      "accessEndDate": "",
      "status": "Invited",
      "statusMeta": {
        "by": "Joe Bloggs",
        "at": "1 December 2024",
        "kind": "invited"
      }
    },
    {
      "id": "u12",
      "name": "Nadia Hussain",
      "email": "nadia.hussain@hmrc.gov.uk",
      "role": "Organisation user",
      "systems": [
        "MTD Agent Services"
      ],
      "status": "Active"
    },
    {
      "id": "u13",
      "name": "Callum Fraser",
      "email": "callum.fraser@hmrc.gov.uk",
      "role": "Organisation user",
      "systems": [
        "ITSA",
        "Reg 4 VAT"
      ],
      "status": "Active"
    },
    {
      "id": "u14",
      "name": "Sophie Langley",
      "email": "sophie.langley@review-group.com",
      "role": "Independent assurance reviewer",
      "systems": [
        "Corporation Tax"
      ],
      "accessEndDate": "12 January 2028",
      "status": "Active"
    },
    {
      "id": "u15",
      "name": "Daniel Okonkwo",
      "email": "daniel.okonkwo@hmrc.gov.uk",
      "role": "GovAssure lead",
      "systems": [
        "MTD Signup system",
        "MTD Chocs system"
      ],
      "status": "Active"
    },
    {
      "id": "u16",
      "name": "Emily Shaw",
      "email": "emily.shaw@hmrc.gov.uk",
      "role": "Organisation user",
      "systems": [
        "Companies House Fraud Platform"
      ],
      "status": "Invited",
      "statusMeta": {
        "by": "Fatima Rahman",
        "at": "28 November 2024",
        "kind": "invited"
      }
    },
    {
      "id": "u17",
      "name": "Ravi Patel",
      "email": "ravi.patel@dbt.gov.uk",
      "role": "Peer reviewer",
      "systems": [
        "ITSA"
      ],
      "accessEndDate": "28 February 2027",
      "status": "Active"
    },
    {
      "id": "u18",
      "name": "Grace Okafor",
      "email": "grace.okafor@hmrc.gov.uk",
      "role": "Organisation user",
      "systems": [
        "MTD Chocs system",
        "MTD Agent Services"
      ],
      "status": "Removed",
      "statusMeta": {
        "by": "Joe Bloggs",
        "at": "15 November 2024",
        "kind": "removed"
      },
      "removeReason": "other",
      "removeReasonOther": "Contract ended.",
      "removeReasonLabel": "Contract ended."
    },
    {
      "id": "u19",
      "name": "Benjamin Crowe",
      "email": "benjamin.crowe@cyber-assurance.io",
      "role": "Independent assurance reviewer",
      "systems": [
        "Reg 4 VAT"
      ],
      "accessEndDate": "1 August 2027",
      "status": "Active"
    },
    {
      "id": "u20",
      "name": "Laura Middleton",
      "email": "laura.middleton@hmrc.gov.uk",
      "role": "Organisation user",
      "systems": [
        "Corporation Tax"
      ],
      "status": "Active"
    },
    {
      "id": "u21",
      "name": "Hassan Ali",
      "email": "hassan.ali@hmrc.gov.uk",
      "role": "Organisation user",
      "systems": [
        "MTD Signup system"
      ],
      "status": "Active"
    },
    {
      "id": "u22",
      "name": "Katie Brennan",
      "email": "katie.brennan@companieshouse.gov.uk",
      "role": "Peer reviewer",
      "systems": [
        "Companies House Fraud Platform"
      ],
      "accessEndDate": "",
      "status": "Invited",
      "statusMeta": {
        "by": "Joe Bloggs",
        "at": "20 November 2024",
        "kind": "invited"
      }
    },
    {
      "id": "u23",
      "name": "Noah Sinclair",
      "email": "noah.sinclair@hmrc.gov.uk",
      "role": "Organisation user",
      "systems": [
        "ITSA",
        "Corporation Tax"
      ],
      "status": "Active"
    },
    {
      "id": "u24",
      "name": "Aisha Mensah",
      "email": "aisha.mensah@hmrc.gov.uk",
      "role": "GovAssure lead",
      "systems": [
        "Reg 4 VAT",
        "ITSA",
        "Corporation Tax"
      ],
      "status": "Active"
    },
    {
      "id": "u25",
      "name": "Peter Walsh",
      "email": "peter.walsh@independent-caf.co.uk",
      "role": "Independent assurance reviewer",
      "systems": [
        "MTD Agent Services",
        "MTD Signup system"
      ],
      "accessEndDate": "20 December 2027",
      "status": "Active"
    }
  ],
  "systems": [
    "MTD Signup system",
    "MTD Chocs system",
    "MTD Agent Services",
    "ITSA",
    "Reg 4 VAT",
    "Corporation Tax",
    "Companies House Fraud Platform"
  ],
  "portfolios": [
    {
      "id": "p1",
      "name": "Tax portfolio",
      "directorate": "Tax",
      "systems": [
        "MTD Signup system",
        "MTD Chocs system",
        "MTD Agent Services",
        "ITSA",
        "Corporation Tax"
      ],
      "userIds": [
        "u1",
        "u2"
      ]
    },
    {
      "id": "p2",
      "name": "Customs and borders",
      "directorate": "Customs",
      "systems": [
        "Reg 4 VAT"
      ],
      "userIds": [
        "u3"
      ]
    }
  ]
}

const LAST_LOGGED_IN_SAMPLES = [
  'today at 9:14am',
  'today at 8:02am',
  '13 December 2026',
  '12 December 2026',
  '11 December 2026',
  '10 December 2026',
  '9 December 2026',
  '8 December 2026',
  '5 December 2026',
  '1 December 2026',
  '28 November 2026',
  '20 November 2026',
  '15 November 2026',
  '1 November 2026',
  '20 October 2026',
  '1 October 2026',
  '15 September 2026'
]

function ensureActiveLastLoggedIn (users) {
  ;(users || []).forEach(function (user, index) {
    if ((user.status || 'Active') === 'Active' && !user.lastLoggedIn) {
      user.lastLoggedIn = LAST_LOGGED_IN_SAMPLES[index % LAST_LOGGED_IN_SAMPLES.length]
    }
  })
  return users
}

ensureActiveLastLoggedIn(slaMock.users)

module.exports = Object.assign(slaMock, {
  cloneSlaUsers,
  ensureActiveLastLoggedIn
})

