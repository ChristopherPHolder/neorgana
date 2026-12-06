import { ChangeDetectionStrategy, Component } from '@angular/core';
import { BmIcon, ICONS } from '../icons';

/** Chapter 5 of the brand design manual: the functional icon set. */
@Component({
  selector: 'bm-ch-icons',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './ch-icons.html',
  styleUrl: './ch-icons.css',
  imports: [BmIcon],
})
export class ChIcons {
  protected readonly icons = ICONS;
  protected readonly sizes = [16, 20, 24, 32];
  protected readonly checkSet = ['assessment', 'confirmation', 'upload', 'warning', 'message'];

  protected readonly steps = [
    { icon: 'assessment', name: 'Neurological Assessment', colour: 'var(--stage-1)' },
    {
      icon: 'therapy',
      name: 'Preparation & Cellular Integration Therapies',
      colour: 'var(--stage-2)',
    },
    { icon: 'readiness', name: 'Regenerative Readiness', colour: 'var(--stage-3)' },
    { icon: 'oversight', name: 'Dezawa MuseCells® Administration', colour: 'var(--stage-4)' },
  ];
}
