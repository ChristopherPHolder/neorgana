import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MoreLink } from './more-link';

/** Part four of the case: oversight beyond the cells, as a ruled list of commitments. */
@Component({
  selector: 'section[appHomeOversight]',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, MoreLink],
  template: `
    <div class="wrap ov">
      <div class="head">
        <h2 class="h2" id="home-oversight">Oversight beyond the cells</h2>
        <p class="lede">
          Authentic cells are the start, not the whole of safety. It also depends on who is in the
          room and what they are ready for.
        </p>
        <a appMore routerLink="/safety">Read about safety and oversight</a>
      </div>
      <dl class="rows">
        <div>
          <dt>Emergency readiness</dt>
          <dd>
            Every clinic is prepared for an emergency, and the team includes a physician in
            emergency medicine.
          </dd>
        </div>
        <div>
          <dt>Anaesthesiology</dt>
          <dd>An anaesthesiologist is part of the clinical team.</dd>
        </div>
        <div>
          <dt>Biologic handling</dt>
          <dd>The cells are handled according to the local rules where each clinic operates.</dd>
        </div>
        <div>
          <dt>Medical decisions</dt>
          <dd>
            Candidacy and every treatment decision are made by qualified medical professionals.
          </dd>
        </div>
      </dl>
    </div>
  `,
  styles: `
    :host {
      display: block;
    }
    .ov {
      display: grid;
      gap: 2.5rem;
    }
    .head {
      max-width: 44rem;
    }
    .rows {
      margin: 0;
      border-top: 1px solid var(--line);
    }
    .rows div {
      display: grid;
      gap: 0.25rem;
      padding-block: 1.4rem;
      border-bottom: 1px solid var(--line);
    }
    dt {
      font-family: var(--disp);
      font-weight: 500;
      font-size: 1.1875rem;
      line-height: 1.3;
      letter-spacing: -0.012em;
    }
    dd {
      margin: 0;
      color: var(--ink-2);
      text-wrap: pretty;
    }
    @media (min-width: 48rem) {
      .rows div {
        grid-template-columns: 14rem minmax(0, 1fr);
        gap: 2rem;
        align-items: baseline;
      }
    }
    @media (min-width: 60rem) {
      .ov {
        grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.2fr);
        gap: clamp(3rem, 7vw, 6rem);
        align-items: start;
      }
    }
  `,
})
export class HomeOversight {}
