// Makes the smaller copies of the site's photographs that lib/image-loader.ts hands out:
// public/img/<width>/<same path as under public/>, for every WebP in public/gallery and public/assets.
// Runs before every build (package.json), so Vercel's Image Optimization is never used and the copies
// stay out of git. A copy newer than its original is kept, so a second run only does new photographs.
import path from "path";
import { promises as fs } from "fs";
import sharp from "sharp";

// keep in step with lib/image-loader.ts
const WIDTHS = [400, 800, 1200, 1800];
const PUBLIC = path.join(process.cwd(), "public");
const OUT = path.join(PUBLIC, "img");
const SOURCES = ["gallery", "assets"];

const walk = async (dir) => {
  const entries = await fs.readdir(dir, { withFileTypes: true }).catch(() => []);
  const files = await Promise.all(
    entries.map((e) => (e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)])),
  );
  return files.flat();
};

const fresh = async (src, dest) => {
  const [a, b] = await Promise.all([fs.stat(src), fs.stat(dest).catch(() => null)]);
  return b !== null && b.mtimeMs >= a.mtimeMs;
};

const resize = async (file) => {
  const rel = path.relative(PUBLIC, file);
  let made = 0;
  for (const w of WIDTHS) {
    const dest = path.join(OUT, String(w), rel);
    if (await fresh(file, dest)) continue;
    await fs.mkdir(path.dirname(dest), { recursive: true });
    await sharp(file).rotate().resize({ width: w, height: w, fit: "inside", withoutEnlargement: true }).webp({ quality: 80 }).toFile(dest);
    made++;
  }
  return made;
};

const files = (await Promise.all(SOURCES.map((s) => walk(path.join(PUBLIC, s))))).flat().filter((f) => /\.webp$/i.test(f));
const queue = [...files];
let made = 0;
await Promise.all(
  Array.from({ length: 4 }, async () => {
    while (queue.length) {
      const n = await resize(queue.shift());
      made += n;
    }
  }),
);
console.log(`resize-images: ${files.length} photographs, ${made} copies made`);
