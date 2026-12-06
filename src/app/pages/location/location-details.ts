/**
 * Page copy for each location, keyed by the slug in `LOCATIONS`
 * (src/app/content/site.ts). Facts here come from PRODUCT.md only.
 *
 * PLACEHOLDER: no address, phone number, opening hours or facility list is
 * published for any location in this rebuild. Those fields render as marked
 * placeholders until the programme supplies them; never fill them by guessing.
 */

export interface LocationDetail {
  /** What this location is for, in one or two sentences. */
  readonly purpose: string;
  /** What a family can expect there. Programme-wide facts only. */
  readonly expect: readonly string[];
  /** How to book or get in touch for this location. */
  readonly book: string;
  /** Which existing-patient portal the live site names for it, if any. */
  readonly portal?: string;
  /** An open decision that affects this page, shown as a marked note. */
  readonly decision?: { readonly id: string; readonly text: string };
  /** Where to send families who want news rather than a booking. */
  readonly register?: { readonly label: string; readonly path: string };
}

/** Programme-wide facts that hold at every clinic the programme runs. */
const AT_EVERY_PROGRAMME_CLINIC: readonly string[] = [
  'Your child is re-evaluated on arrival, to decide which integration therapies they qualify for.',
  'The four protocol stages: neurological assessment, preparation and integration therapies, regenerative readiness, then administration.',
  'Emergency readiness, with anaesthesiology on the clinical team.',
  'A documented chain of custody: the clinic confirms the cells are for your child before any administration.',
];

export const LOCATION_DETAILS: Readonly<Record<string, LocationDetail>> = {
  merida: {
    purpose: 'Mérida is the main clinic centre of the programme.',
    expect: AT_EVERY_PROGRAMME_CLINIC,
    book: 'Start with the complimentary consultation. A programme consultant coordinates dates and the site with you.',
    portal: 'Mexico',
  },
  cancun: {
    purpose:
      'Cancún is a hospital campus, for medically complex cases that need hospital-level oversight. Whether your child is seen here is a clinical decision.',
    expect: [
      ...AT_EVERY_PROGRAMME_CLINIC,
      'Hospital-level oversight on the campus, for children whose medical needs call for it.',
    ],
    book: 'Start with the complimentary consultation. The clinical team reviews your child’s needs before any site is agreed.',
    portal: 'Mexico',
  },
  'united-states': {
    purpose:
      'A programme site in the United States is coming in 2027. Its city and details are not yet published.',
    expect: [
      'Nothing is published yet about the site, its team or its dates.',
      'Details will appear here when the programme confirms them.',
    ],
    book: 'The complimentary consultation is available now, by video or telephone, wherever you live.',
  },
  dubai: {
    purpose: 'Hope AMC in Dubai is named on the live site as a partner clinic of the programme.',
    expect: [
      'The programme’s protocol, at a partner clinic with its own team.',
      'Biologic handling that follows local rules, and emergency readiness, as at every clinic.',
    ],
    book: 'Start with the complimentary consultation, or register for news of the programme in Dubai.',
    portal: 'Dubai',
    decision: {
      id: 'D9',
      text: 'The live site lists Hope AMC as available and also says Dubai is “Opening December 2026”. This page makes no claim about availability until the programme confirms which is true.',
    },
    register: { label: 'Register for Dubai news', path: '/dubai' },
  },
  vienna: {
    purpose: 'DCI Clinic in Vienna is a partner clinic where the programme is also available.',
    expect: [
      'The programme’s protocol, at a partner clinic with its own team.',
      'Biologic handling that follows local rules, and emergency readiness, as at every clinic.',
    ],
    book: 'Start with the complimentary consultation. A programme consultant explains how care at the partner clinic is arranged.',
    portal: 'Vienna',
  },
};
