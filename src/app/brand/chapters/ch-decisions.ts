import { DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CHAPTERS, ISSUE_URL, RESEARCH_URL } from '../manual.data';

interface Decision {
  readonly title: string;
  readonly question: string;
  /** What this manual, and the rebuild, do until the team decides. */
  readonly fallback: string;
  /** Chapter ids where the question comes up. */
  readonly raised: readonly string[];
  /** The decision, once made. The row stays, so the running numbers never shift. */
  readonly decided?: string;
  /** When it was decided, as an ISO date. */
  readonly decidedOn?: string;
  /** On what grounds, and with what sign-off still to come. */
  readonly basis?: string;
  /** Where the grounds are written down; the research by default. */
  readonly basisUrl?: string;
  /** A decision made in part: what is settled and what still waits. */
  readonly partly?: string;
}

/** D5, D6, D15 and D16 were decided on the audience and brand research. */
const ON_RESEARCH = {
  decidedOn: '2026-12-06',
  basis: 'on the research’s recommendation, pending team sign-off',
} as const;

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
        title: 'Palette',
        question:
          'Approve the palette and its text-grade colours, so small text passes 4.5 : 1 and the stages stay apart?',
        fallback: 'The rebuild uses them, marked as proposed; the live site is unchanged.',
        raised: ['colour'],
        decided:
          'Counted-thread palette, replacing the research palette at the client’s request; pending team sign-off. Cotton, an añil Field, Action (bugambilia) for buttons and Action Deep for links, Marigold as the action on the Field, and the stages Action, Cobalt, Emerald and Marigold Dark. The research palette (Paper, Rose Deep, Plum; Coral, Origin Blue, Teal, Amber) is retired.',
        decidedOn: '2026-12-06',
        basis: 'issue #39',
        basisUrl: ISSUE_URL,
      },
      {
        title: 'Kicker labels',
        question:
          'Keep the small caps label with an accent rule above section headings, or drop it and let the heading speak?',
        fallback: 'Dropped in the rebuild (the manual recommends this); documented as live.',
        raised: ['typography'],
        decided:
          'Dropped. The heading names the section on its own; a kicker repeats it and grows the most in translation.',
        ...ON_RESEARCH,
      },
      {
        title: 'Heading case',
        question:
          'The live site sets headings in Title Case. Keep it, or move to sentence case, which reads more calmly and translates better?',
        fallback: 'Title Case for headings, as live.',
        raised: ['typography'],
        decided:
          'Sentence case everywhere: site, documents and posts. Proper nouns and registered marks keep their capitals.',
        ...ON_RESEARCH,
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
          'Which CMYK and Pantone values match Ink, the Field, Action and the thread colours, and on which stock? None have been proofed.',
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
          'The live site’s photographs are in use on the rebuild pending consent; any photograph whose consent is not confirmed comes down. No identifiable child in new work without it.',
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
        decided:
          'Both: a darker fill and a larger label, Inter 16 px in sentence case, 48 px tall, with the Ink focus ring. The fill was Rose Deep #a73d61; with the D4 palette it is Action #d4105a (white at 5.22 : 1) as a sewn patch, and the secondary button has an Ink border.',
        ...ON_RESEARCH,
      },
      {
        title: 'Dark theme',
        question:
          'Does the site need a dark theme? Every text-grade colour would need a dark value.',
        fallback: 'Light only; color-scheme: light.',
        raised: ['web'],
        decided:
          'No dark theme at launch; revisit with evidence. Light only, color-scheme: light, forced colours supported. The drafted dark palette is reserved, not approved.',
        ...ON_RESEARCH,
      },
      {
        title: 'Translations',
        question:
          'Does the rebuild ship Spanish, and Arabic (right to left) for Dubai? Who translates and reviews medical wording?',
        fallback:
          'English only (en-GB); layouts built with logical properties so RTL stays possible.',
        raised: ['voice', 'typography'],
        partly:
          'Spanish: decided; Arabic: waiting on D9. Spanish ships first. Arabic follows once the Dubai offer is confirmed, set in IBM Plex Sans Arabic. A native-speaking clinician reviews each translation before it is published.',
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
  {
    name: 'Regulatory and legal',
    owner: 'Founder, with counsel in México, the UAE and the EU',
    decisions: [
      {
        title: 'MCI directory listing',
        question:
          'MuseCell Innovations’ public directory lists Neorgana in Franklin, Tennessee, not Mérida or Cancún. A family checking it today would be confused. Who asks MCI to correct it, and to what?',
        fallback:
          'The site sends families to MCI’s own verification page and says where Neorgana treats; it never relies on the certificate PDF alone.',
        raised: ['brand', 'voice'],
      },
      {
        title: 'Authorisation is not exclusive',
        question:
          'MCI also lists Dynasty Clinic in Dubai, which markets Muse cells for cerebral palsy and HIE. How does Neorgana describe its authorisation there?',
        fallback:
          'Never imply exclusivity. Lead with the paediatric protocol, the per-child chain of custody and the oversight.',
        raised: ['brand'],
      },
      {
        title: 'COFEPRIS advertising permit',
        question:
          'Mexican rules need a COFEPRIS permit for clinic advertising and refuse claims of unproven efficacy. Does the site need a permit, and which copy must change?',
        fallback:
          'The rebuild stays a noindex mock; nothing is published as advertising before counsel reviews it.',
        raised: ['voice', 'web'],
      },
      {
        title: 'Spanish-language copy',
        question:
          'Article 7 of the Mexican advertising rules requires Spanish. Which pages ship in Spanish first, and who reviews medical and legal wording?',
        fallback: 'English only in the mock; localisation is planned in issue #23.',
        raised: ['voice', 'web'],
      },
      {
        title: 'Written consent for health data',
        question:
          'Mexico’s 2025 data law needs written consent for health data, by signature or an authentication mechanism, so a ticked box is probably not enough. What does the booking provider support?',
        fallback:
          'Forms send nothing yet. The consent box is shown as interim and designed with the provider.',
        raised: ['web'],
      },
      {
        title: 'Costs',
        question:
          'Most competitors publish prices or ranges; Neorgana publishes nothing. Publish ranges, or explain how cost is set and give a written quote before any commitment?',
        fallback: 'A costs page explains what drives cost and what is included, with no figures.',
        raised: ['web', 'voice'],
      },
      {
        title: 'WhatsApp as a channel',
        question:
          'Families and partner clinics use WhatsApp. Is it offered, and if so how is health information kept out of it?',
        fallback: 'Not offered; email, telephone and the booking form only.',
        raised: ['web'],
      },
      {
        title: '“Higher Standard” taglines',
        question:
          'Dubai rules ban superlatives and comparisons such as “the only”, “safest”, “unique” and “pioneer”, and the ASA weighs overall impression. Do the taglines need evidence or new wording?',
        fallback:
          'Kept on the English site and flagged for counsel; no other superlatives are added.',
        raised: ['brand', 'voice'],
      },
      {
        title: 'CL2020 relationship',
        question:
          'All five published Muse-cell trials tested CL2020, which its developer stopped developing in February 2023. Does the site explain how the programme’s cells relate to it?',
        fallback: '/science reports only what the trials tested.',
        raised: ['voice'],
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
  imports: [DatePipe],
})
export class ChDecisions {
  protected readonly areas = AREAS;
  protected readonly researchUrl = RESEARCH_URL;
  protected readonly total = AREAS.reduce((n, a) => n + a.decisions.length, 0);
  protected readonly closed = AREAS.reduce(
    (n, a) => n + a.decisions.filter((d) => d.decided).length,
    0,
  );

  protected chapterTitle(id: string): string {
    return CHAPTERS.find((c) => c.id === id)?.title ?? id;
  }

  /** Running number across all areas, so a decision can be cited as “D7”. */
  protected number(areaIndex: number, i: number): number {
    return AREAS.slice(0, areaIndex).reduce((n, a) => n + a.decisions.length, 0) + i + 1;
  }
}
