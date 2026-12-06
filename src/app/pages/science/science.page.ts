import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PageHeader } from '../../ui/page-header';

/** Placeholder for the "The science" page. Replaced by its page build issue. */
@Component({
  selector: 'app-science-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [PageHeader],
  template: `
    <app-page-header
      title="The science"
      lede="What makes Dezawa MuseCells® different, in plain language, with the research behind it."
    >
      <p class="placeholder-note">This page is being built.</p>
    </app-page-header>
  `,
})
export class SciencePage {}
