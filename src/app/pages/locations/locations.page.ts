import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LOCATIONS, SITE_CLAIMS, type Location } from '../../content/site';
import { PageHeader } from '../../ui/page-header';
import { LOCATION_DETAILS } from '../location/location-details';

interface LocationGroup {
  readonly id: string;
  readonly title: string;
  readonly intro: string;
  readonly items: readonly Location[];
}

const STATUS_LABEL: Record<Location['status'], string> = {
  active: 'Active clinic',
  coming: 'Coming 2027',
  partner: 'Partner clinic',
};

/**
 * /locations: every place the programme names, grouped by status.
 *
 * A list layout, not a map: a third-party map embed would set cookies, and
 * the site promises none (brand manual, "Web" → "Privacy and cookies").
 * The "5 locations" site claim is deliberately not stated (open decision D10).
 */
@Component({
  selector: 'app-locations-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [PageHeader, RouterLink],
  templateUrl: './locations.page.html',
  styleUrl: './locations.page.css',
})
export class LocationsPage {
  protected readonly statusLabel = STATUS_LABEL;
  protected readonly details = LOCATION_DETAILS;
  protected readonly claimDecision = SITE_CLAIMS.locations.pending;

  protected readonly groups: readonly LocationGroup[] = [
    {
      id: 'mexico',
      title: 'Programme clinics in México',
      intro: 'The programme runs at two sites in México today.',
      items: LOCATIONS.filter((l) => l.status === 'active'),
    },
    {
      id: 'coming',
      title: 'Coming in 2027',
      intro: 'A programme site in the United States is planned. Details are not yet published.',
      items: LOCATIONS.filter((l) => l.status === 'coming'),
    },
    {
      id: 'partners',
      title: 'Partner clinics',
      intro:
        'Clinics the programme names as partners. Each has its own site, which opens in a new tab.',
      items: LOCATIONS.filter((l) => l.status === 'partner'),
    },
  ];
}
