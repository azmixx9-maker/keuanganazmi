/* Ekspor lampiran dari aplikasi LAMA (HR Suite versi lokal) ke satu berkas JSON.
   Cara pakai: buka aplikasi lama di Chrome/Edge (alamat yang sama dengan yang dulu dipakai), tekan F12,
   buka tab "Console", tempel SELURUH isi berkas ini, tekan Enter. Berkas "OPA-lampiran-lama-TANGGAL.json" akan terunduh.
   Lalu di aplikasi BARU: tombol ⋯ -> "Pulihkan dari file" -> pilih berkas itu. Data lain tidak diubah, berkas yang sudah ada tidak ditimpa. */
(async()=>{
  const b64=b=>new Promise(r=>{const f=new FileReader();f.onload=()=>r(f.result.split(',')[1]);f.readAsDataURL(b)});
  const openDb=n=>new Promise(ok=>{let miss=false;const r=indexedDB.open(n);r.onupgradeneeded=()=>{miss=true;r.transaction.abort()};r.onsuccess=()=>ok(miss?null:r.result);r.onerror=()=>ok(null)});
  const req=(db,f)=>new Promise((ok,no)=>{const st=db.objectStoreNames[0],q=f(db.transaction(st,'readonly').objectStore(st));q.onsuccess=()=>ok(q.result);q.onerror=()=>no(q.error)});
  const out={app:'opa-hr-suite',type:'lampiran',at:new Date().toISOString(),idb:[],cd:[]};
  const d1=await openDb('opa_hr_dms');
  if(d1&&d1.objectStoreNames.length){for(const k of await req(d1,s=>s.getAllKeys())){const v=await req(d1,s=>s.get(k));if(v instanceof Blob)out.idb.push([k,v.type||'',await b64(v)])}}
  const d2=await openDb('opa_cd_files');
  if(d2&&d2.objectStoreNames.length){for(const k of await req(d2,s=>s.getAllKeys())){const v=await req(d2,s=>s.get(k));if(v==null)continue;
    if(v instanceof Blob)out.cd.push([k,'b:'+(v.type||''),await b64(v)]);else if(typeof v==='string')out.cd.push([k,'s',v]);else{try{out.cd.push([k,'j',JSON.stringify(v)])}catch(e){}}}}
  const n=out.idb.length+out.cd.length;
  if(!n){alert('Tidak ada berkas lampiran di browser ini. Pastikan alamat (domain) sama dengan aplikasi lama yang dulu dipakai.');return}
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(out)],{type:'application/json'}));
  a.download='OPA-lampiran-lama-'+new Date().toISOString().slice(0,10)+'.json';document.body.appendChild(a);a.click();
  setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},4000);
  console.log('Selesai: '+out.idb.length+' berkas Dokumen + '+out.cd.length+' berkas Kontrak/Rekrutmen diekspor.');
})();
