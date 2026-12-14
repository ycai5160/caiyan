// Regenerate PingFang WOFF2s after new Chinese copy is added. Walks src/,
// collects every character used, and runs pyftsubset so the shipped WOFF2s
// contain only those glyphs. Requires Python + fonttools + brotli
// (`pip install fonttools brotli`).
//
// Source TTFs live in `fonts-src/` (gitignored, not shipped). Retrieve them
// from git history before 989dd65 or re-source from a PingFang distribution.

import { readdir, readFile, writeFile, stat, rm } from "node:fs/promises";
import { join, resolve } from "node:path";
import { spawnSync } from "node:child_process";

const ROOT = resolve(import.meta.dirname, "..");
const SRC_DIR = join(ROOT, "src");
const TTF_DIR = join(ROOT, "fonts-src");
const FONTS_DIR = join(ROOT, "public", "fonts");
const CHARS_FILE = join(FONTS_DIR, ".chars.txt");

const SOURCE_EXT = /\.(tsx?|css|md)$/;

// 1. Walk src/ and collect every unique character used in the codebase. ASCII
//    comes along for free (code tokens, English copy); CJK gets in via string
//    literals and JSX text.
async function walk(dir, out = []) {
  for (const name of await readdir(dir)) {
    const full = join(dir, name);
    const info = await stat(full);
    if (info.isDirectory()) await walk(full, out);
    else if (SOURCE_EXT.test(name)) out.push(full);
  }
  return out;
}

const files = await walk(SRC_DIR);
const chars = new Set();
// ASCII 0x20–0x7E baseline — safety net for strings that get built dynamically.
for (let c = 0x20; c <= 0x7e; c++) chars.add(String.fromCodePoint(c));

for (const f of files) {
  const content = await readFile(f, "utf8");
  for (const c of content) chars.add(c);
}

// Common CJK punctuation / typographic safety net.
for (const c of "·—–…‘’“”「」『』、。，！？：；（）《》〈〉【】") chars.add(c);

const charList = [...chars].sort().join("");
await writeFile(CHARS_FILE, charList, "utf8");
console.log(`Collected ${chars.size} unique characters from ${files.length} files.`);

// 2. Run pyftsubset per weight. Output WOFF2 next to the TTF; the TTFs can be
//    deleted by the caller once layout.tsx points at .woff2.
const WEIGHTS = [
  { name: "Regular", weight: 400 },
  { name: "Medium", weight: 500 },
  { name: "Bold", weight: 700 },
  { name: "Heavy", weight: 900 },
];

const PY = process.env.PYTHON ?? "py";

for (const { name } of WEIGHTS) {
  const input = join(TTF_DIR, `PingFang-${name}.ttf`);
  const output = join(FONTS_DIR, `PingFang-${name}.woff2`);
  const before = (await stat(input)).size;

  const args = [
    "-m",
    "fontTools.subset",
    input,
    `--text-file=${CHARS_FILE}`,
    `--output-file=${output}`,
    "--flavor=woff2",
    "--layout-features=*",
    "--no-hinting",
    "--desubroutinize",
  ];
  const result = spawnSync(PY, ["-3", ...args], { stdio: ["ignore", "inherit", "inherit"] });
  if (result.status !== 0) throw new Error(`pyftsubset failed for ${name}`);

  const after = (await stat(output)).size;
  const kb = (n) => (n / 1024).toFixed(1).padStart(6);
  console.log(`${name.padEnd(8)}  ${kb(before)}KB → ${kb(after)}KB`);
}

await rm(CHARS_FILE);
