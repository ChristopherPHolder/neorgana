import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import {
  KINDS,
  LIBRARY_REVIEWED,
  PUBLICATIONS,
  type Publication,
  type StudyKind,
} from './publications';

const byYear = (a: Publication, b: Publication): number => (b.year ?? 0) - (a.year ?? 0);

/** Filterable, searchable list of the publications in `publications.ts`. */
@Component({
  selector: 'app-research-library',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './research-library.html',
  styleUrl: './research-library.css',
})
export class ResearchLibrary {
  protected readonly kinds = KINDS;
  protected readonly total = PUBLICATIONS.length;
  protected readonly reviewed = LIBRARY_REVIEWED;
  protected readonly kind = signal<StudyKind | 'all'>('all');
  protected readonly query = signal('');

  private readonly sorted = [...PUBLICATIONS].sort(byYear);

  protected readonly counts = computed(() => {
    const c = new Map<StudyKind, number>();
    for (const p of PUBLICATIONS) c.set(p.kind, (c.get(p.kind) ?? 0) + 1);
    return c;
  });

  protected readonly results = computed(() => {
    const k = this.kind();
    const words = this.query().trim().toLowerCase().split(/\s+/).filter(Boolean);
    return this.sorted.filter(
      (p) =>
        (k === 'all' || p.kind === k) &&
        words.every((w) =>
          [p.title, p.authors, p.source, p.topic, p.summary, String(p.year ?? '')]
            .join(' ')
            .toLowerCase()
            .includes(w),
        ),
    );
  });

  protected label(kind: StudyKind): string {
    return KINDS.find((k) => k.kind === kind)?.label ?? kind;
  }

  protected onSearch(e: Event): void {
    this.query.set((e.target as HTMLInputElement).value);
  }

  protected reset(): void {
    this.kind.set('all');
    this.query.set('');
  }
}
