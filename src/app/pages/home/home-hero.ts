import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CONTACT, SITE_CLAIMS } from '../../content/site';
import { Tm } from './tm';

/**
 * The opening: the promise, the lede and the consultation offer in its
 * working form (the action, then what it costs, how long and how). Beside
 * it, a staggered mosaic of three real photographs with the logo's ring
 * behind them. The proof points sit in a hairline strip below.
 *
 * Motion: the tiles rise once on load, and the two mosaic columns drift at
 * different rates as the hero scrolls away, only where scroll-driven
 * animation exists and motion is welcome. Without either, nothing moves.
 *
 * Photographs from the live programme site; family consent for web use is
 * open decision D14, as it is on the live site.
 */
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
          <a class="btn btn-ghost btn-hero" routerLink="/protocol">Read the protocol</a>
        </div>

        <h2 class="visually-hidden">Start with a consultation</h2>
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
        </dl>
        <p class="reply">No obligation. We reply {{ contact.responseTime }}.</p>
      </div>

      <div class="mosaic">
        <span class="ring" aria-hidden="true"></span>
        <div class="col col-a">
          <img
            class="tile"
            src="/img/neorgana-hero-smile.webp"
            alt="A young boy lying back on a pillow and laughing, with soft sensors on his forehead during a therapy session."
            width="1036"
            height="1295"
            fetchpriority="high"
          />
        </div>
        <div class="col col-b">
          <img
            class="tile"
            src="/img/neorgana-hero-family.webp"
            alt="A mother sitting on a sofa with her young son on her lap, talking."
            width="1036"
            height="1295"
          />
          <img
            class="tile"
            src="/img/neorgana-hero-therapy.webp"
            alt="A small boy in glasses standing at a table in a therapy room."
            width="1036"
            height="1295"
          />
        </div>
      </div>
    </div>

    <div class="wrap">
      <ul class="proof" aria-label="Proof points">
        <li class="seal">
          <img src="/img/seal.webp" alt="" width="778" height="168" />
          <span class="lead-text"><app-tm [text]="claims.authorised" /></span>
        </li>
        <!-- Site claims: shown as written on the live site, unverified (open decisions D12, D10). -->
        <li class="claim">
          <span class="claim-text">{{ claims.patients.text }}</span>
          <span class="placeholder-note"
            >Site claim, not yet verified ({{ claims.patients.pending }})</span
          >
        </li>
        <li class="claim">
          <span class="claim-text">{{ claims.locations.text }}</span>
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
      overflow-x: clip;
    }
    .hero {
      display: grid;
      gap: 3rem;
      padding-block: clamp(2.5rem, 6vw, 4.5rem) 0;
    }
    .display {
      font-size: clamp(2.375rem, 5vw, 4.25rem);
      letter-spacing: -0.03em;
    }
    .lede {
      max-width: 46ch;
      margin-bottom: 2rem;
    }
    .btn-ghost.btn-hero {
      min-height: 56px;
      padding-inline: 1.75rem;
      font-size: 1.0625rem;
    }
    .terms {
      display: grid;
      grid-template-columns: repeat(3, auto);
      justify-content: start;
      max-width: 34rem;
      margin: 2.5rem 0 0;
      padding-top: 1.25rem;
      border-top: 1px solid var(--line);
    }
    .terms div {
      display: grid;
      align-content: start;
      gap: 0.15rem;
      padding-right: clamp(1.25rem, 3vw, 2.25rem);
    }
    .terms div + div {
      padding-left: clamp(1.25rem, 3vw, 2.25rem);
      border-left: 1px solid var(--line);
    }
    dt {
      font-size: 0.8125rem;
      color: var(--muted-text);
    }
    dd {
      margin: 0;
      font: 500 1.0625rem/1.3 var(--disp);
      letter-spacing: -0.01em;
    }
    .reply {
      margin: 1rem 0 0;
      font-size: 0.875rem;
      color: var(--muted-text);
    }

    /* The mosaic: one tall tile and a lower column of two, with the ring behind. */
    .mosaic {
      position: relative;
      isolation: isolate;
      display: grid;
      grid-template-columns: 1.32fr 1fr;
      gap: clamp(0.625rem, 1.4vw, 1rem);
      aspect-ratio: 1 / 1.02;
      width: 100%;
      max-width: 36rem;
      justify-self: center;
    }
    .col {
      display: grid;
      min-height: 0;
      gap: inherit;
    }
    .col-a {
      padding-bottom: 14%;
    }
    .col-b {
      grid-template-rows: 1.2fr 1fr;
      padding-top: 22%;
    }
    .tile {
      display: block;
      width: 100%;
      height: 100%;
      min-height: 0;
      object-fit: cover;
      border-radius: clamp(1.125rem, 2.4vw, 1.75rem);
      background: var(--wash);
    }
    .col-a .tile {
      object-position: 58% 40%;
    }
    .col-b .tile:first-child {
      object-position: 45% 30%;
    }
    .col-b .tile:last-child {
      object-position: 50% 28%;
    }
    .ring {
      position: absolute;
      z-index: -1;
      left: -13%;
      bottom: -3%;
      width: 66%;
      aspect-ratio: 1;
      border-radius: 50%;
      background: var(--ring);
      mask: radial-gradient(farthest-side, transparent 88%, #000 calc(88% + 1px));
    }

    .proof {
      display: grid;
      margin: clamp(2.5rem, 6vw, 4.5rem) 0 0;
      padding: 0;
      border-top: 1px solid var(--line);
      list-style: none;
    }
    .proof li {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 0.5rem 0.85rem;
      padding-block: 1.25rem;
      border-bottom: 1px solid var(--line);
      font-size: 0.9375rem;
      line-height: 1.4;
      color: var(--ink-2);
    }
    /* The verified proof leads; the two unverified claims step down beside it. */
    .seal img {
      width: 13.5rem;
      height: auto;
    }
    .lead-text {
      font: 500 clamp(1.25rem, 2vw, 1.5rem) / 1.2 var(--disp);
      letter-spacing: -0.02em;
      color: var(--ink);
    }
    .claim-text {
      font: 500 1.0625rem/1.3 var(--disp);
      letter-spacing: -0.01em;
      color: var(--ink-2);
    }
    @media (min-width: 40rem) {
      .proof {
        grid-template-columns: 1.6fr 1fr 1fr;
        column-gap: 2rem;
      }
      .proof {
        border-bottom: 1px solid var(--line);
      }
      .proof li {
        flex-direction: column;
        align-items: flex-start;
        justify-content: center;
        gap: 0.6rem;
        padding-block: 2rem;
        border-bottom: 0;
      }
      .seal {
        gap: 1rem;
      }
    }
    @media (max-width: 30rem) {
      .actions .btn {
        flex: 1 1 100%;
      }
      .terms {
        grid-template-columns: minmax(0, 1fr);
        padding-top: 0;
      }
      .terms div,
      .terms div + div {
        grid-template-columns: 5.5rem minmax(0, 1fr);
        align-items: baseline;
        padding: 0.8rem 0;
        border-left: 0;
        border-bottom: 1px solid var(--line);
      }
    }
    @media (min-width: 64rem) {
      .hero {
        grid-template-columns: minmax(0, 1.12fr) minmax(0, 0.88fr);
        column-gap: clamp(2.5rem, 5vw, 5rem);
        align-items: center;
        padding-top: clamp(3rem, 5vw, 4.5rem);
      }
      .mosaic {
        justify-self: end;
      }
    }

    @media (prefers-reduced-motion: no-preference) {
      .tile,
      .ring {
        animation: rise 1.1s var(--ease) both;
      }
      .col-b .tile:first-child {
        animation-delay: 0.12s;
      }
      .col-b .tile:last-child {
        animation-delay: 0.24s;
      }
      .ring {
        animation-name: ring-in;
        animation-duration: 1.6s;
        animation-delay: 0.2s;
      }
      @supports (animation-timeline: scroll()) {
        .col-a {
          animation: drift-a linear both;
          animation-timeline: scroll(root);
          animation-range: 0 100vh;
        }
        .col-b {
          animation: drift-b linear both;
          animation-timeline: scroll(root);
          animation-range: 0 100vh;
        }
      }
    }
    @keyframes rise {
      from {
        translate: 0 2.5rem;
        clip-path: inset(22% 0 0 0 round 1.75rem);
      }
      to {
        translate: 0 0;
        clip-path: inset(0 0 0 0 round 1.75rem);
      }
    }
    @keyframes ring-in {
      from {
        opacity: 0;
        scale: 0.82;
        rotate: -40deg;
      }
    }
    @keyframes drift-a {
      to {
        transform: translateY(2.5rem);
      }
    }
    @keyframes drift-b {
      to {
        transform: translateY(-3rem);
      }
    }
  `,
})
export class HomeHero {
  protected readonly claims = SITE_CLAIMS;
  protected readonly contact = CONTACT;
}
