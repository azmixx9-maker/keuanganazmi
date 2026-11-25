# Panduan APK — Tahap 1

Tahap 1 membuat aplikasi bisa **dipasang di HP Android** sebagai ikon sendiri, tanpa Android Studio dan tanpa menulis kode. APK dibangun otomatis oleh GitHub (gratis) dari repository yang sama.

> **Status jujur:** semua berkas tahap ini sudah dibuat, tetapi **APK belum pernah dibangun dan belum dipasang di HP** oleh pembuatnya (lingkungan kerja tidak punya akses internet untuk mengunduh alat Android). Yang sudah diuji: bagian web (manifest, ikon, service worker, buka saat offline, tanpa galat). Pembangunan APK pertama kali di GitHub mungkin perlu satu-dua perbaikan kecil; kirim teks galatnya ke AI pengembang.

---

## Yang didapat di tahap 1

| Bagian | Fungsi |
|---|---|
| `manifest.webmanifest`, `icons/` | Aplikasi bisa dipasang dari Chrome ("Tambahkan ke layar utama") dan punya ikon OPA |
| `sw.js` | Aplikasi tetap terbuka bila sinyal putus sesaat. Data Supabase tidak pernah di-cache |
| `apk/` | Pembungkus Android (Capacitor 8) |
| `.github/workflows/build-apk.yml` | Mesin pembangun APK di GitHub |

## Yang BELUM ada (diselesaikan di tahap berikutnya)

- **Unduh berkas** (PDF, Excel, CSV, cadangan JSON) dari dalam APK. Tombol unduh bekerja di browser tetapi tidak di WebView Android. → APK-2.
- **Cetak / Simpan PDF** lewat `window.print()`. → APK-2.
- **Tanda tangan rilis.** APK tahap 1 bertanda tangan *debug*: bisa dipasang manual, belum cocok untuk Play Store. → APK-2.
- Tombol Kembali Android, splash, biometrik. → APK-3.

Artinya, pada tahap 1 APK cocok untuk **melihat dan mengelola data** (login, daftar, form, status). Untuk menghasilkan dan menyimpan dokumen, tetap pakai browser di komputer atau HP sampai APK-2.

---

## Langkah A — Unggah paket ini ke GitHub

Sama seperti sebelumnya: ekstrak zip, **pilih semua isi folder**, seret ke repository, Commit.

Pastikan ikut terunggah: folder `apk`, folder `icons`, folder `.github` (berisi `workflows/build-apk.yml`), serta `manifest.webmanifest` dan `sw.js`.

> Folder `.github` kadang tidak ikut terseret. Cek di halaman repository: harus ada folder `.github/workflows` dengan berkas `build-apk.yml`. Kalau tidak ada: **Add file → Create new file**, ketik nama `.github/workflows/build-apk.yml` (garis miring otomatis membuat folder), lalu tempel isi dari `apk/build-apk.yml.salinan` → Commit.

Setelah Vercel selesai menayangkan, buka alamat Vercel di Chrome HP: sekarang muncul opsi **Pasang aplikasi / Tambahkan ke layar utama** (ini PWA, sudah bisa dipakai tanpa APK).

## Langkah B — Bangun APK

1. Di repository GitHub, klik tab **Actions**.
2. Kalau muncul tombol hijau "I understand my workflows, go ahead and enable them", klik.
3. Di kiri pilih **Bangun APK Android** → klik **Run workflow** (kanan) → kolom alamat boleh dikosongkan → **Run workflow**.
4. Tunggu 5–15 menit. Lingkaran kuning menjadi centang hijau.
5. Klik proses yang selesai → gulir ke bawah ke **Artifacts** → unduh **OPA-HR-Admin-APK** (berkas zip berisi `OPA-HR-Admin.apk`). Perlu login GitHub. Berkas disimpan 30 hari.

Kalau gagal (tanda silang merah): klik proses itu → klik langkah yang merah → salin teks galat yang tampil → kirim ke AI pengembang.

## Langkah C — Pasang di HP

1. Pindahkan `OPA-HR-Admin.apk` ke HP (kabel, Drive, atau kirim ke diri sendiri). Ekstrak dari zip dulu bila perlu.
2. Buka berkas APK di HP. Android akan meminta izin **Pasang aplikasi dari sumber ini** untuk aplikasi yang Anda pakai membuka berkas (Files/Chrome). Izinkan.
3. Bila muncul peringatan Play Protect ("aplikasi tidak dikenal"), pilih **Tetap pasang**. Ini normal karena APK belum dari Play Store.
4. Buka **OPA HR Admin**, login dengan email dan password Supabase seperti biasa.

Pembaruan: bangun APK baru (Langkah B) lalu pasang di atas yang lama. Nomor versi otomatis naik, data tetap.

---

## Dua mode APK

| Mode | Cara | Kelebihan | Kekurangan |
|---|---|---|---|
| **Mandiri** (bawaan) | Kosongkan kolom alamat saat Run workflow | Isi aplikasi ada di dalam APK; terbuka cepat | Setiap perubahan aplikasi butuh APK baru |
| **Online** | Isi kolom alamat dengan alamat Vercel Anda (`https://….vercel.app`) | APK selalu memuat versi terbaru dari Vercel | Perlu internet untuk membuka aplikasi |

Mulai dengan mode **online** bila Anda sering memperbarui aplikasi (Step 9–13 masih berjalan).

## Hal penting soal data

- Di mode mandiri, APK memakai penyimpanan sendiri yang terpisah dari browser. Saat login pertama, data diunduh dari Supabase. **Sebelum pindah, pastikan data di browser sudah tersinkron** (muncul "☁ tersimpan online"). Data yang hanya ada di browser dan belum tersinkron tidak ikut pindah ke APK.
- `config.js` harus sudah berisi alamat dan kunci Supabase **sebelum** APK dibangun, karena ikut ditanam. Skrip akan memberi peringatan bila kosong.
- Kunci PIN di aplikasi hanya pengaman layar; pengaman sebenarnya adalah login Supabase. HP yang hilang: ganti password di Supabase.
- Jangan menaruh `secret key` / `service_role` di `config.js` (aturan lama tetap berlaku).

## Untuk developer

- Alur CI: `npm install` → `node scripts/prepare.js` (salin `index.html`, `config.js`, manifest, ikon ke `apk/www`, tulis `capacitor.config.json`) → `npx cap add android` → `npx capacitor-assets generate --android` (ikon dari `apk/assets/`) → `node scripts/patch-android.js` (versionCode dari nomor run) → `npx cap sync android` → `./gradlew assembleDebug`.
- Versi: Capacitor 8 (butuh Node 22 dan JDK 21; target SDK 36, minSdk 24 menurut dokumentasi Capacitor per Nov 2026 — verifikasi saat pertama kali membangun). Workflow sudah memasang Node 22 dan JDK 21.
- `appId` = `id.opa.hradmin`. **Jangan diganti setelah dipasang**; ID baru dianggap aplikasi lain.
- Folder `android/` dibuat ulang tiap build, tidak disimpan di repo (ada di `.gitignore`).
- Service worker tidak didaftarkan di dalam APK (`window.Capacitor` ada); hanya di web https.
- Rencana APK-2: tambahkan `@capacitor/filesystem` dan `@capacitor/share`; di `OPA_BRIDGE` (`src/shell/opa-cloud.js`) sudah ada pencegat klik `<a download>` berhref `blob:` yang bisa dipakai sebagai titik masuk untuk menyimpan/membagikan berkas, dan pembungkus `window.print`.
