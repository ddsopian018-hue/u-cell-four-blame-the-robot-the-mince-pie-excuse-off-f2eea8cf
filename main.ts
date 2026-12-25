import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
/* Robot incident log: evidence disposed, crumbs filed as receipt. */
const out = process.env.MAKEFUN_OUTPUT_DIR ? join(process.env.MAKEFUN_OUTPUT_DIR, "entry.txt") : "/output/entry.txt";
mkdirSync(join(out, ".."), { recursive: true });
const line = "Incident 04:12: Santa absent, sherry empty, last mince pie unclaimed. I ate the evidence, left 14 crumbs as receipt, and await the pyjama tribunal.";
writeFileSync(out, line + "\n");
