import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LOCATIONS, TEAM, type Clinician } from '../../content/site';
import { PageHeader } from '../../ui/page-header';

/** Honorifics and degrees that are not part of a person's initials. */
const NOT_A_NAME = new Set(['dr.', 'dra.', 'md']);

/**
 * Two-letter monogram: first given name and first (paternal) surname.
 * Spanish names carry two surnames, so with four or more name parts the
 * paternal surname is the second-to-last; a leading initial ("J.") is skipped.
 */
export function monogram(fullName: string): string {
  const parts = fullName
    .replace(/,.*$/, '')
    .split(/\s+/)
    .filter((p) => p && !NOT_A_NAME.has(p.toLowerCase()) && !/^[A-Z]\.$/.test(p));
  const surname = parts.length >= 4 ? parts[parts.length - 2] : parts[parts.length - 1];
  return (parts[0][0] + surname[0]).toUpperCase();
}

interface Profile extends Clinician {
  readonly monogram: string;
  /** Site claims about this clinician that are not yet verified. */
  readonly claims: readonly string[];
  /** Open decision affecting the name or title shown, if any. */
  readonly pending?: string;
}

/**
 * Additions to TEAM (src/app/content/site.ts) that are not facts to share:
 * the Medical Director's experience is a site claim (PRODUCT.md, Positioning),
 * and his name and title carry open decision D11 (leadership names). Until D11
 * is settled, the paediatric site's name and title are the only ones used;
 * the adult site's names are never shown here.
 */
const EXTRA: Record<number, Pick<Profile, 'claims' | 'pending'>> = {
  0: {
    claims: ['More than a decade in paediatric neuroregeneration, treating children every week.'],
    pending: 'D11',
  },
};

/** /team: the clinical team and the clinical model behind it. */
@Component({
  selector: 'app-team-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [PageHeader, RouterLink],
  templateUrl: './team.page.html',
  styleUrl: './team.page.css',
})
export class TeamPage {
  protected readonly team: readonly Profile[] = TEAM.map((c, i) => ({
    ...c,
    monogram: monogram(c.name),
    claims: EXTRA[i]?.claims ?? [],
    pending: EXTRA[i]?.pending,
  }));

  /** The hospital campus, for medically complex cases. */
  protected readonly hospital = LOCATIONS.find((l) => l.slug === 'cancun');
}
