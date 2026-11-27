// main.ts — one job title, written to <MAKEFUN_OUTPUT_DIR>/entry.txt.
// The title is a real job (professional mourners exist) given one very
// specific, very small twist: the funerals are for strangers' goldfish.
// A mourner is hired grief; a goldfish funeral is tiny, sincere, absurd.
// "Strangers'" makes it weirder still — he is paid to grieve a pet he
// never met, for people he does not know. Short, pictureable, lands fast.
// The file is written with no trailing newline, so its byte count is
// exactly the title's length and the gate sees one clean line.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TITLE =
  "Professional Mourner for Strangers' Goldfish Funerals";

const chars = [...TITLE].length;
if (chars < 1 || chars > 60) {
  throw new Error(`title must be 1-60 characters, got ${chars}`);
}
if (TITLE.trim() !== TITLE || TITLE.includes("\n")) {
  throw new Error("title must be a single line with no surrounding space");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), TITLE, "utf8");
