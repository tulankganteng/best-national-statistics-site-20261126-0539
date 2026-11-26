// NusaStat app — hash routing, charts, and every control on the site.
// ES module, no dependencies, no network: all data comes from data.js.
import {
  POPULATION, AGE_GROUPS, GDP, GDP_SECTORS, INFLATION,
  INFLATION_MONTHLY_2024, UNEMPLOYMENT, POVERTY, PROVINCES, WELFARE_2024,
} from './data.js';
import { lineChart, barChart, columnChart, donutChart } from './charts.js';

const $ = (id) => document.getElementById(id);
const fmtID = (n, d = 2) => n.toLocaleString('id-ID', { minimumFractionDigits: d, maximumFractionDigits: d });
const fmtInt = (n) => n.toLocaleString('id-ID');

// ---------- Router: one section per hash route, reached by nav links ----------
const ROUTES = ['', 'penduduk', 'ekonomi', 'harga', 'kerja', 'provinsi', 'metodologi'];
function route() {
  const hash = location.hash.replace(/^#\/?/, '').split('?')[0];
  const name = ROUTES.includes(hash) ? hash : '';
  document.querySelectorAll('.page').forEach((el) => el.classList.remove('active'));
  const page = $('page-' + (name || 'overview'));
  if (page) page.classList.add('active');
  document.querySelectorAll('#mainNav a').forEach((a) => {
    a.classList.toggle('active', (a.dataset.route || '') === name);
  });
  window.scrollTo(0, 0);
}
window.addEventListener('hashchange', route);

// ---------- Charts ----------
function renderCharts() {
  $('chartPop').innerHTML = lineChart(
    POPULATION.map((p) => ({ label: String(p.year), value: p.total })),
    { valueFmt: (v) => fmtID(v, 1), yLabel: 'Penduduk (juta jiwa) 2020-2024' },
  );
  $('chartPop2').innerHTML = $('chartPop').innerHTML;
  $('chartGrowth').innerHTML = columnChart(
    GDP.map((g) => ({ label: String(g.year), value: g.growth })),
    { valueFmt: (v) => fmtID(v, 2) + '%', color: '#0e4f4a' },
  );
  $('chartGdp').innerHTML = columnChart(
    GDP.map((g) => ({ label: String(g.year), value: g.nominal })),
    { valueFmt: (v) => fmtInt(v), color: '#0e4f4a' },
  );
  $('chartSectors').innerHTML = barChart(
    GDP_SECTORS.map((s) => ({ label: s.sector, value: s.share })),
    { valueFmt: (v) => fmtID(v, 1) + '%', color: '#0e4f4a' },
  );
  $('chartInflMonthly').innerHTML = columnChart(
    INFLATION_MONTHLY_2024.map((m) => ({ label: m.month, value: m.value })),
    { valueFmt: (v) => fmtID(v, 2) + '%', color: '#0e4f4a' },
  );
  $('chartInflAnnual').innerHTML = lineChart(
    INFLATION.map((i) => ({ label: String(i.year), value: i.value })),
    { valueFmt: (v) => fmtID(v, 2) + '%', color: '#b3402e', yLabel: 'Inflasi tahunan (%)' },
  );
  $('chartUnemp').innerHTML = lineChart(
    UNEMPLOYMENT.map((u) => ({ label: String(u.year), value: u.value })),
    { valueFmt: (v) => fmtID(v, 2) + '%', color: '#b3402e', yLabel: 'TPT (%)' },
  );
  $('chartPoverty').innerHTML = lineChart(
    POVERTY.map((p) => ({ label: String(p.year), value: p.value })),
    { valueFmt: (v) => fmtID(v, 2) + '%', color: '#2e7d4f', yLabel: 'Kemiskinan (%)' },
  );
  $('chartAge').innerHTML = donutChart([
    { label: 'Usia kerja 15–64', value: 68.9, color: '#0e4f4a' },
    { label: 'Anak 0–14', value: 24.1, color: '#e8a33d' },
    { label: 'Lansia 65+', value: 7.0, color: '#8fb3ad' },
  ]);
}

// ---------- Overview: year pills update the KPI cards ----------
function setOverviewYear(year) {
  const pop = POPULATION.find((p) => p.year === year);
  const gdp = GDP.find((g) => g.year === year);
  const inf = INFLATION.find((i) => i.year === year);
  const une = UNEMPLOYMENT.find((u) => u.year === year);
  if (!pop || !gdp || !inf || !une) return;
  $('kpiPop').textContent = fmtID(pop.total, 2);
  $('kpiGdp').textContent = fmtInt(gdp.nominal);
  $('kpiInf').textContent = fmtID(inf.value, 2);
  $('kpiUnemp').textContent = fmtID(une.value, 2);
  document.querySelectorAll('.kpi-year').forEach((el) => { el.textContent = String(year); });
  const prev = POPULATION[POPULATION.indexOf(pop) - 1];
  $('kpiPopDelta').textContent = prev
    ? `+${fmtID(((pop.total / prev.total - 1) * 100), 1)}% dari ${prev.year}`
    : 'Tahun sensus';
  $('kpiGdpDelta').textContent = `Tumbuh ${fmtID(gdp.growth, 2)}%`;
  const prevInf = INFLATION[INFLATION.indexOf(inf) - 1];
  $('kpiInfDelta').textContent = prevInf
    ? (inf.value < prevInf.value ? 'Turun' : 'Naik') + ` dari ${fmtID(prevInf.value, 2)}% (${prevInf.year})`
    : 'Tahun dasar';
  const prevUne = UNEMPLOYMENT[UNEMPLOYMENT.indexOf(une) - 1];
  $('kpiUnempDelta').textContent = prevUne
    ? (une.value < prevUne.value ? 'Turun' : 'Naik') + ` dari ${fmtID(prevUne.value, 2)}% (${prevUne.year})`
    : 'Tahun dasar';
  document.querySelectorAll('.year-pill').forEach((b) => {
    b.classList.toggle('on', Number(b.dataset.year) === year);
  });
}
document.querySelectorAll('.year-pill').forEach((b) => {
  b.addEventListener('click', () => setOverviewYear(Number(b.dataset.year)));
});

// ---------- Tables ----------
function renderPopTable() {
  $('popTable').innerHTML = POPULATION.map((p, i) => {
    const prev = POPULATION[i - 1];
    const growth = prev ? `+${fmtID(((p.total / prev.total - 1) * 100), 2)}%` : '—';
    return `<tr><td>${p.year}</td><td>${fmtID(p.total, 2)}</td><td>${growth}</td><td>${p.note || 'Proyeksi BPS'}</td></tr>`;
  }).join('');
}

function renderGdpTable(highlightYear) {
  $('gdpTable').innerHTML = GDP.map((g) => {
    const pop = POPULATION.find((p) => p.year === g.year);
    const perCapita = pop ? (g.nominal * 1000) / pop.total / 1000 : 0;
    const hl = g.year === highlightYear ? ' class="hl"' : '';
    return `<tr${hl}><td>${g.year}</td><td>${fmtInt(g.nominal)}</td><td>${fmtID(g.growth, 2)}%</td><td>${fmtID(perCapita, 1)}</td></tr>`;
  }).join('');
  document.querySelectorAll('.gdp-pill').forEach((b) => {
    b.classList.toggle('on', Number(b.dataset.year) === highlightYear);
  });
}
document.querySelectorAll('.gdp-pill').forEach((b) => {
  b.addEventListener('click', () => renderGdpTable(Number(b.dataset.year)));
});

function renderInflTable() {
  const notes = {
    2020: 'Pandemi, permintaan lemah',
    2021: 'Pemulihan bertahap',
    2022: 'Kenaikan harga BBM bersubsidi',
    2023: 'Normalisasi pasca-BBM',
    2024: 'Terendah 5 tahun terakhir',
  };
  $('inflTable').innerHTML = INFLATION.map((i) => (
    `<tr><td>${i.year}</td><td>${fmtID(i.value, 2)}%</td><td>${notes[i.year] || ''}</td></tr>`
  )).join('');
}

function renderUnempTable() {
  $('unempTable').innerHTML = UNEMPLOYMENT.map((u, i) => {
    const prev = UNEMPLOYMENT[i - 1];
    const chg = prev ? `${fmtID(u.value - prev.value, 2)} poin` : '—';
    return `<tr><td>${u.year}</td><td>${fmtID(u.value, 2)}%</td><td>${chg}</td></tr>`;
  }).join('');
}

function renderTopProvinces() {
  const top = [...PROVINCES].sort((a, b) => b.pop - a.pop).slice(0, 5);
  $('topProvinces').innerHTML = top.map((p) => (
    `<tr><td>${p.name}</td><td>${p.island}</td><td>${fmtID(p.pop, 2)}</td><td>${fmtID(p.gdpShare, 1)}%</td></tr>`
  )).join('');
}

// ---------- Provinces: search, island filter, sortable columns ----------
const provState = { q: '', island: '', key: 'pop', dir: -1 };
function density(p) { return (p.pop * 1e6) / p.area; }

function renderProvinces() {
  let rows = PROVINCES.filter((p) => {
    const qOk = !provState.q || p.name.toLowerCase().includes(provState.q);
    const iOk = !provState.island || p.island === provState.island;
    return qOk && iOk;
  });
  const k = provState.key;
  rows = [...rows].sort((a, b) => {
    const av = k === 'density' ? density(a) : a[k];
    const bv = k === 'density' ? density(b) : b[k];
    const cmp = typeof av === 'string' ? av.localeCompare(bv, 'id') : av - bv;
    return cmp * provState.dir;
  });
  $('provBody').innerHTML = rows.map((p) => (
    `<tr><td>${p.name}</td><td>${p.island}</td><td>${fmtID(p.pop, 2)}</td>` +
    `<td>${fmtInt(p.area)}</td><td>${fmtInt(Math.round(density(p)))}</td>` +
    `<td>${fmtID(p.gdpShare, 1)}%</td></tr>`
  )).join('');
  $('provEmpty').hidden = rows.length > 0;
  $('provCount').textContent = `${rows.length} dari ${PROVINCES.length} provinsi ditampilkan`;
  document.querySelectorAll('#provTable th.sortable').forEach((th) => {
    const arrow = th.dataset.key === k ? (provState.dir === 1 ? ' ↑' : ' ↓') : ' ↕';
    th.childNodes[0].textContent = th.childNodes[0].textContent.replace(/ [↑↓↕]$/, '') + arrow;
  });
}
$('provSearch').addEventListener('input', (e) => {
  provState.q = e.target.value.trim().toLowerCase();
  renderProvinces();
});
document.querySelectorAll('.island-pill').forEach((b) => {
  b.addEventListener('click', () => {
    provState.island = b.dataset.island;
    document.querySelectorAll('.island-pill').forEach((x) => x.classList.toggle('on', x === b));
    renderProvinces();
  });
});
document.querySelectorAll('#provTable th.sortable').forEach((th) => {
  th.addEventListener('click', () => {
    const key = th.dataset.key;
    if (provState.key === key) provState.dir *= -1;
    else { provState.key = key; provState.dir = key === 'name' || key === 'island' ? 1 : -1; }
    renderProvinces();
  });
});

// ---------- Header search jumps to the provinces page ----------
$('topSearch').addEventListener('submit', (e) => {
  e.preventDefault();
  const q = $('topSearchInput').value.trim().toLowerCase();
  provState.q = q;
  $('provSearch').value = $('topSearchInput').value.trim();
  location.hash = '#/provinsi';
  renderProvinces();
});

// ---------- Boot ----------
renderCharts();
renderPopTable();
renderGdpTable(2024);
renderInflTable();
renderUnempTable();
renderTopProvinces();
renderProvinces();
setOverviewYear(2024);
route();
