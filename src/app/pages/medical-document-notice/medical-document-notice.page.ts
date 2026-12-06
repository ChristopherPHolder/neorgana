import { ChangeDetectionStrategy, Component } from '@angular/core';
import { LegalDocumentView } from '../privacy-policy/legal-document';
import { MEDICAL_DOCUMENT_NOTICE } from './medical-document-notice.content';

/** Legal page: the live document, reproduced as structured prose. */
@Component({
  selector: 'app-medical-document-notice-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LegalDocumentView],
  template: `<app-legal-document [doc]="doc" />`,
})
export class MedicalDocumentNoticePage {
  protected readonly doc = MEDICAL_DOCUMENT_NOTICE;
}
