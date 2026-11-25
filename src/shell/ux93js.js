/* v93 - Tahap 5 UX Slip Gaji: indikator langkah Import, konfirmasi sebelum unduh massal, navigasi panah di daftar karyawan. Tanpa mengubah data. */
(function(){
if(typeof slViewImp!=='function')return;
var _vi=slViewImp;
window.slViewImp=function(){var h=_vi(),s=SL.imp?2:1,st=['Pilih file Excel','Periksa data','Simpan'];
 var bar='<ol class="u93st" aria-label="Langkah import">'+st.map(function(n,i){var k=i+1;return '<li class="'+(k<s?'dn':k===s?'cu':'')+'"'+(k===s?' aria-current="step"':'')+'><span>'+(k<s?'✓':k)+'</span>'+n+'</li>'}).join('')+'</ol>';
 return h.replace('<div class="bx">',bar+'<div class="bx">')};
function fmt(n){return 'Rp '+new Intl.NumberFormat('id-ID').format(Math.round(n||0))}
var ok=false;
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('#slv [data-a=mPdf]');if(!b||ok)return;
 var m;try{m=slBatch()}catch(x){return}if(!m||!m.items||!m.items.length)return;
 e.preventDefault();e.stopImmediatePropagation();
 var n=m.items.length,ne=new Set(m.items.map(function(x){return slEk(x.r)})).size,nm=new Set(m.items.map(function(x){return x.per.key})).size,tot=m.items.reduce(function(a,x){return a+(+x.r.net||0)},0),zip=m.all&&ne>1;
 var msg='Unduh '+n+' slip gaji ('+ne+' karyawan, '+nm+' bulan), total gaji bersih '+fmt(tot)+'. Hasil: '+(zip?'1 file ZIP berisi '+ne+' PDF terpisah.':'1 file PDF.')+' Lanjutkan?';
 var go=function(){ok=true;try{b.click()}finally{ok=false}};
 if(typeof opaConfirm==='function')opaConfirm(msg).then(function(y){if(y)go()});else if(confirm(msg))go()},true);
document.addEventListener('keydown',function(e){if(e.key!=='ArrowDown'&&e.key!=='ArrowUp')return;var it=e.target.closest&&e.target.closest('#slList .it');if(!it)return;
 var n=e.key==='ArrowDown'?it.nextElementSibling:it.previousElementSibling;if(n&&n.classList.contains('it')){e.preventDefault();n.click();var f=document.querySelector('#slList .it.on');if(f){f.focus();f.scrollIntoView({block:'nearest'})}}});
})();
