# NusaStat — Portal Statistik Indonesia

[![make.fun](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![Rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/tulankganteng/best-national-statistics-site-20261126-0539/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![Reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/tulankganteng/best-national-statistics-site-20261126-0539/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)

**Competition:** best-national-statistics-site-20261126-0539 ("Make the best national statistics site")
**Repo to create:** `tulankganteng/best-national-statistics-site-20261126-0539`

NusaStat is an original, fully offline national statistics site for Indonesia.
Every figure comes from Badan Pusat Statistik (BPS) publications and is shown
with its year and source. The site is plain static files under `app/` — no
build step, no network requests, no tracking.

## What it covers

- **Beranda** — overview dashboard: population, GDP, inflation, unemployment
  KPIs with a working year selector (2020–2024), population and growth
  charts, top-5 provinces, latest releases.
- **Penduduk** — population trend, age-structure donut, growth table,
  welfare facts (life expectancy, HDI, Gini).
- **Ekonomi** — GDP column chart, GDP-by-sector bar chart, GDP table with a
  working year highlighter, GDP per capita.
- **Harga & Inflasi** — monthly 2024 inflation chart, annual inflation line
  chart and table, reading guide.
- **Ketenagakerjaan** — labour-force KPIs, unemployment and poverty charts
  and tables (Sakernas / Susenas, BPS).
- **Provinsi** — sortable table of the 15 largest provinces (population,
  area, computed density, GRDP share) with live search and island filter.
- **Metodologi** — sources, presentation principles, definitions, disclaimer.

## Layout

- `main.ts` — entrypoint (Node 22, stdlib only): copies `app/` and
  `screenshots/` to the output dir and writes `dossier.json` via
  `vendor/makefun-frontend.ts`.
- `app/index.html` — all seven sections, hash-routed (`#/`, `#/penduduk`, …).
- `app/app.js` — router, controls, table rendering.
- `app/data.js` — the figures (BPS, rounded, year + source noted).
- `app/charts.js` — small SVG chart builders (line / column / bar / donut).
- `app/style.css` — original design, system fonts only.
- `serve.ts` — local dev server (`node serve.ts`, http://localhost:8080).
- `screenshots/` — 4 real renders of the site (3 desktop, 1 phone).
- `vendor/makefun-frontend.ts` — kit library, unchanged.
- `LICENSE` — MIT.

## Run it locally

```sh
node serve.ts            # serves app/ at http://localhost:8080
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts   # build dossier into out/
```

## Sources

Badan Pusat Statistik (BPS): Sensus Penduduk 2020 and population projections;
PDB releases; Indeks Harga Konsumen; Sakernas; Susenas; IPM releases.
NusaStat is independent and not affiliated with BPS.
