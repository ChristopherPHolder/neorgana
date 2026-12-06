import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { INTEGRATION_THERAPIES } from '../../content/site';
import { MoreLink } from './more-link';

/** Part three of the case: a protocol designed for children, with integration therapies around it. */
@Component({
  selector: 'section[appHomeChildren]',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, MoreLink],
  template: `
    <div class="wrap split">
      <div class="lead">
        <h2 class="h2" id="home-children">Designed for Children From the Ground Up</h2>
        <p class="lede">
          The protocol was built for children, around this one cell type. It was not adapted from an
          adult protocol.
        </p>
        <p class="director">
          It is led by a medical director with more than a decade in paediatric neuroregeneration,
          who treats children every week.
          <!-- Site claim from the live site, not yet verified. -->
          <span class="placeholder-note">Site claim, not yet verified</span>
        </p>
        <a appMore routerLink="/team">Who leads the protocol</a>
      </div>
      <div class="panel">
        <h3 class="h3">Regeneration Is More Than Cell Administration</h3>
        <p>
          Cellular integration therapies run before, during and after administration. Each child is
          re-evaluated on arrival to decide which of them they qualify for.
        </p>
        <ul class="therapies" aria-label="Integration therapies">
          @for (t of therapies; track t) {
            <li class="chip">{{ t }}</li>
          }
        </ul>
      </div>
    </div>
  `,
  styles: `
    :host {
      display: block;
    }
    .split {
      display: grid;
      gap: 2.5rem;
    }
    .director {
      max-width: 52ch;
      margin: 0 0 0.75rem;
      color: var(--ink-2);
    }
    .director .placeholder-note {
      margin-top: 0.4rem;
    }
    .panel p {
      margin: 0 0 1.25rem;
      color: var(--ink-2);
    }
    .therapies {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
      margin: 0;
      padding: 0;
      list-style: none;
    }
    .therapies .chip {
      font-size: 0.875rem;
      padding: 0.45em 1em;
    }
    @media (min-width: 60rem) {
      .split {
        grid-template-columns: minmax(0, 1.1fr) minmax(0, 0.9fr);
        gap: clamp(3rem, 7vw, 6rem);
        align-items: center;
      }
      .panel {
        padding: 2.5rem;
      }
    }
  `,
})
export class HomeChildren {
  protected readonly therapies = INTEGRATION_THERAPIES;
}
