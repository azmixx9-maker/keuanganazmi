# Changelog Step 12 — UI Slip Gaji (laptop/PC)

Lingkup: halaman Slip Gaji di kerangka (tab Slip Gaji, Import Data Gaji, Pengaturan Slip). **`src/shell/slipgaji.js` tidak diubah**: pembacaan angka, terbilang, nomor slip, PDF/ZIP, dan data tetap sama. Kertas slip (`.p-*`, `slcss`) tidak disentuh.

## Hasil inspeksi (Chromium headless, kerangka penuh dengan layar login/pemuat dilepas manual, 2 periode x 6 karyawan contoh)
- 3 tab terbuka tanpa galat JS dan tanpa gulir horizontal di 1366 px.
- Tampilan sudah dekat dengan modul lain. Selisih utama: judul halaman berupa teks gradasi tanpa garis aksen, beda dengan judul modul lain.
- Tidak ada bug fungsi baru ditemukan.

## Perubahan (hanya CSS)
- Blok baru `<style id="db104">` (di kerangka, setelah `m81`, dibungkus `@media screen`; cetak tidak berubah).
- Judul `Slip Gaji` kini 28 px / 800 dengan garis aksen 5 px, sama dengan modul lain.
- Panel dan daftar karyawan radius 16 dengan bayangan lembut; baris karyawan menyala saat hover; judul panel 15 px; isian radius 10 dengan cincin fokus aksen.

## Pengujian
- Panah atas/bawah mengganti karyawan terpilih (Sinta Dewi → Rani Putri); total gaji bersih 42.860.250 benar untuk 6 slip contoh.
- Mode gelap dicek; kertas slip tetap putih.
- `uji-pph21` 59 lulus, `uji-penomoran` 30 lulus; semua skrip `index.html` lolos cek sintaks.

## Belum teruji
- Import Excel sampai simpan, unduh PDF/ZIP, dan cetak nyata (library CDN diblokir).
- Data gaji asli; nomor slip "SG//001" tanpa kode unit masih perlu dicek dengan data asli (catatan 7c).
- Tampilan setelah login Supabase asli.

## Utang teknis
Beberapa blok CSS lama Slip Gaji (`slcss` bagian layar, `m81`, `ux93`) tetap ada; `db104` menimpanya.

## Berikutnya
Step 13 — halaman kerangka (Automation, Reporting, Daily, Catatan, Tanya AI, Berkas Online).
