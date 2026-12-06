import { ChangeDetectionStrategy, Component } from '@angular/core';

interface Face {
  readonly name: string;
  readonly family: 'disp' | 'body' | 'serif';
  readonly role: string;
  readonly weights: string;
  readonly sample: string;
  readonly italic?: boolean;
  /** What still has to happen before the face is complete on the site. */
  readonly pending?: string;
}

/** Chapter 2 of the brand design manual: the three faces and how they are set. */
@Component({
  selector: 'bm-ch-typography',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './ch-typography.html',
  styleUrl: './ch-typography.css',
})
export class ChTypography {
  protected readonly faces: readonly Face[] = [
    {
      name: 'Bricolage Grotesque',
      family: 'disp',
      role: 'Display: headings, chapter titles, large stage numerals.',
      weights: 'Variable 300–800. The brand sets 800 for page headings and numerals, 700 below.',
      sample: 'Tracked at every step',
    },
    {
      name: 'Inter',
      family: 'body',
      role: 'Text and interface: running text, forms, buttons, labels, tables.',
      weights: 'Variable 400–700, italic 400–600. The brand sets 400, 600 and 700.',
      sample: 'A real person will read it.',
    },
    {
      name: 'Newsreader',
      family: 'serif',
      role: 'Voice: italic for short pull quotes; roman for family stories and long quotations.',
      weights: 'Italic 300–500 is self-hosted. The roman (upright) cut is not yet on the site.',
      sample: 'We had researched every option for two years.',
      italic: true,
      pending: 'Roman: needs the roman cut self-hosted',
    },
  ];

  protected readonly alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ abcdefghijklmnopqrstuvwxyz';
  protected readonly figures = '0123456789 % & ? ! ( ) · – — ® “ ”';
  protected readonly accents = 'ÁÉÍÓÚ Ñ Ü áéíóú ñ ü ¿¡ Mérida · Cancún · Clínica';
}
