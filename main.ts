import { mkdirSync, writeFileSync } from "node:fs";

// One honest excuse: no traffic, no alarm clock, just social warm-up time
// that somehow still ended in lateness.
const excuse =
  "Sorry I'm late. I sat in the car outside for ten minutes rehearsing how to act normal, then walked in late and weird anyway.";

const outputDir = "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, `${excuse}\n`, "utf8");
