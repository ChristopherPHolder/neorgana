import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PageHeader } from '../../ui/page-header';

/** Placeholder for the "Authentic Dezawa MuseCells®" page. Replaced by its page build issue. */
@Component({
  selector: 'app-authenticity-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [PageHeader],
  template: `
    <app-page-header
      title="Authentic Dezawa MuseCells®"
      lede="The word “Muse” on its own carries no guarantee. Here is how to check."
    >
      <p class="placeholder-note">This page is being built.</p>
    </app-page-header>
  `,
})
export class AuthenticityPage {}
