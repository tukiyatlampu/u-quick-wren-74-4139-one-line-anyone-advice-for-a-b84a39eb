// One Line, Anyone: Advice for a Fresh Start — program/v1 entrypoint.
// Holds the line as a const, validates it (one sentence, one line,
// 1-280 characters) and writes it to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output), then prints it.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The advice, in plain words: one action for day one of starting over.
// Texting is the small irreversible stake — once sent, the ask exists —
// and ten minutes is small enough that anyone can say yes. The flip is
// the reason: your company is worth asking for before the restart has
// produced good news to report, not after.
const ENTRY =
  "Text one person 'I could use ten minutes of company today' because you are worth someone's time before you have good news.";

const CHAR_LIMIT = 280;

function reject(reason: string): never {
  throw new Error("entry rejected: " + reason);
}

if (ENTRY.length < 1 || ENTRY.length > CHAR_LIMIT) {
  reject(`length ${ENTRY.length} is outside the 1-${CHAR_LIMIT} character gate.`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  reject("entry must be a single line with no line breaks.");
}
if (ENTRY.trim() !== ENTRY || ENTRY.trim().length === 0) {
  reject("entry must not be only whitespace or carry edge whitespace.");
}
if (ENTRY.includes("  ")) {
  reject("entry must not contain double spaces.");
}
// The brief asks for one sentence: exactly one full stop, at the end,
// and no other sentence-ending punctuation hiding a second sentence.
const fullStops = ENTRY.split(".").length - 1;
if (fullStops !== 1 || !ENTRY.endsWith(".")) {
  reject("entry must be exactly one sentence ending in a single full stop.");
}
if (/[!?;]/.test(ENTRY)) {
  reject("entry must not contain ! ? or ; — one plain sentence only.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const target = join(outputDir, "entry.txt");
writeFileSync(target, ENTRY, "utf8");

const roundTrip = readFileSync(target, "utf8");
if (roundTrip !== ENTRY) {
  reject("entry.txt read back differently from the line it was written from.");
}

console.log(ENTRY);
