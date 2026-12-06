import { ChangeDetectionStrategy, Component } from '@angular/core';

/** Chapter 4 of the brand design manual: the wordmark and its use. */
@Component({
  selector: 'bm-ch-identity',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './ch-identity.html',
  styleUrl: './ch-identity.css',
})
export class ChIdentity {
  protected readonly logo = '/brand/neorgana-pediatrics-logo.svg';
  protected readonly reversed = '/brand/neorgana-pediatrics-logo-reversed.svg';
  protected readonly mono = '/brand/neorgana-pediatrics-logo-mono.svg';
}
