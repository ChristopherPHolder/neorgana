import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PageHeader } from '../../ui/page-header';

/** Placeholder for the "Glossary" page. Replaced by its page build issue. */
@Component({
  selector: 'app-glossary-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [PageHeader],
  template: `
    <app-page-header title="Glossary" lede="The words you will meet, explained plainly.">
      <p class="placeholder-note">This page is being built.</p>
    </app-page-header>
  `,
})
export class GlossaryPage {}
