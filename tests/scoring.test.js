import test from "node:test";
import assert from "node:assert/strict";
import { filterStocks, formatChange, riskTone, scoreTone } from "../scoring.js";

const sample = [
  { symbol: "AKSA", name: "Aksa Akrilik", category: "Güvenli değer", sector: "Kimya" },
  { symbol: "ARCLK", name: "Arçelik", category: "Araştırılmalı", sector: "Dayanıklı Tüketim" }
];

test("filters stocks with Turkish-aware company search", () => {
  assert.deepEqual(filterStocks(sample, { query: "arç" }), [sample[1]]);
});

test("combines category and sector filters", () => {
  assert.deepEqual(
    filterStocks(sample, { category: "Güvenli değer", sector: "Kimya" }),
    [sample[0]]
  );
  assert.deepEqual(
    filterStocks(sample, { category: "Güvenli değer", sector: "Dayanıklı Tüketim" }),
    []
  );
});

test("maps score and risk values to presentation tones", () => {
  assert.equal(scoreTone(82), "excellent");
  assert.equal(scoreTone(74), "good");
  assert.equal(scoreTone(68), "watch");
  assert.equal(riskTone("Düşük"), "low");
  assert.equal(riskTone("Orta"), "medium");
  assert.equal(riskTone("Yüksek"), "high");
});

test("formats daily change in Turkish locale", () => {
  assert.equal(formatChange(1.84), "+1,84%");
  assert.equal(formatChange(-0.42), "-0,42%");
});
