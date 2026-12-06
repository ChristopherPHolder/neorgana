import { DOCUMENT } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PageHeader } from '../../ui/page-header';
import { ISSCR, ISSCR_GROUPS } from './questions.content';

/**
 * Questions to ask any clinic, including ours: every question in the ISSCR
 * 2024 patient guide, with Neorgana's answer where PRODUCT.md supports one.
 * Built to be printed and taken to every consultation.
 */
@Component({
  selector: 'app-questions-to-ask-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [PageHeader, RouterLink],
  templateUrl: './questions-to-ask.page.html',
  styleUrl: './questions-to-ask.page.css',
})
export class QuestionsToAskPage {
  private readonly doc = inject(DOCUMENT);

  protected readonly isscr = ISSCR;
  protected readonly groups = ISSCR_GROUPS;
  protected readonly total = ISSCR_GROUPS.reduce((n, g) => n + g.items.length, 0);

  protected print(): void {
    this.doc.defaultView?.print();
  }
}
