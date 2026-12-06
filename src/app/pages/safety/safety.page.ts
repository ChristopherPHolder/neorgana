import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BmIcon } from '../../brand/icons';
import { LOCATIONS, TEAM, type Clinician } from '../../content/site';
import { PageHeader } from '../../ui/page-header';

function clinician(match: string): Clinician {
  const found = TEAM.find((c) => c.role.toLowerCase().includes(match));
  if (!found) throw new Error(`No clinician with role matching "${match}"`);
  return found;
}

/** Safety & oversight: the measures that sit around the cells, not only the cells. */
@Component({
  selector: 'app-safety-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [PageHeader, RouterLink, BmIcon],
  templateUrl: './safety.page.html',
  styleUrl: './safety.page.css',
})
export class SafetyPage {
  protected readonly team = TEAM;
  protected readonly director = clinician('medical director');
  protected readonly emergency = clinician('emergency');
  protected readonly anaesthesia = clinician('anaesthesiology');
  /** The hospital campus, for medically complex cases. */
  protected readonly hospital = LOCATIONS.find((l) => l.slug === 'cancun');
}
