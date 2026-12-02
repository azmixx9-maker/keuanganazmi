// Harness uji penomoran + merge3. Jalankan: node tests/uji-penomoran.js
// Kode diambil LANGSUNG dari src/ (bukan salinan), jadi uji ikut berubah bila kode berubah.
const fs=require('fs'),path=require('path'),vm=require('vm');
const root=path.join(__dirname,'..');
const dok=fs.readFileSync(path.join(root,'src/modul/dokumen.html'),'utf8').split('\n');
const cloud=fs.readFileSync(path.join(root,'src/shell/opa-cloud.js'),'utf8');
const line=(re)=>{const i=dok.findIndex(l=>re.test(l));if(i<0)throw new Error('baris tidak ditemukan: '+re);return dok[i]};
// --- ambil potongan asli ---
const pieces=[
 line(/^const ROMAN=/),line(/^const toRoman=/),line(/^const dateParts=/),line(/^const docYear=/),
 line(/^const leadingSerial=/),line(/^const MAN=\(\)=>/),line(/^const cleanCode=/),
 line(/^const serPad=/),line(/^const noCodeOf=/),
 dok.slice(dok.findIndex(l=>/^const serCore=/.test(l)),dok.findIndex(l=>/^const nextNo=/.test(l))+1).join('\n'),
 line(/^const memoYear=/),line(/^const nextMemoNo=/),line(/^const nextIncomingNo=/)
].join('\n');
const m3=cloud.slice(cloud.indexOf('/*MERGE3-START*/'),cloud.indexOf('/*MERGE3-END*/'));
const canonSrc=cloud.split('\n').find(l=>/^function canon\(/.test(l));
const ctx={today:()=>'2026-12-01',DB:{out:[],in:[],memo:[],man:[],nst:{}},
 T:{skk:{code:(s,m,y)=>`${String(s).padStart(3,'0')}/SKK/HR-OHM/${m}/${y}`},
    bebas:{code:(s,m,y,c)=>`${String(s).padStart(3,'0')}/${c}/HR-OHM/${m}/${y}`}},console};
vm.createContext(ctx);
vm.runInContext(pieces+canonSrc+'\n'+m3+
 '\nthis.api={serCore,serInfo,nextNo,nextMemoNo,nextIncomingNo,merge3,leadingSerial,findDupNos};',ctx);
const A=ctx.api;
let ok=0,bad=0;
const t=(nama,got,exp)=>{const g=JSON.stringify(got),e=JSON.stringify(exp);if(g===e){ok++;console.log('  ok  '+nama)}else{bad++;console.log('  GAGAL '+nama+'\n        dapat   '+g+'\n        harusnya '+e)}};
const reset=()=>{ctx.DB.out=[];ctx.DB.in=[];ctx.DB.memo=[];ctx.DB.man=[];ctx.DB.nst={}};
const sk=(no,extra)=>Object.assign({id:'i'+Math.random(),type:'skk',no,tgl:'2026-03-01'},extra||{});

console.log('Surat Keluar (nextNo)');
reset();t('kosong mulai 001',A.nextNo('skk','2026-12-01'),'001/SKK/HR-OHM/XII/2026');
ctx.DB.out=[sk('001/SKK/HR-OHM/III/2026'),sk('002/SKK/HR-OHM/III/2026'),sk('004/SKK/HR-OHM/III/2026')];
t('ada celah (003): lanjut dari tertinggi, bukan isi celah',A.nextNo('skk','2026-12-01'),'005/SKK/HR-OHM/XII/2026');
t('seri per tahun terpisah',A.nextNo('skk','2027-01-05'),'001/SKK/HR-OHM/I/2027');
ctx.DB.out.pop();
t('hapus surat terakhir melepas nomornya',A.nextNo('skk','2026-12-01'),'003/SKK/HR-OHM/XII/2026');
ctx.DB.nst={'2026|SKK':50};
t('nomor awal 50 -> 051',A.nextNo('skk','2026-12-01'),'051/SKK/HR-OHM/XII/2026');
ctx.DB.nst={'2026|SKK':1};
t('nomor awal lebih kecil dari data tidak menurunkan',A.nextNo('skk','2026-12-01'),'003/SKK/HR-OHM/XII/2026');
reset();ctx.DB.man=[{id:'m1',no:'120/SKK/HR-OHM/II/2026',tgl:'2026-02-01'}];
t('arsip manual sekode ikut dihitung',A.nextNo('skk','2026-12-01'),'121/SKK/HR-OHM/XII/2026');
ctx.DB.man=[{id:'m2',no:'300/XYZ/HR-OHM/II/2026',tgl:'2026-02-01'}];
t('arsip manual kode lain diabaikan',A.nextNo('skk','2026-12-01'),'001/SKK/HR-OHM/XII/2026');
reset();ctx.DB.out=[sk('007/SKK/HR-OHM/III/2026',{id:'edit1'})];
t('excludeId: surat yang sedang diedit tidak dihitung',A.serInfo('skk','2026-12-01','edit1').next,1);
reset();ctx.DB.out=[sk('009/SKK/HR-OHM/III/2026',{manualNo:true,type:'skk'})];
t('manualNo kode sama tetap dihitung',A.nextNo('skk','2026-12-01'),'010/SKK/HR-OHM/XII/2026');
reset();ctx.DB.out=[{id:'b1',type:'bebas',no:'004/SRT/HR-OHM/I/2026',tgl:'2026-01-02'}];
t('surat bebas kode SRT',A.nextNo('bebas','2026-12-01','',{kode:'srt'}),'005/SRT/HR-OHM/XII/2026');
t('surat bebas kode lain mulai 001',A.nextNo('bebas','2026-12-01','',{kode:'sk'}),'001/SK/HR-OHM/XII/2026');

console.log('Memo HR');
reset();t('kosong',A.nextMemoNo('2026-12-01'),'001/MEMO/HR-OHM/XII/2026');
ctx.DB.memo=[{no:'001/MEMO/HR-OHM/I/2026',date:'2026-01-05'},{no:'003/MEMO/HR-OHM/II/2026',date:'2026-02-05'}];
t('tertinggi+1 (celah 002 tidak diisi)',A.nextMemoNo('2026-12-01'),'004/MEMO/HR-OHM/XII/2026');
t('tahun baru reset',A.nextMemoNo('2027-01-02'),'001/MEMO/HR-OHM/I/2027');

console.log('Surat Masuk');
reset();t('kosong',A.nextIncomingNo('2026-12-01'),'IN/001/2026');
ctx.DB.in=[{reg:'IN/002/2026',date:'2026-02-01'},{reg:'IN/005/2026',date:'2026-03-01'},{reg:'IN/009/2025',date:'2025-03-01'}];
t('tertinggi tahun ini +1',A.nextIncomingNo('2026-12-01'),'IN/006/2026');
t('tahun lain terpisah',A.nextIncomingNo('2025-12-01'),'IN/010/2025');

console.log('merge3 (sinkron dua admin)');
const M=(b,l,r)=>{const c={conflicts:[]};return {v:A.merge3(b,l,r,c,''),c:c.conflicts}};
let r=M({nst:{'2026|SKK':10}},{nst:{'2026|SKK':20}},{nst:{'2026|SKK':30}});
t('penghitung diubah di dua tempat -> terbesar',r.v.nst['2026|SKK'],30);
r=M({nst:{'2026|SKK':10}},{nst:{'2026|SKK':3}},{nst:{'2026|SKK':10}});
t('hanya lokal menurunkan nomor awal -> nilai lokal menang (perilaku terdokumentasi)',r.v.nst['2026|SKK'],3);
r=M({nst:{'2026|SKK':10}},{nst:{'2026|SKK':3}},{nst:{'2026|SKK':12}});
t('lokal turun, cloud naik -> terbesar (turunan tertimpa; catatan serah terima #5)',r.v.nst['2026|SKK'],12);
r=M({out:[{id:'a',no:'1'}]},{out:[{id:'a',no:'1'},{id:'b',no:'2'}]},{out:[{id:'a',no:'1'},{id:'c',no:'3'}]});
t('dua admin tambah surat berbeda -> keduanya ada',r.v.out.map(x=>x.id).sort(),['a','b','c']);
r=M({out:[{id:'a',x:1}]},{out:[{id:'a',x:2}]},{out:[{id:'a',x:3}]});
t('field biasa konflik -> lokal dipakai + dilaporkan',[r.v.out[0].x,r.c.length>0],[2,true]);
r=M({out:[{id:'a',x:1}]},{out:[]},{out:[{id:'a',x:2}]});
t('hapus lokal vs ubah cloud -> dipertahankan + konflik',[r.v.out.length,r.c.length>0],[1,true]);
r=M({seq:{a:5}},{seq:{a:8}},{seq:{a:8}});
t('nilai sama di dua sisi',r.v.seq.a,8);

// Cek dua admin bikin nomor sama (ganda) pada surat berbeda
console.log('Risiko nomor ganda lintas perangkat');
reset();
const base={out:[sk('001/SKK/HR-OHM/III/2026',{id:'x1'})]};
ctx.DB.out=base.out.slice();const noA=A.nextNo('skk','2026-12-01');
const aOut=[...base.out,sk(noA,{id:'A'})];
const bOut=[...base.out,sk(noA,{id:'B'})];
const mg=M(base,{out:aOut},{out:bOut}).v.out;
const dup=mg.map(x=>x.no).filter((n,i,a)=>a.indexOf(n)!==i);
t('dua admin offline membuat nomor sama -> gabungan memuat nomor ganda (kini dideteksi, lihat bawah)',dup.length>0,true);

console.log('Deteksi nomor ganda (findDupNos)');
t('hasil gabung dua admin terdeteksi ganda',A.findDupNos({out:mg}).length,1);
t('tanpa ganda -> kosong',A.findDupNos({out:[sk('001/SKK/a'),sk('002/SKK/a')],memo:[{no:'001/M'}],in:[{reg:'IN/001/2026'}]}),[]);
t('Surat Masuk ganda terdeteksi',A.findDupNos({in:[{reg:'IN/001/2026'},{reg:'IN/001/2026'}]}).length,1);
t('data kosong/aneh tidak error',A.findDupNos(null),[]);

console.log(`\n${ok} lulus, ${bad} gagal`);process.exit(bad?1:0);
