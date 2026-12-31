Object.assign(N,{raja:{batu:[1,.7,.25,.25,.25],saran:[1.3,1.2,.85,.85,.85],isi:1.2,bala:2.4,tukang:32,lihat:13,hantam:2.6,angkat:.5}});
Object.assign(PRJ,{pengawal:{hp:330,d:14.5,cd:1,s:2.8,j:1.35},warga:{hp:240,d:17,cd:1.05,s:2.8,j:1.4},raja:{hp:3600,d:28,cd:1.9,s:3,j:2}});
SASARAN.raja={n:RAJA.n,x:RAJA.x,y:RAJA.y0+6,r:15,benteng:1,dpn:[RAJA.x,RAJA.y0-11.5],gb:LAPIS.raja[0].hp,target:7000,d:'Three walls, one King. Every fort that falls leaves him fewer men.',isi:(()=>{const L=[],t=(k,x,y,tm,di,l,b)=>L.push([k,RAJA.x+x,RAJA.y0+y,tm,di,l,b]),baris=(n,j,f)=>{for(let i=0;i<n;i++)f((i-(n-1)/2)*j,i)};
 for(let i=0;i<7;i++)for(const s of[-1,1])t('pemanah',s*(8.4+3.2*i),.2,undefined,'m',0,i>2?'tam':'');
 baris(3,2,x=>t('mob',x,8,2,'',0));baris(10,1.8,(x,i)=>t('mob',x,10.6,3,'',0,i%2?'hold':''));baris(10,1.8,(x,i)=>t('mob',x,13.4,3,'',0,i%2?'':'hold'));
 t('catapult',0,23,undefined,'',0);t('catapult',-9.5,21.5,undefined,'',0,'mine');t('catapult',9.5,21.5,undefined,'',0,'mine');
 for(let i=0;i<5;i++)for(const s of[-1,1])t('pemanah',s*(8.4+3.2*i),30.2,undefined,'m',1,i?'tam':'');
 baris(7,1.7,x=>t('mob',x,38.4,2,'',1));baris(10,1.8,(x,i)=>t('mob',x,41,3,'',1,i%5<3?'pell':''));baris(6,1.8,x=>t('mob',x,44,2,'',1));
 t('priest',0,47.6,undefined,'',1);for(const[x,y]of[[-5,47],[5,47],[-9.4,49],[9.4,49]])t('priest',x,y,undefined,'',1,'pell');t('priest',0,52,undefined,'',1,'pell');t('catapult',0,56.4,undefined,'',1,'mine');
 for(let i=0;i<2;i++)for(const s of[-1,1])t('pemanah',s*(8.4+3.2*i),62.2,undefined,'m',2);
 baris(9,1.7,x=>t('mob',x,70,2,'',2));baris(8,1.7,x=>t('mob',x,72.6,2,'',2));baris(7,1.7,x=>t('mob',x,76.4,2,'',2));for(const s of[-1,1])t('priest',s*5,80,undefined,'',2);
 t('raja',0,86,undefined,'',2);return L})()};
var RC={g:null,L:null},isiRaja=()=>RC.g===G?RC.L:(RC.g=G,RC.L=SASARAN.raja.isi.map(q=>q[4]==='m'?q:posKosong(q)));
var kuatRaja=()=>{const w=k=>k==='catapult'?9:1,I=SASARAN.raja.isi,P=G.ps.raja;/* catapult ikut melemah tiap benteng jatuh, jadi sarannya juga. Angkanya dicocokin sama uji-istana.js */return Math.round(SASARAN.raja.target*N.raja.saran[bentengL().length]*(P.ada?penjagaP('raja').reduce((n,o)=>n+w(o.k),0):I.reduce((n,q,i)=>n+(hadir('raja',i)?w(q[0]):0),0))/I.reduce((n,q)=>n+w(q[0]),0)/10)*10};
function serangPintuB(o,P,dt){barisGerbang(P,'raja');const i=o.gp||0,dpn=i<8,k=i-8,x=dpn?PINTUB.x+(i%4-1.5)*.95:PINTUB.x-8+k%10*1.7,y=dpn?PINTUB.y+1.3+(i/4|0)*1.4:PINTUB.y+4.6+(k/10|0)*1.4;
 if(Math.hypot(o.x-x,o.y-y)>(dpn?.8:1.5)){o.sg=0;return void pergi(o,x,y,o.T.s,dt,.6)}hadap(o,PINTUB.x,PINTUB.y-3,dt);o.jl=0;if(!dpn||o.cd>0)return;
 o.cd=o.T.cd*(.9+acak()*.2);o.g=.36;o.sr=G.t;P.pb=(P.pb??PINTUB.hp)-(sifD(o).gbg||2);P.rsk=1;bunyi(sifD(o).bunyi||'pukul',o.x,o.y,.6);if(P.pb<=0)bukaPintuB(P)}
var kuatPB=()=>(G.nasib||{}).maren==='kasih'?1:PINTUB.hp;
function bukaPintuB(P){buka(PINTUB.x,PINTUB.y-6,16);P.pb=0;bukaLapis(P,'raja',0,'The back door is open');G.percik.push([PINTUB.x,PINTUB.y,0])}
var tidurR=o=>(o.lps||0)>G.ps.raja.lp;
function diamRaja(o,dt){const P=G.ps.raja;if(P.jatuh){/* rajanya mati: buang tameng, lari, terus hilang */if((o.lr=(o.lr??2+acak()*3)-dt)<0){o.x_=1;return 1}if(!o.menara)pergi(o,RAJA.x+(o.id%2?-1:1)*46,o.y,4.2,dt,1);return 1}
 if(tidurR(o)){o.jl=0;return 1}if(o.k!=='raja')return 0;gerakRaja(o,dt,P);return 1}
function gerakRaja(o,dt,P){const T=PRJ.raja,C=N.raja;if(o.cd>0)o.cd-=dt;if(o.api>0)o.api-=dt;const buka_=P.gl[2]<=0&&P.aktif;if(!buka_){P.mrh=0;o.hm=0}
 if(buka_&&o.hp<o.mhp*.5&&!P.mrh){P.mrh=1;sebut(o,'Is that all?')}
 if(o.hm>0){o.jl=0;if((o.hm-=dt)>0)return;const L=G.u.filter(q=>q.kita&&!q.tdr&&!q.x_&&J(q,o)<C.hantam);for(const q of L){kena(q,T.d,o);const d=J(q,o)||1,ax=q.x,ay=q.y;q.x+=(q.x-o.x)/d*.8;q.y+=(q.y-o.y)/d*.8;if(!lewat(q,ax,ay)){q.x=ax;q.y=ay}}if(L.length){G.percik.push([o.x,o.y-.6,.3]);G.getar=Math.max(G.getar,.2)}return}
 if((o.tl=(o.tl||0)-dt)<=0){o.tl=.3;const t=buka_?dekatMusuh(o,C.lihat,q=>q.kita&&!q.tdr&&diB(q,'raja')&&q.y>LAPIS.raja[2].gy):null;o.tg=t}
 const t=o.tg&&!o.tg.x_?o.tg:null;if(!t){if(Math.hypot(o.x-o.hx,o.y-o.hy)>.9)pergi(o,o.hx,o.hy,T.s*.7,dt,.6);else{o.jl=0;hadap(o,o.hx,o.hy-6,dt)}return}
 if(J(t,o)>T.j)return void pergi(o,t.x,t.y,T.s,dt,T.j*.7);hadap(o,t.x,t.y,dt);o.jl=0;if(o.cd>0)return;o.cd=T.cd*(P.mrh?.65:1);o.hm=C.angkat;o.g=C.angkat+.15;bunyi('ayun',o.x,o.y,.6)}
function pergiRaja(){const P=G.ps.raja;for(const o of penjagaP('raja'))if(!hadir('raja',o.ps)&&(!P.aktif||tidurR(o)))o.x_=1;P.maks=Math.min(P.maks,jmlS('raja'))}
function balaRaja(P,dt){if((P.cek=(P.cek||0)-dt)<=0){P.cek=1;if(!G.rjk)pergiRaja();P.ddl=G.u.some(o=>o.kita&&!o.tdr&&o.tugas==='serang'&&diB(o,'raja'))/* yang cuma parkir nggak nahan tukang */?1:0}const n=4-bentengL().length;if(n&&P.maks<jmlS('raja')&&(P.bl=(P.bl||0)+dt)>N.raja.bala*4/n){P.bl=0;P.maks++}if(n&&!P.ddl&&P.gl.some(v=>v<=0)){if((P.tkg=(P.tkg||0)+dt)>N.raja.tukang*4/n){P.tkg=0;tutupRaja(P,P.gl.findIndex(v=>v<=0))}}else P.tkg=0}
function tutupRaja(P,l){for(const o of G.u)if(o.kita&&diB(o,'raja')){/* yang ketiduran di dalam jangan sampai kekunci */o.x=RAJA.x+o.id%7-3;o.y=RAJA.y0-3}P.gl[l]=LAPIS.raja[l].hp;if(!l)P.pb=kuatPB();segarB(P);G.mdv++;const L=isiS('raja');for(const o of penjagaP('raja')){const q=L[o.ps];if(!q)continue;if(q[4]==='m'&&q[5]===l){o.menara=1;o.x=o.hx=q[1];o.y=o.hy=q[2]}else if(!o.menara&&dalam(o.x,o.y)!==dalam(o.hx,o.hy)){o.x=o.hx;o.y=o.hy}}kabar('Masons from the forts closed a castle gate')}
function tambalRaja(P){const a=P.gb;if(P.pb>0)P.pb+=(kuatPB()-P.pb)/2;P.gl=P.gl.map((v,i)=>v>0?v+(LAPIS.raja[i].hp-v)/2:0);segarB(P);G.mdv++;if(P.gb>a)kabar('They patch the gate')}
function rajaJatuh(P){P.jatuh=G.t;P.aktif=0;G.mdv++;G.lontar=[];for(const o of penjagaP('raja')){o.tameng=0;o.tg=null}kabar('The King is dead');bunyi('menang',0,0);G.getar=Math.max(G.getar,.8);bicara(G.hush,TP.raja_jatuh,1.5)}
{const m0=maju;maju=function(dt){m0(dt);const P=G.ps&&G.ps.raja;if(!P)return;if(P.gl[2]<=0&&P.aktif)sekali('rajabuka',()=>sebut(penjagaP('raja').find(o=>o.k==='raja'),'So this is what came out of the water.'));if(!G.ev.pintub&&terang(PINTUB.x,PINTUB.y+2)>.5)sekali('pintub',()=>kabar('A small door in the back wall'));if(P.jatuh&&!G.tes&&G.t-P.jatuh>7&&!G.antre.length)sekali('akhir4',()=>{G.tamat=1})}}
{const b0=bongkarSimpanan;bongkarSimpanan=function(s){const r=b0(s);if(G.ps){if(!G.ps.raja)G.ps.raja=psBaru('raja');{/* barak dan barang di istana dulu belum bisa ditabrak */let n=0;for(const b of BATUK)if(b[0]>118&&b[0]<234&&b[1]>164&&b[1]<272&&!G.batu.some(q=>q[0]===b[0]&&q[1]===b[1]))n=G.batu.push(b.slice());if(n)G.mdv++}if(G.ev.lihatraja&&!G.tahu.raja)G.tahu.raja=G.ev.lihatraja;G.u=G.u.filter(o=>!(o.dekor&&o.k!=='hobb'))}return r}}
