var KASTIL=[],LAMPUK=[],BATUK=[],BENDAK=[];
{const pasang=(ox,oy,bt)=>{const b=(n,x,y,u={})=>KASTIL.push({n,x:ox+x,y:oy+y,z:1,naik:0,...u}),lama=(n,x,y,z=1)=>BENDAK.push([n,ox+x,oy+y,z,bt]);return{b,lama,ob:(x,y)=>{lama('obor0',x,y,1.15);LAMPUK.push([ox+x,oy+y-.2,2.6,2.2,bt])},lm:(x,y,k)=>LAMPUK.push([ox+x,oy+y,2.6,k,bt]),pj:(x,y,naik,g)=>b('panji',x,y-2.3,{naik,z:1.25,g}),kl:(x,y,r)=>BATUK.push([ox+x,oy+y,r])}};
 const SS_=[-1,1],sisi=(s,k)=>k+(s<0?'-y90':'-ym90');
 {const{b,lama,ob,lm,pj,kl}=pasang(RAJA_.x,RAJA_.y0,'raja'),A='raja0',B='raja1',C='raja2',D='raja9';
  b('gerbang',0,0,{g:A,bt:'raja',l:0});for(let i=0;i<6;i++)for(const s of SS_)b('tembok',s*(11.2+i*8),0,{g:A});for(const s of SS_){b('menara',s*30,-.3,{g:A});b('runcing',s*56,0);for(let i=0;i<13;i++)b(sisi(s,'tembok'),s*56,4+i*8);b('runcing',s*56,103);for(const x of[13.4,21.4,38,46])pj(s*x,0,1.2,A)}
  for(let i=0;i<14;i++)if(i===12)b('gerbang',44,103.4,{g:D,z:.6,pb:1});else b(Math.abs(-52+i*8)<41?'tembok2':'tembok',-52+i*8,103.4,{g:D});for(const s of SS_){b('menara',s*40,103.2,{z:1.1,g:D});b('menara',s*24,103.2,{z:1.1,g:D})}
  b('gerbang2',0,30,{g:B,bt:'raja',l:1});for(let i=0;i<4;i++)for(const s of SS_)b('tembok2',s*(11.2+i*8),30,{g:B});for(const s of SS_){b('runcing',s*40,30,{z:1.12});for(let i=0;i<9;i++)b(sisi(s,'tembok2'),s*40,35+i*8);for(const x of[13.4,21.4,29.4])pj(s*x,30,3.4,B)}
  b('gerbang2',0,62,{g:C,bt:'raja',l:2});for(let i=0;i<2;i++)for(const s of SS_)b('tembok2',s*(11.2+i*8),62,{g:C});for(const s of SS_){b('runcing',s*24,62,{z:1.15});for(let i=0;i<5;i++)b(sisi(s,'tembok2'),s*24,67+i*8);pj(s*13.4,62,3.4,C)}
  ob(41.4,105.2);ob(46.6,105.2);lm(44,101.5,1.3);// pintu kecil di tembok belakang
  b('puncak',0,96);for(const s of SS_){b('sayap',s*8.9,96.5);b('runcing',s*14.8,94.6,{z:1.35});b('puncak',s*8.4,100.6,{z:.78})}
  for(const y of[0,30,62])lm(0,y-3.4,1.1);
  for(const s of SS_){for(const[x,y]of[[-48,23],[-38,23.6],[-28,22.6],[-49,12],[-39,11.6],[-48,40],[-48,54],[-48,68],[-48,82],[-32,54],[-22,54.6],[-33,43],[-32,70],[-32,84]])b('barak',s*x,y);
   for(const[x,y]of[[50,-3.2],[3.3,27.1],[3.3,59.1],[7,12],[17,14],[28,14],[44,16],[5.4,20],[13,24.6],[22,17],[7,45],[17,47],[26,46],[12,55.6],[5.4,51],[6,78],[14,80],[20,86],[8,89],[17,74],[43,46],[43,62],[43,76]])ob(s*x,y);kl(s*56,0,2.5);kl(s*5,-.6,1.5);kl(s*30,-.4,1.8)}
  for(const q of[['sumur20',-15,19],['gerobak30',13,20],['jerami0',20,21.6],['jerami0',-21,14],['gerobak-150',-24,48.6],['sumur20',19,51.6],['jerami0',-15,56]])lama(...q);
  for(const s of SS_){for(const y of[29.4,61.4])kl(s*5,y,1.5);kl(s*40,30,2.2);kl(s*24,62,2.2)}
  for(const q of KASTIL)if(q.n==='barak')for(const k of[-2.3,2.3])BATUK.push([q.x+k,q.y+.8,2.4]);
  for(const[x,y,r]of[[-15,19,.9],[13,20,1],[20,21.6,1.1],[-21,14,1.1],[-24,48.6,1],[19,51.6,.9],[-15,56,1.1]])kl(x,y,r)}
 for(const L of KOTAKF){const id=L.bt,{b,lama,ob,lm,pj,kl}=pasang(L.gx,L.gy,id),A=id+'0',D=id+'9';b('gerbang',0,0,{g:A,bt:id,l:0});lm(0,-3.4,1.1);
  for(const s of SS_){for(const x of[11.2,19.2])b('tembok',s*x,0,{g:A});b('runcing',s*24,0,{z:.95});b('runcing',s*24,42,{z:.95});for(let i=0;i<5;i++)b(sisi(s,'tembok'),s*24,5+i*8);for(const x of[12.6,19.2])pj(s*x,0,1.2,A);for(const q of[[3.3,-2.9],[10,-3.2],[3.3,25.8],[12,23],[8,13],[15,16.6]])ob(s*q[0],q[1]);b('sayap',s*4.9,33);b('runcing',s*10,32,{z:1.25});b('barak',s*18.4,12);b('barak',s*18.6,24);
   kl(s*24,0,2.3);kl(s*24,42,2.3);kl(s*5,-.6,1.5);kl(s*5,27.8,1.5);for(const y of[12,24])for(const k of[-2.3,2.3])kl(s*18.5+k,y+.8,2.4)}
  b('gerbang',0,28.6,{bt:id,l:1});lm(0,25.2,1);b('menara',0,35.4,{z:1.55});for(let i=0;i<6;i++)b('tembok',-20+i*8,42.2,{g:D});for(const[n,x,y,r]of{hold:[['sumur20',-9,20,.9],['jerami0',10,19,1.1]],pell:[['nisan0',-9,19.4,.9],['nisan0',-12,21,.9],['nisan0',9,19.4,.9],['nisan0',12,21,.9],['sumur20',-6.6,8,.9]],mine:[['batu0',-10,20,1.5],['batu120',10.6,20.4,1.5],['gerobak30',8.6,8,1],['gerobak-150',-9,9,1],['batu60',21,33,1.5],['batu0',-21,33,1.5]],tam:[['jerami0',-10,20,1.1],['jerami0',-12.4,21.4,1.1],['jerami0',10,20,1.1],['jerami0',12.4,21.4,1.1],['gerobak30',-21,34,1]]}[id]){lama(n,x,y);kl(x,y,r)}}}
var LANTAIK=[...KOTAKF.map(q=>[q.x0,q.x1,q.y0,q.y1]),[120,232,166,270]];
var TUTUPK=[...KOTAKF.flatMap(q=>[[q.bt+'0',q.x0,q.x1,q.y0,10,q.bt,0],[q.bt+'9',q.x0,q.x1,q.y1+.2,9]]),['raja0',120,232,166,10,'raja',0],['raja1',136,216,196,13,'raja',1],['raja2',152,200,228,13,'raja',2],['raja9',120,232,269.4,11]];
