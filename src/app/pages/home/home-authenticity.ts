import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MoreLink } from './more-link';

/** Part one of the case: authentic Dezawa MuseCells® and the challenge to every clinic. */
@Component({
  selector: 'section[appHomeAuthenticity]',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, MoreLink],
  template: `
    <div class="wrap auth">
      <h2 class="h1" id="home-authenticity">The word “Muse” on its own carries no guarantee</h2>
      <div class="body">
        <p>
          Dezawa MuseCells<span class="tm">®</span> come from the work of Dr. Mari Dezawa and her
          team at Tohoku University, first published in PNAS in 2010. MuseCell Innovations<span
            class="tm"
            >®</span
          >
          (MCI) owns the intellectual property for isolating and enriching authentic Muse cells, and
          authorises distribution only through approved partners.
        </p>
        <p>
          Neorgana<span class="tm">®</span> is one of those partners. Many products use the name
          “Muse”. The name alone tells you nothing about where the cells came from.
        </p>
        <a appMore routerLink="/authenticity">How to check where a clinic's cells come from</a>
      </div>
      <blockquote class="challenge">
        <p>“Ask them to show you where the cells came from, and to prove it for your child.”</p>
        <footer>What we ask every family to put to every clinic, including ours.</footer>
      </blockquote>
    </div>
  `,
  styles: `
    :host {
      display: block;
    }
    .auth {
      display: grid;
      gap: 2rem;
    }
    .h1 {
      max-width: 16ch;
      margin: 0;
    }
    .body {
      max-width: 58ch;
    }
    .body p {
      margin: 0 0 1rem;
      color: var(--ink-2);
      text-wrap: pretty;
    }
    /* The challenge: the one statement on the page set on the logo's rose. */
    .challenge {
      margin: 0;
      padding: clamp(1.75rem, 4vw, 3rem);
      border-radius: var(--radius-l);
      background: var(--rose-wash);
      color: var(--ink);
    }
    .challenge p {
      margin: 0 0 1.25rem;
      font-family: var(--disp);
      font-weight: 500;
      font-size: clamp(1.5rem, 2.9vw, 2.25rem);
      line-height: 1.18;
      letter-spacing: -0.025em;
      text-wrap: balance;
    }
    .challenge footer {
      font-size: 0.9375rem;
      color: var(--ink-2);
    }
    @media (min-width: 60rem) {
      .auth {
        grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
        column-gap: clamp(3rem, 7vw, 6rem);
        row-gap: 3rem;
      }
      .h1 {
        grid-column: 1 / -1;
        max-width: 20ch;
      }
      .challenge {
        align-self: start;
      }
    }
  `,
})
export class HomeAuthenticity {}
