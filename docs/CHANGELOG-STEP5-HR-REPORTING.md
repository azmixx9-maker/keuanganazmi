# OPA HR Admin Corp Tools — Step 5: HR Reporting Center

## Tujuan

Menyediakan laporan administrasi HR lintas modul dari data tersimpan yang dapat difilter dan diekspor, dengan batas data karyawan dan therapist tetap terpisah.

## Perubahan

- Menambahkan menu **HR Reporting Center** pada kelompok Laporan.
- Menambahkan tab Ikhtisar, Karyawan & Kontrak, Rekrutmen, Absensi, Dokumen, dan Terapis · PPh 21.
- Menambahkan filter tanggal, outlet/unit, status, dan pencarian sesuai data kategori.
- Karyawan & Kontrak: ringkasan jumlah master, karyawan bergabung dalam rentang, dan kontrak yang mulai dalam rentang.
- Rekrutmen: menghitung kandidat aktif berdasarkan tanggal CV diterima serta menampilkan posisi, outlet, status, sumber, dan interview bila tersedia. Data kandidat yang dihapus dari daftar aktif tidak ikut laporan.
- Absensi: menampilkan kasus No Clock berdasarkan tanggal kejadian serta keterlambatan dengan basis periode kerja 26–25. Rentang parsial hanya memakai rincian tanggal pada `hari[]`; agregat historis tanpa rincian tidak dibagi rata dan tidak dimasukkan pada bagian parsial.
- Dokumen: menggabungkan ringkasan surat keluar, surat masuk, dan memo HR dari DMS berdasarkan tanggal catatan.
- Therapist/PPh 21: membaca arsip `ar:` dari localForage dan menampilkan ringkasan outlet/periode, baris therapist terproses, bruto, PPh, batch, dan status. Tidak memuat nama/NIK therapist.
- Menambahkan ekspor CSV UTF-8 BOM (Excel-compatible) untuk tiap kategori serta cetak PDF A4 landscape untuk kategori yang sedang dibuka.
- Laporan bersifat read-only dan tidak mengubah data pada modul sumber.

## Batasan yang dipertahankan

- Master Karyawan dan kontrak tetap menggunakan sumber ContractDesk (`opa_contractdesk_v2`).
- Data absensi tetap dibaca dari modul Absensi (`ohm-v16-kasus`, `opa-hr-suite-v1-late-cases`).
- Data dokumen tetap dibaca dari `opa_db`.
- Data therapist tetap dibaca dari arsip PPh 21 `ar:` melalui localForage milik modul PPh 21.
- Tidak menambah key penyimpanan, tabel Supabase, skema database, sinkronisasi otomatis, atau proses mutasi data.
- Ekspor tidak memasukkan NIK, HP, alamat, data rekening, lampiran, dan isi CV.

## Basis filter

| Kategori | Basis tanggal |
|---|---|
| Karyawan bergabung | Tanggal bergabung pada master karyawan |
| Kontrak | Tanggal mulai kontrak |
| Rekrutmen | Tanggal CV diterima |
| No Clock | Tanggal kejadian |
| Keterlambatan | Periode kerja 26 bulan sebelumnya–25 bulan berjalan |
| Dokumen | Tanggal surat/memo/diterima |
| Terapis PPh 21 | Bulan dan tahun arsip |

## Pemeriksaan

Build dilakukan ulang dari `src/` melalui `build.py`. Skrip inline hasil build dan HTML standalone harus diperiksa dengan `node --check`, ZIP diverifikasi dengan `unzip -t`, dan tidak boleh menyertakan file backup JSON. Uji visual serta data aktual Supabase tetap perlu dilakukan sebelum deployment produksi.
