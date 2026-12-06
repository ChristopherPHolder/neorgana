/**
 * Every question the ISSCR tells families to ask a clinic, grouped as the
 * guide groups them (ISSCR Guide to Stem Cell Treatments, February 2024,
 * §4.c; summarised in docs/wiki/research/journey-features-and-compliance.md
 * §6.6).
 *
 * An answer is written only where PRODUCT.md supports it. Where it does not,
 * `answer` is empty and the page says "ask us in your consultation". Where a
 * fact is owed by the team, `placeholder` names the gap and renders as a
 * `.placeholder-note`. Never fill a gap by guessing.
 */

import { INTEGRATION_THERAPIES, LOCATIONS, STAGES, TEAM, therapyInText } from '../../content/site';

const list = (items: readonly string[]): string =>
  items.length < 2 ? items.join('') : `${items.slice(0, -1).join(', ')} and ${items.at(-1)}`;

const [DIRECTOR, EMERGENCY] = TEAM;
const HOSPITAL = LOCATIONS.find((l) => l.slug === 'cancun');
const ADMINISTRATION = STAGES.at(-1);

export interface PageLink {
  readonly label: string;
  readonly path: string;
  readonly fragment?: string;
}

export interface IsscrQuestion {
  readonly id: string;
  readonly q: string;
  /** Neorgana's answer, one paragraph per entry. Empty: ask us. */
  readonly answer: readonly string[];
  /** True when part of the answer still has to be given in the consultation. */
  readonly ask?: boolean;
  /** A fact the team still owes, shown as a marked placeholder. */
  readonly placeholder?: string;
  readonly links?: readonly PageLink[];
}

export interface IsscrGroup {
  readonly id: string;
  readonly title: string;
  readonly items: readonly IsscrQuestion[];
}

export const ISSCR = {
  guide: 'https://www.isscr.org/resources/patient-guide',
  pdf: 'https://www.isscr.org/s/ISSCR_PatientHandbook_v12_Feb2024_Redesign_v4b.pdf',
  checked: '6 December 2026',
} as const;

export const ISSCR_GROUPS: readonly IsscrGroup[] = [
  {
    id: 'treatment',
    title: 'The treatment',
    items: [
      {
        id: 'routine',
        q: 'Is this treatment routine for my child’s condition?',
        answer: [
          'No. Dezawa MuseCells® are not a standard treatment for any condition named on this site. The published research is at an early stage.',
        ],
        links: [{ label: 'What the research does and does not show', path: '/science' }],
      },
      {
        id: 'alternatives',
        q: 'What are the alternatives?',
        answer: [],
        ask: true,
        links: [{ label: 'Information for your child’s doctor', path: '/for-your-childs-doctor' }],
      },
      {
        id: 'trials',
        q: 'Could this treatment affect my child’s eligibility for clinical trials?',
        answer: [],
        ask: true,
      },
      {
        id: 'benefits',
        q: 'What benefits might we see, how are they measured, and over what time?',
        answer: [
          'We do not promise any outcome. Every child’s course is different, and qualified medical professionals decide candidacy and treatment.',
        ],
        ask: true,
      },
      {
        id: 'other-care',
        q: 'What other care is needed, and how does it fit my child’s long-term plan?',
        answer: [
          `Cellular integration therapies sit before, during and after administration: ${list(INTEGRATION_THERAPIES.map(therapyInText))}. Each child is re-evaluated on arrival to decide which ones they qualify for.`,
        ],
        ask: true,
      },
      {
        id: 'how',
        q: 'How is the treatment done?',
        answer: [`In ${STAGES.length} stages: ${STAGES.map((st) => st.name).join('; ')}.`],
        links: [{ label: 'The four stages', path: '/protocol' }],
      },
      {
        id: 'source',
        q: 'Where do the cells come from, and how are they identified, isolated and grown?',
        answer: [
          'Authentic Dezawa MuseCells® are a naturally occurring cell type, identified by a specific surface marker and isolated through a selection process developed in Dr. Mari Dezawa’s laboratory at Tohoku University. MuseCell Innovations® (MCI) holds the intellectual property and authorises distribution only through approved partners. Neorgana is one of them.',
          'Each dose is documented from the laboratory to the clinic in five steps.',
        ],
        ask: true,
        placeholder:
          'The donor source and how the cells are grown before use are not yet published.',
        links: [
          { label: 'Authenticity', path: '/authenticity' },
          { label: 'Chain of custody', path: '/chain-of-custody' },
        ],
      },
      {
        id: 'differentiated',
        q: 'Are the cells differentiated into another cell type before they are given?',
        answer: [
          'The cells are selected by a natural surface marker, and their genome is left intact.',
        ],
        ask: true,
      },
      {
        id: 'delivery',
        q: 'How are the cells delivered?',
        answer: [ADMINISTRATION?.summary.replace(/^Administered i/, 'I') ?? ''],
      },
      {
        id: 'rejection',
        q: 'If the cells are not my child’s own, how is rejection prevented?',
        answer: [],
        ask: true,
      },
    ],
  },
  {
    id: 'evidence',
    title: 'Evidence and oversight',
    items: [
      {
        id: 'evidence',
        q: 'What is the current evidence?',
        answer: [
          'The cell platform was first published in PNAS in 2010. MCI’s public research hub gathers more than 120 studies. The study closest to children is the SHIELD trial (Stem Cells Translational Medicine, November 2024): a safety study in nine newborns with hypoxic-ischaemic encephalopathy, each given one intravenous dose, with no comparison group. It was not designed to show benefit, and it did not study older children, cerebral palsy, autism or intranasal delivery.',
        ],
        links: [{ label: 'The research library', path: '/science' }],
      },
      {
        id: 'own-studies',
        q: 'Has the clinic run its own studies?',
        answer: ['No outcome data from this programme is published.'],
        ask: true,
      },
      {
        id: 'independent',
        q: 'Is there independent oversight, and can you name independent experts?',
        answer: [
          'The protocol is the responsibility of the programme’s medical director. Independent oversight is not yet described on this site.',
        ],
        ask: true,
      },
      {
        id: 'accredited',
        q: 'Are the clinic and the cell-processing facility accredited?',
        answer: [
          'Neorgana is authorised by MuseCell Innovations® to provide Dezawa MuseCells®. Authorisation is not the same as accreditation.',
        ],
        ask: true,
        placeholder: 'Clinic licence and permit numbers are to be published (open decision D23).',
        links: [{ label: 'How to check an authorisation', path: '/authenticity' }],
      },
      {
        id: 'approval',
        q: 'Is the treatment approved by the EMA, FDA, PMDA or TGA for this condition?',
        answer: [
          'No. Dezawa MuseCells® do not have approval from any of these agencies for the conditions named on this site. Regulatory status differs from country to country.',
        ],
        placeholder: 'The product’s regulatory status in México is to be confirmed with counsel.',
      },
    ],
  },
  {
    id: 'safety',
    title: 'Safety and emergencies',
    items: [
      {
        id: 'risks',
        q: 'What are the immediate and long-term risks?',
        answer: [],
        ask: true,
        placeholder:
          'The clinical team is writing the risks for each route of administration. Expect them in writing in your consent form.',
      },
      {
        id: 'adverse',
        q: 'What happens if there is an adverse reaction, and who is the emergency contact?',
        answer: [
          `Every participating clinic keeps response protocols, emergency pathways and continuous patient monitoring through every stage. ${HOSPITAL?.name}: ${HOSPITAL?.summary.toLowerCase()}`,
        ],
        ask: true,
        placeholder: 'The named emergency contact for families is not yet published.',
        links: [{ label: 'Safety & oversight', path: '/safety' }],
      },
      {
        id: 'allergic',
        q: 'Can the clinic handle a serious allergic reaction?',
        answer: [
          `Emergency readiness is in place at every clinic. The clinical team includes ${EMERGENCY.name} (${EMERGENCY.focus.replace(/\.$/, '').toLowerCase()}; ${EMERGENCY.credentials?.join(', ')}) and an anaesthesiologist.`,
        ],
        links: [{ label: 'The clinical team', path: '/team' }],
      },
      {
        id: 'follow-up',
        q: 'What follow-up is needed, and for how long?',
        answer: ['Integration therapies continue after administration.'],
        ask: true,
      },
      {
        id: 'doctor',
        q: 'Who is the doctor in charge, and what is their training?',
        answer: [
          `${DIRECTOR.name}, ${DIRECTOR.role}. Clinical focus: ${DIRECTOR.focus.toLowerCase()}`,
        ],
        placeholder: 'The medical director’s professional licence (cédula) number is to be added.',
        links: [{ label: 'The clinical team', path: '/team' }],
      },
    ],
  },
  {
    id: 'cost',
    title: 'Cost',
    items: [
      {
        id: 'included',
        q: 'What is included, and what other costs should we expect?',
        answer: [
          'We do not publish prices. You receive a written quote for your child before any commitment.',
        ],
        ask: true,
        links: [{ label: 'How cost is set', path: '/costs' }],
      },
      {
        id: 'emergency-cost',
        q: 'What does emergency care cost, and who pays for it?',
        answer: [],
        ask: true,
      },
      {
        id: 'disability',
        q: 'Who pays for long-term care if a complication causes a disability?',
        answer: [],
        ask: true,
      },
      { id: 'legal', q: 'Who pays legal fees if something goes wrong?', answer: [], ask: true },
      {
        id: 'insurance',
        q: 'What will insurance cover, and can we get approval before treatment?',
        answer: [
          'Ask your insurer directly. Please do not upload financial or insurance documents when you book.',
        ],
        ask: true,
      },
    ],
  },
];
