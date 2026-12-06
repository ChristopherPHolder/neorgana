import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PageHeader } from '../../ui/page-header';

/** Placeholder for the "Neorgana® Paediatric NeuroRegeneration Program" page. Replaced by its page build issue. */
@Component({
  selector: 'app-home-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [PageHeader],
  template: `
    <app-page-header
      title="Neorgana® Paediatric NeuroRegeneration Program"
      lede="Paediatric NeuroRegeneration at a Higher Standard."
    >
      <p class="placeholder-note">This page is being built.</p>
    </app-page-header>
  `,
})
export class HomePage {}
