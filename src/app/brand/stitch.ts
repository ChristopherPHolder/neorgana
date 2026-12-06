/**
 * Counted cross-stitch motifs for the brand manual, drawn from the same cell
 * charts as the site's `/img/stitch/*.svg`, so the manual renders them without
 * depending on those files. Each motif is a grid of 6px cells; every listed
 * cell gets one cross. `stitch()` returns a CSS `url()` to bind to
 * `background-image`.
 */

type Cells = string;

interface Motif {
  readonly w: number;
  readonly h: number;
  /** Cell charts, one per thread, in the order the threads are given. */
  readonly charts: readonly Cells[];
  /** The site's own threads for this motif. */
  readonly threads: readonly string[];
}

const MOTIFS = {
  /** The yoke flower: petals in one thread, a Marigold centre. */
  flower: {
    w: 42,
    h: 42,
    charts: [
      '1,0 5,0 0,1 1,1 2,1 4,1 5,1 6,1 0,2 1,2 2,2 4,2 5,2 6,2 1,3 5,3 0,4 1,4 2,4 4,4 5,4 6,4 0,5 1,5 2,5 4,5 5,5 6,5 1,6 5,6',
      '3,2 2,3 3,3 4,3 3,4',
    ],
    threads: ['#d4105a', '#ffbf1f'],
  },
  /** The seam that closes a yoke: a flower over an Emerald vine. Repeats across. */
  band: {
    w: 96,
    h: 66,
    charts: [
      '5,1 9,1 4,2 5,2 6,2 8,2 9,2 10,2 4,3 5,3 6,3 8,3 9,3 10,3 5,4 9,4 4,5 5,5 6,5 8,5 9,5 10,5 4,6 5,6 6,6 8,6 9,6 10,6 5,7 9,7',
      '7,3 6,4 7,4 8,4 7,5',
      '0,6 1,6 13,6 14,6 1,7 2,7 12,7 13,7 2,8 3,8 4,8 10,8 11,8 12,8 4,9 5,9 6,9 7,9 8,9 9,9 10,9',
    ],
    threads: ['#d4105a', '#ffbf1f', '#0e8a5f'],
  },
  /** The hem that opens the footer: a Marigold zigzag over white tacks. */
  hem: {
    w: 48,
    h: 42,
    charts: ['0,1 4,1 1,2 3,2 5,2 7,2 2,3 6,3', '0,5 2,5 4,5 6,5'],
    threads: ['#ffbf1f', '#ffffff'],
  },
  /** One cross, for chips, the active nav item and small marks. Repeats across. */
  cross: { w: 6, h: 6, charts: ['0,0'], threads: ['#d4105a'] },
} satisfies Record<string, Motif>;

export type MotifName = keyof typeof MOTIFS;

function crosses(chart: Cells): string {
  return chart
    .split(' ')
    .map((cell) => {
      const [x, y] = cell.split(',').map(Number);
      const a = +(x * 6 + 1.2).toFixed(1);
      const b = +(y * 6 + 1.2).toFixed(1);
      return `M${a} ${b}l3.6 3.6M${+(a + 3.6).toFixed(1)} ${b}l-3.6 3.6`;
    })
    .join('');
}

/** The motif as an SVG string; `threads` replaces the site's threads in order. */
export function stitchSvg(name: MotifName, threads: readonly string[] = []): string {
  const m: Motif = MOTIFS[name];
  const paths = m.charts
    .map((c, i) => `<path stroke="${threads[i] ?? m.threads[i]}" d="${crosses(c)}"/>`)
    .join('');
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" width="${m.w}" height="${m.h}" ` +
    `viewBox="0 0 ${m.w} ${m.h}" fill="none" stroke-width="1.56" stroke-linecap="round">` +
    `${paths}</svg>`
  );
}

/** The motif as a CSS `url()`, for `[style.background-image]`. */
export function stitch(name: MotifName, ...threads: string[]): string {
  return `url("data:image/svg+xml,${encodeURIComponent(stitchSvg(name, threads))}")`;
}
