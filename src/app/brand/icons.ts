import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

/**
 * The proposed Neorgana functional icon set, drawn for the brand manual.
 *
 * Grid: 24 × 24, live area 3–21. Stroke 1.5, round caps and joins, no fills
 * except the small dots listed in `dots` (filled, r = 1). Colour is always
 * `currentColor`, so an icon takes the colour of the word beside it.
 */

export interface Icon {
  readonly id: string;
  /** The word that goes beside the icon. */
  readonly name: string;
  /** What the icon stands for, and only that. */
  readonly meaning: string;
  readonly paths: readonly string[];
  /** Outline circles: [cx, cy, r]. */
  readonly circles?: readonly (readonly [number, number, number])[];
  /** Outline rectangles: [x, y, width, height, corner radius]. */
  readonly rects?: readonly (readonly [number, number, number, number, number])[];
  /** Filled dots, r = 1: [cx, cy]. */
  readonly dots?: readonly (readonly [number, number])[];
}

export const ICONS: readonly Icon[] = [
  {
    id: 'assessment',
    name: 'Assessment',
    meaning: 'Neurological Assessment, stage 1.',
    paths: [
      'M8.5 20.5v-3.3A7 7 0 1 1 19 10.2l1.3 3.3h-1.8v2.2a1.8 1.8 0 0 1-1.8 1.8h-2v3',
      'M6.8 10.5h1.9l1.2-2.3 1.8 4.6 1.2-2.3h1.6',
    ],
  },
  {
    id: 'therapy',
    name: 'Therapy',
    meaning: 'A Cellular Integration Therapy, stage 2.',
    paths: ['M12 9v5.5', 'M12 14.5l-3 5.5', 'M12 14.5l3 5.5', 'M6 8.5l6 1.5 6-1.5'],
    circles: [[12, 5.25, 1.75]],
  },
  {
    id: 'readiness',
    name: 'Readiness',
    meaning: 'Regenerative Readiness, stage 3.',
    paths: [
      'M12 20.5v-8.5',
      'M12 12c0-3.6 2.4-6.2 6-6.2 0 3.6-2.4 6.2-6 6.2z',
      'M12 15c0-2.9-2-4.8-5-4.8 0 2.9 2 4.8 5 4.8z',
      'M7.5 20.5h9',
    ],
  },
  {
    id: 'intranasal',
    name: 'Intranasal',
    meaning: 'Administration by the intranasal route.',
    paths: [
      'M9.5 3.5c0 4.6-3.5 7.8-3.5 10.6a2.6 2.6 0 0 0 2.6 2.6h2',
      'M16.5 8.5c-1.3 1.7-2.2 2.9-2.2 3.9a2.2 2.2 0 0 0 4.4 0c0-1-.9-2.2-2.2-3.9z',
    ],
  },
  {
    id: 'intravenous',
    name: 'Intravenous',
    meaning: 'Administration by the intravenous route.',
    paths: [
      'M8.5 3.5h7v6.8a3.5 3.5 0 0 1-7 0z',
      'M10.75 6.5h2.5',
      'M12 13.8v2.2',
      'M12 16c0 3 1.2 4.5 4 4.5h2.5',
    ],
  },
  {
    id: 'lab',
    name: 'Lab verification',
    meaning: 'Chain of custody, step 1: verified at the authorised laboratory.',
    paths: [
      'M9.5 3.5h5',
      'M10.5 3.5v5.2l-4.6 8.4a2.2 2.2 0 0 0 1.9 3.3h8.4a2.2 2.2 0 0 0 1.9-3.3l-4.6-8.4V3.5',
      'M8.2 14.5h7.6',
    ],
  },
  {
    id: 'transport',
    name: 'Transport',
    meaning: 'Chain of custody, step 2: monitored transport.',
    paths: [
      'M7 9V7.2a1 1 0 0 1 1-1h2.5a1 1 0 0 1 1 1V9',
      'M17.5 5.2a1.25 1.25 0 0 1 2.5 0v8.4a2.6 2.6 0 1 1-2.5 0z',
    ],
    rects: [[3.5, 9, 11.5, 10.5, 1.5]],
  },
  {
    id: 'receipt',
    name: 'Clinic receipt',
    meaning: 'Chain of custody, step 3: received and documented by the clinic.',
    paths: [
      'M8 8.5H6.2L4 14.5v4.5A1.5 1.5 0 0 0 5.5 20.5h13a1.5 1.5 0 0 0 1.5-1.5v-4.5l-2.2-6H16',
      'M4 14.5h4.5l1 2h5l1-2H20',
      'M12 3.5v8',
      'M9.5 9L12 11.5 14.5 9',
    ],
  },
  {
    id: 'confirmation',
    name: 'Confirmation',
    meaning: 'Chain of custody, step 4: matched to this child and verified.',
    paths: ['M5.9 16a2.6 2.6 0 0 1 5.2 0', 'M13.5 12.2l1.8 1.8 3.3-3.6'],
    rects: [[3, 5.5, 18, 13, 2]],
    circles: [[8.5, 10.5, 1.8]],
  },
  {
    id: 'oversight',
    name: 'Oversight',
    meaning: 'Medical oversight; safety readiness at the clinic.',
    paths: ['M12 3.5l7 2.6v5.4c0 4.3-2.9 7.6-7 9-4.1-1.4-7-4.7-7-9V6.1z', 'M12 9v6', 'M9 12h6'],
  },
  {
    id: 'location',
    name: 'Location',
    meaning: 'A clinic or partner location.',
    paths: ['M12 20.5s-6.5-5.5-6.5-10.8a6.5 6.5 0 0 1 13 0c0 5.3-6.5 10.8-6.5 10.8z'],
    circles: [[12, 9.7, 2.3]],
  },
  {
    id: 'video',
    name: 'Video call',
    meaning: 'A consultation by video.',
    paths: ['M15 10.5l5.5-3v9l-5.5-3'],
    rects: [[3.5, 6.5, 11.5, 11, 2]],
  },
  {
    id: 'phone',
    name: 'Telephone',
    meaning: 'A consultation or contact by telephone.',
    paths: [
      'M6.4 4h2.5l1.6 4-2 1.3a10.5 10.5 0 0 0 6.2 6.2l1.3-2 4 1.6v2.5a1.7 1.7 0 0 1-1.8 1.7A14.2 14.2 0 0 1 4.7 5.8 1.7 1.7 0 0 1 6.4 4z',
    ],
  },
  {
    id: 'upload',
    name: 'Upload',
    meaning: 'Upload a medical document.',
    paths: [
      'M13.5 3.5H7.2a1.7 1.7 0 0 0-1.7 1.7v13.6a1.7 1.7 0 0 0 1.7 1.7h9.6a1.7 1.7 0 0 0 1.7-1.7V8.5z',
      'M13.5 3.5v5h5',
      'M12 17.5v-6',
      'M9.5 14L12 11.5 14.5 14',
    ],
  },
  {
    id: 'consent',
    name: 'Consent',
    meaning: 'Written consent; a signature is needed.',
    paths: [
      'M3.5 20.5h17',
      'M4 16.5c1.3-2.8 2.8-3.2 3.4-1.7.6 1.6 1.2 2 2.6-.4',
      'M13.5 15.5l6.2-6.2a1.5 1.5 0 0 0-2.1-2.1l-6.2 6.2-.7 2.8z',
    ],
  },
  {
    id: 'calendar',
    name: 'Appointment',
    meaning: 'A date or a booked appointment.',
    paths: ['M3.5 10h17', 'M8 3.5v4', 'M16 3.5v4'],
    rects: [[3.5, 5.5, 17, 15, 2]],
    dots: [[8, 14.5]],
  },
  {
    id: 'message',
    name: 'Message',
    meaning: 'Write to the team.',
    paths: [
      'M5.2 4.5h13.6a1.7 1.7 0 0 1 1.7 1.7v8.6a1.7 1.7 0 0 1-1.7 1.7H10l-4.5 3.5v-3.5h-.3a1.7 1.7 0 0 1-1.7-1.7V6.2a1.7 1.7 0 0 1 1.7-1.7z',
    ],
    dots: [
      [8.5, 10.5],
      [12, 10.5],
      [15.5, 10.5],
    ],
  },
  {
    id: 'info',
    name: 'Information',
    meaning: 'Something worth knowing; no action needed.',
    paths: ['M12 11v5.5'],
    circles: [[12, 12, 8.5]],
    dots: [[12, 7.8]],
  },
  {
    id: 'warning',
    name: 'Warning',
    meaning: 'Read before you go on: a risk or a missing step.',
    paths: [
      'M10.7 4.8a1.5 1.5 0 0 1 2.6 0l7.4 12.9a1.5 1.5 0 0 1-1.3 2.3H4.6a1.5 1.5 0 0 1-1.3-2.3z',
      'M12 9.5v4.5',
    ],
    dots: [[12, 17]],
  },
  {
    id: 'check',
    name: 'Done',
    meaning: 'A step completed or confirmed.',
    paths: ['M8.5 12.3l2.4 2.4 4.6-4.9'],
    circles: [[12, 12, 8.5]],
  },
];

/** Look up an icon by id; throws so a typo fails the build, not the page. */
export function icon(id: string): Icon {
  const found = ICONS.find((i) => i.id === id);
  if (!found) throw new Error(`Unknown icon: ${id}`);
  return found;
}

/**
 * Renders one icon from the set. Decorative by default: the word beside it
 * carries the meaning, so the SVG is hidden from assistive technology.
 */
@Component({
  selector: 'bm-icon',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'bm-icon', '[style.--icon-size]': 'size() + "px"' },
  styles: `
    :host {
      display: inline-block;
      flex: none;
      width: var(--icon-size);
      height: var(--icon-size);
      line-height: 0;
    }
    svg {
      width: 100%;
      height: 100%;
      fill: none;
      stroke: currentColor;
      stroke-width: 1.5;
      stroke-linecap: round;
      stroke-linejoin: round;
      overflow: visible;
    }
    .dot {
      fill: currentColor;
      stroke: none;
    }
  `,
  template: `
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      @for (d of data().paths; track $index) {
        <path [attr.d]="d" />
      }
      @for (c of data().circles ?? []; track $index) {
        <circle [attr.cx]="c[0]" [attr.cy]="c[1]" [attr.r]="c[2]" />
      }
      @for (r of data().rects ?? []; track $index) {
        <rect
          [attr.x]="r[0]"
          [attr.y]="r[1]"
          [attr.width]="r[2]"
          [attr.height]="r[3]"
          [attr.rx]="r[4]"
        />
      }
      @for (p of data().dots ?? []; track $index) {
        <circle class="dot" [attr.cx]="p[0]" [attr.cy]="p[1]" r="1" />
      }
    </svg>
  `,
})
export class BmIcon {
  readonly name = input.required<string>();
  readonly size = input(24);
  protected readonly data = computed(() => icon(this.name()));
}
