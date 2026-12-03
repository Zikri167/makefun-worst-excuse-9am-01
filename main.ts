// Worst Excuse for Missing the 9AM Standup
// Writes one deadpan Slack sentence excusing a missed 9AM standup into
// entry.txt inside the output folder, after checking its length.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "I was on the call from 9:00 with my camera off, gave my update to a muted room, and only realised at 9:07 that I had joined yesterday's link.";

function assertFits(line: string): number {
  const count = [...line].length;
  if (line.trim().length === 0) {
    throw new Error("the excuse must not be blank");
  }
  if (line.includes("\n")) {
    throw new Error("the excuse must stay on a single line");
  }
  const terminators = [...line].filter((ch) => ch === "." || ch === "!" || ch === "?").length;
  if (terminators !== 1 || !line.endsWith(".")) {
    throw new Error("the excuse must be exactly one sentence ending with a period");
  }
  if (count > 280) {
    throw new Error(`the excuse has ${count} characters, over the 280 limit`);
  }
  return count;
}

function emit(line: string): void {
  const count = assertFits(line);
  const folder = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(folder, { recursive: true });
  const target = join(folder, "entry.txt");
  writeFileSync(target, line, "utf8");
  const bytes = Buffer.byteLength(line, "utf8");
  console.log(`entry.txt written: ${count} characters, ${bytes} bytes at ${target}`);
}

emit(EXCUSE);
