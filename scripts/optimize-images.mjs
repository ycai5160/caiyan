import { readdir, stat } from "node:fs/promises";
import { join, parse } from "node:path";
import sharp from "sharp";

const targets = [
  { dir: "public/thumbnails", width: 1200, quality: 82 },
  { dir: "public/subflow", width: 1000, quality: 82, match: /^subflow-preview-\d+\.png$/i },
];

for (const { dir, width, quality, match } of targets) {
  const entries = await readdir(dir);
  for (const name of entries) {
    if (!/\.png$/i.test(name)) continue;
    if (match && !match.test(name)) continue;
    const src = join(dir, name);
    const dst = join(dir, `${parse(name).name}.webp`);
    const before = (await stat(src)).size;
    await sharp(src).resize({ width, withoutEnlargement: true }).webp({ quality }).toFile(dst);
    const after = (await stat(dst)).size;
    const kb = (n) => (n / 1024).toFixed(0).padStart(5);
    console.log(`${name}  ${kb(before)}KB → ${kb(after)}KB  ${dst}`);
  }
}
