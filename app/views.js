// Page views for Indonesia in Numbers. Every chart block shows a formal
// title (what, where, when), the chart, a "Data table" toggle revealing a
// real table, and a source-and-year note. KPI cards carry value, label and
// source with year.

import {
  HEADLINE_STATS, POPULATION_SERIES, GDP_SERIES, GDP_PER_CAPITA_SERIES,
  GROWTH_SERIES, INFLATION_SERIES, LABOUR_SERIES, POVERTY_SERIES,
  PEOPLE_STATS, AGE_GROUPS, URBAN_SPLIT, SECTORS, SECTOR_DETAIL,
  ECONOMY_STATS, PROVINCES, PROVINCES_META, SOURCE_LIST,
} from "./data.js";
import { lineChart, barChart, donutChart, tileGrid, fmtNum } from "./charts.js";

let blockSeq = 0;

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

export function sourceNote(source, year) {
  return `<p class="source-note">Source: ${esc(source)}, ${esc(year)}</p>`;
}

function kpiCard(s) {
  return `<article class="kpi-card"><p class="kpi-value">${esc(s.value)}</p><h3>${esc(s.label)}</h3><p class="kpi-note">${esc(s.note)}</p>${sourceNote(s.source, s.year)}</article>`;
}

function kpiRow(stats) {
  return `<section class="kpi-grid" aria-label="Key figures">${stats.map(kpiCard).join("")}</section>`;
}

function seriesTable(series, colLabel) {
  const rows = series.points.map((p) => `<tr><td>${esc(p.x)}</td><td>${esc(fmtNum(p.y, Math.abs(p.y) < 10 ? 2 : Math.abs(p.y) < 100 ? 1 : 0))}</td></tr>`).join("");
  return `<table class="data-table"><caption>${esc(series.label)}, Indonesia</caption><thead><tr><th scope="col">Year</th><th scope="col">${esc(colLabel || series.unit)}</th></tr></thead><tbody>${rows}</tbody></table>`;
}

function itemsTable(items, colLabel, caption) {
  const rows = items.map((d) => `<tr><td>${esc(d.label)}</td><td>${esc(fmtNum(d.value, 1))}</td></tr>`).join("");
  return `<table class="data-table"><caption>${esc(caption)}</caption><thead><tr><th scope="col">Category</th><th scope="col">${esc(colLabel)}</th></tr></thead><tbody>${rows}</tbody></table>`;
}

function chartBlock(title, chartHtml, tableHtml, source, year, extra) {
  blockSeq += 1;
  const id = `dt-${blockSeq}`;
  return `<section class="chart-card"><h3 class="chart-title">${esc(title)}</h3>${extra || ""}<div class="chart-slot">${chartHtml}</div><button type="button" class="toggle-btn table-toggle" data-target="${id}" aria-expanded="false" aria-controls="${id}">Data table</button><div class="table-wrap" id="${id}" hidden>${tableHtml}</div>${sourceNote(source, year)}</section>`;
}

function provinceBars(list, n) {
  return list.slice().sort((a, b) => b.population - a.population).slice(0, n)
    .map((p) => ({ label: p.name, value: Math.round(p.population / 100000) / 10 }));
}

function provinceTable(list) {
  const total = PROVINCES.reduce((s, p) => s + p.population, 0);
  const rows = list.map((p) => `<tr><td>${esc(p.name)}</td><td>${esc(p.capital)}</td><td>${esc(fmtNum(p.population / 1000000, 2))}</td><td>${esc(fmtNum((p.population / total) * 100, 2))}%</td></tr>`).join("");
  return `<table class="data-table"><caption>Population by province, Indonesia, mid-2024 (millions)</caption><thead><tr><th scope="col">Province</th><th scope="col">Capital</th><th scope="col">Population (million)</th><th scope="col">Share of national total</th></tr></thead><tbody>${rows}</tbody></table>`;
}

export function homeView() {
  blockSeq = 0;
  const top5 = provinceBars(PROVINCES, 5);
  const metricButtons = `<div class="metric-toggle" role="group" aria-label="Choose metric">
    <button type="button" class="toggle-btn metric-btn is-active" data-metric="population" aria-pressed="true">Population</button>
    <button type="button" class="toggle-btn metric-btn" data-metric="gdp" aria-pressed="false">GDP</button>
    <button type="button" class="toggle-btn metric-btn" data-metric="gdp-pc" aria-pressed="false">GDP per capita</button></div>`;
  const mainChart = chartBlock(
    "Population of Indonesia, 2015–2024 (million people)",
    `<div id="home-main-chart">${lineChart(POPULATION_SERIES, { format: (v) => fmtNum(v, 0) })}</div>`,
    seriesTable(POPULATION_SERIES),
    POPULATION_SERIES.source, POPULATION_SERIES.year, metricButtons);
  const topChart = chartBlock(
    "Five most populous provinces of Indonesia, mid-2024 (million people)",
    barChart(top5, { format: (v) => fmtNum(v, 1), unit: "Million people" }),
    provinceTable(PROVINCES.slice().sort((a, b) => b.population - a.population).slice(0, 5)),
    PROVINCES_META.source, PROVINCES_META.year);
  return `
  <section class="hero">
    <p class="eyebrow">National statistics · Indonesia</p>
    <h1>283 million people, 38 provinces, one archipelago in numbers</h1>
    <p class="lede">Indonesia is the world’s fourth-most-populous country and Southeast Asia’s largest economy. This site presents its key population and economy figures — every number with its source and year, every chart with its data table.</p>
  </section>
  ${kpiRow(HEADLINE_STATS)}
  ${mainChart}
  <div class="two-col">
    ${topChart}
    <section class="chart-card topic-card"><h3 class="chart-title">Explore the topics</h3>
      <div class="topic-list">
        <a class="topic-link" href="#/people"><strong>People</strong><span>Population trend, age groups, cities and provinces</span></a>
        <a class="topic-link" href="#/economy"><strong>Economy</strong><span>Growth, sectors, prices, jobs and poverty</span></a>
        <a class="topic-link" href="#/regions"><strong>Regions</strong><span>All 38 provinces: compare, search and download</span></a>
        <a class="topic-link" href="#/methods"><strong>Methods &amp; sources</strong><span>Definitions, source list and downloads</span></a>
      </div>
    </section>
  </div>`;
}

export function peopleView() {
  blockSeq = 0;
  const pop = chartBlock(
    "Population of Indonesia, 2015–2024 (million people)",
    lineChart(POPULATION_SERIES, { format: (v) => fmtNum(v, 0) }),
    seriesTable(POPULATION_SERIES), POPULATION_SERIES.source, POPULATION_SERIES.year);
  const ageItems = AGE_GROUPS.parts.map((p) => ({ label: p.label, value: p.value }));
  const age = chartBlock(
    "Population by broad age group, Indonesia, 2024 (% of total population)",
    barChart(ageItems, { format: (v) => fmtNum(v, 1) + "%", unit: "% of total population" }),
    itemsTable(ageItems, "% of population", "Age-group shares, Indonesia, 2024"),
    AGE_GROUPS.source, AGE_GROUPS.year);
  const urbanItems = URBAN_SPLIT.parts.map((p) => ({ label: p.label, value: p.value }));
  const urban = chartBlock(
    "Urban and rural shares of the population, Indonesia, 2024 (%)",
    donutChart(URBAN_SPLIT.parts, { centerTop: "58.8%", centerBottom: "urban, 2024" }),
    itemsTable(urbanItems, "% of population", "Urban and rural shares, Indonesia, 2024"),
    URBAN_SPLIT.source, URBAN_SPLIT.year);
  const top10 = provinceBars(PROVINCES, 10);
  const prov = chartBlock(
    "Ten most populous provinces of Indonesia, mid-2024 (million people)",
    barChart(top10, { format: (v) => fmtNum(v, 1), unit: "Million people" }),
    provinceTable(PROVINCES.slice().sort((a, b) => b.population - a.population).slice(0, 10)),
    PROVINCES_META.source, PROVINCES_META.year);
  return `
  <section class="page-head"><p class="eyebrow">People</p><h1>Who lives in Indonesia</h1>
  <p class="lede">The population passed 280 million in 2023 and grows by about 0.8% a year. Two in three Indonesians are of working age, and nearly three in five live in urban areas.</p></section>
  ${kpiRow(PEOPLE_STATS)}
  ${pop}
  <div class="two-col">${age}${urban}</div>
  ${prov}`;
}

export function economyView() {
  blockSeq = 0;
  const gdp = chartBlock(
    "Gross domestic product of Indonesia, 2019–2024 (current US$ billion)",
    lineChart(GDP_SERIES, { format: (v) => fmtNum(v, 0) }),
    seriesTable(GDP_SERIES), GDP_SERIES.source, GDP_SERIES.year);
  const growthItems = GROWTH_SERIES.points.map((p) => ({ label: String(p.x), value: p.y }));
  const growth = chartBlock(
    "Real GDP growth of Indonesia, 2019–2024 (% year on year)",
    barChart(growthItems, { format: (v) => fmtNum(v, 2) + "%", unit: "% year on year" }),
    seriesTable(GROWTH_SERIES), GROWTH_SERIES.source, GROWTH_SERIES.year);
  const donut = chartBlock(
    "GDP by broad sector, Indonesia, 2024 (% of GDP)",
    donutChart(SECTORS.parts, { centerTop: "$1.40tn", centerBottom: "GDP, 2024" }),
    itemsTable(SECTORS.parts.map((p) => ({ label: p.label, value: p.value })), "% of GDP", "Broad sector shares of GDP, Indonesia, 2024"),
    SECTORS.source, SECTORS.year);
  const detail = chartBlock(
    "GDP by industry, Indonesia, 2024 (% of GDP, ranked)",
    barChart(SECTOR_DETAIL.items, { format: (v) => fmtNum(v, 1) + "%", unit: "% of GDP", labelWidth: 300, rowHeight: 26 }),
    itemsTable(SECTOR_DETAIL.items, "% of GDP", "GDP by industry, Indonesia, 2024"),
    SECTOR_DETAIL.source, SECTOR_DETAIL.year);
  const infl = chartBlock(
    "Inflation in Indonesia, December 2022–2024 (% year on year)",
    barChart(INFLATION_SERIES.points.map((p) => ({ label: String(p.x), value: p.y })), { format: (v) => fmtNum(v, 2) + "%", unit: "% year on year" }),
    seriesTable(INFLATION_SERIES), INFLATION_SERIES.source, INFLATION_SERIES.year);
  const labour = chartBlock(
    "Open unemployment rate in Indonesia, August 2020–2024 (% of labour force)",
    barChart(LABOUR_SERIES.points.map((p) => ({ label: String(p.x), value: p.y })), { format: (v) => fmtNum(v, 2) + "%", unit: "% of labour force" }),
    seriesTable(LABOUR_SERIES), LABOUR_SERIES.source, LABOUR_SERIES.year);
  const poverty = chartBlock(
    "Poverty rate in Indonesia, March 2020–2024 (% of population)",
    barChart(POVERTY_SERIES.points.map((p) => ({ label: String(p.x), value: p.y })), { format: (v) => fmtNum(v, 2) + "%", unit: "% of population" }),
    seriesTable(POVERTY_SERIES), POVERTY_SERIES.source, POVERTY_SERIES.year);
  return `
  <section class="page-head"><p class="eyebrow">Economy</p><h1>A $1.4 trillion economy, growing at about 5%</h1>
  <p class="lede">After the 2020 contraction, growth returned to around 5% a year. Services and industry together produce more than four-fifths of GDP; inflation, unemployment and poverty have all fallen since 2022.</p></section>
  ${kpiRow(ECONOMY_STATS)}
  ${gdp}
  <div class="two-col">${growth}${donut}</div>
  ${detail}
  <div class="three-col">${infl}${labour}${poverty}</div>`;
}

export function regionsView() {
  blockSeq = 0;
  const sorted = PROVINCES.slice().sort((a, b) => b.population - a.population);
  const total = PROVINCES.reduce((s, p) => s + p.population, 0);
  const tiles = chartBlock(
    "All 38 provinces of Indonesia by population size class, mid-2024",
    tileGrid(PROVINCES),
    provinceTable(sorted), PROVINCES_META.source, PROVINCES_META.year,
    `<p class="chart-note">Each tile is the same size so small provinces stay visible; colour shows the population size class. Use the ranked chart and table below for exact values.</p>`);
  const ranked = chartBlock(
    "Population of all 38 provinces, Indonesia, mid-2024 (million people, ranked)",
    barChart(sorted.map((p) => ({ label: p.name, value: Math.round(p.population / 100000) / 10 })), { format: (v) => fmtNum(v, 1), unit: "Million people", labelWidth: 190, rowHeight: 22 }),
    provinceTable(sorted), PROVINCES_META.source, PROVINCES_META.year);
  const options = sorted.map((p) => `<option value="${esc(p.name)}">${esc(p.name)}</option>`).join("");
  const tableRows = sorted.map((p) => `<tr data-name="${esc(p.name.toLowerCase())}" data-capital="${esc(p.capital.toLowerCase())}" data-pop="${p.population}"><td>${esc(p.name)}</td><td>${esc(p.capital)}</td><td>${esc(fmtNum(p.population / 1000000, 2))}</td><td>${esc(fmtNum((p.population / total) * 100, 2))}%</td></tr>`).join("");
  return `
  <section class="page-head"><p class="eyebrow">Regions</p><h1>38 provinces, from West Java’s 50 million to South Papua’s 0.5 million</h1>
  <p class="lede">More than half of Indonesians live on Java. Search the province table, sort it, compare any two provinces, or download the data as CSV.</p></section>
  ${tiles}
  ${ranked}
  <section class="chart-card">
    <h3 class="chart-title">Province table: population and share of the national total, Indonesia, mid-2024</h3>
    <div class="controls">
      <label class="control-label" for="prov-search">Search province or capital</label>
      <input id="prov-search" class="text-input" type="search" placeholder="e.g. Java or Surabaya" autocomplete="off">
      <button type="button" class="toggle-btn sort-btn" data-sort="population">Sort by population</button>
      <button type="button" class="toggle-btn sort-btn" data-sort="name">Sort by name</button>
      <button type="button" class="toggle-btn" id="prov-csv">Download CSV</button>
    </div>
    <p class="chart-note" id="prov-count" role="status">Showing all 38 provinces.</p>
    <div class="table-wrap always"><table class="data-table" id="prov-table"><caption>Population by province, Indonesia, mid-2024 (millions)</caption>
    <thead><tr><th scope="col">Province</th><th scope="col">Capital</th><th scope="col">Population (million)</th><th scope="col">Share of national total</th></tr></thead>
    <tbody>${tableRows}</tbody></table></div>
    ${sourceNote(PROVINCES_META.source, PROVINCES_META.year)}
  </section>
  <section class="chart-card">
    <h3 class="chart-title">Compare two provinces: population, Indonesia, mid-2024</h3>
    <div class="controls">
      <label class="control-label" for="cmp-a">First province</label>
      <select id="cmp-a" class="select-input">${options}</select>
      <label class="control-label" for="cmp-b">Second province</label>
      <select id="cmp-b" class="select-input">${options}</select>
    </div>
    <div id="compare-out" aria-live="polite"></div>
    ${sourceNote(PROVINCES_META.source, PROVINCES_META.year)}
  </section>`;
}

export function methodsView() {
  blockSeq = 0;
  const sources = SOURCE_LIST.map((s) => `<li><strong>${esc(s.name)}</strong> (${esc(s.year)}) — ${esc(s.detail)}</li>`).join("");
  return `
  <section class="page-head"><p class="eyebrow">Methods &amp; sources</p><h1>How to read this site</h1>
  <p class="lede">Every figure on this site comes from a public statistical source named under the chart or card that shows it, with its reference year. Nothing is estimated by this site itself except where a remainder or share is labelled as computed.</p></section>
  <section class="chart-card prose">
    <h3 class="chart-title">Reading the charts</h3>
    <ul>
      <li><strong>Chart titles</strong> state the measure, the geography (Indonesia, or its provinces) and the period covered.</li>
      <li><strong>Data table buttons</strong> under every chart reveal the exact numbers plotted, so values can be checked or reused.</li>
      <li><strong>Source notes</strong> name the publisher and reference year for each chart and KPI card.</li>
      <li><strong>Ranked bars</strong> are sorted from largest to smallest wherever ranking matters.</li>
      <li><strong>The tile grid</strong> gives every province an equal-size tile grouped by island; colour shows the population size class, and the ranked chart and table give exact values.</li>
      <li><strong>Shares of the national total</strong> in the province table are computed in the browser from the provincial populations shown.</li>
    </ul>
  </section>
  <section class="chart-card prose">
    <h3 class="chart-title">Definitions</h3>
    <dl>
      <dt>GDP (current US$)</dt><dd>Gross domestic product converted to US dollars at market exchange rates, not adjusted for inflation. Real GDP growth is measured at constant prices.</dd>
      <dt>Open unemployment rate</dt><dd>People without work who are available for and seeking work, as a share of the labour force (BPS National Labour Force Survey, August round).</dd>
      <dt>Poverty rate</dt><dd>Share of the population with monthly per-capita expenditure below the BPS national poverty line. The trend chart uses March rounds; the September 2024 rate was 8.57%.</dd>
      <dt>Inflation</dt><dd>December year-on-year change in the BPS Consumer Price Index.</dd>
      <dt>Life expectancy at birth</dt><dd>Average years a newborn would live if current mortality patterns stayed unchanged.</dd>
      <dt>Total fertility rate</dt><dd>Average number of children a woman would have over her lifetime at current age-specific birth rates.</dd>
      <dt>Urban share</dt><dd>Share of the population living in urban areas, World Bank series based on national definitions.</dd>
    </dl>
  </section>
  <section class="chart-card prose">
    <h3 class="chart-title">Sources</h3>
    <ul>${sources}</ul>
    <p>Provincial populations are BPS mid-2024 estimates from one consistent provincial table; their sum (281.6 million) differs slightly from the World Bank national estimate for 2024 (283.5 million) because the two series use different estimation bases. Sector shares are shares of GDP at current prices; the broad-sector remainder is net taxes on products. The rural share is the remainder after the urban share.</p>
  </section>
  <section class="chart-card prose">
    <h3 class="chart-title">Download the data</h3>
    <p>CSV files are generated in your browser from the same data shown on this site.</p>
    <div class="controls">
      <button type="button" class="toggle-btn" id="dl-provinces">Provinces CSV</button>
      <button type="button" class="toggle-btn" id="dl-series">National series CSV</button>
    </div>
  </section>`;
}

export function missingView() {
  return `<section class="page-head"><p class="eyebrow">Not found</p><h1>That page does not exist</h1>
  <p class="lede">The address you opened is not one of this site’s pages. Start from the overview instead.</p>
  <p><a class="toggle-btn link-btn" href="#/">Go to the overview</a></p></section>`;
}

export { GDP_PER_CAPITA_SERIES, POPULATION_SERIES, GDP_SERIES };
