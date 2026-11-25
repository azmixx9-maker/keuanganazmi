/* v97: teks keterangan diringkas; detail lengkap di panel samping (klik teks atau ikon i).
   Satu mesin untuk kerangka dan semua modul (iframe memanggil parent.OPAInfo.attach(document)). Tidak mengubah logika data. */
(function(){
  if(window.OPAInfo)return;
  var MAXLEN=58,MINLEN=62;
  var IC='<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5"/><path d="M12 7.5h.01"/></svg>';
  var CSS='html body .nf97-t{cursor:pointer}html body .nf97-l{list-style:none!important;padding-left:0!important}html body button.nf97-i{display:inline-flex!important;align-items:center!important;justify-content:center!important;width:20px!important;height:20px!important;min-width:0!important;min-height:0!important;margin:0 0 0 5px!important;padding:0!important;border:0!important;border-radius:50%!important;background:transparent!important;box-shadow:none!important;color:inherit!important;opacity:.55;vertical-align:-4px;cursor:pointer;font-size:0!important;line-height:0!important;transform:none!important;filter:none!important;text-transform:none!important}html body .nf97-t:hover button.nf97-i,html body button.nf97-i:hover,html body button.nf97-i:focus-visible{opacity:1;background:rgba(127,127,127,.2)!important}.nf97-i svg{display:block}@media print{.nf97-i{display:none!important}}';
  /* Daerah yang tidak boleh disentuh: kertas surat, tabel, isian, hasil cetak/PDF */
  var SKIP='.paper,.word-preview,table,textarea,select,input,pre,code,[contenteditable],[id*="pdf-export"],[class*="pdf-export"],.preview-paper,#pv,.nf97,#supaLogin,.lk,.hm-kutip,.hx-qt,.nv,nav,.sb-brand,.brand';
  /* Teks yang pasti keterangan (tanpa pemeriksaan warna) */
  var KNOWN='.v24n,.hint,.sub,.sb,.hd>p,.ph p,h1+p,.form-subtitle,.form-intro-copy>span,.number-source-note>span:last-child,.logo-management-copy p,.dz small,.dz span,.dz div,.emp>p,.em,.warn>span,.v7-steps,small';
  /* Halaman kerangka yang isinya data pengguna: hanya daftar putih */
  var STRICT='#ntv,#dly,#aiv,#slv,#ds,#hm';
  var drawer,body,ttl,lastFocus;
  function mk(){
    if(drawer)return;
    var st=document.createElement('style');st.id='nf97css';
    st.textContent=CSS+'.nf97{position:fixed;inset:0;z-index:2147483000;display:none}.nf97.on{display:block}.nf97-bg{position:absolute;inset:0;background:rgba(15,23,32,.22);opacity:0;transition:opacity .2s}.nf97-pn{position:absolute;top:0;right:0;bottom:0;width:min(400px,92vw);background:var(--sf,#fff);color:var(--ink,#16212B);border-left:1px solid var(--ln,#E3E8ED);box-shadow:-18px 0 40px -24px rgba(15,23,32,.35);display:flex;flex-direction:column;transform:translateX(100%);transition:transform .22s cubic-bezier(.2,.8,.2,1)}.nf97.on.go .nf97-bg{opacity:1}.nf97.on.go .nf97-pn{transform:none}.nf97-hd{display:flex;align-items:center;gap:10px;padding:16px 18px;border-bottom:1px solid var(--ln,#E3E8ED)}.nf97-hd b{flex:1;font-size:15px;font-weight:650;line-height:1.3;text-transform:none;letter-spacing:0}.nf97-x{width:32px;height:32px;border:0;border-radius:8px;background:transparent;color:var(--mu,#5F6B76);font-size:20px;line-height:1;cursor:pointer}.nf97-x:hover{background:var(--ns,#EEF1F4)}.nf97-bd{padding:18px;overflow:auto;font-size:14px;line-height:1.65;color:var(--ink,#16212B)}.nf97-bd p{margin:0 0 10px}.nf97-bd ol,.nf97-bd ul{margin:0;padding-left:20px}.nf97-bd li{margin:0 0 8px}@media(prefers-reduced-motion:reduce){.nf97-bg,.nf97-pn{transition:none}}';
    document.head.appendChild(st);
    drawer=document.createElement('div');drawer.className='nf97';drawer.setAttribute('role','dialog');drawer.setAttribute('aria-modal','true');drawer.setAttribute('aria-label','Detail');
    drawer.innerHTML='<div class="nf97-bg"></div><aside class="nf97-pn"><div class="nf97-hd"><b></b><button type="button" class="nf97-x" aria-label="Tutup">&times;</button></div><div class="nf97-bd"></div></aside>';
    document.body.appendChild(drawer);
    ttl=drawer.querySelector('.nf97-hd b');body=drawer.querySelector('.nf97-bd');
    drawer.querySelector('.nf97-bg').addEventListener('click',close);
    drawer.querySelector('.nf97-x').addEventListener('click',close);
    document.addEventListener('keydown',function(e){if(e.key==='Escape'&&drawer.classList.contains('on')){e.stopPropagation();close()}},true);
  }
  function open(title,html){
    mk();lastFocus=document.activeElement;
    ttl.textContent=title||'Keterangan';body.innerHTML=html||'';
    drawer.classList.add('on');requestAnimationFrame(function(){requestAnimationFrame(function(){drawer.classList.add('go')})});
    drawer.querySelector('.nf97-x').focus();
  }
  function close(){
    if(!drawer)return;drawer.classList.remove('go');
    setTimeout(function(){drawer.classList.remove('on')},200);
    try{lastFocus&&lastFocus.focus&&lastFocus.focus()}catch(e){}
  }
  function clean(el){
    var c=el.cloneNode(true);
    c.querySelectorAll('.nf97-i').forEach(function(x){x.remove()});
    c.querySelectorAll('script,style').forEach(function(x){x.remove()});
    [c].concat([].slice.call(c.querySelectorAll('*'))).forEach(function(x){
      [].slice.call(x.attributes).forEach(function(a){if(/^on/i.test(a.name)||a.name==='id'||a.name==='style'||a.name==='class')x.removeAttribute(a.name)});
    });
    var h=c.innerHTML.trim();
    if(c.tagName==='OL'||c.tagName==='UL')h='<'+c.tagName.toLowerCase()+'>'+h+'</'+c.tagName.toLowerCase()+'>';
    else if(!/<(p|ol|ul|li|div|br)\b/i.test(h))h='<p>'+h+'</p>';
    return h;
  }
  /* F2: potongan yang meninggalkan kurung buka tanpa pasangan ditutup "…)" */
  function bal(x){var o=(x.match(/\(/g)||[]).length,c=(x.match(/\)/g)||[]).length;return o>c?x.replace(/[,;\s…]+$/,'')+'…)':x}
  function short(t){
    var s=t.split(/(?<=[.!?])\s+/)[0].replace(/[.:]$/,'');
    if(s.length<=MAXLEN)return s;
    var cut=Math.max(s.lastIndexOf(',',MAXLEN),s.lastIndexOf(';',MAXLEN),s.lastIndexOf(' - ',MAXLEN));
    if(cut>=24)return bal(s.slice(0,cut));
    cut=s.lastIndexOf(' ',MAXLEN-2);
    return bal(s.slice(0,cut>20?cut:MAXLEN-2)+'…');
  }
  function title(el){
    for(var n=el;n&&n.tagName!=='BODY';n=n.parentElement){
      var h=n.querySelector&&n.querySelector('h1,h2,h3,h4,legend,.doc-title');
      if(h&&!el.contains(h)&&h.textContent.trim().length<60)return h.textContent.trim();
    }
    return 'Keterangan';
  }
  function candidate(el,d){
    var w=d.defaultView;
    if(el.__nf)return false;
    if(el.closest(SKIP))return false;
    var t=(el.textContent||'').replace(/\s+/g,' ').trim();
    if(t.length<MINLEN)return false;
    if(el.querySelector('button,input,select,textarea,a[href],[onclick],img,svg,table,canvas,video,iframe'))return false;
    if(el.querySelector('div,p,section,ul,ol,h1,h2,h3,h4')&&!el.matches('ol,ul'))return false;
    if(el.matches('td,th,li,button,label,a,h1,h2,h3,h4,b,strong,option,summary'))return false;
    var known=false;try{known=el.matches(KNOWN)}catch(e){}
    var strict=el.closest(STRICT);
    if(strict&&!known)return false;
    if(known)return true;
    var cs=w.getComputedStyle(el),bs=w.getComputedStyle(d.body);
    var fs=parseFloat(cs.fontSize)||14,fw=parseInt(cs.fontWeight,10)||400;
    if(fs>13.6||fw>500)return false;
    return cs.color!==bs.color||(+cs.opacity<1);
  }
  function apply(el){
    var t=(el.textContent||'').replace(/\s+/g,' ').trim();
    var s=short(t);if(!s||s===t&&t.length<MINLEN)return;
    if(/^(OL|UL)$/.test(el.tagName)){var bb=el.querySelector('li b,li strong'),nl=el.querySelectorAll('li').length;if(bb)s=bb.textContent.replace(/[:\s]+$/,'')+(nl>1?' (+'+(nl-1)+' catatan)':'')}
    var full=clean(el),ttl_=title(el),orig=el.innerHTML;
    el.innerHTML='';
    el.appendChild(el.ownerDocument.createTextNode(s));
    var b=el.ownerDocument.createElement('button');b.type='button';b.className='nf97-i';b.setAttribute('aria-label','Lihat detail');b.title='Lihat detail';b.innerHTML=IC;
    el.appendChild(b);
    el.classList.add('nf97-t');if(/^(OL|UL)$/.test(el.tagName))el.classList.add('nf97-l');
    el.__nf={orig:orig,out:el.innerHTML};
    var go=function(e){e.preventDefault();e.stopPropagation();open(ttl_,full)};
    el.addEventListener('click',go,true);
    el.__nf.go=go;
  }
  function restore(set){
    set.forEach(function(el){var n=el.__nf;if(!n)return;try{el.removeEventListener('click',n.go,true);el.innerHTML=n.orig;el.classList.remove('nf97-t','nf97-l')}catch(e){}el.__nf=null;set.delete(el)});
  }
  function scan(d,set){
    if(!d.body)return;
    /* elemen yang isinya diubah modul: kembalikan lalu proses ulang */
    set.forEach(function(el){if(!el.isConnected){set.delete(el);return}if(el.__nf&&el.innerHTML!==el.__nf.out){el.removeEventListener('click',el.__nf.go,true);el.__nf=null;el.classList.remove('nf97-t');set.delete(el)}});
    var list=d.body.querySelectorAll('p,span,small,div,em,i,ol,ul');
    for(var i=0;i<list.length;i++){var el=list[i];if(!el.isConnected)continue;if(candidate(el,d)){apply(el);if(el.__nf)set.add(el)}}
  }
  function style(d){
    if(d.getElementById('nf97css'))return;
    var s=d.createElement('style');s.id='nf97css';s.textContent=CSS;(d.head||d.documentElement).appendChild(s);
  }
  function attach(d){
    if(!d||d.__nfa)return;d.__nfa=1;
    var set=new Set(),tm=0,busy=0;
    var run=function(){tm=0;busy=1;try{scan(d,set)}catch(e){}setTimeout(function(){busy=0},0)};
    var go=function(){if(!tm)tm=setTimeout(run,90)};
    var start=function(){style(d);run();
      var MO=d.defaultView.MutationObserver||MutationObserver;
      new MO(function(){if(!busy)go();else go()}).observe(d.documentElement,{childList:true,subtree:true,characterData:true});
    };
    if(d.readyState==='loading')d.addEventListener('DOMContentLoaded',start);else start();
    var w=d.defaultView;
    w.addEventListener('beforeprint',function(){restore(set)});
    w.addEventListener('afterprint',go);
    d.addEventListener('keydown',function(e){if(e.key==='Escape'&&drawer&&drawer.classList.contains('on'))close()});
  }
  window.OPAInfo={open:open,close:close,attach:attach};
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){attach(document)});else attach(document);
})();
