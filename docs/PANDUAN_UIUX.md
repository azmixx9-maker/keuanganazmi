# Panduan Pengembangan UI/UX — OPA HR Admin Corp Tools

Untuk AI/developer yang melanjutkan Step 9 dan seterusnya. Isinya diambil dari kode yang sudah ada (Step 6 sampai Step 8), bukan teori. Pemilik tidak paham coding: setiap perubahan harus bisa dilihat hasilnya, dan hasil akhirnya berupa zip siap seret ke GitHub.

---

## 1. Prinsip

1. **Satu pengguna utama: Admin HR.** Layar dirancang untuk bekerja cepat (input, cari, cetak), bukan untuk dilihat-lihat. Tidak ada portal karyawan, approval atasan, atau dashboard eksekutif.
2. **Ubah tampilan, jangan ubah data.** Struktur data, kunci penyimpanan, dan alur Supabase tidak disentuh dalam step UI. Nama internal `opa-hr-suite-*` tetap (lihat `00_CATATAN_SERAH_TERIMA.md` bagian 0b).
3. **Satu modul per step.** Selesai, diuji, dibungkus zip, baru lanjut. Jangan menyentuh modul lain.
4. **Konsisten dengan Dashboard.** Dashboard adalah patokan visual. Modul yang selesai harus terlihat seperti satu aplikasi dengannya.
5. **Mode gelap dan cetak/PDF tidak boleh rusak.** Semua gaya baru dibungkus `@media screen` dan tidak memaksa warna terang saat `data-theme="dark"`.
6. **Bahasa Indonesia, nada singkat dan sopan.** Tombol berupa kata kerja ("Simpan", "Tambah Kandidat"), bukan "OK/Submit".

---

## 2. Token desain (patokan Dashboard, sudah dipakai di Step 8)

| Token | Nilai | Dipakai untuk |
|---|---|---|
| Aksen utama | `#2563eb` | Tautan, fokus, item aktif, FAB |
| Gradasi tombol utama | `#1d4ed8` → `#2f6bf5` (135°) | `.btn.p`, `.btn.pri` |
| Aksen lembut | `#e8effd` | Latar chip/aktif, hover |
| Latar halaman (terang) | `#f4f6fb` | `body` |
| Garis | `#e6eaf2` | Border kartu, tabel, input |
| Kartu | putih, radius **16px** | `.card`, `.tw`, KPI |
| Bayangan kartu | `0 1px 2px rgba(15,23,42,.04), 0 6px 20px rgba(15,23,42,.05)` | Semua kartu |
| Tombol, input | radius **10px** | `.btn`, `input`, `select`, `textarea` |
| Judul halaman | 28px / 800 / letter-spacing -.025em | `h1`, dengan garis aksen 5px di kiri |
| Hover baris tabel | biru 6% (`color-mix(in srgb,#2563eb 6%,transparent)`) | `.tw tbody tr:hover td` |
| Font | **Plus Jakarta Sans**, cadangan `system-ui` | Seluruh aplikasi |

Warna status (dari `:root` kerangka; pakai pasangan teks + latar, jangan campur):

| Makna | Teks | Latar |
|---|---|---|
| Berhasil / aktif | `#1E7A4A` | `#E1F4E9` |
| Peringatan / menunggu | `#9A5A06` | `#FDF0D8` |
| Bahaya / gagal | `#B42318` | `#FDE8E6` |
| Info | `#1D5FA8` | `#E3EEFA` |
| Netral | `#4A5560` | `#EDF0F3` |

Mode gelap: latar `#0F161C`, permukaan `#172029`, teks `#E8EDF1`, redup `#98A5B0`, garis `#26323D`. Warna status gelap sudah ada di `:root[data-theme=dark]` kerangka; pakai variabelnya, jangan menulis ulang heksa.

Aturan warna: status tidak boleh disampaikan **hanya** dengan warna. Selalu sertai teks ("Terlambat", "Aktif") atau ikon.

---

## 3. Struktur layar

**Kerangka (shell)** — sudah final sejak Step 6:
- Top navigation horizontal; Kontrak, Rekrutmen, Absensi, Dokumen, Keuangan, Tools berupa dropdown. Dashboard dan Master Karyawan langsung dari baris navigasi.
- Sisi kanan: pencarian global, tema, akun, backup/restore, kunci aplikasi.
- Konten modul tampil di `<iframe srcdoc>` (modul 0–3).

**Pola halaman modul** (urutan dari atas):
1. Judul halaman (`h1`) + satu kalimat penjelasan (opsional).
2. Baris aksi: tombol utama di kanan, filter/cari di kiri.
3. Ringkasan (KPI/chip status) bila datanya berupa daftar.
4. Isi: tabel atau kartu.
5. Dialog untuk detail/form pendek; halaman penuh hanya untuk form panjang.

Satu halaman = **satu tombol utama**. Tombol lain berupa `.btn` biasa atau `.g` (ghost).

---

## 4. Komponen: aturan singkat

**Tombol** — Utama (gradasi biru), sekunder (outline), bahaya (merah, hanya untuk hapus). Tinggi minimal 36px di desktop, **44px di layar sentuh**. Tombol yang sedang memproses menampilkan teks "Menyimpan…" dan tidak bisa diklik ulang.

**Tabel (`.tw`)** — Header kapital kecil 11px, tanpa zebra, hover biru tipis, kolom aksi paling kanan. Di layar sempit tabel boleh digulir ke samping (`overflow-x:auto`) tetapi kolom pertama (nama/nomor) harus tetap dikenali; untuk daftar yang sering dipakai di HP, ubah baris menjadi kartu di bawah 560px.

**Form** — Label di atas input, penanda wajib berupa titik merah + teks bantu, bukan hanya warna. Validasi **saat simpan** dan **di tempat**: pesan galat di bawah field yang salah, field diberi garis merah, fokus dipindah ke field salah pertama. Simpan kosong harus ditolak (sudah diuji di Input CV). Jangan hapus isian pengguna saat galat.

**Dialog** — Judul + tombol tutup (✕) + tombol utama di kanan bawah. `Esc` menutup. Dialog hapus selalu menyebut **apa** yang dihapus ("Hapus kontrak KT-0123?") dan memberi tahu bila ada jalan kembali (Sampah).

**Status/pill** — Pakai pasangan warna di bagian 2. Satu kosakata status per modul, ditulis sama di tabel, filter, dan laporan (mis. "Menunggu Interview").

**Kondisi kosong** — Satu kalimat + satu tombol tindakan ("Belum ada kandidat. Tambah dari Input CV"). Jangan tabel kosong tanpa kata.

**Notifikasi (toast)** — Sukses 3 detik, galat tetap sampai ditutup. Jangan menutupi tombol utama atau header.

**Memuat** — Kerangka abu (skeleton) atau teks "Memuat…" untuk proses di atas 400 ms. Proses cloud yang gagal: tampilkan sebab singkat + tombol "Coba lagi".

---

## 5. Responsif dan layar sentuh (penting untuk APK)

Titik patah yang sudah dipakai di kode: **860px** (tablet/HP lebar), **560px** (HP). Pakai keduanya, jangan menambah titik baru tanpa alasan.

- Target sentuh minimal **44×44px**; jarak antar tombol minimal 8px.
- Tidak ada fungsi yang hanya muncul saat `:hover`. Hover hanya mempercantik.
- Gunakan `env(safe-area-inset-*)` untuk padding atas/bawah (sudah ada di beberapa modul). Meta `viewport-fit=cover` sudah terpasang.
- Keyboard layar: gunakan `type="email|tel|number|date"` dan `inputmode` yang tepat agar papan ketik sesuai.
- Satu kolom di bawah 560px; dua kolom KPI maksimal.
- Pintasan keyboard (angka 1–6 di Menu Utama) hanya tambahan; fitur utama harus bisa lewat sentuhan.
- Cetak/PDF: `window.print()` dan unduhan berkas **belum berfungsi di dalam APK** (lihat `PANDUAN_APK_TAHAP1.md`). Jangan membuat fitur baru yang hanya bisa lewat cetak tanpa jalur lain.

---

## 6. Aksesibilitas minimum

- Kontras teks terhadap latar minimal 4.5:1 (teks kecil) dan 3:1 (teks besar ≥ 18px/tebal 14px).
- Semua kontrol bisa dicapai dengan `Tab`; cincin fokus terlihat (`:focus-visible`, sudah ada).
- Tombol ikon wajib `aria-label`. Tabel punya `<th>`.
- `prefers-reduced-motion`: animasi dimatikan (sudah dipatuhi 24 blok CSS; blok baru wajib ikut).
- Jangan mengandalkan warna saja (bagian 2).

---

## 7. Cara menerapkan ke modul (resep Step 8)

Modul adalah HTML terpisah di `src/modul/*.html`. Kerangka menyuntikkan CSS tambahan lewat `load(i)` di `src/shell/index.template.html` (baris sekitar 939):

```
FR[i].srcdoc = SRC[i].replace('</head>', ... + (i===0 ? DB99 : '') + ... + '</head>')
```

`DB99` adalah blok `<style id="opa-db99">` yang hanya untuk modul 0 (Kontrak & Rekrutmen). **Untuk modul berikutnya, buat blok serupa, jangan menimpa `DB99`:**

1. **Inventaris kelas** modul itu dulu. Tiap modul punya kosakata berbeda:

   | Modul (indeks) | Tombol | Kartu/tabel | Variabel warna di `:root` |
   |---|---|---|---|
   | Kontrak & Rekrutmen (0) | `.btn`, `.btn.p` | `.card`, `.tw` | `--pri`, `--card`, `--line` |
   | Absensi (1) | `.btn` | `.card`, `.tb` | `--br`, `--sf`, `--ln` (palet kerangka) |
   | Dokumen (2) | `button`, `button.g` | `.card`, `.tw`, `.stat` | `--ac`, `--cd`, `--bd` |
   | PPh 21 (3) | kelas sendiri (`.bpk`, `.bw`, `.bq`) | `.bpk` | `--ac`, `--line` |

   Tabel ini hasil hitung kelas yang paling sering muncul di tiap berkas, bukan pemeriksaan per halaman. Verifikasi dengan membuka modulnya di awal step (mis. kelas tabel Absensi dan PPh 21 belum dipastikan).

   Dokumen (2) dan PPh 21 (3) sudah punya blok gaya sendiri (`opa-ui-refresh`, `HIDE2/HIDE3`, `UI82P`). Baca blok itu dulu supaya tidak bertabrakan.
2. Tulis blok `DB1xx` dengan pola yang sama: ganti variabel aksen ke biru, latar halaman, radius kartu 16 / input 10, judul 28px, tombol utama gradasi, hover tabel. Bungkus `@media screen` dan jangan memaksa latar saat `[data-theme="dark"]`.
3. Daftarkan di `load(i)` dengan `(i===N ? DB1xx : '')`, lalu `python3 build.py`.
4. Kalau selektor tidak menimpa gaya modul, naikkan kekhususan (`html body .kelas`) sebelum memakai `!important`. `DB99` memakai `!important` karena modulnya memakai gaya bertingkat; modul lain dicoba tanpa dulu.
5. Setelah selesai, nilai apakah blok-blok lama (`opaui`, `ux43sh`, `erp98`, …) masih perlu. **Jangan menghapus** di step UI; catat sebagai utang teknis di changelog.

Peringatan yang sudah terbukti:
- Kerangka dan modul saling memanggil lewat `ev(i, ...)` / `parent.eval`. Cari nama fungsi dengan `grep` sebelum mengubahnya.
- `poll()` di kerangka berjalan tiap 0,5 detik. Galat di dalamnya menghentikan seluruh perulangan tanpa tanda terlihat (bug Step 6, diperbaiki Step 8). Setiap pengubahan kerangka harus diuji dengan konsol bebas galat.

---

## 8. Daftar periksa selesai (dipakai tiap step)

**Tampilan**
- [ ] Judul, aksen, kartu, tombol, input, tabel mengikuti bagian 2.
- [ ] Mode gelap tidak ada teks tak terbaca / latar putih bocor.
- [ ] Pratinjau cetak/PDF modul sama seperti sebelum step.
- [ ] Lebar 1366, 1024, 390 px tidak ada konten terpotong atau gulir horizontal halaman.

**Fungsi**
- [ ] Setiap halaman modul terbuka dengan judul benar, konsol tanpa galat.
- [ ] Alur utama: tambah → simpan → muncul di daftar → ubah → hapus/pulihkan.
- [ ] Simpan kosong ditolak dengan pesan jelas.
- [ ] Cari, filter, dan dialog detail jalan.
- [ ] Dashboard dan klik-kliknya tetap normal.

**Data**
- [ ] Tidak ada perubahan skema/kunci penyimpanan.
- [ ] Cadangan lama masih bisa dipulihkan.

**Serah terima**
- [ ] `index.html` dibangun ulang dengan `build.py` dan sinkron dengan `src/`.
- [ ] `docs/CHANGELOG-STEPn-*.md` ditulis, termasuk **yang belum teruji** dan alasannya.
- [ ] `README.md` diberi ringkasan satu paragraf untuk step ini.
- [ ] Zip tidak memuat file cadangan `.json` data karyawan.

---

## 9. Hal yang sengaja tidak dikerjakan

Employee Self Service, approval manager, notifikasi WhatsApp otomatis saat aplikasi tertutup, dan dashboard eksekutif. Jangan menambahkan elemen UI untuk fitur-fitur ini.

## 10. Lingkup layar (keputusan pemilik, Step 9)

Pengerjaan UI kini **hanya untuk laptop dan PC**. Bagian 5 (responsif, layar sentuh, kartu di bawah 560 px) tidak dikerjakan sampai pemilik memintanya lagi. Uji cukup di lebar 1366, 1440, dan 1920 px, terang dan gelap. Contoh acuan blok CSS modul: `DB101` (Absensi) di `src/shell/index.template.html`.
