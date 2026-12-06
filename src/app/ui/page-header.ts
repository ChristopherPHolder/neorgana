import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/**
 * Standard page opener: one H1 and an optional lede on the white ground,
 * with generous air above. Content projected after the lede (actions,
 * chips, notes) sits in a spaced slot below it. No kicker above the heading (open decision D5).
 */
@Component({
  selector: 'app-page-header',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <header class="ph wrap">
      <h1 class="h1">{{ title() }}</h1>
      @if (lede()) {
        <p class="lede">{{ lede() }}</p>
      }
      <div class="slot"><ng-content /></div>
    </header>
  `,
  styles: `
    :host {
      display: block;
    }
    .ph {
      padding-block: clamp(3rem, 8vw, 6.5rem) clamp(2.5rem, 6vw, 4.5rem);
    }
    .h1 {
      max-width: 18ch;
      font-size: clamp(2.5rem, 5.6vw, 4.25rem);
    }
    .lede {
      margin-bottom: 0;
    }
    .slot {
      margin-top: 1.75rem;
    }
    .slot:empty {
      display: none;
    }
  `,
})
export class PageHeader {
  readonly title = input.required<string>();
  readonly lede = input<string>();
}
