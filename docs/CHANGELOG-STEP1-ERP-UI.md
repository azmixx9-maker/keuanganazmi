# OPA HR Admin Corp Tools — Step 1: Enterprise UI Foundation

## Fokus tahap ini
Penyegaran kerangka aplikasi (shell) dan komponen global agar lebih dekat dengan pola antarmuka HRIS/ERP modern: navigasi modul yang terbaca, hierarki menu jelas, ruang kerja konsisten, status simpan terlihat, serta dashboard utama yang informatif.

## Yang diubah
- Menambahkan lapisan desain `erp98` di atas CSS shell yang ada.
- Menata ulang sidebar: identitas OPA lebih jelas, enam modul tampil sebagai switcher berlabel, kategori menu dan menu aktif lebih mudah dipindai, status akun/sinkron kembali terbaca.
- Menata header: pencarian lebih jelas, status simpan otomatis tidak lagi hanya berupa titik, tinggi dan jarak kontrol diseragamkan.
- Merapikan Menu Utama: kartu modul memperlihatkan deskripsi, indikator kasus, metrik, dan tindakan; area alat memiliki label; hierarki visual lebih konsisten.
- Menambahkan `CL98` untuk konsistensi komponen dasar di dalam empat iframe modul (kartu, formulir, tombol, tabel, fokus keyboard). Aturan hanya aktif pada tampilan layar, tidak menyentuh layout cetak/PDF.
- Menjaga dukungan mode gelap dan layout mobile.

## Sengaja tidak diubah
- Supabase URL/publishable key dan konfigurasi koneksi.
- Skema SQL, RLS, tabel, bucket Storage, alur login, dan mekanisme sinkronisasi.
- `localStorage` keys, IndexedDB stores, format cadangan/pulihkan, serta penanda kompatibilitas.
- Logika Kontrak/Rekrutmen, penomoran dokumen, absensi, PPh 21, dan perhitungan Slip Gaji.
- Isi template surat, ukuran kertas, dan aturan PDF.

## Pengujian tahap 1
- Build `python3 build.py` menghasilkan `index.html`.
- Seluruh berkas JavaScript shell lolos pemeriksaan sintaks Node.js.
- Pemeriksaan `index.html` dilakukan setelah build.
- Belum dilakukan pengujian transaksi dengan akun Supabase produksi atau data karyawan asli. Lakukan uji login, push/pull cloud, dan alur dokumen sebelum deploy produksi.

## Roadmap tahapan berikutnya
1. **Step 2 — HR Command Center:** dashboard HR dengan ringkasan headcount, komposisi unit/outlet, status kontrak, rekrutmen, absensi, payroll, dan daftar tindakan prioritas berbasis data yang benar-benar tersedia.
2. **Step 3 — People Directory & Org Structure:** pengalaman master karyawan, profil 360 derajat, pencarian/filter, struktur organisasi, dan pemetaan outlet/divisi.
3. **Step 4 — Workflow & Approval Center:** antrean tugas, persetujuan berjenjang yang dapat dikonfigurasi sesuai proses perusahaan, dan jejak aktivitas.
4. **Step 5 — Reporting & People Analytics:** laporan workforce, tren absensi/turnover, payroll cost, dan ekspor manajemen.
5. **Step 6 — Quality & Security:** role-permission matrix, audit trail, validasi data, aksesibilitas, dan regresi PDF/print.

Setiap step berikutnya harus diawali pemeriksaan sumber dan kontrak data yang sudah ada. Jangan membangun metrik dari data yang belum tersimpan atau mengubah aturan operasional tanpa konfirmasi pemilik.
