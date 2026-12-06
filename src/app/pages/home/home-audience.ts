import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CONDITIONS } from '../../content/site';
import { MoreLink } from './more-link';

/** Who the programme is for. Conditions are named, never framed as treated or cured. */
@Component({
  selector: 'section[appHomeAudience]',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, MoreLink],
  template: `
    <div class="wrap grid">
      <div class="intro">
        <h2 class="h2" id="home-audience">Who the programme is for</h2>
        <p class="lede">
          Families who come to us have a child living with a complex neurological condition. These
          are the conditions they most often ask us about.
        </p>
        <p class="note">
          A condition on this list is not a promise of treatment or of any outcome. Candidacy is
          decided by qualified medical professionals, after a clinical review of your child's
          records.
        </p>
        <a appMore routerLink="/faq">Questions families ask about candidacy</a>
      </div>
      <ul class="conditions">
        @for (c of conditions; track c) {
          <li>{{ c }}</li>
        }
      </ul>
    </div>
  `,
  styles: `
    :host {
      display: block;
    }
    .grid {
      display: grid;
      gap: 2.5rem;
    }
    .note {
      max-width: 52ch;
      margin: 0 0 0.75rem;
      color: var(--ink-2);
    }
    .conditions {
      margin: 0;
      padding: 0;
      border-top: 1px solid var(--line);
      list-style: none;
    }
    .conditions li {
      display: flex;
      align-items: center;
      gap: 1rem;
      padding-block: clamp(1rem, 2vw, 1.4rem);
      border-bottom: 1px solid var(--line);
      font-family: var(--disp);
      font-size: clamp(1.375rem, 2.6vw, 2rem);
      font-weight: 500;
      line-height: 1.2;
      letter-spacing: -0.02em;
    }
    /* A small ring: the logo's "o" as the list marker. */
    .conditions li::before {
      content: '';
      flex: none;
      width: 0.6em;
      height: 0.6em;
      border-radius: 50%;
      background: var(--ring);
      mask: radial-gradient(farthest-side, transparent 66%, #000 calc(66% + 0.5px));
    }
    @media (min-width: 60rem) {
      .grid {
        grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
        gap: clamp(3rem, 7vw, 6rem);
        align-items: center;
      }
    }
  `,
})
export class HomeAudience {
  protected readonly conditions = CONDITIONS;
}
