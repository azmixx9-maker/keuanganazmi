# Catatan Serah Terima: OPA HR Admin Corp Tools v88 (sebelumnya OPA HR Suite 4in1)

Dokumen ini untuk AI/developer yang melanjutkan. Pemilik **tidak paham coding**: jelaskan langkah klik demi klik, satu tahap per satu, dan selalu serahkan hasil berupa berkas siap unggah.

## 0. Prompt siap tempel (salin ke AI pengembang)
```
Anda senior front-end engineer. Lanjutkan proyek "OPA HR Admin Corp Tools v88".
Baca dulu docs/00_CATATAN_SERAH_TERIMA.md di repo (saya lampirkan repo ZIP-nya).
Aturan: UI berbahasa Indonesia; pemilik tidak paham coding, jadi jelaskan langkah klik demi klik;
ubah seperlunya saja (jangan refactor besar); jaga data lama tetap aman; hasilkan berkas siap unggah
(index.html baru + src/ yang sinkron via `python3 build.py`) dan tulis ringkasan perubahan.
Tugas saya sekarang: <tulis permintaan di sini>
```

## 0b. Penamaan
Nama produk kini **OPA HR Admin Corp Tools**. Nama internal lama TETAP dipertahankan dan jangan diganti: kunci penyimpanan `opa-hr-suite-*`, penanda cadangan `app:'opa-hr-suite'` (dicek saat Pulihkan), `meta app-version`, dan `VER`. Mengubahnya membuat cadangan lama tidak bisa dipulihkan. Hanya teks yang tampil ke pengguna (judul tab, nama di sidebar, layar kunci, pesan) yang diganti. Ini project Supabase/GitHub/Vercel **baru**; sambungan ke project lama sengaja dihapus.

## 0c. Dokumen kerja lanjutan
Baca juga `docs/PANDUAN_UIUX.md` (token dan aturan tampilan), `docs/ALUR_KERJA_PER_STEP.md` (siklus per step, Step 9–13, jalur APK) dan `docs/PANDUAN_APK_TAHAP1.md`. Struktur repo kini juga memuat `manifest.webmanifest`, `sw.js`, `icons/`, `apk/`, `.github/workflows/build-apk.yml`, dan `src/shell/pwa100js.js`.

## 0d. Step 9 (Absensi) dan lingkup layar
- Pemilik memutuskan: **hanya laptop/PC**. Jangan mengerjakan tampilan HP, layar sentuh, atau APK kecuali diminta lagi.
- `src/shell/index.template.html`: konstanta `DB101` (`<style id="opa-db101">`, modul indeks 1) didaftarkan di `load(i)` setelah `DB99`. Rincian: `docs/CHANGELOG-STEP9-MODUL-ABSENSI.md`.
- Pola yang dipakai ulang untuk Step 10-13: variabel aksen di `html:root`, versi gelap di `html:root[data-theme="dark"]`, aturan lebar di `@media(min-width:861px)`, selektor `html body ...`. Bila garis aksen judul hilang, cek `content:none` dari blok lama.

## 1. Gambaran
Aplikasi HR internal untuk satu pengguna utama (pemilik) dan beberapa admin. Satu berkas `index.html` (±2 MB) berisi:
- **Kerangka (shell)**: menu samping, kunci PIN, dashboard suite, Tanya AI, Daily Activity, Slip Gaji, login Supabase, sinkronisasi cloud.
- **4 modul** dimuat sebagai `<iframe srcdoc>` dari string JSON di `<script type="application/json" id="d0..d3">`:
  `d0` Kontrak & Rekrutmen (ContractDesk v8), `d1` Absensi (No Clock & Terlambat), `d2` Dokumen (DMS: Surat Keluar/Masuk, Memo, Arsip, Master Data), `d3` PPh 21 Therapist (BP21/Coretax).
- Menu utama ada 6 modul logis: Kontrak, Rekrutmen, Absensi, Dokumen, PPh 21 Therapist, Slip Gaji (+ Pengaturan, Lainnya).

## 2. Struktur repo
```
index.html                 HASIL BUILD, yang dipublikasikan Vercel (jangan diedit tangan)
config.js                  alamat Supabase (window.OPA_CONFIG); sudah berisi Project URL + publishable key milik pemilik (kosong akan memunculkan pesan "Alamat Supabase belum diisi"); jangan ditimpa versi kosong
vercel.json  .gitignore  build.py
supabase/supabase-setup.sql   skema, RLS, bucket "arsip", realtime, RPC opa_orphan_objects
src/modul/*.html           sumber 4 modul (HTML utuh, mengandung base64 logo/formulir)
src/shell/index.template.html   kerangka dengan penanda {{MODUL:nama}} dan {{INC:id}}
src/shell/*.js             skrip kerangka: v38js ux43js ux44js ux46js slipgaji opa-cloud ui75js
docs/00_CATATAN_SERAH_TERIMA.md
```
**Alur kerja**: edit berkas di `src/` → `python3 build.py` → hasilnya `index.html` → unggah ke GitHub → Vercel auto-deploy.
`build.py` sudah diuji menghasilkan `index.html` identik byte-per-byte dari hasil pecahan. Modul disisipkan sebagai string JSON (`<` ditulis `\u003c`).
Kerangka menyisipkan ke tiap modul: `OPA_BRIDGE_HTML` (hook unggah hasil generate + IndexedDB), gaya `HIDE*`, `XI`, `UIX(i)` (lihat `load(i)` di kerangka). Sebagian perilaku modul dipatch dari kerangka lewat `ev(i, ...)`/`parent.eval`; cari dulu sebelum mengganti nama fungsi.

## 3. Cloud (Supabase)
- Project baru region Singapore (nama: OPA HR Admin Corp Tools). Klien: `@supabase/supabase-js@2.43.4` dari jsDelivr. Login email+password (pendaftaran bebas HARUS dimatikan).
- Tabel: `profiles(id,email,nama,role,aktif)`, `app_data(key,value jsonb,version,updated_at,updated_by)`, `app_files(file_key,store,original_name,mime_type,size_bytes,storage_path,kind,source,deleted_at,...)`.
- RLS: hanya akun `profiles.aktif = true` boleh baca/tulis (fungsi `opa_is_active()`). Bucket privat `arsip` dengan kebijakan serupa.
- Trigger `opa_touch`: menaikkan `version` tiap update (dipakai untuk optimistic concurrency) dan mengisi `updated_by`.
- Sinkronisasi (`src/shell/opa-cloud.js`):
  - Data `localStorage` ↔ `app_data` untuk kunci di `SYNC_KEYS` (opa_contractdesk_v2, ohm-v16-karyawan, ohm-v16-kasus, opa-hr-suite-v1-late-cases, opa_db, opa_md, opa-pic-map, opa-pdf-seq2, opa-daily, opa-slip-gaji, opa-pic-letters, opa-arch-queue, opa-daily-jam, opa-suite-wa, opa-suite-watpl).
  - Data PPh 21 (IndexedDB `localforage/keyvaluepairs`) ↔ `app_data` dengan prefiks `pph/`.
  - Lampiran (IndexedDB `opa_cd_files`, `opa_hr_dms`) ↔ Storage `arsip/files/<db>/<kunci>` + baris `app_files`; hapus = soft delete (`deleted_at`), ada panel "Berkas Online" dengan sampah/pulihkan.
  - Hasil generate (PDF/XML/XLSX/DOCX/CSV/ZIP/HTML, termasuk snapshot cetak-saja) otomatis ke `arsip/generated/<tahun>/<bulan>/` (slip gaji ke `generated/slip-gaji/`).
  - Konflik dua admin: gabung 3 arah (`merge3`, dasar/lokal/cloud) per record; penghitung nomor (`nst|seq|seqs|used|rcUsed`) memakai nilai terbesar. Salinan `backup/` di Storage otomatis, retensi 10 salinan / 60 hari.
  - Realtime channel `opa_cloud_v74` pada `app_data` dan `app_files`.
  - Batas berkas 48 MB. `window.OPACloud` mengekspos `uploadGenerated, openFiles, flush, syncNow, supa, SYNC_KEYS, pruneBackups, findOrphans`.

## 4. Perubahan terakhir (v76): penomoran Surat Keluar
Berkas: `src/modul/dokumen.html`.
- `serCore/serInfo/nextNo`: nomor berikutnya = **nomor tertinggi di seri (kode jenis + tahun) + 1**, dihitung dari `DB.out` + arsip manual (`DB.man`) + nomor awal `DB.nst["tahun|KODE"]`. Dulu mengisi celah terendah; sekarang menyambung dari data yang ada. Surat dengan `manualNo` hanya dihitung bila kodenya sama dengan seri.
- Form surat: kotak nomor punya 2 mode, **Otomatis (default)** dan **Isi manual** (`FS.nmode`, `FS.cno`, `setNmode`, `numUi`, `nmSaveStart`). Mode otomatis menampilkan nomor yang dipakai + "Atur nomor awal (sekali saja)". Mode manual menolak nomor ganda (`svOut`) dan memberi petunjuk dampak ke urutan otomatis.
- Dialog "Nomor Awal" menampilkan tercatat tertinggi dan nomor berikutnya; form Arsip Surat Lama punya petunjuk langsung (`manHint`).
- Belum diubah: Memo HR (`nextMemoNo`) dan Surat Masuk (`nextIncomingNo`) masih mengisi celah dan tanpa nomor awal.

## 4b. Perubahan terakhir (v78): Menu Utama lebih hidup
Berkas: `src/shell/index.template.html` (blok `<style id="hm78">` di akhir) dan `src/shell/ui78js.js` (baru, disisipkan lewat `{{INC:ui78js}}`).
- Latar gradasi bergerak halus + titik-titik (tanpa elemen tambahan, supaya halaman tidak jadi bisa di-scroll).
- Kartu header kaca; tanggal + jam; pil status "N hal perlu perhatian" / "Semua aman" (klik = kartu bermasalah berkedip).
- Kartu modul: sorotan cahaya mengikuti kursor, panah muncul saat hover, tata letak 3 x 2 (sebelumnya 3+2+1).
- Dock bawah berbentuk kapsul kaca, ikon membesar saat disentuh kursor.
- Pintasan keyboard 1-6 membuka modul sesuai angka di kartu (tidak aktif saat mengetik, layar terkunci, atau ada dialog).
- Tidak mengubah logika data. Menu Utama tetap muat satu layar di laptop 14 inci (diuji 1366x768, 1440x900, 1920x1080) dan mode gelap.

## 4c. Perubahan terakhir (v79): Dashboard Suite lebih hidup
Berkas: `src/shell/index.template.html` (blok `<style id="ds79">`) dan `src/shell/ui79js.js` (baru, `{{INC:ui79js}}`).
- Kartu KPI atas (`.kt`) dan kartu ringkasan (`.sc`) berwarna dengan garis aksen, naik saat hover, angka menghitung naik.
- Banner sapaan bergradasi lembut, kartu daftar dengan hover, avatar bergradasi, latar titik-titik.
- Catatan: blok `opaui` (v-sebelumnya) memaksa `.kt` jadi netral dengan `!important`; v79 menimpanya dengan selektor `html body #dsi .kp .kt`. Logika data tidak diubah.

## 4d. Perubahan terakhir (v80): sidebar + transisi halaman
Berkas: `src/shell/index.template.html` (blok `<style id="sb80">`). Hanya CSS, tanpa JS baru.
- Sidebar: tint warna mengikuti modul aktif (`--ac`), judul grup huruf kapital kecil, item menu bergeser saat hover, item aktif masuk dengan animasi, tombol ikon modul membesar saat hover, bilah atas buram kaca.
- Transisi: iframe modul, Dashboard Suite, dan Menu Utama muncul dengan fade + geser 8px (`pg80`) saat dibuka. Mati otomatis bila pengguna memilih "kurangi gerakan".
- Sidebar ciut (`body.sbc`) tidak ikut bergeser saat hover.

## 4e. Perubahan terakhir (v81): isi modul Kontrak, Rekrutmen, Absensi, Dokumen, Slip Gaji
Berkas: `src/shell/index.template.html`. Hanya CSS, tanpa mengubah logika data.
- `UI81(i)` (di dekat `UIP`): gaya tambahan yang disuntikkan ke iframe modul 0, 1, 2 lewat `load(i)`. Modul 3 (PPh 21) sengaja tidak disentuh. Dibungkus `@media screen` supaya cetakan/PDF tidak berubah. Memakai variabel `--sx-c` (warna aksen modul) dan `--u-*`.
- Isi: tombol (hover naik, klik menekan, tombol utama bercahaya), kolom isian (cincin fokus berwarna), kartu (`.card`, `.kcard` naik + garis aksen), kartu angka (`.kp>div`, `.st>div`), tabel `.tw` (judul kolom huruf kapital kecil, baris menyala saat hover), baris daftar `.row` + avatar `.av`, tombol segmen `.seg`, dialog `.md` muncul dengan animasi. Modul 0 punya aturan baris tersendiri agar tidak menyentuh tepi.
- Slip Gaji: blok `<style id="m81">` (selektor `.sl ...`): judul, kotak, tab, area seret Excel, kartu angka, tabel, daftar karyawan, pilihan model.
- Jangan menambah animasi masuk pada `#view` modul: modul merender ulang `#view` tiap interaksi, animasi akan berulang dan berkedip.
- Belum diuji dengan data asli: daftar/tabel diuji dengan isi contoh yang disuntikkan, bukan data kontrak/surat sungguhan.

## 4f. Perubahan terakhir (v82): login, layar kunci, Daily Activity, Tanya AI, panel
Berkas: `src/shell/index.template.html` (blok `<style id="u82">`, sebelum `ui75js`). Hanya CSS, tanpa mengubah logika data.
- Login: panel kiri dengan cahaya bergerak + titik-titik, kartu form melayang, tombol gradasi.
- Layar kunci PIN: latar gradasi, kartu kaca, tombol penuh lebar.
- Daily Activity dan Tanya AI (`.dy`): judul gradasi, kartu membulat dengan bayangan, masuk bertahap, contoh pertanyaan jadi pil, status kosong bergaris putus, tabel jawaban lebih rapi.
- Palet cari (Ctrl+K) dan panel Berkas Online: latar buram, sudut lebih bulat, baris menyala saat hover.
- Scrollbar tipis dan warna seleksi mengikuti aksen. Mati otomatis bila pengguna memilih "kurangi gerakan". Mode gelap sudah dicek.
- PPh 21 kini ikut diseragamkan lewat `UI82P` (di atas `load(i)`, hanya untuk modul 3): tombol `.p/.b/.s`, fokus isian, kartu/KPI/outlet, hero bergradasi, baris tabel, langkah panduan, dialog, dan tombol mengambang memakai bahasa desain yang sama dengan v81. Dibungkus `@media screen` supaya cetakan/PDF tidak berubah. Logika PPh tidak diubah.
- Diuji secara visual dengan data kosong (tanpa Supabase); tabel/dialog PPh dengan data asli belum dilihat langsung.

## 4g. Perubahan terakhir (v82): penyederhanaan logika (hati-hati, struktur data tidak berubah)
- `src/modul/dokumen.html`: `nextMemoNo` dan `nextIncomingNo` kini memakai **nomor tertinggi + 1** (sama dengan Surat Keluar), tidak lagi mengisi celah terendah. Nomor yang pernah dihapus tidak dipakai ulang.
- `src/modul/absensi.html`:
  - Form catat No Clock dan keterlambatan harian punya tombol **Simpan & tambah lagi** (tanggal/shift/jenis terbawa; `NCP`, `LDP`).
  - Kasus No Clock yang sama (karyawan + tanggal + shift + jenis) ditolak dengan pesan, supaya tidak ganda.
  - Memilih hasil akhir otomatis menyelesaikan status: No Clock Disetujui/Ditolak, atau Keterlambatan Ditindaklanjuti. Bisa diurungkan.
- Diuji dengan skrip di browser (data contoh). Belum diuji terhadap Supabase/data asli.
- Item "Tugas lanjutan" nomor 4 (penomoran Memo/Surat Masuk) sudah selesai.

## 4h. Perbaikan (v82): pembacaan angka Slip Gaji
- `src/shell/slipgaji.js`, `slNum`: angka format Indonesia yang tersimpan sebagai **teks** di Excel (mis. `1.500.000`, `Rp 2.350.000`) sebelumnya terbaca 1,5 / 2,35. Kini titik pemisah ribuan dikenali (pola `1.234`, `1.234.567`). Angka berformat desimal (`12.5`, `1.234,5`) tetap seperti semula. Sudah diuji 15 kasus di Node.
- Terbilang (`slWords`) diuji 18 angka: benar. Modul PPh `num()` sudah benar sejak awal.
- Alur Kontrak (isian awal dari kontrak terakhir, perpanjangan massal, deteksi tumpang tindih, nomor tertinggi+1) dan logika tarif PPh 21 harian ditinjau dan sengaja tidak diubah. Tabel TER bulanan: lihat 7c (sudah dicocokkan sebagian).

## 4i. Fitur baru (v83): Catatan, Pengingat, dan popup saat aplikasi dibuka
Berkas: `src/shell/nt83js.js` (baru, `{{INC:nt83js}}`), blok `<style id="nt83">` dan halaman `<div class="dy" id="ntv">` di `index.template.html`, `SYNC_KEYS` di `opa-cloud.js`.
- Halaman **Catatan & Pengingat** (`show(-6)`, menu samping grup Laporan, tombol di dock Menu Utama). Dua tab:
  - **Catatan**: judul + isi, kategori (Pekerjaan, Catatan, Penting, Lainnya), sematkan, cari, filter kategori, salin, hapus dengan tombol Urungkan. Disimpan di `localStorage` kunci `opa-notes` (array objek `{id,t,b,cat,pin,c,u}`).
  - **Pengingat**: teks + catatan tambahan + tanggal + jam (opsional) + berulang (harian/mingguan/bulanan/tahunan). Kunci `opa-reminders` (`{id,t,n,d,tm,rep,dom,done,dts,last,c}`). Menandai selesai pada pengingat berulang memajukan `d` ke kejadian berikutnya; yang tidak berulang menjadi `done`. Tombol "Besok" menunda satu hari.
- **Popup** (`rmPopup`): muncul sekali setiap aplikasi dibuka, setelah login/PIN selesai dan modul siap (`boot()` memantau `ready` dan layar `.lk`). Berisi pengingat terlewat/hari ini/3 hari ke depan + daftar "Perlu dicek di aplikasi" (`auto()`, dihitung dari `data()` dan `pphStat()`: kontrak berakhir, menunggu TTD, No Clock, keterlambatan, surat, NIK/BP21 PPh 21, kandidat, cadangan > 7 hari). Tidak muncul bila kosong. Lonceng di bilah atas (`#rmb`) membuka popup kapan saja dan menampilkan jumlahnya.
- Pengaturan per perangkat (tidak disinkron): `opa-rm-on` ('0' = matikan popup), `opa-rm-auto` ('0' = tanpa info otomatis), `opa-rm-skip` (tanggal; "Jangan tampilkan lagi hari ini").
- `opa-notes` dan `opa-reminders` masuk `SYNC_KEYS` (sinkron Supabase, gabung 3 arah per `id`) dan `XKEYS` (cadangan/pulihkan JSON). Tidak ada perubahan SQL Supabase (memakai tabel `app_data`).
- Pintasan angka 1-6 Menu Utama otomatis nonaktif saat popup terbuka (popup memakai `role="dialog"`).
- Diuji di browser dengan data contoh (terang/gelap, popup, tambah/ubah/cari/hapus, pengulangan, Esc, Ctrl+Enter). Belum diuji terhadap Supabase asli.
- PPh 21: gaya sudah diseragamkan di v82 (`UI82P`); v83 memeriksa ulang tampilannya dan tidak mengubahnya.

## 4j. Perubahan terakhir (v84): sidebar penuh untuk menu, cadangan/pulihkan disembunyikan
Berkas: `src/shell/index.template.html` (blok `<style id="sb84">` + `<script id="sb84js">` di akhir), `src/shell/opa-cloud.js` (`ensureUserBar`), `src/shell/ux46js.js` (`draw`).
- Dasar sidebar kini satu baris: avatar + status sinkron (satu baris kecil) | tombol **⋯** | tombol Kunci. Semua tombol lain ada di menu pop-up **⋯** (`#dm`): Profil saya, Cadangkan semua data (`#bkp`), Pulihkan dari file (`#rst`), lalu grup Online (Berkas, Simpan, Tarik) dan Keluar (dipindah ke dasar menu).
- Titik penanda cadangan lama (`#bkd`) kini kecil, kuning, tidak berdenyut; teks "N hari tanpa cadangan" tampil di dalam menu (`#bkh`). Pil melayang `#bkb` memang sudah disembunyikan CSS sejak sebelumnya.
- Pil simpan di bilah atas (`#svb`): saat belum diatur (state `off`) tampil sebagai ikon abu-abu kecil (kelas `q`); kuning/merah hanya saat Menyimpan/perlu izin/gagal. Isi dan fungsi tidak berubah.
- **Pulihkan** kini otomatis mengunduh salinan data saat ini lebih dulu (`backupAll(1)`, nama berkas `...cadangan-sebelum-pulihkan-TANGGAL.json`, tidak mengubah penanda "terakhir dicadangkan"), selain salinan di localStorage yang sudah ada.
- ID elemen lama tetap dipakai (`bkp`, `rst`, `prf`, `lkn`, `bkd`, `supaFilesBtn`, `supaPushBtn`, `supaPullBtn`, `supaLogoutBtn`, `supaSyncStatus`), jadi logika lain tidak berubah. `#prf` kini ada di template, tidak lagi disuntik lewat JS.
- Tidak ada perubahan SQL Supabase. Diuji di Chromium headless (data kosong, tanpa Supabase asli): menu buka/tutup (klik luar, Esc), unduh cadangan biasa dan sebelum-pulihkan, tanpa galat JS. Tampilan setelah login Supabase asli disimulasikan, belum dilihat langsung.
- Kartu "Pengelolaan data" di Dashboard Suite dan kartu peringatan cadangan (>7 hari) sengaja tidak diubah.

## 4k. Perbaikan (v85): cadangan memuat berkas Kontrak; Pulihkan tidak lagi menghapus berkas
Berkas: `src/shell/index.template.html` (`idbRestore`, `cdOpen/cdDump/cdRestore`, `backupAll`, handler `#rst`), `src/shell/ux46js.js` (`build`), `src/shell/opa-cloud.js` (teks galat).
- **Celah lama**: cadangan JSON hanya memuat IndexedDB `opa_hr_dms` (lampiran Dokumen). Berkas modul Kontrak & Rekrutmen (`opa_cd_files`: scan kontrak, CV, formulir; nilainya berupa string data-URL atau objek, bukan Blob) tidak pernah ikut dicadangkan atau dipulihkan.
- Kini cadangan berformat v2 punya bidang baru **`cd`** (entri `[kunci, jenis, isi]`; jenis `s` = string, `j` = JSON, `b:<mime>` = Blob base64). Bidang `idb` (DMS) tidak berubah, jadi cadangan lama tetap bisa dipulihkan.
- **Bug yang diperbaiki**: `idbRestore` selalu mengosongkan IndexedDB sebelum mengisi. Memulihkan cadangan yang `idb`-nya kosong (mis. cadangan 2026-11-20) menghapus semua lampiran Dokumen di perangkat. Kini pemulihan berkas hanya berjalan bila cadangan memuat berkas; bila kosong, berkas lokal dibiarkan.
- Cadangan otomatis ke folder (`ux46js.js` `build`) ikut memuat `cd`.
- Teks galat Storage yang menyebut `supabase-tambahan.sql` diganti `supabase-setup.sql`.
- Diuji di Chromium headless: cadangan, hapus lokal, pulihkan, lalu isi kembali (string, objek, Blob); pemulihan cadangan tanpa berkas tidak menghapus apa pun. Belum diuji dengan berkas besar atau Supabase asli (berkas hasil pulihkan baru terunggah ke cloud lewat sinkron berkas yang sudah ada).
- `config.js` pada ZIP ini sudah berisi Project URL dan publishable key milik pemilik (aman publik). Jangan menimpanya dengan versi kosong saat mengunggah pembaruan.
- Dari daftar "Tugas lanjutan" nomor 2 sebagian teratasi: berkas kontrak lama di versi lokal kini bisa ikut cadangan bila cadangan dibuat dari v85 atau lebih baru dengan data lama terbuka.

## 4l. Perubahan terakhir (v86): kartu cadangan di Dashboard + koreksi catatan nomor awal
Berkas: `src/shell/index.template.html` (kartu `warn` di Dashboard Suite).
- Kartu peringatan cadangan (muncul bila belum pernah atau >= 7 hari) diubah dari kartu kuning besar menjadi satu baris abu-abu kecil dengan tombol "Cadangkan". Teks lama "Data tersimpan di browser ini saja dan bisa hilang" dihapus karena sudah tidak benar sejak data tersinkron ke Supabase. Kartu "Pengelolaan data" tidak diubah. Popup pengingat saat aplikasi dibuka (v83) masih memuat satu baris "Data belum pernah dicadangkan" (itu bagian fitur Pengingat, sengaja dibiarkan).
- **Koreksi "Tugas lanjutan" nomor 5** (nomor awal ke angka lebih kecil tertimpa penggabungan): `merge3` di `opa-cloud.js` adalah penggabungan 3 arah. Bila hanya satu perangkat yang mengubah nomor awal, nilai dari perangkat itu menang (`mEq(b,r)` mengembalikan nilai lokal), termasuk bila diturunkan. Aturan "nilai terbesar" (`M_COUNTER`) hanya berlaku bila DUA perangkat mengubah penghitung yang sama sebelum sempat sinkron. Dengan satu pengguna utama, ini praktis tidak terjadi. Tidak ada perubahan kode. Catatan: menurunkan nomor awal di bawah nomor surat tertinggi yang sudah ada memang tidak berpengaruh, karena penomoran selalu "tertinggi + 1".

## 4m. Fitur baru (v87): Uji koneksi cloud
Berkas: `src/shell/opa-cloud.js` (`selfTest(client, me)`, tombol `#supaTestBtn` di menu ⋯, diekspos sebagai `OPACloud.selfTest`), panduan pemilik di `docs/PANDUAN_UJI_SUPABASE.md`.
- Dialog yang menjalankan 9 pemeriksaan berurutan dan menampilkan hasil per baris (✓ ! ✕ i) dengan saran perbaikan berbahasa Indonesia: login+profil aktif; baca `app_data`; tulis + nomor versi naik otomatis (trigger `opa_touch`); baca `app_files`; unggah/unduh/hapus di bucket `arsip` (`uji/tes-*.txt`); RPC `opa_orphan_objects`; Realtime (subscribe lalu upsert kunci `__uji_realtime` dan menunggu event 9 dtk); perbandingan kunci `SYNC_KEYS` lokal vs cloud; pengingat cek manual "Allow new users to sign up".
- Baris uji sementara memakai kunci `__uji_koneksi` dan `__uji_realtime` di `app_data` dan dihapus di blok `finally`. Kunci itu tidak ada di `SYNC_KEYS`, jadi tidak diterapkan ke data aplikasi oleh realtime utama. Tombol "Salin hasil" menghasilkan teks tanpa URL/kunci Supabase.
- **Diuji hanya dengan klien Supabase tiruan di memori** (skenario semua baik dan skenario tabel/bucket/RPC/trigger hilang); `selfTest(client, me)` menerima klien dan sesi sebagai argumen supaya bisa diuji tanpa jaringan. **Belum dijalankan terhadap Supabase asli**: perilaku nyata Realtime, pesan galat asli, dan RLS masih perlu dikonfirmasi oleh pemilik lewat panduan. Bila ada hasil ✕/! dari Supabase asli, perbaiki sumbernya (SQL/pengaturan) dan, bila perlu, sesuaikan teks `hint()`.

## 4n. Perubahan (v88): arsip dan pencarian berkas
Berkas: `src/modul/dokumen.html` (`arcRows`, `V.arsip`, `arcList`, `arcMatch`, `arcSearch`), `src/shell/opa-cloud.js` (`fileLabels`, `fileType`, `openFiles`), `src/shell/index.template.html` (judul tab v88 + 1 baris CSS `.opf-hd #ofQ`/`.opf-ct`).
- **Arsip Dokumen satu pintu**: `V.arsip` (override di bagian bawah modul) dulu hanya menampilkan unggahan manual (`DB.arc`); tampilan lengkap di literal `arsip()` tertimpa dan tidak pernah terpakai. Kini `V.arsip` memakai `arcRows()` (Surat Keluar, Surat Masuk, Memo, Laporan Absensi, ringkasan Kontrak, Unggahan, Arsip manual) dengan chip kelompok, filter status/bulan, ekspor CSV, tombol "Arsipkan N surat terkirim", dan daftar "Perlu diperiksa" (dilipat). Literal `arsip()` lama dibiarkan (kode mati).
- **Cari langsung**: kotak cari memakai `oninput` (jeda 120 ms) dan hanya menggambar ulang daftar (`arcList`), jadi kursor tidak hilang. Pencarian multi-kata (semua kata harus cocok) atas jenis, nomor, nama/outlet, perihal, status, tanggal, dan nama berkas (`r.f`). Daftar menampilkan 100 baris, tombol "Tampilkan 100 lagi".
- Baris unggahan punya tombol Detail (`drArc`, tempat Hapus); baris Surat Masuk/Memo yang punya lampiran punya tombol Lihat; surat berstatus Diarsipkan punya "Buka kembali" (`unarc`).
- **Berkas Online**: data dimuat sekali per kelompok (`fetchAll`, tanpa batas 300), pencarian dan filter jenis (PDF/Excel/Word/Gambar/Lainnya) dilakukan di perangkat. Bawaan sekarang "Semua berkas". Lampiran disimpan di cloud dengan nama internal (kunci), jadi nama asli dan keterangan dicari dari data aplikasi lewat `fileLabels()` (butuh modul Kontrak dan Dokumen sudah termuat, yaitu setelah login). Bila label tidak ditemukan, tampil nama internal seperti sebelumnya. Tombol Lihat (PDF/gambar) memakai signed URL tanpa `download`. Esc menutup panel.
- Tidak ada perubahan struktur data atau SQL. Diuji di Chromium headless: Arsip Dokumen dengan data contoh (cari, grup, bulan, kosong), panel Berkas Online dengan klien Supabase tiruan (407 berkas, cari berkas di luar 300 terbaru, label lampiran Dokumen/Kontrak/CV, Esc). **Belum diuji terhadap Supabase asli**: perilaku signed URL tanpa `download` dan jumlah berkas besar perlu dikonfirmasi pemilik.
- (selesai di perbaikan-6) Ctrl+K: bila ada kata kunci (>=2 huruf), hasil paling bawah selalu berisi baris "Cari '...' di Berkas Online" (`sdraw` di `index.template.html`); memanggil `OPACloud.openFiles(kata)`, yang kini menerima parameter pencarian awal. Berkas tidak diindeks lokal (data ada di Supabase), jadi pencarian dilakukan di panel Berkas Online. Diuji dengan Supabase tiruan; belum dengan cloud asli.

## 4o. Upgrade UX Tahap 1 (v89): login, offline, bantuan pintasan, fokus keyboard
Berkas: `src/shell/ux89js.js` (baru, `{{INC:ux89js}}`), blok `<style id="ux89">` di `index.template.html`. Tidak ada perubahan data, SQL, atau modul.
- Login: kursor otomatis di Email (atau Kata sandi bila email sudah diingat), Enter di Email pindah ke Kata sandi, peringatan Caps Lock, tombol Masuk berputar saat diproses, pesan galat dibacakan pembaca layar (`role=alert`). Email terakhir diingat di `localStorage` kunci `opa-last-email` (per perangkat, tidak disinkron, tanpa kata sandi).
- Banner "Tidak ada internet" muncul di atas layar saat offline dan hilang saat online lagi.
- Tekan `?` (di luar kolom isian) untuk bantuan pintasan; Esc/klik luar menutup.
- Cincin fokus jelas untuk pengguna keyboard (`:focus-visible`), tidak muncul saat klik mouse.
- Diuji di Chromium headless: tanpa galat JS. Belum diuji setelah login Supabase asli.

## 4o2. Upgrade UX Tahap 2 (v90): pencarian Ctrl+K lebih pintar
Berkas: `src/shell/index.template.html` (`sdraw`, `sopen`, `sclose`, CSS `.sch`, `#sres mark`). Indeks data (`index()`) tidak diubah; sumber pencarian tetap sama (karyawan, kontrak, kandidat, absensi, surat, memo, arsip, therapist, BP21, slip).
- Pencarian multi-kata (semua kata harus cocok), diurutkan: nama persis > diawali > mengandung > cocok di keterangan. Kata yang cocok ditandai kuning.
- Chip filter per jenis (Karyawan, Kontrak, Surat Keluar, dst.) dengan jumlah hasil; muncul bila hasil lebih dari satu jenis. Maksimal 40 hasil.
- Saat kotak kosong: 5 pencarian terakhir (`localStorage` kunci `opa-recent-search`, per perangkat, tidak disinkron) + pintasan ke Menu Utama, 4 modul, dan Catatan & Pengingat.
- Pesan "tidak ditemukan" kini memberi saran. Ada `role="listbox"` dan label untuk pembaca layar.
- Diuji di Chromium headless dengan data contoh (urutan, chip, filter, tandai, tersimpan terakhir, tanpa galat JS). Belum diuji dengan data asli dan belum mencakup isi Berkas Online (butuh Supabase; opsi lanjutan).

## 4o3. Upgrade UX Tahap 3 (v91): Daftar Kontrak
Berkas: `src/modul/kontrak-rekrutmen.html` (blok `<script id="v91-daftar">` di paling akhir, setelah skrip utama). Kode lama TIDAK diubah: blok ini membungkus `vList` dan `lb` (`_vl`, `_lb`) lalu menambah fitur. Jangan menyisipkan kode ke tengah skrip utama modul ini: sebagian isinya berada di dalam string ber-escape dan mudah rusak.
- **Chip status** di atas tabel (Semua, Menunggu TTD, Segera Berakhir, Berjalan, dst.) dengan jumlah dan titik warna. Jumlah mengikuti filter lain (outlet/jenis/cari). Klik lagi = lepas filter status; dropdown status ikut sinkron.
- **Filter tersimpan**: tombol "+ Simpan filter" (muncul bila ada filter aktif), chip nama filter, tanda × untuk hapus. Maksimal 8, disimpan di `localStorage` kunci `opa-cd-views` (per perangkat, tidak disinkron). Tombol "Hapus filter".
- **Urutan**: terbaru (bawaan), berakhir terdekat (yang sudah berakhir di bawah), nama A-Z (`FL.sort`).
- Teks "N kontrak sesuai filter", bar aksi terpilih menempel di atas saat menggulir + tombol "Batal pilih", tombol "Hapus filter" pada status kosong.
- Diuji di Chromium headless dengan data contoh (chip, filter, simpan, terapkan, reset, urutan, bar pilihan; tanpa galat JS); `index.html` hasil build dipastikan memuat blok baru. Belum diuji dengan data kontrak asli. "Aksi massal" di menu Proses Massal belum diubah.

## 4o4. Upgrade UX Tahap 4 (v92): form Absensi dan Dokumen
Berkas: `src/modul/absensi.html` (blok `<script id="v92-form">` di akhir) dan `src/modul/dokumen.html` (blok `<script id="v92-dok">` di akhir). Kode lama tidak diubah; keduanya hanya menambah perilaku. Catatan teknis: di `dokumen.html`, `closeM` adalah `const` (tidak bisa ditimpa), jadi penjagaan dipasang lewat listener klik; `svOut` adalah function biasa.
- **Absensi** (dialog `#dg`/`#fm`): kolom salah ditandai merah dengan pesan langsung di bawahnya saat pindah kolom (Karyawan harus dipilih dari daftar, Menit terlambat minimal 1, Nomor karyawan tidak boleh ganda, kolom wajib). `novalidate` dipasang di `#fm` supaya gelembung bawaan browser tidak menimpa. Simpan ditahan bila masih ada galat dan kursor pindah ke kolom pertama yang salah. Tombol Simpan/Batal menempel di dasar dialog (sticky) dengan petunjuk "Ctrl+Enter = Simpan". Dialog dipusatkan (`margin:auto`). Logika simpan (`submitForm`: cek ganda No Clock, Simpan & tambah lagi, dll.) tidak berubah.
- **Dokumen**: validasi per kolom Surat Keluar sudah ada sejak lama (`.er`, `data-e`), jadi tidak diubah. Ditambah **Ctrl+S** = Simpan Draft saat form surat terbuka, dan konfirmasi "Perubahan surat belum disimpan. Tutup tanpa menyimpan?" bila tombol Tutup ditekan setelah ada isian yang diubah (tanda `data-dirty` di `#ff`; tidak aktif bila tidak ada perubahan).
- Diuji di Chromium headless dengan data contoh (galat, ganda, Ctrl+Enter, penahan tutup; tanpa galat JS). Belum diuji dengan data asli. Form Surat Masuk/Memo/Arsip dan penjagaan tombol Esc/klik latar belum ditangani.

## 4o5. Upgrade UX Tahap 5 (v93): Slip Gaji (PPh 21 sengaja tidak diubah)
Berkas: `src/shell/ux93js.js` (baru, `{{INC:ux93js}}`) dan blok `<style id="ux93">` di `index.template.html`. Skrip ini membungkus `slViewImp` (function biasa); `slipgaji.js` tidak diubah.
- **Import Data Gaji**: indikator 3 langkah di atas (1 Pilih file Excel, 2 Periksa data, 3 Simpan). Langkah aktif mengikuti `SL.imp` (kosong = langkah 1, ada hasil baca = langkah 2).
- **Unduh massal** (tombol `mPdf`): muncul konfirmasi berisi jumlah slip, karyawan, bulan, total gaji bersih, dan bentuk hasil (1 PDF atau ZIP per karyawan). Memakai `opaConfirm`; bila dibatalkan, tidak ada yang diunduh. Unduh 1 slip dan Cetak tidak berubah.
- **Daftar karyawan**: panah atas/bawah memilih karyawan berikutnya/sebelumnya, pratinjau ikut berganti.
- **PPh 21**: modul sudah punya "Panduan mulai cepat" (5 langkah) dan ringkasan/konfirmasi di `gen()` sebelum membuat BP21, jadi tidak ditambah apa pun agar tidak mengganggu alur pajak.
- Diuji di Chromium headless dengan 2 bulan data contoh (indikator, panah, dialog konfirmasi; tanpa galat JS). Belum diuji sampai file PDF/ZIP terunduh (butuh library dari internet) dan belum dengan data gaji asli.

## 4o6. Rekrutmen disederhanakan (v94): Input CV = langsung dipanggil interview
Berkas: `src/modul/kontrak-rekrutmen.html` (blok `<style id="v94css">` + `<script id="v94-rekrut">` di paling akhir; kode lama TIDAK dihapus, hanya ditimpa) dan `src/shell/index.template.html` (sidebar, tile, `ivBack`, `onInterviewLetter`).
- **Aturan pemilik**: setiap CV yang diinput = kandidat dipanggil interview. Tidak ada lagi tahap Application Form / CV Diterima. Status awal kandidat baru langsung `Menunggu Interview`.
- **Input CV** (`vRcn`, `rcSave`): isian utama hanya Nama, No. HP, Posisi, Outlet. Sisanya (email, domisili, pendidikan, sumber, tanggal CV, alamat, pengalaman, keahlian, catatan) ada di lipatan "Data tambahan (opsional)" yang otomatis terbuka bila Baca CV Otomatis mengisinya. Id kolom `rc_*` tidak berubah. Dua tombol: **Simpan & Panggil Interview** (simpan lalu langsung membuka form surat panggilan di DMS via `rcCall`) dan **Simpan**. Upload application form dihapus dari halaman ini. Duplikat: satu konfirmasi `opaConfirm` tanpa alasan wajib (sebelumnya modal + alasan).
- **Kandidat** (`vRck`, `rcTb`): tabel baru dengan kolom Interview (jadwal terakhir) dan **status yang diubah langsung lewat dropdown di baris** (`rc94St`), tanpa modal dan tanpa catatan wajib; perubahan tetap tercatat di riwayat kandidat. Pilihan status: Menunggu Interview, Diterima, Tidak Diterima, Kandidat Mengundurkan Diri, Proses Ditunda (status lama dari data lama tetap tampil bila ada). Tombol utama per baris: **Panggil Interview** (belum ada surat) atau **WhatsApp** (surat sudah ada, `rc94Wa` membuka wa.me dengan teks undangan dari `rcIvWa`), plus Detail.
- **Detail** (`rcOpen`): ringkas (data terisi saja, kartu Surat Panggilan, Riwayat dilipat). Panel "Pesan untuk Kandidat" (permintaan application form), kotak Application Form, Ubah Status, dan Jadwalkan Interview dihapus dari modal ini. Bila data lama punya application form terisi, tombol "Application Form" tetap muncul. Hapus kandidat = satu konfirmasi tanpa alasan (tetap soft-delete, bisa dipulihkan lewat filter Dihapus).
- **Shell**: sidebar Rekrutmen kini 4 menu (Input CV, Kandidat, Jadwal Interview, Hasil Seleksi). Menu Dashboard Rekrutmen, Application Form, dan Pengaturan Rekrutmen disembunyikan dari sidebar (halaman `rcd`, `rcf`, `rct` dan fungsinya masih ada, hanya tidak ditautkan). Tile Rekrutmen di Menu Utama membuka `rck`. Setelah surat panggilan disimpan di DMS atau tombol "← Kartu Kendali" ditekan, aplikasi kembali ke daftar Kandidat tanpa membuka modal detail otomatis (`onInterviewLetter` memberi toast).
- Tombol "Salin" kecil per kolom di Input CV (dari patch v8, class `rc-copy-btn`) disembunyikan lewat CSS agar form rapi.
- Diuji di Chromium headless (modul berdiri sendiri dengan induk tiruan, dan `index.html` hasil build): validasi, simpan, Simpan & Panggil (memanggil `callInterview` dengan data kandidat), duplikat, ubah status inline, WhatsApp dari surat, detail, hapus; tanpa galat JS. **Belum diuji** dengan data kandidat asli, dengan alur DMS sungguhan end-to-end di browser Anda, dan Baca CV Otomatis (butuh internet).
- Data lama tidak diubah: kandidat berstatus CV Diterima / Application Form Dikirim / Diterima tetap utuh; ubah lewat dropdown status bila perlu.

## 4o7. Kerangka utama baru (v95): sidebar, header, Menu Utama
> **KOREKSI (uji 2026-12-01):** bagian 4o7–4o11 menggambarkan sidebar permanen, tetapi build yang berjalan memakai **top navigation horizontal** (hasil Step 6 dan Fix A, blok CSS belakangan menimpa). Jangan mencari sidebar di tampilan; navigasi ada di bilah atas dengan dropdown.
Berkas: `src/shell/index.template.html` (blok `<style id="sh95">` PALING AKHIR; `home()`, `build()`, `NGO`), `src/shell/ui78js.js` (ditulis ulang, kecil), `src/shell/opa-cloud.js` (`ensureUserBar` + nama akun). Tidak ada perubahan data, SQL, atau modul. Blok CSS lama `hm78` dihapus; blok lain (ui75, sb80, sb84, opaui, dst.) dibiarkan dan ditimpa oleh `sh95`.
- **Sidebar permanen**, juga di Menu Utama (dulu disembunyikan di Menu Utama). Atas ke bawah: merek, "Modul" (switcher 3x2 berlabel: Absensi, Rekrutmen, Kontrak, Dokumen, PPh 21, Slip Gaji, titik kuning = ada yang perlu perhatian), "Menu Utama" dan "Ringkasan Suite" (item tetap, `data-m=-2` dan `-1`), lalu menu modul aktif **paling atas** (fungsi `NGO()` mengurutkan: modul aktif, lalu Karyawan, Laporan, Pengaturan, Lainnya). Item aktif: latar lembut + garis aksen kiri berwarna modul. Footer berupa kartu akun (avatar, nama, status sinkron) + tombol ⋯ + Kunci. Sidebar ciut (`body.sbc`) tetap ada.
- **Header**: breadcrumb (titik warna modul, Modul > Halaman), pencarian lebar (Ctrl K), ikon simpan/bantuan/pengingat/tema seragam 36 px. Tombol `#hmb` disembunyikan (digantikan item Menu Utama di sidebar; ID tetap ada).
- **Menu Utama** (`home()`): sapaan + tanggal/jam + status ("N hal perlu perhatian") + chip perhatian yang bisa diklik (maks 3 + "+N lainnya"); baris **Pintasan** (Buat kontrak, Input CV, Catat No Clock, Surat keluar, Import gaji, Proses komisi, Cari data); 6 kartu modul (ikon, deskripsi, angka metrik yang bisa diklik, info status, nomor pintasan 1-6); baris **Alat** (Ringkasan Suite, Daily Activity, Tanya AI, Catatan & Pengingat, Cadangkan, Pulihkan, Kunci). Kelas baru berawalan `hx-`; atribut klik tetap `data-ap` (kartu), `data-g="modul|menu"` (metrik, chip, pintasan), `data-h` (alat). Muat tanpa scroll di 1366x650, 1366x768, 1280x720, 1440x900, 1920x1080 (aturan `@media(max-height)` memadatkan tampilan di layar pendek).
- Perbaikan sampingan: bayangan "u89off" (banner offline) tidak lagi bocor di tepi atas; sidebar di HP kembali menjadi laci (sebelumnya `position:relative` dari sb84 menyisakan ruang kosong 280 px di kiri).
- Diuji di Chromium headless (data kosong dan data contoh yang disuntikkan, terang/gelap, 390/1366/1920 px): klik kartu/metrik/pintasan/alat/sidebar, tombol `h` dan `1-6`, Enter pada kartu, sidebar ciut, pencarian; tanpa galat JS. **Belum dilihat** dengan login Supabase asli dan data kontrak/surat sungguhan.

## 4o8. Foto profil + aksen tipis (v96)
Berkas: `src/shell/ui75js.js` (blok foto profil, menggantikan "gambar profil/logo" v77), `src/shell/index.template.html` (blok `<style id="ui96">` setelah `sh95`; teks `APPS.d`, `INF`, ringkasan `home()`), `src/shell/slipgaji.js` (`slInf`).
- **Foto profil saja**: foto hanya tampil di avatar sidebar (`#supaAv`) dan avatar Menu Utama (`.hm .pr`). Logo merek, layar login/kunci, dan ikon tab kembali ke bawaan (dulu ikut berganti). Kunci `localStorage` `opa-foto` (per perangkat, tidak disinkron); gambar lama `opa_logo` otomatis dipakai sebagai foto sampai diganti/dihapus.
- Dialog **Profil** (klik avatar atau menu ⋯ > Profil saya): foto (pilih/hapus, dipotong persegi 256 px), Nama, Jabatan, Simpan. Menggantikan dialog `ask('Profil')`.
- **Aksen tipis** (hanya CSS): garis atas bilah atas mengikuti warna modul, garis kiri kartu sapaan, garis atas kartu modul, tanda kecil di judul grup, cincin tipis di foto.
- **Teks diringkas**: deskripsi kartu modul, info status kartu, ringkasan sapaan (status cadangan dipindah dari sini; tetap ada di menu ⋯ dan popup pengingat), `slInf`. Angka pintasan 1-6 tetap berfungsi, hanya labelnya disembunyikan.
- Belum diuji dengan login Supabase asli.

## 4o9. Modul Kontrak, Absensi, Dokumen dirapikan (v96)
Teks bantuan panjang dipendekkan (`absensi.html`, `kontrak-rekrutmen.html`, `dokumen.html`; isi surat tidak diubah). `UI81` menambah garis atas tipis kartu, garis bawah judul tabel, subjudul halaman satu baris, kotak bantuan ber-garis kiri. Belum diuji dengan data asli.

## 4o10. PPh 21, Slip Gaji, Rekrutmen dirapikan (v96)
Teks bantuan dipendekkan di `pph21.html`, `slipgaji.js`, `kontrak-rekrutmen.html` (bagian kandidat); garis atas tipis di kartu PPh 21 (`UI82P`) dan Slip Gaji (`m81`). Logika pajak dan perhitungan tidak diubah. Belum diuji dengan data asli.

## 4o11. Desain 2026 (v96b)
Blok `<style id="ux26">` (setelah `ui96`) + 1 baris di `UI81`. Hanya CSS: latar netral hangat, bilah atas kaca, kartu radius 20, tombol pil tonal, tipografi `Segoe UI Variable`, info status "aman" di kartu modul disembunyikan (angka tetap tampil), baris Alat tanpa kotak, tabel modul tanpa latar judul. Belum dilihat di browser.

## 4o12. Pemeriksaan bug (v96)
- Sintaks semua skrip (kerangka + 4 modul) lolos `node --check`; tidak ada ID ganda di kerangka (`suite-embed` ganda berada di iframe berbeda, aman).
- Perbaikan: timer <= 1 dtk (poll, fold, enrich, bindFrames, dll.) kini dilewati saat tab tersembunyi (pembungkus `setInterval` di `<head>`); timer `boot` popup pengingat berhenti setelah popup tampil; judul tab menunjukkan v96.
- Temuan belum diubah (butuh keputusan pemilik): PIN bawaan DMS `2468` tertulis di kode (`dokumen.html`, `MD.pin`); `setPin` didefinisikan dua kali di kerangka (yang kedua dipakai); tabel TER bulanan belum diverifikasi; tidak ada kunci otomatis saat diam. Belum bisa diuji di browser (tanpa Supabase asli).

## 4o13. Ukuran logo/TTD di PDF Dokumen (v96)
Berkas: `src/modul/dokumen.html` (alur PDF html2pdf, sekitar `pdf-export-host`). Penyebab: sebelum render, semua `<img>` diberi `height:auto` inline, yang menimpa aturan CSS seperti `.kop img{height:20mm}` dan `.ttd img{height:24mm}` (tanpa `!important`), sehingga logo/TTD tampil sebesar ukuran aslinya. Kini `height:auto` dihapus, dan setelah aset dimuat ukuran tiap gambar dikunci ke px sesuai tampilan di kertas 210 mm. PDF Kontrak (pdf-lib, ukuran dari `getBoundingClientRect`) dan Slip Gaji (logo diskalakan ke kotak 48 pt, proporsi tetap) ditinjau dan tidak diubah. Belum diuji dengan render PDF nyata.

## 4o14. Kutipan Menu Utama (v96)
Berkas: `src/shell/quotes96.js` (data, format `"K|teks|sumber"`; K=kerja, T=tabung, H=hidup), `src/shell/q96js.js` (logika), blok CSS `.hx-qt` di `ux26`. Kutipan baru tampil tiap Menu Utama dibuka (membungkus `show(-2)`), urutan acak tanpa ulang (state di `localStorage` `opa-q-ord`, per perangkat); tombol ↻ untuk ganti manual. Disembunyikan di layar pendek (< 620 px tinggi) supaya Menu Utama tetap muat. Kutipan kitab suci berupa makna/parafrasa dengan rujukan, bukan terjemahan resmi. Menambah kutipan cukup menambah baris di `quotes96.js`.

## 4o15. Pola latar batik (v96c): DIHAPUS di v97
Blok `pt96`, pilihan "Pola latar" di dialog Profil, dan kunci `opa-pola` sudah dibuang. Jangan menambah motif/pola dekoratif lagi (permintaan pemilik: tampilan bersih profesional).

## 4o16. Tampilan bersih + teks ringkas dengan panel detail (v97)
Berkas: `src/shell/ui97js.js` (baru, `{{INC:ui97js}}`), blok `<style id="cl97">` paling akhir di `index.template.html`, konstanta `CL97` dan `INF97` (disuntik ke tiap iframe modul lewat `load(i)`), `ui75js.js` (picker pola dihapus).
- **Bersih**: tidak ada batik/titik/pola; garis aksen tipis (bilah atas, kartu sapaan, kartu modul, judul kelompok) dan gradasi dekoratif (login, Ringkasan Suite, judul, tombol, avatar, kartu modul Kontrak/Absensi/Dokumen/PPh 21) dinetralkan lewat `cl97` / `CL97`. Warna identitas tiap modul (ikon, tab aktif) dan kop surat merah-emas TIDAK diubah.
- **Teks ringkas**: `window.OPAInfo` (di `ui97js.js`) memantau halaman kerangka dan setiap iframe modul (`parent.OPAInfo.attach(document)`). Teks keterangan/bantuan >= 62 karakter otomatis tampil satu klausa pendek + ikon i; klik teks atau ikon membuka **panel samping kanan** berisi teks lengkap (Esc / klik luar / x menutup). Daftar bantuan (`ol/ul`) jadi satu baris "Judul (+N catatan)".
- **Cara menentukan teks keterangan**: (1) daftar putih selektor `KNOWN` (mis. `.v24n .hint .sub .sb .form-subtitle small`), atau (2) teks kecil (<= 13,6 px, tidak tebal) berwarna redup. Tidak menyentuh tabel, isian, kertas surat (`.paper`), pratinjau, hasil PDF, atau elemen berisi tombol/tautan. Halaman data pengguna di kerangka (Catatan, Daily, Tanya AI, Slip Gaji, Dashboard, Menu Utama) hanya memakai daftar putih. Sebelum cetak teks dikembalikan penuh (`beforeprint`).
- Menambah pengecualian: tambah selektor ke `SKIP`; menambah teks yang pasti keterangan: tambah ke `KNOWN` (di `ui97js.js`). Logika data tidak diubah.

## 4o17. Menu Utama & sidebar minimal (v97b)
`home()` di `index.template.html`: baris Pintasan dihapus; avatar hero dibuang; chip perhatian = ikon modul + angka; deskripsi kartu modul dihapus; baris Alat ikon saja (judul = tooltip). Blok CSS akhir `cl97` (bagian v97b): kutipan, info status kartu, label "Modul", subjudul merek, teks sync/nama di dasar sidebar disembunyikan; switcher modul satu baris ikon; pil simpan atas jadi titik. Pintasan angka 1-6 dan `data-g` metrik tetap berfungsi.

## 4p. Rencana tahap berikutnya (usulan, per langkah)
2. (selesai v90) Pencarian Ctrl+K lebih pintar. Sisa: menjangkau Berkas Online.
3. (selesai v91, Daftar Kontrak) Sisa: Proses Massal dan layar Rekrutmen/Kandidat.
4. (selesai v92) Form Absensi + Dokumen. Sisa: Surat Masuk/Memo/Arsip, tombol Esc.
5. (selesai v93) Slip Gaji: langkah import, konfirmasi unduh massal. PPh 21 sudah punya panduan langkah.
6. Pengecekan laptop 14 inci, mode gelap, dan akses keyboard di semua modul.

## 5. Aturan produk dari pemilik (jangan dilanggar)
- UI bahasa Indonesia. Pengguna utama: laptop 14 inci (prioritas), kadang monitor 27 inci. Menu Utama harus muat tanpa scroll.
- Aplikasi internal untuk dirinya sendiri: alur sesederhana dan sesingkat mungkin.
- DMS: tanpa persetujuan atasan; pemilik mencentang "Selesai" sendiri. Kop surat merah-emas, penuh lebar.
- Kontrak punya Arsip Kontrak sendiri (tidak digabung ke Arsip Dokumen). Database therapist (PPh 21) terpisah dari Data Karyawan, tanpa sinkron. Master Therapist menandai outlet/CV tempat BP21 dilaporkan (peringatan saja, tidak memblokir).
- Slip Gaji: NIK dan nomor rekening **tidak disamarkan**; multi-bulan dalam **satu PDF** (tanpa ZIP).
- Sidebar bisa diciutkan; banner cadangan tidak boleh menutupi isi. Tombol Cadangkan/Pulihkan dan akun tidak boleh menonjol: simpan di menu ⋯ dasar sidebar supaya sidebar penuh untuk menu modul.
- Bila kuota harian habis: hasilkan dulu yang bisa, lalu tulis catatan lanjutan.

## 6. Keamanan: catatan jujur
- PIN kunci (kerangka dan DMS, bawaan DMS `2468`) hanya pengaman layar di sisi klien, bukan pengaman data. Pengaman utama = login Supabase + RLS. Pertimbangkan mengganti PIN bawaan dan menghapusnya dari `opa_md`.
- Kunci yang tertanam di `config.js` adalah *publishable key* (aman publik). Jangan pernah menaruh secret/service_role di repo.
- Data pribadi karyawan hanya di Supabase. Jangan commit cadangan JSON (`.gitignore` menolak `*.json` hanya untuk Git CLI, bukan unggah via web GitHub).
- Belum ada CSP di `vercel.json` (aplikasi memakai skrip inline + CDN jsDelivr/cdnjs/Google Fonts). Menambah CSP butuh uji menyeluruh.
- Muat dari CDN tanpa SRI: pertimbangkan menyalin library (supabase-js, pdf-lib, dll.) ke repo.

## 7. Tugas lanjutan / belum terverifikasi
1. **Verifikasi terhadap Supabase asli** (alat bantu: ⋯ → Uji koneksi, panduan `docs/PANDUAN_UJI_SUPABASE.md`; hasil belum pernah dijalankan di Supabase asli) (login, push/pull, realtime, upload Storage, RPC yatim, retensi backup). Di sesi ini hanya struktur dan sintaks yang diperiksa; aplikasi belum dijalankan terhadap Supabase.
2. (alat ada di perbaikan-8, lihat 7d; belum diuji dengan lampiran asli) **Migrasi lampiran lokal**: cadangan JSON 2026-11-20 memuat 0 berkas lampiran (`idb` kosong) dan cadangan suite hanya mendump satu IndexedDB. Bila ada lampiran hanya di versi lokal lama, buat alat unggah massal/pemulihan lampiran ke Storage.
3. Harness untuk merge3 dan penomoran sudah ada (`tests/`, lihat 7b); uji sinkron end-to-end terhadap Supabase belum.
4. (selesai di v82) penomoran Memo HR dan Surat Masuk.
5. Koreksi nomor awal ke angka lebih kecil bisa tertimpa penggabungan "nilai terbesar" antar perangkat; bila perlu tambahkan cara resmi mereset penghitung.
6. Pesan galat lama menyebut `supabase-tambahan.sql`; isinya kini ada di `supabase-setup.sql` (ubah teks pesannya bila ingin).
7. Hindari satu berkas 2 MB: pertimbangkan memecah menjadi beberapa halaman/berkas statis dengan tetap satu kerangka.

## 7b. Uji otomatis dan deteksi nomor ganda
- `tests/uji-penomoran.js` (`node tests/uji-penomoran.js`, 30 uji): nextNo, nextMemoNo, nextIncomingNo, merge3, findDupNos. Kode diambil langsung dari `src/`, bukan salinan; bila baris `const ...=` yang diambilnya diubah namanya, harness akan gagal dengan pesan "baris tidak ditemukan".
- `findDupNos` (di blok MERGE3 `opa-cloud.js`) dipanggil di `resolveConflict` untuk kunci `opa_db` setelah penggabungan dua admin. Bila ada nomor Surat Keluar/Memo/Surat Masuk ganda, aplikasi menyimpan salinan ke `backup/` dan menampilkan peringatan berisi daftar nomornya. Data TIDAK diubah otomatis (nomor surat bisa sudah tercetak/terkirim); admin memperbaiki manual. Belum diuji dengan Supabase asli.
- Popup pengingat/lonceng (`auto()` di `src/shell/nt83js.js`) kini juga menampilkan "N nomor surat ganda" (fungsi `dupNos`, membaca `opa_db` di localStorage; menghitung nomor yang dipakai >1 surat di Surat Keluar, Memo, Surat Masuk) dengan tombol Buka ke Surat Keluar. Berlaku untuk semua sebab, bukan hanya penggabungan. Diuji di Chromium dengan data contoh bernomor kembar.
- Tampilan v96 diperiksa di Chromium headless (login ditiru, data kosong): tanpa galat JS, mode gelap benar. Rincian `docs/CHANGELOG-UJI-V96-DAN-HARNES.md`.

## 7c. Inspeksi Dokumen, PPh 21, Slip Gaji (2026-12-01, tanpa mengubah kode aplikasi)
- **Dokumen**: dibuat lewat form asli (Chromium headless) untuk semua 9 jenis surat (skk, sp, st, pkwt, mutasi, paklaring, panggilan, interview, bebas): semua tersimpan, nomor otomatis 001 per kode, nomor di pratinjau sama dengan yang tersimpan, nomor manual ganda ditolak, tidak ada nomor ganda di data. Interview wajib jam dan Bebas wajib isi surat (validasi benar).
- **PPh 21**: `tests/uji-pph21.js` (`node tests/uji-pph21.js`, 59 uji). Tabel TER A/B/C: jumlah lapisan 44/40/41 sama dengan keterangan DJP, 35 titik batas dicocokkan dengan lampiran PMK 168/2023 (ringkasan dari online-pajak.com dan pajak.go.id); semua cocok. **Belum**: seluruh baris tabel dibandingkan satu per satu dengan PDF resmi; sebagian lapisan tengah B dan C hanya diperiksa monoton dan jumlahnya. Aturan harian (<=450 rb 0%, sampai 2,5 jt 0,5%, >2,5 jt manual Ps.17, bruto >10 jt dialihkan ke TER bulanan) sesuai PMK. 6 tab tampil tanpa galat JS dan tanpa overflow halaman; tabel Outlet melebar dan bisa digeser. Import Excel, XML, dan BP21 tidak teruji (library CDN diblokir di sini).
- **Slip Gaji**: dengan 2 periode contoh: daftar, total gaji bersih (21.743.375 benar), terbilang benar, panah atas/bawah mengganti karyawan, tanpa galat JS. Unduh PDF/ZIP tidak teruji (html2pdf dari CDN). Nomor slip tampil "SG//001" pada data contoh tanpa kode unit; kemungkinan hanya artefak data contoh, perlu dicek dengan data asli.

## 7d. Alat pindah lampiran (perbaikan-8)
- `alat/ekspor-lampiran-lama.js`: snippet Console untuk aplikasi LAMA; mengekspor IndexedDB `opa_hr_dms` dan `opa_cd_files` ke `OPA-lampiran-lama-TANGGAL.json` (`{app:'opa-hr-suite',type:'lampiran',idb,cd}`, format sama dengan cadangan v2).
- Aplikasi baru: handler `#rst` (index.template.html) mengenali `type==='lampiran'` -> `lampiranMerge` -> `idbMergeF`: hanya MENAMBAH kunci yang belum ada (tidak `clear()` seperti Pulihkan biasa), lalu `supaPushAll()` + `reload()` supaya sinkron berkas mengunggah ke Storage.
- Diuji di Chromium: ekspor dari origin simulasi lama (2 berkas Dokumen, 3 Kontrak: string/objek/Blob), gabung ke aplikasi baru; berkas yang sudah ada tidak tertimpa. Unggah ke Supabase asli tidak teruji (klien tiruan). Panduan pemilik: `docs/PANDUAN_PINDAH_LAMPIRAN.md`.

## 8. Cara menguji cepat setelah perubahan
1. `python3 build.py` lalu buka `index.html` di Chrome/Edge (atau situs Vercel preview).
2. Login → pastikan 4 modul termuat, status sinkron tidak merah.
3. Buat satu Surat Keluar (Otomatis) dan satu manual; periksa nomor berikutnya menyambung.
4. Buat cadangan JSON dan pulihkan di profil browser bersih untuk memastikan data utuh.

---
# Perbaikan L — Dashboard
31. Logo bilah atas disejajarkan dengan menu (sebelumnya ±3 px lebih rendah), tepi bilah atas sejajar isi halaman, kontras Dashboard mode gelap, format tanggal Antrean, label sinkronisasi, label Inggris dihapus. Rincian: `docs/CHANGELOG-FIX-L-DASHBOARD.md`. Blok CSS: `<style id="dash-l">` (paling akhir di `index.template.html`).

---
# Perbaikan 2 — Judul halaman Dokumen
32. (Perbaikan 2) Halaman Dokumen (Surat Keluar, Surat Masuk, Memo HR, Arsip, Master Data, Laporan, Karyawan, Outlet, Audit Log, Pengaturan) kini punya judul + keterangan singkat, selaras dengan Absensi/Kontrak. Berkas: `src/modul/dokumen.html` (blok `<style id="opa-pgt">`, tabel `PGT` di `render()`). Tampil hanya di dalam kerangka (`body.emb`). README dan catatan `config.js` diluruskan. Rincian: `docs/CHANGELOG-PERBAIKAN-2-DOKUMEN.md`.
33. (Perbaikan 3) PPh 21: judul halaman seragam, isian TIN/NITKU/Nama KTP tidak lagi terpotong, hitungan "Outlet (N)" dinamis. Rincian: `docs/CHANGELOG-PERBAIKAN-3-PPH21.md`.

---
# Step 10 — UI Dokumen
34. Blok `DB102` (`const DB102` di `index.template.html`, disuntik di `load(i)` untuk indeks 2): aksen teal seragam, kartu statistik netral 4 x 2, tombol/isian/chip/tabel diselaraskan. Kertas surat tidak diubah. Rincian: `docs/CHANGELOG-STEP10-MODUL-DOKUMEN.md`.

---
# Step 11 — UI PPh 21
35. Blok `DB103` (`const DB103` di `index.template.html`, disuntik di `load(i)` untuk indeks 3): lebar 1360 px, kartu outlet netral, kartu/tabel/isian diselaraskan. Logika pajak tidak diubah. Rincian: `docs/CHANGELOG-STEP11-MODUL-PPH21.md`.

---
# Step 12 — UI Slip Gaji
36. Blok `<style id="db104">` di `index.template.html` (setelah `m81`): judul ber-garis aksen, panel/daftar diselaraskan. `slipgaji.js` tidak diubah. Rincian: `docs/CHANGELOG-STEP12-SLIP-GAJI.md`.
