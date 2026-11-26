// NusaStat chart helpers — small SVG builders, no library, no network.
// Every function returns an SVG string; app.js injects it into the page.

const INK = '#1c2422';
const MUTED = '#5d6b66';
const TEAL = '#0e4f4a';
const AMBER = '#e8a33d';
const GRID = '#e3ddd0';

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
}

function niceMax(v) {
  const p = Math.pow(10, Math.floor(Math.log10(v)));
  const n = v / p;
  return (n <= 1 ? 1 : n <= 2 ? 2 : n <= 2.5 ? 2.5 : n <= 5 ? 5 : 10) * p;
}

// Line chart: points = [{label, value}], valueFmt formats the axis labels.
export function lineChart(points, { width = 640, height = 260, valueFmt = (v) => String(v), color = TEAL, yLabel = '' } = {}) {
  const padL = 52, padR = 14, padT = 18, padB = 34;
  const w = width - padL - padR, h = height - padT - padB;
  const max = niceMax(Math.max(...points.map((p) => p.value)) * 1.08);
  const min = Math.min(0, ...points.map((p) => p.value));
  const x = (i) => padL + (w * i) / Math.max(1, points.length - 1);
  const y = (v) => padT + h - ((v - min) / (max - min)) * h;
  const ticks = 4;
  let g = '';
  for (let t = 0; t <= ticks; t++) {
    const v = min + ((max - min) * t) / ticks;
    g += `<line x1="${padL}" y1="${y(v)}" x2="${padL + w}" y2="${y(v)}" stroke="${GRID}" stroke-width="1"/>` +
      `<text x="${padL - 8}" y="${y(v) + 4}" text-anchor="end" font-size="11" fill="${MUTED}">${esc(valueFmt(v))}</text>`;
  }
  const path = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${x(i).toFixed(1)},${y(p.value).toFixed(1)}`).join(' ');
  const area = `${path} L${x(points.length - 1).toFixed(1)},${y(min).toFixed(1)} L${x(0).toFixed(1)},${y(min).toFixed(1)} Z`;
  let dots = '';
  points.forEach((p, i) => {
    dots += `<circle cx="${x(i)}" cy="${y(p.value)}" r="4" fill="#fff" stroke="${color}" stroke-width="2.5"/>` +
      `<text x="${x(i)}" y="${y(p.value) - 10}" text-anchor="middle" font-size="12" font-weight="700" fill="${INK}">${esc(valueFmt(p.value))}</text>` +
      `<text x="${x(i)}" y="${height - 10}" text-anchor="middle" font-size="11" fill="${MUTED}">${esc(p.label)}</text>`;
  });
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(yLabel)}">` +
    `<path d="${area}" fill="${color}" opacity="0.08"/>` +
    `<path d="${path}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>` +
    g + dots + `</svg>`;
}

// Horizontal bar chart: rows = [{label, value}], valueFmt formats the value.
export function barChart(rows, { width = 640, barH = 26, gap = 10, valueFmt = (v) => String(v), color = TEAL, maxValue = null } = {}) {
  const labelW = 190;
  const height = rows.length * (barH + gap) + 16;
  const max = maxValue ?? niceMax(Math.max(...rows.map((r) => r.value)) * 1.05);
  const bw = width - labelW - 70;
  let out = `<svg viewBox="0 0 ${width} ${height}" role="img">`;
  rows.forEach((r, i) => {
    const y = 8 + i * (barH + gap);
    const w = Math.max(2, (r.value / max) * bw);
    out += `<text x="${labelW - 10}" y="${y + barH / 2 + 4}" text-anchor="end" font-size="12" fill="${INK}">${esc(r.label)}</text>` +
      `<rect x="${labelW}" y="${y}" width="${w.toFixed(1)}" height="${barH}" rx="4" fill="${i === 0 ? AMBER : color}"/>` +
      `<text x="${labelW + w + 8}" y="${y + barH / 2 + 4}" font-size="12" font-weight="700" fill="${INK}">${esc(valueFmt(r.value))}</text>`;
  });
  return out + '</svg>';
}

// Vertical column chart: cols = [{label, value}]
export function columnChart(cols, { width = 640, height = 260, valueFmt = (v) => String(v), color = TEAL } = {}) {
  const padL = 52, padR = 10, padT = 26, padB = 30;
  const w = width - padL - padR, h = height - padT - padB;
  const max = niceMax(Math.max(...cols.map((c) => c.value)) * 1.1);
  const min = Math.min(0, ...cols.map((c) => c.value));
  const slot = w / cols.length;
  const barW = Math.min(56, slot * 0.6);
  let g = '';
  for (let t = 0; t <= 4; t++) {
    const v = min + ((max - min) * t) / 4;
    const yy = padT + h - ((v - min) / (max - min)) * h;
    g += `<line x1="${padL}" y1="${yy}" x2="${padL + w}" y2="${yy}" stroke="${GRID}" stroke-width="1"/>` +
      `<text x="${padL - 8}" y="${yy + 4}" text-anchor="end" font-size="11" fill="${MUTED}">${esc(valueFmt(v))}</text>`;
  }
  let bars = '';
  cols.forEach((c, i) => {
    const x = padL + i * slot + (slot - barW) / 2;
    const bh = ((c.value - min) / (max - min)) * h;
    const y = padT + h - bh;
    bars += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW}" height="${bh.toFixed(1)}" rx="4" fill="${i === cols.length - 1 ? AMBER : color}"/>` +
      `<text x="${(x + barW / 2).toFixed(1)}" y="${(y - 7).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="700" fill="${INK}">${esc(valueFmt(c.value))}</text>` +
      `<text x="${(x + barW / 2).toFixed(1)}" y="${height - 8}" text-anchor="middle" font-size="11" fill="${MUTED}">${esc(c.label)}</text>`;
  });
  return `<svg viewBox="0 0 ${width} ${height}" role="img">${g}${bars}</svg>`;
}

// Donut chart: parts = [{label, value, color}]
export function donutChart(parts, { size = 220, hole = 0.62 } = {}) {
  const r = size / 2, cx = r, cy = r, rad = r - 6;
  const total = parts.reduce((s, p) => s + p.value, 0);
  let a0 = -Math.PI / 2;
  let arcs = '';
  parts.forEach((p) => {
    const frac = p.value / total;
    const a1 = a0 + frac * Math.PI * 2;
    const large = frac > 0.5 ? 1 : 0;
    const x0 = cx + rad * Math.cos(a0), y0 = cy + rad * Math.sin(a0);
    const x1 = cx + rad * Math.cos(a1), y1 = cy + rad * Math.sin(a1);
    const xi0 = cx + rad * hole * Math.cos(a0), yi0 = cy + rad * hole * Math.sin(a0);
    const xi1 = cx + rad * hole * Math.cos(a1), yi1 = cy + rad * hole * Math.sin(a1);
    arcs += `<path d="M${x0.toFixed(1)},${y0.toFixed(1)} A${rad},${rad} 0 ${large} 1 ${x1.toFixed(1)},${y1.toFixed(1)} L${xi1.toFixed(1)},${yi1.toFixed(1)} A${(rad * hole).toFixed(1)},${(rad * hole).toFixed(1)} 0 ${large} 0 ${xi0.toFixed(1)},${yi0.toFixed(1)} Z" fill="${p.color}"/>`;
    a0 = a1;
  });
  return `<svg viewBox="0 0 ${size} ${size}" role="img">${arcs}` +
    `<text x="${cx}" y="${cy - 4}" text-anchor="middle" font-size="26" font-weight="800" fill="${INK}">${esc(parts[0].value)}%</text>` +
    `<text x="${cx}" y="${cy + 18}" text-anchor="middle" font-size="11" fill="${MUTED}">${esc(parts[0].label)}</text></svg>`;
}
