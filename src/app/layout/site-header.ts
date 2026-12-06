import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { filter } from 'rxjs';
import { PRIMARY_NAV } from '../content/site';

/**
 * Site header: wordmark, primary navigation and the one primary action.
 * Below 64rem the navigation folds into a sheet behind a "Menu" button.
 */
@Component({
  selector: 'app-site-header',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, RouterLinkActive],
  host: {
    '(document:keydown.escape)': 'open.set(false)',
    '[class.menu-open]': 'open()',
  },
  template: `
    <header class="hdr">
      <div class="hdr-in wrap">
        <a class="logo" routerLink="/" aria-label="Neorgana Pediatrics, home">
          <img src="/brand/neorgana-pediatrics-logo.svg" alt="" width="180" height="64" />
        </a>

        <nav id="site-nav" class="nav" [class.open]="open()" aria-label="Main">
          <ul>
            @for (item of nav; track item.path) {
              <li>
                <a [routerLink]="item.path" routerLinkActive="active" ariaCurrentWhenActive="page">
                  {{ item.label }}
                </a>
              </li>
            }
          </ul>
          <a class="btn btn-primary nav-cta" routerLink="/consultation">Book a consultation</a>
        </nav>

        <a class="btn btn-primary hdr-cta" routerLink="/consultation">Book a consultation</a>

        <button
          type="button"
          class="menu"
          [attr.aria-expanded]="open()"
          aria-controls="site-nav"
          (click)="open.set(!open())"
        >
          <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
            @if (open()) {
              <path d="M5 5l10 10M15 5L5 15" />
            } @else {
              <path d="M3 6h14M3 10h14M3 14h14" />
            }
          </svg>
          Menu
        </button>
      </div>
    </header>
  `,
  styles: `
    :host {
      position: sticky;
      top: 0;
      z-index: 20;
      display: block;
    }
    /*
     * The blur lives on a pseudo-element: backdrop-filter on .hdr itself
     * would become the containing block for the fixed mobile sheet and clip
     * it to the header's height.
     */
    .hdr {
      position: relative;
      border-bottom: 1px solid var(--line);
    }
    .hdr::before {
      content: '';
      position: absolute;
      inset: 0;
      z-index: -1;
      background: color-mix(in srgb, var(--paper) 92%, transparent);
      backdrop-filter: blur(12px);
    }
    .hdr-in {
      display: flex;
      align-items: center;
      gap: 1.5rem;
      min-height: var(--hdr);
    }
    .logo {
      flex: none;
      display: block;
      width: 11.25rem;
      margin-right: auto;
    }
    .logo img {
      display: block;
      width: 100%;
      height: auto;
    }
    .nav ul {
      display: flex;
      gap: 0.25rem;
      margin: 0;
      padding: 0;
      list-style: none;
    }
    .nav a:not(.btn) {
      display: block;
      padding: 0.5rem 0.75rem;
      border-radius: 8px;
      color: var(--ink);
      font-size: 0.9375rem;
      font-weight: 550;
      text-decoration: none;
      transition:
        color 0.2s var(--ease),
        background 0.2s var(--ease);
    }
    .nav a:not(.btn):hover {
      background: var(--wash);
      color: var(--ink);
    }
    /* The active place is stitched: a row of bugambilia crosses under the word. */
    .nav a.active {
      color: var(--ink);
      font-weight: 700;
      background: url('/img/stitch/x-action.svg') repeat-x left bottom / 7px 7px;
      background-origin: content-box;
      border-radius: 0;
    }
    .nav-cta,
    .menu {
      display: none;
    }
    .hdr-cta {
      flex: none;
      min-height: 44px;
      padding: 0.6rem 1.25rem;
      font-size: 0.9375rem;
    }
    @media (max-width: 70rem) {
      .nav ul {
        gap: 0;
      }
      .nav a:not(.btn) {
        padding-inline: 0.55rem;
        font-size: 0.875rem;
      }
    }
    @media (max-width: 62rem) {
      .hdr-cta {
        display: none;
      }
      .menu {
        display: inline-flex;
        align-items: center;
        gap: 0.5rem;
        min-height: 44px;
        padding: 0 1rem;
        border: 1.5px solid var(--ink);
        border-radius: var(--radius-s);
        background: transparent;
        color: var(--ink);
        font: 600 0.9375rem/1 var(--body);
        cursor: pointer;
      }
      .menu svg {
        fill: none;
        stroke: currentColor;
        stroke-width: 1.6;
        stroke-linecap: round;
      }
      .nav {
        position: fixed;
        inset: var(--hdr) 0 0;
        display: flex;
        flex-direction: column;
        gap: 1.5rem;
        padding: 1rem var(--gutter) 2rem;
        background: var(--paper);
        overflow-y: auto;
        visibility: hidden;
        opacity: 0;
        transform: translateY(-0.5rem);
        transition:
          opacity 0.25s var(--ease),
          transform 0.25s var(--ease),
          visibility 0s linear 0.25s;
      }
      .nav.open {
        visibility: visible;
        opacity: 1;
        transform: none;
        transition:
          opacity 0.25s var(--ease),
          transform 0.25s var(--ease);
      }
      .nav ul {
        flex-direction: column;
      }
      .nav a:not(.btn) {
        padding: 0.9rem 0;
        border-bottom: 1px solid var(--line);
        border-radius: 0;
        font-family: var(--disp);
        font-size: 1.5rem;
        font-weight: 700;
        color: var(--ink);
      }
      .nav a.active {
        background-position: left calc(100% - 0.35rem);
        background-origin: border-box;
        color: var(--action-deep);
      }
      .nav-cta {
        display: inline-flex;
        align-self: stretch;
      }
    }
    @media (max-width: 26rem) {
      .logo {
        width: 9.5rem;
      }
    }
  `,
})
export class SiteHeader {
  protected readonly nav = PRIMARY_NAV;
  protected readonly open = signal(false);

  constructor() {
    // Close the sheet after every navigation.
    inject(Router)
      .events.pipe(
        filter((e) => e instanceof NavigationEnd),
        takeUntilDestroyed(),
      )
      .subscribe(() => this.open.set(false));
  }
}
