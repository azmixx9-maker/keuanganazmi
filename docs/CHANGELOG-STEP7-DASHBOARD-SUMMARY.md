# Changelog Step 7 — Dashboard HR bergaya "Summary"

Tanggal: 25 November 2026

## Perubahan
- Halaman **Dashboard HR** (Ringkasan Suite) ditata ulang mengikuti referensi: judul besar "Dashboard HR {tahun} Summary", kartu hero biru (Karyawan tercatat), kartu KPI putih berbayang lembut, dan bagian baru **Progres per outlet**.
- **Progres per outlet** (baru) dihitung dari data asli: kartu "Semua outlet" + 3 outlet dengan kontrak terbanyak. Metrik: Kontrak berjalan (Berjalan + Segera Berakhir), Kasus absensi selesai (No Clock + terlambat berstatus Selesai), dan Surat keluar selesai (hanya kartu "Semua outlet"). Persentase = selesai / total; batang kuning bila di bawah 70%. Tanpa data, tampil "Belum ada data".
- Latar Dashboard di mode terang menjadi abu muda; mode gelap, tampilan mobile, dan `prefers-reduced-motion` ikut ditangani.
- Antrean tindak lanjut, Monitoring modul, Aksi cepat, cadangan, dan status sinkronisasi tetap ada dengan fungsi yang sama.

## Berkas yang diubah
- `src/shell/index.template.html`: fungsi `dash()` (blok `prog`, header baru, section `db-prog`, animasi batang) dan blok CSS `<style id="db98">` di akhir.
- `index.html`: hasil `python3 build.py`.

## Tidak diubah
Struktur data, SQL Supabase, `config.js`, modul Kontrak/Absensi/Dokumen/PPh 21, Slip Gaji, dan top navigation.

## Pengujian (Chromium headless, data contoh, tanpa Supabase asli)
- 21 skrip inline lolos `node --check`; build identik dengan hasil `build.py`.
- Seluruh 14 pemicu klik pada Dashboard membuka modul/halaman yang benar; tombol Cadangkan mengunduh berkas.
- Terang, gelap, dan lebar 390 px diperiksa tanpa overflow horizontal.
- Tidak ada galat JS baru. Dua pesan galat (`localforage is not defined` dan `textContent` null) muncul juga di versi sebelumnya karena CDN diblokir di lingkungan uji.
- Belum diuji dengan data asli dan login Supabase asli.
