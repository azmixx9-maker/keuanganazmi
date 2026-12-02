# Uji tampilan v96 dan harness penomoran

## Harness (`tests/uji-penomoran.js`)
Jalankan: `node tests/uji-penomoran.js` (Node saja, tanpa paket). Kode diambil langsung dari `src/modul/dokumen.html` (serCore, serInfo, nextNo, nextMemoNo, nextIncomingNo) dan blok MERGE3 di `src/shell/opa-cloud.js`, bukan salinan. 26 uji lulus: seri per kode+tahun, nomor tertinggi+1, nomor awal, arsip manual, excludeId, surat bebas, Memo, Surat Masuk, merge3 (penghitung, tambah/hapus/ubah record).

Temuan (uji terakhir, sengaja dibuat lulus karena menegaskan perilaku): dua admin yang membuat surat sambil offline mendapat nomor yang sama; merge3 menggabung keduanya sehingga nomor ganda lolos tanpa peringatan.

## Tampilan v96 (Chromium headless, 1440x900, login Supabase ditiru)
Dashboard, Menu Utama, Kontrak, Absensi, Dokumen, Slip Gaji, Catatan & Pengingat, terang dan gelap (lewat tombol tema asli): tanpa galat JS, tata letak rapi, mode gelap konsisten ke modul iframe. Data kosong.
Catatan: PPh 21 tidak bisa dinilai (localforage dari CDN diblokir di lingkungan uji, modul tampil kerangka muat).

## Perbaikan nomor ganda
`findDupNos` + peringatan setelah penggabungan `opa_db` di `src/shell/opa-cloud.js`; 4 uji baru (total 30 lulus). Data tidak diubah otomatis.

## Pengingat nomor ganda (perbaikan-5)
`dupNos()` di `src/shell/nt83js.js`: popup dan lonceng menampilkan jumlah nomor surat ganda kapan pun terjadi. Data tidak diubah.

## Ctrl+K ke Berkas Online (perbaikan-6)
Baris "Cari ... di Berkas Online" di hasil Ctrl+K membuka panel Berkas Online dengan kata kunci terisi. `openFiles(prefill)` di `opa-cloud.js`.

## Inspeksi Dokumen, PPh 21, Slip Gaji (perbaikan-7)
Tidak ada perubahan kode aplikasi. Menambah `tests/uji-pph21.js` (59 uji, tabel TER dan aturan harian). Rincian temuan di catatan serah terima bagian 7c.

## Alat pindah lampiran (perbaikan-8)
`alat/ekspor-lampiran-lama.js` + `lampiranMerge` di kerangka + `docs/PANDUAN_PINDAH_LAMPIRAN.md`.
