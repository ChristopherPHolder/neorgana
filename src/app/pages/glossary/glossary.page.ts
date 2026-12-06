import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PageHeader } from '../../ui/page-header';
import { TERMS, type Term } from './terms';

const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
const SORTED = [...TERMS].sort((a, b) => a.term.localeCompare(b.term, 'en'));
const BY_SLUG = new Map(TERMS.map((t) => [t.slug, t]));

const initial = (t: Term): string =>
  t.term
    .normalize('NFD')
    .replace(/[^A-Za-z]/g, '')
    .charAt(0)
    .toUpperCase();

/** Lower-case, accent-free text for matching. */
const fold = (s: string): string => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

interface Group {
  readonly letter: string;
  readonly terms: readonly Term[];
}

/** /glossary: plain-language terms, A–Z, with anchor links and search. */
@Component({
  selector: 'app-glossary-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [PageHeader, RouterLink],
  templateUrl: './glossary.page.html',
  styleUrl: './glossary.page.css',
})
export class GlossaryPage {
  protected readonly alphabet = ALPHABET;
  protected readonly total = TERMS.length;
  protected readonly query = signal('');

  protected readonly groups = computed<readonly Group[]>(() => {
    const words = fold(this.query()).trim().split(/\s+/).filter(Boolean);
    const hits = SORTED.filter((t) => {
      const text = fold([t.term, t.aka ?? '', ...t.def].join(' '));
      return words.every((w) => text.includes(w));
    });
    return ALPHABET.map((letter) => ({
      letter,
      terms: hits.filter((t) => initial(t) === letter),
    })).filter((g) => g.terms.length);
  });

  protected readonly count = computed(() => this.groups().reduce((n, g) => n + g.terms.length, 0));

  protected readonly present = computed(() => new Set(this.groups().map((g) => g.letter)));

  protected term(slug: string): Term | undefined {
    return BY_SLUG.get(slug);
  }

  protected onSearch(e: Event): void {
    this.query.set((e.target as HTMLInputElement).value);
  }

  /** A cross-reference may point at a term the search has hidden: show all first. */
  protected clear(): void {
    this.query.set('');
  }
}
