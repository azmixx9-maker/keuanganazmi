# OPA HR Admin Corp Tools — Step 3: Master Data Karyawan

## Batas data yang dipertahankan

- **Master Data Karyawan** untuk karyawan OHM/outlet tetap menggunakan master ContractDesk yang sudah ada: `localStorage` `opa_contractdesk_v2` (`S.emp`). Ini menjadi sumber utama identitas karyawan untuk proses kontrak.
- **Absensi** tetap memakai salinan operasional terpisah (`ohm-v16-karyawan`). Sinkronisasi karyawan ke Absensi tetap berupa proses tersendiri.
- **Master Terapis** tetap dikelola oleh modul PPh 21 melalui penyimpanan `localforage` miliknya (master, alias, lokasi, ignore, dan arsip).
- Tidak ada penggabungan, impor otomatis, atau sinkronisasi antara data Karyawan dan data Terapis. Pencarian global menampilkan keduanya sebagai kategori berbeda.

## Perubahan Step 3

- Memperjelas kelompok navigasi menjadi **Master Data → Master Data Karyawan**.
- Memperbarui halaman master karyawan dengan ringkasan total data, status kontrak, pencarian lintas kolom, filter outlet/status, tabel identitas dan penempatan, serta aksi edit/buat kontrak.
- Menambahkan validasi nomor karyawan dan NIK agar tidak tersimpan ganda saat input manual.
- Impor CSV melewati baris dengan nomor karyawan atau NIK yang sudah ada, serta menampilkan jumlah baris yang dilewati.
- Pencarian global menggunakan kategori **Karyawan** dan **Terapis · PPh 21** secara terpisah.
- Menambahkan penjelasan pada master Terapis bahwa data tersebut khusus untuk komisi/PPh 21 dan bukan Master Data Karyawan.
- Memperjelas keterangan sinkronisasi agar hanya data karyawan yang disalin ke daftar Absensi/DMS; data Terapis tidak ikut.

## Yang tidak diubah

- Tidak mengubah skema Supabase, kunci penyimpanan, format arsip, atau struktur database PPh 21.
- Tidak menggabungkan atau memindahkan rekaman yang sudah ada.
- Tidak mengubah rumus kontrak, absensi, komisi, PPh 21, slip gaji, ataupun proses PDF.

## Pemeriksaan

Build `index.html` dilakukan ulang dari sumber `src/`. Pemeriksaan sintaks JavaScript dilakukan pada skrip inline hasil build. ZIP proyek dan HTML standalone disediakan terpisah. Uji browser penuh dan transaksi Supabase produksi tetap perlu dilakukan sebelum mengganti versi live.
