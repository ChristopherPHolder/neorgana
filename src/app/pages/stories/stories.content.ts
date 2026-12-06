/**
 * Family stories and quotes for /stories.
 *
 * PLACEHOLDER (open decision D13). Every entry below is reproduced word for
 * word from the live home page (https://pediatrics.neorgana.com, fetched
 * 6 December 2026). The owner says some are real but not which ones, and no
 * written consent has been confirmed for any of them. Each one is therefore
 * shown with the "unverified" marker and the outcome disclaimer, and none of
 * them may be quoted elsewhere until D13 is settled.
 *
 * Rules (PRODUCT.md, brand manual "Voice" and "Imagery"): no child's name,
 * no photographs, and the disclaimer beside every entry.
 */

export interface FamilyStory {
  readonly id: string;
  /** The family's own words. Not edited. */
  readonly quote: string;
  /** The live site's attribution: relation, condition, place and year. */
  readonly attribution: string;
  /** Every live entry is unverified until D13 is settled. */
  readonly status: 'unverified';
}

/** Shown in the UI and the source beside every unverified entry. */
export const UNVERIFIED_LABEL = 'Unverified: consent and authenticity to confirm (D13)';

/** The four attributed stories from the live site. */
export const STORIES: readonly FamilyStory[] = [
  {
    id: 'hypoxic-paris-2025',
    quote:
      'We had researched every option available for two years. The level of documentation, the chain-of-custody verification, and the way the team communicated with us throughout — nothing we had encountered matched it. Three months after treatment, our son began making progress we had not seen in years.',
    attribution: 'Mother of a child with hypoxic brain injury · Paris, 2025',
    status: 'unverified',
  },
  {
    id: 'cp-dubai-2025',
    quote:
      "The team explained every step before it happened. As a parent you need to understand what is going into your child's body and why. They never made us feel like we were asking too many questions.",
    attribution: 'Father of a child with cerebral palsy · Dubai, 2025',
    status: 'unverified',
  },
  {
    id: 'genetic-budapest-2025',
    quote:
      'What gave us confidence was seeing the actual documentation. Every transfer was logged. We knew exactly where the cells had come from and how they had been handled before reaching our daughter.',
    attribution: 'Mother of a child with a genetic neurological condition · Budapest, 2025',
    status: 'unverified',
  },
  {
    id: 'asd-france-2024',
    quote:
      "Our child's neurologist at home was sceptical. After seeing the protocol documentation we had brought back, she told us it was the most structured regenerative programme she had reviewed.",
    attribution: 'Parent of a child with autism spectrum disorder · France, 2024',
    status: 'unverified',
  },
];

/** The four short parent quotes from the live site. */
export const SHORT_QUOTES: readonly FamilyStory[] = [
  {
    id: 'glasses',
    quote:
      'We had no idea she needed glasses until this trip. The optometrists in America aren’t patient enough to find her needs. She’s actually looking at the camera now because she can see it! So so beyond thankful!',
    attribution: 'Parent of a child in the paediatric programme',
    status: 'unverified',
  },
  {
    id: 'neurofeedback',
    quote:
      'I am crying happy tears today after neurofeedback. This was Monday’s session. This is today’s!! She said she was a totally different kid today. How INCREDIBLE!',
    attribution: 'Parent of a child in the paediatric programme',
    status: 'unverified',
  },
  {
    id: 'gratitude',
    quote: 'We are filled with gratitude and joy this week.',
    attribution: 'Parent of a child in the paediatric programme',
    status: 'unverified',
  },
  {
    id: 'clinic-works',
    quote: 'The clinic works!',
    attribution: 'Parent of a child in the paediatric programme',
    status: 'unverified',
  },
];
