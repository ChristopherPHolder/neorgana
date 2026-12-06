import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  inject,
  signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { ChBrand } from './chapters/ch-brand';
import { ChColour } from './chapters/ch-colour';
import { ChDecisions } from './chapters/ch-decisions';
import { ChIcons } from './chapters/ch-icons';
import { ChIdentity } from './chapters/ch-identity';
import { ChImagery } from './chapters/ch-imagery';
import { ChPrint } from './chapters/ch-print';
import { ChSocial } from './chapters/ch-social';
import { ChTokens } from './chapters/ch-tokens';
import { ChTypography } from './chapters/ch-typography';
import { ChVoice } from './chapters/ch-voice';
import { ChWeb } from './chapters/ch-web';
import { CHAPTERS, PARTS } from './manual.data';
import { stitch } from './stitch';

/**
 * The Neorgana® brand design manual, served at `/brand`.
 *
 * One long, server-rendered page so that every chapter is linkable by its
 * fragment (`/brand#colour`) and printable as a whole. The shell owns the
 * navigation; each chapter is its own component under `chapters/`.
 */
@Component({
  selector: 'app-brand-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './brand.page.html',
  styleUrl: './brand.page.css',
  imports: [
    RouterLink,
    ChBrand,
    ChTypography,
    ChColour,
    ChIdentity,
    ChIcons,
    ChImagery,
    ChVoice,
    ChPrint,
    ChSocial,
    ChWeb,
    ChTokens,
    ChDecisions,
  ],
})
export class BrandPage {
  protected readonly chapters = CHAPTERS;
  /** The stitched seam that closes the cover, as it closes every yoke. */
  protected readonly band = stitch('band');
  protected readonly parts = PARTS.map((name) => ({
    name,
    chapters: CHAPTERS.filter((c) => c.part === name),
  }));

  /** Chapter currently in view; drives the highlighted contents entry. */
  protected readonly active = signal(CHAPTERS[0].id);
  /** The contents sheet on narrow screens. */
  protected readonly menuOpen = signal(false);

  constructor() {
    const host = inject<ElementRef<HTMLElement>>(ElementRef);
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      const sections = host.nativeElement.querySelectorAll<HTMLElement>('section.ch');
      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) this.active.set(entry.target.id);
          }
        },
        // A chapter counts as "current" while it crosses a band just below
        // the top of the viewport.
        { rootMargin: '-15% 0px -75% 0px' },
      );
      sections.forEach((s) => observer.observe(s));
      destroyRef.onDestroy(() => observer.disconnect());
    });
  }

  protected toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }

  protected closeMenu(): void {
    this.menuOpen.set(false);
  }
}
