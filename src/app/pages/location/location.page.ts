import { ChangeDetectionStrategy, Component, computed, effect, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { Title } from '@angular/platform-browser';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { CONTACT, LOCATIONS, type Location } from '../../content/site';
import { PageHeader } from '../../ui/page-header';
import { LOCATION_DETAILS } from './location-details';

const SUFFIX = ' · Neorgana® Paediatric NeuroRegeneration';

const STATUS_LABEL: Record<Location['status'], string> = {
  active: 'Active clinic',
  coming: 'Coming 2027',
  partner: 'Partner clinic',
};

/**
 * /locations/:slug. Reads the slug from the route and renders that location,
 * or a friendly not-found message with a way back.
 */
@Component({
  selector: 'app-location-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [PageHeader, RouterLink],
  templateUrl: './location.page.html',
  styleUrl: './location.page.css',
})
export class LocationPage {
  private readonly route = inject(ActivatedRoute);
  private readonly title = inject(Title);

  protected readonly contact = CONTACT;
  protected readonly statusLabel = STATUS_LABEL;

  private readonly slug = toSignal(this.route.paramMap.pipe(map((p) => p.get('slug') ?? '')), {
    initialValue: this.route.snapshot.paramMap.get('slug') ?? '',
  });

  protected readonly location = computed(() => LOCATIONS.find((l) => l.slug === this.slug()));
  protected readonly detail = computed(() => LOCATION_DETAILS[this.slug()]);
  protected readonly others = computed(() => LOCATIONS.filter((l) => l.slug !== this.slug()));

  constructor() {
    effect(() => {
      const l = this.location();
      this.title.setTitle((l ? l.name : 'Location not found') + SUFFIX);
    });
  }
}
