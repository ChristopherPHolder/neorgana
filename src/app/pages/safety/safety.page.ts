import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PageHeader } from '../../ui/page-header';

/** Placeholder for the "Safety & oversight" page. Replaced by its page build issue. */
@Component({
  selector: 'app-safety-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [PageHeader],
  template: `
    <app-page-header
      title="Safety & oversight"
      lede="Designed for families seeking a higher standard of oversight."
    >
      <p class="placeholder-note">This page is being built.</p>
    </app-page-header>
  `,
})
export class SafetyPage {}
