// Aturan main map 1 Bagian A: Wade bangun sampai The Fold jatuh. Nggak nyentuh layar, jadi bisa dites tanpa browser.
var RX=y=>-20+5*Math.sin(y*.09)+2*Math.sin(y*.23),KW=192,KH=180,LX=96,LY=90;
var HARGA={root:20,hatchery:30,scout:10,grub:20},LAMA={scout:8,grub:12},TITIK=[{n:'Near the village',d:'Close to food. Open on two sides.',x:-13.4,y:0},{n:'Behind the rocks',d:'Further away. Only one way in.',x:-16.2,y:-24}];
var TEMPAT={fold:{n:'The Fold',d:'Shepherds, sheep and dogs. No guards.',beri:'Flesh, 1 a second',gen:'Hound gene',x:20.5,y:15,r:12},grave:{n:'Graveyard',d:'Nobody comes here at night.',beri:'Bone, 0.75 a second',gen:'',x:22,y:-15,r:6}};
var TAHAP={sakit:25,ubah:15,makan:45,lebur:35};
var acak=(()=>{let s=77;return()=>(s=s*16807%2147483647)/2147483647})();
var G;
function baru(batu){G={t:0,laju:1,henti:0,air:60,daging:0,tulang:0,u:[],b:[],urat:[],titik:0,heart:null,kabut:new Uint8Array(KW*KH),kab:1,jamur:new Uint8Array(KW*KH),merah:new Uint8Array(KW*KH),jalur:new Uint8Array(KW*KH),kotor:1,kata:[],antre:[],kabar:[],kartu:null,tahu:{},inf:{},hum:100,id:1,batu:batu||[],mayat:[],darah:[],percik:[],kirim:[],tab:0,tamat:0,cari:{aktif:0,cara:'quiet',habis:0},curiga:0,serpih:[],sarang:null,getar:0,ev:{},lampu:1,gen:{},pilihan:{}};
 G.wade=unit('wade',4,-37.4);G.hush=unit('hush',5.6,-36.6);buka(4,-37,7.5);
 for(let i=0;i<9;i++){const a=i*.698,o=unit(i%3===1?'warga2':'warga',20.5+Math.cos(a)*(3+i%3*1.6),15+Math.sin(a)*(2.6+i%2*2));o.desa=1;o.nama=['Tom','Ada','Wil','Sam','Nell','Rob','Edd','Meg','Hal'][i]}
 for(let i=0;i<2;i++){const o=unit('anjing',18+i*6,12+i*3);o.desa=1}for(let i=0;i<6;i++){const o=unit('domba',14.4+(i%3)*1.9,9+(i/3|0)*1.6);o.kandang=1}return G}
function unit(k,x,y){const o={id:G.id++,k,x,y,a:-40,f:acak(),jl:0,hx:x,hy:y,tt:acak()*4,z:1};G.u.push(o);return o}
function sel(x,y){const i=(x+LX/2)*2|0,j=(LY/2-y)*2|0;return i<0||j<0||i>=KW||j>=KH?-1:j*KW+i}
function tulis(A,x,y,r,s,m){const i0=Math.max(0,(x-r-s+LX/2)*2|0),i1=Math.min(KW-1,(x+r+s+LX/2)*2|0),j0=Math.max(0,(LY/2-y-r-s)*2|0),j1=Math.min(KH-1,(LY/2-y+r+s)*2|0);for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const d=Math.hypot((i+.5)/2-LX/2-x,LY/2-(j+.5)/2-y),v=Math.min(255,Math.max(0,(m+(r-d)/s)*255)),c=j*KW+i;if(v>A[c])A[c]=v}G.kotor=1}
var buka=(x,y,r)=>tulis(G.kabut,x,y,r,3,0),terang=(x,y)=>{const c=sel(x,y);return c<0?0:G.kabut[c]/255};
function ngomong(o,txt,jeda=0){G.antre.push({o,txt,jeda})}
function sebut(o,txt){G.kata=G.kata.filter(q=>q.o!==o);G.kata.push({o,txt,t:2.6+txt.length*.06})}
var kabar=t=>{G.kabar.push(t);if(G.kabar.length>4)G.kabar.shift()};
function sekali(k,f){if(!G.ev[k]){G.ev[k]=G.t||.01;f&&f()}}
var dari=(k,d)=>G.ev[k]&&G.t-G.ev[k]>=d;
// ---- gerak ----
function dorong(o,r=.4){const x=RX(o.y);if(o.x<x+3.1)o.x+=(x+3.1-o.x)*.5;if(o.k!=='grub'&&o.k!=='hush'&&!(o.tembus>0))for(const b of G.batu){const dx=o.x-b[0],dy=o.y-b[1],R=b[2]+r,d=dx*dx+dy*dy;if(d<R*R&&d>1e-4){const h=Math.sqrt(d),q=(R-h)/h;o.x+=dx*q*.6-dy*q*.45;o.y+=dy*q*.6+dx*q*.45}}o.x=Math.max(-47,Math.min(47,o.x));o.y=Math.max(-44,Math.min(44,o.y))}
function jalan(o,x,y,s,dt,dekat=.3){const dx=x-o.x,dy=y-o.y,d=Math.hypot(dx,dy);if(d<dekat){o.jl=0;return 1}const q=Math.min(1,s*dt/d),ax=o.x,ay=o.y;o.x+=dx*q;o.y+=dy*q;dorong(o);if(o!==G.wade){if(o.tembus>0)o.tembus-=dt;else if(Math.hypot(o.x-ax,o.y-ay)<s*dt*.4){o.mc=(o.mc||0)+dt;if(o.mc>.7){o.mc=0;o.tembus=1.5}}else o.mc=0}let t=Math.atan2(-dx,-dy)*57.2958,e=((t-o.a+540)%360+360)%360-180;o.a+=Math.max(-460*dt,Math.min(460*dt,e));o.a=((o.a+540)%360+360)%360-180;o.jl=1;o.f=(o.f+dt*s*(o.k==='grub'?.7:o.k==='hush'?.28:o.k==='kayang'||o.k==='gumpal'?.32:.42))%1;return 0}
// ---- perintah pemain ----
var SIM={
 jalanKe(x,y){G.wade.tx=x;G.wade.ty=y;G.wade.ada=1;sekali('gerak')},
 tanam(i){if(G.heart||!G.titik)return 0;G.mau=i;const T=TITIK[i];this.jalanKe(T.x+2.6,T.y-2.2);return 1},
 bisa(j,x,y){const H=G.heart;if(!H)return'Plant the Heart first';if(Math.hypot(x-H.x,y-H.y)>H.r-.6)return'Build on the red ground';const s=x-RX(y);if(s<3)return'Too deep in the water';if(j==='root'&&s>6)return'A Root must touch the river bank';for(const b of G.b)if(Math.hypot(b.x-x,b.y-y)<3.3)return'Too close to another building';if(Math.hypot(x-H.x,y-H.y)<3.6)return'Too close to the Heart';for(const b of G.batu)if(!b[3]&&Math.hypot(b[0]-x,b[1]-y)<b[2]+1)return'Something is in the way';return''},
 bangun(j,x,y){const e=this.bisa(j,x,y);if(e)return e;const n=G.b.filter(b=>b.j===j).length;if(j==='root'&&n&&G.daging<20)return'A second Root needs 20 Flesh too';if(j==='root'&&n>1)return'Two Roots are enough here';if(j==='hatchery'&&n)return'One Hatchery is enough here';if(G.air<HARGA[j])return'Not enough Water';G.air-=HARGA[j];if(j==='root'&&n)G.daging-=20;const b={id:j[0]+(n+1),j,n:j==='root'?(n?'Root 2':'Root'):'Hatchery',x,y,lahir:G.t,isi:0,q:[],p:0};G.b.push(b);G.batu.push([x,y,j==='root'?.9:1.7,1]);if(j==='root')G.urat.push([b.id,'heart']);sekali(j);return''},
 sambung(a,b){const A=sumber(a),B=node(b);if(!A)return'Only a source can feed something';if(!B||a===b)return'';if(b!=='heart'&&!(b[0]==='h'))return'That cannot drink';if(b[0]==='h'&&A.jenis!=='air')return'The Hatchery only drinks Water';if(G.urat.some(u=>u[0]===a&&u[1]===b))return'Already joined';G.urat.push([a,b]);if(b[0]==='h')sekali('urat');return''},
 putus(a,b){const n=G.urat.length;G.urat=G.urat.filter(u=>!(u[0]===a&&u[1]===b));return n!==G.urat.length},
 buat(j){const h=G.b.find(b=>b.j==='hatchery');if(!h)return'Build a Hatchery first';if(h.q.length>3)return'The Hatchery is busy';h.q.push(j);sekali('pesan'+j);return''},
 siap:j=>G.u.filter(o=>o.k===j&&o.siap),
 cari(cara){if(cara)G.cari.cara=cara;if(!G.u.some(o=>o.k==='scout'))return'Grow a Scout first';if(G.cari.habis)return'Nothing left to scan';G.cari.aktif=1;for(const o of G.u)o.jalur=null;sekali('kirimscout');return''},
 cara(c){G.cari.cara=c;for(const o of G.u)o.jalur=null},
 pulang(){G.cari.aktif=0},
 grub(p){const T=TEMPAT[p];if(!G.tahu[p])return'You have not found it yet';if(G.inf[p])return'A Grub is already there';const o=this.siap('grub')[0];if(!o)return'No Grub is ready';o.siap=0;o.kerja=p;G.inf[p]={s:'jalan',t:0,m:0};sekali('kirim'+p);return''},
 pilih(i){const k=G.kartu;if(!k)return;G.kartu=null;G.pilihan[k.id]=i;if(k.id==='anak'){if(i){G.daging+=20;G.hum-=15;kabar('+20 Flesh. The trees go quiet.')}else{G.hum+=5;kabar('Two small shapes run into the dark.')}G.anak=i?'kejar':'lepas'}}
};
var node=id=>id==='heart'?G.heart&&{n:'Heart'}:G.b.find(b=>b.id===id)||(id==='fold'||id==='grave'?G.inf[id]&&G.inf[id].s==='panen'&&TEMPAT[id]:null);
function sumber(id){if(id==='fold')return G.inf.fold&&G.inf.fold.s==='panen'?{jenis:'daging',v:1}:null;if(id==='grave')return G.inf.grave&&G.inf.grave.s==='panen'?{jenis:'tulang',v:.75}:null;const b=G.b.find(b=>b.id===id);return b&&b.j==='root'?{jenis:'air',v:1.5}:null}
// ---- aliran ----
function alir(dt){G.masuk={air:0,daging:0,tulang:0};G.arus={};const ids=G.b.filter(b=>b.j==='root'&&G.t-b.lahir>3).map(b=>b.id).concat(['fold','grave']);for(const id of ids){const s=sumber(id);if(!s)continue;const L=G.urat.filter(u=>u[0]===id&&(u[1]==='heart'||G.b.find(b=>b.id===u[1]).isi<40));for(const u of L){const v=s.v/L.length;G.arus[u.join()]=v;if(u[1]==='heart'){G[s.jenis]=Math.min(200,G[s.jenis]+v*dt);G.masuk[s.jenis]+=v}else G.b.find(b=>b.id===u[1]).isi+=v*dt}}
 for(const h of G.b)if(h.j==='hatchery'){const j=h.q[0];h.nunggu='';if(!j)continue;if(!h.bayar){if(h.isi>=HARGA[j]){h.isi-=HARGA[j];h.bayar=1;h.p=0}else{h.nunggu='Needs '+Math.ceil(HARGA[j]-h.isi)+' more Water';continue}}h.p+=dt/LAMA[j];if(h.p>=1){h.q.shift();h.bayar=0;h.p=0;const n=G.u.filter(o=>o.k===j&&o.siap).length,o=unit(j,h.x+.2,h.y-1.6);o.siap=1;o.hx=h.x+(j==='scout'?-2.7:2.2+n*.9);o.hy=h.y-(j==='scout'?-.9+n*1.2:2.4+n*.4);kabar(j==='scout'?'A Scout is ready':'A Grub is ready');sekali('jadi'+j)}}}
// ---- monster meledak, jadi sarang darah ----
var BENGKAK=5;
function meledak(m){m.x_=1;const x=m.x,y=m.y;G.sarang={x,y,lahir:G.t+.5};G.batu.push([x,y,1.7,1]);G.getar=1;for(let i=0;i<3;i++)G.percik.push([x+(acak()-.5)*1.4,y+(acak()-.5),-i*.12,1]);
 for(let i=0;i<46;i++){const a=acak()*6.283,d=acak()**.7*5.5;G.darah.push([x+Math.cos(a)*d,y+Math.sin(a)*d*.85,.7+acak()*1.5*(1-d/8),acak()*4|0])}
 for(let i=0;i<34;i++){const a=acak()*6.283,v=2+acak()*6.5;G.serpih.push({x,y,z:.8+acak()*1.2,vx:Math.cos(a)*v,vy:Math.sin(a)*v*.85,vz:3.5+acak()*6.5,s:.16+acak()*.34,j:i%3,d:0})}
 for(let i=0;i<70;i++){const a=acak()*6.283,v=1+acak()*7.5;G.serpih.push({x,y,z:.6+acak()*1.8,vx:Math.cos(a)*v,vy:Math.sin(a)*v*.85,vz:2+acak()*8.5,s:.18+acak()*.3,j:i&3,c:1,d:0})}kabar('It burst. Something is growing there.');const o=G.u.find(o=>o.lolos);o&&sebut(o,'Dear God...')}
function serpihan(dt){G.getar=Math.max(0,G.getar-dt*1.3);for(const q of G.serpih){if(q.d){q.d+=dt;continue}q.vz-=15*dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.z+=q.vz*dt;if(!q.c&&(q.tt=(q.tt||0)-dt)<=0&&q.s>.3){q.tt=.12;G.darah.push([q.x,q.y,.2+acak()*.25,acak()*4|0])}if(q.z<=0){q.z=0;q.d=q.c?99:.01;if(!q.c||q.j<2)G.darah.push([q.x,q.y,(q.c?.2:.35)+q.s*1.6,acak()*4|0])}}G.serpih=G.serpih.filter(q=>q.d<9)}
// ---- Scout: keliling sendiri, nyari jalan muterin batu, pohon, rumah, dan sungai ----
var LW=96,LH=90;
function medan(){if(G.md&&G.mdn===G.batu.length)return G.md;const M=G.md=new Uint8Array(LW*LH);G.mdn=G.batu.length;for(let j=0;j<LH;j++)for(let i=0;i<LW;i++){const x=i-47.5,y=44.5-j;if(x<RX(y)+3.5||Math.abs(x)>46||Math.abs(y)>43)M[j*LW+i]=2}
 for(const b of G.batu){const R=b[2]+.6;for(let j=Math.max(0,44.5-b[1]-R|0);j<=Math.min(LH-1,45.5-b[1]+R|0);j++)for(let i=Math.max(0,b[0]+47.5-R|0);i<=Math.min(LW-1,b[0]+48.5+R|0);i++)if(Math.hypot(i-47.5-b[0],44.5-j-b[1])<R&&!M[j*LW+i])M[j*LW+i]=1}return M}
function rintis(o,ke){const M=medan(),diam=G.cari.cara==='quiet',D=new Float32Array(LW*LH).fill(1e9),A=new Int32Array(LW*LH).fill(-1),B=[];let i=Math.max(0,Math.min(LW-1,Math.floor(o.x+48))),j=Math.max(0,Math.min(LH-1,Math.floor(45-o.y))),s=j*LW+i;D[s]=0;
 const taruh=(d,c)=>{const k=d*2|0;(B[k]||(B[k]=[])).push(c)};taruh(0,s);const F=TEMPAT.fold;
 for(let k=0;k<B.length;k++){const q=B[k];if(!q)continue;for(let n=0;n<q.length;n++){const c=q[n],d=D[c];if((d*2|0)<k)continue;const ci=c%LW,cj=c/LW|0;for(let v=-1;v<2;v++)for(let u=-1;u<2;u++){if(!u&&!v)continue;const a=ci+u,b=cj+v;if(a<0||b<0||a>=LW||b>=LH)continue;const e=b*LW+a;if(M[e]===2)continue;let w=(u&&v?1.414:1)*(M[e]?14:1);if(diam&&Math.hypot(a-47.5-F.x,44.5-b-F.y)<13)w*=5;if(d+w<D[e]-1e-4){D[e]=d+w;A[e]=c;taruh(d+w,e)}}}}
 let g=-1;if(ke){let bd=1e9;for(let c=0;c<LW*LH;c++)if(D[c]<1e8){const d=Math.hypot(c%LW-47.5-ke[0],44.5-(c/LW|0)-ke[1]);if(d<bd){bd=d;g=c}}}
 else{let bs=1e9;const L=G.u.filter(q=>q!==o&&q.k==='scout'&&q.ke);for(let b=1;b<LH;b+=2)for(let a=1;a<LW;a+=2){const c=b*LW+a;if(D[c]>1e8||M[c])continue;const x=a-47.5,y=44.5-b;if(terang(x,y)>.4)continue;let n=diam?D[c]+acak()*8:Math.abs(D[c]-26)*.5+acak()*34;if(!G.tahu.fold)n+=Math.hypot(x-F.x,y-F.y)*(diam?.55:.8);for(const q of L)n+=Math.max(0,24-Math.hypot(x-q.ke[0],y-q.ke[1]))*1.5;if(n<bs){bs=n;g=c}}}
 if(g<0)return null;const P=[];for(let c=g;c!==s&&c>=0;c=A[c])P.push([c%LW-47.5,44.5-(c/LW|0)]);P.reverse();o.ke=P.length?P[P.length-1]:[o.x,o.y];return P}
function ikuti(o,s,dt){const P=o.jalur;while(P.length>1&&Math.hypot(P[0][0]-o.x,P[0][1]-o.y)<1.5)P.shift();if(P.length&&jalan(o,P[0][0],P[0][1],s,dt,.5))P.shift();return!P.length}
function pengintai(o,dt){const C=G.cari;if(o.kerja==='pasang')return;if(C.aktif&&(o.siap||o.kerja==='pulang')){o.siap=0;o.kerja='cari';o.jalur=null}
 if(o.kerja==='cari'){const w=C.cara==='wild';if(!C.aktif){o.kerja='pulang';o.jalur=null}else{if(!o.jalur||!o.jalur.length||terang(o.ke[0],o.ke[1])>.55){o.jalur=rintis(o);if(!o.jalur){C.aktif=0;C.habis=1;kabar('The whole valley is scanned');return}}ikuti(o,w?6.6:4.4,dt);if((o.tb=(o.tb||0)-dt)<=0){o.tb=.12;buka(o.x,o.y,w?8:6)}
   for(const p in TEMPAT){const T=TEMPAT[p];if(!G.tahu[p]&&Math.hypot(T.x-o.x,T.y-o.y)<(w?Math.max(6,T.r-4):T.r+3)){G.tahu[p]=1;buka(T.x,T.y,T.r+2);kabar('Found: '+T.n);if(p==='fold')ngomong(G.hush,'People. And dogs. I want the dogs.')}}
   if(!G.inf.fold){const q=G.u.find(q=>q.desa&&q.k[0]==='w'&&Math.hypot(q.x-o.x,q.y-o.y)<7);if(q)sekali('lihatscout',()=>{G.curiga=1;sebut(q,'Did you see that?!');const d=G.u.find(q=>q.k==='anjing');d&&sebut(d,'Grrr!')})}}}
 else if(o.kerja==='pulang'){if(!o.jalur)o.jalur=rintis(o,[o.hx,o.hy])||[];if(ikuti(o,6,dt)){o.kerja='';o.siap=1;o.ke=null;o.jalur=null}}
 else if(Math.hypot(o.x-o.hx,o.y-o.hy)>.6)jalan(o,o.hx,o.hy,4,dt);else o.jl=0}
// ---- infeksi ----
var hidup=()=>G.u.filter(o=>o.desa&&!o.x_);
function mati(o,r=1){o.x_=1;G.mayat.push([o.k,o.x,o.y,o.a,G.t]);G.darah.push([o.x,o.y,1.2*r,acak()*4|0])}
function infeksi(dt){for(const p in G.inf){const I=G.inf[p],T=TEMPAT[p];if(I.s==='panen')continue;I.t+=dt;
  if(p==='grave'){if(I.s==='gali'){I.m=Math.min(1,I.t/20);if(I.t>3)tulis(G.merah,T.x,T.y,5.5*I.m,4,.5);if(I.t>=20){I.s='jalur';I.t=0}}}
  else{const W=hidup(),kor=I.kor;
   if(I.s==='sakit'){I.m=I.t/TAHAP.sakit;if(I.t>5)sekali('batuk',()=>sebut(kor,"I don't feel well."));if(I.t>10)sekali('batuk2',()=>{const o=W.find(o=>o!==kor&&o.k==='warga2');o&&sebut(o,'Sit down, '+kor.nama+'. Drink something.')});if(I.t>17)sekali('batuk3',()=>sebut(kor,'It moves. It moves inside me.'));if(I.t>21)sekali('batuk4',()=>{const o=W.find(o=>o!==kor&&o.k==='warga');o&&sebut(o,'Look at his skin!')});if(I.t>=TAHAP.sakit){I.s='ubah';I.t=0}}
   else if(I.s==='ubah'){kor.goyang=1;if(acak()<dt*3)G.darah.push([kor.x+acak()-.5,kor.y+acak()*.8-.4,.4+acak()*.7,acak()*4|0]);if(I.t>8)sekali('pecah',()=>{G.percik.push([kor.x,kor.y,0]);mati(kor,2);G.mayat.pop();const m=unit('kayang',kor.x,kor.y);m.a=kor.a;m.z=.95;I.mon=m;I.makan=0;W.filter(o=>o!==kor&&o.k[0]==='w').slice(0,3).forEach((o,i)=>sebut(o,[kor.nama+'?!','Run!','God help us!'][i]));I.panik=1});if(I.t>=TAHAP.ubah){I.s='makan';I.t=0}}
   else if(I.s==='makan'){const m=I.mon;if(I.t>9)sekali('anak',()=>{for(let i=0;i<2;i++){const o=unit(i?'warga2':'warga',24.4+i*.9,15.9-i*.5);o.anak=1;o.z=.66}G.kartu={id:'anak',judul:'Two children',isi:'Two children run for the trees. The beast could catch them.',op:[['Let them run','No Flesh'],['Send it after them','Flesh +20']]}});
    let e=I.mangsa;if(!e||e.x_){e=I.mangsa=W.sort((a,b)=>Math.hypot(a.x-m.x,a.y-m.y)-Math.hypot(b.x-m.x,b.y-m.y)).filter(o=>!o.lolos)[0];I.kunyah=0}
    const n=W.filter(o=>!o.lolos).length,sisa=Math.max(1,TAHAP.makan-6-I.t),perlu=n?sisa/n:9;if(e){if(I.kunyah>0){I.kunyah-=dt;m.g=.3;m.jl=0;if(I.kunyah<=0){mati(e,1.3);G.percik.push([e.x,e.y,0]);I.makan++;m.z=Math.min(1.45,m.z+.07);if(I.makan===5)m.k='gumpal';if(e.k==='anjing')sekali('makananjing')}}else if(jalan(m,e.x,e.y,perlu<4?6.5:4.4,dt,1.3))I.kunyah=.8}
    let pus=0;if(!e&&I.t>9)pus=jalan(m,T.x,T.y-1,3.4,dt,1.2);I.m=Math.min(1,I.t/TAHAP.makan);if((I.t>=TAHAP.makan&&!e&&pus)||I.t>TAHAP.makan+25){I.s='lebur';I.t=0;m.jl=0}}
   else if(I.s==='lebur'){const m=I.mon;if(m){const q=I.t/BENGKAK;m.jl=0;m.goyang=1;m.z=1.45+.55*q*q+.05*q*Math.sin(I.t*(6+q*16));if(acak()<dt*(2+q*9)){const a=acak()*6.3;G.darah.push([m.x+Math.cos(a)*q*1.8,m.y+Math.sin(a)*q*1.3,.4+acak()*.6,acak()*4|0])}if(q>=1){I.mon=null;meledak(m)}}
    I.m=Math.max(0,Math.min(1,(I.t-BENGKAK-1.5)/(TAHAP.lebur-BENGKAK-1.5)));I.tl=(I.tl||0)-dt;if(I.m>0&&I.tl<=0){I.tl=.2;tulis(G.merah,G.sarang.x,G.sarang.y,2+10*I.m,4,.5);tulis(G.merah,T.x,T.y,13*I.m-1,4,.5)}G.lampu=Math.max(0,1-I.m*1.25);if(I.t>=TAHAP.lebur){I.s='jalur';I.t=0;G.gen.hound=1;kabar('New gene: Hound');for(const o of G.u)if(o.kandang)mati(o,.8);sekali('jatuh',()=>ngomong(G.hush,'One got away. Good. Let them come to us.',1))}}}
  if(I.s==='jalur'){const H=G.heart;if(!I.rute){I.rute=rute(T,H);I.pj=0;I.pel=unit('scout',T.x,T.y);I.pel.kerja='pasang'}I.pj+=dt*3.4;let L=I.pj,q=I.rute;for(let i=0;i<q.length-1;i++){const a=q[i],b=q[i+1],d=Math.hypot(b[0]-a[0],b[1]-a[1]),k=Math.min(1,L/d),x=a[0]+(b[0]-a[0])*k,y=a[1]+(b[1]-a[1])*k;if(L<d||i===q.length-2){tulis(G.jalur,x,y,.55,1.3,.5);buka(x,y,5);jalan(I.pel,x,y,5,dt,.1);if(L>=d){I.s='panen';I.pel.kerja='';I.pel.siap=1;const h=G.b.find(b=>b.j==='hatchery')||H;I.pel.hx=h.x-1.5;I.pel.hy=h.y+1.6;G.urat.push([p,'heart']);kabar(p==='fold'?'Flesh is flowing':'Bone is flowing');sekali('panen'+p)}break}L-=d}}}
 for(const o of G.u)if(o.anak&&!o.x_&&!G.kartu){jalan(o,46,o.x<33?16.6:22,G.anak==='kejar'?2.6:3.6,dt);if(o.x>37)o.x_=1}}
function rute(a,b){const P=[];for(let i=0;i<=14;i++){const t=i/14,s=Math.sin(t*3.1416);P.push([a.x+(b.x-a.x)*t+Math.sin(t*9+a.x)*1.4*s,a.y+(b.y-a.y)*t+Math.cos(t*7+a.y)*1.6*s])}return P}
// ---- hidup sehari-hari ----
function warga(o,dt){const I=G.inf.fold;if(I&&I.panik&&!o.x_){const m=I.mon;if(I.mangsa===o&&I.kunyah>0){o.jl=0;o.goyang=1;return}if(!m){o.jl=0;return}if(!o.pt||(o.pt-=dt)<=0){o.pt=.8+acak()*.8;const a=Math.atan2(o.y-m.y,o.x-m.x)+(acak()-.5)*1.8;o.px=Math.max(9.5,Math.min(31,o.x+Math.cos(a)*6));o.py=Math.max(6,Math.min(26,o.y+Math.sin(a)*6))}jalan(o,o.px,o.py,o.k==='anjing'?3.4:2.7,dt);return}
 if(I&&I.kor===o){if(I.s==='sakit'){o.sakit=1;o.jl=0;o.f=(o.f+dt*.45)%1}return}
 if((o.tt-=dt)<=0){o.tt=2+acak()*5;o.px=o.hx+(acak()-.5)*(o.kandang?1.2:5);o.py=o.hy+(acak()-.5)*(o.kandang?.8:4);o.diam=acak()<.35}if(o.diam||o.px===undefined){o.jl=0;return}if(jalan(o,o.px,o.py,o.kandang?.5:1.0,dt))o.diam=1}
function tujuan(){const g=G,I=g.inf.fold;if(g.tamat)return'';if(!g.ev.gerak)return g.t>4?'Tap the ground to walk':'';if(!g.titik)return'Find the river, to the west';if(!g.heart)return g.mau===undefined?'Choose a place for the Heart':'Walk to the place';if(g.t-g.heart.lahir<6)return'The Heart is growing';if(!g.ev.root)return'Build a Root on the river bank';if(!g.ev.hatchery)return'Build a Hatchery on the red ground';if(!g.ev.urat)return'In Veins, pull a vein from the Root to the Hatchery';if(!g.ev.pesanscout)return'Make a Scout at the Hatchery';if(!g.ev.kirimscout)return SIM.siap('scout').length?'In the Tab, start scouting':'A Scout is growing';if(!g.tahu.fold)return g.cari.aktif?'The Scout is searching on its own':'Start scouting again';if(!I){if(SIM.siap('grub').length)return'Tap The Fold and send the Grub';return g.ev.pesangrub?'A Grub is growing':'Make a Grub at the Hatchery'}return{jalan:'The Grub is crawling to The Fold',sakit:'One of them is sick',ubah:'He is turning',makan:'The beast is feeding',lebur:g.sarang?'The village is melting':'It is swelling',jalur:'The Scout is laying a vein home',panen:'The Fold is yours'}[I.s]}
function maju(dt){if(G.henti||G.kartu)return;G.t+=dt;const w=G.wade,h=G.hush;
 // cerita
 if(G.t>1.2)sekali('a1',()=>ngomong(h,"Hush. Don't move. You were dead."));if(dari('gerak',2.5)||G.t>16)sekali('a2',()=>ngomong(h,'We need water. Everything I grow drinks.'));
 if(w.x<8&&w.y>-34)for(const q of[[-13.4,-31],[-7.4,-29.4],[-1.2,-31.2],[5.2,-28.6]])if(Math.hypot(w.x-q[0],w.y-q[1])<5.5)sekali('a3',()=>ngomong(w,'I built this. They broke it.',.4));
 if(!G.titik&&w.x-RX(w.y)<13)sekali('a4',()=>{G.titik=1;for(const T of TITIK)buka(T.x,T.y,7);ngomong(h,'Here. The ground is wet. Pick a place for my Heart.')});
 // Wade dan Hush
 if(w.ada){if(jalan(w,w.tx,w.ty,4.1,dt)||(w.macet=(w.macet||0)*.97+(Math.hypot(w.x-(w.lx??-99),w.y-(w.ly??0))<.4*dt?dt*3:0))>.9){w.ada=0;w.jl=0;w.macet=0}w.lx=w.x;w.ly=w.y}
 {const d=Math.hypot(h.x-w.x,h.y-w.y);if(d>2.4||h.ikut){h.ikut=d>1.7;if(h.ikut)jalan(h,w.x+1.1,w.y+.7,Math.min(5.2,2.6+d*.5),dt,.4);else h.jl=0}else h.jl=0}
 if((G.tb=(G.tb||0)-dt)<=0){G.tb=.25;buka(w.x,w.y,8.5)}
 if(G.mau!==undefined&&!G.heart){const T=TITIK[G.mau];if(Math.hypot(w.x-T.x,w.y-T.y)<4.6){w.ada=0;w.jl=0;G.heart={x:T.x,y:T.y,r:0,lahir:G.t};G.batu.push([T.x,T.y,2.3,1]);G.percik.push([T.x,T.y,0]);sekali('heart');buka(T.x,T.y,12)}}
 const H=G.heart;if(H&&H.r<9.2){H.r=Math.min(9.2,(G.t-H.lahir)*1.35);tulis(G.jamur,H.x,H.y,H.r,4,.5)}
 if(dari('heart',6))sekali('tab',()=>{G.tab=1;ngomong(h,'Now you can feel it all. Look.')});
 alir(dt);infeksi(dt);serpihan(dt);
 for(const o of G.u){if(o.x_)continue;if(o.g>0)o.g-=dt;if(o.desa||o.kandang)warga(o,dt);else if(o.k==='scout')pengintai(o,dt);
  else if(o.k==='grub'){if(o.siap){if(Math.hypot(o.x-o.hx,o.y-o.hy)>.5)jalan(o,o.hx,o.hy,1.5,dt,.4);else o.jl=0}else{const p=o.kerja,T=TEMPAT[p],I=G.inf[p];buka(o.x,o.y,4);if(p==='fold'){let e=I.kor;if(!e)e=I.kor=G.u.find(q=>q.desa&&q.nama==='Tom');if(Math.hypot(e.x-o.x,e.y-o.y)<9)sekali('gonggong',()=>{const d=G.u.find(q=>q.k==='anjing');sebut(d,'Grrr!');const q=G.u.find(q=>q.nama==='Ada');q&&sebut(q,'Quiet, dog.')});if(jalan(o,e.x,e.y,3.0,dt,.7)){o.x_=1;I.s='sakit';I.t=0;G.darah.push([e.x,e.y,.5,1])}}else if(jalan(o,T.x,T.y,3.0,dt,1)){o.x_=1;I.s='gali';I.t=0}}}}
 G.u=G.u.filter(o=>!o.x_);
 // pelarian: satu gembala lolos waktu monster makan
 if(G.inf.fold&&G.inf.fold.s==='makan'&&G.inf.fold.t>20)sekali('kabur',()=>{const o=hidup().filter(o=>o.k==='warga'&&o!==G.inf.fold.mangsa).pop();if(o){o.lolos=1;o.desa=0;o.anak=1;sebut(o,'I must tell Hobb!')}});
 for(const q of G.kata)q.t-=dt;G.kata=G.kata.filter(q=>q.t>0&&!q.o.x_);if(G.antre.length&&!G.kata.some(q=>q.o===G.hush||q.o===G.wade)){const q=G.antre[0];if((q.jeda-=dt)<=0){G.antre.shift();sebut(q.o,q.txt)}}
 for(const k of G.percik)k[2]+=dt*1.6;G.percik=G.percik.filter(k=>k[2]<1);if(G.darah.length>320)G.darah.splice(0,G.darah.length-320);
 if(dari('panenfold',9))sekali('tamat',()=>{G.tamat=1})}
