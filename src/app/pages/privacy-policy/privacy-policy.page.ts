import { ChangeDetectionStrategy, Component } from '@angular/core';
import { LegalDocumentView } from './legal-document';
import { PRIVACY_POLICY } from './privacy-policy.content';

/** Legal page: the live document, reproduced as structured prose. */
@Component({
  selector: 'app-privacy-policy-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LegalDocumentView],
  template: `<app-legal-document [doc]="doc" />`,
})
export class PrivacyPolicyPage {
  protected readonly doc = PRIVACY_POLICY;
}
