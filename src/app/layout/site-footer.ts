import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CONTACT, FOOTER_NAV, SITE_CLAIMS } from '../content/site';

/** Site footer: navigation by audience, contact, legal entity and the no-cookies note. */
@Component({
  selector: 'app-site-footer',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink],
  template: `
    <footer class="ftr">
      <span class="seam hem" aria-hidden="true"></span>
      <div class="wrap">
        <div class="top">
          <div class="brand">
            <img
              src="/brand/neorgana-pediatrics-logo-reversed.svg"
              alt="Neorgana Pediatric NeuroRegeneration"
              width="200"
              height="71"
            />
            <p>{{ claims.authorised }}</p>
            <a class="btn btn-primary" routerLink="/consultation">Book a consultation</a>
          </div>
          @for (col of nav; track col.title) {
            <nav class="col" [attr.aria-label]="col.title">
              <h2>{{ col.title }}</h2>
              <ul>
                @for (item of col.items; track item.path) {
                  <li><a [routerLink]="item.path">{{ item.label }}</a></li>
                }
              </ul>
            </nav>
          }
        </div>

        <div class="base">
          <p>
            {{ contact.entity }} · {{ contact.city }} ·
            <a [href]="'mailto:' + contact.email">{{ contact.email }}</a>
          </p>
          <p>This site has no cookies. · <a routerLink="/brand">Brand manual</a></p>
        </div>
      </div>
    </footer>
  `,
  styles: `
    :host {
      display: block;
    }
    .ftr {
      padding-bottom: 2rem;
      background: var(--field-deep);
      color: var(--on-field);
    }
    .seam {
      margin-bottom: clamp(3rem, 7vw, 5rem);
      border-top: 1px solid #ffffff1f;
      opacity: 0.9;
    }
    .ftr :focus-visible {
      outline-color: var(--marigold);
    }
    .ftr .btn-primary {
      background: var(--marigold);
      color: var(--ink);
      box-shadow: none;
    }
    .ftr .btn-primary::after {
      border-color: #16163a59;
    }
    .ftr .btn-primary:hover {
      background: #ffd056;
      color: var(--ink);
    }
    .top {
      display: grid;
      grid-template-columns: minmax(14rem, 1.4fr) repeat(4, minmax(0, 1fr));
      gap: 2.5rem 2rem;
    }
    .brand img {
      display: block;
      width: 12.5rem;
      height: auto;
    }
    .brand p {
      margin: 1rem 0 1.5rem;
      font-size: 0.875rem;
      color: var(--on-field-2);
    }
    h2 {
      margin: 0 0 0.75rem;
      font: 700 0.8125rem/1.4 var(--body);
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: var(--marigold);
    }
    ul {
      margin: 0;
      padding: 0;
      list-style: none;
    }
    li a {
      display: inline-block;
      padding: 0.3rem 0;
      color: var(--on-field);
      font-size: 0.9375rem;
      text-decoration: none;
    }
    li a:hover {
      color: var(--marigold);
      text-decoration: underline;
    }
    .base {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      gap: 0.5rem 2rem;
      margin-top: 3rem;
      padding-top: 1.5rem;
      border-top: 1px solid #ffffff33;
      font-size: 0.8125rem;
      color: var(--on-field-2);
    }
    .base p {
      margin: 0;
    }
    .base a {
      color: var(--on-field);
    }
    .base a:hover {
      color: var(--marigold);
    }
    @media (max-width: 64rem) {
      .top {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
      .brand {
        grid-column: 1 / -1;
      }
    }
    @media (max-width: 26rem) {
      .top {
        grid-template-columns: minmax(0, 1fr);
      }
    }
  `,
})
export class SiteFooter {
  protected readonly nav = FOOTER_NAV;
  protected readonly contact = CONTACT;
  protected readonly claims = SITE_CLAIMS;
}
