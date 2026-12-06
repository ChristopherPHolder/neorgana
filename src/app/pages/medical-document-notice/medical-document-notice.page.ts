import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PageHeader } from '../../ui/page-header';

/** Placeholder for the "Medical document upload & appointment booking notice" page. Replaced by its page build issue. */
@Component({
  selector: 'app-medical-document-notice-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [PageHeader],
  template: `
    <app-page-header
      title="Medical document upload & appointment booking notice"
      lede="Effective 25 June 2026."
    >
      <p class="placeholder-note">This page is being built.</p>
    </app-page-header>
  `,
})
export class MedicalDocumentNoticePage {}
