// funniest-doomsday-prediction-02 — v1, drafted fresh in this session
// New angle (different from v3's Pi Day, v2's calendar-pages, v1's leap-day):
// Valentine's Day, February 14 — the day for breakups. Gravity dumps the
// Earth, and the planet lets go of everything it was holding on to.
// Draft ending is plain: "lets go of everything" states the breakup but
// does not land a second image. A revision in this session will tighten it.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const prediction =
  "February 14, 2030 — gravity dumps the Earth on Valentine's Day, and the planet lets go of everything.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), prediction + "\n", "utf8");
console.log(`Wrote ${prediction.length} chars to ${join(outDir, "entry.txt")}`);
