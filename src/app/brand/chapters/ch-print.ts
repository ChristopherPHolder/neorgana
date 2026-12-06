import { ChangeDetectionStrategy, Component } from '@angular/core';

/** Chapter 8 of the brand design manual: what Neorgana prints. */
@Component({
  selector: 'bm-ch-print',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './ch-print.html',
  styleUrl: './ch-print.css',
})
export class ChPrint {
  protected readonly stages = [
    { n: 1, name: 'Neurological Assessment', colour: 'var(--coral)' },
    { n: 2, name: 'Preparation & Cellular Integration Therapies', colour: 'var(--cornflower)' },
    { n: 3, name: 'Regenerative Readiness', colour: 'var(--leaf)' },
    { n: 4, name: 'Dezawa MuseCells® Administration', colour: 'var(--mustard)' },
  ];

  protected readonly custody = [
    'Lab verification',
    'Transport monitoring',
    'Clinic receipt',
    'Patient confirmation',
    'Administration under oversight',
  ];
}
