/**
 * Shared data for the brand design manual at `/brand`.
 *
 * Every colour below is either read from the live programme site's CSS
 * (pediatrics.neorgana.com, crawled 2026-12-06) or is a proposal this manual
 * makes. `status` keeps the two apart, and the manual shows it on every swatch.
 */

export type Status = 'live' | 'proposed';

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
    job: 'Large captions and decoration only. Fails 4.5 : 1 for small text on Paper.',
    status: 'live',
  },
  {
    name: 'Muted Text',
    token: '--muted-text',
    hex: '#6b665d',
    job: 'Replaces Muted for small captions, credits and metadata.',
    status: 'proposed',
  },
];

export const ACCENTS: readonly Swatch[] = [
  {
    name: 'Rose',
    token: '--rose',
    hex: '#c25678',
    job: 'The action colour on the live site: primary buttons.',
    status: 'live',
  },
  {
    name: 'Rose Deep',
    token: '--rose-deep',
    hex: '#ad4768',
    job: 'Primary button fill and link text: passes with white and on Paper.',
    status: 'proposed',
  },
  {
    name: 'Plum',
    token: '--plum',
    hex: '#8c2841',
    job: 'Emphasis on Paper, hover of Rose Deep.',
    status: 'live',
  },
  {
    name: 'Pink',
    token: '--pink',
    hex: '#e499ae',
    job: 'Tint and decoration. Never text.',
    status: 'live',
  },
];

export const STAGE_COLOURS: readonly (Swatch & { stage: string; text: string })[] = [
  {
    name: 'Coral',
    token: '--coral',
    hex: '#d9503f',
    text: '#b8402f',
    stage: 'Neurological Assessment',
    job: 'Stage 1',
    status: 'live',
  },
  {
    name: 'Cornflower',
    token: '--cornflower',
    hex: '#4e7fc2',
    text: '#3d6aa8',
    stage: 'Preparation & Cellular Integration Therapies',
    job: 'Stage 2',
    status: 'live',
  },
  {
    name: 'Leaf',
    token: '--leaf',
    hex: '#5d8e4e',
    text: '#4a7740',
    stage: 'Regenerative Readiness',
    job: 'Stage 3',
    status: 'live',
  },
  {
    name: 'Mustard',
    token: '--mustard',
    hex: '#e8a33d',
    text: '#8a5a12',
    stage: 'Dezawa MuseCells® Administration',
    job: 'Stage 4',
    status: 'live',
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
    job: 'End of the “o” gradient. Artwork only.',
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
