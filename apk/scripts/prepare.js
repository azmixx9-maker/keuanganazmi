/* Menyiapkan folder www/ (isi aplikasi web) dan capacitor.config.json untuk dibungkus jadi APK.
   Dijalankan dari folder apk/:  node scripts/prepare.js
   Opsional: set APP_URL=https://alamat-vercel-anda.vercel.app agar APK selalu memuat versi online terbaru
   (tanpa APP_URL, isi aplikasi ditanam di dalam APK dan baru berubah bila APK dibangun ulang). */
const fs = require('fs'), path = require('path');
const root = path.resolve(__dirname, '..', '..');
const apk = path.resolve(__dirname, '..');
const www = path.join(apk, 'www');

fs.rmSync(www, { recursive: true, force: true });
fs.mkdirSync(www, { recursive: true });

const files = ['index.html', 'config.js', 'manifest.webmanifest'];
for (const f of files) {
  const src = path.join(root, f);
  if (!fs.existsSync(src)) { console.error('GAGAL: berkas tidak ditemukan: ' + f); process.exit(1); }
  fs.copyFileSync(src, path.join(www, f));
}
fs.cpSync(path.join(root, 'icons'), path.join(www, 'icons'), { recursive: true });

const cfg = fs.readFileSync(path.join(www, 'config.js'), 'utf8');
if (!/supabaseUrl:\s*'https:\/\/[^']+'/.test(cfg) || !/supabaseKey:\s*'sb_publishable_[^']+'/.test(cfg)) {
  console.error('PERINGATAN: config.js belum berisi alamat/kunci Supabase yang valid. APK akan terbuka tetapi tidak bisa login.');
}

const config = {
  appId: 'id.opa.hradmin',
  appName: 'OPA HR Admin',
  webDir: 'www',
  android: { allowMixedContent: false },
  server: { androidScheme: 'https' }
};
const url = (process.env.APP_URL || '').trim();
if (url) {
  if (!/^https:\/\/[^\s]+$/.test(url)) { console.error('GAGAL: APP_URL harus diawali https://'); process.exit(1); }
  config.server.url = url;
  console.log('Mode online: APK akan memuat ' + url);
} else {
  console.log('Mode tertanam: isi aplikasi disimpan di dalam APK.');
}
fs.writeFileSync(path.join(apk, 'capacitor.config.json'), JSON.stringify(config, null, 2) + '\n');
console.log('Siap: www/ (' + fs.readdirSync(www).length + ' item) dan capacitor.config.json');
