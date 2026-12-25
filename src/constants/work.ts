import type { TechKey } from 'constants/tech';

export type WorkImage = {
  src: string;
  alt: string;
};

export type WorkFact = {
  label: string;
  value: string;
};

/** A highlight line: plain text, or text that ends in a link to supporting evidence. */
export type WorkHighlight = string | { text: string; link: { label: string; href: string } };

/** The plain text of a highlight, used as its list key. */
export function highlightText(item: WorkHighlight): string {
  return typeof item === 'string' ? item : `${item.text} ${item.link.label}`;
}

export type WorkProject = {
  slug: string;
  name: string;
  /** Years shown on the Selected work panel, e.g. "2022 to 2025". */
  years: string;
  /** One line for the Selected work panel. */
  summary: string;
  /** Dates shown on the work page, e.g. "Jan 2022 to Sept 2025". */
  dates: string;
  /** One or two sentences that open the work page. */
  intro: string;
  facts: WorkFact[];
  /** Heading for the highlights list, e.g. "What I did". */
  highlightsHeading: string;
  highlights: WorkHighlight[];
  techKeys: readonly TechKey[];
  images: WorkImage[];
  site?: { href: string; label: string };
  /** Optional outcome paragraph. The Results section only shows when this is set. */
  results?: string;
  /** Hero card on the landing page, when the project has one. */
  heroCard?: { eyebrow: string; blurb: string };
};

export const WORK_PROJECTS: WorkProject[] = [
  {
    slug: 'metamask',
    name: 'MetaMask',
    years: '2022 to 2025',
    summary: 'Prevented phishing attempts, moved the extension to Manifest V3, '
      + 'and fixed a precision bug that lived for 7 years.',
    dates: 'Jan 2022 to Sept 2025',
    intro: 'Nearly four years as a core developer on the open-source wallet used by more than 30 million people '
      + 'a month, working across confirmations and secure architecture in the extension and mobile app.',
    facts: [
      { label: 'Role', value: 'Senior Software Engineer II' },
      { label: 'Focus', value: 'Full stack' },
      { label: 'Length', value: '3 years, 8 months' },
    ],
    highlightsHeading: 'What I did',
    highlights: [
      'Redesigned signature confirmations, built their shared components, and unified behavior '
        + 'across 30 confirmation types',
      "Rearchitected the extension's Node.js multiplex streams for the Manifest V3 migration",
      {
        text: 'Built safeguards that protect users from unauthorized transfers, part of the work',
        link: {
          label: 'credited with helping end a scam-as-a-service organization',
          href: 'https://blockaid.io/blog/putting-inferno-drainer-group-out-of-business',
        },
      },
      'Served as security liaison on investigations into Ethereum smart contracts and how the UI displays them',
      'Fixed a 7-year-old precision bug that affected financial accuracy',
      'Led workshops and mentored at hackathons',
    ],
    techKeys: ['REACTJS', 'NODEJS', 'ETHEREUM', 'EIP', 'JEST', 'STORYBOOK', 'CHROME_EXT', 'SENTRY',
      'JAVASCRIPT', 'HTML5', 'CSS3', 'GIT'],
    images: [],
    heroCard: { eyebrow: 'Work · 2022 to 2025', blurb: 'Protected wallet for 30M+ people a month' },
  },
  {
    slug: 'tide-timers',
    name: 'Tide Timers',
    years: '2026',
    summary: 'One shared engine running six timer and counter tools, shipped as an installable, offline-ready PWA.',
    dates: 'Nov 2026',
    intro: 'A modular timer and counter app where one shared engine runs six tools, with a soft tide of color '
      + 'that drains like an hourglass.',
    facts: [
      { label: 'Role', value: 'Design and build' },
      { label: 'Platform', value: 'Progressive Web App' },
      { label: 'Launched', value: 'Nov 2026' },
    ],
    highlightsHeading: 'What I built',
    highlights: [
      'One shared engine behind six tools: a tabletop life counter, circuit workouts, Pomodoro focus sessions, '
        + 'turn tracking, quick timers and tallies',
      'A signature tide of color that drains like an hourglass',
      'An installable, offline-ready PWA built with Expo and React Native',
      'Alerts, haptics and screen keep-awake',
      'Built with Claude, using custom skills and an AI-assisted workflow',
    ],
    techKeys: ['REACT_NATIVE', 'EXPO', 'TYPESCRIPT', 'PWA'],
    images: [],
    site: { href: 'https://tide.ariella.dev', label: 'Open Tide Timers' },
    heroCard: { eyebrow: 'Build · 2026', blurb: 'Every timer and counter you need in one app' },
  },
  {
    slug: 'copper-crm',
    name: 'Copper CRM',
    years: '2016 to 2021',
    summary: 'Client-side lead for an A/B testing tool, AMP emails, the Google Workspace add-on and in-app VoIP.',
    dates: 'Aug 2016 to Apr 2021',
    intro: 'Nearly five years leading client-side work on a CRM built for Google Workspace, from experimentation '
      + 'tooling to email that updates itself.',
    facts: [
      { label: 'Role', value: 'Senior Software Engineer' },
      { label: 'Focus', value: 'Front-end' },
      { label: 'Length', value: '4 years, 8 months' },
    ],
    highlightsHeading: 'What I led',
    highlights: [
      'Client-side technical lead for an in-house A/B testing tool',
      'AMP emails that show live CRM data inside the inbox',
      'The Google Workspace beta add-on launch',
      'An in-app RingCentral VoIP calling service',
      'Refactoring and performance work, including infinite-scroll lists',
      'Accessible, responsive UI across the product',
      '8 architecture proposals presented and executed',
    ],
    techKeys: ['EMBERJS', 'AMP_EMAIL', 'GOOGLE_ADD_ON', 'CHROME_EXT', 'JAVASCRIPT', 'HTML5', 'CSS3', 'CHAI',
      'MOCHA', 'AB_TESTING', 'HEAP', 'PENDO', 'JIRA', 'GIT', 'MAC_OS', 'DOCUMENTATION'],
    images: [
      { src: '/images/work/copper-companies-list.webp', alt: 'Companies page' },
      { src: '/images/work/copper-contact.webp', alt: 'Contact page' },
      { src: '/images/work/copper-amp-email.webp', alt: 'AMP email with live CRM data' },
    ],
    heroCard: { eyebrow: 'Work · 2016 to 2021', blurb: 'A/B tests, live emails and a Workspace add-on' },
  },
  {
    slug: 'wayvia',
    name: 'Wayvia',
    years: '2015 to 2016',
    summary: 'A MEAN-stack analytics app launched in 4.5 months, retail-site web crawlers, and 25+ Where-to-Buy widgets.',
    dates: 'Feb 2015 to Jun 2016',
    intro: 'Analytics and Where-to-Buy tools for global consumer brands, from the login system to the web '
      + 'crawlers behind the data.',
    facts: [
      { label: 'Role', value: 'Software Engineer' },
      { label: 'Focus', value: 'Full stack' },
      { label: 'Length', value: '1 year, 4 months' },
    ],
    highlightsHeading: 'What I led',
    highlights: [
      'A MEAN-stack analytics app with RESTful APIs and interactive graphs, launched in 4.5 months',
      'The authentication system and login flow, with brute-force prevention',
      'Role-based access control with custom roles and granular read and write permissions',
      '25+ responsive, cross-browser Where-to-Buy widgets for brands including Samsung, Canon and Mars',
      'Web crawlers that parsed store and product data across multiple languages',
    ],
    techKeys: ['ANGULARJS', 'EXPRESSJS', 'NODEJS', 'HIGHCHARTS', 'HTML5', 'CSS3', 'SASS', 'HANDLEBARS',
      'POSTGRESQL', 'MONGODB', 'ASP_NET', 'CSHARP', 'REGEX', 'GOOGLE_WEB_DESIGNER', 'INTELLI_J'],
    images: [
      { src: '/images/work/wayvia-wtb-mars.webp', alt: 'Mars Snacking Where-to-Buy widget' },
      { src: '/images/work/wayvia-wtb-iams.webp', alt: 'Iams Where-to-Buy modal widget' },
      { src: '/images/work/wayvia-ads.webp', alt: 'Dell and Hoover Where-to-Buy animated ads' },
    ],
  },
];

export function getProject(slug: string) {
  return WORK_PROJECTS.find((project) => project.slug === slug);
}

export function getNextProject(slug: string) {
  const index = WORK_PROJECTS.findIndex((project) => project.slug === slug);
  return WORK_PROJECTS[(index + 1) % WORK_PROJECTS.length];
}
