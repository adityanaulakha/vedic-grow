# Vedic Grow

VedicGrow "Living Sculpture" landing page — React + Vite + Tailwind CSS.
Converted from the original single-file HTML/CSS/JS prototype, preserving
design, copy and interactions (campaign banner carousel, Living Sculpture
lookbook, Featured Picks filters, Shop by Category, enquiry bag, FAQ).

Plant species, prices and stock are owner-to-confirm placeholders.
Verified facts only: est. 2022, ISO 9001:2015 as stated on vedicgrow.com,
based at Delhi, info@vedicgrow.com, +91 98179 50030.

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build   # outputs dist/
npm run preview
```

## Deploy (Vercel)

Import this repository in Vercel (framework preset: Vite) or run
`vercel --prod`. Build command `npm run build`, output directory `dist`.

## Note on images

Images for `public/assets/` are committed in `assets-src/` as base64 text (`*.webp.b64`)
and decoded back to binary by `scripts/decode-assets.mjs`, which runs
automatically before `npm run dev` and `npm run build` (predev/prebuild).
