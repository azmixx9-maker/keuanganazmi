/* v95: Menu Utama: jam tanggal hidup + pintasan angka 1-6 (tampilan baru ada di home() pada index.template.html) */
(function(){
var hm=document.getElementById('hm');if(!hm)return;
var HARI=['Minggu','Senin','Selasa','Rabu','Kamis','Jumat','Sabtu'],BLN=['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'];
var URUT=['abs','rek','kon','dok','pph','gaji'];
function p2(n){return n<10?'0'+n:''+n}
function stamp(){var d=new Date();return HARI[d.getDay()]+', '+d.getDate()+' '+BLN[d.getMonth()]+' '+d.getFullYear()+' · '+p2(d.getHours())+'.'+p2(d.getMinutes())}
setInterval(function(){hm.querySelectorAll('.dt78').forEach(function(e){e.textContent=stamp()})},20000);
function terkunci(){var a=document.querySelectorAll('.lk'),i;for(i=0;i<a.length;i++){if(getComputedStyle(a[i]).display!=='none')return true}return !!document.querySelector('[role=dialog]')}
document.addEventListener('keydown',function(e){
 if(e.ctrlKey||e.metaKey||e.altKey||e.shiftKey||!hm.classList.contains('on'))return;
 var t=e.target;if(t&&(/INPUT|TEXTAREA|SELECT/.test(t.tagName||'')||t.isContentEditable))return;
 var k=URUT[(+e.key)-1];if(!k||terkunci())return;
 var el=hm.querySelector('[data-ap="'+k+'"]');if(el){e.preventDefault();el.click()}});
})();
