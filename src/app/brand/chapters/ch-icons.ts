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
    { icon: 'assessment', name: 'Neurological Assessment', colour: 'var(--coral-text)' },
    {
      icon: 'therapy',
      name: 'Preparation & Cellular Integration Therapies',
      colour: 'var(--cornflower-text)',
    },
    { icon: 'readiness', name: 'Regenerative Readiness', colour: 'var(--leaf-text)' },
    { icon: 'oversight', name: 'Dezawa MuseCells® Administration', colour: 'var(--mustard-text)' },
  ];
}
