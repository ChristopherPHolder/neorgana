/**
 * Shared data for the brand design manual at `/brand`.
 *
 * Every colour below is either read from the live programme site's CSS
 * (pediatrics.neorgana.com, crawled 2026-12-06), or was decided for the rebuild
 * on the audience and brand research (docs/wiki/research/audience-and-brand.md),
 * or is still a proposal. `status` keeps them apart, and the manual shows it on
 * every swatch.
 */

/**
 * `live`: on the live site today. `decided`: chosen for the rebuild, pending the
 * team's sign-off. `proposed`: a proposal this manual makes, not yet decided.
 */
export type Status = 'live' | 'decided' | 'proposed';

export const STATUS_LABEL: Readonly<Record<Status, string>> = {
  live: 'Live',
  decided: 'Decided',
  proposed: 'Proposed',
};

/** Where the colour, type and imagery decisions come from. */
export const RESEARCH_URL =
  'https://github.com/ChristopherPHolder/neorgana/blob/main/docs/wiki/research/audience-and-brand.md';
export const RESEARCH_PATH = 'docs/wiki/research/audience-and-brand.md';

export interface Swatch {
  /** Canonical name, as written in copy and in tokens. */
  readonly name: string;
  /** CSS custom property on the live site (or proposed for the rebuild). */
  readonly token: string;
  readonly hex: string;
  readonly job: string;
  readonly status: Status;
}

export const PAPER = '#f2efe9';
export const CARD = '#ffffff';
export const INK = '#23201d';

export const NEUTRALS: readonly Swatch[] = [
  { name: 'Paper', token: '--paper', hex: PAPER, job: 'The ground of every page.', status: 'live' },
  {
    name: 'Card',
    token: '--card',
    hex: CARD,
    job: 'Raised surfaces: forms, story cards.',
    status: 'live',
  },
  {
    name: 'Ink',
    token: '--ink',
    hex: INK,
    job: 'Headings, body text, operational facts.',
    status: 'live',
  },
  {
    name: 'Ink 2',
    token: '--ink-2',
    hex: '#4a463f',
    job: 'Secondary text, ledes, table cells.',
    status: 'live',
  },
  {
    name: 'Muted',
    token: '--muted',
    hex: '#7a756b',
    job: 'Borders of controls; decoration; never text under 24px.',
    status: 'live',
  },
  {
    name: 'Muted Text',
    token: '--muted-text',
    hex: '#645f56',
    job: 'Captions, credits and metadata, 14px or more: 5.52 : 1 on Paper.',
    status: 'decided',
  },
];

export const ACCENTS: readonly Swatch[] = [
  {
    name: 'Rose',
    token: '--rose',
    hex: '#c25678',
    job: 'Display type of 24px or more, illustration. Never a fill with text on it.',
    status: 'live',
  },
  {
    name: 'Rose Deep',
    token: '--rose-deep',
    hex: '#a73d61',
    job: 'Primary button fill and link text: 6.03 : 1 with white, 5.25 : 1 on Paper.',
    status: 'decided',
  },
  {
    name: 'Plum',
    token: '--plum',
    hex: '#8c2841',
    job: 'Hover and pressed state of Rose Deep, emphasis, error text.',
    status: 'live',
  },
  {
    name: 'Pink',
    token: '--pink',
    hex: '#e499ae',
    job: 'Tint and decoration. Never text.',
    status: 'live',
  },
  {
    name: 'Rose Wash',
    token: '--rose-wash',
    hex: '#faeef1',
    job: 'Ground for callouts: the outcome disclaimer, consent notes.',
    status: 'decided',
  },
];

/**
 * The four protocol stages. A stage colour marks the numeral (24px or more) and
 * the marker only; the stage name is set in Ink. Chosen to stay apart under
 * simulated colour-vision deficiency (research §6.3).
 */
export const STAGE_COLOURS: readonly (Swatch & { stage: string })[] = [
  {
    name: 'Coral',
    token: '--stage-1',
    hex: '#b63c22',
    stage: 'Neurological Assessment',
    job: 'Stage 1',
    status: 'decided',
  },
  {
    name: 'Origin Blue',
    token: '--stage-2',
    hex: '#386eb0',
    stage: 'Preparation & Cellular Integration Therapies',
    job: 'Stage 2',
    status: 'decided',
  },
  {
    name: 'Teal',
    token: '--stage-3',
    hex: '#24936f',
    stage: 'Regenerative Readiness',
    job: 'Stage 3',
    status: 'decided',
  },
  {
    name: 'Amber',
    token: '--stage-4',
    hex: '#bb7800',
    stage: 'Dezawa MuseCells® Administration',
    job: 'Stage 4',
    status: 'decided',
  },
];

export const LOGO_COLOURS: readonly Swatch[] = [
  {
    name: 'Logo Ink',
    token: '—',
    hex: '#1a1c1c',
    job: 'The wordmark letters. Artwork only.',
    status: 'live',
  },
  {
    name: 'Logo Grey',
    token: '—',
    hex: '#5b6060',
    job: 'The descriptor line. Artwork only.',
    status: 'live',
  },
  {
    name: 'Blush',
    token: '—',
    hex: '#e29d9a',
    job: 'Start of the “o” gradient. Artwork only.',
    status: 'live',
  },
  {
    name: 'Origin Blue',
    token: '—',
    hex: '#386eb0',
    job: 'End of the “o” gradient. Also the stage 2 colour, --stage-2.',
    status: 'live',
  },
];

/** WCAG 2.x relative luminance of a `#rrggbb` colour. */
function luminance(hex: string): number {
  const channel = (i: number) => {
    const v = parseInt(hex.slice(i, i + 2), 16) / 255;
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * channel(1) + 0.7152 * channel(3) + 0.0722 * channel(5);
}

/** WCAG contrast ratio between two `#rrggbb` colours, e.g. `4.5`. */
export function contrast(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return Math.round(((hi + 0.05) / (lo + 0.05)) * 100) / 100;
}

/** What a contrast ratio allows, under WCAG 2.2 AA. */
export function grade(ratio: number): 'Text' | 'Large only' | 'Decoration' {
  if (ratio >= 4.5) return 'Text';
  if (ratio >= 3) return 'Large only';
  return 'Decoration';
}

export interface Chapter {
  readonly id: string;
  readonly n: number;
  readonly title: string;
  readonly part: string;
  readonly gist: string;
}

export const PARTS = ['General', 'Print', 'Social media', 'Website & portal', 'Reference'] as const;

export const CHAPTERS: readonly Chapter[] = [
  { id: 'brand', n: 1, part: 'General', title: 'The brand', gist: 'What we stand for' },
  {
    id: 'typography',
    n: 2,
    part: 'General',
    title: 'Typography',
    gist: 'Three faces, one job each',
  },
  { id: 'colour', n: 3, part: 'General', title: 'Colour', gist: 'Paper, ink, four stages' },
  { id: 'identity', n: 4, part: 'General', title: 'Identity', gist: 'The wordmark and its “o”' },
  {
    id: 'icons',
    n: 5,
    part: 'General',
    title: 'Functional icons',
    gist: 'One stroke, one meaning',
  },
  {
    id: 'imagery',
    n: 6,
    part: 'General',
    title: 'Photography',
    gist: 'Consent before composition',
  },
  { id: 'voice', n: 7, part: 'General', title: 'Voice', gist: 'Calm, precise, honest' },
  { id: 'print', n: 8, part: 'Print', title: 'Print', gist: 'What families take home' },
  {
    id: 'social',
    n: 9,
    part: 'Social media',
    title: 'Social media',
    gist: 'Instagram and Facebook',
  },
  { id: 'web', n: 10, part: 'Website & portal', title: 'Web', gist: 'Tokens, components, booking' },
  { id: 'tokens', n: 11, part: 'Reference', title: 'Technical appendix', gist: 'Tokens to copy' },
  {
    id: 'decisions',
    n: 12,
    part: 'Reference',
    title: 'Open decisions',
    gist: 'What we still have to settle',
  },
];
