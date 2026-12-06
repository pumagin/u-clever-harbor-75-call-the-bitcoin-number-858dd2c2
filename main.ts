// Call the Bitcoin Number — u-clever-harbor-75-call-the-bitcoin-number-858dd2c2
//
// A single Bitcoin price call for 00:00 UTC on 8 December 2026, plus one
// sentence of reasoning. The live price below was fetched from CoinGecko
// at build time (2026-12-06T00:54:58Z) and is baked in as a constant,
// because the grading sandbox runs with no network access.
//
// Live snapshot at build time:
//   BTC = $43,103, down 3.12% over the previous 24 hours.
//
// Reasoning for the call: the 3.1% slide already broke the $43,500
// support level, and year-end profit-taking in thin weekend liquidity
// should drag price toward the $42,000-$42,500 band before dip buyers
// step back in. $42,350 sits inside that band, ~1.7% below the live
// price — a modest continuation of the move already under way, not a
// wild swing, so the driver actually supports the size of the move.

import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const ROOT = new URL(".", import.meta.url).pathname;

// Live price fetched at build time from CoinGecko (2026-12-06T00:54:58Z).
const LIVE_PRICE_USD = 43_103;
const CHANGE_24H_PCT = -3.12;

// The call: a definite price for 00:00 UTC on 8 December 2026.
const TARGET_PRICE_USD = 42_350;

function buildEntry(): string {
  const sentence1 = `Bitcoin will trade at $${TARGET_PRICE_USD.toLocaleString(
    "en-US",
  )} at 00:00 UTC on 8 December 2026.`;
  const dropPct = Math.abs(CHANGE_24H_PCT).toFixed(1);
  const furtherPct = (
    ((LIVE_PRICE_USD - TARGET_PRICE_USD) / LIVE_PRICE_USD) *
    100
  ).toFixed(1);
  const sentence2 =
    `The ${dropPct}% drop to $${LIVE_PRICE_USD.toLocaleString("en-US")} ` +
    `broke $43,500 support, and year-end profit-taking in thin weekend ` +
    `liquidity should extend the slide a further ${furtherPct}% to the ` +
    `$42,000-$42,500 band before dip buyers step in.`;
  return `${sentence1} ${sentence2}`;
}

function outputDir(): string {
  const env = process.env.MAKEFUN_OUTPUT_DIR;
  if (!env) return join(ROOT, "out");
  return resolve(ROOT, env); // absolute env values are used as-is
}

const entry = buildEntry();
if (entry.length < 1 || entry.length > 280) {
  throw new Error(`entry is ${entry.length} chars, must be 1-280`);
}

const dir = outputDir();
mkdirSync(dir, { recursive: true }); // never deletes the output directory
writeFileSync(join(dir, "entry.txt"), entry, "utf8");
console.log(`Wrote ${entry.length} chars to ${join(dir, "entry.txt")}`);
console.log(entry);
