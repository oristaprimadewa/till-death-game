// ===== Aturan main trial desa. Nggak nyentuh layar. Semua keadaan ada di S (JSON polos). Satuan: meter dan detik. =====
var W=64,H=40,DT=.05,S;
var HOUSE=[[29,12,1],[37,10,0],[46,11.5,2],[53,15,0],[28.5,28,2],[36,30,1],[45,29.5,0],[53,26,1]];// x,y,jenis
var BELL={x:42,y:16.4},WELL={x:35.5,y:18},HEART={x:7.5,y:20},EXIT={x:63,y:20},GUARD={x:19,y:20};
var SITE=[[22.5,17.6],[22.5,22.6],[18.5,16],[18.5,20.2],[18.5,24.2],[13.5,20]];
var TREE=[];(function(){var i,s=function(i){var q=Math.sin(i*91.7+3.1)*43758.5453;return q-Math.floor(q)};
 for(i=0;i<150;i++){var x=s(i)*W,y=s(i+.37)*H,k=Math.floor(s(i+.71)*4);var road=Math.abs(y-20)<3.6,vil=x>25&&x<58&&y>8.5&&y<33.5,base=Math.hypot(x-HEART.x,y-HEART.y)<8.5,gap=x>11&&x<26&&y>14.4&&y<28.4;if(road||vil||base||gap)continue;TREE.push([x,y,k])}
 for(i=0;i<9;i++){TREE.push([17+i*.9+s(i)*.5,13.2-s(i+5)*1.2,i%3]);TREE.push([17+i*.9+s(i+9)*.5,29.4+s(i+7)*1.2,(i+1)%3])}})();
var FENCE=[[31,33.6],[33.2,33.6],[35.4,33.6],[37.6,33.6],[41.6,7.6],[43.8,7.6],[46,7.6]],CART=[[40.6,23.6],[31.6,16.6]];
var GO={doors:HOUSE.map(function(h){return{x:h[0]+(h[2]===1?-.3:.3),y:h[1]+2.4}}),well:{x:35.5,y:19.8},square:{x:40.5,y:20.6},field:{x:34,y:35},cart:{x:39.4,y:24.8},gate:{x:49,y:20},wood:{x:28,y:20.5}};
var NAMES=['Tom','Agnes','Old Hob','Mary','Will','Joan','Peter','Edith','Hugh','Alice','Walter','Nell','Ralph','Maud','Simon','Beth'];
var MUT=[{hp:140,dmg:24,sp:2.6,r:1.5},{hp:85,dmg:16,sp:3.7,r:1.4},{hp:70,dmg:14,sp:4.1,r:1.4},{hp:175,dmg:16,sp:2.1,r:1.3}];
var SOL={sp:{hp:75,dmg:13,cd:1.1,sp:2,r:1.9,give:1},ar:{hp:48,dmg:10,cd:1.7,sp:2,r:7.5,give:1},kn:{hp:210,dmg:24,cd:1.3,sp:1.7,r:1.5,give:3}};
var ORG={spk:{n:'Spikes',cost:6,hp:170,txt:'Stab every soldier who steps close.'},mou:{n:'Mouth',cost:10,hp:220,txt:'Bites one soldier very hard.'},wal:{n:'Flesh wall',cost:5,hp:600,txt:'Soldiers stop here and hit it first.'}};
var WAVES=[{sp:4},{sp:6,ar:3},{sp:8,ar:4,kn:2},{sp:9,ar:6,kn:5}];
var T_SICK=28,T_HOME=62,T_TURN=80,INF_MAX=40;
// ---- jalan: peta kotak 1 meter, jarak ke tujuan dihitung sekali ----
var BL=new Uint8Array(W*H);function block(x,y,rx,ry){for(var j=Math.floor(y-ry);j<=y+ry;j++)for(var i=Math.floor(x-rx);i<=x+rx;i++)if(i>=0&&j>=0&&i<W&&j<H&&Math.abs(i+.5-x)<=rx&&Math.abs(j+.5-y)<=ry)BL[j*W+i]=1}
HOUSE.forEach(function(h){block(h[0],h[1]-.1,2.4,1.9)});block(BELL.x,BELL.y,1.1,1.1);block(WELL.x,WELL.y,.9,.9);block(HEART.x,HEART.y,1.6,1.4);TREE.forEach(function(t){block(t[0],t[1],.5,.5)});CART.forEach(function(c){block(c[0],c[1],.8,.6)});
[].concat(GO.doors,[GO.well,GO.square,GO.field,GO.cart,GO.gate,GO.wood,GUARD]).forEach(function(p){BL[Math.floor(p.y)*W+Math.floor(p.x)]=0});for(var x0=10;x0<W;x0++)for(var y0=19;y0<22;y0++)BL[y0*W+x0]=0;
var Q=new Int32Array(W*H);
function field(L){var F=new Float32Array(W*H).fill(1e6),h=0,t=0,i,k;for(i=0;i<L.length;i++){k=Math.max(0,Math.min(H-1,Math.floor(L[i].y)))*W+Math.max(0,Math.min(W-1,Math.floor(L[i].x)));if(F[k]){F[k]=0;Q[t++]=k}}
 while(h<t){k=Q[h++];var x=k%W,y=(k-x)/W,d=F[k]+1;if(x>0&&F[k-1]>d&&!BL[k-1]){F[k-1]=d;Q[t++]=k-1}if(x<W-1&&F[k+1]>d&&!BL[k+1]){F[k+1]=d;Q[t++]=k+1}if(y>0&&F[k-W]>d&&!BL[k-W]){F[k-W]=d;Q[t++]=k-W}if(y<H-1&&F[k+W]>d&&!BL[k+W]){F[k+W]=d;Q[t++]=k+W}}return F}
var FF={};function goField(n){if(!FF[n]){var p=n==='bell'?{x:BELL.x+.3,y:BELL.y+1.9}:n==='exit'?EXIT:n==='heart'?{x:HEART.x+2.4,y:HEART.y}:n==='guard'?GUARD:n[0]==='d'?GO.doors[+n.slice(1)]:GO[n];FF[n]=field([p])}return FF[n]}
function goal2(n){return n==='bell'?{x:BELL.x+.3,y:BELL.y+1.9}:n==='exit'?EXIT:n==='guard'?GUARD:n[0]==='d'?GO.doors[+n.slice(1)]:GO[n]}
var dyn={p:null,s:null,m:null};// dibuat ulang tiap setengah detik
function rnd(){S.r=(S.r*1103515245+12345)%2147483648;return S.r/2147483648}
function pick(a){return a[Math.floor(rnd()*a.length)]}
function d2(a,b){var x=a.x-b.x,y=a.y-b.y;return Math.sqrt(x*x+y*y)}
function reset(){dyn={p:null,s:null,m:null};S={v:1,r:Math.floor(Math.random()*2e9),t:0,id:1,people:[],muts:[],rise:[],sold:[],larva:[],dead:[],org:SITE.map(function(){return null}),heart:{hp:600,mx:600},flesh:8,ready:2,rt:0,wave:{n:0,at:300,live:false,extra:0},bell:0,ringer:0,out:false,nest:HOUSE.map(function(){return 0}),inf:0,lost:0,esc:0,over:'',ev:[],nd:0,talk:3};
 for(var i=0;i<16;i++){var h=i%8,p=GO.doors[h];S.people.push({id:S.id++,v:i%2?(i%4===1?1:3):(i%4===0?0:2),n:NAMES[i],x:p.x+(rnd()-.5)*2,y:p.y+rnd()*2,a:1.57,home:h,b:'stay',g:'',w:rnd()*5,i:-1,fear:0,hp:40,vx:0,vy:0,an:'idle',ins:false})}return S}
function say(u,t,k,dly){u.sq={t:t,k:k||0,at:S.t+(dly||0)}}
function ev(){S.ev.push([].slice.call(arguments));if(S.ev.length>80)S.ev.shift()}
// ---- gerak ----
function walk(u,F,to,sp){var ax=0,ay=0,d=to?d2(u,to):9;if(to&&(d<2.2||!F)){if(d<.12)return true;ax=(to.x-u.x)/d;ay=(to.y-u.y)/d}else if(F){var cx=Math.floor(u.x),cy=Math.floor(u.y),b=1e9,bx=cx,by=cy;for(var j=-1;j<=1;j++)for(var i=-1;i<=1;i++){var x=cx+i,y=cy+j;if(x<0||y<0||x>=W||y>=H)continue;var k=y*W+x;if(BL[k]&&(i||j))continue;if(i&&j&&(BL[cy*W+x]||BL[y*W+cx]))continue;var v=F[k]+(i&&j?.4:0);if(v<b){b=v;bx=x;by=y}}if(b>=1e6)return false;ax=bx+.5-u.x;ay=by+.5-u.y;d=Math.hypot(ax,ay)||1;ax/=d;ay/=d}
 u.vx+=(ax*sp-u.vx)*.25;u.vy+=(ay*sp-u.vy)*.25;u.mv=1;return to?d2(u,to)<.6:false}
function face(u,t){u.a=Math.atan2(t.y-u.y,t.x-u.x)}
function move(u){if(!u.mv){u.vx*=.7;u.vy*=.7}var nx=u.x+u.vx*DT+(u.px||0),ny=u.y+u.vy*DT+(u.py||0);u.px=u.py=0;nx=Math.max(.3,Math.min(W-.3,nx));ny=Math.max(.3,Math.min(H-.3,ny));if(!BL[Math.floor(u.y)*W+Math.floor(nx)]||BL[Math.floor(u.y)*W+Math.floor(u.x)])u.x=nx;if(!BL[Math.floor(ny)*W+Math.floor(u.x)]||BL[Math.floor(u.y)*W+Math.floor(u.x)])u.y=ny;if(u.mv&&Math.hypot(u.vx,u.vy)>.3)u.a=Math.atan2(u.vy,u.vx);u.mv=0}
function apart(L){for(var i=0;i<L.length;i++)for(var j=i+1;j<L.length;j++){var a=L[i],b=L[j],x=b.x-a.x,y=b.y-a.y,r=(a.rr||.42)+(b.rr||.42);if(x>r||x<-r||y>r||y<-r)continue;var d=Math.sqrt(x*x+y*y)||.01;if(d<r){var f=(r-d)*.18/d;a.px=(a.px||0)-x*f;a.py=(a.py||0)-y*f;b.px=(b.px||0)+x*f;b.py=(b.py||0)+y*f}}}
function near(u,L,m,f){var b=null;for(var i=0;i<L.length;i++){var o=L[i];if(f&&!f(o))continue;var d=d2(u,o);if(d<m){m=d;b=o}}return b}
var up=function(p){return p.b!=='down'&&p.b!=='turn'};
// ---- yang dipencet pemain ----
function tapPerson(id){var p=S.people.find(function(q){return q.id===id});if(!p||S.over)return'';if(p.b==='turn'||p.b==='down')return p.n+' is changing.';if(p.i>=0){turn(p,true);return p.n+' changes now.'}if(S.ready<1)return'No larva ready. Wait a moment.';S.ready--;S.larva.push({id:S.id++,x:HEART.x+2.3,y:HEART.y+rnd()*1.4-.4,to:id,a:0,vx:0,vy:0,rr:.2});ev('larva',id);return'A larva crawls to '+p.n+'.'}
function hiders(i){return S.people.filter(function(p){return p.ins&&p.home===i&&p.i<0})}
function tapHouse(i){if(S.over)return'';if(!S.nest[i]){var h=hiders(i);return h.length?tapPerson(h[0].id):'Nobody is home.'}ev('open',i);wake(i);return'The door breaks.'}
function build(i,k){if(S.org[i]||S.over)return'';var o=ORG[k];if(S.flesh<o.cost)return'Not enough Flesh.';S.flesh-=o.cost;S.org[i]={k:k,x:SITE[i][0],y:SITE[i][1],hp:o.hp,mx:o.hp,t:1.5,grow:0,f:0};ev('grow',i);return o.n+' grows.'}
function mend(i){var o=S.org[i];if(!o||S.over)return'';if(o.hp>=o.mx)return ORG[o.k].n+' is healthy.';if(S.flesh<3)return'Healing needs 3 Flesh.';S.flesh-=3;o.hp=Math.min(o.mx,o.hp+o.mx*.5);ev('mend',i);return ORG[o.k].n+' heals.'}
var BIRTH=9;function birth(){if(S.over)return'';if(!S.out)return'Not yet. Let the village fall first.';if(S.flesh<BIRTH)return'A new creature needs '+BIRTH+' Flesh.';if(S.muts.length>=INF_MAX)return'You have enough creatures.';S.flesh-=BIRTH;mutant(HEART.x+2.6,HEART.y+(rnd()-.5)*2,Math.floor(rnd()*4),0);ev('born',HEART.x+2.6,HEART.y);return'The heart gives birth.'}
function infect(p,how){if(p.i>=0||p.b==='down')return;p.i=0;S.inf++;ev('inf',p.id,how)}
function turn(p,loud){if(p.b==='turn')return;if(p.ins&&!loud){S.nest[p.home]++;p.gone=1;ev('quiet',p.home);return}if(p.ins){p.ins=false;var d=GO.doors[p.home];p.x=d.x;p.y=d.y}p.b='turn';p.tt=0;p.dur=loud?4.2:5.6;p.say=null;ev('turn',p.id);say(p,pick(TALK.turn),3)}
function mutant(x,y,v,a){var m=MUT[v];S.muts.push({id:S.id++,v:v,x:x,y:y,a:a||0,hp:m.hp,mx:m.hp,cd:.3,at:-1,vx:0,vy:0,rr:v===3?.65:.52});S.out=true}
function wake(i){var n=S.nest[i],d=GO.doors[i];S.nest[i]=0;for(var k=0;k<n;k++)mutant(d.x+(k-n/2)*.5,d.y+.2,Math.floor(rnd()*4),1.57)}
// ---- omongan. Selalu keluhan lalu tanggapan, dan nunjukin seberapa curiga ----
var TALK={calm:[['Cold night.','Stay by the fire.'],['Is the well still good?','It tastes like iron.'],['Did you see that light?','It fell in the woods.'],['The king wants more tax.','He always does.'],['They say Wade came back.','Dead men stay dead.'],['My dog will not go out.','Mine ran away.']],
 inf:[["I'm not feeling well.",'You look pale.'],['Something bit my foot.','A rat. Go wash it.'],['My arm is itching.','Do not scratch it.'],["I'm so hungry.",'You just ate.'],['Is it hot tonight?','It is freezing.']],
 sick:[['My bones hurt.','I will get you water.'],["I can't feel my hand.",'Sit down. Let me see.'],['Something moves in me.','What did you say?'],['I hear it breathing.','Hear what?'],['Do not touch me.','Your eyes are blue!']],
 home:['I need to lie down.','I am going home.','Let me sleep.'],worry:['Something is wrong here.','Too many are sick.','That is not a fever.','We should tell the king.'],panic:['It is a monster!','Run!','What is that?!','God, no!'],bell:['Ring the bell!','To the bell!','Wake the soldiers!'],flee:['To the castle!','I must warn the king!'],hide:['Lock the door!','Get inside!'],turn:['Help me!','My back! My back!','It hurts!','Get it out!']};
function talk(){var L=S.people.filter(function(p){return up(p)&&!p.ins&&p.b!=='run'}),i,j;if(L.length<2)return;var a=null,b=null,best=0;for(i=0;i<L.length;i++)for(j=0;j<L.length;j++)if(i!==j&&d2(L[i],L[j])<3.4){var s=1+(L[i].i>=T_SICK?6:L[i].i>=4?4:0)+rnd()*2;if(s>best){best=s;a=L[i];b=L[j]}}
 if(!a){a=L.find(function(p){return p.i>4});if(a)say(a,(a.i>=T_SICK?pick(TALK.sick):pick(TALK.inf))[0],1);return}
 var t=pick(a.i>=T_SICK?TALK.sick:a.i>=4?TALK.inf:TALK.calm);say(a,t[0],a.i>=4?1:0);say(b,b.i>=T_SICK?'Me too.':t[1],0,1.7);b.w=Math.max(b.w,3);a.w=Math.max(a.w,3);if(b.b==='stay')face(b,a);if(a.b==='stay')face(a,b)}
// ---- warga ----
function scare(p,why){if(p.b==='run'||p.b==='turn'||p.b==='down'||p.i>=T_SICK)return;p.fear=1;p.b='run';p.ins=false;var r=rnd(),near1=d2(p,goal2('bell'));if(!S.bell&&!S.people.some(function(q){return q.b==='run'&&q.g==='bell'})&&(near1<17||r<.4)){p.g='bell';say(p,pick(TALK.bell),3)}else if(r<.45){p.g='exit';say(p,pick(TALK.flee),3)}else{p.g='d'+p.home;say(p,pick(rnd()<.5?TALK.hide:TALK.panic),2)}
 for(var i=0;i<S.people.length;i++){var o=S.people[i];if(o!==p&&d2(o,p)<4.5&&!o.ins)o.fear+=.35}ev('panic',p.id)}
function people(){var i,j,p,o;for(i=0;i<S.people.length;i++){p=S.people[i];
  if(p.sq&&S.t>=p.sq.at){p.say={t:p.sq.t,k:p.sq.k,u:S.t+3.4};p.sq=null}if(p.say&&S.t>p.say.u)p.say=null;
  if(p.b==='turn'){p.tt+=DT;if(p.tt>=p.dur){mutant(p.x,p.y,p.v,p.a);p.gone=1;ev('born',p.x,p.y)}continue}
  if(p.b==='down'){p.tt+=DT;if(p.tt>4){if(p.up){p.b='turn';p.tt=0;p.dur=3.4;p.i=99}else{p.gone=1;S.flesh+=2;S.lost++;S.dead.push({k:'v'+p.v,x:p.x,y:p.y,a:p.a,t:S.t});ev('flesh',p.x,p.y,2)}}continue}
  if(p.i>=0){var q=p.i;p.i+=DT;if(q<T_SICK&&p.i>=T_SICK)ev('sick',p.id);if(q<T_HOME&&p.i>=T_HOME&&p.b!=='run'){p.b='walk';p.g='d'+p.home;p.sleep=1;say(p,pick(TALK.home),1)}if(p.i>=T_TURN){turn(p,false);continue}
   if(p.i>=T_SICK)for(j=0;j<S.people.length;j++){o=S.people[j];if(o.i<0&&up(o)&&o.ins===p.ins&&(!p.ins||o.home===p.home)&&d2(o,p)<1.8&&rnd()<.0035)infect(o,'touch')}}
  // lihat yang aneh
  if(!p.ins&&p.i<T_SICK&&p.b!=='run'){for(j=0;j<S.people.length;j++){o=S.people[j];if(o===p||o.ins)continue;var d=d2(o,p);if(d<7.5&&o.b==='turn')p.fear+=DT*.9;else if(d<6&&o.b==='down')p.fear+=DT*1.2;else if(d<5&&o.i>=T_SICK)p.fear+=DT*.011}
   for(j=0;j<S.larva.length;j++)if(d2(S.larva[j],p)<2.4&&S.larva[j].to!==p.id)p.fear+=DT*.22;if(near(p,S.muts,8.5))p.fear=1;if(S.bell)p.fear=Math.max(p.fear,.7);
   if(p.fear>.5&&!p.wr){p.wr=1;say(p,pick(TALK.worry),2);ev('worry',p.id)}if(p.fear>=1)scare(p)}
  if(p.b==='run'){if(walk(p,goField(p.g),goal2(p.g),p.i>=T_SICK?1.9:3.1)){if(p.g==='bell'){p.ring=(p.ring||0)+DT;face(p,BELL);p.an='idle';if(p.ring>2.2&&!S.bell){S.bell=S.t;S.wave.at=Math.min(S.wave.at,S.t+34);if(!S.wave.live)S.wave.extra+=1;S.wave.more=Math.max(0,Math.floor((S.people.length-6)/3));ev('bell');p.g='exit'}continue}if(p.g==='exit'){p.gone=1;S.esc++;S.lost++;if(!S.wave.live&&S.wave.n<WAVES.length){S.wave.at=Math.min(S.wave.at,S.t+40);if(S.esc%3===0)S.wave.extra+=1}ev('escape',p.n);continue}p.ins=true;p.b='stay';p.w=30}p.an=p.i>=T_SICK?'sick':'run';continue}
  if(p.b==='walk'){p.an=p.i>=T_SICK?'sick':'walk';if(walk(p,goField(p.g),goal2(p.g),p.i>=T_SICK?.75:1.15)){p.b='stay';p.w=4+rnd()*8;if(p.g==='d'+p.home&&(p.sleep||rnd()<.5)){p.ins=true;p.w=p.sleep?99:5+rnd()*9}}}
  else{p.an='idle';p.w-=DT;if(p.w<=0&&!p.sleep){p.ins=false;p.b='walk';p.g=pick(['well','square','cart','gate','field','wood','square','well','d'+p.home,'d'+p.home,'d'+Math.floor(rnd()*8)])}}
 }S.people=S.people.filter(function(p){return!p.gone})}
function larva(){for(var i=S.larva.length-1;i>=0;i--){var l=S.larva[i],p=S.people.find(function(q){return q.id===l.to});if(!p||p.i>=0||!up(p)){p=near(l,S.people,99,function(q){return q.i<0&&up(q)});if(!p){S.larva.splice(i,1);S.ready++;continue}l.to=p.id}
  l.ft=(l.ft||0)-DT;if(l.ft<=0||!LF[l.id]){LF[l.id]=field([p]);l.ft=.6}walk(l,LF[l.id],p,3.3);move(l);if(d2(l,p)<.55){infect(p,'larva');say(p,'Ow! My foot!',1);delete LF[l.id];S.larva.splice(i,1)}}}
var LF={};
// ---- pukul ----
function hurt(t,dmg,by){t.hp-=dmg;t.hit=.25;var d=d2(t,by)||1,k=(by.v===0?.5:.22);t.px=(t.px||0)+(t.x-by.x)/d*k;t.py=(t.py||0)+(t.y-by.y)/d*k;ev('hit',t.x,t.y,(t.x-by.x)/d,(t.y-by.y)/d,dmg,t.kind||'')}
function muts(){var alive=S.people.filter(function(p){return p.b!=='down'&&p.b!=='turn'&&p.i<T_SICK});for(var i=S.muts.length-1;i>=0;i--){var u=S.muts[i],m=MUT[u.v];if(u.hit>0)u.hit-=DT;if(u.hp<=0){S.dead.push({k:'m'+u.v,x:u.x,y:u.y,a:u.a,t:S.t});ev('die',u.x,u.y,'m');if(u.v===3){ev('burst',u.x,u.y);S.sold.forEach(function(s){if(d2(s,u)<2.4)hurt(s,38,u)})}S.muts.splice(i,1);continue}
  u.cd-=DT;if(!S.wave.live&&u.hp<u.mx)u.hp=Math.min(u.mx,u.hp+DT*5);if(u.at>=0){var o=u.at;u.at+=DT;if(o<.38&&u.at>=.38){var t=u.tg;if(t&&t.hp>0&&d2(t,u)<m.r+.7){hurt(t,m.dmg,u);if(t.home!=null&&t.hp<=0&&t.b!=='down')fall(t,u)}}if(u.at>.75){u.at=-1;u.tg=null}u.an='hit';continue}
  var s=near(u,S.sold,9),p=null;if(!s||d2(s,u)>4)p=near(u,alive,s?4:14,null);var g=s&&(!p||d2(s,u)<d2(p,u))?s:p;u.an='walk';
  if(g){var d=d2(g,u);if(d<m.r&&!(g.ins&&d>1.2)){if(u.cd<=0){if(g.ins){g.ins=false;ev('break',g.home)}u.at=0;u.tg=g;u.cd=1.05;face(u,g)}else{u.an='idle';face(u,g)}}else{walk(u,d>3.2?(g===s?dyn.s:dyn.p):null,g,m.sp*(d<4?1.15:1))}}
  else if(alive.length&&!S.wave.live&&dyn.p)walk(u,dyn.p,null,m.sp*.9);else if(S.wave.live&&S.wave.seen&&alive.length&&dyn.p)walk(u,dyn.p,null,m.sp*.9);
  else{var G={x:GUARD.x+2+((u.id*7)%5)*.9,y:GUARD.y-3.6+((u.id*3)%8)};if(walk(u,d2(u,GUARD)>6?goField('guard'):null,G,m.sp*.7))u.an='idle'}}}
function fall(p,by){p.b='down';p.tt=0;p.say=null;p.up=rnd()<.62&&S.muts.length<INF_MAX;var d=d2(p,by)||1;p.px=(p.x-by.x)/d*.7;p.py=(p.y-by.y)/d*.7;if(p.i<0)S.inf++;p.i=99;ev('fall',p.x,p.y,(p.x-by.x)/d,(p.y-by.y)/d)}
function soldiers(){for(var i=S.sold.length-1;i>=0;i--){var u=S.sold[i],m=SOL[u.kind];if(u.hit>0)u.hit-=DT;if(u.hp<=0){var c=u.kind!=='kn'&&S.muts.length<INF_MAX&&S.muts.length&&rnd()<.36;if(c)S.rise.push({id:S.id++,x:u.x,y:u.y,a:u.a,k:u.kind,v:u.kind==='ar'?2:pick([0,1,2,3]),tt:0});else S.dead.push({k:u.kind,x:u.x,y:u.y,a:u.a,t:S.t});S.flesh+=m.give;ev('die',u.x,u.y,u.kind);ev('flesh',u.x,u.y,m.give);S.sold.splice(i,1);continue}
  if(u.x<58)S.wave.seen=1;u.cd-=DT;if(u.at>=0){var o=u.at;u.at+=DT;if(o<.4&&u.at>=.4){var t=u.tg;if(t&&t.hp>0){if(u.kind==='ar'){ev('arrow',u.x,u.y,t.x,t.y);hurt(t,m.dmg,u)}else if(d2(t,u)<m.r+1.6)hurt(t,m.dmg,u);if(t.home!=null&&t.hp<=0&&t.b!=='down'){t.gone=1}}}if(u.at>.8){u.at=-1;u.tg=null}u.an='hit';continue}
  var g=near(u,S.muts,u.kind==='ar'?9:7),b=g?d2(g,u):99;for(var j=0;j<S.org.length;j++){var q=S.org[j];if(!q)continue;var d=d2(q,u)-.7;if(d<(q.k==='wal'?5:2.4)&&(d<b||q.k==='wal'&&b>1.8)){b=d;g=q}}var hd=d2(HEART,u)-1.9;if(hd<(u.kind==='ar'?7:3)&&hd<b){b=hd;g=S.heart;g.x=HEART.x;g.y=HEART.y}
  u.an='walk';if(g&&b<m.r){if(u.cd<=0){u.at=0;u.tg=g;u.cd=m.cd;face(u,g)}else{u.an='idle';face(u,g)}}else if(g)walk(u,b>3&&g!==S.heart&&!g.k?dyn.m:null,g,m.sp);else{walk(u,goField('heart'),null,m.sp);u.py=(u.py||0)+Math.max(-.03,Math.min(.03,(u.lane-u.y)*.02))}}}
function rise(){for(var i=S.rise.length-1;i>=0;i--){var o=S.rise[i];o.tt+=DT;if(o.tt>=6.4){mutant(o.x,o.y,o.v,o.a);ev('born',o.x,o.y);S.rise.splice(i,1)}}}// 3 detik tergeletak, lalu berubah
function organs(){for(var i=0;i<S.org.length;i++){var o=S.org[i];if(!o)continue;if(o.hit>0)o.hit-=DT;o.grow=Math.min(1,o.grow+DT/2.5);o.f=Math.max(0,o.f-DT);if(o.hp<=0){S.org[i]=null;ev('burst',o.x,o.y);continue}if(o.grow<1)continue;o.t-=DT;if(o.t>0||o.k==='wal')continue;
  if(o.k==='spk'){var n=0;S.sold.forEach(function(s){if(d2(s,o)<2){hurt(s,30,o);n++}});if(n){o.t=1.25;o.f=.4}}else{var s=near(o,S.sold,3.1);if(s){hurt(s,95,o);o.t=2.3;o.f=.5;o.a=Math.atan2(s.y-o.y,s.x-o.x)}}}}
function wave(){var w=S.wave;if(!w.live&&w.n<WAVES.length&&S.t>=w.at){var c=WAVES[w.n],i=0;for(var k in SOL)for(var j=0;j<(c[k]||0)+(k==='sp'?w.extra+(w.more||0):0);j++,i++)S.sold.push({id:S.id++,kind:k,x:W-.6+(k==='ar'?0:-1),y:17.6+(i%6)*.95,a:3.14,lane:17.7+((i*5)%7)*.8,hp:SOL[k].hp,mx:SOL[k].hp,cd:0,at:-1,vx:0,vy:0,rr:.45,w8:i*.12});w.n++;w.live=true;w.seen=0;w.extra=0;ev('wave',w.n,i)}
 if(w.live&&!S.sold.length){w.live=false;w.at=S.t+38;S.heart.hp=Math.min(S.heart.mx,S.heart.hp+90);ev('held',w.n)}}
function step(){if(S.over)return;S.t+=DT;S.nd-=DT;if(S.nd<=0){S.nd=.5;var L=S.people.filter(function(p){return p.b!=='down'&&p.b!=='turn'&&p.i<T_SICK});dyn.p=L.length?field(L):null;dyn.s=S.sold.length?field(S.sold):null;dyn.m=S.muts.length?field(S.muts):null}
 if(S.ready<3){S.rt+=DT;if(S.rt>=20){S.rt=0;S.ready++;ev('ready')}}S.fl=(S.fl||0)+DT*(.05+.012*S.inf);if(S.fl>=1){S.fl--;S.flesh++}S.talk-=DT;if(S.talk<=0){S.talk=2.6+rnd()*2.2;talk()}
 people();larva();muts();soldiers();rise();organs();wave();if(S.out&&S.nest.some(function(n){return n}))S.nest.forEach(function(n,i){if(n)wake(i)});
 var A=S.people.filter(function(p){return!p.ins}).concat(S.muts,S.sold);apart(A);for(var i=0;i<A.length;i++)if(A[i].b!=='turn')move(A[i]);if(S.dead.length>60)S.dead.shift();
 if(S.heart.hp<=0){S.over='lose';ev('over')}else if(!S.people.length&&S.wave.n>=WAVES.length&&!S.sold.length){S.over='win';ev('over')}}
function mood(){if(S.bell||S.people.some(function(p){return p.b==='run'}))return 2;return S.people.some(function(p){return p.fear>.5})?1:0}
function goal(){var left=S.people.length,w=S.wave;if(!S.inf&&!S.larva.length)return'Tap a villager. A larva will crawl to them.';if(!S.inf)return'Wait. The larva is on its way.';if(!S.out){var n=S.people.filter(function(p){return p.i>=0}).length+S.nest.reduce(function(a,b){return a+b},0);return n<6?'Let it spread quietly. '+n+' of 6 infected.':'Strong enough. Tap a sick person to change them now.'}if(left)return'Take the village. '+left+(left===1?' person':' people')+' left.';return'Hold the heart. '+(w.n>=WAVES.length||w.live?'Wave '+w.n:'Wave '+(w.n+1))+' of '+WAVES.length+'.'}
