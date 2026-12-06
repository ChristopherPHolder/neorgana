import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SiteFooter } from './site-footer';
import { SiteHeader } from './site-header';

/** Frame for every public page: skip link, header, page, footer. */
@Component({
  selector: 'app-site-shell',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterOutlet, SiteHeader, SiteFooter],
  template: `
    <a class="skip" href="#main">Skip to content</a>
    <app-site-header />
    <main id="main" tabindex="-1">
      <router-outlet />
    </main>
    <app-site-footer />
  `,
  styles: `
    :host {
      display: block;
    }
    main {
      outline: none;
    }
    .skip {
      position: absolute;
      top: -100px;
      left: 1rem;
      z-index: 30;
      padding: 0.6rem 1rem;
      border-radius: 999px;
      background: var(--ink);
      color: var(--paper);
    }
    .skip:focus {
      top: 0.75rem;
      color: var(--paper);
    }
  `,
})
export class SiteShell {}
