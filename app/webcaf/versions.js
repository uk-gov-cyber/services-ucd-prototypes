'use strict'

const VERSIONS = ['1-0', '2-0', '3-0']
const DEFAULT_VERSION = '1-0'
const CURRENT_VERSION = '2-0'
const FUTURE_VERSIONS = ['3-0']

const DOCUMENTATION_SLUGS = ['recommendations-user-stories', 'caf-1531-user-stories', 'CAF-738', 'CAF-655', 'CAF-1253', 'CAF-1025', 'CAF-1321', 'CAF-1531', 'SLA']

const JOURNEYS = [
  'caf-738',
  'complete',
  'review',
  'peer-review',
  'tip',
  'tip-pr'
]

const VERSION_META = {
  '1-0': {
    label: 'Version 1.0',
    shortLabel: 'v1.0',
    lastUpdated: '24 December 2026',
    status: 'Current',
    description: 'Previous version from before November 2026.'
  },
  '2-0': {
    label: 'Version 2.0',
    shortLabel: 'v2.0',
    lastUpdated: '24 December 2026',
    status: 'Current',
    description: 'Latest version from December 2026 onwards.'
  },
  '3-0': {
    label: 'Version 3.0',
    shortLabel: 'v3.0',
    lastUpdated: '24 December 2026',
    status: 'Future',
    description: 'Clean to-be version aligned with live WebCAF journeys, CAF 4.0, and the merged CAF tickets.'
  }
}

function isVersion (value) {
  return VERSIONS.includes(value)
}

function versionBase (version) {
  return `/webcaf/${version}`
}

function usesCurrentChrome (version) {
  return version === '2-0' || version === '3-0'
}

function startJourneySegment (version) {
  return usesCurrentChrome(version) ? 'start' : 'caf-738'
}

function startJourneyBase (version) {
  return `${versionBase(version)}/${startJourneySegment(version)}`
}

function documentationBase (version) {
  return `${versionBase(version)}/documentation`
}

function versionFromPath (pathname) {
  if (typeof pathname !== 'string' || !pathname) {
    return ''
  }
  const match = pathname.match(/^\/webcaf\/(\d+-\d+)(?:\/|$)/)
  if (!match || !isVersion(match[1])) {
    return ''
  }
  return match[1]
}

function displayLabel (version) {
  return (VERSION_META[version] && VERSION_META[version].label) || `Version ${String(version).replace('-', '.')}`
}

function versionContents (version) {
  const base = versionBase(version)
  const startBase = startJourneyBase(version)
  const contents = {
    startPage: {
      title: 'Start page, step-by-step',
      href: `${startBase}/`,
      description: 'GovAssure 5-stage start page with step-by-step navigation.',
      icon: 'steps'
    },
    signInPage: {
      href: `${base}/complete/sign-in`
    },
    // Direct entry to the Cyber adviser account page, which exists for every versioned prototype.
    cyberAdviserAccountPage: {
      href: `${base}/complete/my-account-dept`
    },
    quickLinks: [
      {
        title: 'Access WebCAF (sign in)',
        href: `${base}/complete/sign-in`,
        description: 'Email, one-time code and authenticator sign-in for organisation leads.',
        icon: 'key'
      },
      {
        title: 'Complete a WebCAF self-assessment',
        href: `${base}/complete/`,
        description: 'Organisation lead account, systems, drafts and self-assessments.',
        icon: 'person'
      },
      {
        title: 'Stage 3: Complete a WebCAF self-assessment',
        href: `${startBase}/self-assessment`,
        description: 'Stage guidance and sign in to start or continue a self-assessment.',
        icon: 'person'
      },
      {
        title: 'Stage 4: Have an Independent Assurance Review',
        href: `${startBase}/have-an-iarr`,
        description: 'Stage guidance for independent assurance review.',
        icon: 'person'
      },
      {
        title: 'Stage 4: Have a Peer Review',
        href: `${startBase}/have-a-peer-review`,
        description: 'Stage guidance for peer review.',
        icon: 'person'
      },
      {
        title: 'Stage 5: Create a Targeted Improvement Plan',
        href: `${startBase}/tip`,
        description: 'Stage guidance for creating a Targeted Improvement Plan.',
        icon: 'document'
      },
      {
        title: 'Review a CAF self-assessment',
        href: `${base}/review/`,
        description: 'Independent reviewer journey for a submitted self-assessment.',
        icon: 'document'
      },
      {
        title: 'Peer review a CAF self-assessment',
        href: `${base}/peer-review/`,
        description: 'Peer reviewer journey for a submitted self-assessment.',
        icon: 'document'
      },
      {
        title: 'Create a Targeted Improvement Plan (TIP)',
        href: `${base}/tip/`,
        description: 'TIP after an Independent Assurance Review.',
        icon: 'document'
      },
      {
        title: 'Create a TIP: Peer Review',
        href: `${base}/tip-pr/`,
        description: 'TIP after a Peer Review.',
        icon: 'document'
      }
    ],
    userStories: [
      {
        title: 'Risks and recommendations user stories',
        href: `${documentationBase(version)}/recommendations-user-stories`,
        description: 'CAF-1321 and CAF-1025 Gherkin stories in 3 increments for BA and developers.',
        icon: 'document'
      }
    ],
    documentation: [
      {
        title: 'CAF-1321 recommendations and actions',
        href: `${documentationBase(version)}/CAF-1321`,
        description: 'Risk parent cards with numbered Recommendations, then reorder before check.',
        icon: 'document'
      },
      {
        title: 'CAF-1025 recommendations, risks and IGPs',
        href: `${documentationBase(version)}/CAF-1025`,
        description: 'Add IGP checkboxes to each recommendation on the A3.a form.',
        icon: 'document'
      },
      {
        title: 'CAF-1531 IAR report format',
        href: `${documentationBase(version)}/CAF-1531`,
        description: 'Show each recorded risk with its recommendations in the Independent Assurance Review report, including a variation with IGPs.',
        icon: 'document'
      },
      {
        title: 'CAF-1253 authenticator app sign-in',
        href: `${documentationBase(version)}/CAF-1253`,
        description: 'Notes for the email, one-time code and authenticator sign-in flow.',
        icon: 'document'
      },
      {
        title: 'CAF-655 requirements',
        href: `${documentationBase(version)}/CAF-655`,
        description: 'Requirement check for stages 3, 4 and 5 start pages.',
        icon: 'document'
      },
      {
        title: 'CAF-738 design history',
        href: `${documentationBase(version)}/CAF-738`,
        description: 'WebCAF year 4 start pages and step-by-step design notes.',
        icon: 'document'
      }
    ],
    workInProgress: [
      {
        title: 'CAF-1531 IAR report user stories',
        href: `${documentationBase(version)}/caf-1531-user-stories`,
        description: 'CAF-1531 Gherkin stories in 3 increments for BA and developers.',
        icon: 'document'
      },
      {
        title: 'System Level Access (SLA)',
        href: `${documentationBase(version)}/SLA`,
        description: 'GA lead Manage portfolio and Manage users: systems on profiles, and portfolio groups.',
        icon: 'document'
      }
    ]
  }

  // Landing page exists for current chrome versions; keep Access WebCAF off 1-0 popular links.
  if (usesCurrentChrome(version)) {
    contents.accessPage = {
      href: `${base}/landing`
    }
  }

  if (version === '3-0') {
    contents.workInProgress = contents.workInProgress.filter(item => item.title !== 'System Level Access (SLA)')
    contents.documentation = contents.documentation.map(item => {
      if (item.title === 'CAF-1025 recommendations, risks and IGPs') {
        return {
          ...item,
          description: 'IGP checkboxes on each risk, merged into the independent review journey.'
        }
      }
      if (item.title === 'CAF-1321 recommendations and actions') {
        return {
          ...item,
          description: 'Risk parent cards with numbered recommendations, then reorder before check.'
        }
      }
      return item
    })
  }

  return contents
}

function listVersionsNewestFirst () {
  return [...VERSIONS].reverse()
}

function listOtherVersionsNewestFirst () {
  return listVersionsNewestFirst().filter(version => version !== CURRENT_VERSION && !FUTURE_VERSIONS.includes(version))
}

module.exports = {
  VERSIONS,
  DEFAULT_VERSION,
  CURRENT_VERSION,
  FUTURE_VERSIONS,
  DOCUMENTATION_SLUGS,
  JOURNEYS,
  VERSION_META,
  isVersion,
  versionBase,
  versionFromPath,
  displayLabel,
  versionContents,
  listVersionsNewestFirst,
  listOtherVersionsNewestFirst,
  startJourneySegment,
  startJourneyBase,
  documentationBase,
  usesCurrentChrome
}
