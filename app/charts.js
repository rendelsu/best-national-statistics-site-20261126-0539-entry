// Hand-rolled SVG chart helpers. No libraries, no network references.
// Each chart carries axis labels, value labels, <title> tooltips and an
// aria-label so it reads well for people and screen readers alike.

const TEAL = "#0b5563";
const TEAL_LIGHT = "#2a9d8f";
const AMBER = "#e8a317";
const INK = "#17222b";
const GRID = "#d8e2e6";
const PALETTE = ["#0b5563", "#2a9d8f", "#e8a317", "#c1662e", "#5b7f95", "#8fb8a8", "#d9c27a"];

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function niceMax(v) {
  if (v <= 0) return 1;
  const p = Math.pow(10, Math.floor(Math.log10(v)));
  const n = v / p;
  const step = n <= 1 ? 1 : n <= 2 ? 2 : n <= 2.5 ? 2.5 : n <= 5 ? 5 : 10;
  return step * p;
}

export function fmtNum(v, digits) {
  const d = digits === undefined ? (Math.abs(v) >= 100 ? 0 : Math.abs(v) >= 10 ? 1 : 2) : digits;
  return Number(v).toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
}

export function lineChart(series, opts) {
  const o = opts || {};
  const pts = series.points;
  const w = 720, h = o.height || 240;
  const padL = 64, padR = 24, padT = 24, padB = 36;
  const iw = w - padL - padR, ih = h - padT - padB;
  let minY = Math.min.apply(null, pts.map((p) => p.y));
  let maxY = Math.max.apply(null, pts.map((p) => p.y));
  if (o.zeroBase) minY = Math.min(0, minY);
  const span = maxY - minY || 1;
  minY -= span * 0.12; maxY += span * 0.12;
  if (o.zeroBase && minY > 0) minY = 0;
  const x = (i) => padL + (pts.length === 1 ? iw / 2 : (i / (pts.length - 1)) * iw);
  const y = (v) => padT + ih - ((v - minY) / (maxY - minY)) * ih;
  const fmt = o.format || ((v) => fmtNum(v));
  let grid = "";
  for (let g = 0; g <= 4; g++) {
    const v = minY + ((maxY - minY) * g) / 4;
    const yy = y(v);
    grid += `<line x1="${padL}" y1="${yy.toFixed(1)}" x2="${w - padR}" y2="${yy.toFixed(1)}" stroke="${GRID}" stroke-width="1"/><text x="${padL - 8}" y="${(yy + 4).toFixed(1)}" text-anchor="end" font-size="13" fill="${INK}">${esc(fmt(v))}</text>`;
  }
  const path = pts.map((p, i) => `${i === 0 ? "M" : "L"}${x(i).toFixed(1)},${y(p.y).toFixed(1)}`).join(" ");
  const area = `${path} L${x(pts.length - 1).toFixed(1)},${(padT + ih).toFixed(1)} L${x(0).toFixed(1)},${(padT + ih).toFixed(1)} Z`;
  let dots = "", labels = "";
  pts.forEach((p, i) => {
    dots += `<circle cx="${x(i).toFixed(1)}" cy="${y(p.y).toFixed(1)}" r="4" fill="${AMBER}" stroke="${TEAL}" stroke-width="2"><title>${esc(p.x)}: ${esc(fmt(p.y))} ${esc(series.unit || "")}</title></circle>`;
    if (i === 0 || i === pts.length - 1 || pts.length <= 6) {
      labels += `<text x="${x(i).toFixed(1)}" y="${(y(p.y) - 10).toFixed(1)}" text-anchor="middle" font-size="13" font-weight="700" fill="${TEAL}">${esc(fmt(p.y))}</text>`;
    }
    if (i % Math.ceil(pts.length / 6) === 0 || i === pts.length - 1) {
      labels += `<text x="${x(i).toFixed(1)}" y="${h - 12}" text-anchor="middle" font-size="13" fill="${INK}">${esc(p.x)}</text>`;
    }
  });
  const aria = `${series.label}, Indonesia, ${pts[0].x} to ${pts[pts.length - 1].x}. Latest value ${fmt(pts[pts.length - 1].y)} ${series.unit || ""} in ${pts[pts.length - 1].x}.`;
  return `<svg class="chart line-chart" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(aria)}" preserveAspectRatio="xMidYMid meet"><path d="${area}" fill="${TEAL_LIGHT}" opacity="0.14"/>${grid}<line x1="${padL}" y1="${padT + ih}" x2="${w - padR}" y2="${padT + ih}" stroke="${INK}" stroke-width="1.5"/><path d="${path}" fill="none" stroke="${TEAL}" stroke-width="3" stroke-linejoin="round"/>${dots}${labels}<text x="${padL}" y="16" font-size="13" fill="${INK}">${esc(series.unit || "")}</text></svg>`;
}

export function barChart(items, opts) {
  const o = opts || {};
  const fmt = o.format || ((v) => fmtNum(v));
  const rowH = o.rowHeight || 30;
  const w = 720, labelW = o.labelWidth || 210, valW = 110;
  const h = items.length * rowH + 34;
  const iw = w - labelW - valW;
  const maxV = niceMax(Math.max.apply(null, items.map((d) => Math.abs(d.value))));
  const minV = Math.min(0, Math.min.apply(null, items.map((d) => d.value)));
  const range = maxV - minV || 1;
  const zeroX = labelW + ((0 - minV) / range) * iw;
  let rows = "";
  items.forEach((d, i) => {
    const yy = 10 + i * rowH;
    const x1 = labelW + ((Math.min(0, d.value) - minV) / range) * iw;
    const bw = Math.max(2, (Math.abs(d.value) / range) * iw);
    const color = d.value < 0 ? "#b3402a" : (o.color || TEAL);
    rows += `<text x="${labelW - 8}" y="${yy + rowH / 2 + 4}" text-anchor="end" font-size="12.5" fill="${INK}">${esc(d.label)}</text><rect x="${x1.toFixed(1)}" y="${yy + 4}" width="${bw.toFixed(1)}" height="${rowH - 10}" rx="3" fill="${color}"><title>${esc(d.label)}: ${esc(fmt(d.value))}</title></rect><text x="${(x1 + bw + 6).toFixed(1)}" y="${yy + rowH / 2 + 4}" font-size="12.5" font-weight="700" fill="${INK}">${esc(fmt(d.value))}</text>`;
  });
  const aria = items.map((d) => `${d.label} ${fmt(d.value)}`).join("; ");
  return `<svg class="chart" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(o.aria || aria)}" preserveAspectRatio="xMidYMid meet"><line x1="${zeroX.toFixed(1)}" y1="6" x2="${zeroX.toFixed(1)}" y2="${h - 24}" stroke="${INK}" stroke-width="1.2"/>${rows}<text x="${labelW}" y="${h - 6}" font-size="12" fill="${INK}">${esc(o.unit || "")}</text></svg>`;
}

export function donutChart(parts, opts) {
  const o = opts || {};
  const total = parts.reduce((s, p) => s + p.value, 0) || 1;
  const cx = 170, cy = 150, r = 105, rIn = 58;
  let a0 = -Math.PI / 2;
  let slices = "", legend = "";
  parts.forEach((p, i) => {
    const frac = p.value / total;
    const a1 = a0 + frac * Math.PI * 2;
    const large = frac > 0.5 ? 1 : 0;
    const x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
    const xi1 = cx + rIn * Math.cos(a1), yi1 = cy + rIn * Math.sin(a1);
    const xi0 = cx + rIn * Math.cos(a0), yi0 = cy + rIn * Math.sin(a0);
    const color = PALETTE[i % PALETTE.length];
    slices += `<path d="M${x0.toFixed(1)},${y0.toFixed(1)} A${r},${r} 0 ${large} 1 ${x1.toFixed(1)},${y1.toFixed(1)} L${xi1.toFixed(1)},${yi1.toFixed(1)} A${rIn},${rIn} 0 ${large} 0 ${xi0.toFixed(1)},${yi0.toFixed(1)} Z" fill="${color}" stroke="#fffdf7" stroke-width="2"><title>${esc(p.label)}: ${esc(fmtNum(p.value, 1))}%</title></path>`;
    legend += `<div class="legend-row"><span class="swatch" style="background:${color}"></span><span>${esc(p.label)}</span><strong>${esc(fmtNum(p.value, 1))}%</strong></div>`;
    a0 = a1;
  });
  const aria = parts.map((p) => `${p.label} ${fmtNum(p.value, 1)}%`).join("; ");
  return `<div class="donut-wrap"><svg class="chart donut" viewBox="0 0 340 300" role="img" aria-label="${esc(o.aria || aria)}" preserveAspectRatio="xMidYMid meet">${slices}<text x="${cx}" y="${cy - 4}" text-anchor="middle" font-size="15" font-weight="700" fill="${INK}">${esc(o.centerTop || "")}</text><text x="${cx}" y="${cy + 16}" text-anchor="middle" font-size="12" fill="${INK}">${esc(o.centerBottom || "")}</text></svg><div class="legend">${legend}</div></div>`;
}

export function popClass(pop) {
  if (pop >= 20000000) return 4;
  if (pop >= 10000000) return 3;
  if (pop >= 5000000) return 2;
  if (pop >= 2000000) return 1;
  return 0;
}

export const POP_CLASS_LABELS = ["Under 2 million", "2–5 million", "5–10 million", "10–20 million", "Over 20 million"];
export const POP_CLASS_COLORS = ["#dcebe6", "#9fc9bb", "#4f9d8f", "#17707e", "#07323c"];

export function tileGrid(provinces, opts) {
  const o = opts || {};
  const groups = [];
  provinces.forEach((p) => {
    let g = groups.find((x) => x.name === p.island);
    if (!g) { g = { name: p.island, items: [] }; groups.push(g); }
    g.items.push(p);
  });
  const order = ["Sumatra", "Java", "Bali & Nusa Tenggara", "Kalimantan", "Sulawesi", "Maluku", "Papua"];
  groups.sort((a, b) => order.indexOf(a.name) - order.indexOf(b.name));
  let html = `<div class="tile-grid" role="img" aria-label="${esc(o.aria || "Tile grid of all 38 provinces grouped by island, coloured by population size class")}">`;
  groups.forEach((g) => {
    html += `<div class="tile-group"><h4>${esc(g.name)}</h4><div class="tiles">`;
    g.items.slice().sort((a, b) => b.population - a.population).forEach((p) => {
      const c = popClass(p.population);
      const dark = c >= 2;
      html += `<div class="tile" style="background:${POP_CLASS_COLORS[c]};color:${dark ? "#fffdf7" : INK}" title="${esc(p.name)} — ${esc(fmtNum(p.population / 1000000, 1))} million people (capital: ${esc(p.capital)})"><span class="tile-name">${esc(p.name)}</span><span class="tile-val">${esc(fmtNum(p.population / 1000000, 1))}m</span></div>`;
    });
    html += `</div></div>`;
  });
  html += `</div><div class="legend tile-legend">`;
  POP_CLASS_LABELS.forEach((l, i) => {
    html += `<span class="legend-row inline"><span class="swatch" style="background:${POP_CLASS_COLORS[i]}"></span>${esc(l)}</span>`;
  });
  html += `</div>`;
  return html;
}
