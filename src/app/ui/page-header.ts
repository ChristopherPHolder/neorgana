import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/**
 * Standard page opener: the yoke. One H1 and an optional lede on the añil
 * field, closed by a stitched seam. Content projected after the lede
 * (actions, chips, notes) sits below it and takes the field's rules from
 * ui.css. No kicker above the heading (open decision D5).
 */
@Component({
  selector: 'app-page-header',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <header class="yoke">
      <div class="ph wrap">
        <h1 class="h1">{{ title() }}</h1>
        @if (lede()) {
          <p class="lede">{{ lede() }}</p>
        }
        <ng-content />
      </div>
    </header>
    <span class="seam" aria-hidden="true"></span>
  `,
  styles: `
    :host {
      display: block;
    }
    .ph {
      padding-block: clamp(2.75rem, 8vw, 5.5rem) clamp(2.5rem, 6vw, 4rem);
    }
    .h1 {
      max-width: 18ch;
      color: var(--on-field);
    }
    .lede {
      margin-bottom: 0;
    }
    .lede + * {
      margin-top: 1.5rem;
    }
    .seam {
      margin-bottom: clamp(1.5rem, 4vw, 2.5rem);
    }
  `,
})
export class PageHeader {
  readonly title = input.required<string>();
  readonly lede = input<string>();
}
