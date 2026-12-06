import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CUSTODY_STEPS } from '../../content/site';
import { MoreLink } from './more-link';

/**
 * Part two of the case: the five-step chain of custody, sewn. Each step is a
 * square marker on one running stitch, the way a counted thread advances.
 * The page's one motion moment: on wide screens the stitch sews itself as
 * the stepper scrolls into view, only where scroll-driven animation exists
 * and motion is welcome. Without either, the stitch is simply there.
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
          <li>
            <span class="dot" aria-hidden="true">0{{ s.n }}</span>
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
      --dot: 3rem;
    }
    .head {
      max-width: 44rem;
      margin-bottom: clamp(2rem, 5vw, 3.5rem);
    }
    .stepper {
      position: relative;
      display: grid;
      gap: 1.75rem;
      margin: 0 0 2rem;
      padding: 0;
      list-style: none;
    }
    .stepper li {
      position: relative;
      display: grid;
      grid-template-columns: var(--dot) minmax(0, 1fr);
      column-gap: 1rem;
      row-gap: 0.15rem;
    }
    .stepper li:not(:last-child)::after {
      content: '';
      position: absolute;
      top: var(--dot);
      bottom: -1.75rem;
      left: calc(var(--dot) / 2 - 1px);
      width: 3px;
      background: repeating-linear-gradient(180deg, var(--action) 0 9px, transparent 9px 15px);
    }
    .dot {
      grid-row: span 2;
      display: grid;
      place-items: center;
      width: var(--dot);
      height: var(--dot);
      position: relative;
      z-index: 1;
      border-radius: var(--radius-s);
      background: var(--field);
      box-shadow: 0 0 0 5px var(--wash);
      font-family: var(--disp);
      font-weight: 700;
      font-size: 1rem;
      font-variant-numeric: tabular-nums;
      color: var(--on-field);
    }
    .name {
      padding-top: 0.6rem;
      font-family: var(--disp);
      font-weight: 600;
      font-size: 1.125rem;
      line-height: 1.25;
    }
    .gloss {
      font-family: var(--serif);
      font-style: italic;
      font-size: 1.0625rem;
      line-height: 1.45;
      color: var(--ink-2);
    }
    @media (min-width: 60rem) {
      .stepper {
        grid-template-columns: repeat(5, minmax(0, 1fr));
        gap: 1.5rem;
      }
      .stepper::before {
        content: '';
        position: absolute;
        top: calc(var(--dot) / 2 - 1px);
        left: calc(var(--dot) / 2);
        right: calc(20% - var(--dot) / 2);
        height: 3px;
        background: repeating-linear-gradient(90deg, var(--action) 0 12px, transparent 12px 20px);
        transform-origin: left;
      }
      .stepper li::after {
        display: none;
      }
      .stepper li {
        grid-template-columns: minmax(0, 1fr);
        align-content: start;
        row-gap: 0.5rem;
      }
      .dot {
        grid-row: auto;
        margin-bottom: 0.5rem;
      }
      .name {
        padding-top: 0;
      }
    }
    @media (prefers-reduced-motion: no-preference) and (min-width: 60rem) {
      @supports (animation-timeline: view()) {
        .stepper::before {
          animation: draw linear both;
          animation-timeline: view();
          animation-range: entry 10% cover 40%;
        }
      }
    }
    @keyframes draw {
      from {
        scale: 0 1;
      }
    }
  `,
})
export class HomeCustody {
  protected readonly steps = CUSTODY_STEPS;
}
