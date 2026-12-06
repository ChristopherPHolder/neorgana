import { ChangeDetectionStrategy, Component } from '@angular/core';

/**
 * The home page's "read on" link: a text link with an arrow, underlined so
 * colour never marks it alone, and at least 44px tall as a touch target.
 * Used on an anchor that carries its own routerLink or href.
 */
@Component({
  selector: 'a[appMore]',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<span class="t"><ng-content /></span
    ><svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true">
      <path
        d="M4 10h11M11 5.5 15.5 10 11 14.5"
        fill="none"
        stroke="currentColor"
        stroke-width="1.6"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>`,
  styles: `
    :host {
      display: inline-block;
      padding-block: 0.625rem;
      font-weight: 550;
      line-height: 1.5;
      color: var(--action-deep);
      text-decoration: none;
    }
    .t {
      text-decoration: underline;
      text-decoration-thickness: 1px;
      text-underline-offset: 0.25em;
    }
    svg {
      margin-left: 0.4rem;
      vertical-align: -0.3em;
      transition: transform 0.25s var(--ease);
    }
    :host(:hover) {
      color: var(--action-dark);
    }
    :host(:hover) svg {
      transform: translateX(3px);
    }
  `,
})
export class MoreLink {}
