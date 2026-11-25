# Perintah lanjutan (untuk sesi berikutnya)

Konteks: Langkah A (kerangka) dan B (lebar konten seragam) selesai. Baca dulu `CHANGELOG-FIX-A-KERANGKA.md`.
Aturan: jangan hapus blok CSS lama; perbaikan baru di blok `db100-shell` (akhir `src/shell/index.template.html`) atau skrip `db100m` untuk isi iframe modul. Setelah mengubah, jalankan `python3 build.py`, lalu uji di Chromium pada 1280 / 1366 / 1440 / 1920 px, terang dan gelap.

## Langkah C — SELESAI (lihat changelog bagian C)
- Halaman Tools > Master DMS dan Pengaturan DMS: kartu sempit 560–640 px, input file bawaan browser. Samakan gaya dengan halaman lain (kartu radius 16, input radius 10, tombol file bergaya), lebar mengikuti 1240 px.

## Langkah D — isi dalam modul Kontrak & Rekrutmen (dikerjakan bertahap)
- D1 SELESAI: tabel Master Data Karyawan (kolom tanggal/tipe tidak pecah baris).
- D2 SELESAI: modal Tambah Karyawan & form Buat Kontrak (font tombol footer modal). D3 SELESAI: Kartu Kendali, Input CV, modal Detail kandidat. D4 SELESAI: sisa Kandidat, modal Detail kontrak, mode gelap (lihat changelog bagian D4). Sisa kecil: modal Perpanjang, Proses Massal, Master Upah data banyak. D4: mode gelap.
- Buka tiap halaman dengan data contoh (karyawan, kontrak, kandidat), cari teks bertumpuk, tabel meluap, modal Tambah Karyawan / Buat Kontrak yang tidak proporsional.

## Langkah E — SELESAI (lihat changelog bagian E); sisa: Dokumen dengan data surat nyata, modal surat, FAB seragam
- Sama seperti D. Absensi memakai judul bergaris aksen, Dokumen memakai aksen teal; samakan dengan Dashboard (aksen biru).

## Langkah F — Keuangan / PPh 21 dan Slip Gaji
- F1 SELESAI (pemetaan), F2 SELESAI (Outlet, lebar halaman, teks ringkas; lihat changelog F2). Sisa: F3 Master Therapist (Nama KTP terpotong, kolom kanan), F4 Proses Komisi/Riwayat dengan data arsip, F5 Slip Gaji (`slipgaji.js`).
- Harness uji: `localforage`/`Fuse`/`XLSX` ditiru, jadi tidak perlu internet untuk melihat tampilan; tetap perlu Chrome untuk upload Excel dan IndexedDB.
- Harus diuji di Chrome dengan internet (library `localforage` dari CDN). Periksa Ringkasan, Proses Komisi, Master Therapist, Outlet BP21, Riwayat BP21, Cadangan.

## Langkah G — lebar 1024 px
- Bilah atas: sisa tumpang tindih kecil di 1024 px (nav bergulir). Opsional, di luar target laptop/PC.

Cara uji cepat: login Supabase dilewati dengan menyembunyikan `#supaLogin,#lk` dan memanggil `window.OPA_GATE_OPEN()` setelah halaman dimuat.
