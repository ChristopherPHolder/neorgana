import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ACCENTS, LOGO_COLOURS, NEUTRALS, STAGE_COLOURS, type Swatch } from '../manual.data';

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
    ...NEUTRALS.map((s) => ({ ...s, group: 'Neutral' })),
    ...ACCENTS.map((s) => ({ ...s, group: 'Accent' })),
    ...STAGE_COLOURS.flatMap((s) => [
      { ...s, group: s.job },
      {
        name: `${s.name} Text`,
        token: `${s.token}-text`,
        hex: s.text,
        status: 'proposed' as const,
        group: s.job,
      },
    ]),
    ...LOGO_COLOURS.map((s) => ({ ...s, group: 'Logo artwork' })),
  ];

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
      what: 'Reversed, for Ink grounds: Paper letters, light descriptor, gradient kept.',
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
  ];
}

function buildCss(): string {
  const line = (s: Pick<Swatch, 'token' | 'hex' | 'name' | 'status'>) =>
    `  ${s.token}: ${s.hex};${s.status === 'proposed' ? ' /* proposed */' : ''}`;
  return [
    ':root {',
    '  /* Neutrals */',
    ...NEUTRALS.map(line),
    '  --line: #23201d21; /* Ink at 13 % */',
    '',
    '  /* Accents */',
    ...ACCENTS.map(line),
    '',
    '  /* Protocol stages: fill for large numerals, -text for anything smaller */',
    ...STAGE_COLOURS.flatMap((s) => [
      line(s),
      line({ token: `${s.token}-text`, hex: s.text, name: s.name, status: 'proposed' }),
    ]),
    '',
    '  /* Type */',
    "  --disp: 'Bricolage Grotesque', system-ui, sans-serif;",
    "  --body: 'Inter', system-ui, sans-serif;",
    "  --serif: 'Newsreader', Georgia, serif;",
    '',
    '  /* Shape and motion */',
    '  --max: 1200px;',
    '  --hdr: 63px;',
    '  --btn: 48px;',
    '  --radius-field: 6px; /* proposed */',
    '  --radius-card: 14px;',
    '  --radius-pill: 100px;',
    '  --ease: cubic-bezier(0.22, 0.7, 0.25, 1);',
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
