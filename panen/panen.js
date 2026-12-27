// Trial panen: berburu orang terbaik, 2 slot, 4 cairan, 4 mesin, 2 Womb. Numpang di sim.js dan perang.js (salinan map-1b, nggak diubah).
var CAIR=['dna','brain','blood','seed'],NC={dna:'DNA',brain:'Brain',blood:'Blood',seed:'Seed'};
var DARAH={fire:{n:'Fire',d:'Burns them after every hit'},venom:{n:'Venom',d:'Makes them slow and weak'},iron:{n:'Iron',d:'Takes less damage'},rage:{n:'Rage',d:'Hits much faster'}};
var BENTUK={hound:{n:'Hound',k:'hound',d:'Fast and light',hp:42,dm:8,cd:.7,s:5.6,j:1.25},ripper:{n:'Ripper',k:'ripper2',d:'Slow and strong. Breaks gates',hp:150,dm:22,cd:1.05,s:3.7,j:1.8,sapu:2},stalker:{n:'Stalker',k:'kayang',d:'Hound and Ripper in one body',hp:110,dm:17,cd:.72,s:5.2,j:1.6,sapu:2}};
var OTAK=['','Charges at the nearest enemy','Charges at the nearest enemy','Picks the weakest enemy','Picks the weakest, and pulls back to heal','Also dodges half of all arrows'];
var SIFAT={calm:'Never runs. Does not care about Grubs',ears:'Sharp ears. Notices a Grub from far away',drunk:'Drinks, then sleeps outside',pair:'Almost never alone'};
var POS={well:[20.6,18],pen:[17,12],fire:[23.6,15.4],gate:[21.5,3.6],woodE:[33,2.6],woodW:[4.6,14],field:[8.6,5.4],graves:[21.6,-10.6],north:[24.6,32.4],homeN:[20.4,25.4],homeE:[33,17],homeW:[13.4,19.6],path:[31.5,25.5]};
// nama, kerja, model, [bentuk, bintang], otak, [jenis darah, bintang], seed, sifat, rute [tempat, detik]
var ORANG=[
 ['Marn','Shepherd',1,['hound',2],1,['fire',4],2,'calm',[['pen',9],['field',22],['well',7]]],
 ['Tom','Shepherd',0,['hound',4],2,['rage',2],3,'',[['pen',12],['woodW',14],['well',9]]],
 ['Ada','Weaver',1,['ripper',1],3,['venom',3],4,'ears',[['homeW',16],['well',10]]],
 ['Wil','Woodcutter',0,['ripper',4],1,['iron',2],1,'',[['woodE',20],['fire',10]]],
 ['Sam','Drunk',0,['hound',1],2,['iron',1],2,'drunk',[['fire',12],['gate',26]]],
 ['Nell','Midwife',1,['hound',2],3,['venom',1],5,'pair',[['well',12],['homeN',12],['path',11,1]]],
 ['Meg','Washer',1,['hound',1],1,['rage',1],3,'pair','Nell'],
 ['Rob','Smith',0,['ripper',3],2,['fire',3],2,'',[['homeE',18],['fire',11]]],
 ['Edd','Grave digger',0,['ripper',2],4,['venom',4],1,'',[['graves',20],['well',12]]],
 ['Hal','Trader',0,['hound',3],5,['rage',3],2,'ears',[['fire',17],['path',9],['well',14]]],
 ['Joan','Hunter',1,['hound',5],3,['iron',4],2,'ears',[['north',11],['homeN',8],['woodW',9],['pen',8]]],
 ['Garth','Butcher',0,['ripper',5],2,['rage',4],3,'pair',[['fire',15],['homeE',12],['gate',9,1]]]];
var MESIN={splicer:{n:'Splicer',m:['dna','dna'],k:'dna',d:'Two DNA in, one new shape out. Both flows join, so it comes out faster.'},mixer:{n:'Blood Mixer',m:['blood','blood'],k:'blood',d:'Two kinds of Blood in, both effects out. Both flows join, so it comes out faster.'},pure:{n:'Purifier',m:['*'],k:'*',d:'Makes any fluid 1 star better. Only half of it comes out.'},incub:{n:'Incubator',m:['seed'],k:'seed',d:'Brood Womb: 1 more young. War Womb: grows faster.'},brood:{n:'Brood Womb',m:CAIR,d:'Small bodies, many at once.',perlu:12,lama:6},war:{n:'War Womb',m:CAIR,d:'One big body at a time.',perlu:20,lama:12}};
var TP={mulai:["h:They have a village full of people. We need two.","w:Two of what?","h:The best two. My Scout will read them for you."],scan1:["h:Tap one. See what is inside."],terbaca:["h:Good. Now I know every one of them."],kirim:["h:It will follow. You choose the moment."],ketahuan:["h:They saw it. Let them calm down, then try again."],kena:["H:Shh. Now they walk to us on their own."],slot1:["h:Alive, and giving. Four fluids. Open the Factory.","w:Pipes. Finally something I understand."],lahir1:["H:Look at it. It has their eyes."],mesin:["h:I grew more machines for you. Mix them. Surprise me."],siap:["h:Your army is ready. The Hold has one gate."],jatuh:["w:They beat themselves.","H:They always do."],ledak:["H:Such a waste. Such a pretty one."]};
// omongan baru gantiin antrean lama, biar nggak telat
var bicara=(o,t,j)=>{G.antre=[];ngomong(o,t,j)};
// ---- mulai ----
var baruDasar=baru,SLOT=[[5.2,-3.4],[6.2,1.6]];
baru=function(batu){baruDasar(batu);G.u=G.u.filter(o=>o===G.wade||o===G.hush);const T=TITIK[0];Object.assign(G.wade,{x:T.x+2.8,y:T.y-3.4,a:-60});Object.assign(G.hush,{x:T.x+3.9,y:T.y-2.4});G.heart={x:T.x,y:T.y,r:10,lahir:-9,hp:600,mhp:600};G.batu.push([T.x,T.y,2.3,'heart']);tulis(G.jamur,T.x,T.y,10,4,.5);
 for(const k of['a1','a2','a3','gerak','heart','panah','potong','empat','kenal','anjing2','serbu','lihatscout'])G.ev[k]=.01;G.titik=1;G.tab=1;G.tahu={hold:1,fold:1};G.isi=0;G.gerbang.hp=G.gerbang.mhp=700;G.gel.t=-1;
 buka(T.x,T.y,14);buka(5,8,11);buka(19,16,17);buka(21,-9,8);buka(33,3,7);buka(8,5,8);buka(26,28,10);
 for(const[n,kj,m,dn,br,bl,sd,sf,rt]of ORANG){const p=POS[(typeof rt==='string'?ORANG.find(q=>q[0]===rt)[8]:rt)[0][0]],o=unit(m?'warga2':'warga',p[0]+acak()*2-1,p[1]+acak()*2-1);Object.assign(o,{org:1,nama:n,kerja_:kj,gen:{dna:dn,brain:br,blood:bl,seed:sd},sifat:sf,rt:typeof rt==='string'?null:rt,ikut_:typeof rt==='string'?rt:'',ri:0,rw:acak()*8,baca:0})}
 for(let i=0;i<2;i++){const o=unit('anjing',16+i*3,10+i*2);o.desa_=1}for(let i=0;i<6;i++){const o=unit('domba',14.4+(i%3)*1.9,9+(i/3|0)*1.6);o.dom=1}
 const s=unit('scout',T.x+9,T.y+4);s.sc=1;G.slot=[0,0];G.gr=6;G.siaga=0;G.target=null;
 for(const[id,x,y]of[['brood',-4.6,3.4],['war',-4.4,-3.4]]){const b={id,j:'womb',n:MESIN[id].n,x:T.x+x,y:T.y+y,lahir:id==='war'?1e9:-9,isi:{dna:0,brain:0,blood:0,seed:0},p:0,hp:240,mhp:240,cd:0,z:id==='war'?1.25:.85};if(b.x<RX(b.y)+4)b.x=RX(b.y)+4;G.b.push(b)}
 G.pb={n:{h1:{j:'host',x:0,y:0,on:1},h2:{j:'host',x:154,y:0,on:1},pure:{j:'pure',x:0,y:204},incub:{j:'incub',x:154,y:204},splicer:{j:'splicer',x:0,y:312},mixer:{j:'mixer',x:154,y:312},brood:{j:'brood',x:0,y:200,on:1},war:{j:'war',x:154,y:424}},u:[]};G.mdv++;return G};
// ---- pabrik ----
var hostOrg=i=>G.slot[i]?G.u.find(o=>o.id===G.slot[i])||null:null,wombB=id=>G.b.find(b=>b.id===id);
var bukaMesin=L=>{for(const k of L)if(!G.pb.n[k].on){G.pb.n[k].on=1;if(G.pb.n.brood.y===200)G.pb.n.brood.y=424;if(k==='war')wombB('war').lahir=G.t}};
// sinyal keluar satu node: {t jenis, q bintang, v isi, r aliran per detik}. Dibaca mundur dari yang minta
function keluar_(id,t,lihat_=0){const n=G.pb.n[id];if(!n||!n.on||lihat_>12)return null;
 if(n.j==='host'){const o=hostOrg(id==='h1'?0:1);if(!o)return null;const g=o.gen[t];return Array.isArray(g)?{t,q:g[1],v:[g[0]],r:1}:{t,q:g,v:[],r:1}}
 const S=MESIN[n.j].m.map((_,i)=>masuk_(id,i,lihat_+1));if(n.j==='pure'){const s=S[0];return s?{...s,q:Math.min(5,s.q+1),r:s.r/2}:null}if(n.j==='incub'){const s=S[0];return s?{...s,emb:1}:null}
 const[a,b]=S;if(!a||!b)return null;const r=Math.min(1.5,a.r+b.r);/* dua aliran jadi satu, biar mesin selalu untung */if(n.j==='splicer'){const s=a.v[0]===b.v[0];return{t:'dna',v:[s?a.v[0]:'stalker'],q:s?Math.min(5,Math.max(a.q,b.q)+1):Math.max(a.q,b.q),r}}
 if(n.j==='mixer'){const v=[...new Set([...a.v,...b.v])].slice(0,2);return{t:'blood',v,q:v.length<2?Math.min(5,Math.max(a.q,b.q)+1):Math.max(a.q,b.q),r}}return null}
function masuk_(id,i,d=0){const u=G.pb.u.find(u=>u[2]===id&&u[3]===i);if(!u)return null;const s=keluar_(u[0],u[1],d);if(!s)return null;const n=G.pb.u.filter(q=>q[0]===u[0]&&q[1]===u[1]).length;return{...s,r:s.r/n}}
var jenisKeluar=id=>{const n=G.pb.n[id];if(n.j==='host')return CAIR;if(n.j==='brood'||n.j==='war')return[];if(n.j!=='pure')return[MESIN[n.j].k];const u=G.pb.u.find(u=>u[2]===id);return[u?u[1]:'*']};
var hulu=(a,b,d=0)=>a===b||d<12&&G.pb.u.some(u=>u[2]===a&&hulu(u[0],b,d+1));
var PABRIK={
 // sambung keluaran a (cairan t) ke node b. sok = colokan tertentu, kosong = cari sendiri
 sambung(a,t,b,sok){const A=G.pb.n[a],B=G.pb.n[b];if(!A||!B||a===b)return'';if(!A.on||!B.on)return'Not grown yet';if(B.j==='host')return'People only give. Pull to a machine or a Womb';if(t==='*')return'Give the Purifier a fluid first';if(!jenisKeluar(a).includes(t))return'';if(hulu(a,b))return'That would go in a circle';
  const M=MESIN[B.j].m,cocok=M.map((m,i)=>i).filter(i=>M[i]===t||M[i]==='*');if(!cocok.length)return MESIN[B.j].n+' does not take '+NC[t];const ada=G.pb.u.find(u=>u[0]===a&&u[1]===t&&u[2]===b);if(ada&&M.length<3&&(sok===undefined||sok===ada[3]))return'Already joined';
  let i=sok!==undefined&&cocok.includes(sok)?sok:cocok.find(i=>!G.pb.u.some(u=>u[2]===b&&u[3]===i));if(i===undefined)i=cocok[cocok.length-1];
  if(B.j==='pure'){const L=G.pb.u.find(u=>u[2]===b);if(L&&L[1]!==t)G.pb.u=G.pb.u.filter(u=>u[0]!==b)}
  G.pb.u=G.pb.u.filter(u=>!(u[2]===b&&u[3]===i));if(ada&&M.length<3)G.pb.u=G.pb.u.filter(u=>u!==ada);G.pb.u.push([a,t,b,i]);bunyi('urat',0,0);sekali('urat1');return''},
 putus(b,i){const n=G.pb.u.length;G.pb.u=G.pb.u.filter(u=>!(u[2]===b&&u[3]===i));if(G.pb.n[b].j==='pure'&&n!==G.pb.u.length)G.pb.u=G.pb.u.filter(u=>u[0]!==b);if(n!==G.pb.u.length)bunyi('putus',0,0)},
 lepasSemua(id){G.pb.u=G.pb.u.filter(u=>u[0]!==id&&u[2]!==id);bunyi('putus',0,0)},
 // resep Womb dari yang lagi ngalir, null kalau belum lengkap
 resep(id){const S=CAIR.map((_,i)=>masuk_(id,i));if(S.some(s=>!s))return null;const[d,b,l,s]=S,B=BENTUK[d.v[0]],W=id==='war';return{bentuk:d.v[0],k:B.k,n:l.v.map(v=>DARAH[v].n).join(' ')+' '+B.n,efek:l.v,otak:b.q,hp:Math.round(B.hp*(.7+.15*d.q)*(W?2.1:.6)),dm:+(B.dm*(.7+.15*l.q)*(W?1.7:.65)).toFixed(1),cd:B.cd*(l.v.includes('rage')?.65:1),s:B.s,j:B.j*(W?1.2:1),sapu:W?B.sapu:0,z:W?1.3:.8,jml:W?1:[1,1,2,2,3][s.q-1]+(s.emb?1:0),lama:MESIN[id].lama*(W?(1.3-.12*s.q)/(s.emb?1.8:1):1)}},
 lepas(i,cara){const o=hostOrg(i);if(!o)return'';G.slot[i]=0;o.host=0;o.sakit=0;if(cara==='ledak'){const x=o.x,y=o.y,I={};mati(o,2);G.mayat.pop();meledak({x,y},I);G.kabar.pop();G.batu=G.batu.filter(b=>b[3]!=='nest');G.inf['n'+o.id]=I;const g=o.gen,B=BENTUK[g.dna[0]];for(let k=0;k<3&&pasukan().length<batas();k++)lahirkan({bentuk:g.dna[0],k:B.k,n:DARAH[g.blood[0]].n+' '+B.n,efek:[g.blood[0]],otak:g.brain,hp:Math.round(B.hp*(.7+.15*g.dna[1])*.8),dm:B.dm*(.7+.15*g.blood[1])*.8,cd:B.cd,s:B.s,j:B.j,sapu:0,z:.9},x+k-1,y-1.4);kabar(o.nama+' bursts. Three creatures crawl out');sekali('ledak',()=>bicara(G.hush,TP.ledak,.8))}
  else{o.kena=0;o.pulang=1;o.jalur=null;kabar(o.nama+' walks home and remembers nothing')}return''}
};
function lahirkan(R,x,y){const q=unit(R.k,x,y);Object.assign(q,{kita:1,hp:R.hp,mhp:R.hp,cd:acak(),no:acak()*6.283,nr:acak(),z:R.z,otak:R.otak,efek:R.efek,nm:R.n,T:{hp:R.hp,d:R.dm,cd:R.cd,s:R.s,j:R.j,sapu:R.sapu}});return q}
function pabrik(dt){for(const id of['brood','war']){const b=wombB(id),M=MESIN[id];if(!G.pb.n[id].on)continue;const S=CAIR.map((_,i)=>masuk_(id,i));CAIR.forEach((c,i)=>{if(S[i])b.isi[c]=Math.min(M.perlu*1.5,b.isi[c]+S[i].r*dt)});b.nunggu='';
  if(!b.bayar){const R=PABRIK.resep(id);if(!R){b.nunggu='Needs '+CAIR.filter((_,i)=>!S[i]).map(c=>NC[c]).join(', ');continue}if(pasukan().length+R.jml>batas()){b.nunggu='The army is full';continue}if(CAIR.some(c=>b.isi[c]<M.perlu))continue;for(const c of CAIR)b.isi[c]-=M.perlu;b.bayar=R;b.p=0}
  b.p+=dt/b.bayar.lama;if(b.p>=1){const R=b.bayar;b.bayar=0;b.p=0;for(let i=0;i<R.jml;i++)lahirkan(R,b.x+.4+i*.8,b.y-1.9);kabar((R.jml>1?R.jml+' '+R.n+'s are':'A '+R.n+' is')+' born');bunyi('lahir',b.x,b.y);sekali('lahir1',()=>{bicara(G.hush,TP.lahir1,1)})}}
 if(dari('lahir1',7))sekali('mesin1',()=>{bukaMesin(['pure','incub','war']);kabar('New: Purifier, Incubator, War Womb');bicara(G.hush,TP.mesin)});if(G.slot[0]&&G.slot[1]&&G.ev.mesin1)sekali('mesin2',()=>{bukaMesin(['splicer','mixer']);kabar('New: Splicer and Blood Mixer')})}
// ---- berburu ----
var orangDesa=()=>G.u.filter(o=>o.org&&!o.host&&!o.kena&&!o.x_);
var saksi=(p,t)=>G.u.filter(q=>q!==t&&!q.x_&&(q.org&&!q.host&&!q.kena&&!q.tidur&&q.sifat!=='calm'?J(q,p)<(q.sifat==='ears'?9:6):q.k==='anjing'&&J(q,p)<4.5));
var slotKosong=()=>G.slot.findIndex((s,i)=>!s&&!G.u.some(o=>o.menuju===i));
var BURU={
 grub:()=>G.u.filter(o=>o.k==='grub'&&!o.buru),
 kirim(id){const t=G.u.find(o=>o.id===id);if(!t||t.host||t.kena)return'Too late for that';if(!t.baca)return'The Scout has not read them yet';if(G.target)return'Finish this hunt first';if(slotKosong()<0)return'Both slots are full. Let someone go first';const g=this.grub()[0];if(!g)return'A new Grub is still growing';g.buru=t;g.fase='dekati';g.jalur=null;G.target=t;bunyi('kirim',0,0);sekali('kirim1',()=>bicara(G.hush,TP.kirim));return''},
 pemburu:()=>G.u.find(o=>o.buru&&!o.x_),
 siap(){const g=this.pemburu();return!!g&&g.fase==='intai'},
 serang(){const g=this.pemburu();if(!g||g.fase!=='intai')return'The Grub is not close enough yet';g.fase='serang';g.ts=0;bunyi('scout',g.x,g.y,1.2);return''},
 batal(){const g=this.pemburu();if(g){g.buru=null;g.fase='';g.jalur=null}G.target=null},
 baca(id){const o=G.u.find(o=>o.id===id);if(o&&!o.baca){G.dulu=id;return''}return'Already read'}};
function ketahuan(g,s){mati(g,.7);gore(g.x,g.y,10,3);G.siaga=32;G.target=null;G.gagal=(G.gagal||0)+1;sebut(s,s.k==='anjing'?'Grrr! Woof!':alih(['What is that thing?!','A worm! Kill it!','Wake up! Everyone!']));bunyi(s.k==='anjing'?'gonggong':'jerit',s.x,s.y);kabar('They saw the Grub and killed it');sekali('ketahuan',()=>bicara(G.hush,TP.ketahuan,1))}
function gerakGrub(o,dt){const t=o.buru;if(!t){const H=G.heart,i=BURU.grub().indexOf(o),x=H.x+7.4+i*1.1,y=H.y-6.6;if(Math.hypot(o.x-x,o.y-y)>9){if(!o.jalur||!o.jalur.length)o.jalur=rintis(o,[x,y])||[];ikuti(o,3.6,dt)}else{o.jalur=null;if(Math.hypot(o.x-x,o.y-y)>.5)jalan(o,x,y,2,dt,.4);else o.jl=0}return}
 if(t.x_||t.host||t.kena){o.buru=null;G.target=null;return}buka(o.x,o.y,4);const d=J(o,t);
 if(o.fase==='serang'){o.ts+=dt;const s=saksi(t,t)[0];if(s)return ketahuan(o,s);if(jalan(o,t.x,t.y,6.4,dt,.7)){o.x_=1;const i=slotKosong();t.kena=1;t.menuju=i;t.tk=0;t.jl=0;t.sakit=1;t.tidur=0;G.target=null;G.darah.push([t.x,t.y,.5,1]);bunyi('masuk',t.x,t.y);sekali('kena1',()=>bicara(G.hush,TP.kena,.6));kabar(t.nama+' is yours')}else if(o.ts>6)o.fase='dekati';return}
 // ngendap: deketin sampai 6 meter, terus ngikutin dari jauh
 if(d>(o.fase==='intai'?8:6)){o.fase=d>9?'dekati':o.fase;if((o.tj=(o.tj||0)-dt)<=0||!o.jalur){o.tj=1.6;o.jalur=rintis(o,[t.x,t.y])||[]}if(o.jalur.length)ikuti(o,o.fase==='dekati'?6:3.4,dt);else jalan(o,t.x,t.y,3,dt,.8)}else{o.jl=0;if(o.fase!=='intai'){o.fase='intai';bunyi('perintah',o.x,o.y,.5);sekali('intai1')}hadap(o,t.x,t.y,dt)}}
function gerakOrang(o,dt){const H=G.heart;
 if(o.host){o.jl=0;o.sakit=1;o.f=(o.f+dt*.45)%1;return}
 if(o.kena){o.tk+=dt;if(o.tk<2.6){o.jl=0;o.f=(o.f+dt*.45)%1;if(o.tk>1)sekali('b'+o.id,()=>{sebut(o,alih(['I have to go now.','Someone is calling me.','So warm. This way.']));bunyi('batuk',o.x,o.y)});return}const q=SLOT[o.menuju],x=H.x+q[0],y=H.y+q[1];if(!o.jalur)o.jalur=rintis(o,[x,y])||[];o.goyang=1;buka(o.x,o.y,3);if(o.jalur.length?(ikuti(o,3.2,dt),0):jalan(o,x,y,2.4,dt,.4)){o.host=1;o.goyang=0;G.slot[o.menuju]=o.id;o.menuju=undefined;o.a=-30;o.jalur=null;G.ev['b'+o.id]=0;bunyi('gene',o.x,o.y);G.percik.push([o.x,o.y,.2]);kabar(o.nama+' is in the slot');sekali('slot1',()=>bicara(G.hush,TP.slot1))}return}
 if(o.pulang){if(!o.jalur)o.jalur=rintis(o,POS.well)||[];if(ikuti(o,2.6,dt)){o.pulang=0;o.jalur=null}return}
 let p,sd=0;if(G.siaga>0){const i=o.id%7;p=[POS.fire[0]+Math.cos(i*.9)*2.4,POS.fire[1]+Math.sin(i*.9)*2];o.tidur=0}
 else if(o.ikut_){const q=G.u.find(q=>q.nama===o.ikut_);if(!q||q.host||q.kena||q.rt[q.ri][2])p=POS.woodW;else p=[q.x+1.3,q.y-.5]}
 else{const r=o.rt[o.ri];p=POS[r[0]];sd=1;p=[p[0]+(o.id%3-1)*.9,p[1]+(o.id%2)*.8]}
 const d=Math.hypot(p[0]-o.x,p[1]-o.y);if(d>(o.jl?.7:1.5)){o.tidur=0;const s=G.siaga>0?3:1.7;if(d>7){if(!o.jalur||!o.jalur.length||(o.tj=(o.tj||0)-dt)<=0){o.tj=4;o.jalur=rintis(o,p)||[]}ikuti(o,s,dt)}else{o.jalur=null;jalan(o,p[0],p[1],s,dt,.6)}return}
 o.jl=0;o.jalur=null;if(!sd)return;if(o.sifat==='drunk'&&o.rt[o.ri][0]==='gate'&&o.rw>3&&!o.tidur){o.tidur=1;sebut(o,'Zzz')}if((o.rw+=dt)>o.rt[o.ri][1]){o.rw=0;o.tidur=0;o.ri=(o.ri+1)%o.rt.length}
 if(!o.tidur&&acak()<dt*.02&&!G.kata.length)sebut(o,alih(['Cold night.','Did you hear that?','The sheep are nervous.','Hobb says the Hold is safe.','Nine nights since the wedding.','Something is in the river.']))}
function gerakScout(o,dt){const L=orangDesa().filter(q=>!q.baca);if(!L.length){sekali('terbaca',()=>{kabar('Everyone is read');bicara(G.hush,TP.terbaca)});const H=G.heart;if(Math.hypot(o.x-H.x-8,o.y-H.y-5)>1.5){if(!o.jalur)o.jalur=rintis(o,[H.x+8,H.y+5])||[];if(ikuti(o,6,dt))o.jl=0}else o.jl=0;return}
 let t=G.u.find(q=>q.id===o.tb_&&!q.baca&&!q.kena&&!q.host);if(G.dulu){const q=L.find(q=>q.id===G.dulu);if(q)t=q;else G.dulu=0}if(!t){t=L.sort((a,b)=>J(a,o)-J(b,o))[0];o.jalur=null}if(o.tb_!==t.id){o.tb_=t.id;o.scan=0;o.jalur=null}
 const d=J(o,t);buka(o.x,o.y,6);if(d>5.5&&!(o.scan>0&&d<8)){o.scan=0;if((o.tj=(o.tj||0)-dt)<=0||!o.jalur){o.tj=1.5;o.jalur=rintis(o,[t.x,t.y])||[]}if(o.jalur.length)ikuti(o,6.4,dt);else jalan(o,t.x,t.y,5,dt,1)}else{o.jl=0;hadap(o,t.x,t.y,dt);if((o.scan=(o.scan||0)+dt/2.6)>=1){t.baca=1;o.scan=0;G.dulu=0;bunyi('temu',t.x,t.y,.6);sekali('scan1',()=>bicara(G.hush,TP.scan1))}}}
// ---- perang ----
celetuk=()=>{};batas=()=>24;gelombang=()=>{};
var kenaDasar=kena;kena=function(t,d,oleh){if(t.efek&&t.efek.includes('iron'))d*=.6;if(!oleh&&t.otak>4&&acak()<.5)return;if(oleh&&oleh.lm>0&&oleh.raja)d*=.6;kenaDasar(t,d,oleh);if(oleh&&oleh.efek&&!t.j&&t!==G.heart&&!t.x_){if(oleh.efek.includes('fire'))t.api=3.2,t.apid=Math.max(t.apid||0,oleh.T.d*.3);if(oleh.efek.includes('venom'))t.lm=3.5}};
var kitaDasar=kitaMain;kitaMain=function(o,T,dt){if(o.otak>3){if(o.hp<o.mhp*.35)o.mundur=1;if(o.mundur){if(o.hp>o.mhp*.8)o.mundur=0;else{o.hp=Math.min(o.mhp,o.hp+dt*o.mhp*.07);const m=dekatMusuh(o,13,q=>q.raja);if(m)pergi(o,G.heart.x,G.heart.y,T.s,dt,4);else o.jl=0;return}}}
 if(o.otak>2&&(o.to=(o.to||0)-dt)<=0){o.to=.5;let b=null,h=1e9;for(const q of G.u)if(q.raja&&!q.x_&&!terlindung(q)&&J(q,o)<7&&q.hp<h){h=q.hp;b=q}if(b){o.tg=b;o.tl=.6}}kitaDasar(o,T,dt)};
benteng=function(dt){const A=pasukan(),N=G.tentara;if(!G.ev.isibenteng){if(N.mode==='serbu'&&A.some(o=>Math.hypot(o.x-BT.gx,o.y-BT.gy)<20))sekali('isibenteng',()=>{isiBenteng();bunyi('terompet',BT.gx,BT.gy,1.2);buka(37.5,35,11)});return}
 const S=G.u.filter(o=>o.tugas==='benteng'&&!o.x_);if(!A.length&&S.length&&N.mode==='serbu'){N.mode='hold';kabar('The attack failed. Grow something better.');isiBenteng();if(G.gerbang.hp>0)G.gerbang.hp=Math.min(G.gerbang.mhp,G.gerbang.hp+250)}
 if(!S.length&&G.gerbang.hp<=0)sekali('holdjatuh',()=>{kabar("Hobb's Hold is yours");bunyi('menang',0,0);bicara(G.wade,TP.jatuh,1)});if(G.ev.holdjatuh){const t=G.t-G.ev.holdjatuh;if(t<12&&(G.hm=(G.hm||0)-dt)<=0){G.hm=.2;tulis(G.merah,38,34,t*1.1,4,.5)}if(t>13)G.tamat=1}};
// penjaga: 2 pemanah menara, 4 di dalam, 16 mob. Serangan gagal = yang mati diganti
function isiBenteng(){const ada=new Set(G.u.filter(o=>o.tugas==='benteng'&&!o.x_).map(o=>o.pos));for(let i=0;i<22;i++){if(ada.has(i))continue;let o;if(i<2&&G.gerbang.hp>0){o=prajurit('pemanah',i?38.6:32.4,28.4,{tugas:'benteng'});o.menara=1}else if(i<6)o=prajurit('pemanah',31+(i-2)*2.6,33.6,{tugas:'benteng'});else o=prajurit('mob',32.4+((i-6)%6)*1.3,31.2+((i-6)/6|0)*1.3,{tugas:'benteng',hp:130,mhp:130});o.pos=i}}
var pelan=new Map();
perang=function(dt){benteng(dt);const F=G.u.filter(o=>(o.kita||o.raja)&&!o.x_);for(const o of F){let T=o.T||TNG[o.k];if(o.api>0){o.api-=dt;o.hp-=o.apid*dt;if(o.hp<=0){kenaDasar(o,1);continue}}if(o.lm>0){o.lm-=dt;const k=o.k;T=pelan.get(k)||pelan.set(k,{...T,s:T.s*.5,cd:T.cd*1.5}).get(k)}if(o.cd>0)o.cd-=dt;(o.kita?kitaMain:rajaMain)(o,T,dt)}
 for(let i=0;i<F.length;i++)for(let j=i+1;j<F.length;j++){const a=F[i],b=F[j];if(a.menara||b.menara)continue;const dx=a.x-b.x,dy=a.y-b.y,r=(a.z>1||b.z>1)?1.35:.85,d=dx*dx+dy*dy;if(d<r*r&&d>1e-5){const h=Math.sqrt(d),q=(r-h)/h*.22,ax=a.x,ay=a.y,bx=b.x,by=b.y;a.x+=dx*q;a.y+=dy*q;b.x-=dx*q;b.y-=dy*q;if(dalam(ax,ay)!==dalam(a.x,a.y)){a.x=ax;a.y=ay}if(dalam(bx,by)!==dalam(b.x,b.y)){b.x=bx;b.y=by}}}
 tembakan(dt);for(const o of F)if(o.kita&&G.t-(o.kn||-9)>5)o.hp=Math.min(o.mhp,o.hp+dt*o.mhp*.04)};
// ---- tujuan dan waktu ----
tujuan=function(){const E=G.ev,g=BURU.pemburu(),n=pasukan().length,J1=G.slot.filter(Boolean).length;if(E.holdjatuh)return"Hobb's Hold is yours";if(G.tentara.mode==='serbu')return G.gerbang.hp>0?'Break the gate':'Kill everyone inside';if(g)return g.fase==='serang'?'Go!':g.fase==='dekati'?'The Grub is crawling to '+G.target.nama:saksi(G.target,G.target).length?'Wait until '+G.target.nama+' is alone':G.target.nama+' is alone. Strike now';
 const w=G.u.find(o=>o.kena&&!o.host);if(w)return w.nama+' is walking to you';if(!J1){if(G.siaga>0)return'The village is awake. Wait';return E.scan1?'Tap a person, then send a Grub':'The Scout is reading the village'}if(!E.lahir1)return PABRIK.resep('brood')?'The Brood Womb is filling':'In the Factory, pull all 4 fluids to the Brood Womb';if(J1<2)return'Hunt a second person to mix';if(n<10)return'Build a better mix. Army '+n+' of 10';return"Attack Hobb's Hold, or keep mixing"};
maju=function(dt){if(G.kartu||G.tamat)return;G.t+=dt;if(G.t>1.2)sekali('p1',()=>bicara(G.hush,TP.mulai));if(G.siaga>0)G.siaga-=dt;
 if(G.u.filter(o=>o.k==='grub').length<3&&(G.gr+=dt)>9){G.gr=0;unit('grub',G.heart.x+3,G.heart.y-4);bunyi('lahir',G.heart.x,G.heart.y,.5)}
 for(const o of G.u.slice()){if(o.x_)continue;if(o.g>0)o.g-=dt;if(o.org)gerakOrang(o,dt);else if(o.sc)gerakScout(o,dt);else if(o.k==='grub')gerakGrub(o,dt);else if(o.desa_||o.dom){if((o.tt-=dt)<=0){o.tt=3+acak()*5;o.px=(o.dom?o.hx:17)+(acak()-.5)*(o.dom?1.4:6);o.py=(o.dom?o.hy:11)+(acak()-.5)*(o.dom?1:5)}if(o.px===undefined||jalan(o,o.px,o.py,o.dom?.5:1.6,dt))o.jl=0}}
 pabrik(dt);perang(dt);serpihan(dt);if(pasukan().length>=10)sekali('siap',()=>bicara(G.hush,TP.siap));G.u=G.u.filter(o=>!o.x_);
 for(const q of G.kata)q.t-=dt;G.kata=G.kata.filter(q=>q.t>0&&!q.o.x_);if(G.antre.length&&!G.kata.some(q=>q.o===G.hush||q.o===G.wade)){const q=G.antre[0];if((q.jeda-=dt)<=0){G.antre.shift();sebut(q.o,q.txt,q.m);bunyi(q.o===G.hush?'hush':'gumam',0,0,q.o===G.hush?.7:.35)}}
 for(const k of G.percik)k[2]+=dt*1.6;G.percik=G.percik.filter(k=>k[2]<1);if(G.darah.length>340)G.darah.splice(0,G.darah.length-340)};
