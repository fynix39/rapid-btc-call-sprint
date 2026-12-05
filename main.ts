// Rapid BTC Call Sprint — make.fun entry (program/v1).
// Writes one line calling where Bitcoin goes next, after the crash below $46,000.
//
// The call (138 chars, one line, one direction, specific levels + timeframe):
//   "Bitcoin holds $42,000 and grinds back to $48,000 this weekend — forced selling
//    is exhausted, and the $1B liquidation flush marked the low."
// Signal behind it: the $42,000 low printed 4 Dec 2026 after a >$1B liquidation
// flush (forced selling), price bounced to ~$45,250; $48,000 is the long-term
// holder cost basis. No two-way hedging: one direction, one weekend timeframe.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The call, built from its named parts so each piece of the reasoning is visible:
//   direction  — the $42,000 low holds (printed 4 Dec 2026, then bounced ~$45,250)
//   target     — a grind back to $48,000, the long-term holder cost basis
//   timeframe  — this weekend, checkable against the market
//   signal     — forced selling is exhausted; the ~$1B liquidation flush marked the low
// One direction, one clean sentence, no two-way hedging.
const DIRECTION = "Bitcoin holds $42,000";
const TARGET = "grinds back to $48,000 this weekend";
const SIGNAL =
  "forced selling is exhausted, and the $1B liquidation flush marked the low.";
const LINE = `${DIRECTION} and ${TARGET} — ${SIGNAL}`;

const OUT = "/output/entry.txt";

function fail(message: string): never {
  console.error(`gate: ${message}`);
  process.exit(1);
}

// Gate: the entry must be 1-160 UTF-8 characters, not only whitespace.
const chars = [...LINE].length;
if (chars < 1 || chars > 160) fail(`entry is ${chars} chars, must be 1-160`);
if (LINE.trim().length === 0) fail("entry is only whitespace");
if (LINE.includes("\n") || LINE.includes("\r")) fail("entry must be one line");

mkdirSync("/output", { recursive: true });
writeFileSync(OUT, LINE, "utf8");

// Read-back: what was written is exactly the line, byte for byte.
const back = readFileSync(OUT, "utf8");
if (back !== LINE) fail("read-back mismatch");
console.log(`wrote ${chars} chars to ${OUT}`);
