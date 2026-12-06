import render from './main.server';

/**
 * Cloudflare Worker entry.
 *
 * Static assets are served by the asset worker before a request reaches here,
 * so everything that arrives is a page request. Each one is rendered into the
 * built `index.html`.
 */
export default {
  async fetch(request, env) {
    const template = await env.ASSETS.fetch(new URL('/index.html', request.url));

    if (!template.ok) {
      throw new Error(`index.html could not be loaded: ${template.status}`);
    }

    const html = await render({ url: request.url, document: await template.text() });

    return new Response(html, {
      headers: { 'content-type': 'text/html;charset=utf-8' },
    });
  },
} satisfies ExportedHandler<Env>;
