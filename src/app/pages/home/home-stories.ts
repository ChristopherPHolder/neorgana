import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { OUTCOME_DISCLAIMER } from '../../content/site';
import { MoreLink } from './more-link';

/**
 * Family stories teaser. The quote is a PLACEHOLDER written for this mock
 * rebuild: it is not from a real family (open decision D13). It is marked in
 * the UI, and the outcome disclaimer sits beside it, word for word.
 */
@Component({
  selector: 'section[appHomeStories]',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, MoreLink],
  template: `
    <div class="wrap stories">
      <div class="head">
        <h2 class="h2" id="home-stories">Family Stories</h2>
        <p class="lede">
          Families who have finished the programme describe it in their own words. Each story is
          published only with written permission, and a child's name is never published.
        </p>
        <div class="links">
          <a appMore routerLink="/stories">Read family stories</a>
          <a appMore routerLink="/share-your-story">Share your story</a>
        </div>
      </div>
      <div class="story">
        <figure>
          <!-- PLACEHOLDER QUOTE: invented for the mock; not a real family. Replace only with a consented story. -->
          <span class="placeholder-note">Placeholder quote, not from a real family</span>
          <blockquote>
            <p>
              “Nobody rushed us. They answered every question we had, and they showed us the record
              for our child's cells before anything happened.”
            </p>
          </blockquote>
          <figcaption>Placeholder attribution · Parent of a child with cerebral palsy</figcaption>
        </figure>
        <p class="disclaimer">{{ disclaimer }}</p>
      </div>
    </div>
  `,
  styles: `
    :host {
      display: block;
    }
    .stories {
      display: grid;
      gap: 2.5rem;
    }
    .links {
      display: flex;
      flex-wrap: wrap;
      gap: 0 1.75rem;
    }
    figure {
      margin: 0 0 1.5rem;
    }
    blockquote {
      margin: 1rem 0 1rem;
    }
    blockquote p {
      margin: 0;
      font-family: var(--serif);
      font-style: italic;
      font-size: clamp(1.5rem, 3.2vw, 2.25rem);
      line-height: 1.25;
      text-wrap: pretty;
    }
    figcaption {
      font-size: 0.875rem;
      color: var(--muted-text);
    }
    .disclaimer {
      margin: 0;
      background: var(--card);
    }
    @media (min-width: 60rem) {
      .stories {
        grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.2fr);
        gap: clamp(3rem, 7vw, 6rem);
        align-items: start;
      }
    }
  `,
})
export class HomeStories {
  protected readonly disclaimer = OUTCOME_DISCLAIMER;
}
