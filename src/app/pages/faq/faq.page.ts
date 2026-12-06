import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PageHeader } from '../../ui/page-header';

/** Placeholder for the "Questions & answers" page. Replaced by its page build issue. */
@Component({
  selector: 'app-faq-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [PageHeader],
  template: `
    <app-page-header
      title="Questions & answers"
      lede="Ask anything. Questions are welcome, never a burden."
    >
      <p class="placeholder-note">This page is being built.</p>
    </app-page-header>
  `,
})
export class FaqPage {}
