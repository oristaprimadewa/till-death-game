var CAIR=['dna','brain','blood','seed'],NC={air:'Water',dna:'DNA',brain:'Brain',blood:'Blood',seed:'Seed',grub:'Grub',ore:'Ore'};
BAHAN=[...CAIR,'ore'];NB_=NC;cukup=h=>BAHAN.every((k,i)=>G[k]>=(h[i]||0));bayar=h=>BAHAN.forEach((k,i)=>G[k]-=h[i]||0);
var N={isi:60,naik:{muat:50,harga:[20,50],besar:{ripper:1}},  // isi = muat gudang per bahan. naik = Heart di-upgrade: tambahan muat, harga Ore tiap tingkat, monster yang butuh tingkat berapa
 air:1.3,grub:{air:16,siap:3}, // Water per detik tiap Root, Water buat satu Grub (dua Root = dua kali lebih cepat), paling banyak nunggu berapa
 gabung:.1,                        // Combine: tiap aliran tambahan bikin semuanya segini lebih deras
 alir:[0,.16,.28,.5,.76,1.04],     // batang tiap cairan di kartu orang (1-5) = cairan itu per detik
 kuat:[0,8,17,32,48,66],          // bintang Host = kekuatan Hound
 telur:{harga:{hound:9,ripper:26},lama:{hound:6,ripper:10},muat:3},   // cairan per jenis, detik, telur yang bisa nunggu
 ranjang:4,                        // tempat tidur tiap Nest
 target:400,pekerja:3,hargaPekerja:22,lamaPekerja:14,bangun:4,
 bagus:{mulai:12,jeda:65,tinggal:150,urut:[3,4,3,4,4]}, // orang bintang 3-4: dijamin datang, dihitung dari Hound pertama
 warga:13,wargaJeda:7,
 strong:{mulai:75,kira:.38,maks:5,fast:5},darah:{mulai:60},pos:{mulai:120},pipa:{max:3,harga:20,alir:.4,gali:5},      // kebuka satu-satu. Strong: detik sesudah monster pertama. darah: sesudah Strong. pos: sesudah darah
 racun:{lama:4,kuat:.95,mist:1},api:{r:2.3,kuat:.42},kabut:3,tameng:.5,belah:1.2,        // efek darah. tameng = sisa pukulan Hound ke tameng, belah = pukulan Ripper
 isiPos:18,pulih:.04,
 curiga:{turun:24,maks:9,tk:[4,7]},
 bayang:{lama:30,jeda:60,s:5,kebut:2.5,lihat:9,sembah:8,lutut:7},desa:{mangsa:26,sembunyi:9,lebur:15,lolos:1,jalan:9,jeda:11}};
var maksN=j=>MAXN[j]+(j==='nest'||j==='slot'?hancur().length:0);
HARGA={root:[0,0,0,0],root2:[16,16,16,16],hatchery:[0,0,0,0],slot:[0,0,0,0],slot2:[0,0,0,0],slot3:[32,32,32,32],slot4:[52,52,52,52],slot5:[90,90,90,90],slot6:[104,104,104,104],slot7:[120,120,120,120],slot8:[138,138,138,138],womb:[10,10,10,10],nest:[0,0,0,0],nest2:[0,0,0,0,12],nest3:[0,0,0,0,20],nest4:[0,0,0,0,30],nest5:[0,0,0,0,42],nest6:[0,0,0,0,52],nest7:[0,0,0,0,62],nest8:[0,0,0,0,72],mixer:[0,0,0,0,20],gabung:[0,0,0,0,8],bagi:[0,0,0,0,8]};
NAMA={root:'Root',hatchery:'Hatchery',slot:'Slot',womb:'Womb',nest:'Nest',mixer:'Blood Mixer',gabung:'Combine',bagi:'Split',heart:'Heart'};MAXN={root:2,hatchery:1,slot:5,womb:1,nest:5,mixer:2,gabung:6,bagi:4};
var GUNA={root:'Drinks water',hatchery:'Turns Water into Grubs',slot:'One person, alive, giving',womb:'Grub + 4 fluids = egg',nest:'Four monsters sleep here',gabung:'Up to 4 of the same in, one strong vein out',bagi:'One vein in, two out',mixer:'Two bloods in, a new one out'};
var MAYA=['gabung','bagi','mixer'],MESIN={heart:{n:'Heart',m:CAIR},root:{n:'Root',m:[],k:['air']},hatchery:{n:'Hatchery',m:['air','air'],k:['grub']},slot:{n:'Slot',m:[],k:CAIR},womb:{n:'Womb',m:[...CAIR,'grub']},mixer:{n:'Blood Mixer',m:['blood','blood'],k:['blood']},gabung:{n:'Combine',m:['*','*','*','*'],k:['x0']},bagi:{n:'Split',m:['*'],k:['x0','x1']}};
var DARAH={plain:{n:'Plain',kali:1,g:''},venom:{n:'Venom',kali:1.15,g:'Bites keep hurting. Shields do not stop it.'},fire:{n:'Fire',kali:1.15,g:'Burns everyone close to the target.'},mist:{n:'Mist',kali:1.3,g:'A cloud of poison around the target.'}},SIFAT={hound:'Fast',ripper:'Strong'};
var BENTUK={hound:{n:'Hound',k:'hound',hp:97,dm:9.4,cd:.7,s:5.6,j:1.25,kali:1,g:'Fast. Goes for the archers. Weak against shields.'},ripper:{n:'Ripper',k:'ripper2',hp:310,dm:19,cd:1.05,s:3.6,j:1.8,sapu:2,kali:2.7,g:'Slow and strong. Cuts shields open.'}};
var OREP=[[2.2,2.6],[-4.8,-13.4],[.4,-24],[34.4,2],[9.6,-41]];
var POS={well:[20.6,18],pen:[17,12],fire:[23.6,15.4],gate:[21.5,3.6],field:[8.6,5.4],homeN:[20.4,25.4],homeE:[33,17],homeW:[13.4,19.6],path:[31.5,25.5],woodW:[4.6,14]};
var KERJA=[['Shepherd','Smith','Butcher','Trader','Farmer','Woodcutter','Digger'],['Weaver','Washer','Midwife','Hunter','Baker','Farmer']],JALAN_MASUK=[44.6,9];
var PETUNJUK=.75,LATAR={Smith:'blood',Butcher:'blood',Woodcutter:'blood',Digger:'seed',Hunter:'dna',Shepherd:'dna',Washer:'dna',Trader:'brain',Weaver:'brain',Midwife:'seed',Farmer:'seed',Baker:'seed'};
var TP={air:['h:We need water. Everything I grow drinks. The river is west.'],titik:['h:Here. The ground is wet. Pick a place for my Heart.'],heart:['h:It holds. Now give it a Root, down in the water.'],
 hatchery:['h:My Grubs come from here. But they are thirsty.','w:A pipe from the Root, then.'],slot:['h:Someone will hang here, alive, and give.'],grub:['h:My first Grub. Look with my eyes, then pick one of them.'],
 masuk:['H:See? They walk to us by themselves.'],slot1:['h:Now I see what is inside. Four fluids. Pull them to my Heart and I can grow.'],worker:['h:A Worker. It builds, and it carries people for you.'],
 womb:['h:My Heart saves. The Womb eats. Give each of them a Slot.','w:Pipes. I know pipes.'],telur:['h:An egg. Now it needs a body.'],hound1:['H:There you are, little one. Sleep.'],bagus:['h:Look at the road. Someone good is coming. People like that are rare.'],kering:['h:That one is empty. The ground takes the rest.'],darah:['h:Some of them carry strange blood. Only a Slot shows it.','w:And it goes into the monster?','h:Into its bite.'],strong:['h:Someone different came. Stronger. Only my eyes can see who.'],mahal:['h:This one is bigger. My Heart is too small for it.','w:Then we feed it. What does it eat?','h:Ore.'],naik:['h:Do you feel that? It beats slower now. Bigger.'],nest:['h:A Nest. Four can sleep in it.'],ore:['h:Some rocks have Ore inside. My eyes can see it.','w:Good. I need it for the machines.'],gabung:['w:Same pipes into one. It will push harder.'],mixer:['h:Two bloods go in. Something new comes out.'],ripper1:['H:Oh, Wade. Look at its arms.'],pos:['h:They put guards on the road. Shields, and archers behind them.','w:Then we go through them.'],kalah:['h:They fell. It is all right. We grow more.'],siap:['H:The road is ours now. Can you smell the village?','w:I dug their well.'],
 scout:['h:My body stays here. Only my light goes.'],sembah:['H:They kneel. How sweet.','w:They do not know you.'],curiga:['h:They count each other now. Slow down, or take from another town.'],temu_camp:['h:Trees, axes, big arms. So many big arms.'],temu_market:['h:A wall and one gate. They sell things in there.'],temu_hold:['h:Wood and walls. That is where he hides.','w:Hobb.'],
 mangsa:['H:No more guards. Eat, little ones.'],hancur:['H:So quiet now. The ground is ours. Build in it.']};
var OMONG={
 sendiri:['Cold night.','The sheep are nervous.','Something is in the river.','I should lock the door.','My back hurts.','Not much wood left.','Why is the ground red?','I miss the summer.'],
 obrol:[['Did you hear that?','It was only the wind.'],['Is the bread ready?','Soon. Be patient.'],['Did you sleep well?','No. Bad dreams again.'],['Is the river sick?','The fish are gone.'],['You look tired.','So do you.'],['The dog barks all night.','It sees something.'],['Are you coming to the well?','Not after dark.']],
 hilang:[['Where is the {n}?','Gone. No one saw it.'],['Have you seen the {n}?','Not since last night.'],['The {n} did not come home.','Do not say that.'],['We should look for the {n}.','Not out there. Not at night.']],
 lihat:['What is that thing?!','Run!','Get inside!','Monster!','Stay away from me!','God help us!','It has claws!'],
 ambil:['It took the {n}!','Let go of the {n}!','The {n}! Someone help!','It is dragging the {n}!'],
 aneh:['Are you all right?','What is wrong with you?','Come back!','Where are you going?'],
 isi:['I feel strange.','I have to go.','It is calling me.'],
 slot:['It is warm in here.','I cannot feel my hands.','Is it morning yet?','I hear a heart.'],anjing:['Grrr!','Woof! Woof!'],
 sembah:['A goddess!','She is so beautiful.','Bless us, my lady!','Is this heaven?','She came for us!','Kneel! Kneel!','I am not worthy.','Take me with you!'],terpilih:['She chose the {n}!','Lucky {n}...','Choose me too!'],hormat:['A goddess!','My lady.'],
 jaga:['Hey! Get back here!','Stop that thing!','It has one of ours!','Come back here!'],lolos:['Run for the road!','I must tell Hobb!'],mangsa:['No! No!','Help us!','Lock the door!','It is eating him!','Please, no!','Mother!']};
