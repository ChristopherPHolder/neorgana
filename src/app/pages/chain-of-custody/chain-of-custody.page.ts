import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BmIcon } from '../../brand/icons';
import { CUSTODY_STEPS, type CustodyStep } from '../../content/site';
import { PageHeader } from '../../ui/page-header';

interface StepDetail {
  readonly icon: string;
  readonly happens: string;
  readonly ask: string;
}

/**
 * Per-step detail for the mock rebuild, drawn from the live site's custody
 * copy ("Confirmed at the originating lab", "Tracked throughout transit",
 * "Documented on arrival", "Identity matched and verified", "Protocol executed
 * under oversight") and its five custody principles. PLACEHOLDER: the wording
 * awaits review by the clinical team, and no sample record is published yet.
 */
const DETAIL: Record<number, StepDetail> = {
  1: {
    icon: 'lab',
    happens:
      'Before the cells leave, the batch is confirmed at the originating, authorised laboratory. Verification is patient-specific: from this point the cells are tied to your child.',
    ask: 'Which laboratory verified the cells, and the record of that verification for your child.',
  },
  2: {
    icon: 'transport',
    happens:
      'The cells are tracked throughout transit, with conditions monitored on the way. Each transfer is documented, so every handoff has a record.',
    ask: 'The transport record, and who handed the cells to whom at each stage.',
  },
  3: {
    icon: 'receipt',
    happens:
      'The clinic documents the cells on arrival. From then on they are handled according to local biologic requirements and the clinic’s own rules.',
    ask: 'The clinic’s record of receipt, and how the cells were handled until administration.',
  },
  4: {
    icon: 'confirmation',
    happens:
      'Identity is matched to your child and verified. The clinic must confirm before any administration; without that confirmation, nothing is given.',
    ask: 'How the cells were matched to your child, and who confirmed it.',
  },
  5: {
    icon: 'oversight',
    happens:
      'The clinical team gives the cells by the route chosen for your child, under medical oversight, and the protocol is followed as documented.',
    ask: 'Who will be with your child, and the record of the administration to keep for your doctors at home.',
  },
};

/** Chain of custody: five documented steps, lab to clinic. */
@Component({
  selector: 'app-chain-of-custody-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [PageHeader, RouterLink, BmIcon],
  templateUrl: './chain-of-custody.page.html',
  styleUrl: './chain-of-custody.page.css',
})
export class ChainOfCustodyPage {
  protected readonly steps = CUSTODY_STEPS;

  /** The five custody principles stated on the live site. */
  protected readonly principles: readonly string[] = [
    'Patient-specific verification from lab to clinic',
    'Documentation of transfer and receipt at every stage',
    'Clinic confirmation required before administration',
    'Handling aligned with local biologic requirements',
    'Oversight designed to reduce the risk of handling error',
  ];

  protected detail(s: CustodyStep): StepDetail {
    return DETAIL[s.n];
  }
}
