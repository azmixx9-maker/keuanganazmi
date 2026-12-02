# Perbaikan M3 — pemeriksaan halaman Dokumen

Berkas: `src/modul/dokumen.html` (1 baris, fungsi `tn`), lalu `python3 build.py`. Tidak ada perubahan SQL atau data.

## Diperiksa (Chromium headless, 1366 px, mode terang, data contoh)
- 9 halaman Dokumen dibuka (dash, out, in, memo, arsip, aud, lap, md, set): 0 galat konsol, 0 geser mendatar.
- Surat Keluar: modal "Buat Surat" terbuka; pratinjau kertas A4 ikut berubah saat kolom diisi; validasi "Wajib diisi" mencegah simpan bila kolom wajib kosong; setelah lengkap, "Simpan Draft" menyimpan surat dan tabel menampilkan nomor, tanggal, jenis, dan status Draft.
- Dashboard: surat baru muncul di Antrean sebagai "Surat Keterangan Kerja · Rina Safitri · Draft".

## Bug diperbaiki
Jenis surat yang tidak dikenali tampil sebagai kode mentah (contoh "sk") di Dashboard dan tabel. Kini tampil "Surat". Jenis yang dikenal dan jenis "Surat Bebas" tidak berubah.

## Belum diuji
Pratinjau/unduh PDF (butuh pustaka dari internet dan peramban asli), tabel dengan banyak surat, Surat Masuk/Memo dengan data nyata, 8 jenis surat selain Surat Keterangan Kerja, lampiran berkas (butuh Supabase).
**Untuk membatalkan**: kembalikan `{n:'Surat'}` menjadi `{n:x.type}` di fungsi `tn`, lalu `python3 build.py`.
