# Changelog Step 10 — UI modul Dokumen (laptop/PC)

Lingkup: hanya modul Dokumen (indeks 2), tampilan laptop/PC. Kertas surat (`.paper`, kop, TTD), isi surat, dan hasil cetak/PDF **tidak disentuh**.

## Hasil inspeksi (Chromium headless, modul berdiri sendiri, data kosong)
- 11 halaman dibuka (Dashboard, Surat Keluar, Surat Masuk, Memo HR, Arsip, Master Data, Laporan, Karyawan, Outlet, Audit Log, Pengaturan): tanpa galat JS, tanpa gulir horizontal di 1024, 1366, 1920 px.
- Temuan tampilan: aksen beda per bagian (indigo di Surat Keluar/Masuk/Memo, teal di lainnya), kartu statistik Dashboard berwarna-warni dengan garis kiri tebal dan 8 kartu terbagi 6+2 (dua yatim), tombol utama indigo, chip aktif hitam.
- Tidak ada bug fungsi baru. Tombol Esc tidak menutup modal Surat (perilaku lama, sudah dicatat di Step 4o4).

## Perubahan (hanya CSS)
- Blok baru `DB102` (`<style id="opa-db102">`, `@media screen`), disuntik lewat `load(i)` hanya untuk indeks 2.
- Aksen semua halaman diseragamkan ke teal merek (terang `#0d6972`, gelap `#68c5c6`), selaras Absensi/Kontrak.
- Dashboard: kartu statistik netral, grid 4 x 2, ikon aksen teal; kartu sapaan datar.
- Kartu radius 16 + bayangan lembut; tombol utama teal; tombol dan isian tinggi 40 px radius 10 dengan cincin fokus teal; chip aktif teal lembut; judul kolom tabel huruf kapital kecil; baris tabel menyala saat hover; lebar isi 1360 px.

## Pengujian
- `build.py` awal menghasilkan `index.html` identik dengan bawaan; setelah perubahan semua skrip lolos cek sintaks.
- `tests/uji-penomoran.js` 30 lulus; `tests/uji-pph21.js` 59 lulus.
- Form Buat Surat terbuka dengan pratinjau A4 utuh; mode gelap dicek di Dashboard.

## Belum teruji
- Tampilan dengan data surat sungguhan (daftar/tabel terisi), halaman Master Data/Laporan/Arsip dengan banyak data.
- Di dalam shell penuh (login Supabase); pengujian pada modul berdiri sendiri.
- html2pdf dan mammoth (CDN diblokir), cetak nyata.
- Kotak "Isi cepat dari Master Karyawan" masih berlatar oranye (kelas bawaan tidak disentuh).

## Utang teknis
Blok CSS lama dokumen (`opa-ui-refresh`, `opa-ref-ui`, dst.) tetap ada; `DB102` menimpanya dengan `html body` + `!important`.

## Berikutnya
Step 11 — PPh 21.
