import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PageHeader } from '../../ui/page-header';

/** Placeholder for the "Contact" page. Replaced by its page build issue. */
@Component({
  selector: 'app-contact-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [PageHeader],
  template: `
    <app-page-header title="Contact" lede="Write to the team. We reply within 2 business days.">
      <p class="placeholder-note">This page is being built.</p>
    </app-page-header>
  `,
})
export class ContactPage {}
