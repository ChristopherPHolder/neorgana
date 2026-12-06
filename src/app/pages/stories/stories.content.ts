/**
 * Family stories and quotes for /stories.
 *
 * PLACEHOLDER (open decision D13). Entries marked `unverified` are
 * reproduced word for word from the live home page
 * (https://pediatrics.neorgana.com, fetched 6 December 2026). The owner says
 * some are real but not which ones, and no written consent has been confirmed
 * for any of them. None of them may be quoted elsewhere until D13 is settled.
 *
 * Entries marked `placeholder` were written for this mock. They replace live
 * entries this site does not publish because they describe clinical change
 * ("making progress", "a totally different kid", "the clinic works") or
 * compare clinics or clinicians (compliance pass, issue #21; see
 * docs/wiki/claims-register.md). Stories describe the experience of care,
 * never clinical change. Replace a placeholder only with a consented story.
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
  /** Live entries are unverified until D13 is settled; placeholders are invented for the mock. */
  readonly status: 'unverified' | 'placeholder';
}

/** Shown in the UI and the source beside every unverified entry. */
export const UNVERIFIED_LABEL = 'Unverified: consent and authenticity to confirm (D13)';

/** The marker shown beside each entry, by status. */
export const STATUS_LABEL: Record<FamilyStory['status'], string> = {
  unverified: UNVERIFIED_LABEL,
  placeholder: 'Placeholder quote, not from a real family',
};

/** Four stories: two from the live site, two placeholders (see above). */
export const STORIES: readonly FamilyStory[] = [
  {
    // PLACEHOLDER: replaces a live story that described clinical change.
    id: 'placeholder-consultation',
    quote:
      'We had been reading for a long time before we called. Nobody hurried us. The consultant went through the records we had sent one by one, and we ended the call knowing what would happen at each stage, and what would not happen until the team was sure.',
    attribution: 'Placeholder attribution · Parent of a child in the paediatric programme',
    status: 'placeholder',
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
    // PLACEHOLDER: replaces a live story that compared the programme with others.
    id: 'placeholder-home-doctor',
    quote:
      "Our son's doctor at home had questions, so we took the protocol documentation back with us. What was given, when and by whom was all written down, and we could go through it with her page by page.",
    attribution: 'Placeholder attribution · Parent of a child in the paediatric programme',
    status: 'placeholder',
  },
];

/** Four short notes: one from the live site, three placeholders (see above). */
export const SHORT_QUOTES: readonly FamilyStory[] = [
  {
    // PLACEHOLDER: replaces a live note that described clinical change and compared clinicians.
    id: 'placeholder-explained',
    quote: 'They explained each session to her as well as to us, in words she could follow.',
    attribution: 'Placeholder attribution · Parent of a child in the paediatric programme',
    status: 'placeholder',
  },
  {
    // PLACEHOLDER: replaces a live note that described clinical change.
    id: 'placeholder-planning',
    quote: 'Our coordinator helped us plan the trip one step at a time.',
    attribution: 'Placeholder attribution · Parent of a child in the paediatric programme',
    status: 'placeholder',
  },
  {
    id: 'gratitude',
    quote: 'We are filled with gratitude and joy this week.',
    attribution: 'Parent of a child in the paediatric programme',
    status: 'unverified',
  },
  {
    // PLACEHOLDER: replaces a live note that claimed the treatment works.
    id: 'placeholder-questions',
    quote: 'We never felt we were asking too many questions.',
    attribution: 'Placeholder attribution · Parent of a child in the paediatric programme',
    status: 'placeholder',
  },
];
