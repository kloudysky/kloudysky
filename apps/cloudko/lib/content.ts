import type { MarkKey } from '@/components/marks';
import type { SocialIconKey } from '@/components/social';

/** One thing worth a row, a strip part, or both. The detail panel shows everything here. */
export type Entry = {
  readonly id: string;
  readonly name: string;
  readonly label: string;
  /** Null for work with nothing public to link to. */
  readonly href: string | null;
  readonly when: string | null;
  readonly description: string;
  /** Extra lines shown only in the detail panel. */
  readonly details: readonly string[];
  readonly stack: readonly string[];
  /** Large for headline traction, small for status that should not shout. */
  readonly metric: { readonly value: string; readonly label: string; readonly size: 'lg' | 'sm' } | null;
  /** A brand mark, or a two-digit year for work that has no brand. Accent tints single-colour marks. */
  readonly badge: { readonly mark: MarkKey; readonly accent: string | null } | { readonly year: string } | null;
};

/** How a section is named at the bottom of the screen before a visitor reaches it. The id is its anchor. */
export type Cue = { readonly id: string; readonly label: string; readonly detail: string };

export type Section = {
  readonly cue: Cue;
  readonly name: string;
  readonly role: string;
  /** Right-aligned on the rule. */
  readonly meta: string | null;
  readonly mark: MarkKey | null;
  readonly entries: readonly Entry[];
};

/** Set on parts too short or too crowded to carry a label at phone width. The part still opens its details. */
type PhoneLabel = { readonly hideLabelOnPhone?: true };

/** A month as 'YYYY-MM'. */
type Month = `${number}-${number}`;

export type TimelinePart =
  | { readonly from: Month; /** Null runs to the present. */ readonly to: Month | null; readonly label: string; readonly entry: string; readonly tone: 'plain' | 'lit' | 'spectrum' } & PhoneLabel
  | { readonly at: Month; readonly label: string; readonly entry: string } & PhoneLabel;

export type Post = {
  readonly title: string;
  readonly date: string;
  readonly href: string;
};

export const intro = {
  name: 'Cloud Ko',
  location: 'Austin, Texas',
  thesis: 'Engineering is what I do. Not what I live for.',
  sub: 'Engineer at Amazon, five years in. Founder of Kloudtracks. Father of 2 doppelgängers.',
} as const;

export const closing = 'The powerful play goes on. These are my contributing verses.';

export const sections: readonly Section[] = [
  {
    cue: { id: 'aeon', label: 'Aeon Entertainment', detail: '3 products' },
    name: 'Aeon Entertainment, Inc.',
    role: 'Founder & CEO',
    meta: 'Delaware C Corp',
    mark: 'aeonEntertainment',
    entries: [
      {
        id: 'kloudtracks',
        name: 'Kloudtracks',
        label: 'kloudtracks.com',
        href: 'https://kloudtracks.com',
        when: 'Dec 2025 to now',
        description: 'Everyone sounds good, so nobody has to sit out. That was the whole idea.',
        details: [
          'Singers join from their phones over the LAN. The room hears one mix.',
          'Reverb and pitch correction per singer, toward the melody.',
        ],
        stack: ['TypeScript', 'Python', 'Convex', 'WebRTC'],
        metric: { value: '100+', label: 'waitlist', size: 'lg' },
        badge: { mark: 'kloudtracks', accent: null },
      },
      {
        id: 'mixer',
        name: 'Aeon Mixer',
        label: 'audio engine',
        href: null,
        when: 'Oct 2026 to now',
        description:
          'Phones are the microphones. A native engine mixes them with the backing track and plays one mix to the room.',
        details: [
          'A native engine owns the output callback. No audio crosses into JavaScript.',
          'Up to 16 mics: phones, wired and wireless.',
          'Echo removal and howl ducking that add no delay.',
        ],
        stack: ['Rust', 'Node addon', 'Opus over RTP'],
        metric: { value: '20 to 30 ms', label: 'mouth to speaker', size: 'sm' },
        badge: { mark: 'aeonMixer', accent: '#ffcc00' },
      },
      {
        id: 'runnerbox',
        name: 'runnerbox',
        label: 'runnerbox.dev',
        href: 'https://www.runnerbox.dev',
        when: 'Nov 2026 to now',
        description:
          'Throwaway GitHub Actions runners on a machine you own. My agents ran up $237 of CI in six days, so I built the thing that tells you why.',
        details: [
          'Each job gets a fresh container inside a firewalled VM, and a registration that works once.',
          'Every job is one line in a local file. No server.',
          'macOS jobs run on the Mac itself, as a user wiped after every job.',
        ],
        stack: ['TypeScript', 'KVM', 'libvirt', 'Docker'],
        metric: { value: 'Open source', label: 'MIT', size: 'sm' },
        badge: { mark: 'runnerbox', accent: null },
      },
    ],
  },
  {
    cue: { id: 'amazon', label: 'Amazon', detail: '4 roles, 2021 to now' },
    name: 'Amazon',
    role: 'Software Development Engineer II',
    meta: '2021 to now',
    mark: null,
    entries: [
      {
        id: 'agents',
        name: 'ADE (Agentic Development Environment)',
        label: 'product lead, co-started with one engineer',
        href: null,
        when: 'Aug 2026 to now, beside my main role',
        description:
          'Thousands of Amazon and AWS engineers use it every day for real development. We forked it from the open-source T3 Code in October 2026 and still pull in its improvements and features. I co-started it with one engineer and lead the product, the client architecture and the releases. The code is written by agents I direct.',
        details: [
          'Wrote the product requirements: tenets and testable requirements.',
          'Set up a contributor program with reserved areas and a two-working-day review turnaround. Engineers from other teams have merged code.',
          'Own releases: signed, self-updating builds, promoted to stable only after a launch test passes.',
          'Planned and ran the move to a new core engine in two days. The import skipped nothing.',
          'Run dozens of agent sessions at once. 2,200+ merged changes in under four months, one revert in 2,600+ commits. I fix forward.',
          'Spreading across Amazon and AWS.',
        ],
        stack: ['Product', 'Architecture', 'Releases', 'Claude Code', 'T3 Code'],
        metric: { value: 'Thousands', label: 'of engineers use it daily', size: 'lg' },
        badge: { year: '26' },
      },
      {
        id: 'ec2',
        name: 'EC2 capacity planning',
        label: 'CPU and GPU, all of Amazon',
        href: null,
        when: 'Apr 2025 to now',
        description:
          'My team manages CPU and, more importantly, GPU capacity across all of Amazon. We are driving efficient capacity assurance and planning for GPU with Bedrock. I led a production milestone in a cross-team migration and designed a faster capacity delivery path.',
        details: [
          'The milestone spanned packages owned by several teams. Re-scoped it with evidence in design review, and reviewers adopted the new scope.',
          'Built the faster capacity delivery path with teammates.',
          "Traced failed cost transfers to another team's dependency and got that team to fix it.",
          'Ran a bulk reclaim of reserved capacity in many batches with zero failures.',
          'Set up the shared coding-agent configuration for the team. Primary on-call.',
        ],
        stack: ['Java', 'TypeScript CDK', 'Python', 'SNS/SQS'],
        metric: { value: '2025', label: 'to now', size: 'sm' },
        badge: { year: '25' },
      },
      {
        id: 'partner',
        name: 'Partner systems and marketplace',
        label: 'AWS',
        href: null,
        when: 'Jul 2024 to Mar 2025',
        description: 'New domain, new stack. First merged change on day 23, primary on-call around day 40.',
        details: [
          'Productionized a similar-product ranking job and wrote its threat model.',
          'Planned an authentication migration with a rollback flag and a team guide.',
        ],
        stack: ['Python', 'SageMaker', 'Bedrock', 'Step Functions'],
        metric: { value: '2024', label: 'to 2025', size: 'sm' },
        badge: { year: '24' },
      },
      {
        id: 'security',
        name: 'Multi-account security tooling',
        label: 'AWS',
        href: null,
        when: 'Sep 2021 to Jul 2024',
        description:
          'Joined without a CS degree. Designed a new service in month 6 and took it through principal review. SDE II in 22 months.',
        details: [
          'Led the wind-down of three services, one of them my own.',
          'Argued in writing against building a duplicate service. It was paused.',
          'About ten security design reviews for other teams. 550+ code reviews.',
        ],
        stack: ['Java', 'Fargate', 'DynamoDB', 'AWS Organizations'],
        metric: { value: '22 mo', label: 'SDE I to II', size: 'sm' },
        badge: { year: '21' },
      },
    ],
  },
  {
    cue: { id: 'syntexa', label: 'Syntexa', detail: '2 products' },
    name: 'Syntexa LLC',
    role: 'Founder',
    meta: null,
    mark: null,
    entries: [
      {
        id: 'flyleaf',
        name: 'Flyleaf',
        label: 'flyleaf.ink',
        href: 'https://flyleaf.ink',
        when: null,
        description: "A writing partner that has read the thing. It won't write it for you.",
        details: ['Shipped the core AI loop with model routing.'],
        stack: ['TypeScript', 'Rust', 'Tauri', 'Convex'],
        metric: { value: 'Live', label: 'paying', size: 'lg' },
        badge: { mark: 'flyleaf', accent: '#c96a54' },
      },
      {
        id: 'syntexa',
        name: 'Syntexa Chat',
        label: 'syntexa.chat',
        href: 'https://syntexa.chat',
        when: null,
        description: "For the conversation you've been putting off. It wants you to stop needing it.",
        details: ['Shipped to both stores, then left alone. A handful of downloads.'],
        stack: ['React Native', 'Expo', 'Convex', 'RevenueCat'],
        metric: { value: 'iOS · Android', label: 'both stores', size: 'sm' },
        badge: { mark: 'syntexa', accent: null },
      },
    ],
  },
];

/** Moments that sit on the timeline but have no row of their own. */
export const milestones: readonly Entry[] = [
  {
    id: 'promotion',
    name: 'Promoted to SDE II',
    label: '',
    href: null,
    when: 'Jul 2023',
    description: 'About 22 months in, without a CS degree.',
    details: [],
    stack: [],
    metric: null,
    badge: null,
  },
];

/** `entry` on each part is the id of the entry whose details it opens. */
export const timeline = {
  start: '2021-09',
  startLabel: 'Sep 2021 to now',
  lanes: [
    {
      label: 'Amazon',
      parts: [
        { from: '2021-09', to: '2024-07', label: 'Security tooling', entry: 'security', tone: 'plain' },
        { from: '2024-07', to: '2025-04', label: 'Partner', entry: 'partner', tone: 'plain', hideLabelOnPhone: true },
        { from: '2025-04', to: null, label: 'EC2 capacity', entry: 'ec2', tone: 'plain' },
        { at: '2023-07', label: 'SDE II', entry: 'promotion' },
      ],
    },
    {
      label: 'Agents',
      parts: [{ from: '2026-08', to: null, label: 'ADE', entry: 'agents', tone: 'lit' }],
    },
    {
      label: 'Aeon',
      parts: [
        { from: '2025-12', to: null, label: 'Karaoke', entry: 'kloudtracks', tone: 'spectrum' },
        { at: '2026-10', label: 'Mixer', entry: 'mixer', hideLabelOnPhone: true },
        { at: '2026-11', label: '', entry: 'runnerbox' },
      ],
    },
  ],
} satisfies {
  readonly start: Month;
  readonly startLabel: string;
  readonly lanes: readonly { readonly label: string; readonly parts: readonly TimelinePart[] }[];
};

/** Empty until the first post ships. The writing section hides itself while this is empty. */
export const posts: readonly Post[] = [];

export const earlier = {
  cue: { id: 'earlier', label: 'Earlier', detail: '2012 to 2021' },
  summary:
    'Before engineering I ran a technical recruiting firm for five years. I know what the other side of this page looks like.',
  roles: [
    'KickStart Finder, Managing Partner 2016 to 2021',
    'Go Cashless, founding team 2015',
    'Jaunster, Founder 2014',
    'Shiverick Imports, Operations 2012',
  ],
} as const;

/**
 * Stored reversed, and reversed back at runtime. Splitting it into parts was not
 * enough: the minifier constant-folded `${user}@${domain}` straight back into a
 * complete address in the bundle. A minifier will not evaluate a runtime reverse,
 * so no email-shaped string survives anywhere in the build. Do not "simplify" this.
 */
export const emailReversed = 'oi.yksyduolk@mada';

export const contact = {
  followLabel: 'Come find me',
  /** Built from resume/resume.html. See the note at the top of that file. */
  resume: { label: 'Resume', href: '/adam-cloud-ko-resume.pdf' },
  socials: [
    { name: 'X', href: 'https://x.com/cloud_ko_', icon: 'x' },
    { name: 'Bluesky', href: 'https://bsky.app/profile/kloudysky.io', icon: 'bluesky' },
    { name: 'GitHub', href: 'https://github.com/kloudysky', icon: 'github' },
    { name: 'LinkedIn', href: 'https://linkedin.com/in/kloudysky', icon: 'linkedin' },
  ],
} satisfies {
  readonly followLabel: string;
  readonly resume: { readonly label: string; readonly href: string };
  readonly socials: readonly { name: string; href: string; icon: SocialIconKey }[];
};
