import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CONTACT } from '../../content/site';

/** The closing call to action: what the consultation is, plainly, then the one action. */
@Component({
  selector: 'section[appHomeConsultation]',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink],
  template: `
    <div class="wrap cta">
      <div class="copy">
        <h2 class="h1" id="home-consultation">Book a complimentary consultation</h2>
        <p class="lede">
          One hour with a Neorgana programme consultant, to review whether the programme may suit
          your child. Bring every question you have. None of them is a burden.
        </p>
        <div class="actions">
          <a class="btn btn-primary btn-hero" routerLink="/consultation">
            Book a consultation
            <svg viewBox="0 0 20 20" aria-hidden="true">
              <path
                d="M4 10h11M11 5.5 15.5 10 11 14.5"
                fill="none"
                stroke="currentColor"
                stroke-width="1.6"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </a>
        </div>
        <p class="aside">
          You may add your child's medical records when you book, if you wish. Only the clinical
          team reviews them. Prefer to write first? <a routerLink="/contact">Contact us</a>.
        </p>
      </div>
      <dl class="terms">
        <div>
          <dt>Cost</dt>
          <dd>Complimentary</dd>
        </div>
        <div>
          <dt>Length</dt>
          <dd>One hour</dd>
        </div>
        <div>
          <dt>Format</dt>
          <dd>Video or telephone</dd>
        </div>
        <div>
          <dt>Obligation</dt>
          <dd>None. It is a candidacy review.</dd>
        </div>
        <div>
          <dt>Reply</dt>
          <dd>We reply {{ contact.responseTime }}</dd>
        </div>
      </dl>
    </div>
  `,
  styles: `
    :host {
      display: block;
    }
    .cta {
      display: grid;
      gap: 3rem;
    }
    .h1 {
      max-width: 14ch;
    }
    .lede {
      margin-bottom: 2rem;
    }
    .aside {
      max-width: 52ch;
      margin: 1.75rem 0 0;
      font-size: 0.9375rem;
      color: var(--on-field-2);
    }
    .terms {
      margin: 0;
      border-top: 1px solid var(--line);
    }
    .terms div {
      display: grid;
      grid-template-columns: 8rem minmax(0, 1fr);
      gap: 1rem;
      align-items: baseline;
      padding-block: 1.1rem;
      border-bottom: 1px solid var(--line);
    }
    dt {
      font-size: 0.875rem;
      color: var(--on-field-2);
    }
    dd {
      margin: 0;
      font-family: var(--disp);
      font-weight: 500;
      font-size: 1.25rem;
      line-height: 1.3;
      letter-spacing: -0.012em;
    }
    @media (max-width: 30rem) {
      .actions .btn {
        width: 100%;
      }
    }
    @media (min-width: 60rem) {
      .cta {
        grid-template-columns: minmax(0, 1.1fr) minmax(0, 0.9fr);
        gap: clamp(3rem, 7vw, 6rem);
        align-items: center;
      }
    }
  `,
})
export class HomeConsultation {
  protected readonly contact = CONTACT;
}
