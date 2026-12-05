// Gold or Bitcoin: One Line, One Year Out
// Writes a single line of plain text (<=140 chars) to <output>/entry.txt.
// Node 22, stdlib only. No network, no secrets, no input files.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Bitcoin: 21M cap, issuance halved — new demand meets no new supply, while gold miners dig more as prices rise. Volatility is the price.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
