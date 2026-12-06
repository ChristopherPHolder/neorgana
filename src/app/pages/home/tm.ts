import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

const ESCAPES: Record<string, string> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
};

/**
 * Renders a string from site.ts with every ® set smaller and raised (the
 * shared `.tm` class), as the typography chapter asks, without re-typing the
 * fact in the template. Built as escaped HTML so no formatter can slip a
 * space in before the mark.
 */
@Component({
  selector: 'app-tm',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<span [innerHTML]="html()"></span>`,
  styles: `
    :host,
    span {
      display: contents;
    }
  `,
})
export class Tm {
  readonly text = input.required<string>();
  protected readonly html = computed(() =>
    this.text()
      .replace(/[&<>"']/g, (c) => ESCAPES[c] ?? c)
      .replaceAll('®', '<span class="tm">®</span>'),
  );
}
