var URATMAP=(()=>{
const W={air:[.10,.50,1.15],grub:[.95,.78,.45],dna:[.10,1.05,.62],brain:[1.0,.42,.85],blood:[1.25,.12,.12],seed:[1.15,.85,.20],fire:[1.3,.48,.05],venom:[.72,.16,1.2],mist:[1.1,.35,.9]};
let MG=null,V={},tc=-9;const N_=2.6;
const TB={heart:2.4,root:1,hatchery:1.5,slot:2.2,womb:1.7},maju_=(v,t)=>Math.max(0,Math.min(1,(t-v.t0)/(.5+v.l*.09))),pudar=(v,t)=>v.mati?1-(t-v.mati)/.7:1;
const titik=id=>{const b=id==='heart'?G.heart:cariB(id);return b&&b.lahir<1e8?b:null};
function hulu(id,L,d=0){if(d>8)return L;if(!G.pb.n[id])return L;if(!G.pb.n[id].maya){L.add(id);return L}for(const u of G.pb.u)if(u[2]===id)hulu(u[0],L,d+1);return L}
function jalan(a,b,k){let h=7;for(const c of k)h=(h*31+c.charCodeAt(0))%9973;const dx=b.x-a.x,dy=b.y-a.y,l=Math.hypot(dx,dy)||1,nx=-dy/l,ny=dx/l,bk=(h%2?1:-1)*(.10+h%7*.018)*l,n=Math.max(6,Math.ceil(l/.17)),P=[];for(let i=0;i<=n;i++){const f=i/n,s=Math.sin(f*Math.PI),o=bk*s+(Math.sin(f*l*1.15+h)*.26+Math.sin(f*l*2.7+h*2)*.12)*Math.min(1,s*2.2);P.push([a.x+dx*f+nx*o,a.y+dy*f+ny*o])}return{P,l}}
function susun(t){const awal=MG!==G;if(awal){MG=G;V={}}const ada={};if(G.heart&&G.pb)for(const u of G.pb.u){const n=G.pb.n[u[2]];if(!n||!n.on||n.maya)continue;const f=masuk_(u[2],u[3]);for(const a of hulu(u[0],new Set())){if(a===u[2]||!titik(a)||!titik(u[2]))continue;const k=a+'>'+u[2],q=ada[k]=ada[k]||{a,b:u[2],j:[]},j=f?f.t==='blood'&&W[f.v[0]]?f.v[0]:f.t:'';if(f&&f.r>0&&!q.j.includes(j)&&W[j])q.j.push(j)}}
 for(const k in ada){const q=ada[k],A=titik(q.a),B=titik(q.b),c=[A.x,A.y,B.x,B.y].join();if(!V[k]||V[k].mati)V[k]={t0:awal?-99:t};const v=V[k];if(v.c!==c){v.c=c;Object.assign(v,jalan(A,B,k),{za:TB[G.pb.n[q.a].j]||1.5,zb:TB[G.pb.n[q.b].j]||1.5})}v.j=q.j}
 for(const k in V)if(!ada[k]&&!V[k].mati)V[k].mati=t}
return{get n(){return Object.keys(V).length},V:()=>V,
siap(q,t){if(!G.pb)return;if(MG!==G||t-tc>.4||t<tc){tc=t;susun(t)}const{put,X,Y,P}=q;for(const k in V){const v=V[k],p=maju_(v,t),n=v.P.length-1,m=Math.floor(n*p),r=.42*P,md=pudar(v,t);if(md<=0){delete V[k];continue}for(let i=0;i<=m;i+=4)put(X(v.P[i][0])-r,Y(v.P[i][1])-r*.6,r*2,r*1.2,0,0,0,0,2,0,0,.55*md)}},
gambar(q,t){if(!G.pb)return;const{put,X,Y,P,CE,ny,lihat}=q;
 for(const k in V){const v=V[k],p=maju_(v,t),md=pudar(v,t);if(md<=0||p<=0)continue;const T=v.P,n=T.length-1,m=Math.max(1,Math.floor(n*p)),hd=v.j.length>0,a=T[0],b=T[n];if(!lihat((a[0]+b[0])/2,(a[1]+b[1])/2,v.l*.6+3))continue;
  const za=v.za,zb=v.zb,tg=1.1+v.l*.16,z=i=>{const f=i/n;return za+(zb-za)*f+tg*4*f*(1-f)+.06*Math.sin(t*1.6+i*.2)},cap=(i,r,c,al,g=0)=>{const r_=Math.max(1,r*P);put(X(T[i][0])-r_,Y(T[i][1])-(z(i)+g)*CE*P-r_,r_*2,r_*2,c[0]*md,c[1]*md,c[2]*md,0,2,0,0,al*md)};
  const den=i=>1+(hd?.20*Math.max(0,Math.sin(i*.30-t*5)):-.12);
  for(let i=0;i<=m;i++)cap(i,.30*den(i),[.010,.003,.006],1.7);
  for(let i=0;i<=m;i++)cap(i,.20*den(i),hd?[.34,.045,.07]:[.12,.045,.065],1.3);
  for(let i=0;i<=m;i++)cap(i,.075,hd?[.62,.19,.20]:[.20,.10,.115],.9,.10);
  if(p<1){const c=T[m];ny(c[0],c[1],z(m),1,[1.2,.30,.25]);ny(c[0],c[1],z(m),.35,[1.6,.8,.6])}
  else if(hd&&!v.mati){const K=Math.max(1,Math.round(v.l/N_));for(let i=0;i<K;i++){const s=t*1.36/v.l+i/K,f=s-Math.floor(s),g=Math.min(n,Math.round(f*n)),c=T[g],w=W[v.j[(Math.floor(s)*K+K-i)%v.j.length]],e=Math.min(1,f*8,(1-f)*8);ny(c[0],c[1],z(g),.60,w.map(z=>z*.6*e));ny(c[0],c[1],z(g),.24,w.map(z=>z*1.1*e+.25*e))}}}}}})();
