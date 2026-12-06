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
      <div class="side">
        <!-- Photograph from the live programme site; family consent for web use is open decision D14. -->
        <img
          class="photo"
          src="/img/neorgana-hero-family.webp"
          alt="A mother sitting on a sofa with her young son on her lap, talking."
          width="1036"
          height="1295"
          loading="lazy"
        />
        <ul class="conditions">
          @for (c of conditions; track c) {
            <li>{{ c }}</li>
          }
        </ul>
      </div>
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
    .photo {
      display: block;
      width: 100%;
      height: auto;
      aspect-ratio: 3 / 2;
      margin-bottom: 1.5rem;
      object-fit: cover;
      object-position: 50% 25%;
      border-radius: var(--radius-l);
    }
    .conditions {
      margin: 0;
      padding: 0;
      list-style: none;
    }
    .conditions li {
      display: flex;
      align-items: baseline;
      gap: 0.85rem;
      padding-block: 1rem;
      border-bottom: 1px solid var(--line);
      font-family: var(--disp);
      font-size: clamp(1.375rem, 2.6vw, 1.875rem);
      font-weight: 500;
      line-height: 1.2;
      letter-spacing: -0.015em;
    }
    .conditions li::before {
      content: '';
      flex: none;
      width: 0.875rem;
      height: 0.875rem;
      background: url('/img/stitch/x-action.svg') center / contain no-repeat;
    }
    @media (min-width: 60rem) {
      .grid {
        grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
        gap: clamp(3rem, 7vw, 6rem);
        align-items: start;
      }
      .grid {
        align-items: center;
      }
    }
  `,
})
export class HomeAudience {
  protected readonly conditions = CONDITIONS;
}
