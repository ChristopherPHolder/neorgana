import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CONTACT, INTEGRATION_THERAPIES, LOCATIONS, therapyInText } from '../../content/site';
import { PageHeader } from '../../ui/page-header';

interface Factor {
  readonly name: string;
  readonly detail: string;
}

/**
 * Costs: how cost is set and what a quote covers. No figures: Neorgana
 * publishes no prices, and open decision D26 (/brand#decisions) is not
 * settled. Never add a price, a range or a "from" figure here.
 */
@Component({
  selector: 'app-costs-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [PageHeader, RouterLink],
  templateUrl: './costs.page.html',
  styleUrl: './costs.page.css',
})
export class CostsPage {
  protected readonly contact = CONTACT;

  protected readonly factors: readonly Factor[] = [
    {
      name: 'Your child’s assessment',
      detail:
        'The Neurological Assessment maps your child’s profile. The plan, and so the quote, follows from it.',
    },
    {
      name: 'Which integration therapies',
      detail: `${INTEGRATION_THERAPIES.map(therapyInText).join(', ')}. Your child is re-evaluated on arrival to decide which ones they qualify for.`,
    },
    {
      name: 'How long preparation takes',
      detail:
        'Regenerative Readiness continues until your child is ready. For some children that takes longer.',
    },
    {
      name: 'The route of administration',
      detail: 'Intranasal, intravenous, or both. The clinical team decides for each child.',
    },
    {
      name: 'Where treatment takes place',
      detail: LOCATIONS.filter((l) => l.status === 'active')
        .map((l) => `${l.name}: ${l.summary.replace(/\.$/, '').toLowerCase()}`)
        .join('. ')
        .concat('.'),
    },
    {
      name: 'How long you stay',
      detail: 'The length of your stay follows from the plan and from how your child is doing.',
    },
  ];

  /** The ISSCR cost questions, as the guide asks them. */
  protected readonly questions: readonly string[] = [
    'What exactly is included in the quote, and what is not?',
    'What does emergency care cost, and who pays for it?',
    'Who pays for long-term care if a complication causes a disability?',
    'Who pays legal fees if something goes wrong?',
    'What will my insurance cover, and can I get approval before treatment?',
    'What are the payment, cancellation and refund terms?',
  ];
}
