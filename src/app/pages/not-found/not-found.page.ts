import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CONTACT, FOOTER_NAV } from '../../content/site';
import { PageHeader } from '../../ui/page-header';

/**
 * Not found. A calm way back, with no search box: the three places most
 * families need, then the site's own sections from the footer map.
 *
 * Note: the Worker still answers 200 for this page. A real 404 status needs
 * a shared change in src/worker.ts (described in the PR).
 */
@Component({
  selector: 'app-not-found-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [PageHeader, RouterLink],
  template: `
    <app-page-header
      title="This page could not be found"
      lede="The address may be mistyped, or the page may have moved. These links lead back to the programme."
    >
      <div class="actions">
        <a class="btn btn-primary" routerLink="/consultation">Book a consultation</a>
        <a class="btn btn-ghost" routerLink="/protocol">The protocol</a>
        <a class="btn btn-ghost" routerLink="/">Home</a>
      </div>
    </app-page-header>

    <nav class="wrap" aria-labelledby="map-h">
      <div class="map">
        <h2 id="map-h" class="h3">Everything on this site</h2>
        <div class="cols">
          @for (col of columns; track col.title) {
            <div>
              <h3 class="col-h">{{ col.title }}</h3>
              <ul role="list">
                @for (item of col.items; track item.path) {
                  <li>
                    <a [routerLink]="item.path">{{ item.label }}</a>
                  </li>
                }
              </ul>
            </div>
          }
        </div>
        <p class="small help">
          Looking for something specific? Write to
          <a [href]="'mailto:' + contact.email">{{ contact.email }}</a> and a real person will reply
          {{ contact.responseTime }}.
        </p>
      </div>
    </nav>
  `,
  styles: `
    :host {
      display: block;
    }
    .actions {
      margin-top: 0.5rem;
    }
    .map {
      padding-top: clamp(2rem, 5vw, 3rem);
      padding-bottom: clamp(4rem, 10vw, 7rem);
      border-top: 1px solid var(--line);
    }
    .cols {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(min(100%, 13rem), 1fr));
      gap: 2rem;
      margin-top: 1.5rem;
    }
    .col-h {
      margin: 0 0 0.5rem;
      font: 600 0.8125rem/1.4 var(--body);
      color: var(--muted-text);
    }
    ul {
      margin: 0;
      padding: 0;
      list-style: none;
    }
    li a {
      display: inline-flex;
      align-items: center;
      min-height: 44px;
      font-weight: 500;
    }
    .help {
      margin: 2.5rem 0 0;
    }
  `,
})
export class NotFoundPage {
  protected readonly columns = FOOTER_NAV;
  protected readonly contact = CONTACT;
}
