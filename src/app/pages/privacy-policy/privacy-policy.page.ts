import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PageHeader } from '../../ui/page-header';

/** Placeholder for the "Privacy policy" page. Replaced by its page build issue. */
@Component({
  selector: 'app-privacy-policy-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [PageHeader],
  template: `
    <app-page-header title="Privacy policy" lede="Effective 25 June 2026.">
      <p class="placeholder-note">This page is being built.</p>
    </app-page-header>
  `,
})
export class PrivacyPolicyPage {}
