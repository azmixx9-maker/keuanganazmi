# Perbaikan UI dan bug (inspeksi menyeluruh)

## Cara inspeksi
`python3 build.py` menghasilkan `index.html` identik dengan bawaan sebelum diubah. Seluruh skrip lolos `node --check`.
Aplikasi dijalankan di Chromium headless dengan Supabase dan localforage tiruan (CDN diblokir di lingkungan uji).
Semua 44 halaman menu dibuka di 1366x768 (terang dan gelap) dan 1280x720: tidak ada galat JS dan tidak ada overflow horizontal.

## Bug yang diperbaiki
1. **Tanggal bergeser sehari (zona waktu WIB).** 15 tempat memakai `new Date().toISOString().slice(0,10)` (dan `slice(0,7)`), yang menghasilkan tanggal UTC. Antara 00.00 dan 07.00 WIB hasilnya hari/bulan sebelumnya. Dampak nyata: tanggal bawaan Surat Keluar/Memo (`today()` di `dokumen.html`), penanda terlambat di Dashboard, bulan bawaan Slip Gaji, nama berkas unduhan, dan pada 1 Januari sebelum jam 07.00 tahun surat (dan seri nomornya) bisa jatuh ke tahun lama.
   Kini memakai tanggal lokal. Hanya pola `slice(0,10)` dan `slice(0,7)` yang diubah; stempel waktu penuh (`toISOString()` tanpa slice) sengaja tidak disentuh.
   Berkas: `index.template.html`, `slipgaji.js`, `opa-cloud.js`, `absensi.html`, `dokumen.html`, `kontrak-rekrutmen.html`, `pph21.html`.
2. **PPh 21: bulan pajak bawaan salah pada tanggal 29-31.** `setMonth(getMonth()-1)` pada mis. 31 Maret menghasilkan 3 Maret (bulan 3, seharusnya 2). Kini `setDate(1)` dipanggil lebih dulu (`pph21.html`, fungsi `vd`).

## Perbaikan tampilan
1. **Input CV**: kolom "Data kandidat" hanya 340 px sehingga isian sangat sempit. Kini dua kolom hampir sama lebar, isian penuh lebar (`.rc94lay` di blok `v94css`).
2. **PPh 21 Ringkasan**: teks "Sistem PPh 21 Therapist" dan "Masa pajak..." menjorok 14 px dari judul (sisa garis aksen yang sudah dibuang). Padding dihapus di `HIDE3` (`index.template.html`).
3. **PPh 21 kartu outlet**: nama outlet pecah tiga baris karena lencana "Belum ada data" berebut tempat. Lencana kini turun ke baris berikutnya bila sempit (`pph21.html`).

## Ditemukan, sengaja TIDAK diubah (butuh keputusan pemilik)
- PIN bawaan DMS `2468` tertulis di kode; `setPin` didefinisikan dua kali di kerangka (yang kedua dipakai).
- Halaman Dokumen (Surat Masuk, Memo, Arsip, Laporan) tidak punya judul halaman, tidak seperti modul lain.
- Tombol sekunder di toolbar Dokumen berupa ikon saja (ada tooltip dan aria-label; ini disengaja oleh v24).
- Tabel TER bulanan PPh 21 belum diverifikasi ke PMK 168/2023. Logika pajak tidak diubah.
- Tidak ada CSP; library CDN tanpa SRI.
- README masih menulis `config.js` kosong, padahal berisi kunci publik pemilik.

## Belum teruji
Semua halaman diuji dengan data kosong. Tampilan dengan data kontrak/surat/gaji asli, PDF/Excel (library CDN diblokir), dan Supabase asli belum dijalankan.
