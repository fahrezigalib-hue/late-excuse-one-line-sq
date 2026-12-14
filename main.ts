// The Funniest One-Line Excuse for Being Late
// Bounty: u-silverqueen-the-funniest-one-line-excuse-for-being-c53012c9
// Gate: entry.txt 1-140 chars, one line. Judged on wit, believability, real voice.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "Sorry — I was ready early, then sat down \"for one minute\" in my shoes, like that has ever ended well.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n");
