import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ACCEPTED_RECORDS, CONTACT, INTEGRATION_THERAPIES, STAGES } from '../../content/site';
import { PageHeader } from '../../ui/page-header';
import { PreArrivalChecklist } from './pre-arrival-checklist';

interface Source {
  readonly label: string;
  readonly href: string;
}

/**
 * /plan-your-visit: before, during and after treatment, then travel.
 *
 * The live site lists "What to Expect Before, During, and After Treatment"
 * as Coming soon. This page outlines it from facts the site already states
 * (PRODUCT.md); anything the programme has not published is a marked
 * placeholder. Travel guidance is generic and links to official sources.
 */
@Component({
  selector: 'app-plan-your-visit-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [PageHeader, RouterLink, PreArrivalChecklist],
  templateUrl: './plan-your-visit.page.html',
  styleUrl: './plan-your-visit.page.css',
})
export class PlanYourVisitPage {
  protected readonly stages = STAGES;
  protected readonly therapies = INTEGRATION_THERAPIES;
  protected readonly records = ACCEPTED_RECORDS;
  protected readonly contact = CONTACT;

  protected readonly jump = [
    { id: 'before', label: 'Before' },
    { id: 'during', label: 'During' },
    { id: 'after', label: 'After' },
    { id: 'travel', label: 'Travel' },
    { id: 'checklist', label: 'Checklist' },
  ] as const;

  /** Official sources for entry to México, read on 6 December 2026. */
  protected readonly entrySources: readonly Source[] = [
    { label: 'Instituto Nacional de Migración (México)', href: 'https://www.gob.mx/inm' },
    {
      label: 'Secretaría de Relaciones Exteriores: visas and consulates',
      href: 'https://www.gob.mx/sre',
    },
    {
      label: 'UK government: entry requirements for México',
      href: 'https://www.gov.uk/foreign-travel-advice/mexico/entry-requirements',
    },
    {
      label: 'US Department of State: México travel information',
      href: 'https://travel.state.gov/content/travel/en/international-travel/International-Travel-Country-Information-Pages/Mexico.html',
    },
  ];
}
