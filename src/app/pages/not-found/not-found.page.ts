import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PageHeader } from '../../ui/page-header';

/** Placeholder for the "Page not found" page. Replaced by its page build issue. */
@Component({
  selector: 'app-not-found-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [PageHeader],
  template: `
    <app-page-header title="Page not found" lede="This page does not exist, or it has moved.">
      <p class="placeholder-note">This page is being built.</p>
    </app-page-header>
  `,
})
export class NotFoundPage {}
