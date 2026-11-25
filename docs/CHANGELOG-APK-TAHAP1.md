# Changelog APK Tahap 1 + Panduan UI/UX

Tanggal: 25 November 2026. Dibuat di atas Step 8; tidak mengubah modul, data, atau Supabase.

## Ditambahkan
- `docs/PANDUAN_UIUX.md`: token desain, pola layar, aturan komponen, responsif/sentuh, aksesibilitas, resep menerapkan UI ke modul, daftar periksa selesai.
- `docs/ALUR_KERJA_PER_STEP.md`: peta Step 9–13 dan APK-1…4, siklus standar 10 langkah, isi tiap step, format laporan, prompt siap tempel.
- `docs/PANDUAN_APK_TAHAP1.md`: langkah untuk pemilik (unggah, bangun, pasang) dan catatan developer.
- PWA: `manifest.webmanifest`, `sw.js`, `icons/` (192, 512, maskable, apple-touch, sumber 1024), `src/shell/pwa100js.js`.
- Pembungkus Android: `apk/` (Capacitor 8, skrip `prepare.js` dan `patch-android.js`, aset ikon) dan `.github/workflows/build-apk.yml` (salinan di `apk/build-apk.yml.salinan`).

## Diubah
- `src/shell/index.template.html`: tautan manifest, `theme-color`, ikon, dan satu baris `{{INC:pwa100js}}`. `index.html` dibangun ulang dengan `build.py`.
- `vercel.json`: header untuk `manifest.webmanifest` dan `sw.js`.
- `.gitignore`: `apk/node_modules`, `apk/android`, `apk/www`, `*.apk`, `*.keystore`, `*.jks`.
- `README.md` dan `00_CATATAN_SERAH_TERIMA.md`: pointer ke dokumen baru.

## Pengujian (Chromium, data lokal)
- `build.py` pada zip Step 8 menghasilkan `index.html` identik byte-per-byte sebelum diubah.
- Setelah diubah: halaman terbuka, tanpa galat JS; manifest terbaca; service worker aktif; cache terisi; halaman terbuka saat offline.
- `prepare.js` diuji dua mode (mandiri dan `APP_URL`); `package.json` dan YAML workflow valid secara sintaks.

## Belum teruji
- **Pembangunan APK sebenarnya** (`cap add android`, ikon, Gradle): lingkungan kerja tidak bisa mengunduh paket npm/Android. Pertama kali dijalankan di GitHub bisa gagal; versi dan persyaratan Capacitor 8 (Node 22, JDK 21) diambil dari dokumentasi, belum dibuktikan.
- Pemasangan dan login di HP Android sungguhan; perilaku layar sentuh di dalam WebView.
- Unduh berkas dan cetak di dalam APK (diketahui tidak berfungsi; ditunda ke APK-2).
- Tampilan layar login dan modul pada lebar HP dengan data asli (Supabase tidak terjangkau dari lingkungan uji).
