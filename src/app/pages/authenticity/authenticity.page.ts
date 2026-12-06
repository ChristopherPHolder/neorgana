import { DOCUMENT } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BmIcon } from '../../brand/icons';
import { SITE_CLAIMS } from '../../content/site';
import { PageHeader } from '../../ui/page-header';

interface Question {
  readonly q: string;
  readonly why: string;
}

/**
 * MuseCell Innovations® references: the first three are linked from the live
 * site; `verify` and `centres` come from docs/wiki/research/competitors.md.
 */
const MCI = {
  home: 'https://musecellinnovations.com/',
  verify: 'https://musecellinnovations.com/how-to-verify-muse-cells',
  centres: 'https://musecellinnovations.com/patients',
  researchHub: 'https://musecellinnovations.com/research-hub/',
  whitePaper: 'https://musecellinnovations.com/articles/purita-authentic-musecells.pdf',
} as const;

/** Authenticity: who stands behind the cell, and how a family can check any clinic. */
@Component({
  selector: 'app-authenticity-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [PageHeader, RouterLink, BmIcon],
  templateUrl: './authenticity.page.html',
  styleUrl: './authenticity.page.css',
})
export class AuthenticityPage {
  private readonly doc = inject(DOCUMENT);

  protected readonly mci = MCI;
  protected readonly authorised = SITE_CLAIMS.authorised;

  /** A practical checklist families can take to any clinic, including ours. */
  protected readonly questions: readonly Question[] = [
    {
      q: 'Are you authorised by MuseCell Innovations® to provide Dezawa MuseCells®, and are you on MCI’s published list of authorised centres?',
      why: 'MCI states that a document on its own is not verification: a clinic is authentic only if it is on MCI’s published list, or if MCI confirms its supply directly.',
    },
    {
      q: 'Where exactly do the cells come from, and which laboratory verified them?',
      why: 'Authentic cells trace back to the platform developed in Dr. Mari Dezawa’s laboratory at Tohoku University.',
    },
    {
      q: 'Can you show me the chain of custody for my child’s cells, from the lab to the clinic?',
      why: 'Every transfer and receipt should be documented, for your child specifically.',
    },
    {
      q: 'How are the cells matched to my child before administration, and who confirms it?',
      why: 'The clinic should confirm before anything is given.',
    },
    {
      q: 'Do the studies you show me describe the cells you will use?',
      why: 'The published research and safety record describe the authentic cell type, and only that.',
    },
    {
      q: 'Who oversees the administration, and what emergency readiness is in place at the clinic?',
      why: 'Safety covers the people and the readiness around the cells, not only the cells.',
    },
    {
      q: 'Who decides whether my child is a candidate, and which administration route they receive?',
      why: 'These are decisions for qualified medical professionals, made for each child.',
    },
  ];

  protected print(): void {
    this.doc.defaultView?.print();
  }
}
