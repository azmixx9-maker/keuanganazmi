# Perbaikan 3 — PPh 21 (Step 11, laptop/PC)

## Inspeksi
6 tab dibuka di 1366x768 (data kosong dan data contoh 14 therapist): tidak ada galat JS, tidak ada overflow halaman. Modul diambil persis seperti disajikan kerangka (`FR[3].srcdoc`) agar gaya kerangka ikut terhitung.

## Bug diperbaiki
1. Judul kartu Outlet tertulis mati "Outlet (5)"; kini mengikuti jumlah outlet sebenarnya.
2. Kolom isian terpotong: TIN (16 digit), NITKU (22 digit), Kode dan Nama outlet tidak terbaca utuh; juga Nama KTP di Master Therapist. Kini cukup lebar; tabel Outlet bisa digeser ke samping bila layar sempit.

## Tampilan
- Judul halaman seragam dengan modul lain (28 px tebal, garis aksen teal, versi gelap tersedia) untuk Proses Komisi dan Riwayat File.
- Master Therapist, Outlet, dan Data & Cadangan kini punya judul halaman + keterangan singkat (sebelumnya hanya judul kecil di dalam kartu).
- Berkas: `src/modul/pph21.html` (blok `<style id="pp-n">`, `R()`, `vl`).

## Tidak diubah
Logika pajak, tabel TER, impor/ekspor, BP21.

## Belum teruji
Mode gelap (hanya sekilas), Excel/PDF/XML (library CDN diblokir, diganti tiruan), data asli, Supabase asli. Tabel TER belum diverifikasi ke PMK 168/2023 (menunggu keputusan pemilik).
