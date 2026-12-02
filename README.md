# OPA HR Admin Corp Tools (versi online)

Aplikasi kerja internal untuk **Admin HR OPA** (sebelumnya bernama OPA HR Suite 4in1): Kontrak & Rekrutmen, Absensi (No Clock/Terlambat), Dokumen (Surat Keluar, Surat Masuk, Memo, Arsip), PPh 21 Therapist, dan Slip Gaji. Aplikasi ini diprioritaskan sebagai workspace administrasi HR satu pengguna; bukan portal karyawan atau atasan.
Data dan berkas disimpan di **Supabase**, kodenya di **GitHub**, situsnya tayang lewat **Vercel**.


## Panduan UI/UX, alur kerja, dan APK tahap 1

Tiga dokumen baru di `docs/`: `PANDUAN_UIUX.md` (patokan tampilan untuk Step 9 dan seterusnya), `ALUR_KERJA_PER_STEP.md` (siklus kerja per step, isi Step 9–13, jalur APK) dan `PANDUAN_APK_TAHAP1.md` (cara membangun dan memasang APK Android lewat GitHub). Paket ini juga menambahkan dukungan PWA (`manifest.webmanifest`, `sw.js`, `icons/`) dan folder `apk/` beserta `.github/workflows/build-apk.yml`. APK belum pernah dibangun di lingkungan pembuat; lihat bagian "Status jujur" di panduan APK. Rincian di `docs/CHANGELOG-APK-TAHAP1.md`.


## Slip Gaji — Step 12 (laptop/PC)

Judul Slip Gaji diseragamkan dengan modul lain (garis aksen), panel dan daftar karyawan diselaraskan. Hanya CSS (`db104`); logika, PDF, dan kertas slip tidak berubah. Rincian di `docs/CHANGELOG-STEP12-SLIP-GAJI.md`.


## Modul PPh 21 — Step 11 (laptop/PC)

Isi PPh 21 diperlebar ke 1360 px, kartu outlet dibuat netral, kartu/tabel/isian diselaraskan dengan modul lain. Hanya CSS (`DB103`); perhitungan pajak dan data tidak berubah. Rincian di `docs/CHANGELOG-STEP11-MODUL-PPH21.md`.


## Modul Dokumen — Step 10 (laptop/PC)

Aksen Dokumen diseragamkan ke teal, kartu statistik Dashboard dibuat netral (grid 4 x 2), tombol/isian/chip/tabel diselaraskan dengan modul lain. Hanya CSS (`DB102`); kertas surat dan cetak tidak berubah. Rincian di `docs/CHANGELOG-STEP10-MODUL-DOKUMEN.md`.


## Modul Absensi — Step 9 (laptop/PC)

Modul Absensi diselaraskan dengan Dashboard: aksen biru, kartu radius 16, judul tebal bergaris aksen, dan area isi lebih lebar untuk layar PC. Hanya CSS; data dan cetak tidak berubah. 20 uji fungsi lulus. Rincian di `docs/CHANGELOG-STEP9-MODUL-ABSENSI.md`.


## Inspeksi modul — Step 8

Modul Kontrak & Rekrutmen diinspeksi dan tampilannya diselaraskan dengan Dashboard (aksen biru, kartu berbayang lembut). Satu bug `poll()` sejak Step 6 diperbaiki. Rincian di `docs/CHANGELOG-STEP8-MODUL-KONTRAK-REKRUTMEN.md`.


## Dashboard Summary — Step 7

Dashboard HR kini bergaya ringkasan: judul "Dashboard HR {tahun} Summary", kartu hero biru, kartu KPI, dan **Progres per outlet** yang dihitung dari data kontrak, absensi, dan surat. Fungsi antrean, monitoring modul, aksi cepat, dan cadangan tetap sama. Rincian di `docs/CHANGELOG-STEP7-DASHBOARD-SUMMARY.md`.


## Final UX — Step 6

Step 6 menyelesaikan penataan antarmuka utama berdasarkan referensi Talenta: sidebar vertikal diganti menjadi **top navigation horizontal**, menu dikelompokkan dalam dropdown, dan tampilan default dibuat dominan putih dengan garis pemisah halus serta aksen teal OPA. Mode gelap tetap tersedia melalui tombol tema. Dashboard dan Master Data Karyawan dapat dibuka langsung dari baris navigasi; Kontrak, Rekrutmen, Absensi, Dokumen, Keuangan, dan Tools memiliki dropdown yang tetap memuat submenu lama. Pencarian global, tema, akun, backup, restore, dan kunci aplikasi tersedia di sisi kanan top bar.

Step ini berfokus pada shell dan UX; struktur data, konfigurasi Supabase, serta alur masing-masing modul tetap dipertahankan. Master Data Karyawan dan Master Therapist / PPh 21 tetap terpisah. Rincian perubahan ada di `docs/CHANGELOG-STEP6-FINAL-UX-QC.md`.



## Melihat versi HTML sebelum upload

File HTML tunggal yang dibagikan bersama ZIP adalah hasil build lengkap dengan konfigurasi koneksi Supabase disisipkan. Buka file tersebut menggunakan Chrome/Edge. Koneksi internet dan akun login Admin HR tetap diperlukan untuk memuat data cloud; file HTML ini tidak menyertakan data karyawan atau arsip. Jika browser membatasi permintaan Supabase dari `file://`, jalankan melalui local web server atau gunakan preview deploy setelah project dipasang.

## Upgrade HR Reporting Center — Step 5

Step 5 menambahkan **HR Reporting Center** untuk Admin HR. Laporan disusun per kelompok data dengan filter periode, outlet/unit, dan status sesuai sumbernya: Karyawan & Kontrak, Rekrutmen, Absensi, Dokumen, serta Terapis/PPh 21. Tiap kategori dapat diekspor ke CSV ber-BOM (dapat dibuka di Excel) dan dicetak ke PDF A4 landscape.

Laporan bersifat read-only dan mengambil data dari penyimpanan modul yang sudah ada. Laporan Karyawan/Kontrak, Rekrutmen, Absensi, dan Dokumen tidak memuat NIK, nomor HP, alamat, data rekening, atau isi lampiran. Laporan Terapis/PPh 21 tetap terpisah dan hanya menampilkan ringkasan arsip per outlet/periode, bukan identitas therapist.

Keterlambatan mengikuti periode Absensi tanggal 26 bulan sebelumnya sampai tanggal 25 bulan berjalan. Untuk rentang tanggal parsial, perhitungan hanya menggunakan rincian tanggal yang tersedia; agregat historis tanpa rincian tidak dibagi rata. Detail perubahan tersedia di `docs/CHANGELOG-STEP5-HR-REPORTING.md`.

## Upgrade HR Automation Center — Step 4

Step 4 menambahkan halaman **HR Automation Center** sebagai pusat kerja Admin HR. Halaman ini menggabungkan ringkasan status kontrak, daftar tindak lanjut, pratinjau sinkronisasi Master Data Karyawan ke DMS/Absensi, dan rekap karyawan/kontrak yang dapat diekspor ke CSV (Excel-compatible) atau dicetak menjadi PDF.

Master Data Karyawan di ContractDesk tetap menjadi sumber utama. Sinkronisasi ke DMS/Absensi tetap merupakan tindakan terkontrol dengan pratinjau; data yang sudah terisi tidak ditimpa. Data akhir kontrak terbaru ikut dipetakan ke field tanggal akhir DMS bila masih kosong. Master Therapist PPh 21 tetap terpisah dan tidak masuk rekap HR ini.

Pengingat kontrak dihitung saat aplikasi dibuka atau halaman diperbarui. Aplikasi tidak mengirim notifikasi/WhatsApp ketika browser ditutup. Detail perubahan tersedia di `docs/CHANGELOG-STEP4-HR-AUTOMATION.md`.

## Upgrade Master Data — Step 3

Step 3 memperjelas **Master Data Karyawan** sebagai pusat data karyawan OHM/outlet dan mempertegas pemisahan dengan **Master Terapis PPh 21**. Keduanya tetap memakai penyimpanan masing-masing; data terapis tidak digabung, tidak diimpor ke master karyawan, dan tidak ikut sinkronisasi Absensi. Master karyawan dilengkapi pencarian lintas kolom, filter, ringkasan status kontrak, serta pemeriksaan duplikasi nomor karyawan/NIK pada input dan impor CSV.

Detail teknis ada di `docs/CHANGELOG-STEP3-MASTER-DATA.md`.

## Upgrade HR Admin Workbench — Step 2

Dashboard awal kini diarahkan ke **Dashboard HR** yang berisi ringkasan pekerjaan dan antrean tindak lanjut berbasis data aktual modul. Menu Modul tetap tersedia untuk membuka launcher. Aksi cepat disediakan untuk pekerjaan rutin: kontrak, input CV, No Clock, surat keluar, PPh 21, dan import slip gaji. Status backup dan sinkronisasi juga terlihat di dashboard.

Detail perubahan ada di `docs/CHANGELOG-STEP2-HR-WORKBENCH.md`. Fitur portal karyawan, approval manager, Employee Self Service, dan dashboard eksekutif tidak menjadi target aplikasi ini.

## Upgrade ERP/HRIS — Step 1

Paket ini memuat **Step 1: Enterprise UI Foundation**. Perubahan tahap ini berfokus pada shell, sidebar, header, Menu Utama, dan konsistensi komponen global. Rangkuman perubahan dan roadmap tersedia di `docs/CHANGELOG-STEP1-ERP-UI.md`.

Cara unggah tetap sama: ekstrak ZIP, isi/periksa `config.js`, lalu unggah seluruh isi folder proyek ke repository GitHub (menimpa file versi sebelumnya). Jangan mengunggah file cadangan data karyawan `.json`.

Panduan ini ditulis untuk yang tidak paham coding. Ikuti urutan A sampai G. Total sekitar 30–45 menit.
Nama menu di Supabase/GitHub/Vercel kadang sedikit berubah; cari yang paling mirip.

---

## Isi folder ini

| Berkas / folder | Fungsinya |
|---|---|
| `index.html` | Aplikasi utuh. Inilah yang dibuka orang saat mengakses situs. |
| `config.js` | Alamat Supabase Anda (2 baris). Pada ZIP ini sudah terisi milik Anda; jangan ditimpa dengan versi kosong. |
| `vercel.json` | Pengaturan situs untuk Vercel. Tidak perlu disentuh. |
| `supabase/supabase-setup.sql` | Perintah sekali jalan untuk menyiapkan database dan folder cloud. |
| `src/modul/` | Kode terpisah per modul (kontrak, absensi, dokumen, pph21). Untuk pengembangan lanjutan. |
| `src/shell/` | Kode kerangka utama, termasuk sinkronisasi cloud (`opa-cloud.js`). |
| `build.py` | Alat penggabung `src/` menjadi `index.html` (dipakai AI/developer, bukan Anda). |
| `docs/00_CATATAN_SERAH_TERIMA.md` | Catatan lengkap + prompt siap tempel untuk AI yang melanjutkan. |
| `docs/PANDUAN_UJI_SUPABASE.md` | Cara menguji bahwa Supabase benar-benar bekerja (mulai dari tombol ⋯ → Uji koneksi). |

> **Penting: file cadangan data (`OPA-HR-Suite-cadangan-...json`) JANGAN diunggah ke GitHub.**
> Isinya data karyawan (nomor HP, NIK, rekening, dll.). Data itu masuk ke Supabase lewat tombol *Pulihkan* di dalam aplikasi (langkah E). Berkas `.gitignore` hanya melindungi bila memakai Git di komputer; unggah lewat web GitHub tidak memeriksanya, jadi pastikan sendiri tidak ada file `.json` cadangan di folder yang Anda seret.

---

## A. Siapkan 3 akun gratis
1. GitHub: https://github.com (daftar, verifikasi email).
2. Supabase: https://supabase.com (boleh "Sign in with GitHub").
3. Vercel: https://vercel.com (pilih "Continue with GitHub").

## B. Supabase (database + folder cloud)

> Ini **project baru**. Jangan memakai kembali project, repository, atau alamat Vercel yang lama supaya data tidak tercampur.

1. **Buat project**: *New project* → nama `OPA HR Admin Corp Tools` → isi *Database password* (catat di tempat aman) → *Region*: **Southeast Asia (Singapore)** → *Create*. Tunggu 1–2 menit.
2. **Jalankan setup database**: menu **SQL Editor** → *New query* → buka file `supabase/supabase-setup.sql` dengan Notepad → salin semua isinya → tempel → klik **Run**. Harus muncul "Success".
3. **Cek hasilnya**: menu **Table Editor** harus menampilkan tabel `app_data`, `app_files`, `profiles`. Menu **Storage** harus menampilkan folder (bucket) `arsip`.
4. **Buat akun login**: menu **Authentication → Users → Add user → Create new user** → isi email dan password → **centang "Auto Confirm User"** → *Create*. Ulangi untuk tiap orang yang boleh memakai aplikasi. Akun pertama otomatis menjadi admin.
5. **Matikan pendaftaran bebas** (wajib, supaya orang asing tidak bisa daftar): **Authentication → Sign In / Providers** (atau *Settings*) → matikan **Allow new users to sign up** → Save.
6. **Salin alamat project**: **Project Settings → API** (atau *API Keys*). Catat dua hal: **Project URL** dan **Publishable key** (diawali `sb_publishable_`). Jangan pakai *secret* / *service_role*.
7. Dua nilai ini **wajib** dimasukkan ke `config.js` di langkah C3. Bila memasang project baru, kosongkan dulu isinya supaya aplikasi tidak tersambung ke project lama. Pada ZIP ini `config.js` sudah terisi milik Anda.

## C. GitHub (tempat menyimpan kode)
1. Ekstrak (Extract All) file ZIP ini. Buka foldernya.
2. Di GitHub klik **+ → New repository** → nama `opa-hr-admin-corp-tools` → pilih **Private** → *Create repository*.
3. **Wajib:** buka `config.js` dengan Notepad, tempel Project URL dan Publishable key dari langkah B6 di antara tanda kutip `' '`, lalu simpan (Ctrl+S).
4. Di halaman repository klik **uploading an existing file**. Buka folder hasil ekstrak, **pilih semua isinya** (index.html, config.js, vercel.json, build.py, README.md, folder `src`, `supabase`, `docs`, dan `.gitignore` bila tampak), lalu seret ke halaman GitHub. Tunggu semua terunggah (folder ikut terbawa) → **Commit changes**.
5. Cek: di halaman repository harus terlihat `index.html`, `config.js`, folder `src`, `supabase`, `docs`.

## D. Vercel (menayangkan situs)
1. Di Vercel klik **Add New… → Project**.
2. Pilih repository `opa-hr-admin-corp-tools` → **Import**. (Kalau tidak muncul: *Adjust GitHub App Permissions* lalu beri akses ke repo itu.)
3. Pengaturan biarkan bawaan: **Framework Preset: Other**, Build Command kosong, Output Directory kosong. Tidak perlu *Environment Variables*.
4. Klik **Deploy**. Setelah selesai Anda mendapat alamat seperti `opa-hr-admin-corp-tools.vercel.app`. Itulah alamat aplikasi online Anda.

## E. Masukkan data Anda ke cloud
1. Buka alamat Vercel Anda → login dengan email dan password dari B4.
2. **Cek dulu apakah data sudah ada di cloud**: kalau versi lama Anda dulu sudah login ke Supabase yang sama, data mungkin sudah ada di sana dan langsung turun otomatis. Kalau kontrak dan karyawan sudah tampil, lewati langkah 3.
3. Kalau kosong: klik tombol **⋯** (tiga titik) di kiri bawah sidebar → **Pulihkan dari file…** → pilih file `OPA-HR-Suite-cadangan-2026-11-20.json` → konfirmasi. Aplikasi memuat ulang, lalu otomatis mengunggah data ke Supabase (muncul notifikasi ☁ tersimpan online).
4. Di Supabase **Table Editor → app_data** harus terisi sekitar 10 baris (kontrak, karyawan, surat/dokumen, slip gaji, dll.).
5. **Lampiran** (scan surat, CV, PDF): file cadangan di atas **tidak memuat berkas lampiran** (bagian `idb` kosong). Berkas yang Anda unggah dari sekarang tersimpan di folder cloud `arsip`. Kalau di versi lokal lama ada lampiran penting yang belum pernah terunggah, beri tahu AI pengembang (lihat catatan serah terima, bagian "Tugas lanjutan") untuk dibuatkan alat pindahan lampiran.

## E2. Uji koneksi (disarankan)
Klik **⋯ → Uji koneksi** di kiri bawah sidebar. Semua baris sebaiknya ✓. Panduan lengkap: `docs/PANDUAN_UJI_SUPABASE.md`.

## F. Cek berkas di folder cloud
- Dalam aplikasi: menu **Berkas Online** (Riwayat File) menampilkan hasil generate dan lampiran.
- Di Supabase: **Storage → arsip**: `files/` (lampiran arsip), `generated/` (PDF/Excel/XML hasil generate, termasuk `slip-gaji/`), `backup/` (salinan otomatis sebelum menimpa data).

## G. Cara memperbarui aplikasi ke depan
1. Minta AI mengubah aplikasi (tempelkan prompt dari `docs/00_CATATAN_SERAH_TERIMA.md`).
2. Ambil `index.html` baru dari AI → di GitHub buka repository → **Add file → Upload files** → unggah (menimpa yang lama) → *Commit*.
3. Vercel otomatis menayangkan versi baru dalam ±1 menit. Tidak perlu apa-apa lagi.
4. Bila AI juga memberi folder `src/`, unggah juga supaya kode terpisah tetap sama dengan `index.html`.

## Keamanan dan perawatan
- Repository harus **Private**. Jangan unggah file cadangan `.json`.
- Unduh **cadangan JSON** dari aplikasi secara berkala (mis. tiap minggu) dan simpan di komputer/Drive pribadi.
- Paket gratis Supabase menjeda project yang tidak dipakai sekitar 1 minggu. Kalau muncul "paused", buka dashboard Supabase lalu klik **Restore**. Penyimpanan gratis sekitar 1 GB dan berkas maksimal 50 MB (aplikasi membatasi 48 MB).
- PIN kunci di dalam aplikasi hanya pengaman layar, bukan pengaman data. Pengaman sebenarnya adalah login Supabase. Jangan bagikan email/password.

## Kalau ada masalah
| Gejala | Penyebab / solusi |
|---|---|
| "Profil tidak ditemukan" saat login | Akun dibuat sebelum SQL dijalankan. Jalankan ulang `supabase-setup.sql`. |
| "Upload ditolak Supabase" / "row-level security" | SQL belum dijalankan atau gagal. Jalankan ulang, pastikan "Success". |
| Muncul "Alamat Supabase belum diisi" | `config.js` masih kosong atau salah. Isi Project URL dan Publishable key, simpan di GitHub (Commit), tunggu deploy, lalu Ctrl+F5. |
| Layar login tidak muncul / "Library Supabase gagal dimuat" | Internet bermasalah. Muat ulang. |
| Gagal login | Cek email/password di Authentication → Users, dan centang Auto Confirm saat membuat akun. |
| Perubahan tidak tampil setelah upload ke GitHub | Tunggu deploy Vercel selesai (tab Deployments), lalu tekan Ctrl+F5. |
