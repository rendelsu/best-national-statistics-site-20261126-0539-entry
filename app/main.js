// Hash router and control wiring for Indonesia in Numbers.

import { homeView, peopleView, economyView, regionsView, methodsView, missingView } from "./views.js";
import { PROVINCES, POPULATION_SERIES, GDP_SERIES, GDP_PER_CAPITA_SERIES, GROWTH_SERIES, LABOUR_SERIES, POVERTY_SERIES, INFLATION_SERIES } from "./data.js";
import { lineChart, barChart, fmtNum } from "./charts.js";

const app = document.getElementById("app");

const ROUTES = {
  "": { title: "Indonesia in Numbers — Overview", view: homeView },
  "/": { title: "Indonesia in Numbers — Overview", view: homeView },
  "/people": { title: "People — Indonesia in Numbers", view: peopleView },
  "/economy": { title: "Economy — Indonesia in Numbers", view: economyView },
  "/regions": { title: "Regions — Indonesia in Numbers", view: regionsView },
  "/methods": { title: "Methods & sources — Indonesia in Numbers", view: methodsView },
};

function downloadCsv(filename, text) {
  const blob = new Blob([text], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

function provincesCsv() {
  const total = PROVINCES.reduce((s, p) => s + p.population, 0);
  const lines = ["province,capital,island_group,population_mid_2024,share_of_national_total_percent"];
  PROVINCES.slice().sort((a, b) => b.population - a.population).forEach((p) => {
    lines.push([p.name, p.capital, p.island, p.population, ((p.population / total) * 100).toFixed(2)].join(","));
  });
  return lines.join("\n") + "\n";
}

function seriesCsv() {
  const lines = ["series,unit,source,reference_year,year,value"];
  [POPULATION_SERIES, GDP_SERIES, GDP_PER_CAPITA_SERIES, GROWTH_SERIES, LABOUR_SERIES, POVERTY_SERIES, INFLATION_SERIES].forEach((s) => {
    s.points.forEach((p) => {
      lines.push([`"${s.label}"`, `"${s.unit}"`, `"${s.source}"`, s.year, p.x, p.y].join(","));
    });
  });
  return lines.join("\n") + "\n";
}

function wireTableToggles() {
  app.querySelectorAll(".table-toggle").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = document.getElementById(btn.getAttribute("data-target"));
      if (!target) return;
      const open = target.hidden;
      target.hidden = !open;
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      btn.textContent = open ? "Hide data table" : "Data table";
    });
  });
}

function wireMetricToggle() {
  const slot = document.getElementById("home-main-chart");
  if (!slot) return;
  const title = slot.closest(".chart-card").querySelector(".chart-title");
  const configs = {
    population: { series: POPULATION_SERIES, title: "Population of Indonesia, 2015–2024 (million people)", format: (v) => fmtNum(v, 0) },
    gdp: { series: GDP_SERIES, title: "Gross domestic product of Indonesia, 2019–2024 (current US$ billion)", format: (v) => fmtNum(v, 0) },
    "gdp-pc": { series: GDP_PER_CAPITA_SERIES, title: "GDP per capita of Indonesia, 2019–2024 (current US$ per person)", format: (v) => fmtNum(v, 0) },
  };
  app.querySelectorAll(".metric-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const cfg = configs[btn.getAttribute("data-metric")];
      if (!cfg) return;
      slot.innerHTML = lineChart(cfg.series, { format: cfg.format });
      if (title) title.textContent = cfg.title;
      app.querySelectorAll(".metric-btn").forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", active ? "true" : "false");
      });
    });
  });
}

function wireRegions() {
  const search = document.getElementById("prov-search");
  const table = document.getElementById("prov-table");
  if (!search || !table) return;
  const tbody = table.querySelector("tbody");
  const count = document.getElementById("prov-count");
  function applyFilter() {
    const q = search.value.trim().toLowerCase();
    let shown = 0;
    tbody.querySelectorAll("tr").forEach((row) => {
      const hit = q === "" || row.getAttribute("data-name").includes(q) || row.getAttribute("data-capital").includes(q);
      row.hidden = !hit;
      if (hit) shown += 1;
    });
    count.textContent = shown === 38 ? "Showing all 38 provinces." : `Showing ${shown} of 38 provinces.`;
  }
  search.addEventListener("input", applyFilter);
  app.querySelectorAll(".sort-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const rows = Array.from(tbody.querySelectorAll("tr"));
      if (btn.getAttribute("data-sort") === "name") {
        rows.sort((a, b) => a.getAttribute("data-name").localeCompare(b.getAttribute("data-name")));
      } else {
        rows.sort((a, b) => Number(b.getAttribute("data-pop")) - Number(a.getAttribute("data-pop")));
      }
      rows.forEach((r) => tbody.appendChild(r));
      applyFilter();
    });
  });
  const csvBtn = document.getElementById("prov-csv");
  if (csvBtn) csvBtn.addEventListener("click", () => downloadCsv("indonesia-provinces-2024.csv", provincesCsv()));

  const selA = document.getElementById("cmp-a");
  const selB = document.getElementById("cmp-b");
  const out = document.getElementById("compare-out");
  if (selA && selB && out) {
    selB.selectedIndex = Math.min(2, selB.options.length - 1);
    function renderCompare() {
      const a = PROVINCES.find((p) => p.name === selA.value);
      const b = PROVINCES.find((p) => p.name === selB.value);
      if (!a || !b) return;
      const items = [a, b].map((p) => ({ label: p.name, value: Math.round(p.population / 100000) / 10 }));
      const diff = Math.abs(a.population - b.population) / 1000000;
      const bigger = a.population === b.population ? null : (a.population > b.population ? a : b);
      const line = bigger
        ? `${bigger.name} has ${fmtNum(diff, 1)} million more people than ${bigger === a ? b.name : a.name}.`
        : `${a.name} and ${b.name} have the same population in this data.`;
      out.innerHTML = barChart(items, { format: (v) => fmtNum(v, 1), unit: "Million people", aria: `${a.name} ${fmtNum(a.population / 1000000, 1)} million people; ${b.name} ${fmtNum(b.population / 1000000, 1)} million people` }) + `<p class="compare-line">${line}</p>`;
    }
    selA.addEventListener("change", renderCompare);
    selB.addEventListener("change", renderCompare);
    renderCompare();
  }
}

function wireMethods() {
  const p = document.getElementById("dl-provinces");
  if (p) p.addEventListener("click", () => downloadCsv("indonesia-provinces-2024.csv", provincesCsv()));
  const s = document.getElementById("dl-series");
  if (s) s.addEventListener("click", () => downloadCsv("indonesia-national-series.csv", seriesCsv()));
}

function markNav(route) {
  document.querySelectorAll(".site-nav a").forEach((a) => {
    const href = a.getAttribute("href").replace(/^#/, "");
    const active = href === route || (route === "" && href === "/");
    a.classList.toggle("is-active", active);
    if (active) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
  });
}

function render() {
  window.__shotReady = false;
  const route = window.location.hash.replace(/^#/, "") || "/";
  const entry = ROUTES[route];
  document.title = entry ? entry.title : "Not found — Indonesia in Numbers";
  app.innerHTML = entry ? entry.view() : missingView();
  markNav(route);
  wireTableToggles();
  wireMetricToggle();
  wireRegions();
  wireMethods();
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener("hashchange", render);
render();
