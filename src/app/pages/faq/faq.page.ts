import { DOCUMENT } from '@angular/common';
import { ChangeDetectionStrategy, Component, DestroyRef, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CONTACT } from '../../content/site';
import { PageHeader } from '../../ui/page-header';
import { FAQ_GROUPS, type FaqItem } from './faq.content';

const JSON_LD_ID = 'faq-jsonld';

/** Plain text of one answer, for the structured data. */
const answerText = (item: FaqItem): string => {
  const [first, ...rest] = item.a;
  const list = item.list?.length ? ` ${item.list.join('; ')}.` : '';
  return [first + list, ...rest].join(' ');
};

/**
 * FAQPage structured data. Every answer is a published fact or an honest
 * "not yet published", so it is safe to describe as the page's answers.
 * Escapes `<` so the text cannot close the script element.
 */
const jsonLd = (): string =>
  JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ_GROUPS.flatMap((g) =>
      g.items.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: { '@type': 'Answer', text: answerText(item) },
      })),
    ),
  }).replace(/</g, '\\u003c');

@Component({
  selector: 'app-faq-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [PageHeader, RouterLink],
  templateUrl: './faq.page.html',
  styleUrl: './faq.page.css',
})
export class FaqPage {
  protected readonly groups = FAQ_GROUPS;
  protected readonly contact = CONTACT;

  constructor() {
    const doc = inject(DOCUMENT);
    // The server-rendered script survives hydration; reuse it, never duplicate it.
    const script = doc.getElementById(JSON_LD_ID) ?? doc.createElement('script');
    script.id = JSON_LD_ID;
    script.setAttribute('type', 'application/ld+json');
    script.textContent = jsonLd();
    doc.head.appendChild(script);
    inject(DestroyRef).onDestroy(() => script.remove());
  }
}
