import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PageHeader } from '../../ui/page-header';

/** Placeholder for the "The Neorgana paediatric protocol" page. Replaced by its page build issue. */
@Component({
  selector: 'app-protocol-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [PageHeader],
  template: `
    <app-page-header
      title="The Neorgana paediatric protocol"
      lede="Four stages, designed for children from the ground up, around one cell type."
    >
      <p class="placeholder-note">This page is being built.</p>
    </app-page-header>
  `,
})
export class ProtocolPage {}
