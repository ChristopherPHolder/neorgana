import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BmIcon } from '../../brand/icons';
import {
  ACCEPTED_RECORDS,
  INTEGRATION_THERAPIES,
  STAGES,
  TEAM,
  type Stage,
} from '../../content/site';
import { PageHeader } from '../../ui/page-header';

interface StageDetail {
  readonly icon: string;
  readonly happens: string;
  readonly who: string;
  readonly family: string;
}

/**
 * Per-stage detail, written for the mock rebuild from the live site's stage
 * summaries, team and booking copy. PLACEHOLDER: the clinical team has not yet
 * reviewed this wording (the page says so beside it).
 */
/** "a, b and c", each item starting lower-case. */
function listOf(items: readonly string[]): string {
  const words = items.map((i) => i.charAt(0).toLowerCase() + i.slice(1));
  return `${words.slice(0, -1).join(', ')} and ${words.at(-1)}`;
}

const DETAIL: Record<number, StageDetail> = {
  1: {
    icon: 'assessment',
    happens:
      'The team builds your child’s treatment plan from this profile. A clinical review is required for candidacy, so this is also where the team decides whether the programme is right for your child.',
    who: 'The medical director and the clinical team, with a programme consultant who coordinates the visit with you.',
    family: `Share your child’s history and any records you have: ${listOf(ACCEPTED_RECORDS)}. Ask every question you have.`,
  },
  2: {
    icon: 'therapy',
    happens:
      'Supportive therapies begin. They prepare the nervous system and create a more organised environment for the cells to integrate into.',
    who: 'The clinical team and the therapists for each integration therapy your child qualifies for.',
    family:
      'Take part in the sessions with your child. Tell the team what you notice, at the clinic and in between: you know your child best.',
  },
  3: {
    icon: 'readiness',
    happens:
      'Administration is not scheduled to a fixed date; it begins when the team judges the conditions are right.',
    who: 'The medical director and the clinical team, who decide together when your child is ready.',
    family:
      'Follow the preparation plan the team gives you, and tell them straight away if anything changes in your child’s health.',
  },
  4: {
    icon: 'oversight',
    happens:
      'Your child receives Dezawa MuseCells® by the route chosen for them. Before anything is given, the clinic confirms the cells are your child’s. Integration therapies continue afterwards.',
    who: 'The clinical team, under medical oversight, with anaesthesiology and emergency medicine on the team.',
    family:
      'Ask to see the confirmation for your child’s cells before administration. Afterwards, keep the records you are given for your doctors at home.',
  },
};

/** The four stages in depth, the integration therapies and the administration routes. */
@Component({
  selector: 'app-protocol-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [PageHeader, RouterLink, BmIcon],
  templateUrl: './protocol.page.html',
  styleUrl: './protocol.page.css',
})
export class ProtocolPage {
  protected readonly stages = STAGES;
  protected readonly therapies = INTEGRATION_THERAPIES;
  protected readonly director = TEAM[0];

  protected detail(s: Stage): StageDetail {
    return DETAIL[s.n];
  }
}
