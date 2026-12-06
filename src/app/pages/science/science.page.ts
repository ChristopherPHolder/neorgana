import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CONDITIONS } from '../../content/site';
import { PageHeader } from '../../ui/page-header';
import { COMING_SOON, PUBLICATIONS, type Publication, type TrialFacts } from './publications';
import { ResearchLibrary } from './research-library';

type Trial = Publication & { readonly trial: TrialFacts };

const TRIALS: readonly Trial[] = PUBLICATIONS.filter((p): p is Trial => !!p.trial);

/** "a, b or c", for running text. */
const orList = (items: readonly string[]): string =>
  items.length < 2 ? items.join('') : `${items.slice(0, -1).join(', ')} or ${items.at(-1)}`;

/**
 * /science: what makes Dezawa MuseCells® different, who the science belongs
 * to, how strong the evidence is, and the research library.
 *
 * Every claim on this page comes from the live sites or from the published
 * papers in `publications.ts`. Nothing here may promise an outcome.
 */
@Component({
  selector: 'app-science-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [PageHeader, RouterLink, ResearchLibrary],
  templateUrl: './science.page.html',
  styleUrl: './science.page.css',
})
export class SciencePage {
  protected readonly trials = TRIALS;
  protected readonly controlled = TRIALS.filter((t) => t.trial.controlled).length;
  protected readonly comingSoon = COMING_SOON;

  /**
   * Conditions the programme sees that no published trial has studied.
   * CONDITIONS[0] is hypoxic brain injury, the family SHIELD's neonatal HIE
   * belongs to; the rest have no trial yet.
   */
  protected readonly unstudied = orList(CONDITIONS.slice(1).map((c) => c.toLowerCase()));

  protected readonly smallest = Math.min(...TRIALS.map((t) => parseInt(t.trial.people, 10)));
  protected readonly largest = Math.max(...TRIALS.map((t) => parseInt(t.trial.people, 10)));
}
