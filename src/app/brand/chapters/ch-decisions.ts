import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CHAPTERS } from '../manual.data';

interface Decision {
  readonly title: string;
  readonly question: string;
  /** What this manual, and the rebuild, do until the team decides. */
  readonly fallback: string;
  /** Chapter ids where the question comes up. */
  readonly raised: readonly string[];
}

interface Area {
  readonly name: string;
  readonly owner: string;
  readonly decisions: readonly Decision[];
}

const AREAS: readonly Area[] = [
  {
    name: 'Brand and identity',
    owner: 'Brand owner, with the founder',
    decisions: [
      {
        title: 'Logo descriptor spelling',
        question:
          'The logo reads “Pediatric Neuroregeneration” (US, lower-case r); the programme name and copy read “Paediatric NeuroRegeneration”. Which one does the artwork carry?',
        fallback: 'Artwork unchanged; copy keeps British spelling and capital R.',
        raised: ['brand', 'identity'],
      },
      {
        title: 'Wordmark-only logo and favicon',
        question:
          'Is there a master file of the wordmark without the descriptor, and an approved small mark (the gradient “o”?) for favicons and avatars?',
        fallback: 'The full logo where it fits; the current favicon elsewhere. No new mark drawn.',
        raised: ['identity'],
      },
      {
        title: 'Relationship with the adult site',
        question:
          'How does Neorgana Pediatrics sit beside neorgana.com: one parent brand with two descriptors, or two looks that share a name?',
        fallback: 'Shared name and wordmark; this manual covers the paediatric site only.',
        raised: ['identity'],
      },
      {
        title: 'Text-grade colours',
        question:
          'Approve Muted Text, Rose Deep and the four stage -text shades, so small text passes 4.5 : 1?',
        fallback: 'The rebuild uses them, marked as proposed; the live site is unchanged.',
        raised: ['colour'],
      },
      {
        title: 'Kicker labels',
        question:
          'Keep the small caps label with an accent rule above section headings, or drop it and let the heading speak?',
        fallback: 'Dropped in the rebuild (the manual recommends this); documented as live.',
        raised: ['typography'],
      },
      {
        title: 'Heading case',
        question:
          'The live site sets headings in Title Case. Keep it, or move to sentence case, which reads more calmly and translates better?',
        fallback: 'Title Case for headings, as live.',
        raised: ['typography'],
      },
      {
        title: 'Icon set',
        question: 'Adopt the proposed functional icon set, drawn on one grid and stroke?',
        fallback: 'Icons used only where the chapter shows them, marked as proposed.',
        raised: ['icons'],
      },
      {
        title: 'Print colour and stock',
        question:
          'Which CMYK and Pantone values match Paper, Ink and Rose, and on which stock? None have been proofed.',
        fallback: 'No print run until a proof is approved; screen values only.',
        raised: ['print'],
      },
    ],
  },
  {
    name: 'Facts and claims',
    owner: 'Programme lead, with the clinical team',
    decisions: [
      {
        title: 'Dubai status',
        question:
          'The site says the programme is available at Hope AMC, Dubai, and also that Dubai is “Opening December 2026”. Which is true today?',
        fallback: 'Copy says registration is open for news; no availability claim.',
        raised: ['voice'],
      },
      {
        title: 'Location count',
        question:
          'The claim is “5 locations”; the paediatric site lists four active sites plus the USA in 2027, and the adult site adds Mexico City. What is the count?',
        fallback: 'Name the locations; drop the number.',
        raised: ['voice'],
      },
      {
        title: 'Leadership names',
        question:
          'Is Dr. J. Omar Novelo-Baeza (paediatric site) the same person as Omar Novelo, Founder and CEO, and Dr José Omar Novelo, National Medical Director (adult site)?',
        fallback: "Use the paediatric site's name and title only.",
        raised: ['voice'],
      },
      {
        title: '“400+ patients treated”',
        question:
          'What is the source, and does it count children, adults or both? A claim we cannot cite does not ship.',
        fallback: 'Shown only as written on the live site, marked as a site claim.',
        raised: ['voice'],
      },
      {
        title: 'Testimonials',
        question:
          'Which of the live quotes and stories are real, and is written consent on file for each?',
        fallback: 'Placeholders, marked as placeholders in source, always with the disclaimer.',
        raised: ['voice'],
      },
      {
        title: 'Photo consent',
        question:
          'Is written consent on file for the children in the existing photographs? Do identifiable children ever appear?',
        fallback:
          'No identifiable child in new work; existing photos only once consent is confirmed.',
        raised: ['imagery'],
      },
    ],
  },
  {
    name: 'Product and web',
    owner: 'Product owner, with legal for privacy',
    decisions: [
      {
        title: 'Primary button colour',
        question:
          'White on Rose measures 4.29 : 1 and fails for a 12 px label. Move the fill to Rose Deep, or enlarge the label?',
        fallback: 'Rose Deep in the rebuild.',
        raised: ['web'],
      },
      {
        title: 'Dark theme',
        question:
          'Does the site need a dark theme? Every text-grade colour would need a dark value.',
        fallback: 'Light only; color-scheme: light.',
        raised: ['web'],
      },
      {
        title: 'Translations',
        question:
          'Does the rebuild ship Spanish, and Arabic (right to left) for Dubai? Who translates and reviews medical wording?',
        fallback:
          'English only (en-GB); layouts built with logical properties so RTL stays possible.',
        raised: ['voice'],
      },
      {
        title: 'Social media language',
        question: 'Do posts go out in English only, or in Spanish and Arabic too, per audience?',
        fallback: 'English, as live.',
        raised: ['social'],
      },
      {
        title: 'Booking provider',
        question:
          'Which system runs /book and the patient portals, who owns it, and can it carry these components and words?',
        fallback: 'Booking links to the live portal.',
        raised: ['web'],
      },
      {
        title: 'Cookies',
        question:
          'As analytics or a booking embed are added, does “This site has no cookies” stay true? If not, what replaces it?',
        fallback: 'Nothing that sets a cookie is added; the notice stays.',
        raised: ['web'],
      },
    ],
  },
];

/** Chapter 12 of the brand design manual: the decision log. */
@Component({
  selector: 'bm-ch-decisions',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './ch-decisions.html',
  styleUrl: './ch-decisions.css',
})
export class ChDecisions {
  protected readonly areas = AREAS;
  protected readonly total = AREAS.reduce((n, a) => n + a.decisions.length, 0);

  protected chapterTitle(id: string): string {
    return CHAPTERS.find((c) => c.id === id)?.title ?? id;
  }

  /** Running number across all areas, so a decision can be cited as “D7”. */
  protected number(areaIndex: number, i: number): number {
    return AREAS.slice(0, areaIndex).reduce((n, a) => n + a.decisions.length, 0) + i + 1;
  }
}
