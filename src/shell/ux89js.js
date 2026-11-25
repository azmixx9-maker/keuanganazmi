/* v89 - Tahap 1 UX: login lebih cepat, banner offline, bantuan pintasan, fokus keyboard. Tanpa mengubah data. */
(function(){
var $=function(s){return document.querySelector(s)},LK='opa-last-email';
function lg(){var e=$('#supaEmail'),p=$('#supaPass'),b=$('#supaLoginBtn');if(!e||!p||!b||e.dataset.u89)return;e.dataset.u89=1;
try{var m=localStorage.getItem(LK);if(m&&!e.value)e.value=m}catch(x){}
setTimeout(function(){(e.value?p:e).focus()},250);
e.addEventListener('keydown',function(k){if(k.key==='Enter'){k.preventDefault();p.focus()}});
var w=document.createElement('div');w.className='u89cap';w.textContent='Caps Lock aktif';w.hidden=true;p.parentNode.appendChild(w);
p.addEventListener('keyup',function(k){w.hidden=!(k.getModifierState&&k.getModifierState('CapsLock'))});
p.addEventListener('blur',function(){w.hidden=true});
var msg=$('#supaMsg');if(msg){msg.setAttribute('role','alert');msg.setAttribute('aria-live','polite')}
b.addEventListener('click',function(){try{if(e.value.trim())localStorage.setItem(LK,e.value.trim())}catch(x){}b.classList.add('u89ld');setTimeout(function(){b.classList.remove('u89ld')},6000)})}
function off(){var b=$('#u89off');if(!b){b=document.createElement('div');b.id='u89off';b.setAttribute('role','status');b.textContent='Tidak ada internet. Pekerjaan tetap tersimpan di perangkat ini dan akan tersinkron saat online lagi.';document.body.appendChild(b)}b.classList.toggle('on',!navigator.onLine)}
addEventListener('online',off);addEventListener('offline',off);
var HELP=[['Ctrl + K','Cari cepat'],['1 – 6','Buka modul di Menu Utama'],['Esc','Tutup dialog / menu'],['?','Tampilkan bantuan ini']];
function help(){var o=$('#u89help');if(o){o.remove();return}o=document.createElement('div');o.id='u89help';o.setAttribute('role','dialog');o.setAttribute('aria-label','Pintasan keyboard');
o.innerHTML='<div class="u89c"><h3>Pintasan keyboard</h3>'+HELP.map(function(r){return '<div class="u89r"><kbd>'+r[0]+'</kbd><span>'+r[1]+'</span></div>'}).join('')+'<button type="button">Tutup</button></div>';
o.addEventListener('click',function(e){if(e.target===o||e.target.tagName==='BUTTON')o.remove()});document.body.appendChild(o);o.querySelector('button').focus()}
document.addEventListener('keydown',function(e){var t=e.target,ty=t&&(t.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName));
if(e.key==='Escape'&&$('#u89help'))$('#u89help').remove();
if(e.key==='?'&&!ty&&!e.ctrlKey&&!e.metaKey){e.preventDefault();help()}});
new MutationObserver(lg).observe(document.documentElement,{childList:true,subtree:true});
lg();off()})();
