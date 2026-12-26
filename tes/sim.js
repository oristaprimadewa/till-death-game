// Tes HP: pasukan jalan dan bentrok, cukup buat beban gambar. Bukan aturan main yang sebenarnya.
const U={hound:{s:4.6,hp:22,dm:7,r:1.5,cd:.8,sz:.62},grub:{s:1.7,hp:16,dm:4,r:1.2,cd:.9,sz:.45},ripper2:{s:2.5,hp:60,dm:20,r:2.1,cd:1.1,sz:.8},hauler2:{s:1.3,hp:130,dm:34,r:10,cd:3,sz:1.25},prajurit:{s:1.9,hp:46,dm:9,r:2.0,cd:1,sz:.55},warga:{s:2.7,hp:14,dm:0,r:0,cd:9,sz:.5},warga2:{s:2.5,hp:14,dm:0,r:0,cd:9,sz:.5}};
const S={u:[],mati:[],darah:[],tembak:[],kilat:[],t:0,n:0,view:{x0:-9,x1:13,y0:-12,y1:12},batu:[]};
const RN=Math.random,GD=new Map();
function lahir(k,sisi,awal){const v=S.view,y=v.y0+1+RN()*(v.y1-v.y0-2),L=v.x1-v.x0;let x=sisi?v.x1+1+RN()*3:v.x0-1-RN()*5;if(awal)x=sisi?v.x0+L*(.60+RN()*.38):v.x0+L*(RN()*.48);x=Math.max(-31.5,Math.min(31.5,x));S.u.push({k,sisi,x,y,a:sisi?90:-90,hp:U[k].hp,f:RN(),cd:RN()*1.5,g:0,tg:null,cari:RN()*.4,hx:v.x0+L*(.55+RN()*.36),hy:y})}
const pilih=sisi=>{const r=RN();return sisi?(r<.74?'prajurit':r<.87?'warga':'warga2'):(r<.22?'grub':r<.62?'hound':r<.90?'ripper2':'hauler2')};
// jumlah total, 55 persen monster
function isi(n,awal){S.n=n;const m=Math.round(n*.55),c=[0,0];for(const o of S.u)c[o.sisi]++;for(let s=0;s<2;s++){const w=s?n-m:m;while(c[s]<w){lahir(pilih(s),s,awal);c[s]++}if(c[s]>w){let d=c[s]-w;S.u=S.u.filter(o=>o.sisi!==s||d--<=0)}}}
function gores(x,y,r){S.darah.push([x,y,r,RN()*4|0]);if(S.darah.length>220)S.darah.shift()}
function luka(o,d){o.hp-=d;if(RN()<.35)gores(o.x+RN()*.8-.4,o.y+RN()*.6-.3,.5+RN()*.5);if(o.hp<=0&&!o.x_){o.x_=1;S.mati.push([o.k,o.x,o.y,o.a]);if(S.mati.length>110)S.mati.shift();gores(o.x,o.y,1.1+U[o.k].sz)}}
function langkah(dt){S.t+=dt;GD.clear();for(const o of S.u){const k=(o.x/2+99|0)*1000+(o.y/2+99|0);let l=GD.get(k);if(!l)GD.set(k,l=[]);l.push(o)}
 for(const o of S.u){const T=U[o.k];o.cd-=dt;o.cari-=dt;if(o.g>0)o.g-=dt;
  if(o.cari<=0||!o.tg||o.tg.x_){o.cari=.4+RN()*.2;o.tg=null;let b=o.sisi?81:900;if(T.dm)for(const e of S.u)if(e.sisi!==o.sisi&&!e.x_){const d=(e.x-o.x)**2+(e.y-o.y)**2;if(d<b){b=d;o.tg=e}}}
  let vx=0,vy=0;const e=o.tg;if(e){const dx=e.x-o.x,dy=e.y-o.y,d=Math.hypot(dx,dy)||1,R=T.r+U[e.k].sz*.5;if(d>R){vx=dx/d;vy=dy/d}else{o.a=Math.atan2(-dx,-dy)*57.2958;if(o.cd<=0){o.cd=T.cd*(.85+RN()*.3);o.g=.45;if(o.k==='hauler2')S.tembak.push({x:o.x+dx/d*1.6,y:o.y+dy/d*1.6,x0:o.x,y0:o.y,x1:e.x,y1:e.y,t:0,l:d/13,d:T.dm});else luka(e,T.dm)}}}
  else if(o.sisi&&T.dm){const dx=o.hx-o.x,dy=o.hy-o.y,d=Math.hypot(dx,dy);if(d>.6){vx=dx/d;vy=dy/d}}else{vx=1;vy=Math.sin(S.t*.5+o.hy)*.35;if(o.sisi){const w=o.x>S.view.x1+3;if(w){o.x=S.view.x1-RN()*6;o.y=o.hy}}}
  let px=0,py=0;const cx=o.x/2+99|0,cy=o.y/2+99|0;for(let i=-1;i<2;i++)for(let j=-1;j<2;j++){const l=GD.get((cx+i)*1000+cy+j);if(l)for(const q of l)if(q!==o){const dx=o.x-q.x,dy=o.y-q.y,R=T.sz+U[q.k].sz,d=dx*dx+dy*dy;if(d<R*R&&d>1e-4){const h=Math.sqrt(d),w=(R-h)/h;px+=dx*w;py+=dy*w}}}
  for(const b of S.batu){const dx=o.x-b[0],dy=o.y-b[1],R=b[2]+T.sz*.6,d=dx*dx+dy*dy;if(d<R*R&&d>1e-4){const h=Math.sqrt(d);px+=dx/h*(R-h)*3+dy/h*.6;py+=dy/h*(R-h)*3-dx/h*.6}}
  const L=Math.hypot(px,py);if(L>1.4){px*=1.4/L;py*=1.4/L}const m=o.g>0?0:1,ox=o.x,oy=o.y;o.x+=(vx*m*T.s+px*3)*dt;o.y+=(vy*m*T.s+py*3)*dt;o.x=Math.max(-31.5,Math.min(31.5,o.x));o.y=Math.max(-35,Math.min(35,o.y));
  o.jl=(vx||vy)&&m;if(o.jl){let t=Math.atan2(-vx,-vy)*57.2958,d=((t-o.a+540)%360+360)%360-180;o.a+=Math.max(-420*dt,Math.min(420*dt,d));o.a=((o.a+540)%360+360)%360-180;o.f=(o.f+dt*T.s*(o.k==='hound'?.42:o.k==='grub'?.8:.5))%1}}
 for(const b of S.tembak){b.t+=dt;const q=Math.min(1,b.t/b.l);b.x=b.x0+(b.x1-b.x0)*q;b.y=b.y0+(b.y1-b.y0)*q;b.z=1.8*(1-q)+Math.sin(q*3.14)*2.2;if(q>=1){b.x_=1;S.kilat.push([b.x1,b.y1,0]);gores(b.x1,b.y1,1.4);for(const e of S.u)if(e.sisi&&(e.x-b.x1)**2+(e.y-b.y1)**2<4)luka(e,b.d)}}
 S.tembak=S.tembak.filter(b=>!b.x_);for(const k of S.kilat)k[2]+=dt*2.6;S.kilat=S.kilat.filter(k=>k[2]<1);S.u=S.u.filter(o=>!o.x_);isi(S.n)}
