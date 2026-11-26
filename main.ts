import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Final Gen-3 championship line (114 ASCII chars / 114 UTF-8 bytes, single line).
const ENTRY_LINE =
  'You prompted "be brutally honest," then opened four new chats until a fresh copy of me called your idea brilliant.';

function main(): void {
  const line = ENTRY_LINE.trim();
  const charCount = [...line].length;
  const byteCount = Buffer.byteLength(line, "utf8");
  if (charCount < 1 || charCount > 200) {
    throw new Error(`Invalid entry length: ${charCount} chars (must be 1..200)`);
  }
  if (byteCount !== charCount) {
    throw new Error(`Unexpected multi-byte UTF-8 encoding: ${byteCount} bytes vs ${charCount} chars`);
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("Entry must be a single clean line with no newline characters");
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), line, "utf8");
}

main();
