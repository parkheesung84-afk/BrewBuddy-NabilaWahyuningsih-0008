# DESIGN BRIEF — BrewBuddy

> Dokumen ini adalah kesepakatan arah desain **sebelum coding**. Disusun dari PRD
> *BrewBuddy — Chatbot Asisten Rekomendasi Menu dan FAQ Pelanggan Starbucks Berbasis LLM*
> (UAS AI dalam Bisnis, Opsi A) dan peninjauan langsung [starbucks.co.id](https://www.starbucks.co.id/)
> pada 22 Desember 2026, dengan panduan skill **ui-ux-pro-max**.

---

## 1. Ringkasan Produk

| Item | Keterangan |
|---|---|
| Nama | **BrewBuddy** |
| Jenis | Aplikasi web responsif berisi chatbot asisten menu & FAQ berbasis LLM |
| Status | **Prototipe akademik** — bukan produk resmi Starbucks |
| Data | **Semua menu, harga, dan FAQ adalah data dummy** dan wajib diberi label |
| Role | Pelanggan dan Admin |
| Tujuan | Mempercepat keputusan memilih menu, mengurangi pertanyaan repetitif ke kasir, meningkatkan kepuasan & peluang upsell, memberi admin wawasan dari log percakapan |

### Target pengunjung & kebutuhan mereka

| Segmen | Situasi | Kebutuhan utama di UI |
|---|---|---|
| **Mahasiswa** | Ngopi sambil belajar, uang bulanan terbatas, kadang tidak mau kafein tinggi | Filter budget, chip "manis / tanpa kopi / rendah kafein", favorit cepat, tampilan mobile-first |
| **Pekerja kantoran** | Jam sibuk, ingin cepat, butuh kafein untuk fokus | Prompt cepat, chat ringkas, riwayat tersimpan, rekomendasi 1–3 menu dengan alasan & harga |
| **Masyarakat umum** | Baru pertama datang, bertanya alergen, jam buka, loyalitas, cara pesan | FAQ yang jelas, peringatan alergen menonjol, bahasa hangat dan tidak teknis |

### Prinsip isi

1. **Jangan mengarang data.** Harga, menu, alergen, kafein, dan FAQ di prototipe adalah dummy dan selalu berlabel **"Data dummy"**.
2. **Tidak memakai logo, foto, atau aset resmi Starbucks.** Wordmark "BrewBuddy" dibuat sendiri: ikon cangkir garis minimal + Playfair Display.
3. **Placeholder eksplisit.** Materi yang belum tersedia (foto menu, testimoni, tautan legal) memakai placeholder dan komentar `TODO`.
4. **Bilingual ID/EN.** Salinan copy dapat diubah antara Bahasa Indonesia (default) dan English lewat toggle bahasa.
5. **Bahasa hangat, ringkas, manusiawi** — seperti barista ramah, bukan pengumuman korporat.

---

## 2. Tinjauan Referensi: starbucks.co.id

**Yang terlihat di website sumber (terverifikasi via browser, 22 Des 2026):**

- Header putih bersih: logo di kiri, navigasi uppercase (`COFFEE`, `MENU`, `RESPONSIBILITY`, `STARBUCKS REWARDS`, `DEWATA`), dan tautan **"Find the nearest Starbucks"** di kanan.
- Hero kampanye *full-bleed* dengan headline serif besar ("Wrapped in Joy.") dan fotografi produk musiman.
- Strip hijau sosial (Facebook, Instagram, TikTok, X) memisahkan hero dan footer.
- Footer hijau tua multi-kolom: **ABOUT US**, **CUSTOMER SERVICE**, **CERTIFICATION** (SGS, Halal), plus *Privacy Statement*, *Terms of use*, *Site Map*.
- Halaman FAQ & konten lain berada di balik navigasi; beranda berfungsi sebagai etalase kampanye.

**Yang diadopsi (bahasa visual, bukan aset):**

- Palet hijau tua–krem–emas yang memberi kesan coffeehouse premium dan hangat.
- Headline serif besar (Playfair Display) sebagai jangkar emosional.
- Header bersih dengan navigasi ringkas dan satu CTA menonjol.
- Footer hijau gelap multi-kolom yang terasa mapan.
- Struktur "campaign hero → benefit → CTA" yang mudah dipahami.

**Yang tidak diadopsi:**

- Logo, wordmark, ikon Starbucks, foto produk resmi, klaim sertifikasi, dan tautan/navigasi resmi yang dapat disalahartikan sebagai situs resmi.
- Struktur e-commerce/keranjang — BrewBuddy adalah asisten percakapan, bukan toko.

---

## 3. Arah Desain: "Kedai Kampus — Editorial Coffeehouse"

**Konsep:** sudut kedai kopi favorit di dekat kampus yang tenang dan hangat — kertas krem, tinta hijau hutan, aksen emas tipis, dan catatan tempel di papan pengumuman. Mewakili karakter kopi ala Starbucks tanpa menjiplak, sekaligus terasa muda, ramah mahasiswa, dan tetap rapi untuk pekerja kantoran.

**Kata kunci:** hangat · editorial · edukatif · ramah · tenang · sedikit playful di mikro-interaksi.

**Ciri pembeda dari template generik:**

- **Kartu "nota kertas"**: kartu menu/rekomendasi bergaya kertas hangat dengan garis emas 1px, sudut 16–24px, dan bayangan coklat lembut.
- **Pita "Data dummy"** bergaya stempel/stiker di setiap blok data.
- **Ornamen garis kopi**: lengkung ring cangkir, garis emas putus-putus, dan *grain* halus di hero.
- **Papan pengumuman kampus** untuk FAQ dan tips (headline serif + label kecil uppercase).
- **Persona cards** untuk mahasiswa / pekerja kantoran / sebelum antre — bukan testimoni palsu.

**Kepribadian copy:** "Ngobrol dulu, baru pesan." · "Ceritakan maumu, biar kami carikan." · "Bingung? Itu tugas kami."

---

## 4. Struktur Halaman (Information Architecture)

### 4.1 Peta halaman (sesuai PRD bagian 10)

| # | Route | Role | Isi utama |
|---|---|---|---|
| 1 | `/masuk`, `/daftar` | Semua | Form login/register, ilustrasi samping, kredensial demo |
| 2 | `/` | Pelanggan | Sapaan dinamis, hero + CTA, menu populer, benefit, cara kerja, FAQ singkat |
| 3 | `/chat` | Pelanggan | Area chat, kartu rekomendasi, feedback, saran prompt, fallback, disclaimer |
| 4 | `/preferensi` | Pelanggan | Form selera, kafein, susu, alergi, budget |
| 5 | `/katalog` | Pelanggan | Grid kartu menu, filter kategori/harga/kafein, pencarian, favorit, skeleton & empty state |
| 6 | `/favorit` | Pelanggan | Tab Favorit dan Riwayat Chat |
| 7 | `/admin` | Admin | Dashboard: stat cards, grafik pertanyaan terpopuler, menu sering direkomendasikan, rasio feedback |
| 8 | `/admin/menu` | Admin | Tabel + form CRUD menu (modal/drawer) |
| 9 | `/admin/faq` | Admin | Tabel + form CRUD FAQ |
| 10 | `/admin/log-evaluasi` | Admin | Log percakapan, filter feedback negatif, ringkasan & tombol jalankan evaluasi AI |

### 4.2 Beranda — urutan section

1. **Demo bar** — pita forest, teks emas kecil: "Prototipe akademik · Semua menu & FAQ adalah data dummy".
2. **Header sticky** — wordmark BrewBuddy (ikon cangkir + Playfair), nav: Beranda, Chat, Katalog, Preferensi, Favorit; kanan: toggle ID/EN, toggle terang/gelap, tombol **Masuk**. Mobile: menu drawer.
3. **Hero editorial 2 kolom**
   - Kiri: overline "Asisten menu & FAQ", H1 `clamp(2.5rem, 6vw, 4.5rem)` — *"Bingung mau ngopi apa? Tanya BrewBuddy aja."* — sapaan dinamis sesuai waktu ("Selamat pagi, mau kopi apa hari ini?"), paragraf singkat, CTA utama **Mulai Chat** + sekunder **Jelajahi Katalog**, deretan chip prompt cepat (klik → `/chat?q=...`).
   - Kanan: ilustrasi SVG cangkir BrewBuddy dengan **animasi uap naik pelan**, kartu catatan kecil berisi contoh rekomendasi dummy, latar *noise/grain* halus dan lengkung emas.
4. **Benefit bento (4 kartu)** — Rekomendasi sesuai selera & budget · FAQ alergen, jam buka, loyalitas · Preferensi & favorit tersimpan · Fallback ramah saat AI sibuk.
5. **Menu Populer (dummy)** — 6 kartu menu (grid 1/2/3 kolom) dengan placeholder gradien hangat + ikon cangkir, badge tag rasa, harga `tabular-nums` format `Rp55.000`, tombol favorit hati "pop", label "Data dummy"; tautan "Lihat semua menu".
6. **Untuk siapa** — 3 kartu persona (Mahasiswa, Pekerja Kantoran, Sebelum Antre) berisi skenario, bukan data/testimoni palsu.
7. **Cara kerja (3 langkah)** — Tulis kebutuhan → BrewBuddy menyaring database menu → Simpan favorit atau tunjukkan ke kasir.
8. **Pertanyaan cepat (FAQ accordion)** — 4 pertanyaan dummy + tautan "Tanya BrewBuddy".
9. **Pita CTA penutup** — latar forest, headline serif, tombol emas/hijau "Mulai Chat".
10. **Footer forest multi-kolom** — BrewBuddy (navigasi pelanggan) · Untuk Admin · Bantuan & Legal (placeholder) · Disclaimer dummy + "bukan produk resmi Starbucks"; baris bawah © 2026 BrewBuddy.

### 4.3 Halaman Chat — tata letak

- **Desktop ≥1024px:** sidebar kiri 280px (tombol "Percakapan Baru", daftar riwayat, ringkasan preferensi aktif) + area chat utama + komposer menempel bawah.
- **Mobile:** area chat penuh; riwayat lewat drawer; tombol kembali ke beranda.
- **Isi area chat:** bubble pengguna kanan (forest/brew-green), bubble bot kiri (warm-white) dengan avatar ikon cangkir; **typing indicator 3 titik memantul**; teks jawaban *streaming* (jika memungkinkan); **kartu rekomendasi** muncul berurutan (1–3 kartu) berisi nama, harga, alasan singkat, badge kafein/alergen, tombol favorit, dan aksen "Tunjukkan ke kasir"; tombol **jempol atas/bawah** di bawah jawaban bot; **chip saran pertanyaan**; state **fallback** saat LLM gagal (pesan ramah + pencarian menu biasa); banner disclaimer "Data dummy — konfirmasi alergen ke staf gerai".
- **Aksesibilitas:** `aria-live="polite"` untuk pesan masuk, fokus tetap di komposer setelah kirim, `aria-label` pada tombol ikon, tinggi target sentuh ≥44px.

### 4.4 Katalog, Preferensi, Favorit

- **Katalog:** header kecil + pencarian; baris chip kategori (Semua, Kopi, Non-Kopi, Frappuccino, Makanan); filter harga (rentang) & kafein (rendah/sedang/tinggi) — di mobile menjadi bottom sheet; grid `MenuCard`; **skeleton shimmer** saat memuat awal; **empty state** ramah (ilustrasi cangkir + "Belum ada menu yang cocok. Coba longgarkan filter, yuk."); hasil diffabel "Data dummy".
- **Preferensi:** kartu form bertahap: Selera (manis/pahit/segar) · Level kafein · Jenis susu · Alergi (multi-pilih) · Budget maksimum (slider + input `Rp`); simpan → toast "Preferensi tersimpan".
- **Favorit:** tab "Favorit" dan "Riwayat Chat"; empty state hangat untuk keduanya ("Belum ada favorit. Ketuk hati pada menu yang kamu suka.").

### 4.5 Admin

- **Shell admin:** sidebar forest (Dashboard, Kelola Menu, Kelola FAQ, Log & Evaluasi) + topbar dengan toggle tema/bahasa dan tombol kembali ke situs.
- **Dashboard:** 4 `StatCard` (Jumlah Percakapan, Pertanyaan Terpopuler, Menu Sering Direkomendasikan, Rasio Feedback Positif) + grafik batang/donat dengan palet yang aman buta warna dan tabel pendamping; skeleton saat memuat; label data dummy/demo.
- **Kelola Menu / FAQ:** tabel responsif (mobile → kartu), aksi Tambah/Edit/Hapus dengan modal/drawer + konfirmasi hapus, validasi inline, toast sukses/gagal.
- **Log & Evaluasi:** tabel log + filter "Feedback negatif", ringkasan skor evaluasi (Akurasi FAQ, Kepatuhan budget & alergi, Halusinasi, Penolakan di luar topik) dan tombol "Jalankan Evaluasi" dengan progress.

---

## 5. Warna & Token

Palet mengikuti brief. Semua token didaftarkan sebagai CSS variables lalu dipetakan ke Tailwind theme (`@theme inline` / `extend.colors`) dengan nama semantik, bukan hex mentah di komponen.

### 5.1 Light mode (`:root`)

| Token | Nilai | Peran |
|---|---|---|
| `--color-brew-green` | `#00704A` | Primary, CTA utama |
| `--color-brew-green-hover` | `#005A3B` | Hover CTA |
| `--color-forest` | `#1E3932` | Header, footer, section gelap |
| `--color-cream` | `#F7F3EC` | Background utama |
| `--color-warm-white` | `#FFFDF9` | Kartu / surface |
| `--color-gold` | `#C9A25E` | Aksen, garis dekoratif, badge, bintang |
| `--color-roast` | `#2B2118` | Teks utama |
| `--color-mocha` | `#6B5B4E` | Teks sekunder |
| `--color-matcha` | `#4F9D69` | Sukses / feedback positif |
| `--color-matcha-strong` | `#2F7A4C` | Teks sukses di latar terang (turunan untuk AA) |
| `--color-caramel` | `#D98A2B` | Peringatan alergen |
| `--color-berry` | `#B83A3A` | Error / feedback negatif |
| `--color-gold-line` | `rgb(201 162 94 / 0.20)` | Border tipis 1px |
| `--shadow-warm` | `0 12px 32px -12px rgb(43 33 24 / 0.18)` | Bayangan lembut hangat |
| `--shadow-warm-lg` | `0 20px 44px -14px rgb(43 33 24 / 0.26)` | Hover kartu |

### 5.2 Dark mode — "Midnight Roast" (`[data-theme="dark"]` / `.dark`)

| Token | Nilai | Peran |
|---|---|---|
| `--color-cream` | `#14201C` | Background utama (midnight) |
| `--color-warm-white` | `#1E3932` | Surface / kartu (forest) |
| `--color-roast` | `#F7F3EC` | Teks utama (cream) |
| `--color-mocha` | `#C9BFB2` | Teks sekunder (turunan terang, 9.2:1) |
| `--color-brew-green` | `#00704A` | Tetap untuk isi tombol (teks cream) |
| `--color-brew-green-text` | `#5BB894` | Tautan/aksen teks hijau di latar gelap |
| `--color-gold` | `#C9A25E` | Aksen, garis, badge |
| `--color-matcha` | `#4F9D69` | Ikon/isi sukses di latar gelap |
| `--color-caramel` | `#D98A2B` | Peringatan alergen |
| `--color-berry` | `#E58A8A` | Teks error di latar gelap |
| `--color-forest-line` | `rgb(201 162 94 / 0.24)` | Border kartu gelap |
| `--shadow-warm` | `0 12px 32px -12px rgb(0 0 0 / 0.45)` | Bayangan hangat gelap |

### 5.3 Kontras terukur (WCAG 2.1)

| Pasangan | Rasio | Status |
|---|---|---|
| Roast di cream | 14.24:1 | AAA |
| Roast di warm-white | 15.50:1 | AAA |
| Mocha di cream | 5.88:1 | AA |
| Mocha di warm-white | 6.40:1 | AA |
| Brew-green (teks) di cream | 5.56:1 | AA |
| Warm-white di brew-green (tombol) | 6.05:1 | AA |
| Cream di forest | 11.26:1 | AAA |
| Gold di forest | 5.23:1 | AA |
| Gold di midnight | 7.03:1 | AAA |
| Roast di gold (badge emas) | 6.61:1 | AA |
| Berry di cream | 5.13:1 | AA |
| Putih di berry | 5.67:1 | AA |
| Roast di caramel (badge peringatan) | 5.71:1 | AA |
| Roast di matcha (badge sukses) | 4.77:1 | AA |
| Matcha-strong di cream | 4.74:1 | AA |
| Cream di midnight | 15.15:1 | AAA |
| Mocha-light di midnight | 9.24:1 | AAA |
| Brew-mist `#5BB894` di midnight | 6.97:1 | AA |
| Berry-light di forest | 4.94:1 | AA |

**Aturan pakai warna (mencegah pelanggaran AA):**

- **Gold tidak untuk teks di atas cream** (2.15:1) → hanya garis, border, ikon dekoratif, atau isi badge dengan teks roast.
- **Caramel tidak untuk teks di atas terang** (2.49:1) → gunakan sebagai latar badge/ikon peringatan dengan teks roast, atau ikon di latar gelap.
- **Matcha tidak untuk teks kecil di atas cream** (2.99:1) dan **tidak dengan teks putih** (3.30:1) → gunakan `matcha-strong` untuk teks sukses di terang, atau latar badge dengan teks roast.
- **Brew-green tidak untuk teks di latar midnight** (2.73:1) → gunakan `#5BB894` atau gold.
- Semua status (sukses/peringatan/error) tetap disertai ikon + teks, bukan warna saja.

### 5.4 Pemetaan Tailwind (ringkas)

```css
/* app/globals.css */
@theme inline {
  --color-brew: var(--color-brew-green);
  --color-forest: var(--color-forest);
  --color-cream: var(--color-cream);
  --color-surface: var(--color-warm-white);
  --color-gold: var(--color-gold);
  --color-roast: var(--color-roast);
  --color-mocha: var(--color-mocha);
  --color-matcha: var(--color-matcha);
  --color-caramel: var(--color-caramel);
  --color-berry: var(--color-berry);
  --font-display: var(--font-playfair);
  --font-sans: var(--font-inter);
  --radius-card: 1rem;
  --radius-panel: 1.5rem;
  --shadow-warm: var(--shadow-warm);
  --shadow-warm-lg: var(--shadow-warm-lg);
}
```

Kelas yang dipakai di komponen: `bg-cream text-roast`, `bg-surface`, `bg-forest text-cream`, `text-brew`, `border-gold/20`, `bg-gold text-roast`, `font-display`, dsb.

---

## 6. Tipografi

| Peran | Font | Weight | Ukuran |
|---|---|---|---|
| Display / heading | **Playfair Display** (next/font/google) | 600–700 | H1 `clamp(2.5rem, 6vw, 4.5rem)`, line-height 1.08–1.15 |
| H2 section | Playfair Display | 600–700 | `2rem` – `2.5rem` |
| H3 kartu | Playfair Display / Inter 600 | 600 | `1.25rem` – `1.5rem` |
| Body / UI | **Inter** (next/font/google) | 400–600 | `1rem` (16px), line-height 1.6 |
| Overline / label | Inter | 600 | `0.75rem`, uppercase, tracking `0.12em` |
| Harga | Inter | 600 | `font-variant-numeric: tabular-nums`, format `Rp55.000` |
| Tombol | Inter | 500–600 | `0.9375rem`–`1rem` |

- `next/font/google` dengan `variable: --font-playfair` dan `--font-inter`, `display: "swap"`, subset `latin`.
- Lebar baca paragraf maksimal ~65ch; heading memakai `text-wrap: balance`.
- Bahasa Indonesia & Inggris sama-sama memakai font yang sama; tidak ada font dekoratif tambahan.

---

## 7. Bentuk, Elevasi, Tekstur

- **Radius:** kartu `16px` (`rounded-2xl`), panel/modal `24px` (`rounded-3xl`), chip & tombol pil `9999px` atau `12px`.
- **Border:** `1px solid rgb(201 162 94 / 0.20)` pada kartu terang; `0.24` pada gelap.
- **Shadow:** hangat berbasis coklat `rgb(43 33 24 / …)`, bukan abu; hover kartu menguat ke `--shadow-warm-lg`.
- **Grain/noise:** overlay SVG `feTurbulence` (data-URI) opasitas 4–6% hanya di hero dan pita CTA; `pointer-events-none`, tidak mengganggu kontras.
- **Ikon:** `lucide-react`, stroke 1.5–2px; tidak memakai emoji sebagai ikon. Tombol ikon selalu punya `aria-label`.
- **Ilustrasi:** cangkir garis SVG dengan uap animasi; gelombang/ring kopi dekoratif.

---

## 8. Inventaris Komponen Utama

| Kelompok | Komponen | State / varian |
|---|---|---|
| Brand | `Wordmark` | terang & gelap |
| Layout | `SiteHeader`, `SiteFooter`, `MobileDrawer`, `DemoBar`, `AdminShell`, `SectionHeading`, `GrainOverlay` | sticky, scrolled, active nav |
| Aksi | `Button` | primary (brew), secondary (outline forest), gold, ghost, destructive; default/hover/active `scale 0.97`/focus-visible/disabled/loading |
| Kontrol | `Input`, `Textarea`, `Select`, `Chip`, `Checkbox`, `RadioGroup`, `Switch`, `Slider`, `SearchInput` | default/focus/error/disabled |
| Data | `MenuCard`, `Badge` (Data dummy, tag rasa, kafein, alergen), `Price` | default/hover (naik 4px + zoom placeholder), favorited |
| Chat | `ChatBubble`, `TypingIndicator`, `RecommendationCard`, `FeedbackButtons`, `QuickPromptChips`, `ChatComposer`, `ChatSidebar` | streaming, fallback, empty, feedback terkirim |
| Feedback | `Toast`, `Skeleton` (shimmer), `EmptyState`, `Alert` | sukses/peringatan/error/info |
| Overlay | `Modal`, `Drawer`, `ConfirmDialog` | focus trap, Esc, scroll lock |
| Navigasi | `Tabs`, `Accordion`, `Pagination`/filter | keyboard navigable |
| Tema | `ThemeToggle`, `LanguageToggle` | light/dark, ID/EN, tersimpan di localStorage |
| Admin | `StatCard`, `ChartCard` (Recharts), `DataTable`, `CrudForm`, `EvalSummary` | loading/empty/error |

Semua komponen memenuhi: target sentuh ≥44px, focus ring terlihat (2px + offset), `cursor-pointer`, hover transition 150–300ms.

---

## 9. Motion & "Alive" (framer-motion)

| Elemen | Animasi | Catatan |
|---|---|---|
| Hero | Uap kopi SVG naik pelan (loop 5–6s), teks *stagger fade-up* 60–80ms | `prefers-reduced-motion` → tanpa uap/gerak, konten langsung tampil |
| Section & kartu | Scroll reveal `whileInView` (`once: true`, fade-up 16px) | durasi 400–500ms, ease-out |
| Kartu menu hover | Naik 4px, shadow menguat, placeholder/ikon zoom halus | `whileHover`, tidak menggeser layout |
| Tombol | Press `scale: 0.97` | `whileTap` |
| Tombol favorit | Hati "pop" (scale 1 → 1.3 → 1) + toast | spring; `aria-pressed` |
| Chat | Bubble masuk slide-up; indikator mengetik 3 titik bouncing; kartu rekomendasi muncul berurutan (stagger); streaming teks bertahap | `aria-live="polite"`; hormati reduced motion |
| Loading | Skeleton shimmer pada katalog & dashboard | `aria-busy` |
| Transisi halaman | Fade/slide halus via `template.tsx` | 200–300ms, tidak menghalangi navigasi |
| Toast | Slide-in dari bawah/kanan, auto-dismiss | `role="status"` |

Semua animasi dibungkus pengecekan `useReducedMotion()`; tidak ada animasi yang memblokir input atau menyebabkan layout shift.

---

## 10. Aksesibilitas & Responsif

- Kontras teks memenuhi WCAG AA (lihat §5.3); fokus keyboard terlihat di semua elemen interaktif.
- Skip link "Lewati ke konten", landmark semantik (`header`, `nav`, `main`, `footer`), heading berurutan.
- Form: label terlihat (bukan placeholder saja), error dekat field, `aria-describedby`, `aria-invalid`.
- Chat: `aria-live="polite"` untuk jawaban bot, label pada tombol ikon, fokus dikelola saat drawer/modal terbuka.
- Breakpoint uji: **375px, 768px, 1024px, 1440px**; mobile-first; tanpa horizontal scroll; tabel admin berubah menjadi kartu di layar kecil.
- `lang` mengikuti pilihan bahasa; `prefers-color-scheme` dipakai sebagai default tema sebelum pengguna memilih.

---

## 11. Stack & Rencana Implementasi

**Stack yang disarankan (sesuai PRD):** Next.js (App Router) + TypeScript + Tailwind CSS + `next/font/google` (Playfair Display, Inter) + `framer-motion` + `lucide-react` + Recharts.

**Tahap UI (setelah brief disetujui):**

1. Setup proyek Next.js + Tailwind, token warna/tipografi, font, tema terang/gelap, i18n ID/EN sederhana.
2. Komponen dasar & layout (Header, Footer, Button, Card, Badge, Toast, Skeleton, EmptyState, Modal, Drawer).
3. Beranda lengkap dengan hero, steam SVG, agenda section, FAQ, footer.
4. Chat, Katalog, Preferensi, Favorit, Login/Register menggunakan **data dummy** terpusat (`lib/mock-data.ts`) dan state lokal — siap disambungkan ke backend.
5. Shell admin + Dashboard, Kelola Menu, Kelola FAQ, Log & Evaluasi dengan data dummy.
6. Audit dengan **agent-browser** (snapshot, console, errors, a11y, vitals) di 375/768/1024/1440 dan mode gelap, lalu perbaiki temuan.

**Tahap backend (setelah UI):** Prisma + SQLite sesuai ERD, auth dua role, API chat + grounding LLM, log & evaluasi — mengikuti PRD bagian 6–9.

### Yang perlu disepakati

1. Arah desain **"Kedai Kampus — Editorial Coffeehouse"** dan palet/tipografi di atas.
2. Cakupan pembangunan UI: semua 10 halaman dengan data dummy, atau mulai dari Beranda + Chat + Katalog.
3. Bilingual ID/EN dengan default Bahasa Indonesia dan toggle di header.

> Setelah disetujui, dokumen ini menjadi acuan tunggal desain; perubahan arah dicatat sebagai revisi di file ini.
