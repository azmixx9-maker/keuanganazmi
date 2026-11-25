# OPA HR Admin Corp Tools — Step 4: HR Automation Center

## Tujuan

Mengurangi pekerjaan berulang Admin HR dengan memanfaatkan master karyawan yang sudah ada, memperjelas sinkronisasi terkontrol ke modul terkait, menampilkan daftar tindak lanjut kontrak, serta menyediakan rekap yang dapat diekspor.

## Perubahan

- Menambahkan halaman **HR Automation Center** pada kelompok menu Laporan.
- Menampilkan ringkasan total karyawan, kontrak perlu perpanjangan (≤30 hari), kontrak berakhir, menunggu tanda tangan, dan data kontrak yang perlu dilengkapi. Angka dihitung langsung dari Master Data Karyawan/ContractDesk.
- Menambahkan ringkasan dan tombol menuju pratinjau sinkronisasi master karyawan ke DMS dan Absensi. Proses sinkronisasi tetap manual-terkontrol dan tidak menimpa data yang sudah terisi.
- Memperbarui pemetaan `dmsMap()` agar tanggal akhir kontrak terbaru yang bukan draft/dibatalkan dapat disalin ke field `akhir` DMS ketika field tujuan masih kosong.
- Menambahkan rekap satu baris per karyawan dengan filter pencarian, outlet, dan status kontrak.
- Menambahkan ekspor CSV ber-BOM agar dapat dibuka di Excel serta tampilan cetak A4 landscape untuk Save as PDF.
- Rekap ringkas tidak memuat NIK, nomor HP, atau alamat. Data Therapist/PPh 21 tidak disertakan.
- Menegaskan bahwa pengingat dihitung ketika aplikasi dibuka/halaman diperbarui; tidak ada notifikasi latar belakang saat browser ditutup.

## Batasan yang dipertahankan

- Master karyawan tetap menggunakan `opa_contractdesk_v2`.
- Salinan Absensi tetap menggunakan penyimpanan modul Absensi dan hanya diperbarui melalui sinkronisasi terkontrol.
- Data DMS tetap menggunakan penyimpanan DMS; sinkronisasi menambah data baru/melengkapi kolom kosong sesuai mekanisme sebelumnya.
- Master Therapist PPh 21 tetap terpisah dan tidak digabung, tidak disalin ke Absensi/DMS dari halaman ini, serta tidak masuk ke rekap.
- Tidak mengubah skema Supabase, key penyimpanan, struktur backup, template kontrak, rumus upah/komisi, perhitungan PPh 21, maupun generator PDF dokumen.

## Ekspor

- CSV: Excel-compatible, data personal sensitif (NIK, HP, alamat) tidak disertakan dalam rekap ini.
- PDF: gunakan Cetak / Simpan PDF lalu pilih Save as PDF pada dialog print browser.

## Pemeriksaan

Build dilakukan ulang dari `src/` melalui `build.py`. Pemeriksaan sintaks JavaScript dilakukan untuk semua skrip inline hasil build. Perlu uji browser dan sinkronisasi Supabase di lingkungan pengguna sebelum deployment produksi.
