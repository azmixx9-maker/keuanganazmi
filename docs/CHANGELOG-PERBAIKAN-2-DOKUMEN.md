# Perbaikan 2 — Judul halaman Dokumen

## Masalah
Halaman Dokumen (kecuali Dashboard) tidak punya judul, berbeda dengan modul lain. Di dalam kerangka, bilah atas modul disembunyikan, jadi pengguna tidak melihat nama halaman.

## Perubahan
1. `src/modul/dokumen.html`: tabel `PGT` + judul dan keterangan singkat di awal `#view` untuk 10 halaman (Dashboard memakai kartu sambutan sendiri, tidak diubah). Gaya: 28 px tebal, garis aksen teal di kiri, versi gelap tersedia (`<style id="opa-pgt">`).
2. Judul hanya tampil di dalam kerangka (`body.emb`), supaya tidak dobel dengan jejak halaman bila modul dibuka sendiri.
3. `README.md` dan `docs/00_CATATAN_SERAH_TERIMA.md`: catatan `config.js` kosong diluruskan (berkas sudah berisi milik pemilik).
4. Tabel Arsip (Tanggal, Nomor, Status) dan Audit Log (Waktu) tidak lagi memecah tanggal/nomor ke dua baris.
5. `index.html` dibangun ulang dengan `python3 build.py`.

## Pengujian
- Build awal identik dengan `index.html` bawaan sebelum diubah.
- 11 halaman Dokumen dibuka di 1366x768: tidak ada galat JS, tidak ada overflow horizontal; judul tampil di 10 halaman.
- Kerangka (`index.html`) dimuat: 0 galat JS, sama dengan sebelum perubahan.

## Temuan yang BUKAN bug
- Tombol merah (Hapus pejabat, Reset data) tampak tak terbaca bila modul dibuka sendirian, tetapi kerangka sudah menimpanya jadi tombol merah muda berteks merah; di dalam aplikasi aman.
- Warna tombol utama (biru/oranye) hanya muncul bila modul dibuka sendirian; di dalam kerangka semuanya teal.

## Belum teruji
Mode gelap hanya dilihat sekilas; data asli, PDF/Excel (CDN diblokir), dan Supabase asli belum dijalankan.

## Masih menunggu keputusan pemilik
PIN bawaan DMS `2468`; verifikasi tabel TER PPh 21 ke PMK 168/2023; CSP dan SRI.
