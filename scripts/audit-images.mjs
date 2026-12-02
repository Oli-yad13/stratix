// Lists which files under public/ the site's code refers to.
// Run with: node scripts/audit-images.mjs
import { readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import path from "node:path";

const walk = (dir) =>
  readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    return e.isDirectory() ? walk(p) : [p];
  });

const source = walk("src")
  .filter((f) => /\.(tsx?|css|json|mjs)$/.test(f))
  .map((f) => readFileSync(f, "utf8"))
  .join("\n");

const files = walk("public").map((f) => f.split(path.sep).join("/"));
const used = [];
const unused = [];
for (const f of files) {
  const url = "/" + f.slice("public/".length);
  const encoded = url.split("/").map(encodeURIComponent).join("/");
  const spaced = url.replace(/ /g, "%20");
  if (source.includes(url) || source.includes(encoded) || source.includes(spaced)) used.push(f);
  else unused.push(f);
}

// Folders the code reaches through a built-up path, e.g. `/dir/${n}.jpg`.
const dynamic = new Set();
for (const m of source.matchAll(/[`"'](\/[^`"'$]*?)\$\{/g)) dynamic.add(m[1]);

const size = (list) => list.reduce((s, f) => s + statSync(f).size, 0);
const mb = (n) => (n / 1048576).toFixed(0) + " MB";
console.log(`used:   ${used.length} files, ${mb(size(used))}`);
console.log(`unused: ${unused.length} files, ${mb(size(unused))}`);
console.log("dynamic path prefixes:", [...dynamic]);
writeFileSync("scripts/image-audit.json", JSON.stringify({ used, unused }, null, 1));
