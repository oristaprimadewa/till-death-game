// ===== SIMULATION: no drawing here. All state is plain JSON in S. =====
// Things move as a flow (units each second), so every hole can show one honest number.
const ITEM={F:{n:'Flesh'},B:{n:'Bone'},I:{n:'Iron'},L:{n:'Blood'}};
// BT is what comes out while a womb has not learned the real shape yet: small, cheap, good at nothing.
const MADE={BT:{n:'Biter',beats:''},BF:{n:'Maw',beats:'mob'},FI:{n:'Shell',beats:'arc'},BI:{n:'Spike',beats:'kni'}};
const FOE={mob:{n:'Mob',beats:'BI',hint:'Too many of them. A big mouth must eat them.'},arc:{n:'Archers',beats:'BF',hint:'Arrows cannot break iron.'},kni:{n:'Knights',beats:'FI',hint:'Thick armor. Something sharp must break it.'}};
const T={speed:50,slots:3,each:3,small:1.7,smallHp:.6,smallDps:.72,top:.9,even:.15,evenMul:1.6,allMul:1.25,good:3,bad:.3,width:4,hp:10,dps:3,fed:1.9,walk:6,army:24,crawlF:3,crawlMax:3,scout:3.2,seed:2.6,march:2.6,see:4.6,wall:160};
const MW=48,MH=32,START={x:5,y:16};
// What a scout can find. Each one becomes a card in the Tab, and each one feels different.
const FIND={village:{n:'Village',item:'L',rate:.5,soft:.36,card:'Blood Farm',say:'A village. Forty people live here.',act:'Take everyone',d:'A crawler goes in. The people become slow and quiet. They give Blood, always.'},
 grave:{n:'Graveyard',item:'B',rate:.75,card:'Bone Pit',say:'An old graveyard. So many bones.',act:'Dig it up',d:'A crawler opens the graves. Bone comes fast. There are always more dead.'},
 mine:{n:'Mine',item:'I',rate:.4,card:'Iron Vein',say:'A mine. There is iron in the stone.',act:'Take root here',d:'A crawler grows into the stone. Iron comes slowly, but it never ends.'},
 bridge:{n:'Bridge',item:'',say:'A bridge. Men stand on it.',d:'Your army cannot swim. This is the only way over the river. It is narrow, so only two can fight at once.'},
 city:{n:'Millbrook',item:'',say:'A big town with a wall. Millbrook. This is where they lied about you.',d:'The chief of this town said he saw you with the poison. Break the wall.'}};
// [kind, x, y, guards, guard strength, the shape your wombs learn here]
const PLACES=[['village',14,9],['grave',14,24],['mine',20,17,{mob:6},7,'FI'],['grave',34,5],['village',33,27,{arc:9},15,'BI'],['mine',38,11,{arc:8,mob:8},18,'BI'],['city',43,19,{kni:11,mob:10,arc:9},23],['bridge',26,17,{mob:7,arc:3},10,'BF']];
const DIM={root:{w:108,h:86},womb:{w:136,h:124},gate:{w:108,h:140},nest:{w:112,h:96},heart:{w:104,h:92},stomach:{w:124,h:138}};
const WORLD={w:3000,h:2000},MID={x:980,y:640},SZ={root:2,womb:2,gate:3,nest:2,heart:2,stomach:2},BN=16;
const PLANT={womb:{n:'Womb',d:'Joins two things into one creature.',cost:{F:14,B:10},max:4},F:{n:'Flesh pit',d:'More Flesh.',cost:{B:16},max:3},heart:{n:'Heart',d:'Give it Blood. Every vein carries 30% more.',cost:{F:20,B:20},max:1,need:'L'}};
const LV={root:[1,1.4,1.8],womb:[1,1.3,1.7]},GROW=[{F:14,B:14},{F:26,B:26,I:14}];
let S;
// ----- the land: 0 open, 1 water, 2 bridge, 3 dead forest -----
let TER=null,TF=null;const riverX=y=>{const v=TF?MH-y:y;return 26.6+1.7*Math.sin(v*.31+.6)+.7*Math.sin(v*.83)},bridgeY=()=>TF?MH-17:17;
const WOODS=[[8,26,3.2],[20,8,3.4],[21,25,3.6],[38,11,4.6],[33,17,3],[41,27,3.4],[9,4,2.4]];
function land0(){if(TER&&TF===S.flip)return TER;TF=S.flip;TER=new Uint8Array(MW*MH);for(let y=0;y<MH;y++)for(let x=0;x<MW;x++){const Y=TF?MH-1-y:y,i=y*MW+x;if(Math.abs(x+.5-riverX(y+.5))<1.55)TER[i]=Math.abs(y+.5-bridgeY())<1.1?2:1;else if(WOODS.some(w=>Math.hypot(x+.5-w[0],(Y+.5-w[1])*1.15)<w[2]+.5*Math.sin(x*2.1+Y*1.7)))TER[i]=3}return TER}
const cell=(x,y)=>Math.floor(clampV(y,0,MH-1))*MW+Math.floor(clampV(x,0,MW-1)),woods=u=>land0()[cell(u.x,u.y)]===3;
const shut=()=>S.locs.some(l=>l.k==='bridge'&&l.guard);
// Can it stand here? Scouts only know what they have seen, so they run into water and look for a way around.
const stop=(c,swim,all)=>{const k=land0()[c];return !swim&&(k===1||k===2&&shut())&&(all||!!S.fog[c])};
function route2(x,y,tx,ty,swim,all){const n=MW*MH,D=new Int32Array(n).fill(1e9),P=new Int32Array(n).fill(-1),B=[],a=cell(x,y),b=cell(tx,ty);D[a]=0;B[0]=[a];let best=a,bd=1e9,ok=false;
 for(let d=0;d<B.length&&!ok;d++)for(const c of B[d]||[]){if(D[c]<d)continue;const cx=c%MW,cy=(c-cx)/MW,h=(cx+.5-tx)**2+(cy+.5-ty)**2;if(h<bd){bd=h;best=c}if(c===b){ok=true;break}
  for(let i=-1;i<2;i++)for(let j=-1;j<2;j++){const X=cx+i,Y=cy+j;if(!(i||j)||X<0||Y<0||X>=MW||Y>=MH)continue;const e=Y*MW+X;if(stop(e,swim,all))continue;const v=d+(i&&j?14:10)*(land0()[e]===3?2:1);if(v<D[e]){D[e]=v;P[e]=c;(B[v]=B[v]||[]).push(e)}}}
 const p=[];for(let c=best;c!==a&&c>=0;c=P[c])p.unshift([c%MW+.5,Math.floor(c/MW)+.5]);if(ok){p.pop();p.push([tx,ty])}return {p,ok,far:Math.sqrt(bd)}}
function newGame(seed=Math.random()){const flip=seed>.5;S={v:9,shapes:{},swim:0,camp:[],t:0,id:1,flip,nodes:[],veins:[],fog:new Array(MW*MH).fill(0),units:[],eyes:0,crawl:2,nt:0,
 locs:PLACES.map(([k,x,y,guard,hp,gift],i)=>({i,gift:gift||'',k,x,y:flip&&i>1?MH-y:y,guard:guard?{...guard}:null,max:guard?Object.values(guard).reduce((a,b)=>a+b,0):0,hp:hp||0,seen:false,mine:false})),
 mine:[],foes:[],road:[],army:{x:START.x,y:START.y,to:-1,at:-1,home:true,path:[]},fight:null,stock:{F:0,B:0,I:0,L:0},hum:100,known:{},made:0,pulled:0,lit:0,best:0,all:false,beat:false,won:false,ev:[]};
 add('root','F',60,120,4,6);add('root','B',60,300,4,9,{rate:.3,nm:'Old bones'});add('womb',0,360,160,7,7);add('nest',0,360,380,7,11);add('gate',0,650,150,11,7);open(START.x,START.y,5.2);return S}
const N=id=>S.nodes.find(n=>n.id===id),clampV=(v,a,b)=>Math.max(a,Math.min(b,v));
function add(k,item,x,y,i=4,j=3,o={}){const n={id:S.id++,k,item,x:x+MID.x,y:y+MID.y,lv:1,t:0,i,j,...o};S.nodes.push(n);placeB(n);return n}
// ----- the base floor -----
function freeB(n,i,j){const s=SZ[n.k];return i>=0&&j>=0&&i+s<=BN&&j+s<=BN&&!S.nodes.some(o=>o!==n&&i<o.i+SZ[o.k]&&i+s>o.i&&j<o.j+SZ[o.k]&&j+s>o.j)}
function placeB(n){let b=null,bd=1e9;for(let i=0;i<BN;i++)for(let j=0;j<BN;j++){const d=(i-n.i)**2+(j-n.j)**2;if(d<bd&&freeB(n,i,j)){bd=d;b=[i,j]}}if(b)[n.i,n.j]=b}
const touch2=(a,b)=>{const p=SZ[a.k],q=SZ[b.k],x=a.i<b.i+q&&a.i+p>b.i,y=a.j<b.j+q&&a.j+p>b.j;return x&&(a.j+p===b.j||b.j+q===a.j)||y&&(a.i+p===b.i||b.i+q===a.i)};
const LIKES={root:['nest','stomach'],womb:['gate','heart'],nest:['root'],gate:[],stomach:[],heart:[]},likes=(a,b)=>LIKES[a.k].includes(b.k);
const bonus=n=>Math.min(.2,.1*S.nodes.filter(o=>o!==n&&likes(n,o)&&touch2(n,o)).length);
// ----- cards and veins -----
const hasOut=n=>n.k==='root'||n.k==='womb';
const outP=n=>({x:n.x+DIM[n.k].w,y:n.y+(n.k==='womb'?62:36)});
const inP=(n,i)=>({x:n.x,y:n.y+(n.k==='womb'?[36,70,104][i]:n.k==='gate'?26+i*29:n.k==='stomach'?[24,54,84,114][i]:n.k==='nest'?28+i*34:46)});
const portsOf=n=>n.k==='womb'?(S.locs.some(l=>l.mine&&l.k==='village')?[0,1,2]:[0,1]):n.k==='gate'?[0,1,2,3]:n.k==='stomach'?[0,1,2,3]:n.k==='nest'?(S.locs.some(l=>l.mine&&l.k==='village')?[0,1]:[0]):n.k==='heart'?[0]:[];
const inPort=(b,i)=>S.veins.find(e=>e.b===b.id&&e.p===i);
const len=e=>{const p=outP(N(e.a)),q=inP(N(e.b),e.p);return Math.max(60,Math.hypot(p.x-q.x,p.y-q.y))};
const speed=()=>T.speed*(S.beat?1.3:1),capOf=L=>T.slots*speed()/L;
const kind=n=>n.item||'';// what comes out of a pit
// mix = the two things that go in. recipe = the creature that comes out with what you know now.
const mix=w=>{const k=[0,1].map(i=>{const e=inPort(w,i);return e?kind(N(e.a)):''}).sort().join('');return MADE[k]?k:''},recipe=w=>{const k=mix(w);return !k?'':S.shapes[k]?k:'BT'};
const cap=()=>60,count=k=>S.nodes.filter(n=>k==='F'?n.item==='F':n.k===k).length,can=c=>Object.keys(c).every(k=>S.stock[k]>=c[k]);
function pay(c){if(!can(c))return false;for(const k in c)S.stock[k]-=c[k];return true}
function plant(k,x,y){const p=PLANT[k];if(count(k)>=p.max||!pay(p.cost))return null;const n=k==='F'?add('root','F',x,y):add(k,0,x,y);n.born=S.t;return n}
const canGrow=n=>LV[n.k]&&n.nm!=='Old bones';
function grow(n){return canGrow(n)&&n.lv<3&&pay(GROW[n.lv-1])?(n.lv++,true):false}
function portFor(a,b,i){const P=portsOf(b),free=P.filter(k=>!inPort(b,k)),k=kind(a);
 if(b.k==='womb'){if(k==='L')return P.includes(2)?2:-1;const same=[0,1].find(q=>{const e=inPort(b,q);return e&&kind(N(e.a))===k});if(same!==undefined)return same;if(i===0||i===1)return i;return free.find(q=>q<2)??-1}
 if(b.k==='nest')return k==='L'?1:0;if(P.includes(i))return i;if(b.k==='gate')return [1,2,0,3].find(q=>free.includes(q))??-1;return free[0]??-1}
function why(a,b,i=-1){if(!a||!b||a===b)return 'Drop it on a card.';if(a.k==='womb')return b.k!=='gate'?'Wombs must go to the Gate.':S.veins.some(e=>e.a===a.id)&&i!==-2?'Already joined.':i!==-2&&portFor(a,b,i)<0?'The Gate is full.':'';
 const k=kind(a);if(b.k==='gate'||b.k==='root')return 'This must go to a Womb first.';if(b.k==='nest'&&k!=='F'&&!(k==='L'&&portsOf(b).includes(1)))return 'The Nest eats Flesh. Blood makes Swimmers.';if(b.k==='heart'&&k!=='L')return 'The Heart only drinks Blood.';
 if(b.k==='womb'&&k==='L'&&!portsOf(b).includes(2))return 'Not yet.';if(i===-2)return '';const p=portFor(a,b,i);if(p<0)return 'It is full. Drop it on a hole to swap.';if(S.veins.some(e=>e.a===a.id&&e.b===b.id&&e.p===p))return 'Already joined.';return ''}
function connect(ai,bi,i=-1){const a=N(ai),b=N(bi),w=why(a,b,i);if(w)return w;const p=portFor(a,b,i),old=inPort(b,p);if(old)S.veins=S.veins.filter(e=>e!==old);S.veins.push({id:S.id++,a:ai,b:bi,p,q:[],f:0,ph:0});S.pulled++;return ''}
function cut(id){S.veins=S.veins.filter(e=>e.id!==id)}
// ----- the flow -----
const rateOf=n=>n.k==='root'?(n.rate||.8)*LV.root[n.lv-1]*(1+bonus(n)):0;
function flow(){const get=(b,i)=>{const e=inPort(b,i);return e?e.f:0},split=(n,R)=>{const o=S.veins.filter(e=>e.a===n.id);for(const e of o){e.want=R/o.length;e.cap=capOf(len(e));e.f=Math.min(e.want,e.cap)}n.used=o.reduce((s,e)=>s+e.f,0);n.R=R};
 for(const n of S.nodes)if(n.k==='root')split(n,rateOf(n));
 let on=0,ev=0;for(const n of S.nodes)if(n.k==='womb'){n.a=get(n,0);n.b=get(n,1);n.r=recipe(n);n.w=n.r?Math.min(n.a,n.b,T.top*LV.womb[n.lv-1]):0;n.joined=S.veins.some(e=>e.a===n.id);n.fed=n.r&&get(n,2)>=n.w*.4&&n.w>0;
   n.even=n.w>=.12&&n.joined&&Math.abs(n.a-n.b)<=T.even*Math.max(n.a,n.b)+1e-6;if(n.r&&n.joined){on++;if(n.lit)ev++}}
 S.all=on>1&&ev===on;for(const n of S.nodes)if(n.k==='womb')n.m=n.joined?n.w/(n.r==='BT'?T.small:T.each)*(n.lit?T.evenMul:1)*(S.all?T.allMul:1)*(1+bonus(n)):0;
 const h=S.nodes.find(n=>n.k==='heart');S.beat=!!h&&get(h,0)>=.15;S.total=S.nodes.reduce((s,n)=>s+(n.k==='womb'?n.m:0),0)*60;S.lit=ev}
// ----- the map -----
function open(x,y,r){let c=0;for(let j=Math.max(0,Math.floor(y-r));j<=Math.min(MH-1,y+r);j++)for(let i=Math.max(0,Math.floor(x-r));i<=Math.min(MW-1,x+r);i++)if((i+.5-x)**2+(j+.5-y)**2<r*r&&!S.fog[j*MW+i]){S.fog[j*MW+i]=1;c++}
 if(c)for(const l of S.locs)if(!l.seen&&S.fog[Math.floor(l.y)*MW+Math.floor(l.x)]){l.seen=true;S.ev.push(['find',l.i])}}
const seen=(x,y)=>!!S.fog[Math.floor(clampV(y,0,MH-1))*MW+Math.floor(clampV(x,0,MW-1))];
const NONE='No crawler is ready. The Nest makes them from Flesh.',WET='Water is in the way. Give the Nest some Blood. It will make a Swimmer.';
function send(o){const plain=route2(START.x,START.y,o.tx,o.ty,false,false).ok;let sw=false;if(!plain){if(!S.swim)return WET;sw=true}else if(!S.crawl){if(!S.swim)return NONE;sw=true}if(sw)S.swim--;else S.crawl--;const u={x:START.x,y:START.y,swim:sw,run:0,...o};u.path=route2(u.x,u.y,u.tx,u.ty,sw,false).p;S.units.push(u);return ''}
const scout=(x,y)=>send({k:'scout',tx:clampV(x,1,MW-1),ty:clampV(y,1,MH-1)});
// soft: let some of them go. Less Blood, but it costs you less of yourself.
function seed(i,soft){const l=S.locs[i];if(!l.seen||l.mine||l.guard||l.k==='city')return 'Not yet.';if(S.units.some(u=>u.loc===i))return 'A crawler is on its way.';return send({k:'seed',tx:l.x,ty:l.y,loc:i,soft:!!soft})}
// The army waits at home until you send it. New creatures gather there. They only follow when you say so.
function attack(i){const l=S.locs[i],A=S.army;if(!l.guard)return 'Nobody is here.';if(S.fight&&S.fight.i===i)return 'They are fighting now.';if(!S.mine.length&&!S.camp.length)return 'You have no creatures yet.';const p=route2(A.x,A.y,l.x,l.y,false,true);if(!p.ok&&p.far>3.6)return 'The bridge is guarded. Take the bridge first.';stopFight();if(A.home){S.mine.push(...S.camp);S.camp=[]}A.home=false;A.to=i;A.at=-1;A.path=p.p;if(S.camp.length)more();return ''}
function more(){const A=S.army;if(A.home||!S.camp.length)return 0;const n=S.camp.length,l=S.locs[A.to>=0?A.to:A.at];if(!l)return 0;const p=route2(START.x,START.y,l.x,l.y,false,true).p;S.camp.forEach((u,i)=>S.road.push({x:START.x-i*.25,y:START.y+(i%3-1)*.4,u,path:p.map(q=>[...q])}));S.camp=[];return n}
function stopFight(){if(!S.fight)return;const l=S.locs[S.fight.i];for(const f of S.foes)l.guard[f.k]=(l.guard[f.k]||0)+1;S.foes=[];S.fight=null}
function home(){const A=S.army;if(A.home)return;stopFight();A.to=-2;A.at=-1;A.path=route2(A.x,A.y,START.x,START.y,false,true).p;for(const r of S.road){r.back=true;r.path=route2(r.x,r.y,START.x,START.y,false,true).p}}
// Plays the fight in secret with your army, so the answer is honest.
function forecast(i){const o=S,l=o.locs[i],army=[...o.mine,...o.camp,...o.road.map(r=>r.u)];if(!army.length||!l.guard)return null;const g={};guards(l).forEach(q=>g[q.k]=q.n);const locs=o.locs.map(q=>({...q,guard:q.guard?{...q.guard}:null}));locs[i].guard=g;
 S={flip:o.flip,shapes:o.shapes,locs,mine:army.map(u=>({...u})),foes:[],road:[],camp:[],ev:[],army:{},fight:null,wall:o.wall,t:0};const h0=army.reduce((s,u)=>s+u.hp,0);begin(i);let t=0;while(S.fight&&t<300){war(.1);t+=.1}const win=!locs[i].guard,out={win,keep:S.mine.reduce((s,u)=>s+Math.max(0,u.hp),0)/h0,left:win?0:guards(locs[i]).reduce((s,q)=>s+q.n,0)};S=o;return out}
const guards=l=>{const g={...l.guard};if(S.fight&&S.fight.i===l.i)for(const f of S.foes)g[f.k]=(g[f.k]||0)+1;return Object.keys(g).filter(k=>g[k]>0).map(k=>({k,n:g[k]}))};
// Only story choices change who Wade is. The player never sees the number, only what it does to him.
const feel=v=>S.hum=clampV(S.hum+v,0,100);
function learn(k){if(!k||S.shapes[k])return;S.shapes[k]=1;S.ev.push(['learn',k])}
function root(l,soft){const d=FIND[l.k];l.mine=true;l.soft=!!soft;if(l.k==='village')feel(soft?-8:-32);const first=!S.nodes.some(n=>n.k==='stomach');
 const n=add('root',d.item,60,480,1,9,{rate:soft?d.soft:d.rate,nm:d.card,loc:l.i});n.born=S.t;S.fog&&open(l.x,l.y,5);S.ev.push(['root',l.i,n.id]);learn(l.gift);if(first){const s=add('stomach',0,620,340,12,11);s.born=S.t;S.ev.push(['stomach',s.id])}}
const toward=(u,x,y,v)=>{const dx=x-u.x,dy=y-u.y,d=Math.hypot(dx,dy);if(d<=v){u.x=x;u.y=y;return true}u.x+=dx/d*v;u.y+=dy/d*v;return false};
function spawn(k,fed){if(S.mine.length+S.road.length+S.camp.length>=T.army&&S.camp.length){const c={};S.camp.forEach(u=>c[u.k]=(c[u.k]||0)+1);const m=k!=='BT'&&c.BT?'BT':Object.keys(c).sort((a,b)=>c[b]-c[a])[0];let i=S.camp.findIndex(u=>u.k===m&&!u.cruel);if(i<0)i=S.camp.findIndex(u=>u.k===m);S.camp.splice(i,1)}
 if(S.mine.length+S.road.length+S.camp.length<T.army){const sm=k==='BT',h=T.hp*(sm?T.smallHp:1)*(fed?T.fed:1);S.camp.push({k,cruel:!!fed,x:40,hp:h,mx:h,dps:T.dps*(sm?T.smallDps:1)*(fed?T.fed*.7:1),y:Math.random()})}S.made++;if(!S.known[k]){S.known[k]=1;S.ev.push(['new',k])}}
function step(dt){if(S.won)return;S.t+=dt;flow();
 for(const n of S.nodes){if(n.k==='womb'){const was=n.lit;n.hold=clampV((n.hold||0)+(n.even?dt:-dt*3),0,1.2);n.lit=n.hold>=1.2||(was&&n.hold>0&&n.even);if(n.lit&&!was)S.ev.push(['even',n.id]);
   if(n.joined&&n.r){n.t+=n.m*dt;if(n.t>=1){n.t-=1;const e=S.veins.find(e=>e.a===n.id);e.q.push({i:n.r+(n.fed?'!':''),d:0})}}else n.t=Math.max(0,n.t-dt*.2)}
  const inn=i=>{const e=inPort(n,i);return e?e.f:0};
  if(n.k==='stomach')for(const i of [0,1,2,3]){const e=inPort(n,i);if(e){const k=kind(N(e.a));S.stock[k]=Math.min(cap(),S.stock[k]+e.f*dt)}}
  if(n.k==='nest'){const wet=inn(1)>=.05&&S.swim<2;n.wet=wet;if(wet||S.crawl<T.crawlMax){S.nt+=inn(0)*dt;if(S.nt>=T.crawlF){S.nt=0;if(wet)S.swim++;else S.crawl++;S.ev.push(['crawl',wet?1:0])}}}}
 for(const e of S.veins){e.ph=(e.ph||0)+speed()*dt;const L=len(e);for(const p of e.q)p.d+=speed()*1.6*dt;while(e.q.length&&e.q[0].d>=L){const p=e.q.shift();spawn(p.i.replace('!',''),p.i.endsWith('!'))}}
 S.best=Math.max(S.best,S.lit);
 for(const u of S.units){const fast=u.k==='scout'?T.scout:T.seed;walk(u,fast*dt);u.run+=dt;const q=u.path[0];if(q&&stop(cell(q[0],q[1]),u.swim,false)){const br=land0()[cell(q[0],q[1])]===2;if(!u.told){u.told=1;S.ev.push([br?'gate':'water'])}const p=route2(u.x,u.y,u.tx,u.ty,u.swim,false);u.path=p.p;if(!p.ok)u.lost=1}
  if(!u.path.length||u.run>42){u.done=true;if(u.k==='seed'){if(u.lost||u.path.length){if(u.swim)S.swim++;else S.crawl++;S.ev.push(['back'])}else root(S.locs[u.loc],u.soft)}else if(u.told)S.ev.push(['back'])}open(u.x,u.y,u.k==='scout'?(woods(u)?2.6:T.see):2.6)}S.units=S.units.filter(u=>!u.done);
 const A=S.army;if(!A.home){if(S.mine.length&&(A.to>=0||A.to===-2)){walk(A,T.march*(A.to===-2?1.7:1)*dt);if(!A.path.length){const i=A.to;A.to=-1;if(i>=0){A.at=i;if(S.locs[i].guard)begin(i)}else{A.home=true;S.camp.push(...S.mine);S.mine=[];S.ev.push(['home'])}}}open(A.x,A.y,3.2)}
 for(const r of S.road){walk(r,T.march*1.6*dt);if(r.back?!r.path.length:!r.path.length||Math.hypot(r.x-A.x,r.y-A.y)<1.4&&A.to!==-2){r.done=true;if(r.back||A.home)S.camp.push(r.u);else{r.u.x=S.fight?base():40;S.mine.push(r.u)}}}S.road=S.road.filter(r=>!r.done);if(S.fight)war(dt);
 if(!A.home&&!S.mine.length&&!S.road.length)Object.assign(A,{x:START.x,y:START.y,to:-1,at:-1,home:true,path:[]})}
function walk(u,v){v*=woods(u)?.55:1;while(u.path.length&&v>0){const [x,y]=u.path[0],d=Math.hypot(x-u.x,y-u.y);if(d<=v){u.x=x;u.y=y;u.path.shift();v-=d}else{u.x+=(x-u.x)/d*v;u.y+=(y-u.y)/d*v;v=0}}}
// ----- the war: one front line at the place the army is -----
const base=()=>S.fight&&S.locs[S.fight.i].k==='city'?80:40;
function begin(i){if(S.locs[i].k==='city'&&S.wall===undefined)S.wall=T.wall;S.fight={i,ft:.5};S.foes=[];S.mine.forEach((u,k)=>u.x=base()-k*.6);S.ev.push(['fight',i])}
function war(dt){const l=S.locs[S.fight.i],M=S.mine,F=S.foes,g=l.guard,city=l.k==='city',end=city?100:60,wide=l.k==='bridge'?2:T.width;if(city&&S.wall===undefined)S.wall=T.wall;S.fight.ft-=dt;
 if(S.fight.ft<=0&&F.length<(city?9:6)){const k=Object.keys(g).filter(k=>g[k]>0).sort((a,b)=>g[b]-g[a])[0];if(k){g[k]--;S.fight.ft=city?1.1:1.4;F.push({k,x:end,hp:l.hp,mx:l.hp,dps:T.dps,y:Math.random()})}}
 const left=Object.values(g).some(v=>v>0),lm=M.reduce((a,u)=>!a||u.x>a.x?u:a,null),lf=F.reduce((a,u)=>!a||u.x<a.x?u:a,null);let a=0;
 for(const u of M){if(lf&&lf.x-u.x<5){if(a++<wide){const o=F.find(f=>f.x-u.x<6&&f.hp>0&&MADE[u.k].beats===f.k)||lf;o.hp-=u.dps*dt*(MADE[u.k].beats===o.k?T.good:FOE[o.k].beats===u.k?T.bad:1)}}else if(city&&!lf&&!left&&u.x>=98)S.wall-=u.dps*dt;else u.x=Math.min(end,u.x+T.walk*dt)}
 a=0;for(const f of F){if(lm&&f.x-lm.x<(f.k==='arc'?7:5)){if(a++<wide)lm.hp-=f.dps*dt*(FOE[f.k].beats===lm.k?T.good:MADE[lm.k].beats===f.k?T.bad:1)}else f.x=Math.max(base()+3,f.x-T.walk*.7*dt)}
 S.mine=M.filter(u=>u.hp>0);S.foes=F.filter(u=>u.hp>0);
 if(!left&&!S.foes.length&&S.mine.length&&(!city||S.wall<=0)){l.guard=null;S.fight=null;S.ev.push(['clear',l.i]);if(l.k==='bridge'){l.mine=true;l.at=S.t;learn(l.gift)}if(city){l.mine=true;S.won=true;S.ev.push(['won'])}else if(S.army.path)home();return}
 if(!S.mine.length&&!S.road.length){stopFight();S.ev.push(['lost',l.i,guards(l).reduce((s,q)=>s+q.n,0)])}}
newGame();
