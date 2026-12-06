/**
 * Shared data for the brand design manual at `/brand`.
 *
 * The palette is the "counted thread" world (issue #39, decided 6 December
 * 2026 as D4): white cotton, an añil field and four thread colours, drawn from
 * Yucatecan cross-stitch (xokbil chuy) on the hipil of Mérida. The logo colours
 * are read from the live programme site. `status` keeps them apart, and the
 * manual shows it on every swatch. Every ratio is computed from these values.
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
  /** CSS custom property on the site (or proposed for it). */
  readonly token: string;
  readonly hex: string;
  readonly job: string;
  readonly status: Status;
}

/** Where the counted-thread world was asked for, and decided (D4). */
export const ISSUE_URL = 'https://github.com/ChristopherPHolder/neorgana/issues/39';

export const COTTON = '#ffffff';
export const WASH = '#f2f3fb';
export const INK = '#16163a';
export const FIELD = '#1f2f9e';
export const MARIGOLD = '#ffbf1f';

/** The ground, and the text set on it. */
export const NEUTRALS: readonly Swatch[] = [
  {
    name: 'Cotton',
    token: '--paper',
    hex: COTTON,
    job: 'The ground of every page, and every card. White cotton, as the hipil is.',
    status: 'decided',
  },
  {
    name: 'Wash',
    token: '--wash',
    hex: WASH,
    job: 'The alternate section, a faint añil tint. Never a card.',
    status: 'decided',
  },
  {
    name: 'Ink',
    token: '--ink',
    hex: INK,
    job: 'Headings, body text, stage names, numerals, the focus ring.',
    status: 'decided',
  },
  {
    name: 'Ink 2',
    token: '--ink-2',
    hex: '#3c3e66',
    job: 'Secondary text, ledes, table cells.',
    status: 'decided',
  },
  {
    name: 'Muted Text',
    token: '--muted-text',
    hex: '#585a7e',
    job: 'Captions, credits and metadata, 14px or more.',
    status: 'decided',
  },
  {
    name: 'Muted',
    token: '--muted',
    hex: '#7577a0',
    job: 'Borders of fields and controls (3 : 1 or more). Never text.',
    status: 'decided',
  },
  {
    name: 'Line',
    token: '--line',
    hex: '#16163a1f',
    job: 'Ink at 12 %: decorative dividers and card edges only.',
    status: 'decided',
  },
];

/** The field: añil, the yoke of the hipil. */
export const FIELDS: readonly Swatch[] = [
  {
    name: 'Field',
    token: '--field',
    hex: FIELD,
    job: 'Añil. The yoke: home hero, page headers, the closing call.',
    status: 'decided',
  },
  {
    name: 'Field Deep',
    token: '--field-deep',
    hex: '#172378',
    job: 'The footer, below the hem.',
    status: 'decided',
  },
  {
    name: 'On Field',
    token: '--on-field',
    hex: '#ffffff',
    job: 'Headings and body text on the Field.',
    status: 'decided',
  },
  {
    name: 'On Field 2',
    token: '--on-field-2',
    hex: '#c9d0ff',
    job: 'Ledes, captions and small print on the Field.',
    status: 'decided',
  },
];

/** Action: bugambilia, the bougainvillea on Mérida's walls. */
export const ACCENTS: readonly Swatch[] = [
  {
    name: 'Action',
    token: '--action',
    hex: '#d4105a',
    job: 'Bugambilia. Button fills on Cotton, with a white label. Never text.',
    status: 'decided',
  },
  {
    name: 'Action Deep',
    token: '--action-deep',
    hex: '#b00c4c',
    job: 'Links and any action text on Cotton; the button on hover.',
    status: 'decided',
  },
  {
    name: 'Action Dark',
    token: '--action-dark',
    hex: '#8a0a3c',
    job: 'Link hover, pressed states, error text and error borders.',
    status: 'decided',
  },
];

/** The thread colours of the stitch. They never carry small text. */
export const THREADS: readonly Swatch[] = [
  {
    name: 'Marigold',
    token: '--marigold',
    hex: MARIGOLD,
    job: 'The action on the Field, with an Ink label; the focus ring on the Field; selection.',
    status: 'decided',
  },
  {
    name: 'Marigold Wash',
    token: '--marigold-wash',
    hex: '#fff4d6',
    job: 'The outcome-disclaimer box, with a Marigold Dark border.',
    status: 'decided',
  },
  {
    name: 'Emerald',
    token: '--emerald',
    hex: '#0e8a5f',
    job: 'Thread: the vine of the seam, stage 3.',
    status: 'decided',
  },
  {
    name: 'Cobalt',
    token: '--cobalt',
    hex: '#2f4fd8',
    job: 'Thread: stage 2, placeholder notes.',
    status: 'decided',
  },
];

/**
 * The four protocol stages. On the site a stage is a cross-stitch flower in the
 * stage colour beside an Ink numeral; the stage name is Ink. A stage colour may
 * also set a numeral of 24px or more where it measures 3 : 1 on its ground.
 */
export const STAGE_COLOURS: readonly (Swatch & { stage: string })[] = [
  {
    name: 'Action',
    token: '--stage-1',
    hex: '#d4105a',
    stage: 'Neurological Assessment',
    job: 'Stage 1',
    status: 'decided',
  },
  {
    name: 'Cobalt',
    token: '--stage-2',
    hex: '#2f4fd8',
    stage: 'Preparation & Cellular Integration Therapies',
    job: 'Stage 2',
    status: 'decided',
  },
  {
    name: 'Emerald',
    token: '--stage-3',
    hex: '#0e8a5f',
    stage: 'Regenerative Readiness',
    job: 'Stage 3',
    status: 'decided',
  },
  {
    name: 'Marigold Dark',
    token: '--stage-4',
    hex: '#e8a200',
    stage: 'Dezawa MuseCells® Administration',
    job: 'Stage 4',
    status: 'decided',
  },
];

/**
 * The research palette the client turned down on 6 December 2026 (issue #39).
 * Kept only so the manual can say what it replaced.
 */
export const RETIRED: readonly Pick<Swatch, 'name' | 'hex'>[] = [
  { name: 'Paper', hex: '#f2efe9' },
  { name: 'Ink', hex: '#23201d' },
  { name: 'Ink 2', hex: '#4a463f' },
  { name: 'Muted Text', hex: '#645f56' },
  { name: 'Rose', hex: '#c25678' },
  { name: 'Rose Deep', hex: '#a73d61' },
  { name: 'Plum', hex: '#8c2841' },
  { name: 'Pink', hex: '#e499ae' },
  { name: 'Rose Wash', hex: '#faeef1' },
  { name: 'Coral', hex: '#b63c22' },
  { name: 'Teal', hex: '#24936f' },
  { name: 'Amber', hex: '#bb7800' },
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
  { id: 'colour', n: 3, part: 'General', title: 'Colour', gist: 'Cotton, añil, four threads' },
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
    gist: 'Real people, in cotton frames',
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
  {
    id: 'web',
    n: 10,
    part: 'Website & portal',
    title: 'Web',
    gist: 'The yoke, sewn patches, booking',
  },
  { id: 'tokens', n: 11, part: 'Reference', title: 'Technical appendix', gist: 'Tokens to copy' },
  {
    id: 'decisions',
    n: 12,
    part: 'Reference',
    title: 'Open decisions',
    gist: 'What we still have to settle',
  },
];
