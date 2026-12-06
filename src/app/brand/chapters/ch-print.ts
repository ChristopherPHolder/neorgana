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
    { n: 1, name: 'Neurological Assessment', colour: 'var(--stage-1)' },
    { n: 2, name: 'Preparation & Cellular Integration Therapies', colour: 'var(--stage-2)' },
    { n: 3, name: 'Regenerative Readiness', colour: 'var(--stage-3)' },
    { n: 4, name: 'Dezawa MuseCells® Administration', colour: 'var(--stage-4)' },
  ];

  protected readonly custody = [
    'Lab verification',
    'Transport monitoring',
    'Clinic receipt',
    'Patient confirmation',
    'Administration under oversight',
  ];
}
