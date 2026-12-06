import { ChangeDetectionStrategy, Component } from '@angular/core';

interface Station {
  readonly name: string;
  readonly gloss: string;
}

/** Chapter 1 of the brand design manual: what Neorgana stands for. */
@Component({
  selector: 'bm-ch-brand',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './ch-brand.html',
  styleUrl: './ch-brand.css',
})
export class ChBrand {
  /** The five-step chain of custody, as the live site names it. */
  protected readonly stations: readonly Station[] = [
    { name: 'Lab verification', gloss: 'The batch is verified at the authorised laboratory.' },
    { name: 'Transport monitoring', gloss: 'Conditions are monitored on the way to the clinic.' },
    { name: 'Clinic receipt', gloss: 'The clinic documents the cells on arrival.' },
    { name: 'Patient confirmation', gloss: 'Identity is matched to this child and verified.' },
    { name: 'Administration', gloss: 'Given under medical oversight, by the clinical team.' },
  ];
}
