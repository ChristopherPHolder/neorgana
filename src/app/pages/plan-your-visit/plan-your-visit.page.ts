import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PageHeader } from '../../ui/page-header';

/** Placeholder for the "Plan your visit" page. Replaced by its page build issue. */
@Component({
  selector: 'app-plan-your-visit-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [PageHeader],
  template: `
    <app-page-header
      title="Plan your visit"
      lede="What to expect before, during and after treatment."
    >
      <p class="placeholder-note">This page is being built.</p>
    </app-page-header>
  `,
})
export class PlanYourVisitPage {}
