/* Dijalankan setelah "npx cap add android". Mengisi versi APK dari nomor build GitHub
   supaya tiap APK baru punya versionCode lebih besar (bisa menimpa APK lama di HP).
   Tidak menggagalkan build bila pola tidak ditemukan; hanya memberi peringatan. */
const fs = require('fs'), path = require('path');
const gradle = path.resolve(__dirname, '..', 'android', 'app', 'build.gradle');
if (!fs.existsSync(gradle)) { console.warn('PERINGATAN: android/app/build.gradle tidak ditemukan, lewati.'); process.exit(0); }
let g = fs.readFileSync(gradle, 'utf8');
const run = parseInt(process.env.GITHUB_RUN_NUMBER || '1', 10) || 1;
const name = process.env.APK_VERSION_NAME || ('1.0.' + run);
const a = g.replace(/versionCode\s+\d+/, 'versionCode ' + run).replace(/versionName\s+"[^"]*"/, 'versionName "' + name + '"');
if (a === g) console.warn('PERINGATAN: versionCode/versionName tidak ditemukan; versi APK memakai bawaan.');
else { fs.writeFileSync(gradle, a); console.log('Versi APK: ' + name + ' (kode ' + run + ')'); }
