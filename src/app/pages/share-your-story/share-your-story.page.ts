import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PageHeader } from '../../ui/page-header';

/** Placeholder for the "Share your story" page. Replaced by its page build issue. */
@Component({
  selector: 'app-share-your-story-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [PageHeader],
  template: `
    <app-page-header
      title="Share your story"
      lede="Nothing is published automatically. A real person will read it."
    >
      <p class="placeholder-note">This page is being built.</p>
    </app-page-header>
  `,
})
export class ShareYourStoryPage {}
