var SUARA=(()=>{
let C=null,M=null,DN=null,bisu=0,hidup=0,akhir={},L=null,denyut=0,kicau=0,lama=-1;
try{bisu=+localStorage.getItem('tilldeath.bisu')||0}catch(e){}
const R=(a,b)=>a+Math.random()*(b-a);
function siap(c){C=c;const k=C.createDynamicsCompressor();k.threshold.value=-16;k.ratio.value=5;k.attack.value=.004;k.release.value=.18;M=C.createGain();M.gain.value=bisu?0:.85;M.connect(k);k.connect(C.destination);
 DN=C.createBuffer(1,C.sampleRate*2,C.sampleRate);const d=DN.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}
const jalan=()=>{if(!C){const A=window.AudioContext||window.webkitAudioContext;if(!A)return;try{siap(new A())}catch(e){return}}if(C.state==='suspended'&&!document.hidden)C.resume()};
const amp=(p,t,a,h,v)=>{const g=C.createGain();g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(Math.max(.0002,v),t+a);g.gain.exponentialRampToValueAtTime(.0001,t+a+h);g.connect(p);return g};
const sel=(o,t,d)=>{hidup++;o.onended=()=>{hidup--;try{o.disconnect()}catch(e){}};o.start(t);o.stop(t+d)};
const n=(p,t,f0,f1,h,v,ty='sine',a=.005,vib=0)=>{const o=C.createOscillator();o.type=ty;o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(Math.max(8,f1),t+a+h);if(vib){const l=C.createOscillator(),lg=C.createGain();l.frequency.value=vib;lg.gain.value=f0*.06;l.connect(lg);lg.connect(o.frequency);l.start(t);l.stop(t+a+h+.05)}o.connect(amp(p,t,a,h,v));sel(o,t,a+h+.05)};
const b=(p,t,f0,f1,h,v,w='bandpass',q=1,a=.004)=>{const s=C.createBufferSource(),f=C.createBiquadFilter();s.buffer=DN;s.loop=true;f.type=w;f.Q.value=q;f.frequency.setValueAtTime(f0,t);f.frequency.exponentialRampToValueAtTime(Math.max(30,f1),t+a+h);s.connect(f);f.connect(amp(p,t,a,h,v));hidup++;s.onended=()=>hidup--;s.start(t,Math.random()*1.5);s.stop(t+a+h+.05)};
const k=(p,t,f0,f1,h,v,F=[600,1100],kasar=28,a=.02)=>{const g=amp(p,t,a,h,v),m=C.createGain();m.gain.value=.6;const l=C.createOscillator(),lg=C.createGain();l.type='square';l.frequency.value=kasar;lg.gain.value=.4;l.connect(lg);lg.connect(m.gain);l.start(t);l.stop(t+a+h+.05);for(const f of F){const q=C.createBiquadFilter();q.type='bandpass';q.frequency.setValueAtTime(f,t);q.frequency.exponentialRampToValueAtTime(f*(f1/f0*.5+.5),t+a+h);q.Q.value=3.2;m.connect(q);q.connect(g)}for(const d of[1,1.012]){const o=C.createOscillator();o.type='sawtooth';o.frequency.setValueAtTime(f0*d,t);o.frequency.exponentialRampToValueAtTime(f1*d,t+a+h);o.connect(m);sel(o,t,a+h+.05)}};
const lonceng=(p,t,f,h,v)=>{for(const[m,g]of[[1,1],[2.01,.55],[2.76,.4],[5.4,.18]])n(p,t,f*m,f*m,h/m**.5,v*g)};
const basah=(p,t,j,v)=>{for(let i=0;i<j;i++)b(p,t+R(0,.28),R(700,1900),R(160,380),R(.04,.12),v*R(.4,1),'bandpass',2.4)};
const S={
 klik:(p,t)=>{n(p,t,520,640,.035,.16,'square');b(p,t,3000,2000,.02,.08)},
 buka:(p,t)=>{n(p,t,150,420,.16,.22,'triangle');b(p,t,500,3200,.16,.10);n(p,t+.10,880,900,.05,.07,'square')},
 tutup:(p,t)=>{n(p,t,420,130,.14,.22,'triangle');b(p,t,2600,400,.12,.09)},
 tolak:(p,t)=>{n(p,t,150,120,.09,.22,'square');n(p,t+.11,120,95,.12,.22,'square')},
 kirim:(p,t)=>{n(p,t,380,760,.10,.16,'triangle');n(p,t+.07,760,1140,.09,.10,'triangle')},
 kartu:(p,t)=>{b(p,t,900,3200,.14,.16);b(p,t+.12,2400,700,.10,.12);n(p,t+.05,196,196,.7,.14)},
 tanam:(p,t)=>{n(p,t,120,38,.35,.55);basah(p,t,7,.30);0},
 naik:(p,t)=>{for(let i=0;i<4;i++)n(p,t+i*.11,82*1.26**i,90*1.26**i,.35,.26,'triangle');basah(p,t,8,.24);0},
 urat:(p,t)=>{b(p,t,260,1500,.20,.26,'bandpass',3);n(p,t,90,210,.20,.26);b(p,t+.17,1500,300,.06,.3,'bandpass',2)},
 putus:(p,t)=>{b(p,t,2200,300,.07,.4);n(p,t,320,70,.13,.3,'triangle');basah(p,t+.04,3,.2)},
 ayun:(p,t)=>{b(p,t,380,1500,.16,.30,'bandpass',1.6,.05)},
 scout:(p,t)=>{for(let i=0;i<5;i++)b(p,t+i*.05,R(2400,3600),1800,.02,.18,'bandpass',6);0},
 perintah:(p,t)=>{0;n(p,t,240,300,.05,.09,'square')},
 raung:(p,t)=>{0;b(p,t,900,220,1.0,.20,'bandpass',.8,.1);n(p,t,60,34,1.0,.30)},
 lahir:(p,t)=>{basah(p,t,11,.34);b(p,t,300,900,.18,.3);0},
 heart:(p,t)=>{n(p,t,62,40,.16,.75);n(p,t+.24,54,36,.20,.55);b(p,t,140,70,.12,.25,'lowpass')},
 hush:(p,t)=>{b(p,t,2600,5200,.45,.07,'bandpass',4,.12);n(p,t,523,520,.55,.07,'sine',.12,5);n(p,t,659,655,.5,.045,'sine',.16,5)},
 gene:(p,t)=>{for(const[i,f]of[196,247,294,392].entries())n(p,t+i*.08,f,f,.6,.15,'triangle');b(p,t,400,4200,.6,.12,'bandpass',3,.1)},
 temu:(p,t)=>{n(p,t,587,587,.16,.15,'triangle');n(p,t+.13,880,880,.34,.15,'triangle')},
 gonggong:(p,t)=>{for(let i=0;i<2;i++){k(p,t+i*.2,R(260,300),140,.09,.5,[700,1500],60,.008);b(p,t+i*.2,1400,600,.06,.2)}},
 batuk:(p,t)=>{for(let i=0;i<3;i++){b(p,t+i*.17,R(900,1300),420,.08,.34,'bandpass',1.4);0}},
 gumam:(p,t)=>{const f=R(105,160);for(let i=0;i<3;i++)0},
 pecah:(p,t)=>{for(let i=0;i<11;i++)n(p,t+i*R(.004,.03),R(2200,5800),R(2000,5200),R(.05,.30),.10);b(p,t,6000,3500,.16,.36,'highpass')},
 jerit:(p,t)=>{const f=R(420,640);0;0},
 bengkak:(p,t)=>{b(p,t,180,900,.7,.28,'bandpass',4,.2);n(p,t,70,170,.8,.32,'triangle',.1,9);0},
 ledak:(p,t)=>{n(p,t,130,28,.55,.95);b(p,t,2600,120,.42,.70,'lowpass',.8);basah(p,t+.05,16,.42);b(p,t+.02,900,200,.12,.5)},
 kunyah:(p,t)=>{for(let i=0;i<3;i++){b(p,t+i*.15,R(900,1500),300,.06,.26,'bandpass',2);b(p,t+i*.15+.05,2600,1200,.02,.16)}},
 masuk:(p,t)=>{b(p,t,1200,140,.26,.3);basah(p,t,5,.26);n(p,t,160,60,.25,.22)},
 gali:(p,t)=>{for(let i=0;i<4;i++)b(p,t+i*.12,R(500,900),200,.09,.3,'lowpass',1)},
 terompet:(p,t)=>{for(const[d,f,h]of[[0,147,.55],[.62,147,.18],[.84,196,1.3]])for(const m of[1,1.006,.5])k(p,t+d,f*m,f*m*.985,h,.22,[420,900,1500],5,.06);n(p,t+.84,73,70,1.4,.2)},
 menang:(p,t)=>{for(const[i,f]of[98,147,196,233,294].entries())n(p,t+i*.16,f,f,1.7,.18,'triangle',.02);0},
 kalah:(p,t)=>{for(const[i,f]of[220,185,147,98].entries())n(p,t+i*.3,f,f*.94,1.2,.2,'triangle',.02);n(p,t+1.1,60,24,1.8,.6)},
 merpati:(p,t)=>{for(let i=0;i<5;i++)b(p,t+i*.075,1700,700,.04,.2);for(let i=0;i<2;i++)n(p,t+.42+i*.3,330,400,.18,.12,'sine',.04,14)},
 bakar:(p,t)=>{b(p,t,300,1500,.5,.34,'bandpass',.8,.12);for(let i=0;i<9;i++)b(p,t+R(0,.7),R(2500,5000),1500,.015,.24)},
 thorn:(p,t)=>{n(p,t,680,150,.10,.24,'square');b(p,t,3800,900,.09,.28);n(p,t,180,60,.08,.3)},
 panah:(p,t)=>{b(p,t,2100,4200,.12,.17,'bandpass',4);n(p,t,240,170,.06,.16,'triangle')},
 gigit:(p,t)=>{0;b(p,t+.05,1700,500,.05,.32,'bandpass',2)},
 bilah:(p,t)=>{b(p,t,4200,900,.12,.32,'bandpass',2);basah(p,t+.05,4,.32);n(p,t+.04,190,60,.11,.35)},
 pukul:(p,t)=>{n(p,t,R(150,180),60,.09,.4);b(p,t,1300,350,.05,.28)},
 rusak:(p,t)=>{b(p,t,800,250,.16,.38,'bandpass',1.2);n(p,t,110,60,.14,.3,'triangle')},
 hancur:(p,t)=>{n(p,t,90,24,.8,.8);for(let i=0;i<9;i++)b(p,t+R(0,.5),R(400,1500),180,R(.05,.16),.4,'bandpass',1.5);b(p,t,1500,100,.7,.5,'lowpass')},
 matiorang:(p,t)=>{const f=R(150,230);0;n(p,t+.32,100,50,.1,.25)},
 matimakhluk:(p,t)=>{0;basah(p,t+.1,6,.28)},
 air:(p,t)=>{b(p,t,400,1800,1.2,.30,'bandpass',.8,.2);for(let i=0;i<9;i++)n(p,t+R(.1,1.1),R(500,1300),R(900,1900),.05,.06)},
 sorak:(p,t)=>{for(let i=0;i<9;i++){const f=R(150,380);k(p,t+R(0,.3),f,f*R(1.1,1.35),R(.4,.9),.09,[R(600,900),R(1200,1900)],R(4,9),.1)}for(let i=0;i<34;i++)b(p,t+R(.1,1.7),R(1300,2400),1100,.018,.15,'bandpass',1.5)},
 bel:(p,t)=>{lonceng(p,t,523,2.2,.13);lonceng(p,t+.45,659,2,.11);lonceng(p,t+.9,784,2.4,.11)},
 kaki:(p,t)=>{b(p,t,900,350,.045,.24);n(p,t,150,80,.04,.13)},
 tawa:(p,t)=>{for(let i=0;i<4;i++)k(p,t+i*.12,R(330,380)-i*15,300,.06,.11,[900,2100],4,.012)},
 denting:(p,t)=>{for(let i=0;i<4;i++)n(p,t+i*R(.05,.13),R(1800,2900),R(1800,2900),.5,.07)},
 roboh:(p,t)=>{n(p,t,110,40,.18,.5);b(p,t,600,160,.16,.36,'lowpass')},
 dorong:(p,t)=>{b(p,t,500,180,.5,.40,'lowpass',2);n(p,t,70,50,.5,.25)},
 petir:(p,t)=>{b(p,t,1600,70,1.9,.75,'lowpass',.7,.02);n(p,t,55,26,1.6,.4)},
 bilahjatuh:(p,t)=>{b(p,t,5200,1300,.16,.42,'bandpass',2);n(p,t+.14,150,32,.6,.9);basah(p,t+.16,6,.40)},
 meteor:(p,t)=>{b(p,t,200,2600,2.6,.55,'bandpass',.8,1.7);n(p,t,60,210,2.6,.34,'sawtooth',1.8)},
 tabrak:(p,t)=>{n(p,t,110,16,2.6,1.1);b(p,t,3000,50,2.6,1,'lowpass',.7,.005);for(let i=0;i<14;i++)b(p,t+R(.3,1.8),R(300,1400),160,.09,.3)},
 judul:(p,t)=>{for(const f of[49,73.5,98,116.5])n(p,t,f,f*.995,4,.24,'sawtooth',.02);n(p,t,49,24,3,.6);b(p,t,900,90,2,.35,'lowpass')}
};
const desis=(f,q,w)=>{const s=C.createBufferSource(),l=C.createBiquadFilter(),g=C.createGain();s.buffer=DN;s.loop=true;l.type=w;l.frequency.value=f;l.Q.value=q;g.gain.value=0;s.connect(l);l.connect(g);g.connect(M);s.start();return{g,l}};
const dengung=(f,ty,cut)=>{const o=C.createOscillator(),o2=C.createOscillator(),l=C.createBiquadFilter(),g=C.createGain();o.type=o2.type=ty;o.frequency.value=f;o2.frequency.value=f*1.008;l.type='lowpass';l.frequency.value=cut;g.gain.value=0;o.connect(l);o2.connect(l);l.connect(g);g.connect(M);o.start();o2.start();return{g,l}};
const bikinL=()=>L||(L={angin:desis(420,.7,'bandpass'),air:desis(1500,.6,'bandpass'),hujan:desis(3800,.4,'highpass'),ramai:desis(560,1.6,'bandpass'),perang:dengung(41,'sawtooth',150),tab:dengung(55,'triangle',210)});
const atur=(o,d=.8)=>{if(!C||C.state!=='running')return;bikinL();const t=C.currentTime;for(const q in L)L[q].g.gain.setTargetAtTime(o[q]||0,t,d)};
let namaL='';
const LATAR={pagi:{angin:.02,air:.018,ramai:.05},sungai:{angin:.02,air:.085,ramai:.05},pesta:{angin:.012,air:.03,ramai:.075},senyap:{angin:.035},ricuh:{angin:.05,ramai:.13},hujan:{hujan:.05,angin:.07},gelap:{angin:.02,tab:.07},langit:{angin:.05,tab:.05},mati:{}};
addEventListener('pointerdown',jalan,true);addEventListener('keydown',jalan,true);
document.addEventListener('visibilitychange',()=>{if(!C)return;document.hidden?C.suspend():C.resume()});
const KR={ayun:2.6,klik:2.4,buka:2.3,tutup:2.2,kirim:2.3,kartu:1.8,urat:2.4,putus:1.6,scout:2.6,perintah:2.8,lahir:1.6,hush:2,temu:1.5,batuk:1.8,gumam:1.7,kunyah:2.8,masuk:2,gali:2.2,merpati:1.8,bakar:1.7,panah:2.4,gigit:2.6,pukul:1.7,rusak:2.2,bilah:1.5,air:2,sorak:2.4,kaki:2.8,tawa:2.6,denting:1.6,roboh:1.8,dorong:1.8,matimakhluk:1.4};
const LG={x:[78,0,78,81,0,78, 74,0,76,78,0,0, 79,0,79,83,0,79, 76,0,78,79,0,76, 78,0,81,86,0,81, 83,0,81,79,0,78, 76,78,76,73,0,76, 74,0,0,74,0,0,
 83,0,83,86,0,83, 81,0,78,81,0,0, 76,0,78,79,0,78, 78,0,74,81,0,0, 83,81,83,86,0,83, 81,78,81,86,0,0, 85,0,83,81,0,76, 78,76,73,74,0,0],
 c:'DDGADGADGDADGDAD',D:[38,62,66,69],G:[43,62,67,71],A:[45,61,64,69],d:.172};
let lgG=null,lgT=0,lgN=0,lgP=0,lgI=0;
const fz=m=>440*2**((m-69)/12);
function lgNada(q,t,j,isi){const m=LG.x[j],br=j/6|0,p=j%6,c=LG[LG.c[br]],d=LG.d;
 if(m){let h=1;while(j+h<LG.x.length&&!LG.x[j+h]&&h<4)h++;const f=fz(m);n(q,t,f,f,.12+h*d*.9,.17,'triangle',.004);n(q,t,f*2,f*2,.09,.045,'square',.002);if(isi>1){n(q,t,f*1.003,f,h*d*.8,.075,'sine',.03,5.5)}}
 if(p===0)n(q,t,fz(c[0]),fz(c[0]),.34,.30,'triangle',.006);if(p===3)n(q,t,fz(c[0]+7),fz(c[0]+7),.24,.20,'triangle',.006);
 if(p===2||p===5||p===3)for(let i=1;i<4;i++)n(q,t+i*.011,fz(c[i]),fz(c[i]),.16,.045,'triangle',.003);
 if(isi>1){if(p===0||p===3)n(q,t,p?120:105,58,.12,.34);if(p!==1&&p!==4)b(q,t,7200,6000,.035,p===0||p===3?.07:.04,'highpass',.7);if(p===3)b(q,t,1500,1200,.05,.16,'bandpass',1.4)}}
function lgIsi(){if(!lgG||!C||C.state!=='running')return;while(lgT<C.currentTime+.35){lgNada(lgG,lgT,lgN,lgP);lgN=(lgN+1)%LG.x.length;lgT+=LG.d}}
const O={musik:null,
 nyala:()=>!!C&&C.state==='running',
 lagu(x){if(!x){clearInterval(lgI);lgP=0;if(lgG){const g=lgG;lgG=null;g.gain.cancelScheduledValues(C.currentTime);g.gain.setTargetAtTime(0,C.currentTime,.012);setTimeout(()=>g.disconnect(),300)}return}lgP=x;if(lgG||!C||C.state!=='running')return;lgG=C.createGain();lgG.gain.value=1.35;lgG.connect(M);lgT=C.currentTime+.08;lgN=0;clearInterval(lgI);lgI=setInterval(lgIsi,90);lgIsi()},
 async ujiLagu(isi=2){const a=[C,M,DN,hidup,bisu],o=new OfflineAudioContext(1,44100*18,44100);bisu=0;siap(o);const g=C.createGain();g.gain.value=1.35;g.connect(M);for(let j=0;j<LG.x.length;j++)lgNada(g,.05+j*LG.d,j,isi);const p=o.startRendering();[C,M,DN,,bisu]=a;const d=(await p).getChannelData(0);hidup=a[3];let m=0,e=0;for(const x of d){m=Math.max(m,Math.abs(x));e+=x*x}return[+m.toFixed(2),+Math.sqrt(e/d.length).toFixed(3),d]},
 main(nm,v=1,pan=0){if(!C||C.state!=='running'||bisu||!S[nm]||v<.03)return;const t=C.currentTime,j=/gigit|pukul|rusak|panah|kunyah/.test(nm)?.09:.05;if(t-(akhir[nm]??-9)<j||hidup>70&&!/hancur|kalah|menang|terompet|tabrak|klik/.test(nm))return;akhir[nm]=t;
  const g=C.createGain();g.gain.value=Math.min(1,v)*(KR[nm]||1);if(C.createStereoPanner&&pan){const q=C.createStereoPanner();q.pan.value=pan*.7;g.connect(q);q.connect(M)}else g.connect(M);S[nm](g,t+.004);setTimeout(()=>g.disconnect(),6000)},
 latar(nm){if(nm===namaL)return;namaL=nm;atur(LATAR[nm]||{},nm==='senyap'||nm==='mati'?.08:.9);if(!C||C.state!=='running')namaL=''},
 suasana(G,tab,cam){if(!C||C.state!=='running'||!G)return;const t=C.currentTime;if(t-lama<.25)return;lama=t;namaL='';let bh=0;for(const o of G.u)if((o.k==='mob'||o.k==='mobo'||o.k==='pemanah')&&!o.mati&&Math.hypot(o.x-cam.x,o.y-cam.y)<26)bh++;const h=G.heart,j=h?Math.hypot(h.x-cam.x,h.y-cam.y):99,rx=Math.abs(cam.x-(typeof RX==='function'?RX(cam.y):-20));
  atur({angin:tab?.012:.045+.02*Math.sin(t*.31),air:tab?.006:.07*Math.max(0,1-rx/16),perang:Math.min(.12,bh*.012)*(tab?.5:1),tab:tab?.055:.02},.5);
  if(h&&t>denyut){denyut=t+(h.hp<h.mhp*.4?.62:1.35);O.main('heart',tab?.16:.34*Math.max(0,1-j/22))}
  if(!tab&&t>kicau){kicau=t+R(6,15);if(!bh){const g=M,q=t+.05;if(Math.random()<.5)for(let i=0;i<5;i++)n(g,q+i*.09,4300,4200,.03,.018);}}},
 bisu(x){if(x===undefined)return bisu;bisu=x?1:0;try{localStorage.setItem('tilldeath.bisu',bisu)}catch(e){}if(M)M.gain.setTargetAtTime(bisu?0:.85,C.currentTime,.03);return bisu},
 nama:Object.keys(S),
 async uji(nm){const a=[C,M,DN,hidup,bisu],O2=new OfflineAudioContext(1,44100*5,44100);bisu=0;siap(O2);S[nm](M,.01);const p=O2.startRendering();[C,M,DN,,bisu]=a;const d=(await p).getChannelData(0);hidup=a[3];let m=0,e=0,ak=0;for(let i=0;i<d.length;i++){const x=Math.abs(d[i]);if(x>m)m=x;e+=x*x;if(x>.01)ak=i}return[+m.toFixed(2),+(Math.sqrt(e/Math.max(1,ak))).toFixed(3),+(ak/44100).toFixed(2)]}
};
return O})();
