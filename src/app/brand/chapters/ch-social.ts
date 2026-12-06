import { ChangeDetectionStrategy, Component } from '@angular/core';

/** Chapter 9 of the brand design manual: Instagram and Facebook. */
@Component({
  selector: 'bm-ch-social',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './ch-social.html',
  styleUrl: './ch-social.css',
})
export class ChSocial {}
