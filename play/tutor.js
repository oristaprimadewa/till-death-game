var TUTOR=(()=>{
const ada=s=>{const a=arahan()[0];return a.includes(s)};
const U=[
 ['urat','tab','TAB: INSIDE YOUR BASE','Each card is an organ you grew. Veins carry fluids between them. No vein, no work. Drag from a dot under one card to a dot on top of another.',()=>ada('pull Water')],
 ['grub','grub','GRUB','The Hatchery turns Water into Grubs. A Grub crawls into a person and brings them to you.',()=>!G.ev.ap_slot&&grubSiap().length>0],
 ['slot','slot','SLOT','A person in a Slot gives you DNA, Brain, Blood and Seed. More stars, more fluid. Good Seed in the Womb makes more eggs at once.',()=>G.ev.slot1&&!G.ev.telur1],
 ['host','host','HOST','An egg hatches. The Grub crawls into the Host. A monster breaks out, and the person dies.',()=>ada('then HOST')],
 ['curiga','mata','SUSPICION','Every person you take fills the bar under the town name. When it turns orange, more guards come, and they kill your Workers. Stop, or take from another town. It calms down by itself.',()=>Object.keys(DESA).some(id=>G.ps[id].ada&&!G.ps[id].jatuh&&G.ps[id].curiga>2)],
 ['attack','ripper','ATTACK','Pick monsters on the left, tap a town, then ATTACK. Tap the ground to just send them there. Fire, Venom and Mist need two beds.',()=>ada('SELECT the pack')&&!hancur().length]];
let el=null,D=[],n=0,habis=null;const src=k=>`img/klip/${k}.webp?v=${window.V||''}`,muat={},siapkan=k=>{if(k&&!muat[k]){muat[k]=new Image();muat[k].src=src(k)}};
function buat(){el=document.createElement('div');el.id='tut';el.innerHTML='<div class="pn"><h3></h3><img alt="" draggable="false"><p></p><div class="r"><button class="go"></button></div></div>';document.body.appendChild(el);el.querySelector('button').onclick=()=>{if(++n<D.length)isi();else{el.hidden=true;const f=habis;habis=null;if(f)f()}}}
function isi(){const u=U.find(q=>q[0]===D[n]);el.querySelector('h3').innerHTML=`<svg class="i"><use href="#i-${u[1]}"/></svg>${u[2]}${D.length>1?`<em>${n+1} of ${D.length}</em>`:''}`;el.querySelector('img').src=src(u[0]);el.querySelector('p').textContent=u[3];el.querySelector('button').textContent=n<D.length-1?'Next':'Got it';siapkan(D[n+1])}
return{U,cek(){for(const u of U)if(!G.ev['cuplik_'+u[0]]){siapkan(u[0]);if(u[4]()){G.ev['cuplik_'+u[0]]=G.t||1;return u[0]}}return''},tampil(k,f){if(!el)buat();D=k;n=0;habis=f;isi();el.hidden=false},semua:()=>U.map(u=>u[0]),get aktif(){return!!el&&!el.hidden}}})();
