# Perbaikan M1 — PPh 21 ke teal (satu langkah kecil)

Berkas: `src/shell/index.template.html` (2 aturan `body.a-pph`, baris ±81 dan ±1250), lalu `python3 build.py`. Tidak ada perubahan modul, data, atau SQL.

## Penyebab
Kerangka memberi tiap modul warna aksen sendiri lewat `body.a-xxx`. PPh 21 memakai `--m4` (hijau #2F7D5B), sedangkan Dokumen memakai teal. Kerangka menulis warna itu langsung ke modul dengan `!important`, jadi tambahan CSS biasa tidak bisa menimpanya. Perbaikan dilakukan di sumbernya.

## Perubahan
`body.a-pph` kini memakai `--br` / `--brs` (teal yang sama dengan Dokumen). Ikut menjadi teal: tab langkah aktif, ikon unggah, chip "Otomatis", tombol "+" (FAB) PPh 21, garis aktif menu "Keuangan".

## Sengaja dibiarkan hijau
Tanda status berhasil (centang "OK", "File berhasil di Coretax") dan titik warna per outlet.

## Diuji
Chromium headless, shell penuh, lebar 1440 px, mode terang, halaman PPh 21: Proses Komisi (Upload) dan halaman lain (a, d, l, m). Tidak ada galat konsol; piksel hijau aksen: 0.
**Belum diuji**: tahap Periksa/Generate/Coretax dengan file Excel nyata, mode gelap (ditunda sesuai permintaan), Chrome asli dengan font Google.
**Untuk membatalkan**: kembalikan dua aturan `body.a-pph` ke `var(--m4)` / `var(--s4)` lalu `python3 build.py`.
