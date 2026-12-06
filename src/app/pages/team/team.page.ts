import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PageHeader } from '../../ui/page-header';

/** Placeholder for the "The clinical team" page. Replaced by its page build issue. */
@Component({
  selector: 'app-team-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [PageHeader],
  template: `
    <app-page-header
      title="The clinical team"
      lede="The people who assess, prepare and care for your child."
    >
      <p class="placeholder-note">This page is being built.</p>
    </app-page-header>
  `,
})
export class TeamPage {}
