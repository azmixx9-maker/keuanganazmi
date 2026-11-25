# Changelog Step 8 — Inspeksi & UI modul Kontrak dan Rekrutmen

Tanggal: 25 November 2026

## Hasil inspeksi
- Seluruh 15 halaman modul (Karyawan, Buat/Daftar/Proses Massal/Hapus/Peringatan/Arsip Kontrak, Input CV, Kandidat, Jadwal Interview, Hasil Seleksi, Tarif & Upah, Outlet & Pengaturan, Histori, Sampah) terbuka dengan judul benar dan tanpa galat JS.
- **Bug diperbaiki (sejak Step 6):** `poll()` di `index.template.html` melempar `TypeError` setiap 0,5 detik karena item menu navigasi atas tidak punya elemen `<em>` (badge angka). Perulangan berhenti di tengah sehingga sisa `poll()` tidak berjalan. Kini item tanpa badge dilewati.

## Penyelarasan UI dengan Dashboard (hanya modul Kontrak & Rekrutmen)
- Blok CSS baru `DB99` (`<style id="opa-db99">`) disuntik ke iframe modul 0 lewat `load(i)`.
- Aksen modul (sebelumnya magenta) diganti biru dashboard (`--sx-c`, `--pri`, `--m`, `--u-br`, FAB).
- Latar halaman abu muda, kartu/tabel/KPI radius 16 dengan bayangan lembut, judul halaman 28 px tebal, tombol utama gradasi biru, input radius 10, baris tabel tanpa zebra dengan hover biru tipis.
- Mode gelap dan cetak/PDF tidak diubah (`@media screen`, latar terang hanya bila bukan tema gelap).

## Pengujian (Chromium headless, data contoh)
- Input CV: simpan kosong ditolak; simpan valid menghasilkan status "Menunggu Interview".
- Kandidat: baris tampil; ubah status lewat dropdown tersimpan.
- Daftar Kontrak: 9 baris, pencarian, chip status, dialog Detail.
- Peringatan Kontrak dan Master Karyawan menampilkan data.
- Dashboard dan 14 pemicu klik tetap berfungsi setelah perbaikan `poll()`.
- Belum diuji: pembuatan kontrak end-to-end sampai PDF (butuh library CDN), Baca CV Otomatis, data asli, dan Supabase asli.

## Rencana langkah berikutnya
Step 9 Absensi, Step 10 Dokumen, Step 11 PPh 21, Step 12 Slip Gaji, Step 13 halaman kerangka (Automation, Reporting, Daily, Catatan, Tanya AI, Berkas Online).
