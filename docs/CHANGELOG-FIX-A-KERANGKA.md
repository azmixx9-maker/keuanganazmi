# Perbaikan A — Kerangka (bilah atas, token, dialog, KPI Dashboard)

Sumber perbaikan: blok CSS baru `db100-shell` (akhir `src/shell/index.template.html`) + 1 baris di `src/shell/ux46js.js`. Blok lama tidak dihapus.

## Bug yang ditemukan dan akar masalahnya
1. **Token warna inti kosong (akar banyak bug "tanpa gaya")**: `opaui` mendefinisikan `--bg:var(--u-bg)` sedangkan `erp98` mendefinisikan `--u-bg:var(--bg)` → siklus, semua `--bg/--sf/--ink/--mu/--ln/--ns/--br/...` tidak valid. Akibatnya popup notifikasi transparan, tombol tak bergaya, dsb. Diperbaiki dengan nilai literal terang & gelap.
2. **Bilah atas bertumpuk di 1280–1440 px**: total lebar nav + aksi melebihi layar. Kolom pencarian menimpa "Keuangan/Tools".
3. **Teks pencarian ganda** ("Cari data Cari."): label asli + `::after` lama sama-sama tampil.
4. **"Unduh cadangan" menimpa tombol `?`**: tombol status simpan dipaksa 36 px tetapi labelnya dipaksa tampil. Kini berupa titik status; teksnya jadi tooltip + aria-label.
5. **Dialog bantuan (`?`) jatuh tak bergaya ke dasar halaman**: `#kb-ov` tidak punya `position:fixed`.
6. **KPI Dashboard 4 kolom dengan 2 kartu yatim** → grid 3 × 2 (2 kolom di ≤900 px).

## Hasil uji (Chromium headless, data kosong, Supabase diblokir)
Tumpang tindih elemen bilah atas diukur: 0 di 1180, 1280, 1366, 1440, 1536, 1920 px. Mode gelap dicek di 1366 px.
**Belum teruji**: lebar 1024 px (nav bergulir, ada sisa tumpang tindih kecil), data nyata, modul di dalam iframe (diperiksa di langkah berikutnya).

---
# Perbaikan B — Lebar konten seragam & Menu Modul

7. **Lebar konten tidak seragam antar halaman** (Dashboard 1240, Kontrak 1056, Dokumen 928 karena centering ganda margin + padding 123 px, Absensi 1264, Reporting 1306, Slip 1120). Kini semua halaman data: konten 1240 px, terpusat (mulai x=63 di layar 1366). Kontrak/Rekrutmen/Tarif/Outlet (`#view`), Absensi (`main#main`), dan Dokumen (`#view.pg`) disuntik CSS lewat skrip `db100m` (pola sama seperti `ux43`); Automation, Reporting, Slip Gaji, dan Menu Modul lewat blok `db100-shell`. Halaman bacaan (Daily, Catatan, Tanya AI) tetap 980 px.
8. **Menu Modul**: kartu diregangkan mengikuti tinggi layar sehingga ada ruang kosong di tengah tiap kartu → kini tinggi mengikuti isi.

## Hasil uji
44 halaman menu dibuka di 1366 px (terang) dan 8 halaman terpilih (gelap): tidak ada overflow horizontal.
**Belum teruji**: modul PPh 21 / Keuangan (Ringkasan, Proses Komisi, Master Therapist, Outlet BP21, Riwayat BP21, Cadangan) — memuat library `localforage` dari CDN yang diblokir di lingkungan uji, sehingga hanya tampil kerangka pemuatan. Perlu dicek di Chrome Anda.
Belum dirapikan: form Master DMS / Pengaturan DMS (kartu sempit 560–640 px dengan input file bawaan browser) dan konten dalam di modul (tabel/form panjang) — dijadwalkan sebagai langkah berikutnya.

---
# Perbaikan C — Master DMS & Pengaturan DMS
9. Kartu di Tools > Master DMS / Pengaturan DMS (560–640 px) dilebarkan ke 860 px; tombol "Choose File" bawaan browser diberi gaya seragam (radius 8, font aplikasi). Lewat skrip `db100m`. Diuji 1366 px terang. Belum diuji: mode gelap halaman ini, upload tanda tangan sungguhan.

---
# Perbaikan D1 — Kontrak & Rekrutmen: tabel Master Data Karyawan
10. Kolom "Tipe kerja", "Bergabung", "NIK / KTP", dan "Status kontrak" pada tabel di modul Kontrak tidak lagi terpecah jadi 2 baris ("01 Feb / 2025"). Lewat skrip `db100m` (fungsi `nowrapCols`, dijalankan ulang tiap halaman dirender via MutationObserver). Diuji di 1366 px terang dengan 5 data karyawan contoh + 5 kontrak; 15 halaman modul dibuka, tidak ada overflow horizontal.
**Belum diperiksa di D**: modal Tambah Karyawan / Buat Kontrak, halaman Kandidat (rck, rcn, rci), mode gelap, dan di dalam shell asli (uji D1 dilakukan pada modul berdiri sendiri).

---
# Perbaikan D2 — Kontrak & Rekrutmen: modal dan form
11. Tombol di footer modal (mis. "Simpan" pada Tambah karyawan) tampil berfont Arial karena `#mf` memakai kelas `.ft` yang bentrok dengan aturan cetak `.ft`. Kini memakai font aplikasi (db100m).
Diperiksa tanpa masalah: modal Tambah karyawan (lebar 680 px, 2 kolom) dan form Buat Kontrak (4 bagian + ringkasan THP di kanan) di 1366 px terang. Belum diperiksa: modal lain (Detail kontrak, Perpanjang, pratinjau), mode gelap.

---
# Perbaikan D3 — Kontrak & Rekrutmen: halaman Kandidat
12. Input CV: tombol "Choose File" bawaan browser kini bergaya seragam (aturan file-input diperluas ke seluruh `#view` modul, bukan hanya Dokumen).
13. Footer modal (Detail kandidat dsb.): tombol Tutup/Edit/Hapus kini teks di tengah, lebar minimal 72 px (sebelumnya rata kiri, font Arial).
14. Tabel modul: jarak antarkolom +14 px (No. HP tidak lagi berdempet dengan Posisi).
Diperiksa di 1366 px terang dengan 6 kandidat contoh: Kartu Kendali, Input CV, modal Detail, Jadwal Interview (kosong) — tanpa overflow horizontal. Belum diperiksa: Application Form Terisi, Kandidat Diterima/Tidak Diterima, Pengaturan Recruitment, modal Panggil Interview, mode gelap.

---
# Perbaikan D4 — sisa D: Kandidat, modal, mode gelap
15. Dropdown status di Kartu Kendali Kandidat: teks terpotong ("Application Form Diterim") → lebar maks 190 → 236 px. Di mode gelap, dropdown berwarna pastel terang → varian gelap (hijau/merah/oranye) untuk `prefers-color-scheme:dark` dan `data-theme=dark`.
16. Modal Detail kontrak: jarak antarbaris 14 px (badge "Berjalan" tidak lagi menempel pada label di bawahnya).
17. Pengaturan Rekrutmen: isi template pesan tampil monospace (aturan `font:13px/1.5 inherit` tidak valid) → memakai font aplikasi.
Diperiksa (1366 px, terang + gelap, data contoh 3–5 kontrak/kandidat): Dashboard Rekrutmen, Application Form Terisi, Pengaturan Rekrutmen, Daftar Kontrak, Master Karyawan, Kartu Kendali, modal Detail kandidat, modal Detail kontrak, Jadwal Interview. Tidak ada overflow horizontal.
**Belum diperiksa**: modal Perpanjang / Riwayat karyawan, halaman Kandidat Diterima/Tidak Diterima (menu shell), Proses Massal, Master Upah dengan data banyak, dan lebar 1024 px. Pengujian dilakukan pada modul berdiri sendiri dengan CSS `db100m` disuntikkan, bukan di shell penuh.

---
# Perbaikan E — Absensi dan Dokumen
18. **Regresi dari langkah C diperbaiki**: aturan lebar 860 px kena ke semua kartu Dokumen (Surat Keluar/Masuk, Memo, Arsip, Laporan, Outlet, Audit Log) sehingga kartu daftar lebih sempit dari toolbar di atasnya. Kini 860 px hanya untuk kartu berisi form (Master Data, Pengaturan) — lewat `:has(input,textarea)`.
19. Aksen per-bagian (Absensi: teal/indigo/oranye/hijau; Dokumen: teal/indigo/oranye/hijau) disatukan ke teal merek (`--m:var(--m1)`), termasuk judul bergaris aksen, tombol utama, dan item menu aktif. **Keputusan desain** — bila ingin warna per-bagian kembali, hapus baris `html:root body[data-v]` dan `.nv.on` di blok `db100m`.
20. Tombol "Hapus pejabat" (Master Data Dokumen): teks merah di atas gradasi merah, nyaris tak terbaca → latar merah muda/teks merah (terang) dan varian gelap.
21. Input file (`Choose File`) di Dokumen mode gelap berlatar putih → memakai variabel kartu Dokumen (`--cd`, `--tx`, `--bd`).
Diperiksa 1366 px terang + gelap, dengan 4 karyawan / 4 No Clock / 4 keterlambatan contoh: Absensi (Ringkasan, No Clock, Terlambat, Surat ke PIC, Karyawan) dan Dokumen (Dashboard, Surat Keluar/Masuk, Memo, Arsip, Master Data, Laporan, Karyawan, Outlet, Audit Log, Pengaturan). Tanpa overflow horizontal.
**Belum diperiksa**: Dokumen dengan data surat nyata (tabel panjang), modal pembuatan surat / pratinjau PDF, impor CSV Absensi, FAB (tombol +) yang indigo di Kontrak/Absensi tetapi teal di Dokumen (sesuai PANDUAN_UIUX = biru; belum diseragamkan), lebar 1024 px.

---
# Perbaikan F2 — Keuangan / PPh 21: Outlet, lebar halaman, teks ringkas
22. **Tabel Outlet: isi input terpotong** (kode, nama, TIN 16 digit, NITKU 22 digit tidak terbaca utuh; TIN/NITKU dipakai untuk BP21 ke Coretax). Kolom diberi lebar minimum (kode 208, nama 192, TIN 162, NITKU 222, alamat 116, awalan 90 px) lewat `db100m`. Diukur: 0 dari 30 input terpotong, tabel 1206 px di kartu 1238 px, tanpa gulir.
23. **Lebar halaman Keuangan/PPh 21 tidak seragam**: `<main>` modul dibatasi 1120 px (aplikasi lain 1240 px konten). Kini 1304 px dengan padding 32 px (konten 1240, mulai x=63 di 1366 px). Aturan hanya aktif pada modul yang memiliki `.colbtn` (khusus PPh 21) sehingga Dokumen/Absensi/Kontrak tidak berubah.
24. **Ringkasan teks keterangan (`ui97js.js`, fungsi `short`) memotong di dalam tanda kurung** sehingga kurung buka tertinggal: "Semua data (master therapist, lokasi, arsip". Kini ditutup "…)" bila kurung tidak berpasangan. Berlaku di semua modul; teks tanpa kurung tidak berubah (diuji 4 kasus).
**Koreksi dari F1**: di shell asli sidebar ungu modul disembunyikan dan aksen PPh 21 sudah teal; temuan "aksen indigo" F1 hanya terjadi pada modul berdiri sendiri. Kartu "Penyimpanan online/Pindah ke laptop lain" ternyata berisi teks ringkas dengan ikon (i), bukan kosong.
**Cara uji F2**: shell penuh (`index.html`) di Chromium 1366 px, terang dan gelap (tema lewat kunci `opa-suite-theme`), 4 therapist contoh, `localforage`/`Fuse`/`XLSX` diganti tiruan (jszip asli), Supabase diblokir. Enam tab PPh 21 tanpa overflow horizontal dan tanpa error konsol.
**Belum diperiksa**: upload Excel, generate BP21, penyimpanan IndexedDB asli (perlu Chrome Anda), tab Riwayat File dengan arsip, Proses Komisi dengan data, Master Therapist (kolom Nama KTP terpotong, kolom kanan perlu gulir), Slip Gaji, lebar 1024 px.

---
# Perbaikan F3 — Master Therapist (laptop)
25. **Master Therapist**: kolom Nama KTP, Tempat/Tgl lahir, dan Alamat KTP tidak lagi terpotong (Nama KTP min 232 px, Tempat/Tgl lahir 176 px, Alamat 280 px). Kolom **Kode** dan **Nama panggung** dibuat menempel di kiri saat tabel digulir ke samping, jadi baris tetap dikenali. Lewat `db100m`. Diuji 1366 px terang + gelap dengan 3 therapist contoh: 0 input terpotong.

# Perbaikan G — Tampilan HP (≤760 px)
26. **Bug**: di HP menu navigasi (Kontrak, Rekrutmen, dst.) lebarnya 0 sehingga tidak terlihat, tombol Kunci terdorong keluar layar, dan semua halaman bisa tergeser ke samping (423 px > 390 px). Kini baris 1 = logo + tombol aksi, baris 2 = menu yang bisa digeser; tombol bantuan keyboard (?) disembunyikan di HP. Blok `G.` di `db100-shell`. Tidak mengubah tampilan laptop. Diuji 390 px: tanpa overflow, dropdown terbuka normal.
**Belum diperiksa di HP**: isi modul (Kontrak, Absensi, Dokumen, PPh 21) di dalam iframe; di 768 px masih ada overflow kecil di Hapus Kontrak, Keterlambatan, Surat ke PIC.

**Cara uji (sesi ini)**: Chromium headless, library CDN ditiru, popup pengingat ditutup otomatis. Seluruh 44 menu dibuka di 1366 px (0 error konsol, 0 overflow). Slip Gaji diuji dengan 2 periode × 6 karyawan contoh, terang + gelap.

---
# Perbaikan H, I, J — khusus PC
27. **H. Monitor lebar**: di layar ≥1700 px isi aplikasi tampak kecil dan hanya memakai ±65% lebar. Kini diperbesar otomatis (CSS `zoom`: 1.15× di ≥1700, 1.25× di ≥1850, 1.4× di ≥2200, 1.6× di ≥2500 px), termasuk isi modul di dalam iframe. Tinggi `body` dikompensasi (`100vh/zoom`) sehingga tidak ada gulir ganda. Layar ≤1699 px (laptop 1280/1366/1440/1536) tidak berubah. Jika ingin lebih kecil/besar, ubah angka zoom di blok `H.` pada `db100-shell`.
28. **I. Jendela PC sempit (761–1180 px)**: teks nama aplikasi di pojok kiri disembunyikan (logo tetap) agar semua menu muat, termasuk "Tools" (di 1024 px sebelumnya tertutup).
29. **J. Pencarian (Ctrl+K)**: inisial "K&" / "C&" untuk "Kontrak & Rekrutmen" / "Catatan & Pengingat" → "KR" / "CP" (fungsi `ini` kini melewati simbol).
**Diuji**: tumpang tindih bilah atas diukur 0 di 1024, 1100, 1180, 1280, 1366, 1440, 1536, 1920, 2560 px; 44 halaman dibuka di 1280, 1536, 1920 (terang) dan 1920 (gelap): 0 error, 0 overflow. Dropdown menu dan overlay pencarian diperiksa di 1920 px.
**Catatan desain (belum diubah)**: warna aksen masih campuran sesuai PANDUAN_UIUX (biru di Dashboard/Kontrak/Absensi, teal di bilah atas/Slip, hijau di PPh 21, emas di judul Dokumen). Bisa diseragamkan di langkah berikutnya bila diinginkan.

---
# Perbaikan K — Warna aksen diseragamkan ke teal merek
30. Aksen biru (#2563eb dkk) di Dashboard, Kontrak/Rekrutmen, Absensi, dan Dokumen diganti teal merek (#0d6972; gradasi #0b5d66→#138490; mode gelap #68c5c6), sama dengan bilah atas dan Slip Gaji. Lewat penggantian warna pada blok `DB99`, `DB101`, dan gaya Dashboard (`#dsi`) di `index.template.html`. Diuji 1366 px terang + gelap: Dashboard, Daftar Kontrak, Absensi, Dokumen. Belum diperiksa: PPh 21 (tetap hijau), status/badge biru lain (sengaja tidak diubah). Untuk kembali ke biru: balik penggantian warna di tiga blok tersebut (lihat daftar hex di atas).

---
# Perbaikan L — Avatar akun & bilah atas (basis M3)
31. **Avatar akun (mis. "AZ") turun dari bilah atas**: sisa gaya sidebar lama (margin-top 8px + padding-top 12px + garis atas) masih menempel di `#supaUserBar`, sehingga avatar turun ±16 px dan teks "Sinkron ✓ ..." meluber ke bawah bilah. Kini avatar 34×34 sejajar dengan ikon lain (selisih 0 px), teks status di bilah disembunyikan (status tetap terlihat lewat titik status `#svb` dan menu akun). Blok `L.` di `index.template.html`.
32. **Menu "Tools" menimpa kotak "Cari data"** di layar ±1500–1920 px: batas lebar isi bilah atas dinaikkan 1240 → 1480 px (`L2`). Di jendela 761–1080 px jarak antar elemen dirapatkan.
**Diuji** (avatar contoh dipasang): tumpang tindih 0 dan menu tidak terpotong di 1024, 1060, 1100, 1180, 1280, 1366, 1440, 1500, 1536, 1600, 1680, 1920, 2560 px. Belum diuji dengan login Supabase asli dan foto profil.

---
# Perbaikan M — Tombol berdampingan di sel tabel
33. Di tabel dengan dua tombol sejajar dalam satu sel (mis. Karyawan: "Buat kontrak" + "Ubah"), tombol kedua ±6 px lebih tinggi dan hanya berjarak 3 px. Kini sejajar vertikal dan berjarak 8 px (`db100m`, `td>.btn`). Diuji 1366 px dengan 8 karyawan contoh.
**Hasil uji tombol otomatis**: seluruh 44 halaman, ±25 tombol/kontrol per halaman diklik: 0 error JavaScript (tombol hapus/kunci/impor/ekspor/cetak dilewati). Dashboard, Karyawan dengan data tampil normal.
**Catatan**: tombol + (pojok kanan bawah) menutupi sebagian baris tabel paling bawah saat layar pendek; gulir tabel sedikit untuk melihatnya. Belum diubah.

---
# Perbaikan N — Satu warna aksen teal di semua modul & pencarian
34. Setiap modul masih punya warna aksen sendiri (Kontrak merah muda `--u-br:#B83A74`, Rekrutmen ungu, Absensi cokelat, dll.), terlihat pada pilihan aktif (mis. "PKWT", "12 bln"), tombol "Simpan & ekspor PDF", dan chip "Semua" di pencarian. Kini semua memakai teal (`#0d6972`, mode gelap `#68c5c6`):
   - **Isi modul (iframe)**: blok `N.` di `db100m` mengganti `--u-br`, `--br`, `--m*`, `--s*`, `--c`, `--ac`, `--v24*`, `--sx-*` (selector `html:root:root:root:root`, juga `body[data-v]`).
   - **Shell**: blok `N2.` mengganti `--m2..--m6`/`--s2..--s6`, dan `body[class*='a-']{--ac}` untuk halaman Absensi.
   Warna status (hijau berhasil, kuning peringatan, merah galat) sengaja tidak diubah.
**Uji fungsi dengan data contoh (1366 px)**: Tambah karyawan (tersimpan, tampil di tabel); Buat Kontrak (validasi "Pilih karyawan terlebih dahulu" muncul bila kosong; setelah karyawan dipilih, draft tersimpan di data); Daftar Kontrak (2 kontrak tampil dengan status & masa berlaku); Catatan baru (tersimpan, hitungan jadi 1); pencarian Ctrl+K (menemukan karyawan & terapis); ganti tema terang/gelap. Seluruh 44 halaman dibuka ulang: 0 error, 0 overflow.
**Belum diuji fungsi**: tombol Cetak/PDF/ZIP, impor Excel/CSV, Supabase/login/foto profil, Absensi & Dokumen dengan data (perlu dicoba langsung di Chrome).
