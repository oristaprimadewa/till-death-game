var GOR=(()=>{
const MERAH=[[.50,.02,.03],[.36,.01,.02],[.62,.05,.05],[.24,.01,.02]],DAGING=[[.58,.10,.10],[.42,.04,.05],[.70,.62,.50]];
let P=[];
const r_=(a,b)=>a+acak()*(b-a),sm=t=>{t=Math.max(0,Math.min(1,t));return t*t*(3-2*t)},ke=(t,a,b)=>sm((t-a)/(b-a));
const noda=(x,y,r)=>G.darah.push([x,y,r,acak()*4|0,G.t]);
const DERAS=2.3; // pengali semua darah
function semprot(x,y,z,n,v,up,arah=0,lebar=6.283){n*=DERAS;for(let i=0;i<n;i++){const a=arah+(acak()-.5)*lebar,q=v*(.25+acak()*.75);P.push({x,y,z,vx:Math.cos(a)*q,vy:Math.sin(a)*q*.8,vz:up*(.35+acak()*.65),s:acak()<.25?2:1,c:MERAH[acak()*4|0]})}}
function potongan(x,y,z,n,v,up,arah=0,lebar=6.283){for(let i=0;i<n;i++){const a=arah+(acak()-.5)*lebar,q=v*(.3+acak()*.7);P.push({x,y,z,vx:Math.cos(a)*q,vy:Math.sin(a)*q*.8,vz:up*(.5+acak()*.5),s:acak()<.4?3:2,c:DAGING[acak()*3|0],d:1})}}
function tetes(dt){for(const p of P){if(p.diam){p.diam+=dt;continue}p.vz-=13*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;if(p.z<=0){p.z=0;if(p.d){if(p.vz<-2.4&&!p.p){p.p=1;p.vz*=-.32;p.vx*=.5;p.vy*=.5;noda(p.x,p.y,.3);continue}p.diam=.01}else{p.x_=1;if(acak()<.42)noda(p.x,p.y,r_(.14,.34))}}}
 P=P.filter(p=>!p.x_&&!(p.diam>40));if(P.length>1300)P.splice(0,P.length-1300)}
const genang=(x,y,r,n=7)=>{for(let i=0;i<n;i++)noda(x+r_(-r,r)*.8,y+r_(-r,r)*.5,r*r_(.6,1.1))};
const ciprat=(x,y,r)=>{for(const o of G.u)if(o.org&&!o.lhr&&!o.pen&&Math.hypot(o.x-x,o.y-y)<r)o.basah=1};// orang di dekatnya kena cipratan
const hs=(a,b=0)=>{const q=Math.sin(a*127.1+b*311.7)*43758.5453;return q-Math.floor(q)};
const JEDA={hound:[0,1.5,.5],ripper:[1.25,1.25,1.55],stalker:[.74,1.15,.74]};
function waktu(L){const[a,d,b]=JEDA[L.j];if(L.T<a){L.t=L.T;L.k=-1}else if(L.T<a+d){L.k=(L.T-a)/d;L.t=a+(L.j==='ripper'?.2*L.k:0)}else{L.t=L.T-a-d+b;L.k=-1}}
function takut(x,y,r){for(const o of G.u)if(o.org&&!o.kena&&!o.lhr&&Math.hypot(o.x-x,o.y-y)<r){const a=Math.atan2(o.y-y,o.x-x)+(acak()-.5)*.6;o.lari=r_(1.2,1.9);o.smb=0;o.kapok=G.t+6;o.lx=o.x+Math.cos(a)*7;o.ly=o.y+Math.sin(a)*5}const s=G.u.filter(o=>o.lari>0&&o.org);if(s.length){sebut(alih(s),alih(['Run!','God help us!','It was inside him!','Get away from it!','No no no!']))}}
function monster(o,k,x,y,a){const q=unit(k,x,y),R=resepDrain(o);o.sdh=1;/* badannya nggak ngitung kasur lagi, anaknya yang ngitung */Object.assign(q,{z:R.z,a,basah:1,umur:0,rsp:R});return q}
function hidupM(o,dt){o.umur+=dt;o.basah=Math.max(.25,1-o.umur/14);if(o.g>0)o.g-=dt;
 if(o.dash>0){o.dash-=dt;if(jalan(o,o.lx,o.ly,o.k==='hound'?8.5:2.6,dt))o.dash=0;if(acak()<dt*16)noda(o.x+r_(-.2,.2),o.y+r_(-.2,.2),r_(.12,.26));if(o.dash<=0&&o.k==='hound')o.kibas=.7;return}
 if(o.kibas>0){o.kibas-=dt;o.jl=0;o.goyang=1;semprot(o.x,o.y,.9,2,3.4,2.4);if(o.kibas<=0)o.goyang=0;return}
 const n=o.nr===undefined?1:0;pakaiR(o,o.rsp);o.rsp=null;if(n)kabar((o.nm[0]==='I'?'An ':'A ')+o.nm+' is born')}
function mulai(o,j){if(!o||o.lhr||o.x_)return;const halang=d=>[1,2,3].reduce((n,i)=>n+(G.batu.some(b=>Math.hypot(b[0]-o.x-d*i,b[1]-o.y)<b[2]+.7)?4-i:0),0),q=1;/* depan dan belakang nggak boleh kena rumah */const a1=halang(1),a2=halang(-1),arah=a1===a2?q:a1<a2?1:-1;o.lhr={j,t:0,T:0,k:-1,s:arah,e:{},dkt:halang(-arah)?.2:1};o.jl=0;o.a=arah>0?-90:90;o.lari=0;if(j==='stalker')bunyi('hush',o.x,o.y,1)}
const sekaliL=(L,k,t,f)=>{if(L.t>=t&&!L.e[k]){L.e[k]=1;f()}};
function lahir(o,dt){const L=o.lhr,s=L.s,x=o.x,y=o.y,ar=s>0?0:3.1416;L.T+=dt;waktu(L);
 if(L.k>=0){const i=L.k*(L.j==='ripper'?6:8)|0;if(L.ki!==i){L.ki=i;L.s1=acak()<.5?-1:1; // satu sentakan
   if(L.j==='ripper'){bunyi('bilah',x,y,1);semprot(x+(i&1?-s:s)*.35,y,1.15,20,4.4,3,i&1?ar+3.1416:ar,1.1);potongan(x,y,1,2,3,3);noda(x+r_(-.5,.5),y+r_(-.3,.3),r_(.5,.8))}
   else{bunyi(alih(['pukul','rusak','roboh']),x,y,.55);if(L.j==='hound'){semprot(x+s*.3,y,L.k<.35?1.1:.3,9,2,2.2);if(i>2)noda(x+r_(-.6,.6),y+r_(-.35,.35),r_(.35,.6))}else semprot(x,y,1.25,6,1.2,1.6)}
   }
  if(acak()<dt*20)semprot(x,y,L.j==='hound'&&L.k>.35?.25:1,1,1.4,1.6)}
 const t=L.t,E=(k,w,f)=>sekaliL(L,k,w,f);
 if(L.j==='hound'){ // jatuh merangkak, punggung robek, lari keluar
  if(t<.75&&acak()<dt*14)semprot(x+s*.45,y,1.15,2,1.6,1,ar,1);
  E('jatuh',.75,()=>{bunyi('roboh',x,y,.8);noda(x+s*.5,y,.5)});
  for(let i=0;i<3;i++)E('b'+i,1.1+i*.27,()=>{bunyi(i?'rusak':'urat',x,y,.55+i*.2);semprot(x-s*.1,y,.75,5+i*6,1.6+i*.5,2+i)});
  E('robek',1.95,()=>{bunyi('bilah',x,y,1.2);bunyi('ledak',x,y,.55);G.getar=Math.max(G.getar,.45);semprot(x-s*.1,y,.7,95,4.6,8.5);potongan(x-s*.1,y,.7,24,3.6,6.5);for(let i=0;i<26;i++)noda(x+r_(-2.3,2.3),y+r_(-1.4,1.4),r_(.3,.9));genang(x,y,1.1);ciprat(x,y,2.8);takut(x,y,6)});
  if(t>1.95&&t<2.6&&acak()<dt*30)semprot(x-s*.1,y,.5,3,1.5,5);
  E('lompat',2.5,()=>{const q=monster(o,'hound',x+s*.5,y-.05,s>0?-90:90);q.dash=.95;q.lx=x+s*8;q.ly=y+r_(-2.4,1);bunyi('masuk',x,y,.9);semprot(x,y,.6,24,4,3,ar,1.4)});
  E('habis',3.1,()=>{G.sisa.push({j:'kulit',k:o.k,x,y,s,u:0});o.x_=1})}
 else if(L.j==='ripper'){ // dua sabit nembus dari dalam, badan kebelah dua
  E('sabit1',.7,()=>{bunyi('bilah',x,y,1.1);semprot(x+s*.3,y,1,34,4.8,2.6,ar,.9);potongan(x+s*.3,y,1,3,4,2,ar,.7)});
  E('sabit2',1.1,()=>{bunyi('bilah',x,y,1.2);semprot(x-s*.3,y,1,34,4.8,2.6,ar+3.1416,.9)});
  if(t>.7&&t<1.75&&acak()<dt*26)semprot(x+r_(-.15,.15),y,.85,2,.5,.6);
  E('tetes',1.2,()=>{noda(x,y,.8);bunyi('urat',x,y,.6)});
  E('belah',1.75,()=>{bunyi('bilahjatuh',x,y,1.1);bunyi('ledak',x,y,.8);G.getar=Math.max(G.getar,.62);semprot(x,y,.9,130,6.4,6.5);potongan(x,y,.95,34,5,5.5);for(let i=0;i<38;i++)noda(x+r_(-3,3),y+r_(-1.8,1.8),r_(.3,1));genang(x,y,1.4,9);ciprat(x,y,3.4);takut(x,y,7);L.ax=x;L.az=.8;L.avx=-s*3.1*L.dkt;L.avz=5});
  if(t>1.75){if(!L.jt){L.avz-=13*dt;L.ax+=L.avx*dt;L.az+=L.avz*dt;if(acak()<dt*40)semprot(L.ax,y,L.az+.3,2,.8,.6);if(L.az<=0){L.az=0;L.jt=t;bunyi('roboh',L.ax,y,.9);for(let i=0;i<6;i++)noda(L.ax+r_(-.7,.7),y+r_(-.4,.4),r_(.25,.6))}}if(t<2.6&&acak()<dt*34)semprot(x+s*.9,y,.75,3,.9,4.4)}
  
  E('habis',2.95,()=>{const q=monster(o,'ripper2',x,y,s>0?-90:90);q.dash=.9;q.lx=x+s*2.6;q.ly=y-.6;bunyi('roboh',x+s*.9,y,.6);G.sisa.push({j:'atas',k:o.k,x:L.ax,y,s,u:0,tx:x+s*.7},{j:'bawah',k:o.k,x:x+s*.9,y:y+.02,s,u:0});noda(x+s*.9,y,.7);o.x_=1})}
 else{ // berdiri diam, kulitnya melorot, yang di dalam jalan keluar
  if(t>.9&&t<3&&acak()<dt*9)semprot(x+r_(-.25,.25),y,r_(.4,1.4),1,.25,.2);
  E('sobek',.9,()=>{genang(x,y,.6);bunyi('kunyah',x,y,.8)});E('lorot',1.25,()=>{bunyi('masuk',x,y,.9);noda(x,y,.45)});E('lorot2',1.7,()=>{genang(x,y,.75);semprot(x,y,1.1,16,1.6,2.4);bunyi('masuk',x,y,.55);noda(x+.1,y-.1,.7);potongan(x,y,.9,3,.7,.6)});
  E('langkah',2.2,()=>{bunyi('kaki',x,y,1);takut(x,y,5.5)});
  if(t>2.2&&acak()<dt*22)noda(x+s*1.5*ke(t,2.2,3)+r_(-.3,.3),y-.1+r_(-.2,.2),r_(.25,.5));
  E('lipat',2.75,()=>{bunyi('rusak',x,y,.9);semprot(x+s*1.4,y,.8,46,3.8,4.6);potongan(x+s*1.4,y,.8,12,3,3.6);genang(x+s*1.4,y,.9);ciprat(x+s*1.4,y,2.6)});
  E('habis',3.7,()=>{const q=monster(o,'kayang',x+s*1.6,y-.1,s>0?-90:90);q.dash=1.5;q.lx=x+s*6;q.ly=y+r_(-1.8,.8);G.sisa.push({j:'berdiri',k:o.k,x,y,s,no:acak()*6,u:0});o.x_=1})}}
const atasR=(r,c)=>[r[0],r[1],r[2],c,r[4],r[5]],bawahR=(r,c)=>[r[0],r[1]+c,r[2],r[3]-c,r[4],r[5]-c],kiriR=(r,c)=>[r[0],r[1],c,r[3],r[4],r[5]],kananR=(r,c)=>[r[0]+c,r[1],r[2]-c,r[3],r[4]-c,r[5]];
const DG=.3,KL=.2,BS=.14; // warna: daging, kulit kosong, basah darah
function gambar(C,o){const L=o.lhr,t=L.t,s=L.s,x=o.x,y=o.y,fl=s<0,A=C.A,M=(r,dx,na,k,sx=1,sy=1,tn=0,dy=0)=>C.masuk(r,x+dx,y-dy,0,k*C.tr,fl,1,na,0,sx,sy,tn),dd=A[o.k].jalan[4][0],sk=A[o.k+'x'].sakit[4],rb=A[o.k].mati[0];
 if(L.k>=0){const f=L.T*24|0,a=hs(f,o.id),b=hs(f,o.id+7),c=hs(f,o.id+13),N=(r,dx,na,sx,sy,tn,bl,dy=0)=>C.masuk(r,x+dx,y-dy,0,1.35*C.tr,bl?!fl:fl,1,na,0,sx,sy,tn);
  if(L.j==='hound'){if(L.k<.35)return N(sk[a*8|0],(b-.5)*.42,c*.14,.86+.3*b,.8+.34*c,0,b>.6);const i=L.k*9|0,lo=Math.abs(Math.sin(L.T*15));return N(A[o.k].mati[i&1?0:3],(b-.5)*.3,lo*.42,1-.16*lo+.1*a,.8+.7*lo,BS*.5,i%4>1)}
  if(L.j==='ripper')return N((a>.5?sk:A[o.k].jalan[4])[c*8|0],(b-.5)*.36,.32+c*.24,.88+.26*a,.86+.3*b,BS*.7,0);
  if(a>.62)N(dd,(a-.5)*.44,0,1,1+.12*c,DG,b>.5,-.01);N(dd,(b-.5)*.44,c*.06,.9+.24*a,.92+.18*c,0,a>.5);return N(atasR(dd,8),(c-.5)*.6,.04,1,1,a>.8?DG:0,c>.5,.012)}
 if(L.j==='hound'){const go=Math.sin(t*47)*.05;if(t<.75)return M(sk[(t*13|0)%8],go,0,1.3);
  const j=ke(t,.75,.95),kp=t>2.5?ke(t,2.5,2.75):0,na=.46*(1-kp);if(t<.95)return M(sk[2],s*.15*j,0,1.3,1+.25*j,1-.4*j);
  M(rb,go*(t<1.95?1:0),na,1.3,1,1-.3*kp,kp>0?KL:t>1.95?BS*.8:0);
  if(t>1.1&&t<1.95){const f=ke(t,1.1,1.9),d=Math.abs(Math.sin((t-1.1)*11.6)),R=A.hound.jalan[4][0];M(atasR(R,9+f*6|0),-s*.05,na-.62+.32*f+.12*d,1.2,.34+.3*f,.5+.25*d,DG,.01)}
  if(t>=1.95&&t<2.5){const f=ke(t,1.95,2.4),R=A.hound.gigit[4][(t*9|0)%5];M(atasR(R,Math.round(R[3]*(.42+.58*f))),s*.3*f,na-.55+.62*f,1.5,.55+.45*f,.8+.2*f,BS,.01)}}
 else if(L.j==='ripper'){if(t<.7)return M(sk[(t*16|0)%8],Math.sin(t*50)*.06,0,1.3);
  if(t<1.75){const na=.34*ke(t,.7,1.2),kj=Math.sin(t*60)*.05*(t<1.4?1:.4);return M(sk[t<.8?1:(t*20|0)%2*4],kj,na,1.3,1,1,t>1.1?BS*.6:0)}
  const c=Math.round(dd[3]*.52),f=ke(t,1.75,2.3),B=bawahR(dd,c),R=A.ripper2.gigit[4][t<2.15?1:(t*7|0)%3];
  M(R,0,.25*(1-f),1.5,.35+.65*f,.45+.55*f,BS);
  const jb=ke(t,2.6,2.95);if(jb<1)M(B,s*(.25+.65*ke(t,1.75,2)),0,1.35,1+.5*jb,1-.6*jb,0,.03);M([B[0],B[1],B[2],3,B[4],B[5]],s*(.25+.65*ke(t,1.75,2)),-.35*jb,2,1.1,1,DG,.04);
  if(!L.jt)C.masuk(atasR(t<2.05?sk[2]:dd,c),L.ax,y-.02,0,1.35*C.tr,fl,1,L.az-.75,0,1,1,0);else{const q=kananR(rb,17);C.masuk(q,L.ax,y-.02,0,1.35*C.tr,!fl,1,0,0,1,1,0)}}
 else{const c=Math.round(6*ke(t,1.05,1.9)),ks=1-.1*ke(t,1.5,2.4),kl=1.25;if(t<.9)return M(dd,0,0,1.25);
  const g=ke(t,2.2,2.95),q=ke(t,2.75,3.3);
  if(q<1)M(dd,s*1.5*g,0,1.45,1+.5*q,1-.45*q,DG,g>.2?.06:-.01);if(q>0){const R=A.kayang.jalan[4][(t*8|0)%8];M(R,s*(1.5+.1*q),0,1.25,.3+.7*q,.45+.55*q,BS,.08)}
  kulit(C,o.k,x,y,s,c,ks,kl*C.tr,ke(t,.9,1.6),0)}}
function kulit(C,k,x,y,s,c,ks,kk,ub,go){const r=C.A[k].jalan[4][0],fl=s<0,tn=ub>.3?KL:0;C.masuk(bawahR(r,c),x+go*.3,y,0,kk,fl,1,0,0,1+.12*(1-ks)*10,ks,tn);if(c>0)C.masuk(atasR(r,Math.max(5,c)),x+s*.02*c+go,y-.005,0,kk*.9,fl,1,-c*.105*ks,0,1.05,1,tn)}
function rusuk(C,x,y,z,s,f,k,z1){const X0=C.X(x),Y0=C.Y(y)-z*C.CE*C.PP-3*z1;for(let r=0;r<4;r++)for(const d of[1,-1]){const n=(d>0?10:7)*f*z1;for(let i=0;i<n;i++){const u=i/(10*z1),px=s*((r*4.5-9)*z1-u*(3-r)*2.2*z1),py=d>0?-Math.sin(u*2.1)*9*z1:Math.sin(u*1.9)*5*z1;const c=u<.3?[.40,.05,.05]:u>.85?[.62,.12,.10]:[.50,.42,.32];C.kotak(X0+px,Y0+py,1,1,[c[0]*k,c[1]*k,c[2]*k])}}}
function usus(C,x0,x1,y,z1){const X0=C.X(x0),X1=C.X(x1),Y0=C.Y(y),D=X1-X0,N=Math.ceil(Math.abs(D)*1.6),T_=[];for(let i=0;i<N;i++){const u=i/N,l=Math.sin(u*3.1416),px=X0+D*u+Math.sin(u*19)*2.6*l,py=Y0-1+Math.sin(u*11+x0)*3.4*l-z1*u*u*C.CE*C.PP;T_.push([px,py,i])}for(const[a,b]of T_)C.kotak(a-2,b-2,4,4,[.10,.005,.01]);for(const[a,b,i]of T_)C.kotak(a-1,b-1,2,2,i%6<2?[.66,.24,.22]:[.48,.10,.11])}
function sisa(C){for(const o of G.u){const L=o.lhr;if(L&&L.j==='ripper'&&L.t>1.8)usus(C,o.x+L.s*.7,L.ax,o.y-.05,L.az)}
 for(const q0 of G.sisa){if(!C.lihat(q0.x,q0.y,3))continue;const kd=q0.u<4.5?(1-q0.u/4.5):0,q=kd?{...q0,x:q0.x+(hs(C.t*20|0,q0.x)-.5)*.16*kd,y:q0.y}:q0;if(q0.j==='atas')usus(C,q0.tx,q0.x,q0.y-.05,0);const k=1.2*C.terang(q.x,q.y),fl=q.s<0,r=C.A[q.k].mati[0];
  if(q.j==='kulit'){rusuk(C,q.x,q.y,.12,q.s,1,.75*Math.min(1,k),C.PP/17);C.masuk(r,q.x,q.y,0,k,fl,1,0,0,1.06,.62,KL);C.masuk([r[0]+10,r[1]+3,11,3,r[4]-10,r[5]-3],q.x,q.y-.005,0,k*1.3,fl,1,-.02,0,1,.7,DG)}
  else if(q.j==='atas'){C.masuk(kananR(r,17),q.x,q.y,0,k*1.5,!fl,1,0,0,1+.16*(q.gerak||0),1+.25*(q.gerak||0),0);C.masuk([r[0]+16,r[1],3,r[3],r[4]-16,r[5]],q.x,q.y-.005,0,k*1.2,!fl,1,0,0,1,1,DG)}
  else if(q.j==='bawah'){C.masuk(kiriR(r,17),q.x,q.y,0,k*1.5,fl,1,0,0,1,1+.5*kd*Math.abs(Math.sin(C.t*17)),0);C.masuk([r[0]+15,r[1],3,r[3],r[4]-15,r[5]],q.x,q.y-.005,0,k*1.2,fl,1,0,0,1,1,DG)}
  else kulit(C,q.k,q.x,q.y,q.s,6,.92,k*1.15,1,Math.sin(C.t*1.3+q.no)*.035)}}
function atas(C){const z1=C.PP/17,K=(x,y,z,w,h,c,g=1)=>C.kotak(C.X(x)-w/2,C.Y(y)-z*C.CE*C.PP-h/2,w,h,[c[0]*g,c[1]*g,c[2]*g]);
 for(const p of P)if(C.lihat(p.x,p.y,1)){const w=Math.max(1,Math.round(p.s*z1)),v=!p.diam&&!p.d;K(p.x,p.y,p.z,w,v&&Math.abs(p.vz)>2.5?w+1:w,p.c,p.diam?.62:1)}
 for(const o of G.u){const L=o.lhr;if(!L)continue;const t=L.t,X0=C.X(o.x),s=L.s;
  if(L.k<0&&L.j==='hound'&&t>.95&&t<2.75){const Y0=C.Y(o.y),h=.5*C.CE*C.PP*(1-ke(t,2.5,2.75));if(h>2)for(const[a,b]of[[10,13],[5,4],[-7,-5],[-12,-14]])for(let i=0;i<=h;i++)C.kotak(X0+s*(a+(b-a)*i/h)*z1,Y0-h+i,Math.max(1,2*z1),1,[.085,.06,.05])}
  if(L.j==='hound'&&t>1.95)rusuk(C,o.x,o.y,.52*(1-ke(t,2.5,2.75)),s,ke(t,1.95,2.15),1,z1);
  if(L.j==='ripper'&&t>.7&&t<2.05){const Y0=C.Y(o.y)-(1.0+.34*ke(t,.7,1.2))*C.CE*C.PP,sw=ke(t,1.7,1.95);for(const[d,m]of[[s,.7],[-s,1.1]]){const f=ke(t,m,m+.13)*(L.k>=0?.45+.55*Math.abs(Math.sin(L.k*18.85+(d===s?0:1.57))):1);if(f<=0)continue;const N=Math.round(23*z1),pt=sw*1.5*(d===s?1:-1);for(let i=0;i<N*f;i++){const u=i/N,px=d*Math.sin(u*1.45)*20*z1,py=(-Math.sin(u*2.3)*7+u*u*u*11)*z1,w=Math.max(1,(2.6*(1-u*u)+.3)*z1),cx=px*Math.cos(pt*.5)-py*Math.sin(pt*.5)*d*.3,cy=py+pt*u*9*z1*(d===s?1:-1);C.kotak(X0+cx-w/2,Y0+cy-w/2,Math.max(1,w*.6),w,u<.32?[.30,.02,.03]:[.10,.17,.24]);if(u>.2)C.kotak(X0+cx-w/2,Y0+cy-w/2,1,1,u>.6&&i%3?[.55,.05,.06]:[.50,.74,.92])}}}
  if(L.j==='stalker'&&t>.75&&t<1.5){const h=23*z1,f=ke(t,.75,1.25),Y0=C.Y(o.y);for(let i=0;i<h*f;i++)C.kotak(X0+s*(1+Math.sin(i*.9)*.6)*z1,Y0-h+i,Math.max(1,z1*(i<8?1:2)),1,[.62,.03,.04])}}}
function sisaMaju(dt){for(const q of G.sisa){q.u+=dt;if(q.u>6)continue;const d=1-q.u/6,det=q.u*(3.2-1.9*(1-d)),n=Math.floor(det);
  if(q.j==='atas'&&q.u<5){q.gerak=Math.max(0,Math.sin(q.u*5.2))*d;if(G.batu.some(b=>Math.hypot(b[0]-q.x+q.s*.5,b[1]-q.y)<b[2]+.5))q.gerak*=.05;q.x-=q.s*q.gerak*.95*dt;if(acak()<dt*14)noda(q.x+q.s*.35+r_(-.15,.15),q.y+r_(-.12,.12),r_(.25,.42))}
  if(q.n!==n){q.n=n;const px=q.j==='bawah'?q.x-q.s*.1:q.x;semprot(px,q.y,q.j==='berdiri'?1:.25,q.j==='kulit'?9:12*d+2,q.j==='berdiri'?1:2.4*d+.6,q.j==='berdiri'?1.4:3.6*d+.8,q.j==='bawah'?(q.s>0?3.14:0):0,q.j==='bawah'?1.1:6.283);noda(px+r_(-.4,.4),q.y+r_(-.25,.25),r_(.4,.75));}}}
let TB=[];
const tebas=(o,a,s)=>{TB.push({x:o.x,y:o.y,a,s,u:0,z:o.z||1});if(TB.length>30)TB.shift()};
function luka(t,a){semprot(t.x,t.y,1.1,11,5.2,3.4,a,1);semprot(t.x,t.y,1.4,4,1.4,5.5);for(let i=0;i<4;i++){const d=.3+i*.55+acak()*.3;noda(t.x+Math.cos(a)*d+r_(-.2,.2),t.y+Math.sin(a)*d*.8+r_(-.2,.2),.46-i*.08)}t.basah=1}
function belah(t,a){const s=Math.cos(a)<0?-1:1;semprot(t.x,t.y,1,26,4.6,5,a,2.4);potongan(t.x,t.y,1,5,3.6,3.6,a,2.2);genang(t.x,t.y,.8,5);const m=G.mayat[G.mayat.length-1];if(m&&m[1]===t.x&&m[2]===t.y&&acak()<.75){G.mayat.pop();G.sisa.push({j:'atas',k:t.k,x:t.x+s*.95,y:t.y,s:-s,u:0,tx:t.x},{j:'bawah',k:t.k,x:t.x-s*.25,y:t.y+.05,s:-s,u:0})}}
function sabit(C){const z1=C.PP/17;for(const b of TB){const f=Math.min(1,b.u/.11),g=b.u<.11?1:1-(b.u-.11)/.15,X0=C.X(b.x),Y0=C.Y(b.y)-.95*C.CE*C.PP*b.z,R=2.25*C.PP*b.z,N=Math.round(44*z1);for(let i=0;i<=N*f;i++){const u=i/N,q=b.a+b.s*(u*2.5-1.25),e=u/f,w=Math.max(1,Math.sin(Math.min(1,u*1.05)*3.14)*7*z1*b.z*(.25+.75*e)*g),r=R-w*.4,x=X0+Math.cos(q)*r,y=Y0-Math.sin(q)*r*.72,k=g*(.25+.75*e*e);C.kotak(x-w/2,y-w/2,w,w,[.16*k,.50*k,.78*k]);if(e>.45)C.kotak(x+Math.cos(q)*w*.3-w*.25,y-Math.sin(q)*w*.3-w*.25,w*.5,w*.5,[.75*k,.95*k,1*k])}}}
return{tebas,luka,belah,sabit,gambar,sisa,atas,mulai,lahir,hidup:hidupM,sibuk:()=>G.u.some(o=>o.lhr),get n(){return[P.length,G.sisa.length,G.darah.length]},
 maju(dt){for(const b of TB)b.u+=dt;TB=TB.filter(b=>b.u<.26);tetes(dt);sisaMaju(dt);if(G.sisa.length>40)G.sisa.shift()}}})();
