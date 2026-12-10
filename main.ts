// Entry for make.fun's "The Funniest One-Line Excuse for Being Late" bounty.
// The excuse itself lives in entry.txt; this program validates it against
// the bounty gate (exactly one line, 1-120 characters) and copies it to
// /output/entry.txt, where the judge reads it.
//
// The line: the GPS reroutes the driver through a medieval reenactment and
// the lateness comes from losing a joust to a knight named Gary — a premise
// nobody else is likely to pair (GPS + jousting + a mundanely named knight),
// no generic traffic, alarm, snooze or "the dog ate it" phrasing. The joke
// lands in one breath: the lateness was not an accident, it was a defeat
// in single combat against Gary. The em dash is one character; the gate
// counts characters, not bytes, so the 109-character line sits inside the
// 120-character cap. The output file holds the line with no trailing
// newline, so what the judge reads is exactly one line of 109 characters.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const line = readFileSync(new URL("./entry.txt", import.meta.url), "utf8").trim();

// The gate rejects whitespace-only text, so catch that explicitly instead
// of letting an empty line through as a "valid" 0-character entry.
if (line.length === 0) {
  throw new Error("entry.txt is empty or whitespace only");
}
if (line.length > 120) {
  throw new Error(`entry must be at most 120 characters, got ${line.length}`);
}
if (line.includes("\n")) {
  throw new Error("entry must be a single line");
}
console.log(`Entry validated: ${line.length} chars, single line.`);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
console.log(`Wrote /output/entry.txt (${line.length} chars): ${line}`);
