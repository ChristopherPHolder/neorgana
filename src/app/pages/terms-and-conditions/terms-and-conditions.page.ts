import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PageHeader } from '../../ui/page-header';

/** Placeholder for the "Terms & conditions" page. Replaced by its page build issue. */
@Component({
  selector: 'app-terms-and-conditions-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [PageHeader],
  template: `
    <app-page-header title="Terms & conditions" lede="Effective 25 June 2026.">
      <p class="placeholder-note">This page is being built.</p>
    </app-page-header>
  `,
})
export class TermsAndConditionsPage {}
