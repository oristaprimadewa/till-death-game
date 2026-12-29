var PRJ={mob:{hp:300,d:12,cd:1,s:2.6,j:1.35},pemanah:{hp:132,d:12,cd:1.5,s:2.4,j:10.5,panah:1}},pasuk=id=>G.u.filter(o=>o.kita&&o.tugas==='serang'&&!o.x_&&(!id||o.sas===id)),penjagaP=id=>G.u.filter(o=>o.raja&&!o.x_&&(!id||o.sas===id));
var BENDAP=[['pagarb0',28.6,-5.4],['pagarb0',32.4,-5.4],['pagarb0',28.6,-14.4],['pagarb0',32.4,-14.4],['pagarb90',34.6,-7.4],['pagarb90',34.6,-11.4],['menara0',32.4,-7.6]],OBORP=[[26.6,-5.2],[26.6,-14.2]];
var isiS=id=>SASARAN[id].isi.concat(SASARAN[id].lebih||[]);
function penjagaBaru(id,i,x,y){const[k,px,py]=isiS(id)[i],o=unit(k,x??px,y??py),T=PRJ[k];return Object.assign(o,{raja:1,sas:id,ps:i,tameng:k==='mob'?1:0,hx:px,hy:py,hp:T.hp,mhp:T.hp,cd:acak(),a:-90})}
var psBaru=id=>({maks:SASARAN[id].isi.length,ada:0,jatuh:0,aktif:0,t:0,kalah:0,kirim:0,s:0,curiga:0});
function pasangPos(){G.ps={};for(const id in SASARAN)G.ps[id]=psBaru(id);G.ps.pos.ada=1;SASARAN.pos.isi.forEach((_,i)=>penjagaBaru('pos',i));for(const y of[-5.4,-14.4])for(let x=27.2;x<34.5;x+=1.4)G.batu.push([x,y,.45]);for(let y=-13;y<-5.5;y+=1.4)G.batu.push([34.6,y,.45]);G.batu.push([32.4,-7.6,.8]);G.gerbang.hp=0;pasangHold()}
var kenalS=id=>!!G.ev.pos&&(id==='pos'||!!G.tahu[id]),sasaranL=()=>Object.keys(SASARAN).filter(id=>kenalS(id)&&!G.ps[id].jatuh),hancur=()=>Object.keys(DESA).filter(id=>G.ps[id]&&G.ps[id].beres),sasaranKini=()=>sasaranL().sort((a,b)=>kuatPos(a)-kuatPos(b))[0]||'';
var kuatPos=(id='pos')=>{const S=SASARAN[id],P=G.ps[id];return Math.round(S.target*(P.ada?penjagaP(id).length:S.isi.length)/S.isi.length/10)*10};
var bebasT=o=>{o.tugas='';o.tg=null;o.g=0;o.tebas=null;o.makan=0;o.goyang=0};
function kasurDekat(L){const Q=ranjang(),pk=new Set(hounds().filter(o=>!L.includes(o)).map(o=>o.td)),K=Q.map((_,i)=>i).filter(i=>!pk.has(i));for(const o of L){let b=-1,bd=1e9;for(const i of K){const d=Math.hypot(Q[i][0]-o.x,Q[i][1]-o.y);if(d<bd){bd=d;b=i}}if(b>=0){o.td=b;K.splice(K.indexOf(b),1)}}}
Object.assign(SIM,{
 tim(jenis){return hounds().filter(o=>jenis.includes(o.dna))},
 serang(jenis,id='pos'){if(!G.ev.pos)return'Nothing to attack yet';if(!kenalS(id))return'Not found yet';const P=G.ps[id];if(P.jatuh)return'It is yours already';const L=this.tim(jenis).filter(o=>o.tugas!=='serang'||o.sas!==id);if(!L.length)return this.tim(jenis).length?'They are on their way':'No one to send';for(const o of L){if(o.tdr){o.muncul=.25+acak()*.5;gore(o.x,o.y,3,2);bunyi('gali',o.x,o.y)}o.tdr=0;o.tugas='serang';o.sas=id;o.tg=null}P.aktif=1;P.kirim++;P.awal=pasuk(id).length;for(const k in G.ps)if(!pasuk(k).length)G.ps[k].aktif=0;bunyi('raung',0,0);sekali('serang');return''},
 pulangkan(jenis){const L=this.tim(jenis).filter(o=>o.tugas==='serang');if(!L.length)return'They are home already';for(const o of L)bebasT(o);kasurDekat(L);for(const k in G.ps)if(!pasuk(k).length)G.ps[k].aktif=0;bunyi('perintah',0,0);return''}});
var TBS={potong:[.24,.46],lama:.68};
function tebas(o,t,T){o.sr=G.t;o.jl=0;if(o.cd>0)return;o.cd=T.cd*(.9+acak()*.2);o.tebas={t:t.id,p:0,n:0,a:Math.atan2(t.y-o.y,t.x-o.x)};bunyi('ayun',o.x,o.y,.6)}
function ayun(o,dt){const b=o.tebas,T=o.T;b.p+=dt;o.jl=0;if(b.n<TBS.potong.length&&b.p>=TBS.potong[b.n]){b.n++;let t=cariO(b.t);const L=penjagaP().filter(q=>J(q,o)<T.j+1).sort((x,y)=>J(x,o)-J(y,o));if(!t||J(t,o)>T.j+1)t=L[0];
  if(t){b.t=t.id;b.a=Math.atan2(t.y-o.y,t.x-o.x);hadap(o,t.x,t.y,1)}bunyi('bilah',o.x,o.y,.8);GOR.tebas(o,b.a,(b.n&1?-1:1)*(Math.cos(b.a)<0?-1:1));if(t){iris(o,t,T.d/2,b);const q=L.find(q=>q!==t&&!q.x_&&J(q,o)<T.j+.5);if(q)iris(o,q,T.d*.35,b)}}if(b.p>=TBS.lama)o.tebas=null}
function iris(o,t,d,b){GOR.luka(t,b.a);kena(t,d,o);if(t.x_)GOR.belah(t,b.a)}
function gerakSerang(o,dt){if(o.muncul>0){o.muncul-=dt;o.jl=0;return}if(o.tebas)return ayun(o,dt);if((o.bk=(o.bk||0)-dt)<=0){o.bk=.3;buka(o.x,o.y,6)}const T=o.T,suka=o.dna==='hound'?'pemanah':'mob',S=SASARAN[o.sas]||SASARAN.pos,P=G.ps[o.sas]||G.ps.pos;
 if(o.makan>0){o.makan-=dt;o.jl=0;o.goyang=1;o.g=.2;if(acak()<dt*9)G.darah.push([o.x+acak()*1.6-.8,o.y+acak()-.6,.3+acak()*.5,acak()*4|0]);if(acak()<dt*3)gore(o.x,o.y-.3,3,2.5);if(o.makan<=0){o.goyang=0;o.tl=0}return}
 if((o.tl=(o.tl||0)-dt)<=0){o.tl=.35+acak()*.2;let b=null,bd=1e9;const dkt=Math.hypot(o.x-S.x,o.y-S.y)<S.r+9;for(const q of penjagaP()){const e=J(q,o);if(!(q.sas===o.sas&&dkt)&&e>6)continue;const d=e-(q.k===suka?6:0)-(q===o.tg?1:0);if(d<bd){bd=d;b=q}}
  if(!b&&P.s===1&&dkt)for(const q of penduduk(o.sas)){const d=J(q,o)+(G.u.some(p=>p!==o&&p.kita&&p.tg===q)?5:0)-(q===o.tg?2:0);if(d<bd){bd=d;b=q}}o.tg=b}
 let t=o.tg;if(t&&(t.x_||t.org&&(t.pesan||t.kena||t.ds!==o.sas)))t=o.tg=null;if(t){if(J(t,o)<T.j+.25){hadap(o,t.x,t.y,dt);return o.k==='ripper2'?tebas(o,t,T):serang(o,t,T,dt)}pergi(o,t.x,t.y,T.s*(t.org?1.25:1),dt,T.j*.8);return}
 if(pergi(o,S.x+(o.sas==='pos'?-4:-2)+(o.id%4)*1.9,S.y+(o.id%5-2)*1.5,T.s,dt,1))o.jl=0}
function mangsa(t,o){const a=Math.atan2(t.y-o.y,t.x-o.x);G.korban=(G.korban||0)+1;mati(t,1.7);gore(t.x,t.y,o.dna==='hound'?20:26,5.5);for(let i=0;i<9;i++){const d=acak()*2.6;G.darah.push([t.x+Math.cos(a+acak()*1.4-.7)*d,t.y+Math.sin(a+acak()*1.4-.7)*d*.8,.4+acak()*1.1,acak()*4|0])}G.percik.push([t.x,t.y,.1,1]);G.getar=Math.max(G.getar,.16);bunyi('matiorang',t.x,t.y);bunyi(o.dna==='hound'?'kunyah':'pecah',t.x,t.y,.8);if(o.dna==='hound'){o.makan=.8+acak()*.7;o.tg=null}else GOR.luka(t,a)}
function jagaPos(o,dt){const T=PRJ[o.k];if(o.cd>0)o.cd-=dt;if(o.api>0)o.api-=dt;
 if((o.tl=(o.tl||0)-dt)<=0){o.tl=.3+acak()*.2;const t=dekatMusuh(o,T.panah?T.j:7,q=>q.kita&&!q.tdr);o.tg=t&&(T.panah||Math.hypot(t.x-o.hx,t.y-o.hy)<7)?t:null}
 let t=o.tg;if(t&&t.x_)t=o.tg=null;if(t){if(J(t,o)<T.j+(t.k==='ripper2'?.75:.2))return serang(o,t,T,dt);if(!T.panah){pergi(o,t.x,t.y,T.s,dt,T.j*.8);return}}
 if(!T.panah&&o.sas!=='pos'){const w=dekatMusuh(o,6.5,q=>q.k==='scout');if(w&&Math.hypot(w.x-o.hx,w.y-o.hy)<8){if((o.tr=(o.tr||0)-dt)<=0){o.tr=9+acak()*5;sebut(o,alih(OMONG.jaga))}pergi(o,w.x,w.y,T.s,dt,2);return}}
 if(Math.hypot(o.x-o.hx,o.y-o.hy)>.9)pergi(o,o.hx,o.hy,T.s*.8,dt,.6);else{o.jl=0;hadap(o,o.hx-6,o.hy,dt)}}
function panahTerbang(p,dt){const t=p.t;if(t.x_){p.x_=1;return}const dx=t.x-p.x,dy=t.y-p.y,d=Math.hypot(dx,dy),s=p.v*dt;p.a=Math.atan2(dy,dx);if(d<=s+.3){p.x_=1;kena(t,p.d)}else{p.x+=dx/d*s;p.y+=dy/d*s;p.z+=(.9-p.z)*Math.min(1,s/d)}}
var kena0=kena;
kena=function(t,d,oleh){if(t.x_)return;if(t.org&&oleh)return mangsa(t,oleh);if(!oleh||!oleh.kita||!t.raja)return kena0(t,d,oleh);const e=oleh.ef,dekat=r=>penjagaP().filter(q=>q!==t&&J(q,t)<r),racun=q=>{q.rc=N.racun.lama;q.rd=Math.max(q.rc_>0?q.rd||0:0,oleh.T.d*N.racun.kuat/oleh.T.cd*.8*(e==='mist'?N.racun.mist:1));q.rc_=1};
 if(e==='fire'){t.api=1.1;for(const q of dekat(N.api.r)){q.api=.7;kena0(q,d*N.api.kuat,oleh)}}
 if(e==='venom')racun(t);if(e==='mist'){for(const q of[t,...dekat(N.kabut)])racun(q);if(acak()<.4)G.percik.push([t.x,t.y,.35])}
 if(t.tameng)d*=oleh.dna==='hound'?N.tameng:N.belah;kena0(t,d,oleh)};
function serbuan(dt){const F=G.u.filter(o=>!o.x_&&(o.raja||o.kita&&o.tugas==='serang'));
 for(const q of F)if(q.raja&&q.rc>0){q.rc-=dt;q.hp-=q.rd*dt;if(acak()<dt*3)G.darah.push([q.x+acak()-.5,q.y+acak()*.6-.3,.22,acak()*4|0]);if(q.rc<=0)q.rc_=0;if(q.hp<=0)kena0(q,0)}
 for(let i=0;i<F.length;i++)for(let j=i+1;j<F.length;j++){const a=F[i],b=F[j],dx=a.x-b.x;if(dx>2||dx<-2)continue;const dy=a.y-b.y,r=a.k==='ripper2'||b.k==='ripper2'?1.9:1.45,d=dx*dx+dy*dy;if(d<r*r&&d>1e-5){const h=Math.sqrt(d),q=(r-h)/h*.22,ax=a.x,ay=a.y,bx=b.x,by=b.y;a.x+=dx*q;a.y+=dy*q;b.x-=dx*q;b.y-=dy*q;if(dalam(ax,ay)!==dalam(a.x,a.y)){a.x=ax;a.y=ay}if(dalam(bx,by)!==dalam(b.x,b.y)){b.x=bx;b.y=by}}}
 if(dari('darah',N.pos.mulai))sekali('pos',()=>{const S=SASARAN.pos;buka(S.x,S.y,9);kabar('Guards are on the road');bunyi('terompet',S.x,S.y);bicara(G.hush,TP.pos)});
 for(const id in SASARAN){const P=G.ps[id],S=SASARAN[id],R=F.filter(o=>o.raja&&!o.x_&&o.sas===id),K=F.filter(o=>o.kita&&!o.x_&&o.sas===id);
  if(P.jatuh){const t=G.t-P.jatuh;if(!S.desa&&t<12&&(P.tm=(P.tm||0)-dt)<=0){P.tm=.2;tulis(G.merah,S.x,S.y,t*.7,3,.5)}if(t>(S.desa?6:4)&&K.length){K.forEach(bebasT);kasurDekat(K)}if(S.desa)lebur(id,P,t,dt);continue}
  if(!P.ada){if(!kenalS(id))continue;P.ada=1;S.isi.forEach((_,i)=>penjagaBaru(id,i));continue}
  if(P.s===1){hunting(id,P,K,dt);continue}
  if(!R.length){if(S.desa){mulaiMangsa(id,P);continue}P.jatuh=G.t;P.aktif=0;G.menang=G.menang||G.t;G.ev.posjatuh=G.t;kabar('The outpost fell');bunyi('menang',0,0);G.getar=Math.max(G.getar,.5);bicara(G.hush,TP.siap);continue}
  if(P.aktif&&!K.length){P.aktif=0;P.kalah++;P.maks=Math.min(P.maks,R.length+Math.ceil(Math.max(0,P.maks-R.length)/2));kabar('The attack failed. Grow more, try again');bicara(G.hush,TP.kalah)}
  else if(!P.aktif){for(const o of R)if(o.hp<o.mhp)o.hp=Math.min(o.mhp,o.hp+o.mhp*N.pulih*dt);const mk=P.maks+tingkat(id);if(R.length<mk&&(P.t+=dt)>N.isiPos/(R.length>=P.maks?3:1)){P.t=0;const L=isiS(id),i=L.findIndex((_,i)=>i<S.isi.length+tingkat(id)&&!R.some(o=>o.ps===i));if(i>=0)penjagaBaru(id,i,...(id==='pos'?[33.4,-10.5]:[S.x,S.y]))}
   else if(R.length>mk){const o=R.filter(o=>o.ps>=S.isi.length+tingkat(id))[0];if(o&&(P.tk=(P.tk||0)+dt)>6){P.tk=0;o.x_=1}}}}}
