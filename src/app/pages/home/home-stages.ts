import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { STAGES } from '../../content/site';
import { MoreLink } from './more-link';
import { Tm } from './tm';

/**
 * The four protocol stages, in order. Each stage keeps its number, name and
 * thread together: a cross-stitch flower in the stage colour beside an Ink
 * numeral. The colour is never the only marker (manual, "Colour").
 */
@Component({
  selector: 'section[appHomeStages]',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, MoreLink, Tm],
  template: `
    <div class="wrap">
      <div class="head">
        <h2 class="h2" id="home-stages">The Neorgana paediatric protocol</h2>
        <p class="lede">
          Four stages, in the same order for every child. Preparation continues until your child is
          ready; the cells come last.
        </p>
      </div>
      <ol class="stages">
        @for (s of stages; track s.n) {
          <li [style.--c]="'var(--' + s.colour + ')'">
            <span class="n" aria-hidden="true"><span class="flower"></span>{{ s.n }}</span>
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
      max-width: 44rem;
      margin-bottom: clamp(2rem, 5vw, 3rem);
    }
    .stages {
      display: grid;
      gap: 2rem;
      margin: 0 0 2rem;
      padding: 0;
      list-style: none;
    }
    .stages li {
      padding: 1.5rem;
      border: 1px solid var(--line);
      border-radius: var(--radius);
      background: var(--card);
    }
    .n {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      margin-bottom: 1rem;
      font-family: var(--disp);
      font-weight: 800;
      font-size: clamp(2.75rem, 5vw, 3.5rem);
      line-height: 1;
      letter-spacing: -0.03em;
      font-variant-numeric: tabular-nums;
      color: var(--ink);
    }
    .flower {
      width: 2.625rem;
      height: 2.625rem;
      background: var(--c);
      mask: url('/img/stitch/flower.svg') center / contain no-repeat;
    }
    .h3 {
      margin-bottom: 0.6rem;
    }
    .stages p {
      margin: 0;
      color: var(--ink-2);
      text-wrap: pretty;
    }
    @media (min-width: 40rem) {
      .stages {
        grid-template-columns: repeat(2, minmax(0, 1fr));
        column-gap: 1.5rem;
      }
    }
    @media (min-width: 64rem) {
      .stages {
        grid-template-columns: repeat(4, minmax(0, 1fr));
        column-gap: 1rem;
      }
    }
  `,
})
export class HomeStages {
  protected readonly stages = STAGES;
}
