import {
  ACCEPTED_RECORDS,
  CONDITIONS,
  CONTACT,
  CUSTODY_STEPS,
  INTEGRATION_THERAPIES,
  LOCATIONS,
  type NavItem,
  STAGES,
  TEAM,
} from '../../content/site';

/**
 * Questions and answers for /faq.
 *
 * Every answer uses only facts from PRODUCT.md, src/app/content/site.ts and
 * the live legal pages. Where a fact is not published (prices, insurance,
 * travel help, programme length), the answer says so and routes the family
 * to the consultation. Nothing here promises an outcome.
 */

export interface FaqItem {
  readonly id: string;
  readonly q: string;
  /** Paragraphs, in order. */
  readonly a: readonly string[];
  /** An optional list shown after the first paragraph. */
  readonly list?: readonly string[];
  /** Pages that answer the question in more depth. */
  readonly more?: readonly NavItem[];
}

export interface FaqGroup {
  readonly id: string;
  readonly title: string;
  readonly items: readonly FaqItem[];
}

const lower = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);

const join = (items: readonly string[]) =>
  items.length < 2
    ? items.join('')
    : `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}`;

const [director, emergency, anaesthesia] = TEAM;
const byStatus = (status: (typeof LOCATIONS)[number]['status']) =>
  LOCATIONS.filter((l) => l.status === status);
const where = (l: (typeof LOCATIONS)[number]) => `${l.name}, ${l.country}`;
const cancun = LOCATIONS.find((l) => l.slug === 'cancun');
const usa = LOCATIONS.find((l) => l.slug === 'united-states');

const CONSULTATION: NavItem = { label: 'Book a consultation', path: '/consultation' };

export const FAQ_GROUPS: readonly FaqGroup[] = [
  {
    id: 'candidacy',
    title: 'Candidacy',
    items: [
      {
        id: 'who-for',
        q: 'Which children is the programme for?',
        a: [
          'The programme is for children with complex neurological conditions. The conditions named on this site are:',
          'Naming a condition is not a promise that a child is a candidate. Candidacy is decided for each child by qualified medical professionals, after a clinical review.',
        ],
        list: CONDITIONS,
        more: [CONSULTATION],
      },
      {
        id: 'how-decided',
        q: 'How is candidacy decided?',
        a: [
          'Through a clinical review. It starts with a complimentary consultation: one hour, by video or telephone, with a Neorgana programme consultant. The consultation is a candidacy review with no obligation, and it includes direct programme coordination.',
          `We reply to enquiries ${CONTACT.responseTime}.`,
        ],
        more: [CONSULTATION],
      },
      {
        id: 'records-first',
        q: 'Do I need to send medical records before the consultation?',
        a: [
          'No. Uploading records is voluntary, and the consultation goes ahead without them. If you choose to send them, these are the records that help:',
          'Only the clinical team reviews them. Please do not upload financial or insurance documents.',
        ],
        list: ACCEPTED_RECORDS,
        more: [{ label: 'Medical document notice', path: '/medical-document-notice' }],
      },
      {
        id: 'will-it-help',
        q: 'Can you tell me whether treatment will help my child?',
        a: [
          "No one can promise that, and we will not. Every child's course is different, and the programme is not a cure for any condition. Candidacy and all treatment decisions are made by qualified medical professionals.",
          'What we can do is explain every step, show you the documentation, and answer your questions before you decide anything.',
        ],
      },
    ],
  },
  {
    id: 'protocol',
    title: 'The protocol',
    items: [
      {
        id: 'stages',
        q: 'What are the stages of the protocol?',
        a: ['There are four stages, always in this order:'],
        list: STAGES.map((s) => `${s.name}: ${lower(s.summary)}`),
        more: [{ label: 'The protocol', path: '/protocol' }],
      },
      {
        id: 'route',
        q: 'How are the cells given?',
        a: [
          'Dezawa MuseCells® are administered intranasally, intravenously, or both. The route is a clinical decision made for each child from their profile and treatment plan.',
        ],
      },
      {
        id: 'therapies',
        q: 'What are the integration therapies?',
        a: [
          'Regeneration is more than cell administration. Cellular integration therapies are given before, during and after administration. They are:',
          'Each child is re-evaluated on arrival to decide which of these therapies they qualify for.',
        ],
        list: INTEGRATION_THERAPIES,
      },
      {
        id: 'adult-protocol',
        q: 'Is this an adult protocol adapted for children?',
        a: [
          'No. The protocol was designed for children, around this one cell type, from the ground up.',
        ],
      },
      {
        id: 'how-long',
        q: 'How long does the programme take?',
        a: [
          'We have not published a fixed length. Preparation continues until the child is ready, so the timing is different for each child. Ask about it in your consultation, where it can be discussed for your child.',
        ],
        more: [CONSULTATION],
      },
    ],
  },
  {
    id: 'safety',
    title: 'Safety',
    items: [
      {
        id: 'oversight',
        q: 'Who oversees my child’s treatment?',
        a: [
          `The clinical team is led by ${director.name}, ${director.role}. Anaesthesiology is part of the clinical team (${anaesthesia.name}), and so is emergency medicine (${emergency.name}).`,
          'Every clinic has emergency readiness, and biologic handling follows local rules. Cells are administered by the clinical team, under medical oversight.',
        ],
        more: [
          { label: 'Safety & oversight', path: '/safety' },
          { label: 'Clinical team', path: '/team' },
        ],
      },
      {
        id: 'complex',
        q: 'My child is medically complex. Where would they be treated?',
        a: [
          `${cancun ? `${cancun.name} is ${lower(cancun.summary)}` : ''} Which clinic suits your child is a clinical decision, made with you during the candidacy review.`.trim(),
        ],
        more: [{ label: 'Locations', path: '/locations' }],
      },
      {
        id: 'research',
        q: 'What does the published research show?',
        a: [
          'The SHIELD trial, published in Stem Cells Translational Medicine in November 2024, was a safety study. Nine newborns with hypoxic-ischaemic encephalopathy (brain injury from lack of oxygen around birth), who were also receiving therapeutic hypothermia, each had one intravenous dose of a Muse cell-based product. There was no control group.',
          'There were no significant adverse events and all nine survived. Two-thirds had normal developmental scores at follow-up, but without a control group the trial cannot show whether the cells made any difference. The authors call the findings preliminary and say a randomised study is needed.',
          'SHIELD says nothing about older children, cerebral palsy, autism or the intranasal route.',
        ],
        more: [{ label: 'The science', path: '/science' }],
      },
    ],
  },
  {
    id: 'cells',
    title: 'Cells & authenticity',
    items: [
      {
        id: 'what-are',
        q: 'Where do Dezawa MuseCells® come from?',
        a: [
          "The platform was first published in PNAS in 2010 by Dr. Mari Dezawa's team at Tohoku University. MuseCell Innovations® (MCI) is the global IP owner for isolating and enriching authentic Muse cells.",
        ],
        more: [{ label: 'The science', path: '/science' }],
      },
      {
        id: 'muse-name',
        q: 'Another clinic says it uses Muse cells. Is that the same?',
        a: [
          'Not necessarily. The word “Muse” on its own carries no guarantee. MCI authorises distribution only through approved partners, and Neorgana is one of them. Products have entered the market under the name without demonstrated provenance.',
          'Ask any clinic, including ours, to show you where the cells came from, and to prove it for your child.',
        ],
        more: [{ label: 'Authenticity', path: '/authenticity' }],
      },
      {
        id: 'right-cells',
        q: 'How do I know the cells given to my child are the right ones?',
        a: [
          'Every step from the laboratory to the clinic is documented for your child, in five steps:',
          'The clinic must confirm before any administration. Nothing is left to assumption.',
        ],
        list: CUSTODY_STEPS.map((s) => s.name),
        more: [{ label: 'Chain of custody', path: '/chain-of-custody' }],
      },
    ],
  },
  {
    id: 'travel',
    title: 'Travel & locations',
    items: [
      {
        id: 'where',
        q: 'Where is the programme available?',
        a: [
          `Active clinics: ${join(byStatus('active').map(where))}. Partner clinics where the programme is also available: ${join(byStatus('partner').map((l) => l.name))}.`,
          usa ? `${usa.name}: ${lower(usa.summary)}` : '',
        ].filter(Boolean),
        more: [{ label: 'Locations', path: '/locations' }],
      },
      {
        id: 'travel-consult',
        q: 'Do we need to travel for the consultation?',
        a: [
          'No. The consultation is by video or telephone. Treatment itself takes place at a participating clinic.',
        ],
        more: [CONSULTATION],
      },
      {
        id: 'travel-help',
        q: 'Do you help with travel and accommodation?',
        a: [
          'The consultation includes direct programme coordination. We have not yet published details of travel or accommodation support, so please ask about it in your consultation.',
        ],
        more: [{ label: 'Plan your visit', path: '/plan-your-visit' }],
      },
      {
        id: 'dubai',
        q: 'How do I hear about the programme in Dubai?',
        a: [
          'Register your contact details and we will tell you about the programme in Dubai. Please do not include any medical information in that form.',
        ],
        more: [{ label: 'Dubai registration', path: '/dubai' }],
      },
    ],
  },
  {
    id: 'costs',
    title: 'Costs',
    items: [
      {
        id: 'consultation-cost',
        q: 'Does the consultation cost anything?',
        a: ['No. The consultation is complimentary, one hour long, and there is no obligation.'],
        more: [CONSULTATION],
      },
      {
        id: 'programme-cost',
        q: 'How much does the programme cost?',
        a: [
          'We have not published prices for the programme. A programme consultant can talk you through costs in the complimentary consultation.',
        ],
        more: [CONSULTATION],
      },
      {
        id: 'insurance',
        q: 'Is the programme covered by insurance?',
        a: [
          'We have not published information about insurance. Please ask in your consultation, and do not upload insurance documents with your medical records.',
        ],
        more: [CONSULTATION],
      },
    ],
  },
  {
    id: 'records',
    title: 'Records & privacy',
    items: [
      {
        id: 'who-sees',
        q: "Who sees my child's medical records?",
        a: [
          `Only the clinical team, including the Medical Director, ${director.name}, and the specialists involved in the candidacy review. Records are not shared outside the clinical team except with participating clinic partners involved in your child's care, or where the law requires it.`,
        ],
        more: [{ label: 'Medical document notice', path: '/medical-document-notice' }],
      },
      {
        id: 'retention',
        q: 'How long do you keep our information?',
        a: [
          'For as long as the purposes in the privacy policy and medical recordkeeping rules require. Where no specific legal obligation applies, we keep it for at most five years after your last contact with us, and then delete or anonymise it. You can ask us to delete your documents sooner.',
        ],
        more: [{ label: 'Privacy policy', path: '/privacy-policy' }],
      },
      {
        id: 'name-photos',
        q: "Will my child's name or photographs be published?",
        a: [
          "We never publish a child's name. Photographs or video are taken and used only with your explicit written consent, and declining does not affect your access to the programme in any way.",
        ],
        more: [{ label: 'Privacy policy', path: '/privacy-policy' }],
      },
      {
        id: 'rights',
        q: 'Can I see, correct or delete what you hold about us?',
        a: [
          `Depending on where you live, yes. Write to ${CONTACT.email} and we will respond within 30 days.`,
        ],
        more: [{ label: 'Privacy policy', path: '/privacy-policy' }],
      },
    ],
  },
  {
    id: 'after',
    title: 'After treatment',
    items: [
      {
        id: 'after-what',
        q: 'What happens after administration?',
        a: [
          'Integration therapies continue after administration as well as before and during it. We have not yet published a full guide to what to expect after treatment; ask about it in your consultation.',
        ],
        more: [{ label: 'Plan your visit', path: '/plan-your-visit' }],
      },
      {
        id: 'home-doctor',
        q: "Can our child's own doctors review the protocol?",
        a: [
          "Yes. Families take the protocol documentation home, so their child's own clinicians can review it.",
        ],
      },
      {
        id: 'share',
        q: 'Can we share our story?',
        a: [
          "Yes, if you would like to. Nothing is published automatically: we ask for your written permission first, and we never publish your child's name.",
        ],
        more: [{ label: 'Share your story', path: '/share-your-story' }],
      },
    ],
  },
];
