import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TEAM } from '../../content/site';
import { MoreLink } from './more-link';

/** Team preview: named clinicians, their portraits from the live site, and their roles. */
@Component({
  selector: 'section[appHomeTeam]',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, MoreLink],
  template: `
    <div class="wrap">
      <div class="head">
        <h2 class="h2" id="home-team">The clinical team</h2>
        <p class="lede">
          Named clinicians, each with their own training and licence. You will know who is
          responsible for your child at every stage.
        </p>
      </div>
      <ul class="people">
        @for (p of team; track p.name) {
          <li>
            @if (p.portrait) {
              <img
                class="portrait"
                [src]="p.portrait"
                alt=""
                width="640"
                height="800"
                loading="lazy"
              />
            }
            <h3 class="h3">{{ p.name }}</h3>
            <p class="role">{{ p.role }}</p>
            <p class="focus">{{ p.focus }}</p>
          </li>
        }
      </ul>
      <div class="foot">
        <a appMore routerLink="/team">Meet the clinical team</a>
      </div>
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
    .people {
      display: grid;
      gap: 0;
      margin: 0 0 1.5rem;
      padding: 0;
      list-style: none;
    }
    .people li {
      padding-block: 1.5rem;
    }
    .portrait {
      display: block;
      width: 100%;
      height: auto;
      aspect-ratio: 4 / 5;
      margin-bottom: 1.25rem;
      object-fit: cover;
      object-position: 50% 20%;
      border-radius: var(--radius-l);
      background: var(--wash);
    }
    .h3 {
      font-size: clamp(1.25rem, 2.2vw, 1.5rem);
    }
    .role {
      margin: 0 0 0.35rem;
      font-weight: 600;
      color: var(--ink);
    }
    .focus {
      margin: 0;
      color: var(--ink-2);
    }
    .foot {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 0.5rem 1.5rem;
    }
    @media (max-width: 59.99rem) {
      .people li {
        display: grid;
        grid-template-columns: 7.5rem minmax(0, 1fr);
        column-gap: 1.25rem;
        align-items: start;
        border-top: 1px solid var(--line);
      }
      .portrait {
        grid-row: span 3;
        margin: 0;
      }
    }
    @media (min-width: 60rem) {
      .people {
        grid-template-columns: repeat(3, minmax(0, 1fr));
        column-gap: clamp(1.5rem, 3vw, 3rem);
      }
      .people li {
        padding-top: 0;
      }
    }
  `,
})
export class HomeTeam {
  protected readonly team = TEAM;
}
