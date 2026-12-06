import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PageHeader } from '../../ui/page-header';

/** Placeholder for the "Locations" page. Replaced by its page build issue. */
@Component({
  selector: 'app-locations-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [PageHeader],
  template: `
    <app-page-header
      title="Locations"
      lede="Where the programme is available today, and where it is coming."
    >
      <p class="placeholder-note">This page is being built.</p>
    </app-page-header>
  `,
})
export class LocationsPage {}
