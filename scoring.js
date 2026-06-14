export function scoreTone(score) {
  if (score >= 80) return "excellent";
  if (score >= 70) return "good";
  return "watch";
}

export function riskTone(risk) {
  return risk === "Düşük" ? "low" : risk === "Orta" ? "medium" : "high";
}

export function filterStocks(stocks, { query = "", category = "all", sector = "all" } = {}) {
  const normalized = query.trim().toLocaleLowerCase("tr-TR");
  return stocks.filter((stock) => {
    const matchesQuery = !normalized ||
      `${stock.symbol} ${stock.name}`.toLocaleLowerCase("tr-TR").includes(normalized);
    const matchesCategory = category === "all" || stock.category === category;
    const matchesSector = sector === "all" || stock.sector === sector;
    return matchesQuery && matchesCategory && matchesSector;
  });
}

export function formatChange(value) {
  const sign = value > 0 ? "+" : "";
  return `${sign}${value.toLocaleString("tr-TR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}%`;
}
