import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/**
 * Standard page opener: one H1 and an optional lede. Content projected after
 * the lede (actions, chips) sits below it. No kicker above the heading
 * (brand manual, open decision D5).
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
      <ng-content />
    </header>
  `,
  styles: `
    :host {
      display: block;
    }
    .ph {
      padding-block: clamp(3rem, 9vw, 6rem) clamp(2rem, 5vw, 3.5rem);
    }
    .h1 {
      max-width: 18ch;
    }
  `,
})
export class PageHeader {
  readonly title = input.required<string>();
  readonly lede = input<string>();
}
