import { CUSTODY_STEPS, INTEGRATION_THERAPIES, STAGES, therapyInText } from '../../content/site';

/**
 * Glossary terms for /glossary.
 *
 * Rules for every definition:
 * - plain language, short sentences, British English;
 * - accurate and cautious: describe what a thing is, never what it will do
 *   for a child;
 * - programme facts come from src/app/content/site.ts, never re-typed;
 * - medical definitions are general, standard ones. Where the programme has
 *   not published what a therapy involves, the entry says so and is marked
 *   `pending` so the clinical team can supply the wording.
 */
export interface Term {
  /** Anchor id, used as /glossary#<slug>. */
  readonly slug: string;
  readonly term: string;
  /** Abbreviation or other name, also searched. */
  readonly aka?: string;
  /** Paragraphs. */
  readonly def: readonly string[];
  /** Slugs of related terms. */
  readonly see?: readonly string[];
  /** A page on this site that explains more. */
  readonly page?: { readonly label: string; readonly path: string; readonly fragment?: string };
  /** Marked in the UI: the wording waits for the clinical team. */
  readonly pending?: boolean;
}

const stage = (n: number) => STAGES[n - 1];
const therapy = (name: string): string => {
  if (!INTEGRATION_THERAPIES.includes(name)) throw new Error(`Unknown therapy: ${name}`);
  return name;
};

const lowerList = (items: readonly string[]): string =>
  `${items
    .slice(0, -1)
    .map((s) => s.toLowerCase())
    .join(', ')} and ${items.at(-1)?.toLowerCase()}`;

const ON_ARRIVAL =
  'It is one of the integration therapies. Each child is re-evaluated on arrival to decide which ones they qualify for.';

export const TERMS: readonly Term[] = [
  {
    slug: 'administration',
    term: 'Administration',
    def: [
      'The moment the Dezawa MuseCells® are given to your child, under medical oversight. It is the fourth stage of the protocol.',
      stage(4).summary,
    ],
    see: ['intranasal', 'intravenous'],
    page: { label: 'The protocol', path: '/protocol' },
  },
  {
    slug: 'adverse-event',
    term: 'Adverse event',
    def: [
      'In a clinical trial, any unwanted medical event that happens to a participant, whether or not the treatment caused it. Trials record every one, so that safety can be judged.',
    ],
    see: ['clinical-trial'],
  },
  {
    slug: 'anaesthesiology',
    term: 'Anaesthesiology',
    def: [
      'The medical specialty that keeps a patient safe and comfortable during a procedure, including sedation and anaesthesia, and watches breathing, heart and circulation. An anaesthesiologist is part of the clinical team.',
    ],
    page: { label: 'The clinical team', path: '/team' },
  },
  {
    slug: 'autism',
    term: 'Autism spectrum disorder',
    aka: 'ASD, autism',
    def: [
      'A lifelong developmental condition that affects how a person communicates, relates to others and experiences the world. It shows itself very differently from one person to the next.',
      'It is one of the conditions families come to the programme with. Whether the programme is suitable for a child is decided in the candidacy review.',
    ],
    see: ['candidacy-review'],
  },
  {
    slug: 'candidacy-review',
    term: 'Candidacy review',
    def: [
      'The clinical review that decides whether the programme is suitable for your child. It starts with a complimentary consultation, and you may share your child’s medical records if you wish.',
      'Qualified medical professionals make the decision. Nothing is promised in advance, and there is no obligation.',
    ],
    page: { label: 'Book a consultation', path: '/consultation' },
  },
  {
    slug: 'cerebral-palsy',
    term: 'Cerebral palsy',
    aka: 'CP',
    def: [
      'A group of lifelong conditions that affect movement, muscle tone and posture. It is caused by injury to, or differences in, the developing brain, before, during or soon after birth.',
      'The brain injury itself does not get worse over time, though its effects can change as a child grows.',
    ],
  },
  {
    slug: 'chain-of-custody',
    term: 'Chain of custody',
    def: [
      'The documented record of where your child’s cells have been, from the laboratory to the clinic, and who was responsible at each point. Nothing is left to assumption.',
      `It has ${CUSTODY_STEPS.length} steps: ${lowerList(CUSTODY_STEPS.map((s) => s.name))}. The clinic must confirm before any administration.`,
    ],
    see: ['administration', 'dezawa-musecells'],
    page: { label: 'Chain of custody', path: '/chain-of-custody' },
  },
  {
    slug: 'clinical-trial',
    term: 'Clinical trial',
    def: [
      'A research study in people that tests a treatment under a written plan. Early trials are small and mainly check safety. Later, larger trials compare the treatment against a placebo or another treatment to find out whether it works.',
      'The published trials of Muse cell-based products so far are early and small.',
    ],
    see: ['adverse-event', 'placebo'],
    page: { label: 'What the evidence shows', path: '/science', fragment: 'evidence' },
  },
  {
    slug: 'ct',
    term: 'CT scan',
    aka: 'computed tomography',
    def: [
      'A scan that uses X-rays and a computer to make cross-section pictures of the body, including the brain. It is quick and uses a small dose of radiation.',
      'You may share CT reports with the clinical team when you book.',
    ],
    see: ['mri', 'eeg'],
  },
  {
    slug: 'dezawa-musecells',
    term: 'Dezawa MuseCells®',
    aka: 'Muse cells, Multilineage-differentiating Stress Enduring cells',
    def: [
      'A naturally occurring type of cell, found in small numbers in places such as the bone marrow and the skin. They are identified by a surface marker, SSEA-3, and isolated with a selection process developed in Dr. Mari Dezawa’s laboratory at Tohoku University. The platform was first published in 2010.',
      'The word “Muse” on its own carries no guarantee. Authentic Dezawa MuseCells® come only through partners authorised by MCI.',
    ],
    see: ['mci', 'surface-marker'],
    page: { label: 'The science', path: '/science' },
  },
  {
    slug: 'eeg',
    term: 'EEG',
    aka: 'electroencephalogram',
    def: [
      'A test that records the electrical activity of the brain through small sensors placed on the scalp. It is painless. Doctors use it, for example, to look for seizure activity.',
      'You may share EEG reports with the clinical team when you book.',
    ],
    see: ['mri', 'ct'],
  },
  {
    slug: 'electric-stimulation',
    term: therapy('Electric stimulation'),
    def: [
      'A therapy that uses mild electrical currents, usually through pads on the skin, to activate nerves or muscles.',
      ON_ARRIVAL,
    ],
    see: ['integration-therapies'],
  },
  {
    slug: 'exosomes',
    term: 'Exosomes',
    def: [
      'Tiny packages that cells release, carrying proteins and genetic material from one cell to another. They are not cells.',
      'Some clinics offer exosome products. The US Food and Drug Administration (FDA) has warned the public about unapproved regenerative medicine products, including stem cells and exosomes.',
    ],
    see: ['dezawa-musecells', 'mesenchymal-stem-cells'],
  },
  {
    slug: 'genetic-neurological-conditions',
    term: 'Genetic neurological condition',
    def: [
      'A condition of the brain or nerves caused by a change in a gene or chromosome. There are many, and each one is different.',
      'If your child has relevant genetic results, you may share them with the clinical team when you book.',
    ],
  },
  {
    slug: 'hie',
    term: 'Hypoxic-ischaemic encephalopathy',
    aka: 'HIE',
    def: [
      'Brain injury caused by too little oxygen and blood flow to the brain, most often around the time of birth. It is one kind of hypoxic brain injury.',
      'Newborns with moderate or severe HIE are often treated with therapeutic hypothermia. The SHIELD trial studied newborns with HIE.',
    ],
    see: ['hypoxic-brain-injury', 'therapeutic-hypothermia'],
    page: { label: 'The SHIELD trial', path: '/science', fragment: 'evidence' },
  },
  {
    slug: 'homing',
    term: 'Homing',
    def: [
      'The ability of some cells to travel through the body towards damaged tissue. In animal studies, Muse cells given into a vein were found in the damaged organ.',
    ],
    see: ['dezawa-musecells'],
  },
  {
    slug: 'hypoxic-brain-injury',
    term: 'Hypoxic brain injury',
    def: [
      'Injury to the brain caused by a lack of oxygen. It can happen at birth or later in life, for example after a near-drowning or a cardiac arrest.',
    ],
    see: ['hie'],
  },
  {
    slug: 'integration-therapies',
    term: 'Integration therapies',
    aka: 'cellular integration therapies',
    def: [
      'Supportive therapies given before, during and after administration. Regeneration is more than cell administration.',
      `There are ${INTEGRATION_THERAPIES.length}: ${INTEGRATION_THERAPIES.map(therapyInText).join(', ')}. Each child is re-evaluated on arrival to decide which ones they qualify for.`,
    ],
    see: [
      'neurophysiotherapy',
      'neurofeedback',
      'laser-therapy',
      'electric-stimulation',
      'neuroadaptive-strategies',
    ],
    page: { label: 'The protocol', path: '/protocol' },
  },
  {
    slug: 'intranasal',
    term: 'Intranasal',
    def: [
      'Given through the nose. It is one of the two routes for administration. The route is a clinical decision made for each child.',
    ],
    see: ['intravenous', 'administration'],
  },
  {
    slug: 'intravenous',
    term: 'Intravenous',
    aka: 'IV',
    def: [
      'Given into a vein, usually through a thin, soft tube (a cannula) placed in the hand or arm. It is one of the two routes for administration. The route is a clinical decision made for each child.',
    ],
    see: ['intranasal', 'administration'],
  },
  {
    slug: 'laser-therapy',
    term: therapy('Laser therapy'),
    def: ['A light-based therapy.', ON_ARRIVAL],
    see: ['integration-therapies'],
    pending: true,
  },
  {
    slug: 'mesenchymal-stem-cells',
    term: 'Mesenchymal stem cells',
    aka: 'MSC, mesenchymal stromal cells',
    def: [
      'A broad family of cells found in connective tissues such as bone marrow, fat and the umbilical cord. Many clinics use them.',
      'Muse cells are a small group found within mesenchymal cell populations. A product described as “Muse-enriched mesenchymal stem cells” is not necessarily authentic Dezawa MuseCells®.',
    ],
    see: ['dezawa-musecells', 'mci'],
  },
  {
    slug: 'mci',
    term: 'MCI',
    aka: 'MuseCell Innovations®',
    def: [
      'MuseCell Innovations®, the global IP owner for isolating and enriching authentic Muse cells, developed with Tohoku University. MCI authorises distribution only through approved partners. Neorgana is one of them.',
    ],
    see: ['dezawa-musecells'],
    page: { label: 'Authenticity', path: '/authenticity' },
  },
  {
    slug: 'mri',
    term: 'MRI scan',
    aka: 'magnetic resonance imaging',
    def: [
      'A scan that uses a strong magnet and radio waves, not X-rays, to make detailed pictures of the brain and body. It is noisy and takes time, so young children sometimes need sedation to keep still.',
      'You may share MRI reports with the clinical team when you book.',
    ],
    see: ['ct', 'eeg'],
  },
  {
    slug: 'neurological-assessment',
    term: 'Neurological assessment',
    def: [
      'An examination of how the brain and nerves are working: movement, senses, reflexes, development and daily function. It is the first stage of the protocol.',
      stage(1).summary,
    ],
    page: { label: 'The protocol', path: '/protocol' },
  },
  {
    slug: 'neuroadaptive-strategies',
    term: therapy('Neuroadaptive strategies'),
    def: [ON_ARRIVAL],
    see: ['integration-therapies'],
    pending: true,
  },
  {
    slug: 'neurofeedback',
    term: therapy('Neurofeedback'),
    def: [
      'A therapy that shows a person their own brain activity, measured by EEG, as sounds or pictures, so that they can learn to change it.',
      ON_ARRIVAL,
    ],
    see: ['eeg', 'integration-therapies'],
  },
  {
    slug: 'neurophysiotherapy',
    term: therapy('NeuroPhysiotherapy'),
    def: [
      'Physiotherapy for people whose movement is affected by a condition of the brain or nerves. It works on posture, strength, balance and movement.',
      ON_ARRIVAL,
    ],
    see: ['integration-therapies'],
  },
  {
    slug: 'neuroplasticity',
    term: 'Neuroplasticity',
    def: [
      'The brain’s ability to change its connections in response to experience, learning, therapy or injury. It is strongest in early childhood and continues through life.',
    ],
  },
  {
    slug: 'paediatric',
    term: 'Paediatric',
    def: [
      'To do with the medical care of children. The programme’s protocol was designed for children from the start, not adapted from an adult protocol.',
    ],
  },
  {
    slug: 'placebo',
    term: 'Placebo',
    def: [
      'A dummy treatment with no active ingredient. Comparing a treatment against a placebo shows whether the treatment, rather than time or chance, made the difference.',
    ],
    see: ['clinical-trial'],
  },
  {
    slug: 'programme-consultant',
    term: 'Programme consultant',
    def: [
      'The person you speak to in the complimentary consultation. They explain the programme and coordinate the next steps. They do not make medical decisions; the clinical team does.',
    ],
    see: ['candidacy-review'],
  },
  {
    slug: 'regenerative-readiness',
    term: 'Regenerative readiness',
    def: ['The third stage of the protocol.', stage(3).summary],
    page: { label: 'The protocol', path: '/protocol' },
  },
  {
    slug: 'surface-marker',
    term: 'Surface marker',
    def: [
      'A molecule on the outside of a cell that scientists use to recognise a cell type. Muse cells are identified by the marker SSEA-3.',
    ],
    see: ['dezawa-musecells'],
  },
  {
    slug: 'therapeutic-hypothermia',
    term: 'Therapeutic hypothermia',
    aka: 'cooling treatment',
    def: [
      'Carefully cooling a newborn’s body for about three days soon after birth, under close monitoring. It is the standard treatment for newborns with moderate or severe HIE.',
    ],
    see: ['hie'],
  },
  {
    slug: 'tohoku-university',
    term: 'Tohoku University',
    def: [
      'A university in Sendai, Japan. Dr. Mari Dezawa’s laboratory there developed the platform for isolating Muse cells.',
    ],
    see: ['dezawa-musecells', 'mci'],
  },
];
