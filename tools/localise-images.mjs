// Copies every photo the site still loads from Wix into assets/img/ and
// rewrites the HTML to use the local copies, so the site no longer depends
// on the old Wix account.
//
//   node tools/localise-images.mjs
//
// Safe to run more than once: files already downloaded are skipped.

import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const outDir = join(root, "assets", "img");
mkdirSync(outDir, { recursive: true });

const pages = readdirSync(root).filter(f => f.endsWith(".html"));
const re = /https:\/\/static\.wixstatic\.com\/media\/(73eb50_[a-f0-9]+)[^"'\s)]*/g;
const urls = new Map(); // url -> local path

for (const page of pages) {
  for (const m of readFileSync(join(root, page), "utf8").matchAll(re)) {
    const url = m[0];
    if (urls.has(url)) continue;
    const id = m[1].replace("73eb50_", "").slice(0, 12);
    const size = (url.match(/w_(\d+)/) || [, "full"])[1];
    const name = (url.split("/").pop().replace(/\.(jpe?g|png)$/i, "") || "photo").replace(/[^a-z0-9-]/gi, "-");
    urls.set(url, `assets/img/${name}-${id}-${size}.jpg`);
  }
}

console.log(`Found ${urls.size} image URLs across ${pages.length} pages.`);
let n = 0;
for (const [url, local] of urls) {
  const file = join(root, local);
  if (!existsSync(file)) {
    // Ask for plain JPEG so the saved file matches its .jpg name
    const res = await fetch(url.replace(",enc_auto", ""), { headers: { Accept: "image/jpeg" } });
    if (!res.ok) { console.warn(`  ! ${res.status} ${url}`); urls.delete(url); continue; }
    writeFileSync(file, Buffer.from(await res.arrayBuffer()));
    n++;
  }
}
console.log(`Downloaded ${n} new files into assets/img/.`);

for (const page of pages) {
  const path = join(root, page);
  // Social-share previews (og:image) must stay absolute URLs, so leave those lines alone
  const html = readFileSync(path, "utf8").split("\n").map(line => {
    if (line.includes('property="og:image"')) return line;
    for (const [url, local] of urls) line = line.split(url).join(local);
    return line;
  }).join("\n");
  writeFileSync(path, html);
}
console.log("Rewrote image links in: " + pages.join(", "));
