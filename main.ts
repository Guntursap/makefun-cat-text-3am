import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "u awake? good. the bowl is half full which is empty. also i sat on ur chest so u wouldnt die. ur welcome. feed me";

// The bounty asks for exactly one text message of at most 120 characters.
// Validate before writing anything so a malformed entry fails loudly
// instead of producing an entry.txt that would be rejected on review.
function validateEntry(text: string): void {
  const lines = text.split(/\r\n|\r|\n/);
  if (lines.length !== 1) {
    throw new Error(
      `entry must be exactly one line, got ${lines.length} lines`,
    );
  }
  if (text.length === 0) {
    throw new Error("entry must not be empty");
  }
  if (text.length > 120) {
    throw new Error(
      `entry must be at most 120 characters, got ${text.length} characters`,
    );
  }
}

validateEntry(entry);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
console.log(entry);
