# Changelog Step 9 — Inspeksi & UI modul Absensi (laptop/PC)

Tanggal: 25 November 2026

**Lingkup (keputusan pemilik):** tampilan **laptop dan PC saja**. Aturan layar sentuh, kartu di bawah 560 px, dan APK tidak dikerjakan di step ini. Aturan responsif lama modul (di bawah 860 px) tidak dihapus dan tidak diubah.

## Hasil inspeksi
- Kelima halaman terbuka dengan judul benar, tanpa galat JS: **Ringkasan, No Clock, Terlambat, Surat ke PIC, Karyawan**. Tidak ada gulir horizontal pada 1024, 1366, 1440, dan 1920 px.
- Daftar Absensi berupa baris `.row` (bukan tabel `.tb`); kelas utama modul: `.btn`, `.card`, `.row`, `.c` (chip), `.seg`, `.pill`, `.in`, `#dr` (drawer), `dialog#dg`. Palet memakai `--br`, `--m1..m4`, `--s1..s4`.
- Tidak ada bug fungsi baru yang ditemukan, jadi **tidak ada perbaikan fungsi** di step ini.
- Temuan tampilan: aksen masih hijau-teal dan tiap halaman beda warna, kartu radius 12, judul 24 px tanpa garis aksen, konten dibatasi lebar 1120 px sehingga ruang di PC lebar terbuang.

## Perubahan tampilan (hanya modul Absensi)
- Blok CSS baru `DB101` (`<style id="opa-db101">`), disuntik lewat `load(i)` hanya untuk indeks 1. Dibungkus `@media screen`: cetak/PDF tidak berubah. Logika dan data tidak disentuh.
- Aksen semua halaman diseragamkan ke biru Dashboard (`#2563eb`); mode gelap memakai biru terang `#7da7ff`.
- Judul 28 px / 800 dengan garis aksen 5 px; kartu, KPI, dan kartu ringkasan radius 16 dengan bayangan lembut; tombol utama gradasi biru; tombol dan kolom isian tinggi 40 px, radius 10, cincin fokus biru; chip aktif biru lembut; hover baris daftar biru 6%.
- **Khusus PC:** lebar isi diperlebar dari 1120 ke 1360 px, padding 48 px, jarak antar kartu 16 px (hanya di atas 860 px).
- Garis aksen judul sempat tidak tampil karena aturan lama memberi `content:none`; diperbaiki di `DB101`.

## Pengujian (Chromium headless, data contoh 8 karyawan, 9 kasus No Clock, 6 terlambat)
20 uji fungsi **lulus**, memakai klik mouse nyata di dalam modul:
catat kasus: dialog terbuka; simpan kosong ditolak dan dialog tetap terbuka; simpan valid masuk daftar dan `localStorage`; kasus ganda ditolak dengan pesan; filter status dan pencarian; drawer detail; ubah status tersimpan; hasil "Disetujui" menyelesaikan status; Esc menutup drawer; dialog Impor; daftar Terlambat dan form catat; halaman Karyawan dan Surat ke PIC; fungsi cadangan ada; tanpa galat JS.
Juga: tangkapan layar terang dan gelap, `DB101` hanya ada di modul Absensi (modul 0, 2, 3 tidak punya), Dashboard tetap tampil tanpa galat.
Galat `localforage is not defined` dan `classList of null` di harness bukan dari perubahan ini (CDN diblokir di lingkungan uji dan lapisan "memuat" dilepas manual); build Step 8 asli menghasilkan galat yang sama.

## Belum teruji
- Data asli dan Supabase asli; library CDN (localforage dll.) karena internet diblokir di lingkungan uji.
- Alur Impor sampai selesai (hanya dialognya dibuka), Rekap PIC/PDF, kirim WhatsApp, dan cadangan/pulihkan dijalankan sampai selesai.
- Pratinjau cetak hanya diperiksa lewat struktur CSS (`@media screen`), belum dicetak nyata.
- Tampilan di bawah 860 px tidak diuji ulang (di luar lingkup).

## Utang teknis
Blok CSS lama (`opaui`, `ux43sh`, `UI81`, `erp98`, ...) masih ada dan tetap dipakai; `DB101` menimpanya dengan kekhususan lebih tinggi (`html body`) dan `!important`.

## Langkah berikutnya
Step 10 — Dokumen (Surat Keluar/Masuk, Memo, Arsip, Master Data), tetap hanya laptop/PC.
