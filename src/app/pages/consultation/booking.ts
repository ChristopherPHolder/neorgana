/**
 * The booking request: its shape, its rules and its error wording.
 *
 * Kept apart from the page so the rules can be read (and tested) without the
 * template. Error wording follows the brand manual (chapter "Web" → "Form
 * fields"): every message names the problem and the way out, without blame.
 */

export type ConsultationMode = '' | 'video' | 'telephone';

export interface BookingForm {
  // Step 1 · About your child. Age, not date of birth: we ask for what we need.
  readonly childAge: string;
  readonly condition: string;
  readonly conditionChoice: string;
  readonly country: string;
  readonly language: string;
  // Step 2 · You
  readonly guardianName: string;
  readonly relationship: string;
  readonly email: string;
  readonly phone: string;
  readonly timeZone: string;
  // Step 4 · Preferred consultation
  readonly mode: ConsultationMode;
  readonly times: readonly string[];
  readonly timingNote: string;
  /*
   * Step 5 · Consent. One unticked box per purpose (research §6.7, rule 14),
   * and a typed full name as the signature for health data: Mexico's LFPDPPP
   * Art. 8 asks for written, authenticated consent to sensitive data. The
   * mechanism is the research's candidate, pending counsel (rule 15).
   */
  readonly consentContact: boolean;
  readonly consentHealth: boolean;
  readonly signature: string;
}

export const EMPTY_BOOKING: BookingForm = {
  childAge: '',
  condition: '',
  conditionChoice: '',
  country: '',
  language: '',
  guardianName: '',
  relationship: '',
  email: '',
  phone: '',
  timeZone: '',
  mode: '',
  times: [],
  timingNote: '',
  consentContact: false,
  consentHealth: false,
  signature: '',
};

/** A record the family has chosen. It stays in the browser (see submit-booking.ts). */
export interface RecordFile {
  readonly id: number;
  readonly file: File;
}

export interface FieldError {
  /** The id of the control the error belongs to; the summary links to it. */
  readonly id: string;
  readonly message: string;
}

/** `name` labels the step indicator; `title` is the step's heading. */
export const STEPS = [
  { n: 1, name: 'Your child', title: 'About your child' },
  { n: 2, name: 'You', title: 'About you' },
  { n: 3, name: 'Records', title: 'Medical records' },
  { n: 4, name: 'Consultation', title: 'Your consultation' },
  { n: 5, name: 'Review', title: 'Review and send' },
] as const;

export const AGES: readonly string[] = [
  'Under 1 year',
  ...Array.from({ length: 17 }, (_, i) => (i === 0 ? '1 year' : `${i + 1} years`)),
];

export const RELATIONSHIPS: readonly string[] = [
  'Mother',
  'Father',
  'Legal guardian',
  'Grandparent or other family member',
  'Another carer',
];

export const TIMES: readonly string[] = [
  'Weekday mornings',
  'Weekday afternoons',
  'Weekday evenings',
  'Saturdays',
];

/*
 * Record limits. Proposals for the mock: the live portal's limits are not
 * documented (PRODUCT.md, "Booking provider"). Confirm with the provider (D19).
 */
export const MAX_FILES = 10;
export const MAX_FILE_MB = 20;
const MAX_FILE_BYTES = MAX_FILE_MB * 1024 * 1024;
export const ACCEPT = '.pdf,.jpg,.jpeg,.png,.heic,.doc,.docx,.dcm,.zip';
const EXTENSIONS = new Set(ACCEPT.split(',').map((e) => e.slice(1)));
export const TYPES_IN_WORDS = 'PDF, JPG, PNG, HEIC, Word, DICOM (.dcm) or ZIP';

const LEAVE_IT_OUT =
  'or leave it out: records are optional and the consultation goes ahead without them.';

/** Why a chosen file cannot be added, or `null` when it can. */
export function fileProblem(file: File, already: readonly RecordFile[]): string | null {
  const name = `“${file.name}”`;
  const ext = file.name.includes('.') ? file.name.split('.').pop()!.toLowerCase() : '';
  if (!EXTENSIONS.has(ext)) {
    return `${name} is not a file type we can take. Choose a ${TYPES_IN_WORDS} file, ${LEAVE_IT_OUT}`;
  }
  if (file.size === 0) {
    return `${name} is empty. Check the file opens on your device and choose it again, ${LEAVE_IT_OUT}`;
  }
  if (file.size > MAX_FILE_BYTES) {
    return `${name} is ${formatSize(file.size)}, over the ${MAX_FILE_MB} MB limit for one file. Try a smaller or compressed copy, ${LEAVE_IT_OUT}`;
  }
  if (already.some((r) => r.file.name === file.name && r.file.size === file.size)) {
    return `${name} is already in your list, so it was not added twice.`;
  }
  if (already.length >= MAX_FILES) {
    return `${name} was not added: you can add up to ${MAX_FILES} files. Remove one first, or share the rest when the consultant replies.`;
  }
  return null;
}

export function formatSize(bytes: number): string {
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1).replace(/\.0$/, '')} MB`;
}

export function emailProblem(value: string): string | null {
  const v = value.trim();
  if (!v) return 'Enter your email address, so we can reply to you.';
  if (!v.includes('@')) {
    return 'This email address needs an “@”, as in name@example.com. Check it and try again.';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) {
    return 'This email address is missing its ending, such as “.com”. Check it and try again.';
  }
  return null;
}

const normalise = (v: string) => v.trim().replace(/\s+/g, ' ').toLowerCase();

function phoneProblem(value: string, required: boolean): string | null {
  const v = value.trim();
  if (!v) {
    return required
      ? 'A telephone consultation needs a number to call. Add one, including the country code, or choose video.'
      : null;
  }
  const digits = v.replace(/\D/g, '').length;
  if (!/^[+\d][\d\s().-]*$/.test(v) || digits < 7 || digits > 15) {
    return 'This number does not look complete. Include the country code, as in +52 999 123 4567, and try again.';
  }
  return null;
}

/** The problems on one step (0-based), in the order the fields appear. */
export function stepErrors(step: number, f: BookingForm): FieldError[] {
  const errors: (FieldError | null)[] = [];
  const need = (id: string, ok: boolean, message: string) =>
    errors.push(ok ? null : { id, message });

  switch (step) {
    case 0:
      need(
        'bk-age',
        !!f.childAge,
        "Choose your child's age. If you are not sure of the exact age, choose the nearest.",
      );
      need(
        'bk-condition',
        !!f.condition.trim(),
        "Tell us about your child's condition in your own words. A sentence or two is enough.",
      );
      need(
        'bk-country',
        !!f.country.trim(),
        'Enter the country where your child lives, so we can plan around travel and time zones.',
      );
      need(
        'bk-language',
        !!f.language.trim(),
        'Enter the language you would like to speak in the consultation.',
      );
      break;
    case 1: {
      need(
        'bk-name',
        !!f.guardianName.trim(),
        'Enter your full name, so the consultant knows who to ask for.',
      );
      need('bk-relationship', !!f.relationship, 'Choose your relationship to your child.');
      const email = emailProblem(f.email);
      need('bk-email', !email, email ?? '');
      const phone = phoneProblem(f.phone, false);
      need('bk-phone', !phone, phone ?? '');
      need(
        'bk-tz',
        !!f.timeZone,
        'Choose your time zone, so the consultant offers times that suit you.',
      );
      break;
    }
    case 3: {
      need(
        'bk-mode-video',
        !!f.mode,
        'Choose video or telephone. You can change this later with the consultant.',
      );
      if (f.mode === 'telephone') {
        const phone = phoneProblem(f.phone, true);
        need('bk-phone-4', !phone, phone ?? '');
      }
      need(
        `bk-time-0`,
        f.times.length > 0,
        'Choose at least one time that suits you. If any time works, choose them all.',
      );
      break;
    }
    case 4: {
      need(
        'bk-consent-contact',
        f.consentContact,
        'Tick this box so we can use your contact details to arrange the consultation. Without it we cannot reply to you.',
      );
      need(
        'bk-consent-health',
        f.consentHealth,
        "We need your consent before we can read your child's health information. Tick the box to send your request, or write to us first if you have questions.",
      );
      const sig = normalise(f.signature);
      need(
        'bk-signature',
        !!sig && sig === normalise(f.guardianName),
        sig
          ? `Type your name as you gave it in step 2 (“${f.guardianName.trim()}”), so the signature matches.`
          : 'Type your full name to sign your consent.',
      );
      break;
    }
  }
  return errors.filter((e): e is FieldError => e !== null);
}
