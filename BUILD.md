# BUILD.md — how NusaStat was built

Built in a single agent session on 2026-11-26, after the competition opened
(05:39 UTC / 12:39 WIB), in `~/workspace/makefun-best-national-statistics-site-20261126-0539/`.

## Steps

1. **Kit first.** Read the kit's `RULES.txt` and `competition.yaml`
   (deliverables, gate, dossier caps, transcript rules) and the starter's
   `main.ts` / `serve.ts` as a layout reference only — nothing was copied
   from the starter except the two files the rules require unchanged:
   `vendor/makefun-frontend.ts` and `LICENSE` (sha256-verified identical).
2. **Site, written fresh in this session:**
   - `app/data.js` — figures from BPS releases I know and can stand behind
     (population 281.60m 2024, GDP Rp22,139tn +5.03% 2024, inflation 1.57%
     Dec 2024, unemployment 4.91% Aug 2024, poverty 9.03% Mar 2024,
     HDI 75.02, 15 provinces with population/area/GRDP share). Rounded,
     year + source shown on every figure.
   - `app/charts.js` — dependency-free SVG chart builders.
   - `app/style.css` — original teal/amber design, system fonts only.
   - `app/index.html` — all seven sections, hash routes, real content.
   - `app/app.js` — router, KPI year pills, GDP highlighter, province
     sort/search/filter, header search.
   - `serve.ts` — my own minimal static server for testing.
3. **`main.ts`, written in two steps (transcript rule):** first version,
   local test, then a real revision after the test — added a fail-fast check
   that `app/index.html` exists and a summary line printing the dossier
   size. Final content comes from two separate assistant messages.
4. **Screenshots:** served `app/` with `node serve.ts --port 8091` and
   captured real renders with the cached headless Chromium shell
   (`chromium_headless_shell-1255`), `--virtual-time-budget=6000`:
   `01-home-desktop.png` (1280×800), `02-economy-desktop.png` (1280×800),
   `03-provinces-desktop.png` (1280×800), `04-home-phone.png` (390×844).
   All verified visually — charts, tables, KPIs all render.
5. **Fix found in testing:** the dossier's absolute-URL list named the SVG
   namespace `http://www.w3.org/2000/svg` from `charts.js`. Removed the
   namespace constant (inline SVG in HTML does not need it); re-screenshotted
   the cover and re-verified all routes still render 10 SVG charts each.
   Dossier now names zero absolute URLs.
6. **Local test + kit check:** `MAKEFUN_OUTPUT_DIR=out node main.ts` run
   twice — byte-identical output both times. Kit check run (see TESTLOG.md).

## Design decisions

- **Single-page, hash-routed:** every section is a real link (`#/ekonomi`,
  …), the nav highlights the active section, and the whole site is one
  small first load (5 files, ~14 KB gzip) — good for the judge's
  speed/structure criterion.
- **Charts as inline SVG from local data:** no chart library, no canvas,
  no network; charts render identically in every screenshot.
- **No webfonts, no images:** system font stack only; the only "image" is
  the CSS-drawn brand mark. Nothing can fail offline.
- **Indonesian language:** the site is about Indonesia, so its content is
  in Bahasa Indonesia, with figures formatted in Indonesian style
  (e.g. 281,60 juta).
