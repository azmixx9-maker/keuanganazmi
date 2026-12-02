# Perbaikan L — Dashboard (fokus Dashboard saja)

Berkas: `src/shell/index.template.html` (blok baru `<style id="dash-l">` di paling akhir + 3 baris kode `dash()`), lalu `python3 build.py`. Tidak ada perubahan SQL, data, atau modul lain.

## Bug
1. **Logo OPA di bilah atas lebih rendah ±3 px dari teks menu** (diukur piksel di 1366 px). Kini selisih ≤0,5 px di 1280, 1366, 1536, 1920, 2300, 2560 px. Koreksi hanya aktif di layar tanpa zoom (<1700 px) dan di ≥2200 px; layar zoom 1700–2199 px sudah sejajar bawaan.
2. **Mode gelap: judul "2026 Summary", sapaan, dan tag outlet (ALL/BS/JS) nyaris tak terbaca.** Penyebab: variabel `--dbb2` terkunci ke teal tua (#0d6972) di mode gelap sejak Perbaikan K. Kini `#68c5c6` di mode gelap (bilah progres ikut terang).
3. **Tanggal tidak seragam di Antrean tindak lanjut**: No Clock tampil `2026-11-22`, Keterlambatan `11/2026`. Kini `22 Nov 2026` dan `November 2026`.
4. **Kartu "Status sinkronisasi" menulis teks yang sama dua kali.** Lencana kini label singkat (Tersinkron / Menunggu / Offline / Belum login).
5. Item dropdown menu: dipastikan tidak ikut terkena koreksi vertikal logo (selektor dipersempit ke tombol bilah atas).

## UI
6. **Tepi kiri/kanan bilah atas sejajar dengan isi halaman** (logo mulai di x yang sama dengan judul dan kartu; ikon kanan rata dengan tepi kartu) di layar ≥1181 px.
7. Label berbahasa Inggris "WORK QUEUE" dan "MODULE STATUS" dihapus (judul "Antrean tindak lanjut" / "Monitoring modul" sudah cukup).

## Diuji
Chromium headless, shell penuh, data contoh (6 karyawan, 6 kontrak, 2 No Clock, 1 terlambat, surat). Lebar 1024–2560 px, terang + gelap: 0 error konsol, 0 overflow horizontal, 0 tabrakan menu dengan ikon kanan.
**Belum diperiksa**: tampilan di Chrome asli Anda dengan font Plus Jakarta Sans dari Google Fonts (di uji, font cadangan dipakai), kartu Kandidat aktif dengan data nyata, popup pengingat harian.
**Untuk membatalkan**: hapus blok `<style id="dash-l">` dan jalankan `python3 build.py`.
