import { ChangeDetectionStrategy, Component } from '@angular/core';
import { LegalDocumentView } from '../privacy-policy/legal-document';
import { TERMS_AND_CONDITIONS } from './terms-and-conditions.content';

/** Legal page: the live document, reproduced as structured prose. */
@Component({
  selector: 'app-terms-and-conditions-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LegalDocumentView],
  template: `<app-legal-document [doc]="doc" />`,
})
export class TermsAndConditionsPage {
  protected readonly doc = TERMS_AND_CONDITIONS;
}
