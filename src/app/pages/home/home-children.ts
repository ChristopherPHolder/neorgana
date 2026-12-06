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
        <h2 class="h2" id="home-children">Designed for children from the ground up</h2>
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
        <!-- Photograph from the live programme site; family consent for web use is open decision D14. -->
        <img
          class="photo"
          src="/img/neorgana-hero-play.webp"
          alt="A boy in glasses reaching to stack bright plastic rings on a soft play block during a therapy session."
          width="1036"
          height="1295"
          loading="lazy"
        />
        <h3 class="h3">Regeneration is more than cell administration</h3>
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
    .panel {
      --pad: clamp(1.25rem, 3vw, 2rem);
      overflow: clip;
      padding: 0 var(--pad) var(--pad);
      border: 0;
      border-radius: var(--radius-l);
      background: var(--wash);
    }
    .photo {
      display: block;
      width: calc(100% + 2 * var(--pad));
      max-width: none;
      height: auto;
      aspect-ratio: 16 / 10;
      margin: 0 calc(-1 * var(--pad)) 1.75rem;
      object-fit: cover;
      object-position: 50% 30%;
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
      padding: 0.45em 1em;
      background: var(--card);
      font-size: 0.875rem;
    }
    @media (min-width: 60rem) {
      .split {
        grid-template-columns: minmax(0, 1.1fr) minmax(0, 0.9fr);
        gap: clamp(3rem, 7vw, 6rem);
        align-items: center;
      }
      .panel {
        --pad: 2.25rem;
      }
    }
  `,
})
export class HomeChildren {
  protected readonly therapies = INTEGRATION_THERAPIES;
}
