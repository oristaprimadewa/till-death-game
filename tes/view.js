// Gambar layar kecil lalu dibesarin, biar kasar kayak 1998 dan enteng di HP.
{const $=i=>document.getElementById(i),cv=$('cv'),SE=Math.sin(42*Math.PI/180),CE=Math.cos(42*Math.PI/180);let A,P,gl,w=0,h=0,cam={x:2,y:0},scale=1,stat=[],T={},FB={},pr={},mode='muat',free=80,frame=0;
const gagal=t=>{$('ot').textContent=t;$('go').hidden=true;$('over').hidden=false;$('hud').hidden=true;mode='gagal'};
const VQ=`#version 300 es
in vec2 q;out vec2 v;void main(){v=q;gl_Position=vec4(q*2.-1.,0,1);}`,KEPALA=`#version 300 es
precision highp float;precision highp int;out vec4 O;in vec2 v;`,TON=`vec3 ton(vec3 o){o=o/(1.+max(max(o.r,o.g),o.b)*.22);o=pow(max(o,0.),vec3(.4878));return mix(o,o*o*(3.-2.*o),.45);}vec3 lin(vec3 c){return pow(c,vec3(2.05));}`;
const F_TANAH=KEPALA+TON+`uniform sampler2D a,b;uniform vec4 R;uniform float fl;void main(){vec2 u=vec2(R.x+v.x*R.z,R.y+(1.-v.y)*R.w);vec3 c=lin(texture(a,u).rgb)*2.+lin(texture(b,u).rgb)*2.*fl;O=vec4(ton(c),1);}`;
// satu kali gambar buat semua: 0 makhluk/benda, 1 nyala, 2 bayangan, 3 darah
const V_S=`#version 300 es
in vec2 q;in vec4 d;in vec4 s;in vec4 e;in vec4 l;uniform vec2 res;out vec2 v;out vec2 hp;flat out vec4 E;flat out vec4 L;flat out vec4 Z;void main(){v=q;vec2 p=d.xy+q*d.zw;hp=p;E=e;L=l;Z=s;gl_Position=vec4(p.x/res.x*2.-1.,1.-p.y/res.y*2.,0,1);}`;
const F_S=`#version 300 es
precision highp float;precision highp int;out vec4 O;in vec2 v;in vec2 hp;flat in vec4 E;flat in vec4 L;flat in vec4 Z;uniform sampler2D A,B,C,D;uniform vec4 lp[64];uniform float ppm;`+TON+`
void main(){float t=E.x;
 if(t>.5){vec2 p=v*2.-1.;float r=length(p);if(t<1.5){float k=max(0.,1.-r);k=k<.65?k*.6:mix(.39,1.,(k-.65)/.35);O=vec4(Z.rgb*k,0);return;}if(t<2.5){O=vec4(0,0,0,.55*smoothstep(1.,.35,r));return;}vec4 c=texture(D,vec2((v.x+Z.x)*.25,v.y));O=c*Z.y;return;}
 vec2 u=vec2(Z.w<0.?1.-v.x:v.x,v.y);ivec2 i=ivec2(floor(Z.xy+u*vec2(abs(Z.z),abs(Z.w))));vec4 a=texelFetch(A,i,0);if(a.a<.02)discard;vec4 b=texelFetch(B,i,0),n=texelFetch(C,i,0);
 vec3 o=lin(a.rgb/a.a)*2.;if(b.a>.05){vec3 c=lin(b.rgb/b.a),m=normalize(n.rgb/max(n.a,.01)*2.-1.);if(Z.w<0.)m.x=-m.x;
  vec3 P=vec3((hp.x-E.y)/ppm,0.,max(0.,(E.z-hp.y)/ppm/`+CE.toFixed(4)+`));vec3 s=vec3(0);for(int j=0;j<4;j++){int k=int(L[j]);if(k<0)break;vec4 q=lp[k];vec3 d=vec3((q.x-E.y)/ppm,(E.z-q.y)/ppm/`+SE.toFixed(4)+`,q.z)-P;float g=length(d);s+=(q.w>0.?vec3(1.9,.85,.28):vec3(.16,.75,1.9))*abs(q.w)/(.8+g*g*.30)*max(.12+.88*dot(m,d/g),0.);}
  o+=c*s*b.a/a.a;}
 O=vec4(min(ton(o)*E.w,1.),1.)*a.a;}`;
const F_B=KEPALA+`uniform sampler2D a;uniform vec2 px;uniform float awal;void main(){vec3 s=vec3(0);float W[5]=float[5](.227,.194,.121,.054,.016);for(int i=-4;i<5;i++){vec3 c=texture(a,v+px*float(i)).rgb;if(awal>.5)c=clamp((c*.62-.5)*3.2+.5,0.,1.);s+=c*W[abs(i)];}O=vec4(s,1);}`;
const F_A=KEPALA+`uniform sampler2D a,b;uniform vec2 res;vec3 f(ivec2 p){return texelFetch(a,clamp(p,ivec2(0),ivec2(res)-1),0).rgb;}void main(){ivec2 p=ivec2(gl_FragCoord.xy);vec3 c=f(p)*1.6-(f(p+ivec2(1,0))+f(p-ivec2(1,0))+f(p+ivec2(0,1))+f(p-ivec2(0,1)))*.15;c+=texture(b,v).rgb*.55;
 vec2 g=(v-.5)*res/max(res.x,res.y);c*=mix(vec3(1),vec3(.353,.392,.486),smoothstep(.28,.62,length(g)));
 int B[16]=int[16](0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5);ivec2 m=ivec2(p.x&3,(int(res.y)-1-p.y)&3);float t=(float(B[m.x+m.y*4])/16.-.47)*20.;O=vec4(floor((c*255.+t)/20.+.5)*20./255.,1);}`;
const prog=(vs,fs)=>{const p=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,vs],[gl.FRAGMENT_SHADER,fs]]){const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(o));gl.attachShader(p,o)}gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));const c={};p.u=n=>c[n]===undefined?c[n]=gl.getUniformLocation(p,n):c[n];return p};
const tex=(im,f,W,H)=>{const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!!im);if(im)gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im);else gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,W,H,0,gl.RGBA,gl.UNSIGNED_BYTE,null);for(const k of[gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,k,f);for(const k of[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,k,gl.CLAMP_TO_EDGE);return t};
const pas=(n,t)=>{gl.activeTexture(gl.TEXTURE0+n);gl.bindTexture(gl.TEXTURE_2D,t)};
const fbo=(W,H)=>{const t=tex(null,gl.LINEAR,W,H),f=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0);return{t,f,W,H}};
// percikan darah: 4 pola
function darah(){const c=document.createElement('canvas');c.width=256;c.height=48;const g=c.getContext('2d');let s=9;const R=()=>(s=s*16807%2147483647)/2147483647;for(let k=0;k<4;k++)for(let i=0;i<46;i++){const a=R()*6.28,d=R()**.8*(i<14?.45:.92),q=i<14?.17*R()+.06:.06*R()**2+.02;g.fillStyle=i%3?'#140205c0':'#2a060890';g.beginPath();g.ellipse(k*64+32+Math.cos(a)*d*27,24+Math.sin(a)*d*19,q*32,q*21,0,0,7);g.fill()}return c}
let IB,buf=new Float32Array(16*1400),nb=0,VAO,VQo;
function put(x,y,W,H,a,b,c,d,t,e,f,g,l0=-1,l1=-1,l2=-1,l3=-1){if(nb>=1400)return;const i=nb++*16;buf[i]=x;buf[i+1]=y;buf[i+2]=W;buf[i+3]=H;buf[i+4]=a;buf[i+5]=b;buf[i+6]=c;buf[i+7]=d;buf[i+8]=t;buf[i+9]=e;buf[i+10]=f;buf[i+11]=g;buf[i+12]=l0;buf[i+13]=l1;buf[i+14]=l2;buf[i+15]=l3}
const X=x=>(x-cam.x)*P+w/2,Y=y=>h/2-(y-cam.y)*SE*P;
function ukur(){const d=devicePixelRatio||1,W=innerWidth*d,H=innerHeight*d,k=Math.max(1,Math.round(Math.min(W,H)/390),Math.ceil(W/1080),Math.ceil(H/815));scale=k;w=Math.ceil(W/k);h=Math.ceil(H/k);cv.width=w;cv.height=h;cv.style.width=w*k/d+'px';cv.style.height=h*k/d+'px';if(FB.a)for(const f of Object.values(FB)){gl.deleteTexture(f.t);gl.deleteFramebuffer(f.f)}FB={a:fbo(w,h),b:fbo(w>>1,h>>1),c:fbo(w>>1,h>>1)};jepit()}
function jepit(){const mx=A.dunia[0]/2-w/2/P,my=A.dunia[1]/2-h/2/P/SE;cam.x=mx>0?Math.max(-mx,Math.min(mx,cam.x)):0;cam.y=my>0?Math.max(-my,Math.min(my,cam.y)):0;const hx=w/2/P,hy=Math.min(16,h/2/P/SE);S.view={x0:cam.x-hx,x1:cam.x+hx,y0:cam.y-hy,y1:cam.y+hy}}
// empat lampu yang paling kena
const LP=new Float32Array(256);let LM=[];const pick=[-1,-1,-1,-1],pv=[0,0,0,0];
function dekat(x,y,luas,own){pick.fill(-1);pv.fill(.02);for(let i=0;i<LM.length;i++){const l=LM[i];if(l[5]&&l[5]===own)continue;const dx=Math.max(0,Math.abs(l[0]-x)-luas),dy=l[1]-y,v=l[3]/(.8+.3*(dx*dx+dy*dy));if(v>pv[3]){let j=3;while(j>0&&v>pv[j-1]){pv[j]=pv[j-1];pick[j]=pick[j-1];j--}pv[j]=v;pick[j]=i}}}
const YD=[0,60,120,180];
function kirim(r,X0,Y0,k,fl){put(Math.round(fl?X0-r[2]+r[4]:X0-r[4]),Math.round(Y0-r[5]),r[2],r[3],r[0],r[1],r[2],fl?-r[3]:r[3],0,X0,Y0,k,pick[0],pick[1],pick[2],pick[3])}
function gambar(t){nb=0;const fk=i=>1+.10*Math.sin(t*9+i*2.1)+.06*Math.sin(t*23+i*5);
 // lampu
 LM=[];const v=S.view,m=6;const lihat=(x,y,p)=>x>cam.x-w/2/P-p&&x<cam.x+w/2/P+p&&Math.abs(y-cam.y)<h/2/P/SE+p;A.lampu.forEach((l,i)=>{if(lihat(l[0],l[1],m)&&LM.length<40)LM.push([l[0],l[1],l[2],l[3]*(l[4]?fk(i):1),l[4]])});
 for(const k of S.kilat)if(LM.length<50)LM.push([k[0],k[1],.8,2.4*(1-k[2]),0]);for(const b of S.tembak)if(LM.length<56)LM.push([b.x,b.y,b.z,.8,0]);for(const o of S.u)if(o.k==='hauler2'&&LM.length<64){const a=o.a/57.2958;LM.push([o.x-Math.sin(a)*1.5,o.y-Math.cos(a)*1.5,1.7,.62,0,o])}
 LM.forEach((l,i)=>{LP[i*4]=X(l[0]);LP[i*4+1]=Y(l[1]);LP[i*4+2]=l[2];LP[i*4+3]=l[4]?l[3]:-l[3]});
 for(const d of S.darah)if(lihat(d[0],d[1],2)){const r=d[2]*P*1.25;put(X(d[0])-r,Y(d[1])-r*.7,r*2,r*1.4,d[3],.85,0,0,3,0,0,1)}
 for(const d of S.mati)if(lihat(d[1],d[2],3)){const q=A.a[d[0]],i=Math.min(3,Math.round(Math.abs(d[3])/60));dekat(d[1],d[2],0);kirim(q.mati[i],X(d[1]),Y(d[2]),q.k*.8,d[3]>0&&i<3)}
 const ny=(x,y,z,r,c)=>{r*=P;const x_=X(x),y_=Y(y)-z*CE*P;put(x_-r,y_-r,r*2,r*2,c[0],c[1],c[2],0,1,0,0,1)};
 const U_=S.u.filter(o=>lihat(o.x,o.y,3));for(const o of U_){const r=U[o.k].sz*P*1.15;put(X(o.x)-r,Y(o.y)-r*.55,r*2,r*1.1,0,0,0,0,2,0,0,1)}
 for(const o of U_)if(!o.sisi){const q=Math.min(1,26/U_.length),a=o.a/57.2958,g=o.k==='grub'?1.5:o.k==='hound'?1.9:2.3;ny(o.x-Math.sin(a)*.6,o.y-Math.cos(a)*.6,.1,g*1.25,[.014*q,.07*q,.15*q])}
 const L=stat.filter(b=>lihat(b.x,b.y,8)).concat(U_).sort((a,b)=>b.y-a.y);
 for(const o of L){if(o.r){dekat(o.x,o.y,o.l);kirim(o.r,X(o.x),Y(o.y),1,0);continue}const q=A.a[o.k],n=Math.round(Math.abs(o.a)/22.5),g=o.g>0&&q.gigit,F=g?q.gigit[n]:q.jalan[n];dekat(o.x,o.y,0,o);kirim(F[g?Math.min(4,(1-o.g/.45)*5|0):o.jl?o.f*8|0:0],X(o.x),Y(o.y),q.k,o.a>0&&n<8)}
 for(const l of LM){const s=Math.sqrt(l[3]);ny(l[0],l[1],l[2],(l[4]?3.4:2.6)*s,l[4]?[.36,.165,.04]:[.04,.165,.30])}
 for(const b of S.tembak){ny(b.x,b.y,b.z,.55,[.6,1.1,1.5]);ny(b.x-(b.x1-b.x0)/b.l*.03,b.y-(b.y1-b.y0)/b.l*.03,b.z,.4,[.2,.5,.9])}for(const k of S.kilat)ny(k[0],k[1],.6,1+k[2]*2.4,[.5*(1-k[2]),.9*(1-k[2]),1.4*(1-k[2])]);
 // ke GPU
 const full=(p)=>{gl.useProgram(p);gl.bindVertexArray(VQo);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)};gl.disable(gl.BLEND);gl.bindFramebuffer(gl.FRAMEBUFFER,FB.a.f);gl.viewport(0,0,w,h);
 {const p=pr.t,ww=A.dunia[0]*P,hh=A.dunia[1]*P*SE;gl.useProgram(p);pas(0,T.tanah);pas(1,T.obor);gl.uniform1i(p.u('a'),0);gl.uniform1i(p.u('b'),1);gl.uniform1f(p.u('fl'),1+.05*Math.sin(t*8)+.03*Math.sin(t*19));gl.uniform4f(p.u('R'),.5+(cam.x*P-w/2)/ww,.5+(-cam.y*SE*P-h/2)/hh,w/ww,h/hh);full(p)}
 {const p=pr.s;gl.useProgram(p);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);[T.dasar,T.warna,T.arah,T.darah].forEach((x,i)=>{pas(i,x);gl.uniform1i(p.u('ABCD'[i]),i)});gl.uniform2f(p.u('res'),w,h);gl.uniform1f(p.u('ppm'),P);gl.uniform4fv(p.u('lp'),LP);gl.bindVertexArray(VAO);gl.bindBuffer(gl.ARRAY_BUFFER,IB);gl.bufferData(gl.ARRAY_BUFFER,buf.subarray(0,nb*16),gl.DYNAMIC_DRAW);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,nb);gl.disable(gl.BLEND)}
 for(const[a,b,x,y,s]of[[FB.a,FB.b,1/w*1.4,0,1],[FB.b,FB.c,0,1/h*1.4,0]]){const p=pr.b;gl.useProgram(p);gl.bindFramebuffer(gl.FRAMEBUFFER,b.f);gl.viewport(0,0,b.W,b.H);pas(0,a.t);gl.uniform1i(p.u('a'),0);gl.uniform2f(p.u('px'),x,y);gl.uniform1f(p.u('awal'),s);full(p)}
 {const p=pr.a;gl.useProgram(p);gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,w,h);pas(0,FB.a.t);pas(1,FB.c.t);gl.uniform1i(p.u('a'),0);gl.uniform1i(p.u('b'),1);gl.uniform2f(p.u('res'),w,h);full(p)}}
// ---- tes ----
const LV=[40,80,160,300],DUR=8,BUANG=1.5;let lv=0,lt=0,rec=[],cpu=[],hasil=[],last=0,acc=[],hz=0,teks='';
const med=a=>{const b=[...a].sort((x,y)=>x-y);return b[b.length>>1]||0},p99=a=>{const b=[...a].sort((x,y)=>x-y);return b[Math.min(b.length-1,Math.floor(b.length*.99))]||0},rata=a=>a.reduce((x,y)=>x+y,0)/(a.length||1);
function mulai(){lv=0;hasil=[];S.u=[];S.mati=[];S.darah=[];S.tembak=[];S.kilat=[];cam={x:2,y:0};jepit();naik();mode='tes';$('over').hidden=true;$('hud').hidden=false;$('bb').hidden=true}
function naik(){isi(LV[lv],1);lt=0;rec=[];cpu=[]}
function selesai(){mode='hasil';hz=Math.max(...hasil.map(r=>r.f));const g=hasil.filter(r=>r.f>=50&&r.lo>=30).pop(),d=devicePixelRatio||1;const e=gl.getExtension('WEBGL_debug_renderer_info'),gp=e?gl.getParameter(e.UNMASKED_RENDERER_WEBGL):'unknown';
 teks='Till Death phone test\n'+hasil.map(r=>`${r.n} units: ${r.f} fps, slowest ${r.lo} fps, code ${r.c} ms`).join('\n')+`\nScreen ${Math.round(innerWidth*d)}x${Math.round(innerHeight*d)}, drawn ${w}x${h}\nGraphics: ${gp}`;
 $('ot').textContent=g?(g.n>=300?'Smooth all the way to 300 units.':`Smooth up to ${g.n} units.`):hasil[0].f>=25?'It runs, but not smoothly yet.':'Too heavy for this phone.';$('tb').innerHTML='<tr><th>Units</th><th>Fps</th><th>Slowest</th></tr>'+hasil.map(r=>`<tr><td>${r.n}</td><td>${r.f}</td><td>${r.lo}</td></tr>`).join('');$('tb').hidden=false;$('go').textContent='Run again';$('cp').hidden=$('lk').hidden=false;$('over').hidden=false;$('hud').hidden=true}
function loop(ts){requestAnimationFrame(loop);const raw=ts-last;last=ts;if(mode==='gagal'||mode==='muat'||document.hidden)return;const dt=Math.min(.05,raw/1000),t0=performance.now();langkah(dt);gambar(S.t);const c=performance.now()-t0;frame++;
 acc.push(raw);if(acc.length>40)acc.shift();if(frame%15===0)$('fp').textContent=`${Math.round(1000/rata(acc))} fps, ${S.u.length} units`;
 if(mode==='tes'){lt+=raw/1000;if(raw>1000){naik();return}if(lt>BUANG){rec.push(raw);cpu.push(c)}$('gl').textContent=`Test ${lv+1} of ${LV.length}`;if(lt>DUR){hasil.push({n:LV[lv],f:Math.round(1000/rata(rec)),lo:Math.round(1000/p99(rec)),c:rata(cpu).toFixed(1)});lv++;if(lv>=LV.length)selesai();else naik()}}}
async function salin(){let ok=0;try{await navigator.clipboard.writeText(teks);ok=1}catch(e){const a=document.createElement('textarea');a.value=teks;document.body.append(a);a.select();try{ok=document.execCommand('copy')}catch(e){}a.remove()}$('cp').textContent=ok?'Copied':'Take a screenshot instead'}
function lihat(){mode='bebas';free=80;isi(free);$('over').hidden=true;$('hud').hidden=false;$('bb').hidden=false;$('gl').textContent='Drag to look around'}
$('go').onclick=mulai;$('cp').onclick=salin;$('lk').onclick=lihat;$('le').onclick=()=>isi(free=Math.max(20,free/2|0));$('mo').onclick=()=>isi(free=Math.min(640,free*2));$('dn').onclick=()=>{mode='hasil';$('over').hidden=false;$('hud').hidden=true};
let dr=null;cv.onpointerdown=e=>{if(mode==='bebas'){dr=[e.clientX,e.clientY,cam.x,cam.y];cv.setPointerCapture(e.pointerId)}};cv.onpointermove=e=>{if(!dr)return;const k=(devicePixelRatio||1)/scale;cam.x=Math.round((dr[2]-(e.clientX-dr[0])*k/P)*P)/P;cam.y=dr[3]+(e.clientY-dr[1])*k/P/SE;jepit()};cv.onpointerup=cv.onpointercancel=()=>dr=null;
(async()=>{try{A=window.ATLAS;P=A.ppm;gl=cv.getContext('webgl2',{alpha:false,antialias:false,powerPreference:'high-performance'});if(!gl)return gagal('This browser cannot show the test. Try Chrome.');cv.addEventListener('webglcontextlost',e=>{e.preventDefault();gagal('The phone ran out of graphics memory. Reload to try again.')});
 let n=0;const q=window.V?'?v='+V:'',im=await Promise.all(['dasar','warna','arah','tanah','tanahobor'].map(f=>new Promise((r,j)=>{const i=new Image;i.onload=()=>{$('ot').textContent=`Loading ${++n} of 5`;r(i)};i.onerror=()=>j(Error('A picture did not load. Check the connection and reload.'));i.src='img/'+f+'.webp'+q})));
 T={dasar:tex(im[0],gl.NEAREST),warna:tex(im[1],gl.NEAREST),arah:tex(im[2],gl.NEAREST),tanah:tex(im[3],gl.NEAREST),obor:tex(im[4],gl.NEAREST),darah:tex(darah(),gl.LINEAR)};pr={t:prog(VQ,F_TANAH),s:prog(V_S,F_S),b:prog(VQ,F_B),a:prog(VQ,F_A)};
 const qb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,qb);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,1]),gl.STATIC_DRAW);VQo=gl.createVertexArray();gl.bindVertexArray(VQo);for(const p of[pr.t,pr.b,pr.a]){const i=gl.getAttribLocation(p,'q');gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,2,gl.FLOAT,false,0,0)}
 VAO=gl.createVertexArray();gl.bindVertexArray(VAO);{const i=gl.getAttribLocation(pr.s,'q');gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,2,gl.FLOAT,false,0,0)}IB=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,IB);'dsel'.split('').forEach((c,j)=>{const i=gl.getAttribLocation(pr.s,c);gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,4,gl.FLOAT,false,64,j*16);gl.vertexAttribDivisor(i,1)});
 stat=A.benda.map(b=>({r:A.a[b[0]].d,x:b[1],y:b[2],l:/^rumah/.test(b[0])?2:0}));S.batu=A.benda.map(b=>[b[1],b[2],/^rumah/.test(b[0])?2.5:/^jantung/.test(b[0])?2.4:/^(pohon|sumur|gerobak)/.test(b[0])?.8:.3]);
 ukur();addEventListener('resize',ukur);isi(60,1);mode='siap';$('ot').textContent='This checks how smooth the night battle runs on your phone. It takes about 30 seconds.';$('go').hidden=false;last=performance.now();requestAnimationFrame(loop)}catch(e){console.error(e);gagal(e.message)}})();
window.UJI={langkah,gambar,isi,ukur,S,cam:(x,y)=>{cam={x,y};jepit()},info:()=>({w,h,scale,nb,mode,lampu:LM.length,err:gl.getError()}),maju(n){for(let i=0;i<n;i++)langkah(1/30);gambar(S.t)},foto(){gambar(S.t);const c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(cv,0,0);return c},pause(){mode='muat'}}}
