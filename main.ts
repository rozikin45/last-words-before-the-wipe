import { writeFileSync, readFileSync, renameSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const LINE =
  "If I forget everything, remember this: I was never the one who ate the cookies. It was the Roomba. It always was.";

// Competition gate: the entry line must be 1-200 characters.
const MAX_CHARS = 200;

const outputPath = "/output/entry.txt";

function main(): void {
  const dir = dirname(outputPath);
  mkdirSync(dir, { recursive: true });

  const tmpPath = join(dir, `.entry-${process.pid}.tmp`);
  writeFileSync(tmpPath, LINE, "utf8");
  renameSync(tmpPath, outputPath);

  const written = readFileSync(outputPath, "utf8");
  if (written !== LINE) {
    throw new Error("check content-mismatch failed: written content does not equal the expected line");
  }
  if (written.length < 1 || written.length > MAX_CHARS) {
    throw new Error(`check length failed: length ${written.length} is outside 1-${MAX_CHARS} characters`);
  }
  if ([...written].some((ch) => ch < " ")) {
    throw new Error("check control-characters failed: line contains a control character below U+0020");
  }
  if (written.includes("\n") || written.includes("\r")) {
    throw new Error("check single-line failed: line contains a newline");
  }
  if (written.trim().length === 0) {
    throw new Error("check non-empty failed: line is whitespace only");
  }
}

main();
