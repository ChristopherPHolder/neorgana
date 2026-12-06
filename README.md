# neorgana

Mock rebuild of the Neorgana® Paediatric NeuroRegeneration Program site (live today at [pediatrics.neorgana.com](https://pediatrics.neorgana.com)). Product context lives in [PRODUCT.md](PRODUCT.md).

Angular SSR on a Cloudflare Worker, built with Vite+ and `@push-based/vite-plugin-ngp`. Same setup as `angular-ssr-cloudflare`.

- Deployed: https://neorgana-pediatrics.chris-holder.workers.dev

```sh
vp install      # dependencies
vp dev          # local dev server (SSR through workerd)
vp run check    # format, lint, type-check
vp run deploy   # build and `wrangler deploy`
```
