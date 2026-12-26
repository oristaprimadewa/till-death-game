// ===== Tampilan trial desa. Baca S dari sim.js, gambar di canvas 2D. =====
{const $=i=>document.getElementById(i),cv=$('cv'),g=cv.getContext('2d'),KY=.766,BIG=1.25,IM={},G0=30;let VW=0,VH=0,DP=1,cam={x:38,y:20,z:24},want=null,spd=1,pause=true,started=false,acc=0,last=0,tm=0,shake=0,slow=0,firstTurn=0,sel=-1,msgT=0;
const sn=i=>{const s=Math.sin(i*127.1+11.7)*43758.5453;return s-Math.floor(s)},R=Math.random;
const X=x=>(x-cam.x)*cam.z+VW/2,Y=y=>(y-cam.y)*cam.z*KY+VH/2;
const FACE=[[2,0],[1,0],[0,0],[1,1],[2,1],[3,1],[4,0],[3,0]];
// ---- tanah, darah nempel permanen di sini ----
const land=document.createElement('canvas'),lg=land.getContext('2d'),light=document.createElement('canvas'),li=light.getContext('2d');
const ROAD=[[8,20],[16,20.2],[26,20],[34,20.6],[42,20.4],[52,19.7],[64,20]];
function ground(){land.width=W*G0;land.height=H*G0*KY;const w=land.width,h=land.height;lg.fillStyle='#4b4a38';lg.fillRect(0,0,w,h);
 for(let i=0;i<5200;i++){const r=4+sn(i+.7)*34;lg.fillStyle=['#3c3f2e','#5a5640','#454733','#53482f','#39402f'][i%5]+(r>22?'40':'66');lg.beginPath();lg.ellipse(sn(i)*w,sn(i+.3)*h,r*1.5,r*.8,sn(i+.9)*3,0,7);lg.fill()}
 const path=(P,wd,c)=>{lg.strokeStyle=c;lg.lineWidth=wd;lg.lineCap=lg.lineJoin='round';lg.beginPath();P.forEach((p,i)=>lg[i?'lineTo':'moveTo'](p[0]*G0,p[1]*G0*KY));lg.stroke()};
 const P=[ROAD,...GO.doors.map((d,i)=>[[d.x,d.y],[d.x+(d.y>20?1:-1),(d.y+20.3)/2],[d.x+(d.x>40?-2:2),20.3]]),[[34,35],[35,28],[37,21]]];P.forEach((p,i)=>path(p,i?46:112,'#5f4f3a55'));P.forEach((p,i)=>path(p,i?32:86,'#6d5a42aa'));P.forEach((p,i)=>path(p,i?14:46,'#7b674c77'));lg.fillStyle='#6d5a42bb';lg.beginPath();lg.ellipse(39*G0,20.4*G0*KY,190,86,0,0,7);lg.fill();
 for(let i=0;i<900;i++){const k=Math.floor(sn(i*3)*P.length),p=P[k],q=Math.floor(sn(i)*(p.length-1)),t=sn(i+.5),x=(p[q][0]*(1-t)+p[q+1][0]*t+(sn(i+.2)-.5)*2.4)*G0,y=(p[q][1]*(1-t)+p[q+1][1]*t+(sn(i+.8)-.5)*2.2)*G0*KY;lg.fillStyle=i%2?'#40331f77':'#8a785a55';lg.beginPath();lg.ellipse(x,y,2+sn(i)*7,1+sn(i)*3,0,0,7);lg.fill()}
 for(let i=0;i<1500;i++){const x=sn(i+.13)*w,y=sn(i+.57)*h;if(Math.abs(y/G0/KY-20)<2)continue;lg.strokeStyle=i%3?'#6b704c88':'#2b301f99';lg.lineWidth=1.3;lg.beginPath();for(let k=-1;k<2;k++){lg.moveTo(x+k*2,y);lg.lineTo(x+k*4,y-5-sn(i+k)*5)}lg.stroke()}
 // ladang
 lg.save();lg.translate(34*G0,36.3*G0*KY);for(let i=-4;i<5;i++){lg.fillStyle='#33281a';lg.fillRect(-150,i*11-2,300,6);for(let k=0;k<26;k++){lg.fillStyle=k%3?'#6d6a35':'#8a7a3c';lg.fillRect(-148+k*11.6+sn(k+i)*4,i*11-7,3,7)}}lg.restore();
 creep(HEART.x,HEART.y,5.6,34)}
function creep(x,y,r,n){const u=G0,px=x*u,py=y*u*KY;for(let i=0;i<n;i++){const a=R()*6.28,d=Math.sqrt(R())*r*.75*u;lg.fillStyle=['#2c0d0e99','#3f141288','#1d0a0c99'][i%3];lg.beginPath();lg.ellipse(px+Math.cos(a)*d,py+Math.sin(a)*d*KY,(.3+R()*.9)*u,(.2+R()*.5)*u,R()*3,0,7);lg.fill()}
 for(let i=0;i<n*.7;i++){let a=R()*6.28,qx=px,qy=py;const L=r*(.6+R()*.8)*u;lg.lineCap='round';for(let k=0;k<7;k++){const nx=qx+Math.cos(a)*L/7,ny=qy+Math.sin(a)*L/7*KY;lg.strokeStyle='#5b1c1acc';lg.lineWidth=6-k*.75;lg.beginPath();lg.moveTo(qx,qy);lg.lineTo(nx,ny);lg.stroke();lg.strokeStyle='#a8473a55';lg.lineWidth=1.4;lg.stroke();qx=nx;qy=ny;a+=(R()-.5)*1.1}}}
const HL={};function halo(c){if(HL[c])return HL[c];const h=document.createElement('canvas');h.width=h.height=64;const q=h.getContext('2d'),G=q.createRadialGradient(32,32,0,32,32,32);for(let i=0;i<=8;i++){const t=i/8;G.addColorStop(t,c+Math.round(255*(1-t)*(1-t)*(1+t*.6)).toString(16).padStart(2,'0'))}q.fillStyle=G;q.fillRect(0,0,64,64);return HL[c]=h}
function blood(x,y,r,dx=0,dy=0){const u=G0,E=(X0,Y0,q,c,k=.62)=>{lg.fillStyle=c;lg.beginPath();lg.ellipse(X0*u,Y0*u*KY,q*u,q*u*k,R()*3,0,7);lg.fill()};
 for(let i=0;i<9;i++){const a=R()*6.28,d=R()*r*.55;E(x+Math.cos(a)*d+dx*i*.08*r,y+Math.sin(a)*d+dy*i*.08*r,(R()*.22+.1)*r,i%2?'#2f0607b8':'#470b0ab8',.5+R()*.3)}
 for(let i=0;i<16;i++){const a=dx||dy?Math.atan2(dy,dx)+(R()-.5)*1.3:R()*6.28,d=r*(.5+R()*1.3);E(x+Math.cos(a)*d,y+Math.sin(a)*d,(R()**2*.09+.015)*(r+.4),'#430909c0')}}
// ---- sprite ----
function spr(c,n,a,i,ang,x,y,z=1,al=1){const A=ATLAS[n],q=A.an[a],o=((Math.round(ang/(Math.PI/4))%8)+8)%8,[d,f]=FACE[o],k=A.cm*cam.z*BIG*z,s=A.cell;if(al<1)c.globalAlpha=al;if(f){c.save();c.translate(x,0);c.scale(-1,1);c.drawImage(IM[n],d*s,(q[0]+i%q[1])*s,s,s,-k/2,y-k*A.ay,k,k);c.restore()}else c.drawImage(IM[n],d*s,(q[0]+i%q[1])*s,s,s,x-k/2,y-k*A.ay,k,k);if(al<1)c.globalAlpha=1}
function prop(n,x,y,i=0,z=1){const A=ATLAS[n],k=A.cm*cam.z*z,s=A.cell;g.drawImage(IM[n],i*s,0,s,s,X(x)-k/2,Y(y)-k*A.ay,k,k)}
function stamp(o){const A=ATLAS[o.k];if(!A)return;const q=A.an.lie,oo=((Math.round(o.a/(Math.PI/4))%8)+8)%8,[d,f]=FACE[oo],k=A.cm*G0*BIG,s=A.cell;blood(o.x,o.y,.75);lg.save();lg.translate(o.x*G0,o.y*G0*KY);if(f)lg.scale(-1,1);lg.globalAlpha=.92;lg.drawImage(IM[o.k],d*s,q[0]*s,s,s,-k/2,-k*A.ay,k,k);lg.restore()}
const shadow=(x,y,r)=>{g.fillStyle='#0006';g.beginPath();g.ellipse(X(x),Y(y),r*cam.z,r*cam.z*.5,0,0,7);g.fill()};
// ---- percikan ----
const P=[],AR=[],RING=[];const spurt=(x,y,h,dx,dy,n,pw=1,c)=>{for(let i=0;i<n&&P.length<420;i++){const a=R()*6.28,s=R()*2.2*pw;P.push({x,y,h:h+R()*.4,vx:dx*(1+R()*4)*pw+Math.cos(a)*s,vy:dy*(1+R()*4)*pw+Math.sin(a)*s,vh:1+R()*4*pw,r:.03+R()*.06,c:c||(i%3?'#7d1512':'#a8241c'),t:0,b:!c})}};
function parts(dt){if(P.length>420)P.length=420;for(let i=P.length-1;i>=0;i--){const p=P[i];p.t+=dt;p.vh-=11*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.h+=p.vh*dt;if(p.h<=0){if(p.b&&R()<.5){lg.fillStyle='#4a0b0aaa';lg.beginPath();lg.ellipse(p.x*G0,p.y*G0*KY,p.r*G0*1.6,p.r*G0,0,0,7);lg.fill()}P.splice(i,1);continue}const z=Math.max(1.5,p.r*2*cam.z);g.fillStyle=p.c;g.fillRect(X(p.x)-z/2,Y(p.y)-p.h*cam.z*.64-z/2,z,z)}
 g.strokeStyle='#d9c9a0';g.lineWidth=Math.max(1,cam.z*.05);for(let i=AR.length-1;i>=0;i--){const a=AR[i];a.t+=dt*4;if(a.t>1){AR.splice(i,1);continue}const q=t=>[X(a.x+(a.X-a.x)*t),Y(a.y+(a.Y-a.y)*t)-(1+Math.sin(t*3.14)*.9)*cam.z*.8],u=q(a.t),v=q(Math.max(0,a.t-.12));g.beginPath();g.moveTo(...v);g.lineTo(...u);g.stroke()}
 for(let i=RING.length-1;i>=0;i--){const r=RING[i];r.t+=dt/r.d;if(r.t>1){RING.splice(i,1);continue}g.strokeStyle=r.c;g.globalAlpha=1-r.t;g.lineWidth=2.5;g.beginPath();g.ellipse(X(r.x),Y(r.y)-(r.h||0)*cam.z*.64,r.r*r.t*cam.z,r.r*r.t*cam.z*KY,0,0,7);g.stroke();g.globalAlpha=1}}
const note=(t,d=2.4)=>{if(!t)return;$('msg').textContent=t;$('msg').style.opacity=1;msgT=d};
const pan=(x,y,z)=>{want={x,y,z:z||cam.z,t:0}};
function events(){for(const e of S.ev.splice(0)){const [k,a,b,c,d,f,h]=e;
 if(k==='inf'){const p=S.people.find(q=>q.id===a);if(p){RING.push({x:p.x,y:p.y,r:1.6,d:.8,t:0,c:'#59dcff'});if(S.inf===1)note(p.n+' is infected. It takes time.',4)}}
 else if(k==='turn'){const p=S.people.find(q=>q.id===a);if(p&&!firstTurn){firstTurn=1;slow=3.4;pan(p.x,p.y,Math.max(cam.z,Math.min(VW,VH*1.7)/20))}}
 else if(k==='born'){spurt(a,b,.8,0,0,46,1.3);blood(a,b,1.2);shake=.35;RING.push({x:a,y:b,r:3,d:.5,t:0,c:'#c14b3e'})}
 else if(k==='hit'){spurt(a,b,.9,c,d,h==='kn'?5:10,.8,h==='kn'&&R()<.6?'#d8dde0':0);if(R()<.35)blood(a+c*.6,b+d*.6,.35,c,d)}
 else if(k==='fall'){spurt(a,b,.9,c,d,34,1.2);blood(a+c*.5,b+d*.5,.9,c,d);shake=Math.max(shake,.18)}
 else if(k==='die'){spurt(a,b,.8,0,0,26,1.1);blood(a,b,.9)}
 else if(k==='burst'){spurt(a,b,.6,0,0,70,1.7);blood(a,b,1.9);shake=.4}
 else if(k==='arrow')AR.push({x:a,y:b,X:c,Y:d,t:0});
 else if(k==='flesh')FL.push({x:a,y:b,n:'+'+c+' Flesh',t:0});
 else if(k==='bell'){note('The bell rings. Soldiers are coming fast.',4);shake=.3}
 else if(k==='escape')note(a+' escaped to the castle.',3.5);
 else if(k==='wave'){note('Wave '+a+'. '+b+' soldiers on the east road.',4)}
 else if(k==='held')note(a<WAVES.length?'Wave '+a+' is dead. Grow your base.':'The last wave is dead.',4);
 else if(k==='quiet'){note('Someone changed inside a house. Nobody saw it.',4);creep(GO.doors[a].x,GO.doors[a].y-.6,1.5,9)}
 else if(k==='open'||k==='break'){const q=GO.doors[a];spurt(q.x,q.y,.8,0,1,24,1,'#6a4a2c');shake=.3}
 else if(k==='grow'){creep(SITE[a][0],SITE[a][1],2,14);spurt(SITE[a][0],SITE[a][1],.2,0,0,24,.8)}
 else if(k==='mend'){RING.push({x:SITE[a][0],y:SITE[a][1],r:2.2,d:.6,t:0,c:'#ff9a86'})}
 else if(k==='over')end()}
 while(S.dead.length)stamp(S.dead.shift())}
const FL=[];
// ---- satu gambar penuh ----
function draw(dt){const k=acc/DT,L=(u)=>{u._x=u.ox==null?u.x:u.ox+(u.x-u.ox)*k;u._y=u.oy==null?u.y:u.oy+(u.y-u.oy)*k;const d=Math.hypot(u.x-(u.ox??u.x),u.y-(u.oy??u.y))*dt/DT*spd*(slow>0?.35:1);u.wd=(u.wd||0)+d;return u};
 g.setTransform(DP,0,0,DP,0,0);g.fillStyle='#0b0d10';g.fillRect(0,0,VW,VH);const sx=shake>0?(R()-.5)*shake*16:0,sy=shake>0?(R()-.5)*shake*12:0;g.translate(sx,sy);
 g.drawImage(land,X(0),Y(0),W*cam.z,H*cam.z*KY);
 const D=[];const see=(x,y,m=4)=>{const a=X(x),b=Y(y),q=m*cam.z;return a>-q&&a<VW+q&&b>-q&&b<VH+q*1.3},add=(y,f)=>D.push([y,f]);
 HOUSE.forEach((h,i)=>see(h[0],h[1],6)&&add(h[1]+1.5,()=>{prop('h'+h[2],h[0],h[1]+1.2,0,1.12);if(S.nest[i]){prop('pod',GO.doors[i].x-.9,GO.doors[i].y-.1);tag(GO.doors[i].x,GO.doors[i].y,2.9,S.nest[i]+' inside','#59dcff')}}));
 TREE.forEach(t=>see(t[0],t[1],5)&&add(t[1],()=>prop(t[2]>2?'rock':'t'+t[2],t[0],t[1],0,1.15)));FENCE.forEach(f=>add(f[1],()=>prop('fence',f[0],f[1])));CART.forEach(f=>add(f[1]+.4,()=>prop('cart',f[0],f[1]+.3)));
 add(BELL.y+1,()=>{const r=S.bell&&S.t-S.bell<9?Math.sin(tm*14)*.05:0;g.save();g.translate(X(BELL.x),Y(BELL.y+.8));g.rotate(r);g.translate(-X(BELL.x),-Y(BELL.y+.8));prop('bell',BELL.x,BELL.y+.8);g.restore();if(S.bell&&S.t-S.bell<9&&R()<.12)RING.push({x:BELL.x,y:BELL.y+.8,h:3.9,r:7,d:1.1,t:0,c:'#ffcf6a'})});add(WELL.y+.7,()=>prop('well',WELL.x,WELL.y+.5));
 add(HEART.y+.9,()=>{prop('heart',HEART.x,HEART.y+.6,[0,1,2,3][Math.floor(tm*5)%4],1.15);if(S.out&&S.flesh>=BIRTH)tag(HEART.x,HEART.y,4.4,'Tap: new creature, '+BIRTH+' Flesh','#ff9a86');if(S.heart.hp<S.heart.mx)bar(HEART.x,HEART.y,3.9,2.6,S.heart.hp/S.heart.mx,'#e0523f')});
 SITE.forEach((s,i)=>{const o=S.org[i];if(o){add(o.y+(o.k==='wal'?.9:.2),()=>{const f=o.k==='spk'?(o.f>0?1:o.grow<1?0:2):o.k==='mou'?(o.f>.25?1:o.f>0?2:0):0,z=.35+.65*o.grow;prop(o.k,o.x+(o.hit>0?(R()-.5)*.1:0),o.y+.3,f,1.2*z);if(o.hp<o.mx)bar(o.x,o.y,2.3,1.6,o.hp/o.mx,'#e0523f')})}else add(s[1]-9,()=>{const c=S.flesh>=5,p=.5+.5*Math.sin(tm*3+i);g.strokeStyle=c?'#ff9a86':'#8a5a52';g.globalAlpha=c?.55+.4*p:.35;g.lineWidth=2;g.setLineDash([6,5]);g.beginPath();g.ellipse(X(s[0]),Y(s[1]),1.05*cam.z,.8*cam.z,0,0,7);g.stroke();g.setLineDash([]);if(cam.z>14){g.beginPath();g.moveTo(X(s[0])-6,Y(s[1]));g.lineTo(X(s[0])+6,Y(s[1]));g.moveTo(X(s[0]),Y(s[1])-6);g.lineTo(X(s[0]),Y(s[1])+6);g.stroke()}g.globalAlpha=1})});
 // api unggun di tengah desa
 add(22.2,()=>{const x=X(38),y=Y(22);g.fillStyle='#2a1c12';for(let i=-1;i<2;i++){g.save();g.translate(x,y);g.rotate(i*.7);g.fillRect(-.6*cam.z,-.07*cam.z,1.2*cam.z,.16*cam.z);g.restore()}for(let i=0;i<9;i++){const t=(tm*1.3+i*.37)%1,r=(1-t)*.34*cam.z;g.fillStyle=['#ffdf8a','#ff9a3c','#e2571e'][Math.min(2,t*3|0)];g.globalAlpha=1-t*.7;g.beginPath();g.ellipse(x+Math.sin(i*2.4+tm*5)*.2*cam.z*(1-t),y-t*1.5*cam.z,r*.7,r,0,0,7);g.fill()}g.globalAlpha=1});
 const lit=[];for(const p of S.people){L(p);if(p.ins)continue;add(p._y,()=>{shadow(p._x,p._y,.42);const x=X(p._x),y=Y(p._y);
  if(p.b==='turn'){const i=Math.min(7,p.tt/p.dur*8|0);if(i!==p.ti){p.ti=i;spurt(p._x,p._y,.7,0,0,i>1?18:5,.9);if(i>2)blood(p._x,p._y,.5);shake=Math.max(shake,.08)}spr(g,'m'+p.v,'turn',i,p.a,x+(R()-.5)*.08*cam.z,y+(R()-.5)*.04*cam.z)}
  else if(p.b==='down')spr(g,'v'+p.v,'lie',0,p.a,x+(p.up&&p.tt>2?(R()-.5)*.1*cam.z:0),y);
  else spr(g,'v'+p.v,p.an,p.an==='idle'?0:p.wd*(p.an==='run'?3:p.an==='sick'?5:4)|0,p.a,x,y)});if(p.b==='turn')lit.push([p._x,p._y,3,'#2f8fb0',.8]);else if((p.v===0||p.v===2)&&p.an!=='run'&&p.i<T_SICK&&p.b!=='down')lit.push([p._x+Math.cos(p.a)*.4,p._y,3,'#c98a3c',.75]);if(p.i>=T_SICK)lit.push([p._x,p._y,1.1,'#2a7f9a',.6])}
 for(const u of S.muts){L(u);add(u._y,()=>{shadow(u._x,u._y,.75);spr(g,'m'+u.v,u.an==='hit'?'hit':'walk',u.an==='hit'?Math.min(3,u.at/.19|0):u.wd*2.6|0,u.a,X(u._x)+(u.hit>0?(R()-.5)*3:0),Y(u._y));if(u.hp<u.mx*.98)bar(u._x,u._y,2.5,1,u.hp/u.mx,'#59dcff')});lit.push([u._x,u._y,2.1,'#7a2f2a',.75])}
 for(const u of S.sold){L(u);add(u._y,()=>{shadow(u._x,u._y,.5);spr(g,u.kind,u.an==='hit'?'hit':'walk',u.an==='hit'?Math.min(3,Math.max(0,u.at)/.2|0):u.wd*3.2|0,u.a,X(u._x)+(u.hit>0?(R()-.5)*3:0),Y(u._y));if(u.hp<u.mx)bar(u._x,u._y,2.4,1,u.hp/u.mx,'#e0523f')});lit.push([u._x,u._y,2.8,'#b9803e',.62])}
 for(const o of S.rise)add(o.y,()=>{if(o.tt<3)spr(g,o.k,'lie',0,o.a,X(o.x),Y(o.y));else{const i=Math.min(7,(o.tt-3)/3.4*8|0);if(i!==o.ti){o.ti=i;spurt(o.x,o.y,.6,0,0,12,.8)}spr(g,'m'+o.v,'turn',i,o.a,X(o.x)+(R()-.5)*2,Y(o.y))}});
 for(const l of S.larva){L(l);add(l._y,()=>spr(g,'la','walk',l.wd*3|0,l.a,X(l._x),Y(l._y)));lit.push([l._x,l._y,1.6,'#3aa9c9',.8])}
 D.sort((a,b)=>a[0]-b[0]);for(const d of D)d[1]();parts(dt);
 // malam: peta cahaya kecil dikalikan ke gambar
 const q=4,lw=Math.ceil(VW/q),lh=Math.ceil(VH/q);if(light.width!==lw||light.height!==lh){light.width=lw;light.height=lh}li.globalCompositeOperation='source-over';li.fillStyle='#4a587a';li.fillRect(0,0,lw,lh);li.globalCompositeOperation='lighter';
 const glow=(x,y,r,c,a)=>{const px=X(x)/q,py=(Y(y)-.5*cam.z)/q,pr=r*cam.z/q;if(px<-pr||px>lw+pr||py<-pr||py>lh+pr)return;li.globalAlpha=a;li.drawImage(halo(c),px-pr,py-pr,pr*2,pr*2);li.globalAlpha=1};
 HOUSE.forEach((h,i)=>glow(GO.doors[i].x,GO.doors[i].y,4.6,S.nest[i]?'#4d7f8c':'#d9913f',.8));glow(38,21.8,8.5+Math.sin(tm*9)*.25,'#f09a45',.95);glow(BELL.x+1,BELL.y+1.4,3.6,'#d9913f',.7);glow(HEART.x,HEART.y,9+Math.sin(tm*3)*.5,'#8a3f3a',.95);glow(HEART.x,HEART.y,4,'#2f8fb0',.6);SITE.forEach((s,i)=>S.org[i]&&glow(s[0],s[1],3.2,'#8a3f3a',.8));lit.forEach(a=>glow(...a));
 g.globalCompositeOperation='multiply';g.drawImage(light,0,0,lw,lh,0,0,lw*q,lh*q);g.globalCompositeOperation='source-over';
 // tanda dan omongan, di atas gelapnya malam
 let hint=null;if(!S.inf&&!S.larva.length&&started){let m=1e9;for(const p of S.people)if(!p.ins){const d=Math.hypot(X(p._x)-VW/2,Y(p._y)-VH/2)+(hintId===p.id?-160:0);if(d<m){m=d;hint=p}}hintId=hint?hint.id:0}
 if(hint){const r=1+.15*Math.sin(tm*5);g.strokeStyle='#7fe6ff';g.lineWidth=2.5;g.beginPath();g.ellipse(X(hint._x),Y(hint._y),r*cam.z,r*.6*cam.z,0,0,7);g.stroke()}
 for(const p of S.people){if(p.ins||p.b==='down'||p.b==='turn')continue;const x=X(p._x),y=Y(p._y)-2.25*cam.z*BIG*.72;if(p.i>=0){const f=Math.min(1,p.i/T_TURN);g.strokeStyle='#0a1a20cc';g.lineWidth=5;g.beginPath();g.arc(x,y,6,0,7);g.stroke();g.strokeStyle='#59dcff';g.lineWidth=3;g.beginPath();g.arc(x,y,6,-1.57,-1.57+6.28*f);g.stroke()}
  if(p.b==='run'&&p.g!=='d'+p.home)icon(p._x,y-(p.i>=0?16:0),'!',p.g==='bell'?'#ff5a45':'#ffb14a');else if(p.fear>.5&&p.i<T_SICK&&p.b!=='run')icon(p._x,y-(p.i>=0?16:0),'?','#ffd45e')}
 bubbles();for(let i=FL.length-1;i>=0;i--){const f=FL[i];f.t+=dt;if(f.t>1.6){FL.splice(i,1);continue}g.globalAlpha=Math.min(1,(1.6-f.t)*2);text(f.n,X(f.x),Y(f.y)-(1+f.t)*cam.z,'#ffab98',14);g.globalAlpha=1}
 // panah pinggir layar: pelari ke lonceng dan prajurit
 const r=S.people.find(p=>p.b==='run'&&p.g==='bell');if(r)edge(r._x,r._y,'#ff5a45');if(S.sold.length)edge(S.sold[0]._x,S.sold[0]._y,'#ffb14a');
 g.fillStyle='#0000';}
let hintId=0;
function text(t,x,y,c,s=14,al='center'){g.font='600 '+s+'px "Chakra Petch",sans-serif';g.textAlign=al;g.textBaseline='middle';g.lineWidth=4;g.strokeStyle='#07090dcc';g.lineJoin='round';g.strokeText(t,x,y);g.fillStyle=c;g.fillText(t,x,y)}
const tag=(x,y,h,t,c)=>text(t,X(x),Y(y)-h*cam.z*.8,c,14),icon=(x,y,t,c)=>text(t,X(x),y-2,c,24);
function bar(x,y,h,w,f,c){const a=X(x)-w*cam.z/2,b=Y(y)-h*cam.z*.8;g.fillStyle='#07090dcc';g.fillRect(a-1,b-1,w*cam.z+2,5);g.fillStyle=c;g.fillRect(a,b,w*cam.z*Math.max(0,f),3)}
function edge(wx,wy,c){const x=X(wx),y=Y(wy);if(x>0&&x<VW&&y>60&&y<VH-50)return;const a=Math.atan2(y-VH/2,x-VW/2),px=Math.max(26,Math.min(VW-26,x)),py=Math.max(118,Math.min(VH-78,y));g.save();g.translate(px,py);g.rotate(a);g.fillStyle=c;g.beginPath();g.moveTo(16,0);g.lineTo(-8,-11);g.lineTo(-3,0);g.lineTo(-8,11);g.fill();g.restore()}
function bubbles(){const B=S.people.filter(p=>p.say&&!p.ins&&X(p._x)>-20&&X(p._x)<VW+20&&Y(p._y)>40&&Y(p._y)<VH).sort((a,b)=>b.say.k-a.say.k||b.say.u-a.say.u).slice(0,4),O=[];g.font='600 14px "Chakra Petch",sans-serif';for(const p of B){const w=g.measureText(p.say.t).width+18,h=26,ax=X(p._x),ay=Y(p._y)-2.75*cam.z*BIG*.72-(p.i>=0||p.fear>.5?14:0);let x=Math.max(6,Math.min(VW-w-6,ax-w/2)),y=Math.max(100,ay-h);for(const o of O)if(x<o[0]+o[2]+4&&x+w+4>o[0]&&y<o[1]+h+4&&y+h+4>o[1])y=o[1]-h-5;O.push([x,y,w]);const c=p.say.k>2?'#ff6a52':p.say.k>1?'#ffd45e':p.say.k?'#59dcff':'#8d8676';g.globalAlpha=Math.min(1,(p.say.u-S.t)*3);g.fillStyle='#0c0e13ee';g.strokeStyle=c;g.lineWidth=1.5;g.beginPath();g.rect(x,y,w,h);g.fill();g.stroke();g.beginPath();g.moveTo(Math.max(x+8,Math.min(x+w-8,ax))-5,y+h);g.lineTo(ax,y+h+8);g.lineTo(Math.max(x+8,Math.min(x+w-8,ax))+5,y+h);g.fill();g.fillStyle='#f2ece0';g.textAlign='left';g.textBaseline='middle';g.fillText(p.say.t,x+9,y+h/2+1);g.globalAlpha=1}}
// ---- papan info ----
const set=(i,h)=>{const e=$(i);if(e._h!==h){e._h=h;e.innerHTML=h}};
function hud(){set('goal',goal());const w=S.wave,s=Math.max(0,Math.ceil(w.at-S.t));set('la','Larvae <b>'+S.ready+'</b>');set('fl','Flesh <b>'+S.flesh+'</b>');const m=mood();set('mo',S.people.length?'Village: '+['calm','worried','in panic'][m]:'Village: empty');set('wave',w.live?S.sold.length+' soldiers left':w.n>=WAVES.length?'':(S.bell||w.n||s<60?'Soldiers in '+s+'s':''));if(sel>=0&&(S.org[sel]||S.over))shut();if(sel>=0)$('sheet').querySelectorAll('[data-k]').forEach(b=>b.disabled=S.flesh<ORG[b.dataset.k].cost)}
function open(i){sel=i;$('sheet').innerHTML=Object.keys(ORG).map(k=>`<button data-k="${k}"><b>${ORG[k].n} <i>${ORG[k].cost} Flesh</i></b><span>${ORG[k].txt}</span></button>`).join('')+'<button class="x" aria-label="Close">X</button>';$('sheet').className='on';hud()}
const shut=()=>{sel=-1;$('sheet').className=''};
$('sheet').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.k){const t=build(sel,b.dataset.k);note(t);if(S.org[sel])shut()}else shut()};
function end(){const w=S.over==='win';$('over').style.display='flex';$('bar').hidden=true;document.querySelector('#over h1').textContent=w?'The village is yours':'The heart is dead';const m=Math.floor(S.t/60),s=String(Math.floor(S.t%60)).padStart(2,'0');$('ot').textContent=(w?'':(S.bell?'The bell brought them early. ':S.wave.n?'You needed more creatures and more organs. ':''))+S.inf+' people infected, '+S.esc+' escaped, wave '+S.wave.n+' of '+WAVES.length+'. Time '+m+':'+s+'.';$('go').textContent='Play again';$('go').hidden=false;started=false}
// ---- jari ----
const PT=new Map();let mv=0,pin=0,fx=0,fy=0;const keep=()=>{const lo=Math.max(VW/W,VH/(H*KY))*1.0;cam.z=Math.max(Math.max(9,lo),Math.min(64,cam.z));const a=VW/2/cam.z,b=VH/2/cam.z/KY;cam.x=a*2>=W?W/2:Math.max(a,Math.min(W-a,cam.x));cam.y=b*2>=H?H/2:Math.max(b,Math.min(H-b,cam.y))};
function zoom(f,x,y){const wx=(x-VW/2)/cam.z+cam.x,wy=(y-VH/2)/cam.z/KY+cam.y;cam.z*=f;keep();cam.x=wx-(x-VW/2)/cam.z;cam.y=wy-(y-VH/2)/cam.z/KY;keep()}
cv.addEventListener('pointerdown',e=>{try{cv.setPointerCapture(e.pointerId)}catch(_){}PT.set(e.pointerId,[e.clientX,e.clientY]);if(PT.size===1)mv=0;else mv=99;pin=0;want=null});
cv.addEventListener('pointermove',e=>{const p=PT.get(e.pointerId);if(!p)return;const dx=e.clientX-p[0],dy=e.clientY-p[1];if(PT.size===1){mv+=Math.hypot(dx,dy);if(mv>9){cam.x-=dx/cam.z;cam.y-=dy/cam.z/KY;keep()}}p[0]=e.clientX;p[1]=e.clientY;if(PT.size===2){const [a,b]=[...PT.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]),x=(a[0]+b[0])/2,y=(a[1]+b[1])/2;if(pin){zoom(d/pin,x,y);cam.x-=(x-fx)/cam.z;cam.y-=(y-fy)/cam.z/KY;keep()}pin=d;fx=x;fy=y}});
const lift=e=>{if(PT.delete(e.pointerId)&&e.type==='pointerup'&&!PT.size&&mv<10&&started&&!S.over)tap(e.clientX,e.clientY);pin=0};cv.addEventListener('pointerup',lift);cv.addEventListener('pointercancel',lift);cv.addEventListener('wheel',e=>{e.preventDefault();zoom(Math.exp(-e.deltaY*.0015),e.clientX,e.clientY)},{passive:false});
function tap(x,y){let b=null,m=Math.max(30,cam.z*1.1);for(const p of S.people){if(p.ins)continue;const d=Math.hypot(X(p.x)-x,Y(p.y)-.8*cam.z-y);if(d<m){m=d;b=p}}if(b){shut();note(tapPerson(b.id));return}
 if(Math.hypot(X(HEART.x)-x,Y(HEART.y)-.9*cam.z-y)<Math.max(34,cam.z*2.1)){shut();note(birth());return}
 for(let i=0;i<SITE.length;i++)if(Math.hypot(X(SITE[i][0])-x,Y(SITE[i][1])-(S.org[i]?.8*cam.z:0)-y)<Math.max(28,cam.z*1.3)){if(S.org[i]){shut();note(mend(i))}else open(i);return}
 for(let i=0;i<HOUSE.length;i++)if(Math.abs(X(HOUSE[i][0])-x)<2.6*cam.z&&Math.abs(Y(HOUSE[i][1])-.9*cam.z-y)<2.5*cam.z){note(tapHouse(i));return}shut()}
$('bv').onclick=()=>pan(39,20);$('bb').onclick=()=>pan(15,20);$('bs').onclick=()=>{spd=spd===1?2:1;$('bs').textContent=spd+'x'};$('bp').onclick=()=>{pause=!pause;$('bp').textContent=pause?'Play':'Pause'};
function size(){VW=innerWidth;VH=innerHeight;DP=Math.min(2,devicePixelRatio||1);cv.width=VW*DP;cv.height=VH*DP;keep()}addEventListener('resize',size);
function start(){reset();ground();P.length=AR.length=RING.length=FL.length=0;firstTurn=0;acc=0;cam={x:39,y:20.5,z:Math.max(VW/46,Math.min(VH/21/KY,VW/21))};keep();started=true;pause=false;$('bp').textContent='Pause';$('over').style.display='none';shut()}
$('go').onclick=start;document.addEventListener('visibilitychange',()=>{if(document.hidden&&started&&!pause){pause=true;$('bp').textContent='Play'}});
function frame(n){const dt=Math.min(.1,(n-last)/1000||0);last=n;tick(dt);requestAnimationFrame(frame)}
function tick(dt,buta){if(!S)return;const run=started&&!pause;if(run){tm+=dt;slow=Math.max(0,slow-dt);acc+=dt*spd*(slow>0?.35:1);let c=0;while(acc>=DT&&c++<10){for(const u of S.people)u.ox=u.x,u.oy=u.y;for(const u of S.muts)u.ox=u.x,u.oy=u.y;for(const u of S.sold)u.ox=u.x,u.oy=u.y;for(const u of S.larva)u.ox=u.x,u.oy=u.y;step();acc-=DT;events()}if(c>10)acc=0}
 shake=Math.max(0,shake-dt);if(msgT>0&&(msgT-=dt)<=0)$('msg').style.opacity=0;if(want){const f=1-Math.exp(-dt*5);cam.x+=(want.x-cam.x)*f;cam.y+=(want.y-cam.y)*f;cam.z+=(want.z-cam.z)*f;keep();want.t+=dt;if(want.t>1.2)want=null}if(!buta)draw(run?dt:0);hud()}
(async()=>{reset();size();const N=Object.keys(ATLAS);let d=0;try{await Promise.all(N.map(n=>new Promise((a,b)=>{const i=new Image();i.onload=()=>{IM[n]=i;$('bar').firstChild.style.width=100*++d/N.length+'%';a()};i.onerror=()=>b(n);i.src='img/'+n+'.webp?'+(window.V||'')})))}catch(e){$('ot').textContent='A picture did not load. Check your internet and reload the page.';return}
 ground();cam.z=VW/36;keep();$('ot').textContent='One village. Sixteen people. Make them sick, one by one, and do not let anyone ring the bell.';$('bar').hidden=true;$('go').hidden=false;requestAnimationFrame(frame)})();
window.DBG={tick,cam:()=>cam,X,Y,start,hud,tap,set:(o)=>{if(o.cam)Object.assign(cam,o.cam);if(o.pause!=null)pause=o.pause;if(o.slow!=null)slow=o.slow;keep()}}}
