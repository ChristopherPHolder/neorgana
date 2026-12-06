import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PageHeader } from '../../ui/page-header';

/** Placeholder for the "Family stories" page. Replaced by its page build issue. */
@Component({
  selector: 'app-stories-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [PageHeader],
  template: `
    <app-page-header
      title="Family stories"
      lede="Individual experiences, shared with written permission."
    >
      <p class="placeholder-note">This page is being built.</p>
    </app-page-header>
  `,
})
export class StoriesPage {}
