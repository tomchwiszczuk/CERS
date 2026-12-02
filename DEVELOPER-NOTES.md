# CERS fund page – developer notes

Prototype of the individual fund page template, using the CERS Multi Asset Fund as the example. It was built for client feedback and is not production code. Use it as the reference for building the template in the CMS.

## What's in the repo

| Path | Purpose |
|---|---|
| `src/employers/index.html` | Mirror of the approved Employers page on staging. The build uses it as the page shell (header, footer, Tailwind CSS, scripts). |
| `src/content.js` | All fund copy and published figures: aim, description, central allocation, returns table, factsheet link, other funds. |
| `src/chart-model.js` | Chart logic: period filtering, rebasing to 100, axis/geometry. Also generates the **illustrative** demo series. |
| `src/fund-page.js` | Browser code for the chart: filters, tooltip, keyboard navigation, resize. |
| `src/fund-page.css` | Styles for the new blocks (risk panel, performance panel, chart, returns table, fund cards). |
| `src/assets/fund-page-light.css` | Variant B of the performance panel, served at `/index2.html`. |
| `src/assets/documents/` | The 9 June 2026 factsheet PDFs (6 funds and 3 lifestyle strategies). |
| `src/assets/mirror/` | CSS, JS, fonts and images copied from staging so the shell renders offline. |
| `scripts/build.mjs` | Takes the Employers shell, replaces `<main>` with the fund page, and writes `dist/`. |
| `scripts/chart.test.mjs` | Unit tests for the chart maths (`npm test`). |
| `dist/` | Built output. It's committed so the demo can be served without a build. |

## Running it

Requires Node 22 or later. There are no npm dependencies.

```sh
npm run build   # writes dist/
npm test        # chart calculation tests
npm start       # http://127.0.0.1:4173/
```

Use a local server, not `file://`, because the page uses ES modules and root-relative paths. Two variants are built:

- `/`: the standard performance panel (also at `/investments/our-funds/multi-asset/`)
- `/index2.html`: a lighter panel (`#EDF7FD` background, navy `#182D84` line, lime `#B9D125` fill)

## ⚠️ Gotham font removed

This repository is public, so the three Gotham `.ttf` files (weights 400, 500 and 700) were **not committed**. Gotham is a commercial font and its licence doesn't allow redistributing the files.

- Instead, the `'Gotham'` `@font-face` rules in `src/assets/mirror/b8afa9de9f7be8cc3a28.css` point to **static Montserrat instances** in `src/assets/gotham-fallback/`. Montserrat is SIL OFL, so redistribution is allowed. These are lighter than standard Montserrat, which looks noticeably heavier than Gotham at the same weight. The weights are mapped Gotham 400/500/600/700 → Montserrat wght 360/450/560/670, with `size-adjust: 97%`. Only the Latin subset is included; other characters fall back to regular Montserrat.
- The instances were generated from the site's own Montserrat variable font (`3dac51d0c0ab812ae36e.woff2`) with `fontTools.varLib.instancer`. To tweak the weights, regenerate them with different `wght` values.
- To use **real Gotham** locally, put the licensed files back in `src/assets/gotham-fallback/` (or point the four `@font-face` URLs at them). **Don't commit them.** The original filenames from staging are listed in `reference/mirror-assets.json` and are in `.gitignore`.
- Font Awesome (free licence) is still included.

## Page structure (top to bottom)

Blocks marked "existing" reuse current CERS components. Blocks marked "new" are what the template adds.

1. **Hero** (existing `cers-hero-section`): breadcrumbs, fund name, short description, *Download factsheet* button with period, format and size, and a link to performance.
2. **Fund aim** (existing `cers-page-intro`), with an inline factsheet download link.
3. **Fund description, central allocation and "Fund at a glance"** (`cers-wysiwyg` plus a new side card): fund type, management style, AMC and the **risk/reward target 1–7 scale**.
4. **Fund performance** (new): 4 return cards (1Y, 2Y p.a., 3Y p.a., 5Y p.a.), a chart with period filters `1M 3M 6M YTD 1Y 3Y 5Y Max`, the returns table (3M, 1Y, 2Y, 3Y, 5Y) and the compliance notes. Based on Charlotte's sample.
5. **Fund documents** (existing `cers-page-intro`): latest factsheet download.
6. **Explore other CERS funds** (existing `cers-feature-cards`): 5 cards, each with icon, risk/reward target and factsheet download.
7. **Important information** (`cers-wysiwyg`): disclaimer, financial-advice recommendation and the 4 standard warnings.

The static copy comes from the client's *Fund Pages example* document. The figures come from the June 2026 factsheets.

## Data: what's real and what's demo

- **Real (from the factsheet):** returns in the cards and table (8.7 / 15.5 / 10.2 / 9.7 / 6.1), AMC 0.90%, risk 5/7, launch date and all copy.
- **Demo:** the chart series. `createDemoSeries()` produces a deterministic **daily** series from fixed anchor points. It is **not** historical CERS performance, and the page labels it as illustrative in the chart, tooltip and disclosure. The demo curve won't match the returns table.

## Recommendations for the CMS build

**Fund fields** (custom post type or block): name, short description, aim, description, central allocation, suitability text, fund type, management style, AMC, risk (1–7), launch date, "as at" date, the factsheet (file field, replaced monthly), the 5 return values, and a "related funds" relationship.

**Performance data.** The client will enter historical values once, then **one value per month**. Store them as `{date, value}` pairs, for example a repeater of month-end date plus unit price or index value, or a CSV import for the backfill. Then:

- Feed those points to `selectPeriod()` and `plotGeometry()` in place of `createDemoSeries()`. The maths doesn't depend on data frequency.
- The chart rebases the start of each period to 100 and shows % change over the period.
- Keep the cards and returns table as **entered values** from the factsheet (after AMC, source: Willis Towers Watson), not values calculated from the series. Otherwise the website and factsheet may disagree.
- With monthly data, **1M has only 2 points and 3M only 4**. We need the client to decide whether to keep 1M. The prototype keeps it because it's in Charlotte's sample.
- `plotGeometry()` throws if a period has fewer than 2 points. Handle this for new funds with short history, for example by disabling those filters.
- YTD starts on 31 Dec of the previous year, so make sure December's value is entered.

**Downloads.** All PDFs are plain `<a href download>` links with date, format and size shown. In the CMS, take the period label and file size from the uploaded media rather than hard-coding them.

## Known issues / to do

- Breadcrumbs and some links point to absolute staging URLs (`cers2026.s1.matrix-test.com`). Switch them to CMS permalinks.
- Several staging pages linked from the shell return 404 or are empty: `/investments/fund-performance/`, fund detail pages, and parts of Members and Pensioners.
- `_headers` (noindex) applies on Netlify and Cloudflare Pages. GitHub Pages ignores it; only `robots.txt` applies there.
- The asset-split, manager-split and lifestyle-strategy downloads from the first Claude mock-up aren't in this build. Add them if the client asks for them.

## Netlify preview

`netlify.toml` tells Netlify to run `npm run build` and publish `dist/` as the site root. Use the root URL (`https://<site>.netlify.app/`, plus `/index2.html` for variant B). Don't use `/dist/index.html`: the page uses root-relative paths (`/assets/...`, `/fund-page.js`), which only resolve when `dist/` is the site root. The `_headers` noindex rules apply on Netlify.

## Optional: GitHub Pages preview

The workflow `.github/workflows/pages.yml` is triggered **manually**. Go to Settings → Pages → Source: GitHub Actions, then Actions → *Publish GitHub Pages* → Run workflow. Note that a Pages site from this repository is **publicly accessible**.
