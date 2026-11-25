/* v96: kutipan di Menu Utama. Berganti tiap Menu Utama dibuka; urutan acak tanpa ulang sampai semua tampil. */
(function(){
var Q=(window.OPA_QUOTES||[]).map(function(s){var a=s.split('|');return{k:a[0],t:a[1],s:a[2]||''}}),KEY='opa-q-ord',cur=null,last=0;
function load(){try{return JSON.parse(localStorage.getItem(KEY))}catch(e){return null}}
function shuffle(n){var o=[],i,j,t;for(i=0;i<n;i++)o.push(i);for(i=n-1;i>0;i--){j=Math.floor(Math.random()*(i+1));t=o[i];o[i]=o[j];o[j]=t}return o}
function next(){if(!Q.length)return;var st=load();
 if(!st||st.n!==Q.length||!st.o||st.p+1>=st.o.length){var pv=st&&st.o?st.o[st.p]:-1;st={n:Q.length,o:shuffle(Q.length),p:0};if(st.o.length>1&&st.o[0]===pv){var x=st.o[0];st.o[0]=st.o[1];st.o[1]=x}}else st.p++;
 try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){}cur=Q[st.o[st.p]]}
function put(anim){var h=document.getElementById('hm');if(!h||!cur)return;var hx=h.querySelector('.hx'),hero=hx&&hx.querySelector('.hx-hero');if(!hero)return;
 var o=hx.querySelector('.hx-qt');if(o)o.remove();
 var d=document.createElement('div');d.className='hx-qt'+(anim?' n':'');d.dataset.k=cur.k;d.setAttribute('aria-label','Kutipan');
 var w=document.createElement('div'),p=document.createElement('p'),c=document.createElement('cite'),b=document.createElement('button');
 p.textContent='“'+cur.t+'”';c.textContent='— '+cur.s;w.style.flex='1';w.appendChild(p);w.appendChild(c);
 b.type='button';b.textContent='↻';b.title='Kutipan lain';b.setAttribute('aria-label','Kutipan lain');
 b.onclick=function(){next();put(true)};d.appendChild(w);d.appendChild(b);hero.after(d)}
var s0=window.show;
if(typeof s0==='function')window.show=function(m){if(m===-2&&Date.now()-last>800){next();last=Date.now()}var r=s0.apply(this,arguments);if(m===-2)put(true);return r};
var hm=document.getElementById('hm');
if(hm)new MutationObserver(function(){var hx=hm.querySelector('.hx');if(hx&&!hx.querySelector('.hx-qt'))put(false)}).observe(hm,{childList:true});
window.OPAQuotes={count:Q.length,next:function(){next();put(true)}};
})();
