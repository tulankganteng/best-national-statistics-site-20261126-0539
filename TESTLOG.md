# TESTLOG.md — local test results, 2026-11-26

## Site serving

- `node serve.ts --port 8091` → `http://localhost:8091/` serves 200 for
  `/`, `/app.js`, `/data.js`. (Server stopped after testing.)

## Screenshots (real headless-Chromium renders)

| File | Size | Dimensions | Shows |
| --- | --- | --- | --- |
| `screenshots/01-home-desktop.png` | 105,752 B | 1280×800 | Overview: KPIs, year pills, population line chart, growth columns |
| `screenshots/02-economy-desktop.png` | 93,481 B | 1280×800 | Economy: GDP columns, sector bars, year highlighter |
| `screenshots/03-provinces-desktop.png` | 101,243 B | 1280×800 | Provinces: search, island pills, sortable table (15 rows) |
| `screenshots/04-home-phone.png` | 75,569 B | 390×844 | Phone layout: stacked search, 2-col KPI grid |

All four are under the 256 KiB cap, long side ≤ 1280, short side ≥ 360.
Each was opened and inspected visually: charts, tables, KPIs and nav all
render; no empty or broken areas. Cover re-taken after the charts.js fix
and confirmed byte-identical rendering.

## Route rendering check

`--dump-dom` on all 7 hash routes (`#/`, `#/penduduk`, `#/ekonomi`,
`#/harga`, `#/kerja`, `#/provinsi`, `#/metodologi`): each route's DOM
contains 10 `<svg>` charts (all sections' charts render at boot) and the
correct active section.

## main.ts local runs

- `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts` → exit 0.
  `out/` contains `app/` (5 files), `screenshots/` (4 files), `dossier.json`
  (552,882 bytes).
- Run twice into `out/` and `out2/` → `diff -r` clean: **byte-identical**.
- Dossier Load block: first load 5 files, 14,031 bytes gzip-9 (47,937 raw);
  later by `import()` 0 files; whole app 5 files, 47,937 bytes.
  Absolute URLs named in source: **none**.
- `node --check` passes for `app.js`, `charts.js`, `data.js`.

## Kit check

`makefun check --kit <kit> --repo . --worktree` (MAKEFUN_OFFLINE=1),
2026-11-26 ~19:08 WIB — **4 passed, 1 failed, 15 skipped,
5 checked at submission**:

- PASS: `competition_open` (now is inside 2026-11-26T05:39Z – 2026-11-29T05:39Z)
- PASS: `snapshot` (33 files, 2,468,175 bytes — within intake caps)
- PASS: `license_osi` (MIT)
- PASS: `entrypoint` (main.ts, node22)
- FAIL: `transcripts_present` — **expected**: no transcripts were supplied
  to this local check; the parent agent bundles the sessions at submission
  time. All other transcript-gate checks skipped for the same reason.
- At submission (Ismat's steps): `repo_public`, `repo_owner`
  (`.makefun/owner.json` or GitHub-owner account), `repo_created_after_open`
  (repo must be created after 2026-11-26T05:39Z), `commit_in_repo`,
  `duplicate_snapshot` — none of these can pass locally; they are checked
  when Ismat creates the repo and submits.
- Note from check: no local grade for this competition; the server grades.

## Known notes

- The 2020 growth column (-2.07%) has zero bar height by design (it is the
  chart minimum); its value label still shows below the axis.
- The province table covers the 15 largest provinces; the methodology page
  says so and points to BPS for the full 38.
