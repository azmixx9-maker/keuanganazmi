/* Tahap 1 APK/PWA: daftarkan service worker (hanya di web https, bukan di dalam APK Capacitor
   karena berkas APK sudah tertanam). Gagal mendaftar tidak boleh mengganggu aplikasi. */
(function(){
  try{
    if(!('serviceWorker' in navigator))return;
    if(window.Capacitor)return;
    var h=location.hostname,ok=location.protocol==='https:'||h==='localhost'||h==='127.0.0.1';
    if(!ok)return;
    window.addEventListener('load',function(){
      navigator.serviceWorker.register('sw.js').catch(function(){});
    });
  }catch(e){}
})();
