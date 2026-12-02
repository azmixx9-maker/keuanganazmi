// Uji hitungan PPh 21 (tabel TER PMK 168/2023 + harian). Jalankan: node tests/uji-pph21.js
// Kode diambil langsung dari src/modul/pph21.html. Titik uji TER dicocokkan dengan sumber resmi (DJP / PMK 168/2023, lampiran) per 2026-12-01.
const fs=require('fs'),path=require('path'),vm=require('vm');
const L=fs.readFileSync(path.join(__dirname,'../src/modul/pph21.html'),'utf8').split('\n');
const g=re=>{const l=L.find(x=>re.test(x));if(!l)throw new Error('baris tidak ditemukan '+re);return l};
const i0=L.findIndex(x=>/^function pph\(r\)/.test(x));
const pphSrc=L.slice(i0,i0+3).join('\n'); // pph() 3 baris
const ctx={S:{meth:'bulanan',nil:'zero'}};vm.createContext(ctx);
vm.runInContext([g(/^const PTC=/),g(/^const TT=/),g(/^const ter=/),pphSrc,'this.A={ter,pph,TT,PTC}'].join('\n'),ctx);
const {ter,pph,TT,PTC}=ctx.A;let ok=0,bad=0;
const t=(n,got,exp)=>{if(JSON.stringify(got)===JSON.stringify(exp)){ok++}else{bad++;console.log('GAGAL',n,'dapat',JSON.stringify(got),'harusnya',JSON.stringify(exp))}};
console.log('TER bulanan');
t('jumlah lapisan A/B/C (44/40/41)',['A','B','C'].map(c=>TT[c].length+1),[44,40,41]);
const chk={A:[[5400000,0],[5400001,.25],[13750000,5],[13750001,6],[16950000,7],[32400000,13],[62200000,20],[125000000,25],[1400000000,33],[1400000001,34]],
B:[[6200000,0],[6200001,.25],[9200000,1],[11250000,2],[13600000,4],[18450000,7],[26000000,9],[41100000,15],[71000000,21],[129000000,25],[1405000000,33],[1405000001,34]],
C:[[6600000,0],[6950000,.25],[7350000,.5],[8850000,1],[10950000,1.5],[12950000,3],[19500000,7],[26600000,9],[43000000,15],[74500000,21],[134000000,25],[1419000000,33],[1419000001,34]]};
for(const c in chk)for(const [b,e] of chk[c])t('TER '+c+' '+b,ter(c,b),e);
['A','B','C'].forEach(c=>t('tarif naik monoton '+c,TT[c].every((x,i,a)=>!i||(x[0]>a[i-1][0]&&x[1]>=a[i-1][1])),true));
console.log('Kategori PTKP');
[['TK/0','A'],['TK/1','A'],['K/0','A'],['TK/2','B'],['TK/3','B'],['K/1','B'],['K/2','B'],['K/3','C']].forEach(([p,c])=>t('PTKP '+p,PTC[p],c));
console.log('pph() bulanan');
ctx.S.meth='bulanan';
t('bruto 0',pph({gross:0}).tax,0);
t('TK/0 6.000.000 -> 0,75% = 45.000',[pph({gross:6000000,ptkp:'TK/0'}).rate,pph({gross:6000000,ptkp:'TK/0'}).tax],[.75,45000]);
t('K/3 14.000.000 (kategori C, <=14,15jt) -> 4% = 560.000',pph({gross:14000000,ptkp:'K/3'}).tax,560000);
t('pembulatan ke bawah',pph({gross:5650001,ptkp:'TK/0'}).tax,Math.floor(5650001*.5/100));
t('kode objek bulanan 21-100-35',pph({gross:7000000,ptkp:'TK/0'}).kode,'21-100-35');
console.log('pph() harian (PMK 168: <=450rb 0%; 450rb-2,5jt 0,5%; >2,5jt tarif Ps.17)');
ctx.S.meth='harian';ctx.S.nil='zero';
t('rata-rata 450.000 -> 0%',pph({gross:450000,hadir:1}).rate,0);
t('rata-rata 450.001 -> 0,5%',pph({gross:450001,hadir:1}).rate,.5);
t('rata-rata 2.500.000 -> 0,5%',pph({gross:2500000,hadir:1}).rate,.5);
t('rata-rata >2,5jt -> manual',pph({gross:2500001,hadir:1}).manual,1);
t('10 hari x 400rb = 4jt -> 0%',pph({gross:4000000,hadir:10}).rate,0);
t('10 hari x 500rb = 5jt -> 0,5% = 25.000',pph({gross:5000000,hadir:10}).tax,25000);
t('bruto sebulan >10jt dialihkan ke TER bulanan',pph({gross:12000000,hadir:20,ptkp:'TK/0'}).m,'bulanan A');
console.log(`\n${ok} lulus, ${bad} gagal`);process.exit(bad?1:0);
