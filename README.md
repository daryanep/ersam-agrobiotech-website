# ERSAM Agro-Biotech — Company Profile Demo

Website demo company profile multi-halaman untuk **ERSAM Agro-Biotech** (Pelatihan, Konsultasi, Kerjasama, serta Pengembangan Bibit Kultur Jaringan Tanaman dan Rumput Laut).

> **Catatan:** Ini adalah demo desain, bukan website resmi ERSAM. Seluruh harga produk, angka statistik, alamat, koordinat peta, nomor kontak, serta tautan sosial/marketplace bersifat **dummy**.

## Link Demo
https://daryanep.github.io/ersam-agrobiotech-website/

## Menjalankan Proyek Secara Lokal

1. Pastikan Node.js (versi 18+) sudah terpasang.
2. Instal dependensi:
   ```bash
   npm install
   ```
3. Jalankan server pengembangan:
   ```bash
   npm run dev
   ```
4. Buat build produksi dan pratinjau:
   ```bash
   npm run build
   npm run preview
   ```

## Panduan Mengganti Aset & Data Dummy

### 1. Foto & Logo
Letakkan file gambar dan logo asli di folder **`public/images/`** (buat folder baru di root proyek, sejajar dengan `index.html`). File di dalam `public/` otomatis terbawa saat `npm run build` tanpa perlu `import`.

- **Foto:** simpan file (misalnya `public/images/hero-lab.jpg`, `public/images/pisang.jpg`), lalu ganti URL `picsum.photos` di **`src/config/images.ts`** menjadi `'/images/hero-lab.jpg'`, `'/images/pisang.jpg'`, dst.
  - Jika gambar gagal dimuat atau sedang loading, komponen `SmartImage` otomatis menampilkan efek *blur-up* / *skeleton* dan fallback gradien hijau.
- **Logo:** simpan file (misalnya `public/images/logo-ersam.png` atau `.svg`), lalu ganti bagian `<svg>...</svg>` di **`src/components/ErsamLogo.tsx`** dengan:
  ```tsx
  <img
    src="/images/logo-ersam.png"
    alt="ERSAM Agro-Biotech"
    className="h-9 w-auto object-contain"
  />
  ```

### 2. Kontak, WhatsApp, Marketplace, Sosial Media, & Peta
Ubah seluruh konfigurasi di **`src/config/site.ts`**:
- `whatsappNumber` (format internasional tanpa `+`, contoh: `6281234567890`). Pesan awal WhatsApp akan terisi otomatis mengikuti konteks halaman/produk/pelatihan/skema kerjasama.
- `email` & `phoneDisplay`
- `marketplace.shopee` & `marketplace.tokopedia`
- `social.instagram`, `social.facebook`, `social.youtube`
- `locations.laboratory.mapEmbedUrl` & `locations.nursery.mapEmbedUrl` (iframe Google Maps, *lazy-loaded*) serta `externalMapUrl`

### 3. Data Konten (Produk, Pelatihan, Kerjasama, Statistik, Lokasi, Mitra)
Seluruh data dummy berada di **`src/data/catalog.ts`**:
- `STATS_DATA`: 4 angka statistik beranda (odometer).
- `PRODUCTS_DATA`: daftar bibit kultur jaringan tanaman dan rumput laut beserta harga dummy dan spesifikasi.
- `TRAININGS_DATA`: daftar jenis pelatihan (foto, durasi, tingkat, kapasitas, deskripsi, dan silabus — tanpa harga).
- `PARTNERSHIP_SCHEMES`: skema kerjasama.
- `LOCATIONS_DATA`: detail alamat, jam operasional, koordinat, dan fokus fasilitas Laboratorium & Persemaian.
- `PARTNERS_MARQUEE`: daftar logo/nama mitra placeholder di marquee beranda.

### 4. Teks UI & Bilingual (ID / EN)
Semua teks antarmuka dan konten halaman tersedia dalam kamus terpisah yang *type-safe*:
- **`src/i18n/id.ts`** (Indonesia — bawaan)
- **`src/i18n/en.ts`** (English)
- **`src/i18n/types.ts`** (skema tipe kamus)

Pilihan bahasa disimpan otomatis di `localStorage` (`ersam-locale`).

### 5. Warna, Font, & Tema (Light / Dark)
- **`src/index.css`**: seluruh design token (`--ersam-canvas`, `--ersam-surface`, `--ersam-primary`, `--ersam-accent`, `--ersam-ink`, `--ersam-border`), transisi *dark mode circular wipe*, *marquee*, *skeleton*, dan *spotlight*.
- Tema bawaan pertama kali adalah **light mode** (diatur di **`index.html`** dan **`src/hooks/useTheme.ts`**). Pilihan pengguna disimpan di `localStorage` (`ersam-theme`).
- Font dimuat lokal lewat `@fontsource-variable/bricolage-grotesque` (heading) dan `@fontsource-variable/plus-jakarta-sans` (body) di **`src/main.tsx`**.

## Halaman & Fitur Utama

- **Routes (`src/App.tsx`, lazy-loaded + `AnimatePresence`):**
  - `/` Beranda: hero (*LetterPortal* + parallax), statistik (*odometer*), 4 pilar layanan (*stage the focus*), produk unggulan (*CarouselDepth*), marquee mitra, CTA.
  - `/profil` Profil Perusahaan: cerita singkat, visi & misi, nilai perusahaan (bento grid), timeline perjalanan.
  - `/produk` Katalog Produk: filter kategori (*tap pill glide*), *CarouselDepth*, grid katalog, detail produk diperluas di tempat (*layoutId* + *focus trap* + tombol Shopee/Tokopedia/WhatsApp).
  - `/pelatihan` Pelatihan & Kerjasama: *CarouselDepth* jenis pelatihan (foto & keterangan tanpa harga), skema kerjasama, stepper alur kerjasama, FAQ ekspansi halus.
  - `/kontak` Kontak & Lokasi: tombol WhatsApp, kanal marketplace, tab lokasi Laboratorium/Persemaian dengan Google Maps *lazy-loaded*, tautan sosial media.
  - `*` Halaman 404.
- **Animasi & Aksesibilitas:** *dark mode circular wipe* (View Transitions API + fallback fade), *rubber band* saat drag melewati batas carousel atau swipe tutup panel di mobile, bilah progres scroll tipis, tombol magnetik di desktop, efek *spotlight* kartu di desktop, bottom nav pill khusus mobile, serta dukungan penuh `prefers-reduced-motion` dan navigasi keyboard (`Esc`, panah kiri/kanan).

## Struktur Folder

```
public/images/          # Tempat foto & logo asli (opsional, buat sendiri)
src/
  components/           # Komponen UI & animasi reusable (Navbar, Footer, CarouselDepth, LetterPortal, dll.)
  config/               # Konfigurasi URL gambar (images.ts) & kontak/link/peta (site.ts)
  data/                 # Data dummy produk, pelatihan, kerjasama, statistik, lokasi, mitra
  hooks/                # useTheme, useFocusTrap, useDocumentMeta
  i18n/                 # Context & kamus ID/EN
  lib/                  # Utilitas format angka
  pages/                # HomePage, ProfilePage, ProductsPage, TrainingPage, ContactPage, NotFoundPage
```
