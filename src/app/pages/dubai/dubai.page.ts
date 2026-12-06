import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PageHeader } from '../../ui/page-header';

/** Placeholder for the "Dubai registration" page. Replaced by its page build issue. */
@Component({
  selector: 'app-dubai-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [PageHeader],
  template: `
    <app-page-header
      title="Dubai registration"
      lede="Register for news of the programme in Dubai. We ask for contact details only."
    >
      <p class="placeholder-note">This page is being built.</p>
    </app-page-header>
  `,
})
export class DubaiPage {}
