/**
 * Single source of truth for programme facts used across pages.
 *
 * Every value here comes from PRODUCT.md (facts read from the live sites on
 * 2026-12-06). Facts the team still has to settle are marked `pending` and
 * point at the brand manual's Open decisions (/brand#decisions); render them
 * as placeholders, never as settled claims.
 */

export interface NavItem {
  readonly label: string;
  readonly path: string;
}

export const PRIMARY_NAV: readonly NavItem[] = [
  { label: 'Protocol', path: '/protocol' },
  { label: 'Safety', path: '/safety' },
  { label: 'Science', path: '/science' },
  { label: 'Team', path: '/team' },
  { label: 'Locations', path: '/locations' },
  { label: 'Stories', path: '/stories' },
  { label: 'FAQ', path: '/faq' },
];

export const FOOTER_NAV: readonly { readonly title: string; readonly items: readonly NavItem[] }[] =
  [
    {
      title: 'The programme',
      items: [
        { label: 'The protocol', path: '/protocol' },
        { label: 'Safety & oversight', path: '/safety' },
        { label: 'Chain of custody', path: '/chain-of-custody' },
        { label: 'Authenticity', path: '/authenticity' },
        { label: 'The science', path: '/science' },
        { label: 'Clinical team', path: '/team' },
        { label: 'For your child’s doctor', path: '/for-your-childs-doctor' },
      ],
    },
    {
      title: 'For families',
      items: [
        { label: 'Family stories', path: '/stories' },
        { label: 'Share your story', path: '/share-your-story' },
        { label: 'Questions to ask any clinic', path: '/questions-to-ask' },
        { label: 'Costs & what is included', path: '/costs' },
        { label: 'Plan your visit', path: '/plan-your-visit' },
        { label: 'Locations', path: '/locations' },
        { label: 'Dubai registration', path: '/dubai' },
        { label: 'Questions & answers', path: '/faq' },
        { label: 'Glossary', path: '/glossary' },
      ],
    },
    {
      title: 'Get in touch',
      items: [
        { label: 'Book a consultation', path: '/consultation' },
        { label: 'Contact', path: '/contact' },
      ],
    },
    {
      title: 'Legal',
      items: [
        { label: 'Privacy policy', path: '/privacy-policy' },
        { label: 'Terms & conditions', path: '/terms-and-conditions' },
        { label: 'Medical document notice', path: '/medical-document-notice' },
        { label: 'Accessibility', path: '/accessibility' },
        { label: 'Stories & photos policy', path: '/stories-policy' },
      ],
    },
  ];

export const CONTACT = {
  email: 'contacto@neorgana.com',
  instagram: 'https://www.instagram.com/neorgana',
  responseTime: 'within 2 business days',
  entity: 'Clínica Serum, trading as Neorgana®',
  city: 'Mérida, Yucatán, México',
  legalEffective: '25 June 2026',
} as const;

/** The outcome disclaimer, word for word. It sits beside every story. */
export const OUTCOME_DISCLAIMER =
  "Every child's course is different. These are individual family experiences and are not a promise of any particular outcome; candidacy and all treatment decisions are made by qualified medical professionals.";

export type StageColour = 'coral' | 'cornflower' | 'leaf' | 'mustard';

export interface Stage {
  readonly n: number;
  readonly name: string;
  readonly summary: string;
  readonly colour: StageColour;
}

/** The four protocol stages, in order, with the live site's stage colours. */
export const STAGES: readonly Stage[] = [
  {
    n: 1,
    name: 'Neurological assessment',
    summary:
      "Paediatric intake and a functional review, mapping each child's neurological profile to guide the treatment plan.",
    colour: 'coral',
  },
  {
    n: 2,
    name: 'Preparation & cellular integration therapies',
    summary:
      "Supportive therapies chosen for that profile and the child's readiness, as part of preparing for administration.",
    colour: 'cornflower',
  },
  {
    n: 3,
    name: 'Regenerative readiness',
    summary:
      'Preparation continues until the clinical team judges the child ready. Administration is not scheduled to a fixed date.',
    colour: 'leaf',
  },
  {
    n: 4,
    name: 'Dezawa MuseCells® administration',
    summary:
      'Administered intranasally, intravenously, or both. The route is a clinical decision made for each child from their profile and treatment plan.',
    colour: 'mustard',
  },
];

export interface CustodyStep {
  readonly n: number;
  readonly name: string;
  readonly gloss: string;
}

/** The five-step chain of custody, from lab to clinic. */
export const CUSTODY_STEPS: readonly CustodyStep[] = [
  { n: 1, name: 'Lab verification', gloss: 'The batch is verified at the authorised laboratory.' },
  {
    n: 2,
    name: 'Transport monitoring',
    gloss: 'Conditions are monitored on the way to the clinic.',
  },
  { n: 3, name: 'Clinic receipt', gloss: 'The clinic documents the cells on arrival.' },
  { n: 4, name: 'Patient confirmation', gloss: 'Identity is matched to this child and verified.' },
  {
    n: 5,
    name: 'Administration under oversight',
    gloss: 'Given by the clinical team, under medical oversight.',
  },
];

export const INTEGRATION_THERAPIES: readonly string[] = [
  'NeuroPhysiotherapy',
  'Neurofeedback',
  'Laser therapy',
  'Electric stimulation',
  'Neuroadaptive strategies',
];

/** A therapy name as it reads mid-sentence: generic terms in lower case, NeuroPhysiotherapy kept as a name. */
export const therapyInText = (name: string): string =>
  name === 'NeuroPhysiotherapy' ? name : name.toLowerCase();

export interface Location {
  readonly slug: string;
  readonly name: string;
  readonly country: string;
  readonly status: 'active' | 'coming' | 'partner';
  readonly summary: string;
  readonly url?: string;
  /** Open decision that still qualifies this entry (/brand#decisions). Show it as a placeholder note. */
  readonly pending?: string;
  /** Photograph from the live programme site, with its description. */
  readonly photo?: { readonly src: string; readonly alt: string };
}

export const LOCATIONS: readonly Location[] = [
  {
    slug: 'merida',
    name: 'Mérida',
    country: 'México',
    status: 'active',
    summary: 'The main clinic centre of the programme.',
    photo: {
      src: '/img/neorgana-clinic-merida.webp',
      alt: 'The reception of the Neorgana clinic in Mérida: a white desk, a blue wall with the Neorgana name and a row of chairs.',
    },
  },
  {
    slug: 'cancun',
    name: 'Cancún',
    country: 'México',
    status: 'active',
    summary: 'A hospital campus, for medically complex cases that need hospital-level oversight.',
    photo: {
      src: '/img/Cancun.webp',
      alt: 'Cancún from the air: the hotel zone between the lagoon and the turquoise sea.',
    },
  },
  {
    slug: 'united-states',
    name: 'United States',
    country: 'USA',
    status: 'coming',
    summary: 'Coming in 2027. Details are not yet published.',
  },
  {
    slug: 'dubai',
    name: 'Hope AMC, Dubai',
    country: 'UAE',
    status: 'partner',
    summary: 'Partner clinic where the programme is also available.',
    pending: 'D9',
    url: 'https://www.hope-amc.com',
  },
  {
    slug: 'vienna',
    name: 'DCI Clinic, Vienna',
    country: 'Austria',
    status: 'partner',
    summary: 'Partner clinic where the programme is also available.',
    url: 'https://dci-clinic.com',
  },
];

export interface Clinician {
  readonly name: string;
  readonly role: string;
  readonly focus: string;
  readonly credentials?: readonly string[];
  /** Portrait from the live programme site. */
  readonly portrait?: string;
}

export const TEAM: readonly Clinician[] = [
  {
    name: 'Dr. J. Omar Novelo-Baeza, MD',
    role: 'Medical director · Neorgana Regenerative',
    focus: 'Paediatric neuroregeneration, regenerative medicine, family medicine.',
    portrait: '/img/dr-novelo.webp',
  },
  {
    name: 'Dr. Gabriel Jesús Salazar Estrella',
    role: 'Emergency response & regenerative medicine',
    focus: 'Emergency medicine, regenerative medicine.',
    portrait: '/img/dr-gabriel-salazar.webp',
    credentials: ['AHA Advanced CPR'],
  },
  {
    name: 'Dra. Carla Cecilia Abud Eljure',
    role: 'Anaesthesiology',
    focus: 'Anaesthesiology.',
    portrait: '/img/dr-carla-abud-clean.webp',
    credentials: [
      'MD, Universidad Anáhuac Mayab',
      'Internship, University Hospital of Santiago de Compostela',
      "Specialty training, Hospital General Dr. Agustín O'Horán, Mérida",
      'Professional licence 12138042',
    ],
  },
];

/** Conditions named on the live site. Never framed as "treats" or "cures". */
export const CONDITIONS: readonly string[] = [
  'Hypoxic brain injury',
  'Cerebral palsy',
  'Genetic neurological conditions',
  'Autism spectrum disorder',
];

export const CONTACT_TOPICS: readonly string[] = ['Candidacy', 'Locations', 'Preparation', 'Dubai'];

/** Records families may upload when booking. Never financial or insurance documents. */
export const ACCEPTED_RECORDS: readonly string[] = [
  'Neurological assessments',
  'Imaging (MRI, CT, EEG)',
  'Therapy summaries',
  'Relevant genetic results',
  'Prior treatment records',
];

/** Proof points shown on the live site. Marked site claims until verified (D10, D12). */
export const SITE_CLAIMS = {
  authorised: 'Officially authorised by MuseCell Innovations®',
  patients: { text: '400+ patients treated', pending: 'D12' },
  locations: { text: 'Protocol available in 5 locations', pending: 'D10' },
} as const;
