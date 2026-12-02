// Shrinks the images the site uses, in place, and moves the files the
// site does not use out of public/. Originals are copied to a backup
// folder outside the repository before anything is changed.
// Run after scripts/audit-images.mjs: node scripts/optimise-images.mjs
import sharp from "sharp";
import { cpSync, existsSync, mkdirSync, readFileSync, renameSync, statSync, writeFileSync } from "node:fs";
import path from "node:path";

const BACKUP = "D:/prog/stratix-public-original";
const MAX_WIDTH = 2200;
const { used, unused } = JSON.parse(readFileSync("scripts/image-audit.json", "utf8"));

if (!existsSync(BACKUP)) {
  console.log("backing up public/ ...");
  cpSync("public", BACKUP, { recursive: true });
}

let before = 0;
let after = 0;
let failed = 0;
for (const file of used) {
  const ext = path.extname(file).toLowerCase();
  const size = statSync(file).size;
  before += size;
  if (![".jpg", ".jpeg", ".png", ".webp"].includes(ext)) {
    after += size;
    continue;
  }
  try {
    const input = readFileSync(file);
    const image = sharp(input, { limitInputPixels: false }).rotate();
    const meta = await image.metadata();
    let pipe = meta.width > MAX_WIDTH ? image.resize({ width: MAX_WIDTH }) : image;
    if (ext === ".png") pipe = pipe.png({ compressionLevel: 9, palette: true, quality: 82, effort: 7 });
    else if (ext === ".webp") pipe = pipe.webp({ quality: 80 });
    else pipe = pipe.jpeg({ quality: 78, mozjpeg: true });
    const output = await pipe.toBuffer();
    // Keep the original when recompressing would not help.
    if (output.length < size * 0.95) {
      writeFileSync(file, output);
      after += output.length;
    } else {
      after += size;
    }
  } catch (err) {
    failed++;
    after += size;
    console.log("skipped", file, String(err.message).slice(0, 80));
  }
}

// Files the site never refers to leave the repository; they stay in the backup.
let moved = 0;
for (const file of unused) {
  if (!existsSync(file)) continue;
  const dest = path.join("D:/prog/stratix-public-unused", file.slice("public/".length));
  mkdirSync(path.dirname(dest), { recursive: true });
  renameSync(file, dest);
  moved++;
}

const mb = (n) => (n / 1048576).toFixed(0) + " MB";
console.log(`used images: ${mb(before)} -> ${mb(after)} (${failed} skipped)`);
console.log(`moved ${moved} unused files to D:/prog/stratix-public-unused`);
