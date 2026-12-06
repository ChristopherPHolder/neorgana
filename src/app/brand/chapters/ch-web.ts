import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { BmIcon } from '../icons';
import { ACCENTS, contrast, NEUTRALS, STAGE_COLOURS } from '../manual.data';

type Demo = 'idle' | 'loading' | 'done';

interface DarkToken {
  readonly name: string;
  readonly token: string;
  readonly hex: string;
  readonly note: string;
}

const DARK_GROUND = '#1c1a17';

/**
 * The reserved dark palette (research §10.3). Reserved, not approved: there is
 * no dark theme at launch (D16). Kept so the work is ready if D16 reopens.
 */
const DARK: readonly DarkToken[] = [
  { name: 'Ground', token: '--paper', hex: DARK_GROUND, note: 'Warm near-black, never #000.' },
  { name: 'Surface', token: '--card', hex: '#272420', note: 'Raised surfaces.' },
  { name: 'Text', token: '--ink', hex: '#ece6dc', note: 'Body text, headings, focus ring.' },
  { name: 'Text 2', token: '--ink-2', hex: '#c8c0b3', note: 'Text of 18px or more only (APCA).' },
  { name: 'Muted Text', token: '--muted-text', hex: '#aea699', note: 'Captions of 16px or more.' },
  { name: 'Muted', token: '--muted', hex: '#857e72', note: 'Borders of fields and controls.' },
  {
    name: 'Rose Light',
    token: '--rose-deep',
    hex: '#f381a2',
    note: 'Button fill with a Ground label; links.',
  },
  { name: 'Stage 1', token: '--stage-1', hex: '#e0684a', note: 'Numerals and markers.' },
  { name: 'Stage 2', token: '--stage-2', hex: '#5a8ad0', note: 'Numerals and markers.' },
  { name: 'Stage 3', token: '--stage-3', hex: '#4cb894', note: 'Numerals and markers.' },
  { name: 'Stage 4', token: '--stage-4', hex: '#ebb85a', note: 'Numerals and markers.' },
];

const hexOf = (token: string) => [...NEUTRALS, ...ACCENTS].find((s) => s.token === token)!.hex;

/** Chapter 10 of the brand design manual: the website and the booking portal. */
@Component({
  selector: 'bm-ch-web',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './ch-web.html',
  styleUrl: './ch-web.css',
  imports: [BmIcon],
})
export class ChWeb {
  protected readonly stages = STAGE_COLOURS;

  /** White label on the live Rose fill, and on the decided Rose Deep. */
  protected readonly liveRatio = contrast('#ffffff', hexOf('--rose'));
  protected readonly proposedRatio = contrast('#ffffff', hexOf('--rose-deep'));
  protected readonly hoverRatio = contrast('#ffffff', hexOf('--plum'));
  protected readonly borderRatio = contrast(hexOf('--muted'), hexOf('--card'));

  /** The reserved dark palette, each value measured against the dark ground. */
  protected readonly dark = DARK.map((t) => ({
    ...t,
    ratio: t.hex === DARK_GROUND ? null : contrast(t.hex, DARK_GROUND),
  }));
  protected readonly darkStages = DARK.filter((t) => t.token.startsWith('--stage'));

  protected readonly custody = [
    { name: 'Lab verification', gloss: 'Verified at the authorised laboratory' },
    { name: 'Transport monitoring', gloss: 'Conditions monitored in transit' },
    { name: 'Clinic receipt', gloss: 'Documented on arrival' },
    { name: 'Patient confirmation', gloss: 'Identity matched and verified' },
    { name: 'Administration', gloss: 'Physician-assisted under oversight' },
  ];

  /** The working primary button: default → loading → done → default. */
  protected readonly demo = signal<Demo>('idle');

  protected runDemo(): void {
    if (this.demo() !== 'idle') {
      this.demo.set('idle');
      return;
    }
    this.demo.set('loading');
    setTimeout(() => this.demo.set('done'), 1400);
  }
}
