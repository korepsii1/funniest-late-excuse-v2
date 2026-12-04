// funniest-late-excuse-v2 — entry writer.
// Reads entry.txt next to this file, validates it (one line, one sentence,
// 1-199 chars), writes it to the output directory, and verifies the output
// is byte-identical to the source.
//
// Revisi: validasi kalimat diperketat — terminator harus tepat satu dan
// berada di akhir baris, jadi "Sorry I'm late — ..." dengan em dash di tengah
// tetap lolos sementara dua kalimat atau kalimat tanpa penutup ditolak.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

// Resolve paths from this file's own location, never from process.cwd().
const botDir =
  process.env.MAKEFUN_BOT_DIR ?? dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const entryPath = join(botDir, "entry.txt");
const raw = readFileSync(entryPath, "utf8");

// Validate: exactly one line of content (a single trailing newline is allowed)
// and exactly one sentence.
const text = raw.replace(/\n$/, "");
if (!text || text.trim().length === 0) throw new Error("entry.txt is empty");
if (text.includes("\n")) throw new Error("entry.txt must be a single line");
if (text.length < 1 || text.length > 199)
  throw new Error(`entry length ${text.length} outside 1-199 chars`);
const terminators = (text.match(/[.!?]/g) ?? []).length;
if (terminators !== 1 || !/[.!?]$/.test(text))
  throw new Error("entry must be exactly one sentence");

mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, raw, "utf8");

// Round-trip check: output must be byte-identical to entry.txt.
const back = readFileSync(outPath, "utf8");
if (back !== raw)
  throw new Error("round-trip mismatch: output differs from entry.txt");
console.log(`wrote ${outPath} (${text.length} chars, 1 sentence, 1 line)`);
