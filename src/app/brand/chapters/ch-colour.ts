import { ChangeDetectionStrategy, Component } from '@angular/core';
import {
  ACCENTS,
  CARD,
  contrast,
  grade,
  LOGO_COLOURS,
  NEUTRALS,
  PAPER,
  STAGE_COLOURS,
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

  /** Every colour a page might set as text or a fill, measured, not typed in. */
  protected readonly matrix: readonly MatrixRow[] = [
    ...NEUTRALS.filter((s) => s.hex !== PAPER && s.hex !== CARD),
    ...ACCENTS,
    ...STAGE_COLOURS,
    ...STAGE_COLOURS.map((s): Swatch => ({
      name: `${s.name} Text`,
      token: `${s.token}-text`,
      hex: s.text,
      job: `Small text in the ${s.name} stage.`,
      status: 'proposed',
    })),
  ].map((swatch) => ({
    swatch,
    onPaper: cell(swatch.hex, PAPER),
    onCard: cell(swatch.hex, CARD),
    white: cell('#ffffff', swatch.hex),
  }));

  protected stageText(hex: string): Cell {
    return cell(hex, PAPER);
  }

  protected gradeClass(g: Cell['grade']): string {
    return g === 'Text' ? 'g-text' : g === 'Large only' ? 'g-large' : 'g-deco';
  }
}
