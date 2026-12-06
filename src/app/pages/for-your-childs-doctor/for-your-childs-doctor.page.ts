import { DOCUMENT } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  CONTACT,
  INTEGRATION_THERAPIES,
  LOCATIONS,
  STAGES,
  TEAM,
  therapyInText,
} from '../../content/site';
import { PageHeader } from '../../ui/page-header';

/** Primary sources a clinician will want. Links checked on 6 December 2026. */
const SOURCES = {
  shield: 'https://doi.org/10.1093/stcltm/szae071',
  shieldRegistry: 'https://clinicaltrials.gov/study/NCT04261335',
  isscr: 'https://www.isscr.org/resources/patient-guide',
} as const;

/**
 * Handover for the child's home neurologist or paediatrician. Clinical
 * register, no marketing language, and the evidence level stated as the
 * research describes it (journey-features-and-compliance.md §6.6, §7.3).
 */
@Component({
  selector: 'app-for-your-childs-doctor-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [PageHeader, RouterLink],
  templateUrl: './for-your-childs-doctor.page.html',
  styleUrl: './for-your-childs-doctor.page.css',
})
export class ForYourChildsDoctorPage {
  private readonly doc = inject(DOCUMENT);

  protected readonly sources = SOURCES;
  protected readonly contact = CONTACT;
  protected readonly stages = STAGES;
  protected readonly therapies = INTEGRATION_THERAPIES.map(therapyInText).join(', ');
  protected readonly director = TEAM[0];
  protected readonly active = LOCATIONS.filter((l) => l.status === 'active');

  /**
   * PLACEHOLDER: the handover pack is not yet defined by the clinical team
   * (research §8, open questions 7 and 12). These are the contents the
   * research proposes; render them as proposed, never as a promise.
   */
  protected readonly pack: readonly string[] = [
    'A summary of the neurological assessment carried out at intake.',
    'The integration therapies delivered, with dates.',
    'A record of administration: date, route, dose and the chain-of-custody record for the batch.',
    'Any adverse events observed, and how they were managed.',
    'Follow-up recommendations, and the clinical team’s contact details.',
  ];

  protected print(): void {
    this.doc.defaultView?.print();
  }
}
