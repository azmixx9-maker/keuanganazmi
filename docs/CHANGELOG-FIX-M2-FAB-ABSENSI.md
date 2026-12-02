# Perbaikan M2 — tombol "+" (FAB) Absensi ke teal

Berkas: `src/shell/index.template.html` (blok `DB101`, dua aturan di awal), lalu `python3 build.py`. Tidak ada perubahan modul, data, atau SQL.

## Hasil pengukuran sebelum perbaikan (1440 px, mode terang, menu "+" dibuka)
- Kontrak dan Rekrutmen: tombol dan menu kecil sudah teal (#0d6972). Tidak diubah.
- Absensi: tombol utama teal, tetapi menu kecil (No Clock, Terlambat, Karyawan) dan kotak penampung berwarna amber (#9A5A06, warna modul Absensi).
- Tidak ada FAB indigo di tampilan ini. Bila di Chrome Anda masih terlihat indigo, kemungkinan berkas lama masih tersimpan di cache; muat ulang paksa (Ctrl+Shift+R).

## Perubahan
FAB Absensi (tombol, menu kecil, kotak penampung) kini teal, memakai cara yang sama dengan `DB99` di Kontrak.

## Catatan kecil (belum diubah)
Saat menu "+" terbuka, kotak penampung berukuran 44 px tampak menonjol di belakang tombol "×", baik di Kontrak maupun Absensi. Tidak merusak fungsi; bisa dirapikan di langkah tersendiri.

## Diuji
Chromium headless, shell penuh, data contoh: warna tombol, menu, dan kotak diukur dan dilihat di tangkapan layar. Mode gelap tidak diperiksa (ditunda).
**Untuk membatalkan**: hapus dua aturan `html body .v24fab...` di awal `DB101`, jalankan `python3 build.py`.
