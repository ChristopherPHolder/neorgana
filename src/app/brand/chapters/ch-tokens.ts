import { ChangeDetectionStrategy, Component } from '@angular/core';
import {
  ACCENTS,
  FIELDS,
  LOGO_COLOURS,
  NEUTRALS,
  STAGE_COLOURS,
  STATUS_LABEL,
  type Swatch,
  THREADS,
} from '../manual.data';

interface Row extends Pick<Swatch, 'name' | 'token' | 'hex' | 'status'> {
  readonly group: string;
}

const FONT_FILES: readonly [family: string, style: string, weight: string, file: string][] = [
  ['Bricolage Grotesque', 'normal', '300 800', 'bricolage-grotesque'],
  ['Inter', 'normal', '400 700', 'inter'],
  ['Inter', 'italic', '400 600', 'inter-italic'],
  ['Newsreader', 'italic', '300 500', 'newsreader-italic'],
];

/** Chapter 11 of the brand design manual: tokens and files to copy. */
@Component({
  selector: 'bm-ch-tokens',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './ch-tokens.html',
  styleUrl: './ch-tokens.css',
})
export class ChTokens {
  /** Every colour with a token, in the order the CSS block lists them. */
  protected readonly rows: readonly Row[] = [
    ...NEUTRALS.map((s) => ({ ...s, group: 'Cotton and ink' })),
    ...FIELDS.map((s) => ({ ...s, group: 'Field' })),
    ...ACCENTS.map((s) => ({ ...s, group: 'Action' })),
    ...THREADS.map((s) => ({ ...s, group: 'Thread' })),
    ...STAGE_COLOURS.map((s) => ({ ...s, group: s.job })),
    ...LOGO_COLOURS.map((s) => ({ ...s, group: 'Logo artwork' })),
  ];

  protected readonly label = STATUS_LABEL;
  protected readonly css = buildCss();
  protected readonly fonts = buildFonts();

  protected readonly assets = [
    {
      path: '/brand/neorgana-pediatrics-logo.svg',
      what: 'Full logo, Logo Ink and Logo Grey with the gradient “o”. From the live site.',
      status: 'live' as const,
    },
    {
      path: '/brand/neorgana-pediatrics-logo-reversed.svg',
      what: 'Reversed, for the Field: near-white letters, light descriptor, gradient kept.',
      status: 'proposed' as const,
    },
    {
      path: '/brand/neorgana-pediatrics-logo-mono.svg',
      what: 'One colour, all Ink: fax, stamps, embossing, one-colour print.',
      status: 'proposed' as const,
    },
    {
      path: '/fonts/*.woff2',
      what: 'Eight files: Latin and Latin Extended subsets of the four styles. All SIL OFL 1.1.',
      status: 'live' as const,
    },
    {
      path: '/img/stitch/*.svg',
      what: 'The stitch motifs: band (the seam), hem, flower, and the Action and Ink crosses.',
      status: 'decided' as const,
    },
    {
      path: '/img/*.webp',
      what: 'The live site’s photographs, self-hosted. Children’s photos pending consent (D14).',
      status: 'live' as const,
    },
  ];
}

function buildCss(): string {
  const line = (s: Pick<Swatch, 'token' | 'hex' | 'name' | 'status'>) =>
    `  ${s.token}: ${s.hex};${s.status === 'live' ? '' : ` /* ${s.status} */`}`;
  return [
    ':root {',
    '  /* Cotton and ink. Cotton keeps the token name --paper. */',
    ...NEUTRALS.map(line),
    '  --card: #ffffff; /* decided */',
    '  --line-strong: var(--muted); /* borders of fields and controls */',
    '',
    '  /* The field: añil. White and Marigold read on it; Action does not. */',
    ...FIELDS.map(line),
    '',
    '  /* Action: bugambilia */',
    ...ACCENTS.map(line),
    '',
    '  /* Thread colours: never small text */',
    ...THREADS.map(line),
    '',
    '  /* Protocol stages: flowers and markers; numerals and names in Ink */',
    ...STAGE_COLOURS.map(line),
    '',
    '  /* Stitch motifs */',
    "  --stitch-band: url('/img/stitch/band.svg'); /* the seam under each yoke */",
    "  --stitch-hem: url('/img/stitch/hem.svg'); /* the hem over the footer */",
    '',
    '  /* Type */',
    "  --disp: 'Bricolage Grotesque', system-ui, sans-serif;",
    "  --body: 'Inter', system-ui, sans-serif;",
    "  --serif: 'Newsreader', Georgia, serif;",
    '',
    '  /* Shape and motion */',
    '  --max: 76rem;',
    '  --hdr: 4.25rem;',
    '  --gutter: clamp(1rem, 4vw, 3rem);',
    '  --radius-s: 4px; /* buttons, chips, fields */',
    '  --radius: 8px; /* cards, panels */',
    '  --radius-l: 14px; /* photographs */',
    '  --ease: cubic-bezier(0.16, 1, 0.3, 1);',
    '}',
  ].join('\n');
}

function buildFonts(): string {
  return FONT_FILES.map(
    ([family, style, weight, file]) =>
      `@font-face {\n` +
      `  font-family: '${family}';\n` +
      `  font-style: ${style};\n` +
      `  font-weight: ${weight};\n` +
      `  font-display: swap;\n` +
      `  src: url('/fonts/${file}-latin.woff2') format('woff2');\n` +
      `  /* plus ${file}-latin-ext.woff2 with the Latin Extended range */\n` +
      `}`,
  ).join('\n\n');
}
