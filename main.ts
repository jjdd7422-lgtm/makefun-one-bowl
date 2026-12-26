// Deterministic entry: writes the one-line recipe to /output/entry.txt.
// No network, no dependencies; Node 22 standard library only.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const fallback: string =
  "5-minute 40g-protein bowl: microwave 80g edamame 2 min, toss in one bowl with a 145g can of tuna, 2 tbsp Greek yogurt, sriracha, lemon, cucumber & sesame\u2014creamy, spicy, crunchy.";

let text: string = fallback;
try {
  text = readFileSync(new URL("./entry.txt", import.meta.url), "utf8");
} catch {
  text = fallback;
}

// The entry is a single line: if entry.txt ever carries extra lines or a
// trailing newline, keep only its first non-empty line, trimmed.
const line: string =
  text
    .split(/\r?\n/)
    .map((part) => part.trim())
    .find((part) => part.length > 0) ?? fallback;

const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), `${line}\n`, "utf8");
