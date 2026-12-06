import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { STAGES } from '../../content/site';
import { MoreLink } from './more-link';
import { Tm } from './tm';

/**
 * The four protocol stages, in order, as one ruled row: each stage sits under
 * its part of a single rule that runs from rose to blue along the logo's
 * gradient, with a large Ink numeral. Colour is never the only marker
 * (manual, "Colour"): the numeral and the name carry the order.
 */
@Component({
  selector: 'section[appHomeStages]',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, MoreLink, Tm],
  template: `
    <div class="wrap">
      <div class="head split">
        <h2 class="h2" id="home-stages">The Neorgana paediatric protocol</h2>
        <p class="lede">
          Four stages, in the same order for every child. Preparation continues until your child is
          ready; the cells come last.
        </p>
      </div>
      <ol class="stages">
        @for (s of stages; track s.n) {
          <li [style.--c]="'var(--stage-' + s.n + ')'">
            <span class="n" aria-hidden="true">{{ s.n }}</span>
            <h3 class="h3">
              <span class="visually-hidden">Stage {{ s.n }}: </span><app-tm [text]="s.name" />
            </h3>
            <p>{{ s.summary }}</p>
          </li>
        }
      </ol>
      <a appMore routerLink="/protocol">Read the full protocol</a>
    </div>
  `,
  styles: `
    :host {
      display: block;
    }
    .head {
      display: grid;
      gap: 0 3rem;
      margin-bottom: clamp(2.5rem, 5vw, 4rem);
    }
    .head .lede {
      margin-bottom: 0;
    }
    .stages {
      display: grid;
      gap: 2.5rem 0;
      margin: 0 0 2.5rem;
      padding: 0;
      list-style: none;
    }
    .stages li {
      padding: 1.5rem 0 0;
      border-top: 3px solid var(--c);
    }
    .n {
      display: block;
      margin-bottom: clamp(1.25rem, 3vw, 2.5rem);
      font: 500 clamp(2.75rem, 5vw, 4rem) / 1 var(--disp);
      letter-spacing: -0.04em;
      font-variant-numeric: tabular-nums;
      color: var(--ink);
    }
    .h3 {
      margin-bottom: 0.6rem;
    }
    .stages p {
      max-width: 34ch;
      margin: 0;
      font-size: 0.9375rem;
      color: var(--ink-2);
      text-wrap: pretty;
    }
    @media (min-width: 40rem) {
      .stages {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
      .stages li {
        padding-right: 1.75rem;
      }
    }
    @media (min-width: 60rem) {
      .head {
        grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
        align-items: end;
      }
    }
    @media (min-width: 64rem) {
      .stages {
        grid-template-columns: repeat(4, minmax(0, 1fr));
      }
    }
  `,
})
export class HomeStages {
  protected readonly stages = STAGES;
}
