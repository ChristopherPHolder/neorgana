import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { OUTCOME_DISCLAIMER } from '../../content/site';
import { PageHeader } from '../../ui/page-header';
import { SHORT_QUOTES, STORIES, UNVERIFIED_LABEL } from './stories.content';

/**
 * Family stories. Every entry is a placeholder until open decision D13 is
 * settled (see stories.content.ts), and every entry carries the outcome
 * disclaimer in the same view, never collapsed.
 */
@Component({
  selector: 'app-stories-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [PageHeader, RouterLink],
  templateUrl: './stories.page.html',
  styleUrl: './stories.page.css',
})
export class StoriesPage {
  protected readonly stories = STORIES;
  protected readonly quotes = SHORT_QUOTES;
  protected readonly disclaimer = OUTCOME_DISCLAIMER;
  protected readonly unverified = UNVERIFIED_LABEL;
}
