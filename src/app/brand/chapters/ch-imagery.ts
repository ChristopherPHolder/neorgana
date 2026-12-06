import { ChangeDetectionStrategy, Component } from '@angular/core';

interface LiveImage {
  readonly file: string;
  readonly use: string;
  /** Self-hosted in `public/img` and used by the rebuild. */
  readonly hosted: boolean;
  /** Who is in it, which decides whose consent it needs. */
  readonly people: 'child' | 'clinician' | 'none';
}

interface Photo {
  readonly file: string;
  readonly w: number;
  readonly h: number;
  readonly alt: string;
  readonly caption: string;
  readonly frame: 'cotton' | 'corners';
  /** Shows an identifiable child: in use pending consent (D14). */
  readonly child: boolean;
}

/** Chapter 6 of the brand design manual: photography and consent. */
@Component({
  selector: 'bm-ch-imagery',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './ch-imagery.html',
  styleUrl: './ch-imagery.css',
})
export class ChImagery {
  /** The real photographs, as the site frames them. */
  protected readonly photos: readonly Photo[] = [
    {
      file: 'neorgana-hero-play.webp',
      w: 1036,
      h: 1295,
      alt: 'A child stacks bright plastic rings during a therapy session.',
      caption: 'Therapy in progress, framed on the hands: the model for any photograph of a child.',
      frame: 'cotton',
      child: true,
    },
    {
      file: 'neorgana-hero-family.webp',
      w: 1036,
      h: 1295,
      alt: 'A mother talks with her young son on her lap.',
      caption: 'A family, in a cotton frame.',
      frame: 'cotton',
      child: true,
    },
    {
      file: 'neorgana-clinic-merida.webp',
      w: 1600,
      h: 900,
      alt: 'The Neorgana reception in Mérida: a blue wall, a white desk and chairs.',
      caption: 'The Mérida clinic, with 14 px corners.',
      frame: 'corners',
      child: false,
    },
    {
      file: 'Cancun.webp',
      w: 900,
      h: 507,
      alt: 'An aerial view of Cancún between the lagoon and the Caribbean.',
      caption: 'Cancún, with 14 px corners.',
      frame: 'corners',
      child: false,
    },
    {
      file: 'dr-novelo.webp',
      w: 934,
      h: 934,
      alt: 'Dr. J. Omar Novelo-Baeza, Medical Director, in a white coat.',
      caption: 'Dr. J. Omar Novelo-Baeza.',
      frame: 'cotton',
      child: false,
    },
    {
      file: 'dr-gabriel-salazar.webp',
      w: 640,
      h: 800,
      alt: 'Dr. Gabriel Jesús Salazar Estrella, in a dark suit.',
      caption: 'Dr. Gabriel Jesús Salazar Estrella.',
      frame: 'cotton',
      child: false,
    },
    {
      file: 'dr-carla-abud-clean.webp',
      w: 800,
      h: 1200,
      alt: 'Dra. Carla Cecilia Abud Eljure, in a white coat.',
      caption: 'Dra. Carla Cecilia Abud Eljure.',
      frame: 'cotton',
      child: false,
    },
  ];

  /** Images on the live site (pediatrics.neorgana.com, 2026-12-06). */
  protected readonly inventory: readonly LiveImage[] = [
    { file: 'neorgana-hero-family.webp', use: 'Hero: a family', hosted: true, people: 'child' },
    { file: 'neorgana-hero-play.webp', use: 'Hero: play', hosted: true, people: 'child' },
    { file: 'neorgana-hero-smile.webp', use: 'Hero: a smile', hosted: true, people: 'child' },
    { file: 'neorgana-hero-therapy.webp', use: 'Hero: therapy', hosted: true, people: 'child' },
    {
      file: 'neorgana-therapy-mirror.webp',
      use: 'Integration therapies',
      hosted: true,
      people: 'child',
    },
    {
      file: 'neorgana-clinic-merida.webp',
      use: 'Locations: Mérida clinic',
      hosted: true,
      people: 'none',
    },
    { file: 'Cancun.webp', use: 'Locations: Cancún', hosted: true, people: 'none' },
    {
      file: 'nashville-skyline.webp',
      use: 'Locations: United States, 2027',
      hosted: false,
      people: 'none',
    },
    {
      file: 'dr-novelo.webp',
      use: 'Team: Dr. J. Omar Novelo-Baeza',
      hosted: true,
      people: 'clinician',
    },
    {
      file: 'dr-gabriel-salazar.webp',
      use: 'Team: Dr. Gabriel Jesús Salazar Estrella',
      hosted: true,
      people: 'clinician',
    },
    {
      file: 'dr-carla-abud-clean.webp',
      use: 'Team: Dra. Carla Cecilia Abud Eljure',
      hosted: true,
      people: 'clinician',
    },
    { file: 'seal.webp', use: 'Authorisation and licence seals', hosted: true, people: 'none' },
  ];
}
