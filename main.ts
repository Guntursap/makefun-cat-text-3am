import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "u awake? good. the bowl is half full which is empty. also i sat on ur chest so u wouldnt die. ur welcome. feed me";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
console.log(entry);
