var PROLOG=(()=>{
const K=[
 ['Wade built canals. Today he gave the city clean water.'],
 ['He stood with Maren, the king\'s daughter. "Till death," he said.'],
 ['Before she could answer, the water killed the guests.'],
 ['"I saw him at the pipes!"'],
 ['They took Maren from him.'],
 ['No proof. No mercy. The king just watched.'],
 ['They killed Wade. They could not kill his rage.'],
 ['Far above, something felt it.'],
 ['It was not from this world.'],
 ['Her name is Hush.'],
 ['Hush touched his heart. It beat again.'],
 ['"I will give you monsters," she said. "Go and get her back."']];let L=K,OP=null,lg=1;
let el=null,i=0,jam=0,habis=null;const src=n=>`img/kartu/${String(n+1).padStart(2,'0')}.webp?v=${window.V||''}`,muat={};
const siapkan=n=>{if(L===K&&n<K.length&&!muat[n]){muat[n]=new Image();muat[n].src=src(n)}};
addEventListener('load',()=>setTimeout(()=>SUARA.tema(-1),800));
function buat(){el=document.createElement('div');el.id='pro';el.innerHTML='<img alt="" draggable="false"><div class="tx"><div class="gs"></div><p></p><div class="r"><button data-p="mut"></button><button data-p="lewat">Skip</button><button data-p="lanjut" class="go">Next</button></div><div class="pl" hidden></div></div>';document.body.appendChild(el);
 el.addEventListener('click',e=>{const b=e.target.closest('button'),a=b?b.dataset.p:'lanjut';if(OP&&i===L.length-1&&a!=='mut'){if(a==='0'||a==='1')tutup(+a);return}if(a==='mut'){SUARA.bisu(!SUARA.bisu());tombol()}else if(a==='lewat'){if(OP){i=L.length-1;tampil()}else tutup()}else maju()})}
const tombol=()=>{el.querySelector('[data-p=mut]').textContent=SUARA.bisu()?'Sound off':'Sound on';el.querySelector('[data-p=lanjut]').textContent=i===L.length-1?(L===K?'Play':'Continue'):'Next';const p=OP&&i===L.length-1;el.querySelector('.r').hidden=!!p;const q=el.querySelector('.pl');q.hidden=!p;if(p)q.innerHTML=OP.map((t,n)=>`<button data-p="${n}">${t}</button>`).join('')};
const gmb=n=>{if(L===K)return'';for(;n>=0;n--)if(Array.isArray(L[n]))return`img/cerita/${L[n][1]}.webp?v=${window.V||''}`;return''};let gl_='';
function tampil(){const t=L===K||Array.isArray(L[i])?L[i][0]:L[i],gm=gmb(i),g=el.querySelector('img'),p=el.querySelector('p');el.classList.toggle('teks',L!==K&&!gm);el.classList.toggle('pilihan',!!OP&&!!gm);if(L!==K){if(gm&&gm!==gl_){g.classList.remove('in');void g.offsetWidth;g.src=gm;g.classList.add('in')}gl_=gm;for(let n=i+1;n<L.length;n++)if(Array.isArray(L[n])){const q=gmb(n);if(!muat[q])(muat[q]=new Image()).src=q;break}}else gl_='';if(L===K){siapkan(i);siapkan(i+1);g.classList.remove('in');void g.offsetWidth;g.src=src(i);g.classList.add('in')}p.classList.remove('in');void p.offsetWidth;p.classList.add('in');p.textContent=t;el.querySelector('.gs').innerHTML=L.map((_,n)=>`<i${n<=i?' class="on"':''}></i>`).join('');tombol();detak()}
function detak(){if(!el||el.hidden)return;if(!SUARA.nyala())return;if(lg)SUARA.tema(1);SUARA.latar('mati')}
function maju(){if(i<L.length-1){i++;tampil()}else tutup()}
function tutup(v){clearInterval(jam);SUARA.tema(0);SUARA.latar('mati');el.hidden=true;const f=habis;habis=null;if(f)f(v)}
const mulai_=(l,o,f,m)=>{if(!el)buat();L=l;OP=o||null;lg=m;habis=f;i=0;el.hidden=false;clearInterval(jam);jam=setInterval(detak,120);if(lg)SUARA.tema(1);tampil()};
return{main(f){mulai_(K,null,f,1)},teks(l,o,f,m){mulai_(l,o,f,m)},get aktif(){return!!el&&!el.hidden},get i(){return i},K,maju}})();
