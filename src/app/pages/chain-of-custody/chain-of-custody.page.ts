import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PageHeader } from '../../ui/page-header';

/** Placeholder for the "Your child's cells, tracked at every step" page. Replaced by its page build issue. */
@Component({
  selector: 'app-chain-of-custody-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [PageHeader],
  template: `
    <app-page-header
      title="Your child's cells, tracked at every step"
      lede="Every handoff is documented, from the laboratory to the moment of administration."
    >
      <p class="placeholder-note">This page is being built.</p>
    </app-page-header>
  `,
})
export class ChainOfCustodyPage {}
