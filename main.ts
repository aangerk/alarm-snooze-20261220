// The Funniest One-Line Text From Your Alarm Clock After the Fifth
// Snooze — writes the entry to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR/entry.txt when set, for local checks).
// Deterministic: no network, no randomness, no clock. Node stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Fifth snooze. Last night: '6:30, no excuses.' 45 minutes under the blanket voting the cold floor down 1-0; next ring, it comes with me.";

function selfCheck(text: string): void {
  const chars = [...text].length;
  // Gate: 1-139 characters; the trailing newline written below counts too.
  if (chars < 1 || chars + 1 > 139) throw new Error(`gate: ${chars} chars, need 1-138`);
  if (!text.trim()) throw new Error("gate: whitespace only");
  if (text.includes("\n")) throw new Error("gate: entry must be one line");

  // The joke's concrete details: fifth snooze, last night's 6:30 promise,
  // 45 minutes (five 9-minute snoozes) under the blanket, cold floor voted
  // down 1-0, and the clock's own threat for the next ring.
  if (5 * 9 !== 45) throw new Error("five 9-minute snoozes must make 45 minutes");
  const required = [
    "Fifth snooze.",
    "Last night: '6:30, no excuses.'",
    "45 minutes under the blanket",
    "voting the cold floor down 1-0;",
    "next ring, it comes with me.",
  ];
  for (const term of required) {
    if (!text.includes(term)) throw new Error(`missing required element: ${term}`);
  }
}

selfCheck(ENTRY);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
console.log(`wrote ${[...ENTRY].length} chars to ${join(outDir, "entry.txt")}`);
