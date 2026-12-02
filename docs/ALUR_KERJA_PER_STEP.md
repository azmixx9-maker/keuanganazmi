# Alur Kerja Per Step

**Lingkup layar (keputusan pemilik): laptop dan PC saja.** Langkah 8 siklus (uji 390 px) dan aturan sentuh/kartu HP dilewati sampai pemilik meminta lagi; uji cukup 1366, 1440, 1920 px plus mode gelap.

Satu modul per step. Setiap step selesai dengan **satu zip** yang bisa diunggah ke GitHub dengan cara yang sama seperti sebelumnya. Panduan tampilan ada di `PANDUAN_UIUX.md`.

## Peta step

| Step | Modul | Status |
|---|---|---|
| 1–7 | Fondasi UI, Workbench, Master Data, Automation, Reporting, Top Nav, Dashboard Summary | Selesai |
| 8 | Kontrak & Rekrutmen | Selesai |
| **APK-1** | Paket APK tahap 1 (PWA + pembungkus Android) | Paket dibuat; **APK belum pernah dibangun** (lihat `PANDUAN_APK_TAHAP1.md`) |
| 9 | Absensi | **Selesai** (laptop/PC saja) |
| 10 | Dokumen | **Selesai** (laptop/PC saja) |
| 11 | PPh 21 | **Selesai** (laptop/PC saja) |
| 12 | Slip Gaji | **Selesai** (laptop/PC saja) |
| 13 | Halaman kerangka: Automation, Reporting, Daily, Catatan, Tanya AI, Berkas Online | Berikutnya |
| APK-2 | Unduh/cetak berkas di Android, APK bertanda tangan | Setelah Step 10 |

Urutan 9→13 mengikuti rencana Step 8. Step 10 (Dokumen) dan Step 11 (PPh 21) menghasilkan PDF/berkas, jadi APK-2 paling berguna diselesaikan sebelum Step 12.

---

## A. Siklus standar satu step (10 langkah)

1. **Tetapkan lingkup.** Satu modul, daftar halamannya (buka menu modul, catat semua halaman). Tulis di awal changelog.
2. **Siapkan lingkungan.** Ekstrak zip terakhir ke folder kosong. Jalankan `python3 build.py` dan bandingkan hasilnya dengan `index.html` bawaan; harus **identik**. Bila tidak identik, berhenti dan laporkan.
3. **Inspeksi sebelum mengubah.** Buka tiap halaman modul di Chromium headless (data contoh), catat: judul, galat konsol, elemen rusak. Daftar bug lama dicatat terpisah dari perubahan tampilan.
4. **Perbaiki bug fungsi dulu**, satu per satu, tiap perbaikan diuji sendiri. Jangan dicampur dengan perubahan visual.
5. **Inventaris kelas modul** (`PANDUAN_UIUX.md` bagian 7, butir 1).
6. **Terapkan tampilan** lewat blok CSS baru `DB1xx` untuk modul itu saja.
7. **Uji fungsi utama** modul (daftar per step di bawah) dan ulangi inspeksi semua halaman.
8. **Uji lintas:** mode gelap, lebar 1366 / 1024 / 390 px, pratinjau cetak, Dashboard dan klik-kliknya.
9. **Dokumentasi:** `docs/CHANGELOG-STEPn-*.md` (hasil inspeksi, bug, perubahan tampilan, pengujian, **yang belum teruji**), ringkasan di `README.md`, dan baris riwayat di `00_CATATAN_SERAH_TERIMA.md`.
10. **Bungkus zip** `opa-hr-admin-corp-tools-final-stepN.zip` (tanpa file cadangan `.json`, tanpa `apk/node_modules`, `apk/android`, `apk/www`). Laporan akhir ke pemilik: apa yang jadi, apa yang belum teruji, langkah unggah.

### Laporan ke pemilik (format tetap)
- Halaman: berapa halaman terbuka, ada galat atau tidak.
- Bug lama yang diperbaiki.
- Fungsi yang diuji dan hasilnya.
- Perubahan tampilan (satu paragraf).
- **Belum teruji** dan alasannya (mis. library CDN diblokir, data asli, Supabase asli).
- Langkah berikutnya.

### Batas yang tidak dilanggar
- Tidak mengganti nama kunci penyimpanan, `app:'opa-hr-suite'`, `VER`, atau struktur tabel Supabase.
- Tidak menghapus blok CSS/JS lama; catat sebagai utang teknis.
- Tidak mengubah `config.js` milik pemilik.
- Tidak menyatakan "sudah diuji" untuk hal yang tidak benar-benar dijalankan.

---

## B. Isi tiap step

### Step 9 — Absensi (modul indeks 1)
- **Halaman:** No Clock, Terlambat, rekap periode, pengaturan (cek daftarnya saat inspeksi).
- **Periksa:** periode kerja 26 bulan lalu–25 bulan berjalan (dipakai juga oleh Reporting); sinkronisasi dari Master Karyawan tidak menimpa data terisi.
- **Uji fungsi:** input kasus No Clock → tersimpan → muncul di daftar; kasus Terlambat dan hitung total; filter periode; ubah dan hapus; cadangan/pulihkan.
- **UI:** blok `DB101`; tabel dengan banyak kolom jadi kartu di bawah 560px.
- **Berisiko:** modul memakai palet kerangka (`--br`, `--sf`), jangan mengubah variabel itu karena kerangka ikut memakainya.

### Step 10 — Dokumen (indeks 2)
- **Halaman:** Surat Keluar, Surat Masuk, Memo, Arsip, Master Data.
- **Periksa:** penomoran Surat Keluar (v76: nomor tertinggi + 1, mode otomatis/manual); Memo HR dan Surat Masuk masih mengisi celah dan tanpa nomor awal (catatan serah terima bagian 4).
- **Uji fungsi:** buat surat otomatis dan manual (tolak nomor ganda), simpan, cari, pratinjau kertas A4.
- **Tidak boleh berubah:** tampilan kertas surat (`.paper`, kop, tanda tangan) dan hasil cetak. UI baru hanya untuk daftar, form, dan bilah alat di luar kertas.
- **Belum bisa diuji di sini:** html2pdf dan mammoth (CDN). Catat.

### Step 11 — PPh 21 (indeks 3)
- **Halaman:** Master Therapist, hasil hitung, BP21/Coretax, arsip per outlet/periode.
- **Periksa:** validasi NIK 16 digit, deteksi duplikat; data therapist tetap terpisah dari Master Karyawan dan Absensi.
- **Uji fungsi:** impor data contoh, hitung, ekspor XML/berkas; tanpa memuat identitas ke laporan lain.
- **Peringatan:** modul punya sistem kelas sendiri; mulai dengan inventaris, jangan memakai selektor `.btn`/`.card` begitu saja.
- **Perhitungan pajak tidak diubah** di step UI. Bila ditemukan selisih hitungan, laporkan ke pemilik, jangan diperbaiki diam-diam.

### Step 12 — Slip Gaji (di kerangka, `src/shell/slipgaji.js`)
- **Halaman:** impor slip, daftar, pratinjau, unduh/kirim.
- **Periksa:** hasil generate masuk ke `generated/slip-gaji/` di Supabase Storage; data gaji termasuk sensitif, jangan menampilkannya di notifikasi atau log.
- **Uji fungsi:** impor contoh, pratinjau satu slip, generate.
- Karena bukan modul iframe, CSS-nya ada di kerangka (`slcss`); ubah di sana.

### Step 13 — Halaman kerangka
- **Halaman:** Automation, Reporting, Daily, Catatan, Tanya AI, Berkas Online.
- **Periksa:** pencarian global dan notifikasi di top bar; Berkas Online (sampah/pulihkan).
- **UI:** selaraskan ke token yang sama; karena ini di kerangka, ujilah tiap perubahan terhadap `poll()` dan menu atas.
- Setelah step ini, evaluasi pembersihan blok CSS lama (utang teknis) sebagai step terpisah.

---

## C. Alur APK (paralel dengan step modul)

| Tahap | Isi | Syarat selesai |
|---|---|---|
| **APK-1** | PWA (manifest, ikon, service worker) + proyek Capacitor + workflow GitHub Actions yang membangun APK debug | APK terbangun di GitHub, terpasang di HP, login Supabase berhasil, data tampil |
| **APK-2** | Unduh/simpan berkas dan cetak di Android (plugin Filesystem + Share lewat `OPA_BRIDGE`), APK **bertanda tangan** (keystore di GitHub Secrets) | PDF/Excel/CSV/cadangan bisa disimpan atau dibagikan dari HP; APK rilis terpasang |
| **APK-3** | Tombol Kembali Android, layar splash, deteksi offline yang jelas, kunci PIN/biometrik | Uji di minimal 2 HP berbeda |
| **APK-4** | Pembaruan otomatis (mode online) atau distribusi lewat Play Console jalur internal | Keputusan pemilik |

Pembagian peran: yang bisa diuji di komputer (web, PWA, build skrip) diuji oleh AI sebelum serah; yang hanya bisa diuji di HP (pemasangan, login, berkas) dilaporkan sebagai **belum teruji** sampai pemilik mengonfirmasi.

---

## D. Prompt siap tempel untuk memulai step berikutnya

```
Lanjutkan proyek "OPA HR Admin Corp Tools" (zip terlampir, posisi: Step 8 selesai, APK-1 dibuat).
Baca docs/00_CATATAN_SERAH_TERIMA.md, docs/PANDUAN_UIUX.md, docs/ALUR_KERJA_PER_STEP.md.
Kerjakan Step <N>: modul <nama>. Ikuti siklus standar 10 langkah.
Aturan: UI berbahasa Indonesia; hanya modul ini; jangan ubah data/kunci/Supabase;
bangun ulang index.html dengan build.py; tulis changelog termasuk yang belum teruji;
serahkan zip opa-hr-admin-corp-tools-final-step<N>.zip dan laporan dengan format tetap.
```
