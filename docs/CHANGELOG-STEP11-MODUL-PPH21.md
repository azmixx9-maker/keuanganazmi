# Changelog Step 11 — UI modul PPh 21 (laptop/PC)

Lingkup: hanya modul PPh 21 (indeks 3), tampilan laptop/PC. **Perhitungan pajak, validasi NIK/TIN, XML/BP21, dan data tidak diubah**; `src/modul/pph21.html` identik dengan versi sebelumnya.

## Hasil inspeksi (Chromium headless, `localforage` ditiru di memori, CSS kerangka disuntikkan seperti di aplikasi)
- 6 halaman dibuka (Dashboard, Proses Komisi, Master Therapist, Outlet, Riwayat File, Data & Cadangan): tanpa galat JS; tanpa gulir horizontal di 1024 dan 1920 px (1366 px dicek lewat tangkapan layar).
- Temuan tampilan: isi hanya selebar 1056 px (kolom tabel Outlet terpotong, perlu digeser), kepala kartu outlet berlatar gradasi pastel warna-warni, garis kartu tidak seragam.
- Tidak ada bug fungsi baru ditemukan, jadi tidak ada perbaikan fungsi.

## Perubahan (hanya CSS)
- Blok baru `DB103` (`<style id="opa-db103">`, `@media screen`), disuntik lewat `load(i)` hanya untuk indeks 3, setelah `UI82P`.
- Lebar isi PC 1056 → 1360 px (selaras modul lain).
- Kepala kartu outlet jadi netral (avatar kode outlet tetap berwarna sebagai penanda); kartu, KPI, hero, dan panduan memakai radius 16, garis halus yang mengikuti tema, bayangan lembut.
- Judul kolom tabel huruf kapital kecil, baris tabel menyala saat hover, isian tinggi 40 px dengan cincin fokus teal.

## Pengujian
- `tests/uji-pph21.js` 59 lulus; `tests/uji-penomoran.js` 30 lulus; semua skrip `index.html` lolos cek sintaks.
- Mode gelap dicek di Dashboard (garis kartu sempat terlalu terang, sudah diperbaiki).

## Belum teruji
- Import Excel, hasil hitung, XML/BP21 (library CDN diblokir; sengaja tidak disentuh).
- Tabel dan dialog dengan data therapist sungguhan; halaman Proses Komisi dengan data terisi.
- Di dalam shell penuh dengan login Supabase.
- Selisih tampilan kecil antara hasil uji (CSS kerangka ditiru) dan aplikasi asli mungkin ada.

## Utang teknis
Blok CSS lama PPh 21 (`pp-n`, `v24`, `opa-v82p`, ...) tetap ada; `DB103` menimpanya.

## Berikutnya
Step 12 — Slip Gaji.
