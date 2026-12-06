import { ChangeDetectionStrategy, Component } from '@angular/core';

/**
 * Holding page for the rebuild.
 *
 * It deliberately has no visual world of its own: the design direction is set
 * later through Impeccable's new-work flow, which replaces this page. Copy is
 * taken from the live programme site (see PRODUCT.md).
 */
@Component({
  selector: 'app-home-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './home.page.html',
  styleUrl: './home.page.css',
})
export class HomePage {}
