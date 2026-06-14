import { stocks, methodology } from "./data.js";
import { filterStocks, formatChange, riskTone, scoreTone } from "./scoring.js";

const table = document.querySelector("#stock-table");
const emptyState = document.querySelector("#empty-state");
const search = document.querySelector("#stock-search");
const globalSearch = document.querySelector("#global-search");
const sectorFilter = document.querySelector("#sector-filter");
const categoryFilters = document.querySelector("#category-filters");
const showAllButton = document.querySelector("#show-all");
const dialog = document.querySelector("#stock-dialog");
const dialogContent = document.querySelector("#dialog-content");
let activeCategory = "all";
let expanded = false;

function renderSectors() {
  [...new Set(stocks.map((stock) => stock.sector))].sort((a, b) => a.localeCompare(b, "tr"))
    .forEach((sector) => sectorFilter.insertAdjacentHTML("beforeend", `<option value="${sector}">${sector}</option>`));
}

function scoreRing(score) {
  return `<span class="score-ring ${scoreTone(score)}" style="--score:${score}"><b>${score}</b></span>`;
}

function renderStocks() {
  const filtered = filterStocks(stocks, {
    query: search.value,
    category: activeCategory,
    sector: sectorFilter.value
  });
  const visible = expanded ? filtered : filtered.slice(0, 10);
  table.innerHTML = visible.map((stock, index) => `
    <tr data-symbol="${stock.symbol}" tabindex="0">
      <td class="rank">${index + 1}</td>
      <td><div class="company"><span class="symbol">${stock.symbol.slice(0, 2)}</span><div><strong>${stock.symbol}</strong><small>${stock.name}</small></div></div></td>
      <td>${scoreRing(stock.score)} <span class="category-label">${stock.category}</span></td>
      <td><div class="bar-score"><strong>${stock.valuation}</strong><span><i style="width:${stock.valuation}%"></i></span></div></td>
      <td><div class="bar-score blue"><strong>${stock.health}</strong><span><i style="width:${stock.health}%"></i></span></div></td>
      <td><div class="bar-score purple"><strong>${stock.trust}</strong><span><i style="width:${stock.trust}%"></i></span></div></td>
      <td><span class="risk-pill ${riskTone(stock.risk)}"><i></i>${stock.risk}</span></td>
      <td class="change ${stock.change >= 0 ? "up" : "down"}">${formatChange(stock.change)}</td>
      <td><button class="row-action" aria-label="${stock.symbol} detaylarını aç">›</button></td>
    </tr>
  `).join("");
  emptyState.hidden = filtered.length > 0;
  showAllButton.hidden = filtered.length <= 10;
  showAllButton.innerHTML = expanded ? `İlk 10 şirketi göster <span>↑</span>` : `Tüm ${filtered.length} şirketi göster <span>↓</span>`;
}

function openStock(symbol) {
  const stock = stocks.find((item) => item.symbol === symbol);
  if (!stock) return;
  dialogContent.innerHTML = `
    <p class="eyebrow green">GÜNLÜK ARAŞTIRMA NOTU</p>
    <div class="dialog-heading">
      <div class="dialog-symbol">${stock.symbol.slice(0, 2)}</div>
      <div><h2>${stock.symbol}</h2><p>${stock.name} · ${stock.sector}</p></div>
      ${scoreRing(stock.score)}
    </div>
    <div class="dialog-tagline"><span class="risk-pill ${riskTone(stock.risk)}"><i></i>${stock.risk} risk</span><b>${stock.category}</b></div>
    <section class="daily-note"><span>✦</span><div><h3>Bugünün değerlendirmesi</h3><p>${stock.note}</p></div></section>
    <div class="dialog-stats">
      <div><span>Düzeltilmiş PD/DD</span><strong>${stock.pd.toLocaleString("tr-TR")}</strong></div>
      <div><span>Net borç / FAVÖK</span><strong>${stock.debt.toLocaleString("tr-TR")}</strong></div>
      <div><span>Günlük değişim</span><strong class="${stock.change >= 0 ? "up" : "down"}">${formatChange(stock.change)}</strong></div>
    </div>
    <div class="thesis-grid">
      <section><h3><span class="check">✓</span> Tezi destekleyenler</h3><ul>${stock.positives.map((item) => `<li>${item}</li>`).join("")}</ul></section>
      <section><h3><span class="warning">!</span> İzlenecek riskler</h3><ul>${stock.risks.map((item) => `<li>${item}</li>`).join("")}</ul></section>
    </div>
    <div class="source-note"><span>◇</span><p><strong>Veri kaynağı notu</strong>Bu prototipteki veriler temsilidir. Üretim sürümünde her bulgu KAP, Borsa İstanbul ve SPK kaynağıyla zaman damgalı olarak gösterilecektir.</p></div>
  `;
  dialog.showModal();
}

function renderMethodology() {
  document.querySelector("#method-grid").innerHTML = methodology.map((item) => `
    <article style="--method-color:${item.color}">
      <span>${item.weight}%</span>
      <h3>${item.name}</h3>
      <p>${item.description}</p>
      <i><b style="width:${item.weight * 3.5}%"></b></i>
    </article>
  `).join("");
}

categoryFilters.addEventListener("click", (event) => {
  const button = event.target.closest(".filter");
  if (!button) return;
  categoryFilters.querySelector(".active").classList.remove("active");
  button.classList.add("active");
  activeCategory = button.dataset.filter;
  renderStocks();
});
search.addEventListener("input", renderStocks);
sectorFilter.addEventListener("change", renderStocks);
showAllButton.addEventListener("click", () => { expanded = !expanded; renderStocks(); });
table.addEventListener("click", (event) => {
  const row = event.target.closest("tr");
  if (row) openStock(row.dataset.symbol);
});
table.addEventListener("keydown", (event) => {
  if (event.key === "Enter") openStock(event.target.closest("tr")?.dataset.symbol);
});
document.querySelector("#dialog-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => { if (event.target === dialog) dialog.close(); });
document.querySelector("#method-button").addEventListener("click", () => document.querySelector("#methodology").scrollIntoView({ behavior:"smooth" }));
document.querySelector("#menu-toggle").addEventListener("click", () => document.querySelector("#sidebar").classList.toggle("open"));
globalSearch.addEventListener("input", () => {
  search.value = globalSearch.value;
  document.querySelector("#research").scrollIntoView({ behavior:"smooth" });
  renderStocks();
});
document.addEventListener("keydown", (event) => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    globalSearch.focus();
  }
});

renderSectors();
renderStocks();
renderMethodology();
