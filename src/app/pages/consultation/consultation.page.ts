import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PageHeader } from '../../ui/page-header';

/** Placeholder for the "Book a complimentary consultation" page. Replaced by its page build issue. */
@Component({
  selector: 'app-consultation-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [PageHeader],
  template: `
    <app-page-header
      title="Book a complimentary consultation"
      lede="One hour, by video or telephone, with a Neorgana programme consultant. No obligation."
    >
      <p class="placeholder-note">This page is being built.</p>
    </app-page-header>
  `,
})
export class ConsultationPage {}
