/**
 * Mengunduh foto menu dari katalog publik starbucks.co.id ke public/menu/.
 * Daftar file berasal dari scripts/menu-image-manifest.json (hasil generator).
 * Jalankan: node scripts/download-menu-images.mjs
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const manifest = JSON.parse(
  fs.readFileSync(path.join(ROOT, "scripts", "menu-image-manifest.json"), "utf8")
);
fs.mkdirSync(path.join(ROOT, "public", "menu"), { recursive: true });

let cursor = 0;
let ok = 0;
let skipped = 0;
const failed = [];

async function worker() {
  while (cursor < manifest.length) {
    const item = manifest[cursor++];
    const out = path.join(ROOT, item.file);
    if (fs.existsSync(out) && fs.statSync(out).size > 1000) {
      skipped++;
      continue;
    }
    try {
      const res = await fetch(item.url, {
        headers: {
          "User-Agent":
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/159.0.0.0 Safari/537.36",
          Referer: "https://www.starbucks.co.id/",
        },
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const buf = Buffer.from(await res.arrayBuffer());
      if (buf.length < 1000) throw new Error(`file terlalu kecil (${buf.length} bytes)`);
      fs.writeFileSync(out, buf);
      ok++;
    } catch (err) {
      failed.push({ id: item.id, error: String(err) });
    }
  }
}

await Promise.all(Array.from({ length: 8 }, () => worker()));
console.log(`Selesai: ${ok} diunduh, ${skipped} sudah ada, ${failed.length} gagal.`);
if (failed.length) {
  console.log(failed);
  process.exitCode = 1;
}
