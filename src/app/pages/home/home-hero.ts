import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CONTACT, SITE_CLAIMS } from '../../content/site';
import { Tm } from './tm';

/**
 * The yoke: the añil field carries the promise, a real photograph from the
 * programme and the consultation offer in its working form (what it costs,
 * how long, how, and the one action). A stitched seam closes the yoke; the
 * proof points sit on cotton below it.
 *
 * Photograph from the live programme site; family consent for web use is
 * open decision D14, as it is on the live site.
 */
@Component({
  selector: 'section[appHomeHero]',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, Tm],
  template: `
    <div class="yoke">
      <div class="wrap hero">
        <div class="copy">
          <h1 class="display" id="home-title">Paediatric NeuroRegeneration at a higher standard</h1>
          <p class="lede">
            A safety-first protocol designed for children, built around authentic Dezawa
            MuseCells<span class="tm">®</span> and carried out with participating clinics. We
            explain every step before we ask you to decide anything.
          </p>

          <div class="offer">
            <h2 class="offer-title">Start with a consultation</h2>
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
            <div class="actions">
              <a class="btn btn-primary btn-hero" routerLink="/consultation">Book a consultation</a>
              <a class="btn btn-ghost" routerLink="/protocol">Read the protocol</a>
            </div>
            <p class="reply">No obligation. We reply {{ contact.responseTime }}.</p>
          </div>
        </div>

        <figure class="photo">
          <img
            src="/img/neorgana-hero-smile.webp"
            alt="A young boy lying back on a pillow and laughing, with soft sensors on his forehead during a therapy session."
            width="1036"
            height="1295"
            fetchpriority="high"
          />
          <img class="flower" src="/img/stitch/flower.svg" alt="" width="42" height="42" />
        </figure>
      </div>
    </div>
    <span class="seam" aria-hidden="true"></span>

    <div class="wrap">
      <ul class="proof" aria-label="Proof points">
        <li class="seal">
          <img src="/img/seal.webp" alt="" width="778" height="168" />
          <span><app-tm [text]="claims.authorised" /></span>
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
    }
    .yoke {
      overflow: clip;
    }
    .hero {
      display: grid;
      gap: 2.5rem;
      padding-block: clamp(2.5rem, 7vw, 5.5rem) 0;
    }
    .display {
      max-width: 12ch;
      font-size: clamp(2.5rem, 6.4vw, 4.6rem);
      color: var(--on-field);
    }
    .lede {
      max-width: 44ch;
      margin-bottom: 2rem;
    }
    .offer {
      max-width: 34rem;
      padding-top: 1.5rem;
      border-top: 2px dashed #ffffff59;
    }
    .offer-title {
      margin: 0 0 0.75rem;
      font: 700 1.125rem/1.3 var(--disp);
      color: var(--marigold);
    }
    .terms {
      display: grid;
      grid-template-columns: repeat(3, auto);
      justify-content: start;
      gap: 0.25rem 2rem;
      margin: 0 0 1.5rem;
    }
    .terms div {
      display: grid;
      align-content: start;
      gap: 0.1rem;
    }
    dt {
      font-size: 0.8125rem;
      font-weight: 600;
      color: var(--on-field-2);
    }
    dd {
      margin: 0;
      font: 600 1.0625rem/1.3 var(--disp);
      color: var(--on-field);
    }
    .reply {
      margin: 1rem 0 0;
      font-size: 0.9375rem;
      color: var(--on-field-2);
    }
    .photo {
      position: relative;
      margin: 0;
      align-self: end;
    }
    .photo img:first-child {
      display: block;
      width: 100%;
      height: auto;
      aspect-ratio: 4 / 3;
      object-fit: cover;
      object-position: 50% 30%;
      border: 10px solid var(--paper);
      border-bottom: 0;
      border-radius: var(--radius-l) var(--radius-l) 0 0;
    }
    .flower {
      position: absolute;
      top: -1.25rem;
      left: -0.25rem;
      width: 3.5rem;
      height: auto;
    }
    .seam {
      background-color: var(--paper);
    }
    .proof {
      display: grid;
      margin: 0;
      padding: 0;
      list-style: none;
    }
    .proof li {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 0.4rem 0.75rem;
      padding-block: 1.1rem;
      border-bottom: 1px solid var(--line);
      font-size: 0.9375rem;
      line-height: 1.4;
    }
    .seal {
      font-weight: 600;
    }
    .seal img {
      width: 9.5rem;
      height: auto;
    }
    .claim-text {
      font: 700 1.25rem/1.2 var(--disp);
      letter-spacing: -0.01em;
    }
    @media (min-width: 40rem) {
      .proof {
        grid-template-columns: 1.3fr 1fr 1fr;
        column-gap: 2rem;
        padding-block: 1.5rem 0.5rem;
      }
      .proof li {
        flex-direction: column;
        align-items: flex-start;
        border-bottom: 0;
      }
    }
    @media (max-width: 30rem) {
      .terms {
        gap: 0.25rem 1.25rem;
      }
      .actions .btn {
        flex: 1 1 100%;
      }
    }
    @media (min-width: 60rem) {
      .hero {
        grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr);
        column-gap: clamp(2.5rem, 5vw, 5rem);
        padding-top: clamp(3.5rem, 6vw, 5.5rem);
      }
      .copy {
        padding-bottom: clamp(3rem, 5vw, 4.5rem);
      }
      .photo {
        align-self: stretch;
        display: flex;
      }
      .photo img:first-child {
        flex: 1;
        min-height: 100%;
        aspect-ratio: auto;
      }
      .flower {
        top: -1.75rem;
        left: -1.75rem;
        width: 4.5rem;
      }
    }
  `,
})
export class HomeHero {
  protected readonly claims = SITE_CLAIMS;
  protected readonly contact = CONTACT;
}
