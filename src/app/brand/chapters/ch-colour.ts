import { ChangeDetectionStrategy, Component } from '@angular/core';
import {
  ACCENTS,
  CARD,
  contrast,
  grade,
  LOGO_COLOURS,
  NEUTRALS,
  INK,
  PAPER,
  RESEARCH_PATH,
  RESEARCH_URL,
  STAGE_COLOURS,
  STATUS_LABEL,
  type Swatch,
} from '../manual.data';

interface Cell {
  readonly ratio: number;
  readonly grade: ReturnType<typeof grade>;
}

interface MatrixRow {
  readonly swatch: Swatch;
  readonly onPaper: Cell;
  readonly onCard: Cell;
  readonly white: Cell;
}

/** One simulated stage colour (research §6.3, Machado et al. 2009, severity 1.0). */
interface Simulated {
  readonly stage: number;
  readonly protan: string;
  readonly deutan: string;
  readonly tritan: string;
}

/** Pairwise CIEDE2000 between the four stages, per vision type (research §6.3). */
interface PairRow {
  readonly vision: string;
  /** 1/2, 1/3, 1/4, 2/3, 2/4, 3/4. */
  readonly pairs: readonly number[];
  readonly closest: string;
  /** The same closest pair for the retired live accents, for comparison. */
  readonly before: string;
}

const hexOf = (token: string) => [...NEUTRALS, ...ACCENTS].find((s) => s.token === token)!.hex;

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
  protected readonly neutrals = NEUTRALS;
  protected readonly accents = ACCENTS;
  protected readonly stages = STAGE_COLOURS;
  protected readonly logo = LOGO_COLOURS;
  protected readonly label = STATUS_LABEL;
  protected readonly researchUrl = RESEARCH_URL;
  protected readonly researchPath = RESEARCH_PATH;

  /** Ratios quoted in the findings, measured from the data. */
  protected readonly m = {
    mutedPaper: contrast(hexOf('--muted'), PAPER),
    mutedCard: contrast(hexOf('--muted'), CARD),
    mutedTextPaper: contrast(hexOf('--muted-text'), PAPER),
    whiteRose: contrast('#ffffff', hexOf('--rose')),
    whiteRoseDeep: contrast('#ffffff', hexOf('--rose-deep')),
    roseDeepPaper: contrast(hexOf('--rose-deep'), PAPER),
    inkWash: contrast(INK, hexOf('--rose-wash')),
    roseDeepWash: contrast(hexOf('--rose-deep'), hexOf('--rose-wash')),
  };

  protected readonly simulated: readonly Simulated[] = [
    { stage: 1, protan: '#5f551e', deutan: '#7e701c', tritan: '#c91537' },
    { stage: 2, protan: '#5073b3', deutan: '#3f67af', tritan: '#007d86' },
    { stage: 3, protan: '#90886d', deutan: '#817e71', tritan: '#009389' },
    { stage: 4, protan: '#8f7d00', deutan: '#9e8d07', tritan: '#cd6766' },
  ];

  protected readonly pairHeads = ['1 / 2', '1 / 3', '1 / 4', '2 / 3', '2 / 4', '3 / 4'];

  protected readonly pairs: readonly PairRow[] = [
    {
      vision: 'Normal',
      pairs: [43.6, 57.8, 25.7, 36.8, 49.6, 40.7],
      closest: '25.7',
      before: '31.0',
    },
    {
      vision: 'Protanopia',
      pairs: [45.0, 21.6, 17.4, 35.8, 51.0, 16.4],
      closest: '16.4',
      before: '10.6',
    },
    {
      vision: 'Deuteranopia',
      pairs: [50.2, 18.3, 12.0, 31.9, 56.2, 21.8],
      closest: '12.0',
      before: '7.3',
    },
    {
      vision: 'Tritanopia',
      pairs: [64.8, 62.3, 14.8, 11.0, 57.2, 53.0],
      closest: '11.0',
      before: '10.4',
    },
  ];

  /** Every colour a page might set as text or a fill, measured, not typed in. */
  protected readonly matrix: readonly MatrixRow[] = [
    ...NEUTRALS.filter((s) => s.hex !== PAPER && s.hex !== CARD),
    ...ACCENTS.filter((s) => s.token !== '--rose-wash'),
    ...STAGE_COLOURS,
  ].map((swatch) => ({
    swatch,
    onPaper: cell(swatch.hex, PAPER),
    onCard: cell(swatch.hex, CARD),
    white: cell('#ffffff', swatch.hex),
  }));

  protected onPaper(hex: string): number {
    return contrast(hex, PAPER);
  }

  /** The smallest pairwise difference in a row is the one to watch. */
  protected isMin(row: PairRow, v: number): boolean {
    return v === Math.min(...row.pairs);
  }

  protected gradeClass(g: Cell['grade']): string {
    return g === 'Text' ? 'g-text' : g === 'Large only' ? 'g-large' : 'g-deco';
  }
}
