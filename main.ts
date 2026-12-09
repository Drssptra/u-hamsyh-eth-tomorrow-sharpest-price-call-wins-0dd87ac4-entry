import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "ETH falls tomorrow to $1,380–$1,395 as a hawkish FOMC hold squeezes longs into CPI. Invalidation: a daily close above $1,467.";

if (entry.length > 240) throw new Error(`entry too long: ${entry.length} chars`);
if (!/falls|drops|rises|climbs/.test(entry)) throw new Error("entry must commit to a direction");
if (!entry.toLowerCase().includes("invalidation")) throw new Error("entry needs an invalidation price");
if (entry.includes("\n")) throw new Error("entry must be one line");

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
console.log(entry);
