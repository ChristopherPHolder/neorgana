import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CONTACT } from '../../content/site';
import { PageHeader } from '../../ui/page-header';

/*
 * Shared renderer for the three legal pages (privacy policy, terms and
 * conditions, medical document notice). It lives in this folder only because
 * page work may not touch shared folders; it is a candidate for `src/app/ui/`.
 */

/** One block of legal text: a paragraph or a bulleted list. */
export type LegalBlock = { readonly p: string } | { readonly ul: readonly string[] };

export interface LegalSection {
  /** The live document's own number, e.g. "2.6". Also gives the anchor id. */
  readonly n: string;
  readonly title: string;
  readonly blocks: readonly LegalBlock[];
  /** Set where the live page shows the section as a highlighted box. */
  readonly callout?: boolean;
  /**
   * A reviewer note shown as a placeholder note under the section. Used only
   * to flag a conflict for the legal owner; it never changes the terms.
   */
  readonly reviewNote?: string;
}

export interface LegalDocument {
  readonly path: string;
  readonly title: string;
  readonly summary: string;
  readonly contactLabel: string;
  readonly intro: readonly LegalBlock[];
  readonly sections: readonly LegalSection[];
  readonly next: { readonly label: string; readonly path: string };
}

export const LEGAL_LINKS: readonly { readonly label: string; readonly path: string }[] = [
  { label: 'Terms & Conditions', path: '/terms-and-conditions' },
  { label: 'Privacy & Data Policy', path: '/privacy-policy' },
  { label: 'Medical Document Notice', path: '/medical-document-notice' },
];

/** Where each document's numbered sections live, by their first digit. */
const SECTION_HOME: Readonly<Record<string, string>> = {
  '1': '/terms-and-conditions',
  '2': '/privacy-policy',
  '3': '/medical-document-notice',
};

export const sectionId = (n: string): string => 's-' + n.replace('.', '-');

type Segment =
  | { readonly kind: 'text'; readonly text: string }
  | { readonly kind: 'mail'; readonly text: string }
  | {
      readonly kind: 'route';
      readonly text: string;
      readonly path: string;
      readonly fragment: string;
    };

type BlockView =
  | { readonly kind: 'p'; readonly segs: readonly Segment[] }
  | { readonly kind: 'ul'; readonly items: readonly (readonly Segment[])[] };

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const LINKABLE = new RegExp(`(${escape(CONTACT.email)}|Section \\d\\.\\d+)`, 'g');

/** Splits text so the contact email and section references become links. */
function segments(text: string): Segment[] {
  return text
    .split(LINKABLE)
    .filter((part) => part !== '')
    .map((part): Segment => {
      if (part === CONTACT.email) return { kind: 'mail', text: part };
      const ref = /^Section (\d)\.(\d+)$/.exec(part);
      if (ref && SECTION_HOME[ref[1]]) {
        return {
          kind: 'route',
          text: part,
          path: SECTION_HOME[ref[1]],
          fragment: sectionId(`${ref[1]}.${ref[2]}`),
        };
      }
      return { kind: 'text', text: part };
    });
}

const toView = (b: LegalBlock): BlockView =>
  'p' in b ? { kind: 'p', segs: segments(b.p) } : { kind: 'ul', items: b.ul.map(segments) };

@Component({
  selector: 'app-legal-document',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgTemplateOutlet, PageHeader, RouterLink],
  templateUrl: './legal-document.html',
  styleUrl: './legal-document.css',
})
export class LegalDocumentView {
  readonly doc = input.required<LegalDocument>();

  protected readonly contact = CONTACT;
  protected readonly links = LEGAL_LINKS;
  protected readonly sectionId = sectionId;

  protected readonly view = computed(() => {
    const d = this.doc();
    return {
      intro: d.intro.map(toView),
      sections: d.sections.map((s) => ({
        ...s,
        id: sectionId(s.n),
        blocks: s.blocks.map(toView),
      })),
    };
  });
}
