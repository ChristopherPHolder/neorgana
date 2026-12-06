import { bootstrapApplication, type BootstrapContext } from '@angular/platform-browser';
import { renderApplication } from '@angular/platform-server';
import { App } from './app/app';
import { config } from './app/app.config.server';

export interface RenderOptions {
  /** The page to render. */
  url: string;
  /** The contents of the built `index.html`, rendered into. */
  document: string;
}

/**
 * Renders a page to HTML.
 *
 * `allowedHosts` has to list every hostname the Worker answers for: Angular's
 * SSR host guard rejects any other `host` header with NG05706. The `*.` entry
 * covers Previews on this account's `workers.dev` subdomain.
 */
export default function render({ url, document }: RenderOptions): Promise<string> {
  return renderApplication(
    (context: BootstrapContext) => bootstrapApplication(App, config, context),
    {
      document,
      url,
      allowedHosts: [
        'localhost',
        'neorgana-pediatrics.chris-holder.workers.dev',
        '*.chris-holder.workers.dev',
      ],
    },
  );
}
