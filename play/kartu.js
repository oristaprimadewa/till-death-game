var JEDA={town:8,semua:90,ingat:90,pilih:180,momen:200};
var bisaHost=(n=1)=>!!(semuaB('womb').some(jadi)&&pekerja().length&&G.ev.telur1&&kapasitas()-kasurIsi()>=2*n&&nHost()+n<=5),
 dapatOrang=(b,kuat)=>{const w=semuaB('womb')[0],p=w?depanB(w):[G.heart.x+6,G.heart.y-6],o=orangBaru(b,p[0]+acak()*2,p[1]-1-acak()*2,kuat,'jalan');if(!w||SIM.terapkan([o.id],'host'))kabar('Someone new is on the road');else kabar('A new Host for Hush');return o},
 townKini=()=>Object.keys(DESA).filter(id=>G.tahu[id]&&!G.ps[id].jatuh&&!G.ps[id].s).sort((a,b)=>kuatPos(a)-kuatPos(b))[0]||'',
 siaga=(id,n)=>{if(!id)return;const P=G.ps[id];P.curiga=Math.min(N.curiga.maks,(P.curiga||0)+n);P.tc=G.t;tkBaru(P);kabar(SASARAN[id].n+' knows you are coming')},
 lengah=id=>{if(!id)return;const P=G.ps[id];P.curiga=0;tkBaru(P);P.lemah=1;kabar(SASARAN[id].n+' does not see you coming')},
 isiCair=k=>{for(const c of CAIR)G[c]=k?maks():G[c]*.6;kabar(k?'Hush is full. All four are full':'Hush is weak. You lost some of all four')};
Object.assign(CERITA,{
 ingat_fold:{k:[['He dug this well when he was young.','ingat-fold'],'Old Tom pulled him out and said, "Now learn to swim."']},
 ingat_camp:{k:[['Maren hated cold feet.','ingat-camp'],'She still never wore shoes.']},
 ingat_market:{k:[['She came here in an old coat, so nobody would know her.','ingat-market'],'Everybody knew her.']},
 ingat_ferry:{k:[['"What is on the other side?" she asked.','ingat-ferry'],'"Nothing," he said. "That is why I like it."']},
 ingat_row:{k:[['One night they followed the dirty water up the river.','ingat-row'],'A man at the mine shouted, "Don\'t drink it! Go home!"']},
 ingat_tam:{k:[['Tam read his wedding speech up here. It was very bad.','ingat-garnisun'],'He stopped once, like he had something to say.']},
 ingat_raja:{k:[['There was mud on his face. She put some on hers.','ingat-istana'],'"There," she said. "Now we match."']},
 town_fold:{k:[['The Fold is quiet. Only the sheep are left.','town-fold'],'Wade dug this well. He still knows every stone.']},
 town_camp:{k:[['There is a long table here. It is not finished.','town-camp'],'They were making it for his wedding.']},
 town_market:{k:[['A stall sells small bottles. "Safe from the Poisoner."','town-market'],'It is only river water.']},
 town_ferry:{k:[['One small boat was never used. It has two seats.','town-ferry'],'Maren paid for it. They were going to leave in the morning.']},
 town_row:{k:[['Many graves behind the houses. All of them miners.','town-row'],'They are older than the wedding.']},
 m_orang:{k:[['He knew you were dead. He still said your name.','orang-pertama'],'Wade did not answer.']},
 m_nyanyi:{k:[['Hush sings to the eggs at night.','hush-nyanyi'],'It is Maren\'s song. You never taught it to her.']},
 m_jendela:{k:[['Maren puts a light in her window. Now she knows someone is looking.','maren-jendela'],'The guards take it away. She lights another.']},
 m_gambar:{k:[['They put up a drawing of the monster.','gambar-monster'],'It does not look like you. Not yet.']},
 m_raja:{k:[['The King eats alone.','raja-makan'],'He still asks for three plates.']},
 m_cuci:{k:[['Wade washes his hands in the river.','cuci-tangan'],'The water stays dark for a long time.']},
 p_anak:{k:[['Two children run for the bridge.','pilih-anak'],'They will tell the next town about you.'],op:['Let them run','Break the bridge'],kata:['They will talk. Children always talk.','Now nobody will tell them.'],ef:[()=>siaga(townKini(),5),()=>lengah(townKini())]},
 p_roti:{k:[['An old woman opens her door. She went to your funeral.','pilih-roti'],'"You must be hungry," she says. She gives you bread.'],op:['Eat with her','Take her'],kata:['You ate. You do not need to eat.','She was still holding the bread.'],ef:[()=>{G.rehat=G.t+25;kabar('The Workers wait for you')},()=>dapatOrang(2,0)]},
 p_setengah:{k:[['The egg failed. He is only half changed.','pilih-setengah'],'"Please," he says. "Tell Anna I tried."'],op:['End it','Let it finish'],kata:['It was quick. I did not like it.','He is strong. He still says her name.'],ef:[()=>{const h=hargaT(resepKini()||RS0);for(const c of CAIR)G[c]=Math.max(0,G[c]-h[c]);kabar('You lost one egg')},()=>{const w=semuaB('womb')[0],p=depanB(w),o=unit('ripper2',p[0],p[1]-1);pakaiR(o,resepDrain({dbintang:5,rsp_:{dna:'ripper',ef:'plain'},k:'warga'}));o.tdr=0;sebut(o,'Anna?')}]},
 p_lapar:{k:[['Hush is shaking. She has not eaten for days.','pilih-lapar'],'"Only one," she says. "You don\'t have to look."'],op:['Say no','Watch'],kata:['I can wait. I think I can wait.','You looked.'],ef:[()=>isiCair(0),()=>isiCair(1)]},
 p_penjual:{k:[['He sold bad water and used your name.','pilih-penjual'],'Nine people got sick. He has one bottle left.'],op:['Let the town judge him','Make him drink it'],kata:['They heard the truth about the water today.','He begged. Then he stopped.'],ef:[()=>kabar('Some people say you did not do it'),()=>lengah(townKini())]},
 p_prajurit:{k:[['This soldier hit you on the way to your death.','pilih-prajurit'],'He is crying. He does not know who you are.'],op:['Tell him your name. Let him go','Give him to Hush'],kata:['He will say your name for the rest of his life.','Strong arms. Good.'],ef:[()=>kabar('A soldier left his helmet and walked home'),()=>dapatOrang(4,1)]},
 p_sumur:{k:[['This well has the bad water. They drink it every day.','pilih-sumur'],'If you close it, they will leave. You need them here.'],op:['Close the well','Say nothing'],kata:['They are leaving. You let them.','They are so tired. It will be easy.'],ef:[()=>{for(const o of penduduk('row'))o.pergi=G.t;G.ps.row.wg=-90;kabar("People leave Miners' Row")},()=>lengah('row')]},
 p_pasangan:{k:[['Hush needs one of them.','pilih-suami-istri'],'"Take me," he says. "No," she says. "Me."'],op:['Let them both go','Take one','Take both'],kata:['They held hands the whole way.','The other one will not forget you.','They are still together. Is that not kind?'],ef:[()=>kabar('They walk away together'),()=>{dapatOrang(3,0);siaga(townKini(),3)},()=>{dapatOrang(3,0);dapatOrang(3,0)}]}});
var SYARAT={
 p_anak:(D,F)=>D.length&&!!townKini(),p_roti:()=>G.ev.strong&&bisaHost(),p_setengah:()=>telurW().length&&hounds().length>3&&semuaB('womb').some(jadi),p_lapar:(D,F)=>D.length&&CAIR.reduce((n,c)=>n+G[c],0)<maks()*2.4,
 p_penjual:()=>G.tahu.market&&!!townKini(),p_prajurit:(D,F)=>F.length&&bisaHost(),p_sumur:()=>G.tahu.row&&!G.ps.row.jatuh&&penduduk('row').length>1,p_pasangan:D=>D.length&&bisaHost(2),
 m_orang:()=>G.ev.slot1&&G.t-G.ev.slot1>15&&G.t-G.ev.slot1<480,m_nyanyi:()=>G.ev.telur1&&G.t-G.ev.telur1>60,m_jendela:()=>!!(G.nasib||{}).maren&&G.t-G.ev.maren>90,m_gambar:D=>D.length>0,m_raja:(D,F)=>F.length>1,m_cuci:D=>D.length>1},
 BANYAKPILIH=5;
var undiPilih=()=>{const L=Object.keys(CERITA).filter(k=>k.startsWith('p_'));for(let i=L.length;i>1;){const j=Math.random()*i--|0;[L[i],L[j]]=[L[j],L[i]]}return L.slice(0,BANYAKPILIH)};
{const m1=maju;maju=function(dt){m1(dt);if(!G.ps||G.tes||G.tamat||!G.heart)return;if(G.kt===undefined)G.kt=G.t;if(G.cer&&G.cer.length){G.kt=G.t;return}
 if((G.kj_=(G.kj_||0)-dt)>0)return;G.kj_=1;if(!G.ev.hound1||G.ps.raja.jatuh||G.antre.length||Object.values(G.ps).some(P=>P.aktif||P.s===1))return;
 const l=G.t-G.kt,D=hancur(),F=bentengL().filter(k=>G.ps[k].jatuh),push=id=>{G.ev['cer_'+id]=G.t;(G.cer=G.cer||[]).push(id);G.kt=G.t;return 1},blm=id=>!G.ev['cer_'+id];
 if(l>JEDA.town)for(const id of D)if(G.t-G.ps[id].beres>5&&G.t-G.ps[id].beres<240&&blm('town_'+id))return void push('town_'+id);
 if(l<JEDA.semua||Object.keys(DESA).some(id=>G.ps[id].jatuh&&blm('town_'+id)&&G.t-G.ps[id].jatuh<120))return;G.pk=G.pk||undiPilih();const K=G.kj=G.kj||{},ada={
  ingat:()=>{const id=['fold','camp','market','ferry','row','tam','raja'].find(id=>G.tahu[id]&&!G.ps[id].jatuh&&!G.ps[id].s&&blm('ingat_'+id));return id&&'ingat_'+id},
  pilih:()=>G.pk.find(id=>blm(id)&&SYARAT[id](D,F)),momen:()=>Object.keys(SYARAT).find(id=>id[0]==='m'&&blm(id)&&SYARAT[id](D,F))};
 for(const j of Object.keys(ada).sort((a,b)=>(K[a]||0)-(K[b]||0))){if(K[j]&&G.t-K[j]<JEDA[j])continue;const id=ada[j]();if(id){K[j]=G.t;return void push(id)}}}}
{const w0=gerakWorker;gerakWorker=function(o,dt){if(G.rehat>G.t){o.jl=0;return}return w0(o,dt)}}
