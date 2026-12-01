import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The one-line game pitch submitted to "Pitch a Game in One Line".
// It must stay a single sentence of 1-140 characters: the sealed scorer
// validates /output/entry.txt as UTF-8 text within that length.
const ENTRY =
  "FALSE TEETH: you are grandma's escaped dentures, crawling out of her water glass nightly to stealth-bite burglars she cheerfully waves in.";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");
const MAX_CHARS = 140;

function main(): void {
  // Count code points, not UTF-16 units, so the check matches a
  // character-based validator even if the pitch ever gains non-ASCII text.
  const charCount = [...ENTRY].length;
  if (charCount < 1 || charCount > MAX_CHARS) {
    throw new Error(
      `Entry must be 1-${MAX_CHARS} characters, got ${charCount}.`,
    );
  }
  if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
    throw new Error("Entry must be a single line with no line breaks.");
  }
  if (ENTRY !== ENTRY.trim()) {
    throw new Error("Entry must not have leading or trailing whitespace.");
  }

  mkdirSync(OUTPUT_DIR, { recursive: true });
  // No trailing newline: the file must contain exactly the pitch.
  writeFileSync(OUTPUT_FILE, ENTRY, { encoding: "utf8" });

  // Round-trip check: what landed on disk must be the pitch, byte for byte.
  const written = readFileSync(OUTPUT_FILE, { encoding: "utf8" });
  if (written !== ENTRY) {
    throw new Error("Verification failed: entry.txt does not match the pitch.");
  }

  console.log(`Wrote ${charCount} characters to ${OUTPUT_FILE}`);
}

main();
