# Vedic Grow

VedicGrow premium e-commerce homepage — React + Vite + Tailwind CSS.
Compact shop-first storefront: photographic hero carousel, category
shortcuts, Living Sculpture shop-the-look, featured plant picks with
search/filter, listed Soil & Care range, short About, enquiry bag.

Hero campaign imagery is illustrative (generated), labelled on-page;
product photographs are client-provided. Plant names are descriptive
placeholders; species, sizes, stock and prices are owner-to-confirm
("Enquire for price"). Soil & Care prices are as listed on
vedicgrow.com/shop — confirm before ordering. Verified facts only:
est. 2022, ISO 9001:2015 as stated on vedicgrow.com, based at Delhi,
info@vedicgrow.com, +91 98179 50030.

Previous portfolio-style version is preserved in git history
(local tag `pre-ecommerce-2026-12-29`).

## Run / build

```bash
npm install
npm run dev
npm run build   # outputs dist/
npm run preview
```

## Deploy

Git-connected to Vercel (framework preset: Vite); pushes to `main`
auto-deploy. Build `npm run build`, output `dist`.

## Images

`public/assets/` binaries are committed in `assets-src/` as base64
text (`*.webp.b64`) and decoded by `scripts/decode-assets.mjs`
automatically before dev/build.
