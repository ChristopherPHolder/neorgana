import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CONTACT } from '../../content/site';
import { PageHeader } from '../../ui/page-header';

/** Dates for this statement. Update `reviewed` at every review. */
const STATEMENT = {
  prepared: '6 December 2026',
  reviewed: '6 December 2026',
  wcag: 'https://www.w3.org/TR/WCAG22/',
} as const;

/**
 * Accessibility statement. The target is WCAG 2.2 AA (PRODUCT.md,
 * "Accessibility & Inclusion"). No independent audit has been done yet, so
 * the statement claims a target, never conformance.
 */
@Component({
  selector: 'app-accessibility-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [PageHeader, RouterLink],
  templateUrl: './accessibility.page.html',
  styleUrl: './accessibility.page.css',
})
export class AccessibilityPage {
  protected readonly contact = CONTACT;
  protected readonly statement = STATEMENT;
}
