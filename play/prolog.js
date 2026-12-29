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
 ['Take their people. Turn them into monsters. Get Maren back.']];
let el=null,i=0,jam=0,habis=null;const src=n=>`img/kartu/${String(n+1).padStart(2,'0')}.webp?v=${window.V||''}`,muat={};
const siapkan=n=>{if(n<K.length&&!muat[n]){muat[n]=new Image();muat[n].src=src(n)}};
addEventListener('load',()=>setTimeout(()=>SUARA.tema(-1),800));
function buat(){el=document.createElement('div');el.id='pro';el.innerHTML='<img alt="" draggable="false"><div class="tx"><div class="gs"></div><p></p><div class="r"><button data-p="mut"></button><button data-p="lewat">Skip</button><button data-p="lanjut" class="go">Next</button></div></div>';document.body.appendChild(el);
 el.addEventListener('click',e=>{const b=e.target.closest('button'),a=b?b.dataset.p:'lanjut';if(a==='mut'){SUARA.bisu(!SUARA.bisu());tombol()}else if(a==='lewat')tutup();else maju()})}
const tombol=()=>{el.querySelector('[data-p=mut]').textContent=SUARA.bisu()?'Sound off':'Sound on';el.querySelector('[data-p=lanjut]').textContent=i===K.length-1?'Play':'Next'};
function tampil(){const[t]=K[i],g=el.querySelector('img');siapkan(i);siapkan(i+1);g.classList.remove('in');void g.offsetWidth;g.src=src(i);g.classList.add('in');el.querySelector('p').textContent=t;el.querySelector('.gs').innerHTML=K.map((_,n)=>`<i${n<=i?' class="on"':''}></i>`).join('');tombol();detak()}
function detak(){if(!el||el.hidden)return;if(!SUARA.nyala())return;SUARA.tema(1);SUARA.latar('mati')}
function maju(){if(i<K.length-1){i++;tampil()}else tutup()}
function tutup(){clearInterval(jam);SUARA.tema(0);SUARA.latar('mati');el.hidden=true;const f=habis;habis=null;if(f)f()}
return{main(f){if(!el)buat();habis=f;i=0;el.hidden=false;clearInterval(jam);jam=setInterval(detak,120);SUARA.tema(1);tampil()},get aktif(){return!!el&&!el.hidden},get i(){return i},K,maju}})();
