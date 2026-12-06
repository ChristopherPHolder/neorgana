import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { BmIcon } from '../icons';
import { ACCENTS, contrast, COTTON, INK, MARIGOLD, STAGE_COLOURS, THREADS } from '../manual.data';
import { stitch } from '../stitch';

type Demo = 'idle' | 'loading' | 'done';

const hexOf = (token: string) => [...ACCENTS, ...THREADS].find((s) => s.token === token)!.hex;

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

  /** The site's motifs, drawn by the manual. */
  protected readonly band = stitch('band');
  protected readonly hem = stitch('hem');
  protected readonly flowers = STAGE_COLOURS.map((s, i) =>
    stitch('flower', s.hex, i === 3 ? INK : MARIGOLD),
  );

  /** Ratios quoted in the text, measured from the data. */
  protected readonly whiteAction = contrast('#ffffff', hexOf('--action'));
  protected readonly hoverRatio = contrast('#ffffff', hexOf('--action-deep'));
  protected readonly linkRatio = contrast(hexOf('--action-deep'), COTTON);
  protected readonly inkMarigold = contrast(INK, MARIGOLD);
  protected readonly disclaimerRatio = contrast(INK, hexOf('--marigold-wash'));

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
