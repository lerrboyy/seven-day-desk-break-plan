import {
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { join } from "node:path";

// Seven-Day Desk-Break Plan — one routine a day, five minutes or less,
// no equipment. Each day names the exact moves, hold/repeat counts and
// the time of day to do them; the closing line states the safety rule.
const ENTRY_TEXT =
  "Day 1 — Neck & shoulders (10:30): chin tucks 5x5s, shoulder rolls 10 each " +
  "way, ear-to-shoulder stretch 20s/side. Day 2 — Eyes (11:00 + 15:00): " +
  "20-20-20 — every 20 min look 20ft away 20s; slow blinks 10x. Day 3 — " +
  "Posture (09:30): sit tall, shoulder-blade squeeze 10x5s, chest opener " +
  "hands clasped 30s. Day 4 — Wrists (14:00): wrist circles 10 each way, " +
  "prayer stretch 15s, finger spreads 10x. Day 5 — Lower back (16:00): " +
  "seated march 20, gentle seated twist 20s/side, stand + hip hinge 10. " +
  "Day 6 — Breathing (13:00): box breathing 4-4-4-4 x4 rounds, shoulders " +
  "drop on each exhale. Day 7 — Reset (10:30): pick your favourite move " +
  "from each day, one minute each. Stop if anything hurts; never bounce or " +
  "force a stretch.";

// Remove only the contents of the output directory. The directory itself
// is a mount point for the grader and must never be removed.
function clearOutputContents(dir: string): void {
  mkdirSync(dir, { recursive: true });
  for (const name of readdirSync(dir)) {
    rmSync(join(dir, name), { recursive: true, force: true });
  }
}

function main(): void {
  // The gate accepts UTF-8 text of 1 to 1000 characters, not only white
  // space. Refuse to write anything that would fail it instead of
  // silently producing an invalid entry.
  if (ENTRY_TEXT.trim().length === 0 || ENTRY_TEXT.length > 1000) {
    throw new Error(
      `entry text must be 1-1000 characters, got ${ENTRY_TEXT.length}`,
    );
  }
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  clearOutputContents(outDir);
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY_TEXT, "utf8");
  // Verify the write landed exactly as intended before exiting.
  if (readFileSync(outPath, "utf8") !== ENTRY_TEXT) {
    throw new Error("entry.txt does not match the expected plan text");
  }
}

main();
