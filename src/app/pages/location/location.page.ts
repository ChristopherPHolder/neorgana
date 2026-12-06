import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PageHeader } from '../../ui/page-header';

/** Placeholder for the "Location" page. Replaced by its page build issue. */
@Component({
  selector: 'app-location-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [PageHeader],
  template: `
    <app-page-header title="Location" lede="Clinic details.">
      <p class="placeholder-note">This page is being built.</p>
    </app-page-header>
  `,
})
export class LocationPage {}
