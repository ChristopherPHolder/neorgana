import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { contrast, STAGE_COLOURS } from '../manual.data';

type Demo = 'idle' | 'loading' | 'done';

/** Chapter 10 of the brand design manual: the website and the booking portal. */
@Component({
  selector: 'bm-ch-web',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './ch-web.html',
  styleUrl: './ch-web.css',
})
export class ChWeb {
  protected readonly stages = STAGE_COLOURS;

  /** White label on the live Rose fill, and on the proposed Rose Deep. */
  protected readonly liveRatio = contrast('#ffffff', '#c25678');
  protected readonly proposedRatio = contrast('#ffffff', '#ad4768');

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
