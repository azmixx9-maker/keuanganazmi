# OPA HR Admin Corp Tools — Step 2: HR Admin Workbench

## Arah produk yang dikunci
Aplikasi ini ditujukan sebagai **alat kerja pribadi Admin HR** untuk mengurangi pekerjaan administratif yang sebelumnya dilakukan manual. Ini bukan portal HRIS untuk karyawan, atasan, atau manager. Tidak ditambahkan Employee Self Service, portal pengajuan karyawan, dashboard atasan, approval berjenjang, workforce planning, atau organizational analytics yang tidak diperlukan.

## Yang diubah
- Halaman awal setelah seluruh modul siap diarahkan ke **Dashboard HR** (HR Admin Workbench), bukan launcher Menu Modul.
- Brand OPA pada sidebar kembali ke Dashboard HR; tombol di header menjadi **Menu Modul** untuk membuka launcher modul.
- Dashboard dirancang ulang agar berorientasi pekerjaan harian Admin HR:
  - Ringkasan data karyawan tercatat, kontrak perlu dicek, kandidat aktif, kasus absensi, dokumen tertunda, dan item PPh 21 yang perlu diperiksa.
  - Aksi cepat ke proses yang sudah tersedia: buat kontrak, input CV, catat No Clock, surat keluar, proses PPh 21, dan import slip gaji.
  - Antrean tindak lanjut berurutan berdasarkan status/tenggat yang tersimpan: kontrak berakhir/akan berakhir, tanda tangan kontrak, kasus absensi, surat masuk/keluar, dan arsip PPh 21.
  - Monitoring enam modul utama, status backup lokal, dan status sinkronisasi yang dibaca dari indikator aplikasi.
- Teks layar login diselaraskan dengan penggunaan satu workspace Admin HR.
- Gaya dashboard baru responsif untuk desktop, laptop, tablet, dan layar kecil; tetap mengikuti tema terang/gelap dan preferensi reduced motion.

## Prinsip data dan batasan
- Tidak membuat angka contoh atau metrik yang tidak didukung sumber data.
- Angka dashboard dibaca dari fungsi/data modul yang sudah ada (`Kontrak/Rekrutmen`, `Absensi`, `DMS`, `PPh 21`, dan `Slip Gaji`).
- Tidak mengubah nama key localStorage, IndexedDB stores, format backup/restore, skema Supabase, RLS, alur autentikasi, konfigurasi koneksi, rumus pajak/payroll, penomoran dokumen, atau layout PDF/cetak.
- Antrean adalah ringkasan tindak lanjut dari status yang tercatat; bukan approval workflow baru dan bukan pengganti pengecekan data di dalam modul.

## Validasi yang dilakukan
- `python3 build.py` berhasil menghasilkan `index.html`.
- Semua inline JavaScript di hasil build lolos pemeriksaan sintaks Node.js.
- File JavaScript shell terpisah lolos `node --check`.
- Pemeriksaan visual browser dan transaksi Supabase dengan akun produksi belum dapat diselesaikan pada sesi build ini. Sebelum mengganti versi live, uji login, semua aksi cepat, navigasi antrean, sinkronisasi, backup/restore, dan output PDF pada data kerja.

## Arah step selanjutnya
Tahap berikutnya dipersempit sesuai kebutuhan Admin HR, bukan membangun HRIS enterprise lengkap:
1. **Step 3 — Data Karyawan & Pencarian:** rapikan master karyawan sebagai pusat data, deteksi duplikasi, dan sinkronisasi antar modul tanpa menggandakan input.
2. **Step 4 — Otomasi Administrasi HR:** template surat/kontrak, reminder, checklist proses, dan pengisian data berulang untuk mempercepat pekerjaan Admin HR.
3. **Step 5 — Laporan Kerja HR:** rekap kontrak, absensi, dokumen, rekrutmen, PPh 21, dan slip gaji berdasarkan data yang benar-benar tersedia; ekspor Excel/PDF.
4. **Step 6 — Quality & Reliability:** uji regresi, keamanan akses admin tunggal, backup/restore, audit perubahan, serta konsistensi PDF/cetak.
