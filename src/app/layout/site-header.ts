import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { filter } from 'rxjs';
import { PRIMARY_NAV } from '../content/site';

/**
 * Site header: wordmark, primary navigation and the one primary action.
 * Below 62rem the navigation folds into a sheet behind a "Menu" button.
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
      background: color-mix(in srgb, var(--paper) 86%, transparent);
      backdrop-filter: saturate(1.4) blur(16px);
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
      width: 10.5rem;
      margin-right: auto;
      border-radius: 8px;
    }
    .logo img {
      display: block;
      width: 100%;
      height: auto;
    }
    .nav ul {
      display: flex;
      gap: 0.125rem;
      margin: 0;
      padding: 0;
      list-style: none;
    }
    .nav a:not(.btn) {
      display: block;
      padding: 0.5rem 0.85rem;
      border-radius: 999px;
      color: var(--ink-2);
      font-size: 0.9375rem;
      font-weight: 500;
      text-decoration: none;
      transition:
        color 0.2s var(--ease),
        background 0.2s var(--ease);
    }
    .nav a:not(.btn):hover {
      background: var(--wash);
      color: var(--ink);
    }
    /* The active place: Ink on a quiet pill, so it is never colour alone. */
    .nav a.active {
      background: var(--wash);
      color: var(--ink);
    }
    .nav-cta,
    .menu {
      display: none;
    }
    .hdr-cta {
      flex: none;
      min-height: 42px;
      padding: 0.5rem 1.15rem;
      font-size: 0.9375rem;
    }
    @media (max-width: 72rem) {
      .nav a:not(.btn) {
        padding-inline: 0.6rem;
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
        padding: 0 1.1rem;
        border: 1px solid var(--line-strong);
        border-radius: 999px;
        background: transparent;
        color: var(--ink);
        font: 550 0.9375rem/1 var(--body);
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
        gap: 2rem;
        padding: 0.5rem var(--gutter) 2rem;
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
        gap: 0;
      }
      .nav a:not(.btn) {
        padding: 0.95rem 0;
        border-bottom: 1px solid var(--line);
        border-radius: 0;
        background: none;
        font-family: var(--disp);
        font-size: 1.625rem;
        font-weight: 500;
        letter-spacing: -0.02em;
        color: var(--ink);
      }
      .nav a:not(.btn):hover {
        background: none;
      }
      .nav a.active {
        background: none;
        color: var(--action-deep);
      }
      .nav-cta {
        display: inline-flex;
        align-self: stretch;
        min-height: 56px;
      }
    }
    @media (max-width: 26rem) {
      .logo {
        width: 9.25rem;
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
