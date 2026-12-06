import { ChangeDetectionStrategy, Component } from '@angular/core';

interface LiveImage {
  readonly file: string;
  readonly use: string;
}

/** Chapter 6 of the brand design manual: photography and consent. */
@Component({
  selector: 'bm-ch-imagery',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './ch-imagery.html',
  styleUrl: './ch-imagery.css',
})
export class ChImagery {
  /**
   * Images on the live site (pediatrics.neorgana.com, 2026-12-06), from their
   * file names only: none of them is in this repo, and none has been reviewed.
   */
  protected readonly inventory: readonly LiveImage[] = [
    { file: 'neorgana-hero-family.webp', use: 'Hero: a family' },
    { file: 'neorgana-hero-play.webp', use: 'Hero: play' },
    { file: 'neorgana-hero-smile.webp', use: 'Hero: a smile' },
    { file: 'neorgana-hero-therapy.webp', use: 'Hero: therapy' },
    { file: 'neorgana-therapy-mirror.webp', use: 'Integration therapies' },
    { file: 'neorgana-clinic-merida.webp', use: 'Locations: Mérida clinic' },
    { file: 'Cancun.webp', use: 'Locations: Cancún' },
    { file: 'nashville-skyline.webp', use: 'Locations: United States, 2027' },
    { file: 'dr-novelo.webp', use: 'Team: Dr. J. Omar Novelo-Baeza' },
    { file: 'dr-gabriel-salazar.webp', use: 'Team: Dr. Gabriel Jesús Salazar Estrella' },
    { file: 'dr-carla-abud-clean.webp', use: 'Team: Dra. Carla Cecilia Abud Eljure' },
    { file: 'seal.webp', use: 'Authorisation and licence seals' },
  ];
}
