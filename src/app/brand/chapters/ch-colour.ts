import { ChangeDetectionStrategy, Component } from '@angular/core';
import { pairDistances, PAIRS, simulate, type Vision } from '../cvd';
import {
  ACCENTS,
  COTTON,
  contrast,
  FIELD,
  FIELDS,
  grade,
  INK,
  ISSUE_URL,
  LOGO_COLOURS,
  MARIGOLD,
  NEUTRALS,
  RETIRED,
  STAGE_COLOURS,
  STATUS_LABEL,
  type Swatch,
  THREADS,
  WASH,
} from '../manual.data';
import { stitch } from '../stitch';

interface Cell {
  readonly ratio: number;
  readonly grade: ReturnType<typeof grade>;
}

interface MatrixRow {
  readonly swatch: Swatch;
  readonly onCotton: Cell;
  readonly onWash: Cell;
  readonly onField: Cell;
  readonly white: Cell;
}

interface PairRow {
  readonly vision: string;
  /** ΔE₀₀ for 1/2, 1/3, 1/4, 2/3, 2/4, 3/4. */
  readonly pairs: readonly number[];
  readonly closest: number;
  readonly closestPair: string;
  /** The closest pair of the retired research stage colours, for comparison. */
  readonly before: number;
}

const VISIONS: readonly Vision[] = ['protanopia', 'deuteranopia', 'tritanopia'];
const VISION_LABEL: Readonly<Record<Vision, string>> = {
  protanopia: 'Protanopia',
  deuteranopia: 'Deuteranopia',
  tritanopia: 'Tritanopia',
};

/** The research palette's stage colours, retired with it (Coral, Origin Blue, Teal, Amber). */
const RETIRED_STAGES = ['#b63c22', '#386eb0', '#24936f', '#bb7800'];

const ALL = [...NEUTRALS, ...FIELDS, ...ACCENTS, ...THREADS];
const hexOf = (token: string) => ALL.find((s) => s.token === token)!.hex;

function cell(a: string, b: string): Cell {
  const ratio = contrast(a, b);
  return { ratio, grade: grade(ratio) };
}

/** Chapter 3 of the brand design manual: the palette, its jobs and its contrast. */
@Component({
  selector: 'bm-ch-colour',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './ch-colour.html',
  styleUrl: './ch-colour.css',
})
export class ChColour {
  protected readonly groups = [
    { title: 'Cotton and ink', swatches: NEUTRALS },
    { title: 'The field', swatches: FIELDS },
    { title: 'Action', swatches: ACCENTS },
    { title: 'Thread colours', swatches: THREADS },
  ];
  protected readonly stages = STAGE_COLOURS;
  protected readonly logo = LOGO_COLOURS;
  protected readonly retired = RETIRED;
  protected readonly label = STATUS_LABEL;
  protected readonly issueUrl = ISSUE_URL;

  /** The site's motifs, drawn by the manual. */
  protected readonly band = stitch('band');
  protected readonly hem = stitch('hem');
  protected readonly flowers = STAGE_COLOURS.map((s, i) =>
    stitch('flower', s.hex, i === 3 ? INK : MARIGOLD),
  );

  /** Ratios quoted in the text, measured from the data. */
  protected readonly m = {
    ink: contrast(INK, COTTON),
    mutedText: contrast(hexOf('--muted-text'), COTTON),
    muted: contrast(hexOf('--muted'), COTTON),
    mutedWash: contrast(hexOf('--muted'), WASH),
    whiteAction: contrast('#ffffff', hexOf('--action')),
    actionWash: contrast(hexOf('--action'), WASH),
    actionDeep: contrast(hexOf('--action-deep'), COTTON),
    actionDark: contrast(hexOf('--action-dark'), COTTON),
    actionField: contrast(hexOf('--action'), FIELD),
    whiteField: contrast('#ffffff', FIELD),
    onField2: contrast(hexOf('--on-field-2'), FIELD),
    marigoldField: contrast(MARIGOLD, FIELD),
    inkMarigold: contrast(INK, MARIGOLD),
    marigoldCotton: contrast(MARIGOLD, COTTON),
    inkWash: contrast(INK, hexOf('--marigold-wash')),
    stage4: contrast(STAGE_COLOURS[3].hex, COTTON),
    emerald: contrast(hexOf('--emerald'), COTTON),
  };

  /** Every colour a page might set as text, a mark or a fill, measured, not typed in. */
  protected readonly matrix: readonly MatrixRow[] = [
    ...NEUTRALS.filter((s) => !['--paper', '--wash', '--line'].includes(s.token)),
    ...FIELDS.filter((s) => s.token !== '--on-field'),
    ...ACCENTS,
    ...THREADS.filter((s) => s.token !== '--marigold-wash'),
    STAGE_COLOURS[3],
  ].map((swatch) => ({
    swatch,
    onCotton: cell(swatch.hex, COTTON),
    onWash: cell(swatch.hex, WASH),
    onField: cell(swatch.hex, FIELD),
    white: cell('#ffffff', swatch.hex),
  }));

  /** Each stage colour as people with each kind of colour blindness see it. */
  protected readonly simulated = STAGE_COLOURS.map((s, i) => ({
    stage: i + 1,
    name: s.name,
    hex: s.hex,
    seen: VISIONS.map((v) => simulate(s.hex, v)),
  }));
  protected readonly visionHeads = VISIONS.map((v) => VISION_LABEL[v]);

  protected readonly pairHeads = PAIRS.map(([i, j]) => `${i + 1} / ${j + 1}`);

  protected readonly pairs: readonly PairRow[] = [undefined, ...VISIONS].map((v) => {
    const hexes = STAGE_COLOURS.map((s) => s.hex);
    const pairs = pairDistances(hexes, v);
    const closest = Math.min(...pairs);
    return {
      vision: v ? VISION_LABEL[v] : 'Normal',
      pairs,
      closest,
      closestPair: this.pairHeads[pairs.indexOf(closest)],
      before: Math.min(...pairDistances(RETIRED_STAGES, v)),
    };
  });

  /** The pairs the colour-blindness notes name, measured. */
  protected readonly d = {
    normal12: this.pairs[0].pairs[0],
    protan12: this.pairs[1].pairs[0],
    protan: this.pairs[1],
    deutan13: this.pairs[2].pairs[1],
    deutan: this.pairs[2],
    tritan: this.pairs[3],
  };

  protected onCotton(hex: string): number {
    return contrast(hex, COTTON);
  }

  protected gradeClass(g: Cell['grade']): string {
    return g === 'Text' ? 'g-text' : g === 'Large only' ? 'g-large' : 'g-deco';
  }
}
