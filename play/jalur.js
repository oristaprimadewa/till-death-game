var JALUR=(()=>{const LB=140,TG={root:58,hatchery:86,slot:146,womb:170,mixer:104,heart:132,gabung:72,bagi:72},GX=35,GY=58,A=3.5,B=7,MX=6.9,MY=9,PG=84;
 const longgar=(j,x,y,L)=>!L.some(k=>x<k.x+LB+GX&&x+LB+GX>k.x&&y<k.y+TG[k.j]+GY&&y+TG[j]+GY>k.y);
 function dekat(j,x,y,L,bx=1){x=Math.round(x/7)*7;y=Math.round(y/6)*6;if(longgar(j,x,y,L))return[x,y];let m=null,bd=1e9;for(let a=-70;a<71;a++)for(let b=-80;b<81;b++){const d=Math.hypot(a*7*bx,b*6);if(d<bd&&longgar(j,x+a*7,y+b*6,L)){bd=d;m=[x+a*7,y+b*6]}}return m||[x,y]}
 const lain=(n,id)=>Object.keys(n).filter(k=>k!==id).map(k=>n[k]);
 function renggang(pb){if(pb.v)return;pb.v=1;const L=[];for(const id in pb.n){const n=pb.n[id];[n.x,n.y]=dekat(n.j,n.x*13/11,n.y*5/4,L);L.push(n)}}
 function cari(K,U){if(!U.length)return[];const xs=K.flatMap(k=>[k.x,k.x+k.w]),ys=K.flatMap(k=>[k.y,k.y+k.h]),x0=Math.floor((Math.min(...xs)-PG)/7)*7,y0=Math.floor((Math.min(...ys)-PG)/7)*7,W=Math.ceil((Math.max(...xs)+PG-x0)/A)+2,H=Math.ceil((Math.max(...ys)+PG-y0)/B)+2,n=W*H;
  const blk=new Uint8Array(n),V=new Uint8Array(n),Z=new Uint8Array(n); // V[i]: urat tegak dari i ke bawah, Z[i]: urat datar dari i ke kanan
  for(const k of K){const a=Math.floor((k.x-MX-x0)/A)+1,b=Math.ceil((k.x+k.w+MX-x0)/A)-1,c=Math.floor((k.y-MY-y0)/B)+1,d=Math.ceil((k.y+k.h+MY-y0)/B)-1;for(let r=c;r<=d;r++)for(let q=a;q<=b;q++)blk[r*W+q]=1}
  const E=U.map(({p,q})=>({p,q,a:Math.round((p.x-x0)/A),b:Math.round((q.x-x0)/A),r:Math.ceil((p.y+MY-y0)/B),s:Math.floor((q.y-MY-y0)/B)}));
  const tanda=(e,P,v)=>{for(let i=1;i<P.length;i++){let[a,r]=P[i-1],[b,s]=P[i];if(a===b)for(let y=Math.min(r,s);y<Math.max(r,s);y++)V[y*W+a]+=v;else for(let x=Math.min(a,b);x<Math.max(a,b);x++)Z[r*W+x]+=v}};
  const port=(e,v)=>{for(const[a,r]of[[e.a,e.r-1],[e.b,e.s]])V[r*W+a]+=v};E.forEach(e=>port(e,1));
  const g=new Float32Array(n*2),dr=new Int32Array(n*2),cap=new Int32Array(n*2),tt=new Int32Array(n*2);let ke=0,hs=[],hv=[];
  const push=(s,v)=>{let i=hs.length;hs.push(s);hv.push(v);while(i){const p=i-1>>1;if(hv[p]<=v)break;hs[i]=hs[p];hv[i]=hv[p];i=p}hs[i]=s;hv[i]=v},pop=()=>{const t=hs[0],s=hs.pop(),v=hv.pop(),m=hs.length;if(m){let i=0;for(;;){let c=2*i+1;if(c>=m)break;if(c+1<m&&hv[c+1]<hv[c])c++;if(hv[c]>=v)break;hs[i]=hs[c];hv[i]=hv[c];i=c}hs[i]=s;hv[i]=v}return t};
  function satu(e){ke++;hs=[];hv=[];const tuju=(e.s*W+e.b)*2+1,h=(x,y)=>Math.abs(x-e.b)*A+Math.abs(y-e.s)*B+(x!==e.b?26:0),mulai=(e.r*W+e.a)*2+1;g[mulai]=0;cap[mulai]=ke;dr[mulai]=-1;push(mulai,0);
   while(hs.length){const s=pop();if(tt[s]===ke)continue;tt[s]=ke;if(s===tuju)break;const d=s&1,i=s>>1,x=i%W,y=(i-x)/W;
    const coba=(nx,ny,nd,c)=>{if(nx<1||ny<1||nx>=W-1||ny>=H-1)return;const j=ny*W+nx,t=j*2+nd;if(blk[j])c+=600;c+=g[s]+(nd!==d?26:0);if(cap[t]!==ke||c<g[t]){g[t]=c;cap[t]=ke;dr[t]=s;push(t,c+h(nx,ny))}};
    for(const k of[-1,1]){const nx=x+k,z=y*W+(k<0?nx:x);coba(nx,y,0,A+(Z[z]?60:0)+((V[y*W+nx]||V[(y-1)*W+nx])?9:0));if(!(x&1)||x===e.a||x===e.b){const ny=y+k,v=(k<0?ny:y)*W+x;coba(x,ny,1,B+(V[v]?120:0)+(V[v-1]||V[v+1]?50:0)+((Z[ny*W+x]||Z[ny*W+x-1])?9:0))}}}
   const P=[];let s=tuju;while(s>=0&&cap[s]===ke){const i=s>>1;P.push([i%W,(i-i%W)/W]);s=dr[s]}P.reverse();return P.filter((p,i)=>!i||i===P.length-1||!(P[i-1][0]===p[0]&&P[i+1][0]===p[0]||P[i-1][1]===p[1]&&P[i+1][1]===p[1]))}
  const R=E.map(e=>{port(e,-1);const P=satu(e);tanda(e,P,1);port(e,1);return P});
  const nempel=P=>{for(let i=1;i<P.length;i++){const[a,r]=P[i-1],[b,s]=P[i];if(a===b){for(let y=Math.min(r,s);y<Math.max(r,s);y++)if(V[y*W+a]>1||V[y*W+a-1]||V[y*W+a+1])return 1}else for(let x=Math.min(a,b);x<Math.max(a,b);x++)if(Z[r*W+x]>1)return 1}return 0};
  for(let l=0,n=1;l<3&&n;l++){n=0;E.forEach((e,i)=>{port(e,-1);if(nempel(R[i])){n++;tanda(e,R[i],-1);R[i]=satu(e);tanda(e,R[i],1)}port(e,1)})}
  return R.map((P,i)=>{const{p,q}=E[i];return[[p.x,p.y],...P.map(([a,r])=>[x0+a*A,y0+r*B]),[q.x,q.y]].filter((v,j,L)=>!j||j===L.length-1||!(L[j-1][0]===v[0]&&L[j+1][0]===v[0]))})}
 return{LB,TG,GX,GY,longgar,dekat,lain,renggang,cari}})();
