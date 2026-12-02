# Memindahkan lampiran dari aplikasi lama ke aplikasi baru

Untuk: scan surat, CV, kontrak yang dulu hanya tersimpan di browser aplikasi lama (belum ada di Supabase).
Aplikasi baru punya alamat berbeda, jadi browser menganggap datanya terpisah. Lampiran harus dipindahkan lewat satu berkas.

## Bila aplikasi lama sudah v85 atau lebih baru
Cukup ⋯ -> **Cadangkan semua data** di aplikasi lama (sudah memuat lampiran), lalu ⋯ -> **Pulihkan dari file** di aplikasi baru. Catatan: Pulihkan menggantikan data di aplikasi baru.

## Bila aplikasi lama lebih tua, atau Anda hanya ingin menambah lampiran
Di sini data yang sudah ada di aplikasi baru TIDAK diubah dan berkas yang sudah ada TIDAK ditimpa.

1. Buka **aplikasi lama** di Chrome/Edge, dengan alamat yang sama seperti dulu. Login/buka seperti biasa.
2. Tekan **F12**, klik tab **Console**.
3. Buka berkas `alat/ekspor-lampiran-lama.js` dengan Notepad, **salin seluruh isinya**, tempel di Console, tekan **Enter**. (Bila Chrome meminta mengetik "allow pasting", ketik itu lalu tempel lagi.)
4. Berkas `OPA-lampiran-lama-TANGGAL.json` terunduh. Bila muncul pesan "Tidak ada berkas lampiran", alamat browser tidak sama dengan aplikasi lama.
5. Buka **aplikasi baru**, login. Klik ⋯ -> **Pulihkan dari file** -> pilih berkas itu -> **Gabungkan**.
6. Muncul ringkasan "N ditambahkan, M sudah ada". Berkas langsung diunggah ke cloud; cek di menu **Berkas Online** atau Supabase Storage -> `arsip/files/`.

Peringatan: berkas ini memuat dokumen pribadi karyawan. Jangan unggah ke GitHub, hapus setelah selesai. Berkas besar (ratusan MB) bisa membuat browser lambat; bila gagal, ulangi dengan browser lain atau minta bantuan.

Data surat/kontrak (daftar, nomor, status) tetap lewat cadangan data biasa. Alat ini hanya memindahkan **berkas lampirannya**; lampiran baru terlihat di baris data yang menunjuk ke berkas itu.
