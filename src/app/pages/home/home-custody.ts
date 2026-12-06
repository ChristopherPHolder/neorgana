import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CUSTODY_STEPS } from '../../content/site';
import { MoreLink } from './more-link';

/**
 * Part two of the case: the five-step chain of custody. Each step is a ring
 * marker on one line, in order. The page's signature motion: the line draws
 * from rose to blue and each ring fills as the line reaches it, across the
 * row on wide screens and down the column on a phone. It runs only where
 * scroll-driven animation exists and motion is welcome; without either, the
 * line is drawn and the rings are filled.
 */
@Component({
  selector: 'section[appHomeCustody]',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, MoreLink],
  template: `
    <div class="wrap">
      <div class="head">
        <h2 class="h2" id="home-custody">Your child's cells: tracked at every step</h2>
        <p class="lede">
          Each batch is documented from the laboratory to your child in five steps. The clinic must
          confirm before any administration. Nothing is left to assumption.
        </p>
      </div>
      <ol class="stepper">
        @for (s of steps; track s.n) {
          <li [style.--i]="s.n - 1">
            <span class="ring-mark" aria-hidden="true">{{ s.n }}</span>
            <span class="name">{{ s.name }}</span>
            <span class="gloss">{{ s.gloss }}</span>
          </li>
        }
      </ol>
      <a appMore routerLink="/chain-of-custody">See what is recorded at each step</a>
    </div>
  `,
  styles: `
    :host {
      display: block;
      --dot: 3.75rem;
      --gap: 2rem;
      --ring-fill: var(--card);
    }
    .head {
      max-width: 44rem;
      margin-bottom: clamp(2.5rem, 5vw, 4rem);
    }
    .stepper {
      position: relative;
      display: grid;
      gap: var(--gap);
      margin: 0 0 2.5rem;
      padding: 0;
      list-style: none;
    }
    .stepper li {
      position: relative;
      display: grid;
      grid-template-columns: var(--dot) minmax(0, 1fr);
      column-gap: 1.1rem;
      row-gap: 0.15rem;
      /* Where this step sits on the rose-to-blue run, for its part of the line. */
      --from: color-mix(in oklab, var(--action) calc(var(--i) * 25%), var(--rose));
      --to: color-mix(in oklab, var(--action) calc(var(--i) * 25% + 25%), var(--rose));
    }
    /* On a phone the line runs down the column, one segment between each pair of rings. */
    .stepper li:not(:last-child)::after {
      content: '';
      position: absolute;
      top: var(--dot);
      bottom: calc(-1 * var(--gap));
      left: calc(var(--dot) / 2 - 1px);
      width: 2px;
      background: linear-gradient(180deg, var(--from), var(--to));
      transform-origin: top;
    }
    .ring-mark {
      grid-row: span 2;
      position: relative;
      z-index: 1;
      width: var(--dot);
      height: var(--dot);
      border-width: 2px;
      font-size: 1.25rem;
    }
    .name {
      padding-top: 0.85rem;
      font-family: var(--disp);
      font-weight: 500;
      font-size: 1.25rem;
      line-height: 1.25;
      letter-spacing: -0.015em;
    }
    .gloss {
      font-size: 0.9375rem;
      line-height: 1.5;
      color: var(--ink-2);
      text-wrap: pretty;
    }
    @media (min-width: 60rem) {
      .stepper {
        grid-template-columns: repeat(5, minmax(0, 1fr));
      }
      .stepper::before {
        content: '';
        position: absolute;
        top: calc(var(--dot) / 2 - 1px);
        left: calc(var(--dot) / 2);
        right: calc(20% - var(--dot) / 2);
        height: 2px;
        background: linear-gradient(90deg, var(--rose), var(--action));
        transform-origin: left;
      }
      .stepper li:not(:last-child)::after {
        display: none;
      }
      .stepper li {
        grid-template-columns: minmax(0, 1fr);
        align-content: start;
        row-gap: 0.5rem;
      }
      .ring-mark {
        grid-row: auto;
        margin-bottom: 1rem;
      }
      .name {
        padding-top: 0;
      }
    }
    @media (prefers-reduced-motion: no-preference) {
      @supports (animation-timeline: view()) {
        .ring-mark {
          animation: fill linear both;
          animation-timeline: view();
          animation-range: entry 60% cover 30%;
        }
        .stepper li:not(:last-child)::after {
          animation: draw-down linear both;
          animation-timeline: view();
          animation-range: entry 40% cover 38%;
        }
      }
    }
    @media (prefers-reduced-motion: no-preference) and (min-width: 60rem) {
      @supports (animation-timeline: view()) {
        .stepper {
          view-timeline: --custody block;
        }
        .stepper::before {
          animation: draw linear both;
          animation-timeline: --custody;
          animation-range: cover 10% cover 48%;
        }
        /* Ring i sits a quarter of the line further on, so it fills as the line arrives. */
        .ring-mark {
          animation-timeline: --custody;
          animation-range: cover calc(8% + var(--i) * 9.5%) cover calc(12% + var(--i) * 9.5%);
        }
      }
    }
    @keyframes draw {
      from {
        scale: 0 1;
      }
    }
    @keyframes draw-down {
      from {
        scale: 1 0;
      }
    }
    @keyframes fill {
      from {
        --ring-fill: var(--wash);
        opacity: 0.35;
        scale: 0.86;
      }
    }
  `,
})
export class HomeCustody {
  protected readonly steps = CUSTODY_STEPS;
}
