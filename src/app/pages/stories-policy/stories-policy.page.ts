import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CONTACT, OUTCOME_DISCLAIMER } from '../../content/site';
import { PageHeader } from '../../ui/page-header';

interface Commitment {
  readonly title: string;
  readonly body: string;
}

const ISSCR_GUIDE = 'https://www.isscr.org/resources/patient-guide';

/**
 * How family stories and photos are consented, used and withdrawn. Built
 * from PRODUCT.md (Share Your Story) and the copy and consent rules in
 * docs/wiki/research/journey-features-and-compliance.md §6.7 (rules 9–11,
 * 14, 21, 22). Draft until counsel reviews it.
 */
@Component({
  selector: 'app-stories-policy-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [PageHeader, RouterLink],
  templateUrl: './stories-policy.page.html',
  styleUrl: './stories-policy.page.css',
})
export class StoriesPolicyPage {
  protected readonly contact = CONTACT;
  protected readonly disclaimer = OUTCOME_DISCLAIMER;
  protected readonly isscr = ISSCR_GUIDE;

  protected readonly promises: readonly Commitment[] = [
    {
      title: 'Nothing is published automatically.',
      body: 'Sending a story does not publish it. A real person reads it first.',
    },
    {
      title: 'We ask for your written permission first.',
      body: 'We show you the final wording, and nothing appears until you have given written permission for it.',
    },
    {
      title: 'We never publish your child’s name.',
      body: 'We also leave out anything else that could identify your child, such as a school, a town or a date of birth.',
    },
    {
      title: 'You can withdraw at any time.',
      body: 'One email is enough. You do not need to give a reason.',
    },
  ];
}
