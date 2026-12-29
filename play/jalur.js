var JALUR=(()=>{const LB=140,TG={root:58,hatchery:86,slot:146,womb:170,mixer:104,heart:132,gabung:72,bagi:72},GX=35,GY=58;
 const longgar=(j,x,y,L)=>!L.some(k=>x<k.x+LB+GX&&x+LB+GX>k.x&&y<k.y+TG[k.j]+GY&&y+TG[j]+GY>k.y);
 function dekat(j,x,y,L,bx=1){x=Math.round(x/7)*7;y=Math.round(y/6)*6;if(longgar(j,x,y,L))return[x,y];let m=null,bd=1e9;for(let a=-70;a<71;a++)for(let b=-80;b<81;b++){const d=Math.hypot(a*7*bx,b*6);if(d<bd&&longgar(j,x+a*7,y+b*6,L)){bd=d;m=[x+a*7,y+b*6]}}return m||[x,y]}
 const lain=(n,id)=>Object.keys(n).filter(k=>k!==id).map(k=>n[k]);
 function renggang(pb){if(pb.v)return;pb.v=1;const L=[];for(const id in pb.n){const n=pb.n[id];[n.x,n.y]=dekat(n.j,n.x*13/11,n.y*5/4,L);L.push(n)}}
 return{LB,TG,GX,GY,longgar,dekat,lain,renggang}})();
