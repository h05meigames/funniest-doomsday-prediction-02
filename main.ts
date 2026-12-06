// funniest-doomsday-prediction-02 — v2, revised in this session
// New angle (different from v3's Pi Day, v2's calendar-pages, v1's leap-day):
// Valentine's Day, February 14 — the day for breakups. Gravity dumps the
// Earth, and the planet starts seeing other orbits.
// Revised in this session: draft ending was flat ("lets go of everything"
// states the breakup but lands no second image). Final line tightens it —
// "starts seeing other orbits" keeps the breakup image and aims the joke at
// the planet itself, so the day and the reason read as one idea.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const prediction =
  "February 14, 2030 — gravity dumps the Earth on Valentine's Day, and the whole planet starts seeing other orbits.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), prediction + "\n", "utf8");
console.log(`Wrote ${prediction.length} chars to ${join(outDir, "entry.txt")}`);
