import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SITE_CLAIMS, STAGES, type StageColour } from '../../content/site';
import { Tm } from './tm';

/** One arc of the hero mark, in SVG path syntax. Angles in degrees, clockwise from 3 o'clock. */
function arc(r: number, start: number, sweep: number): string {
  const c = 240;
  const at = (deg: number) => {
    const rad = (deg * Math.PI) / 180;
    return `${(c + r * Math.cos(rad)).toFixed(1)} ${(c + r * Math.sin(rad)).toFixed(1)}`;
  };
  return `M ${at(start)} A ${r} ${r} 0 ${sweep > 180 ? 1 : 0} 1 ${at(start + sweep)}`;
}

/**
 * Decorative mark: one arc per protocol stage, inner to outer, in the stage
 * colours, opening outwards around a Rose Deep point. Authored here; no photo.
 */
const ARCS: readonly { d: string; colour: StageColour }[] = STAGES.map((s, i) => ({
  d: arc(62 + i * 50, 168 + i * 24, 272 - i * 22),
  colour: s.colour,
}));

@Component({
  selector: 'section[appHomeHero]',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, Tm],
  template: `
    <div class="wrap hero">
      <div class="copy">
        <h1 class="display" id="home-title">Paediatric NeuroRegeneration at a higher standard</h1>
        <p class="lede">
          A safety-first protocol designed for children, built around authentic Dezawa
          MuseCells<span class="tm">®</span> and carried out with participating clinics. We explain
          every step before we ask you to decide anything.
        </p>
        <div class="actions">
          <a class="btn btn-primary btn-hero" routerLink="/consultation">Book a consultation</a>
          <a class="btn btn-ghost" routerLink="/protocol">Read the protocol</a>
        </div>
      </div>

      <svg class="mark" viewBox="0 0 480 480" aria-hidden="true" focusable="false">
        @for (a of arcs; track a.colour) {
          <path [attr.d]="a.d" [attr.stroke]="'var(--' + a.colour + ')'" />
        }
        <circle cx="240" cy="240" r="15" />
      </svg>

      <ul class="proof" aria-label="Proof points">
        <li class="seal">
          <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true">
            <path
              d="M12 2.5 14.2 4.6 17.2 4.2 17.9 7.1 20.6 8.6 19.5 11.4 20.6 14.2 17.9 15.7 17.2 18.6 14.2 18.2 12 20.3 9.8 18.2 6.8 18.6 6.1 15.7 3.4 14.2 4.5 11.4 3.4 8.6 6.1 7.1 6.8 4.2 9.8 4.6Z"
            />
            <path class="tick" d="m8.4 11.6 2.5 2.4 4.8-5" />
          </svg>
          <span><app-tm [text]="claims.authorised" /></span>
        </li>
        <!-- Site claims: shown as written on the live site, unverified (open decisions D12, D10). -->
        <li class="claim">
          <span>{{ claims.patients.text }}</span>
          <span class="placeholder-note"
            >Site claim, not yet verified ({{ claims.patients.pending }})</span
          >
        </li>
        <li class="claim">
          <span>{{ claims.locations.text }}</span>
          <span class="placeholder-note"
            >Site claim, not yet verified ({{ claims.locations.pending }})</span
          >
        </li>
      </ul>
    </div>
  `,
  styles: `
    :host {
      display: block;
    }
    .hero {
      display: grid;
      grid-template-columns: minmax(0, 1fr);
      gap: 2.5rem;
      padding-block: clamp(2.5rem, 8vw, 6.5rem) clamp(1rem, 3vw, 2rem);
    }
    .display {
      max-width: 13ch;
      font-size: clamp(2.5rem, 7.2vw, 4.75rem);
    }
    .lede {
      margin-bottom: 2rem;
      max-width: 46ch;
    }
    .mark {
      display: none;
    }
    .mark path {
      fill: none;
      stroke-width: 22;
      stroke-linecap: round;
    }
    .mark circle {
      fill: var(--rose-deep);
    }
    .proof {
      display: grid;
      gap: 0;
      margin: 0;
      padding: 0;
      list-style: none;
      border-top: 1px solid var(--line-strong);
    }
    .proof li {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 0.35rem 0.75rem;
      padding-block: 1rem;
      border-bottom: 1px solid var(--line);
      font-size: 0.9375rem;
      line-height: 1.4;
    }
    .proof .seal {
      font-weight: 600;
      flex-wrap: nowrap;
    }
    .seal svg {
      flex: none;
    }
    .seal path {
      fill: #c2567814;
      stroke: var(--rose-deep);
      stroke-width: 1.4;
      stroke-linejoin: round;
    }
    .seal .tick {
      fill: none;
      stroke-linecap: round;
    }
    .claim {
      color: var(--ink-2);
    }
    @media (min-width: 40rem) {
      .proof {
        grid-template-columns: 1.2fr 1fr 1fr;
        column-gap: 1.5rem;
      }
      .proof li {
        align-content: start;
        align-items: flex-start;
        border-bottom: 0;
        padding-block: 1.25rem 0;
      }
      .claim {
        flex-direction: column;
      }
    }
    @media (min-width: 60rem) {
      .hero {
        grid-template-columns: minmax(0, 1.35fr) minmax(0, 0.65fr);
        column-gap: clamp(2rem, 5vw, 5rem);
        row-gap: clamp(3rem, 6vw, 4.5rem);
        align-items: center;
      }
      .mark {
        display: block;
        width: 100%;
        max-width: 26rem;
        justify-self: end;
      }
      .proof {
        grid-column: 1 / -1;
      }
    }
  `,
})
export class HomeHero {
  protected readonly claims = SITE_CLAIMS;
  protected readonly arcs = ARCS;
}
