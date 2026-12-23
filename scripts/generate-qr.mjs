/**
 * Membuat QR statis untuk pelanggan (terpisah dari aplikasi web):
 *   public/qr/brewbuddy-qr.png
 * QR mengarah ke NEXT_PUBLIC_SITE_URL/pelanggan (halaman data pelanggan: Nama & No telepon).
 * Dipakai oleh poster mandiri public/qr-pelanggan.html.
 *
 * Jalankan: node scripts/generate-qr.mjs
 */
import fs from "node:fs";
import path from "node:path";
import QRCode from "qrcode";

const ROOT = process.cwd();
const envPath = path.join(ROOT, ".env.local");
let base = "http://localhost:3000";
if (fs.existsSync(envPath)) {
  const env = fs.readFileSync(envPath, "utf8");
  const match = env.match(/^\s*NEXT_PUBLIC_SITE_URL\s*=\s*(.+?)\s*$/m);
  if (match) base = match[1].trim();
}
base = base.replace(/\/+$/, "");
const target = `${base}/pelanggan`;

const outDir = path.join(ROOT, "public", "qr");
fs.mkdirSync(outDir, { recursive: true });
const outFile = path.join(outDir, "brewbuddy-qr.png");

await QRCode.toFile(outFile, target, {
  width: 1024,
  margin: 2,
  errorCorrectionLevel: "M",
  color: { dark: "#1E3932", light: "#FFFDF9" },
});
console.log(`QR pelanggan dibuat: ${path.relative(ROOT, outFile)} -> ${target}`);
