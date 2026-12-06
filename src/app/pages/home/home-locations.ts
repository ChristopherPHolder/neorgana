import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LOCATIONS, type Location } from '../../content/site';
import { MoreLink } from './more-link';

const STATUS_LABEL: Record<Location['status'], string> = {
  active: 'Clinic',
  coming: 'Coming',
  partner: 'Partner clinic',
};

/**
 * Locations preview. Active clinics lead, larger; the planned clinic and the
 * partners follow in a quieter list. No count is stated (open decision D10).
 */
@Component({
  selector: 'section[appHomeLocations]',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, MoreLink],
  template: `
    <div class="wrap">
      <div class="head">
        <h2 class="h2" id="home-locations">Where the protocol is carried out</h2>
        <p class="lede">Where your child would be treated, and what each clinic is equipped for.</p>
      </div>
      <ul class="active">
        @for (l of active; track l.slug) {
          <li>
            @if (l.photo; as ph) {
              <img class="photo" [src]="ph.src" [alt]="ph.alt" loading="lazy" />
            }
            <span class="status">{{ label[l.status] }} · {{ l.country }}</span>
            <h3 class="h2">
              <a [routerLink]="['/locations', l.slug]">{{ l.name }}</a>
            </h3>
            <p>{{ l.summary }}</p>
          </li>
        }
      </ul>
      <ul class="others">
        @for (l of others; track l.slug) {
          <li>
            <span class="name">{{ l.name }}</span>
            <span class="status">{{ label[l.status] }} · {{ l.country }}</span>
            <span class="summary">{{ l.summary }}</span>
            @if (l.pending) {
              <span class="placeholder-note">Availability being confirmed ({{ l.pending }})</span>
            }
          </li>
        }
      </ul>
      <a appMore routerLink="/locations">See every location</a>
    </div>
  `,
  styles: `
    :host {
      display: block;
    }
    .head {
      max-width: 44rem;
      margin-bottom: clamp(2rem, 5vw, 3rem);
    }
    ul {
      margin: 0;
      padding: 0;
      list-style: none;
    }
    .active {
      display: grid;
      gap: 1rem;
      margin-bottom: 2rem;
    }
    .active li {
      padding: 0 0 clamp(1.5rem, 3vw, 2rem);
      overflow: clip;
      border: 1px solid var(--line);
      border-radius: var(--radius-l);
      background: var(--card);
    }
    .active li > :not(.photo) {
      margin-inline: clamp(1.5rem, 3vw, 2rem);
    }
    .photo {
      display: block;
      width: 100%;
      height: auto;
      aspect-ratio: 16 / 9;
      margin-bottom: 1.25rem;
      object-fit: cover;
    }
    .active .h2 {
      margin: 0.25rem 0 0.5rem;
    }
    .active a {
      display: inline-block;
      min-height: 44px;
      color: var(--ink);
      text-decoration-color: var(--line-strong);
    }
    .active a:hover {
      color: var(--rose-deep);
      text-decoration-color: currentColor;
    }
    .active p {
      max-width: 40ch;
      margin: 0;
      color: var(--ink-2);
    }
    .status {
      font-size: 0.8125rem;
      font-weight: 700;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      color: var(--muted-text);
    }
    .others {
      margin-bottom: 1.5rem;
      border-top: 1px solid var(--line-strong);
    }
    .others li {
      display: grid;
      gap: 0.2rem;
      padding-block: 1rem;
      border-bottom: 1px solid var(--line);
    }
    .name {
      font-family: var(--disp);
      font-weight: 600;
      font-size: 1.125rem;
    }
    .summary {
      color: var(--ink-2);
    }
    @media (min-width: 48rem) {
      .active {
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 1.5rem;
      }
      .others li {
        grid-template-columns: 13rem 12rem minmax(0, 1fr);
        gap: 1.5rem;
        align-items: baseline;
      }
    }
  `,
})
export class HomeLocations {
  protected readonly label = STATUS_LABEL;
  protected readonly active = LOCATIONS.filter((l) => l.status === 'active');
  protected readonly others = LOCATIONS.filter((l) => l.status !== 'active');
}
