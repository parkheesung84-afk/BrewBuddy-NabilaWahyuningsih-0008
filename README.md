# BrewBuddy — UI Prototype

Prototipe antarmuka **BrewBuddy**, chatbot asisten rekomendasi menu & FAQ kopi untuk studi kasus
AI dalam Bisnis (Opsi A). Dibangun dengan karakter visual **"Kedai Kampus — Editorial Coffeehouse"**.

> **Disclaimer:** BrewBuddy adalah prototipe akademik, **bukan produk resmi Starbucks**.
> Seluruh menu, harga, kafein, alergen, FAQ, dan angka dashboard adalah **data dummy**.
> Tidak memakai logo, foto, atau aset resmi Starbucks.

## Menjalankan

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # build produksi
npm run start      # jalankan hasil build
```

> Di Windows bila PowerShell memblokir `npm.ps1`, gunakan `npm.cmd run dev` atau `npx.cmd ...`.

## Halaman

| Route | Isi |
|---|---|
| `/` | **Tampilan utama: halaman login pelanggan** (form Nama + No telepon, atau *Lanjut tanpa login*) sebelum masuk ke halaman menu/beranda |
| `/beranda` | **Beranda** (halaman menu utama): hero foto menu, sapaan dinamis, prompt cepat, menu populer, benefit, persona, cara kerja, FAQ, CTA — dapat diakses tanpa login |
| `/pelanggan` | **Login pelanggan via barcode (opsional)**: form **Nama** + **No telepon** (validasi 9–15 angka) + tombol **Lanjut tanpa login**. Identitas disimpan di localStorage, tercatat di sesi chat dan halaman Log & Evaluasi manajer. Jika sudah mengisi, tampil kartu "Lanjut ke BrewBuddy" / "Ganti identitas" |
| `/qr-pelanggan.html` | **Poster QR mandiri untuk pelanggan** (HTML statis di `public/`, tanpa header/footer/ffitur web): QR besar, langkah scan, unduh PNG, cetak |
| `/chat` | Chat simulasi (streaming teks, indikator mengetik, kartu rekomendasi, favorit, feedback, fallback, riwayat) |
| `/katalog` | Katalog 112 menu (46 minuman + 66 makanan, sesuai katalog starbucks.co.id): pencarian, kategori, filter harga & kafein, urutan, skeleton, empty state |
| `/preferensi` | Preferensi selera, kafein, susu, alergen, budget (localStorage) + **Rekomendasi untukmu** live + **Riwayat Rekomendasi** (tersimpan tiap tekan Simpan) |
| `/favorit` | Tab Favorit dan Riwayat Chat |
| `/qr` | Kartu QR menuju website (target jaringan lokal `NEXT_PUBLIC_SITE_URL`), unduh PNG, salin tautan, cetak |
| `/scan` | Scanner QR memakai kamera perangkat (getUserMedia + jsQR), izin kamera, status, auto-redirect ke BrewBuddy |
| `/admin/login` | Login panel admin: field **Nama** dan **Password** — `1122` = Store Leader, `2233` = Manajer |
| `/admin` | Dashboard admin (terlindungi; tanpa sesi diarahkan ke `/admin/login`): stat cards, grafik Recharts, tabel alternatif, skeleton, info sesi + tombol Keluar |
| `/admin/menu` | CRUD menu dummy (modal form, switch ketersediaan, konfirmasi hapus) |
| `/admin/faq` | CRUD FAQ dummy |
| `/admin/log-evaluasi` | Log percakapan + filter feedback, metrik evaluasi AI simulasi, kasus uji |

## Fitur utama

- **Desain & token:** palet brew-green, forest, cream, warm-white, gold, roast, mocha, matcha, caramel, berry
  sebagai CSS variables + `@theme inline` Tailwind v4 (`app/globals.css`).
- **Dark mode "Midnight Roast"** (`[data-theme="dark"]`), tersimpan di localStorage, default mengikuti `prefers-color-scheme`.
- **Bilingual ID/EN** via toggle bahasa di header (tersimpan di localStorage).
- **Tipografi:** Playfair Display (600–700) untuk display, Inter (400–700) untuk body/UI via `next/font/google`.
- **Motion:** framer-motion — uap kopi, stagger hero, scroll reveal, hover kartu, press button, heart pop,
  typing indicator, streaming teks, skeleton shimmer, transisi halaman, toast; menghormati `prefers-reduced-motion`.
- **Aksesibilitas:** kontras WCAG AA, skip link, fokus terlihat, label ARIA, `aria-live` pada chat, target sentuh ≥44px.
- **Data dummy terpusat:** `lib/mock-data.ts`; mesin jawaban simulasi: `lib/chat-engine.ts`
  (filter budget, alergen, kafein, kategori, tag rasa + pencocokan FAQ + fallback + penolakan luar topik).
- **Placeholder eksplisit:** gambar menu memakai gradien hangat + ikon (komentar `TODO` untuk foto asli),
  tautan legal/testimoni belum tersedia ditandai placeholder.

## QR, akses semua perangkat & kamera

- **Fitur pelanggan bebas diakses tanpa login:** Beranda, Chat, Katalog, Preferensi, dan Favorit terbuka untuk
  semua pengunjung. QR (di `/qr`, `/scan`, poster `/qr-pelanggan.html`, dan PNG statis) mengodekan
  `NEXT_PUBLIC_SITE_URL/pelanggan` (di `.env.local`, mis. `http://192.168.1.193:3000/pelanggan`). Scan dengan
  aplikasi Kamera HP → halaman **data pelanggan** terbuka; pelanggan dapat mengisi **Nama** dan **No telepon**
  (agar tercatat di log) atau menekan **Lanjut tanpa login** untuk langsung ke Beranda. Identitas disimpan di
  localStorage `brewbuddy:customer`, dibawa ke setiap sesi chat (`customerName`, `customerPhone`), dan tampil di
  **Log & Evaluasi** manajer (kolom Pelanggan & No telepon, badge "Sesi pelanggan", ringkasan Total log /
  Pelanggan tercatat / Feedback positif). Tamu tanpa identitas tetap bisa chat dan tercatat sebagai "Pengunjung".
- **Privasi riwayat chat per pengguna:** riwayat percakapan dan sesi aktif disimpan terpisah di localStorage
  berdasarkan nomor telepon pelanggan (`brewbuddy:user-<nomor>:sessions` / `:activeSession`); tamu memakai
  `brewbuddy:guest:*`. Saat berganti identitas, riwayat pengguna sebelumnya tidak dimuat dan tidak ditampilkan
  (termasuk di panel Riwayat Chat `/chat` dan tab Riwayat Chat `/favorit`). Data format lama `brewbuddy:sessions`
  dimigrasikan otomatis ke kunci pemilik masing-masing lalu dihapus.
- **Dashboard/panel admin wajib login:** semua route `/admin`, `/admin/menu`, `/admin/faq`, `/admin/log-evaluasi`
  dilindungi `AdminGuard` dan mengarahkan pengunjung tanpa sesi admin ke `/admin/login`.
- **QR terpisah untuk pelanggan:** poster mandiri tanpa fitur web di **`/qr-pelanggan.html`** (file statis
  `public/qr-pelanggan.html`) dengan QR siap scan, tombol **Unduh QR (PNG)**, dan **Cetak poster**. Berkas QR
  statis tersimpan di `public/qr/brewbuddy-qr.png` (1024px) dan dibuat ulang dengan `node scripts/generate-qr.mjs`
  (mengikuti `NEXT_PUBLIC_SITE_URL` di `.env.local`).
- **Server untuk semua perangkat:** jalankan `npm run start -- -p 3000 -H 0.0.0.0` (atau `npm run dev -- -H 0.0.0.0`).
  Di Windows, aturan inbound firewall bawaan **Node.js JavaScript Runtime** (Public, Allow, `C:\Program Files\nodejs\node.exe`)
  sudah mengizinkan port 3000 sehingga perangkat lain di jaringan yang sama bisa mengakses `http://<IP-LAN>:3000`.
  Jika IP LAN berubah, perbarui `.env.local` lalu `npm run build` ulang.
- **Kamera:** halaman `/scan` meminta izin kamera lewat `navigator.mediaDevices.getUserMedia` (browser akan
  menampilkan prompt **Izinkan/Allow**). Scanner kamera browser hanya berjalan di `localhost` atau HTTPS sesuai
  kebijakan browser; untuk scan dari HP gunakan aplikasi Kamera bawaan pada QR di halaman `/qr`.
  Izin kamera Windows (ConsentStore `webcam` untuk system, user, dan NonPackaged) sudah bernilai **Allow**
  dan perangkat kamera terdeteksi (`USB2.0 HD UVC WebCam`).
- **Hasil uji:** QR di halaman `/qr` ter-decode menjadi `http://192.168.1.193:3000/pelanggan`; scanner `/scan` diuji
  end-to-end dengan video QR sintetis dan berhasil mendeteksi kode lalu mengarahkan ke beranda BrewBuddy.

## Menu & foto (sumber: starbucks.co.id)

- **Varian menu** mengikuti katalog publik [starbucks.co.id](https://www.starbucks.co.id/) (diakses 22 Des 2026):
  46 minuman dari koleksi *espresso-beverages, brewed-coffee, blended-beverages, others* dan
  66 makanan unik dari koleksi *food* (total **112 item**). Nama, deskripsi resmi (EN), dan foto produk
  dipertahankan dari sumber; duplikat judul di koleksi food dirapikan.
- **Foto menu** diunduh dari CDN katalog ke `public/menu/` (109 file JPG, ~9 MB) dan ditampilkan di kartu
  katalog, beranda, dan kartu rekomendasi chat. Tiga item tanpa foto di sumber
  (Asian Dolce Latte, Chocolate Croissant, Almond Croissant) memakai placeholder gradien + ikon.
- **Nilai dummy:** harga, kadar kafein, kalori, alergen, tag rasa, dan kategori internal tetap **data dummy**
  (estimasi demo) karena situs sumber tidak mencantumkannya; label "Data dummy" dan disclaimer tetap berlaku.
- **Regenerasi data:** `node scripts/generate-menu-data.mjs` (dari `scripts/starbucks-menu-source.json`)
  lalu `node scripts/download-menu-images.mjs`.

## Login panel admin

- Halaman **`/admin/login`** berisi field **Nama** dan **Password** (boleh tampilkan/sembunyikan password).
- Password: **`1122`** → masuk sebagai **Store Leader**; **`2233`** → masuk sebagai **Manajer**; **`3344`** → masuk sebagai **Kasir**.
  Nama bebas diisi; role ditentukan dari password. Password lain ditolak dengan pesan jelas.
- Semua halaman panel (`/admin`, `/admin/menu`, `/admin/faq`, `/admin/log-evaluasi`) dilindungi
  `AdminGuard` (client-side): tanpa sesi diarahkan ke `/admin/login`. Sesi disimpan di localStorage
  `brewbuddy:adminSession`; sidebar menampilkan nama, role, dan tombol **Keluar**.
- **Kasir** langsung diarahkan ke `/admin/menu` setelah login; halaman admin lain (`/admin`, `/admin/faq`,
  `/admin/log-evaluasi`) otomatis dialihkan ke `/admin/menu`, dan navigasi sidebar hanya menampilkan Kelola Menu.
- Catatan: validasi masih di sisi klien (prototipe tanpa backend); autentikasi server dapat ditambahkan nanti.

### Hak akses per peran (pembeda dashboard)

| Fitur | Manajer (`2233`) | Store Leader (`1122`) | Kasir (`3344`) |
|---|---|---|---|
| Dashboard, Log & Evaluasi AI | ✅ | ✅ | ❌ (tidak dapat diakses) |
| Kelola Menu — lihat & cari | ✅ | ✅ | ✅ |
| Aktifkan / nonaktifkan ketersediaan menu (switch Tersedia/Kosong) | ✅ | ✅ | ✅ |
| Tambah / edit / hapus menu | ✅ | ❌ (tombol tambah & kolom aksi disembunyikan) | ❌ (tombol tambah & kolom aksi disembunyikan) |
| Tambah FAQ | ✅ | ✅ | ❌ (halaman FAQ tidak dapat diakses) |
| Edit & hapus FAQ | ✅ | ❌ (kolom aksi disembunyikan) | ❌ (halaman FAQ tidak dapat diakses) |
| Pintasan dashboard | Tambah Menu (`/admin/menu?new=1`), Kelola Menu, Kelola FAQ | Lihat Menu, Tambah FAQ (`/admin/faq?new=1`), Log & Evaluasi | — (langsung ke Kelola Menu) |

Dashboard menampilkan kartu **"Hak akses & aksi cepat"** berisi daftar izin (Diizinkan / Tidak diizinkan) sesuai peran
yang sedang masuk, sehingga kedua dashboard terlihat berbeda dan jelas.

## Database: Lakebase Postgres di Neon

- Proyek Neon: branch `production` (`neon.ts`, `.neon/` tidak di-commit). `neon deploy` menarik variabel
  `DATABASE_URL` (pooled), `DATABASE_URL_UNPOOLED` (direct), `NEON_BRANCH`, `NEON_BRANCH_ID`,
  `NEON_FUNCTION_HOST_SUFFIX` ke `.env.local`.
- **Driver:** `pg` (node-postgres) dengan connection pool (`lib/db.ts`) karena route handler Next.js berjalan
  di runtime Node.js. Kueri aplikasi memakai `DATABASE_URL` (pooled); DDL/seed memakai `DATABASE_URL_UNPOOLED`.
- **Skema & seed:** `npm run db:setup` (`scripts/db-setup.mjs`) membuat tabel `menu_items`, `customers`,
  `chat_sessions`, `chat_messages` dan mengisi 112 menu dari `lib/menu-items.ts`.
- **API route (Neon):**
  - `GET /api/health` — cek koneksi database + jumlah baris.
  - `GET /api/menu` — daftar menu dari tabel `menu_items` (`?q=` & `?limit=`).
  - `POST /api/customers` — upsert identitas pelanggan (Nama, No telepon) — dipakai form `/pelanggan`.
  - `POST /api/chat-logs` — menyimpan sesi, pesan, rekomendasi, dan feedback — dipanggil dari `/chat`.
  - `GET /api/logs` — log percakapan pelanggan untuk halaman admin Log & Evaluasi.
- Jika database gagal dihubungi, chat tetap tersimpan lokal dan halaman Log & Evaluasi menampilkan log lokal
  sebagai fallback.
- **Deploy Vercel:** environment variable Neon (`DATABASE_URL`, `DATABASE_URL_UNPOOLED`, `NEON_BRANCH`,
  `NEON_BRANCH_ID`, `NEON_FUNCTION_HOST_SUFFIX`) harus ada di Project Settings → Environment Variables untuk
  Production & Preview, lalu redeploy. Tanpa `DATABASE_URL`, API mengembalikan 500
  (`DATABASE_URL belum diset`) dan form pelanggan menampilkan "Gagal menyimpan data ke server".
  Skema tabel dibuat otomatis oleh `ensureSchema()` (`lib/schema.ts`) saat API pertama kali dipanggil.
  Cek kesehatan koneksi di `GET /api/health`.

## Struktur folder

```
app/
  layout.tsx            font, metadata, skrip tema, Providers
  template.tsx          transisi halaman
  globals.css           token warna terang/gelap, @theme Tailwind, utilities
  (site)/               halaman pelanggan + layout header/footer
  admin/                halaman admin + layout sidebar
components/             komponen UI, header/footer, chat, katalog, preferensi, admin, dll.
lib/                    i18n (ID/EN), mock-data, chat-engine, utils
DESIGN_BRIEF.md         kesepakatan arah desain sebelum coding
```

## Audit (agent-browser + axe-core, viewport 390 & 1440)

- Semua 11 route dapat dirender tanpa error console/runtime.
- Overflow horizontal 390px: 0px di seluruh route.
- Audit axe `wcag2a` + `wcag2aa`: 0 violation di beranda, chat, katalog, preferensi, favorit, dan seluruh halaman admin.
- Perbaikan yang dilakukan dari audit: struktur list "Cara kerja", akses keyboard pada strip saran chat,
  ARIA pada grid loading katalog, kontras teks di sidebar/footer/CTA pada mode gelap, badge "Data dummy" solid di atas gradien.

## Tahap berikutnya (belum termasuk UI ini)

Sesuai PRD: Prisma + SQLite (ERD bagian 9), seed 40-60 menu & 15-20 FAQ, endpoint chat dengan grounding LLM
+ validasi keluaran, penyimpanan log/evaluasi, serta deploy. Fitur login/register sengaja tidak ditampilkan:
pengguna langsung diarahkan ke BrewBuddy lewat scan QR. Saat ini CRUD, chat, dan evaluasi adalah simulasi
sisi klien dengan data dummy.
