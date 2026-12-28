// Ruangan lengkap siap taruh; semua isinya barang biasa yang bisa dipindah dan diganti
import{B,F}from'./contoh.js';
const PI=Math.PI,H=PI/2,nv='#1d3f5e',em='#e2b13c',kr='#f4f0e6',ty='#2f6f7a',LS='#ffffff';
const lampu=(b,...P)=>{for(const[x,z,r]of P)b.g('lpanel',x,z,{h:3.45,r:r||0});return b};
const luar=b=>b.lr(0,F('plester','#f1ece1',0,{bawah:'#8b8f8c'}));
const basah=(c,p='#a9bab7')=>F('metro','#f6f7f4','#cfd4d2',{bawah:c,pm:'metro',pc:c,pc2:p});
export const RUANGJ={
rtuan:{n:'Ruang ganti tuan rumah',i:'14 × 9 m, 16 loker, shower, bak es, toilet',f(){const b=new B();b.R(0,-7,-4.5,7,4.5).W(0,2.5,-4.5,2.5,4.5).W(0,2.5,.5,7,.5);luar(b);
 b.dlm(0,-2,0,F('cat','#eef1f2',0,{bawah:nv,atas:em,pm:'papan',pc:'#b98a55'}),['karet','#26323c','#3f78a8']).dlm(0,5,-2,basah(nv,'#5f86a8'),['heksa','#dfe8ea','#9fb4bd']).dlm(0,5,2,basah(nv,'#5f86a8'),['heksa','#dfe8ea','#9fb4bd']);
 b.b(0,'polos',1.2,4.5,{c:['#dfe4e6',nv]}).b(0,'lubangk',2.5,-1.6,{w:1.2,h:2.3,c:[nv]}).b(0,'polos',2.5,1.7,{w:.95,c:['#dfe4e6',nv]}).bs(0,'pita',4,-4.5,6,-4.5,1,{w:2.6,h:.6,y:2.6});
 const c=['#c79a63',nv,em];b.o('loker',-4.15,-4.05,0,{c}).o('loker',-.45,-4.05,0,{c}).o('loker',-6.55,-1.55,H,{c}).o('loker',-6.55,2.15,H,{c}).o('rug',-2.2,-.6,0,{c:[nv,em],s:1.15}).o('pijat',-1.4,3,H).o('troli',1.7,-3.6).o('papantaktik',1.7,.4,-H).d('tv',0,-3.7,4.4).d('jam',0,2.4,3.6).d('tanda',0,.0,4.6,{p:{teks:'TUAN RUMAH',uk:0},c:[nv,LS]});
 for(const x of[3.15,4.25,5.35,6.4])b.o('shower',x,-3.88);b.o('esbak',5.7,-.12,PI);
 b.o('wastafel3',5.2,.9).o('urinoir3',3.75,4.12,PI,{c:[LS,nv]}).o('bilik',5.4,3.62,PI,{c:[nv,LS]}).o('bilik',6.38,3.62,PI,{c:[nv,LS]}).d('pengering',0,6.9,1.9);
 return lampu(b,[-4.6,-1.8],[-.4,-1.8],[-4.6,1.8],[-.4,1.8],[4.8,-2],[4.8,2.4]).D}},
rtamu:{n:'Ruang ganti tamu',i:'9 × 7 m, loker besi, shower, toilet',f(){const b=new B(),c='#b5583a';b.R(0,-4.5,-3.5,4.5,3.5).W(0,1.5,-3.5,1.5,3.5);luar(b);
 b.dlm(0,-1,0,F('cat','#f3eee4',0,{bawah:'#59656a',pm:'garis',pc:'#e8dfcf',pc2:'#dccdb4'}),['vinil','#8f979a']).dlm(0,3,0,basah(c,'#d99c80'),['kotak','#efe9df','#c9bda9']);
 b.b(0,'baja',.6,3.5,{c:['#c9d0d2',c]}).b(0,'polos',1.5,.1,{w:.95,c:['#dfe4e6',c]}).b(0,'pita',3,-3.5,{w:2,h:.6,y:2.6});
 for(const x of[-3.5,-1.6,.3])b.o('lokerbesi',x,-3.12,0,{c:[c,'#30373c']});b.o('lokerbesi',-4.12,-1.2,H,{c:[c,'#30373c']}).o('bangkuganti',-2.4,-1.3).o('bangkuganti',-1.4,.6).o('bangkuganti',-1.4,2).o('gantung',-3.9,1.9,H,{c:['#30373c',c,LS]}).d('papantulis',0,-1.9,3.4).d('jam',0,1.4,-1.6).d('tanda',0,-.7,3.6,{p:{teks:'TIM TAMU',uk:0},c:['#59656a',LS]});
 b.o('shower',2.15,-2.88).o('shower',3.3,-2.88).o('bilik',2.1,2.62,PI,{c:['#59656a',LS]}).o('bilik',3.08,2.62,PI,{c:['#59656a',LS]}).o('wastafel',4.05,-.5,-H).o('troli',2,-1.6,H);
 return lampu(b,[-2.6,-1.4],[-2.6,1.6],[3,0,H]).D}},
rwasit:{n:'Ruang wasit',i:'6 × 5 m, loker, meja kerja, shower, toilet',f(){const b=new B(),c='#2b3338';b.R(0,-3,-2.5,3,2.5).W(0,1,-2.5,1,2.5);luar(b);
 b.dlm(0,-1,0,F('cat','#f7f2dd',0,{bawah:c,atas:em}),['parket','#b98f5f']).dlm(0,2,0,basah(c,'#7c8b96'),['heksa','#f4f1ea','#8d9699']);
 b.b(0,'polos',.2,2.5,{c:['#dfe4e6',c]}).b(0,'polos',1,-.3,{w:.9,c:['#dfe4e6',c]}).b(0,'pita',2,-2.5,{w:1.2,h:.6,y:2.6});
 b.o('lokerbesi',-1.95,-2.12,0,{c:[em,c]}).o('lokerbesi',0,-2.12,0,{c:[em,c]}).o('bangkuganti',-1.2,-.9).o('smkerja',-1.75,1.88,PI).o('kursikerja',-1.75,.95,0,{c:[c,'#20262c']}).d('papantulis',0,-2.9,.3).d('jam',0,.9,1.6).d('tanda',0,1.3,2.6,{p:{teks:'WASIT',uk:0},c:[c,em]});
 b.o('shower',2.35,-1.88).o('bilik',2.4,1.62,PI,{c:[c,LS]}).d('tisu',0,2.9,-.3).o('troli',1.5,1.9,H,{s:.8});return lampu(b,[-1,-.9],[-1,1.2],[2,0,H]).D}},
rpria:{n:'Toilet pria',i:'7 × 5 m, 3 bilik, 6 urinoir, 3 wastafel',f(){const b=new B();b.R(0,-3.5,-2.5,3.5,2.5).W(0,1.6,2.5,1.6,1);luar(b);b.dlm(0,-1,0,basah(ty,'#79a5ab'),['terrazzo','#e4e8e6','#2e6f73']);
 b.b(0,'polos',2.55,2.5,{w:1.1,c:['#dfe4e6',ty]}).bs(0,'pita',-2,-2.5,1,-2.5,1,{w:4,h:.6,y:2.6});
 for(const x of[-2.92,-1.94,-.96])b.o('bilik',x,-1.64);b.o('urinoir3',.72,-2.14).o('urinoir3',3.13,-.9,-H).o('wastafel3',-1.7,2.1,PI).d('pengering',0,-3.4,.7).d('pengering',0,-3.4,1.2).d('tisu',0,1.5,1.7).o('srambu',.6,.3,.4).o('stanam2',2.05,1.35,0,{s:.7}).d('tanda',0,1.2,2.6,{p:{teks:'PRIA',uk:0},c:[ty,LS]});
 return lampu(b,[-1.9,.5],[1.4,.1]).D}},
rwanita:{n:'Toilet wanita',i:'8 × 5 m, 5 bilik, meja rias, ganti popok',f(){const b=new B(),c='#c8705a';b.R(0,-4,-2.5,4,2.5).W(0,2,2.5,2,1);luar(b);b.dlm(0,-1,0,basah(c,'#e2a793'),['terrazzo','#f2efe8','#c2684a']);
 b.b(0,'polos',3,2.5,{w:1.1,c:['#dfe4e6',c]}).bs(0,'pita',-2,-2.5,1,-2.5,1,{w:4,h:.6,y:2.6});
 for(let i=0;i<5;i++)b.o('bilik',-3.42+i*.98,-1.64,0,{c:[c,LS]});b.o('wastafel3',-2.2,2.1,PI,{c:['#f3ead8','#b98a55',em]}).o('sotoman',.6,1.7).d('scermin',0,.6,2.4).d('gantibayi',0,3.9,-1.2).d('tisu',0,3.9,-.1).d('pengering',0,-3.9,.7).o('stanam1',3.5,-2.0,0,{s:.8}).o('stanam2',1.6,2.1,0,{s:.6}).d('tanda',0,1.6,2.6,{p:{teks:'WANITA',uk:0},c:[c,LS]});
 return lampu(b,[-2.2,.5],[1.4,.1]).D}},
rdifabel:{n:'Toilet difabel',i:'3 × 3 m, pintu lebar, pegangan di dua sisi',f(){const b=new B(),c='#2f78b5';b.R(0,-1.5,-1.5,1.5,1.5);luar(b);b.dlm(0,0,0,basah(c,'#8bb3d3'),['kotak','#e6ecea','#b4c1c4']);b.b(0,'polos',.7,1.5,{w:1.15,c:['#dfe4e6',c]});b.o('difabel',-.28,-.72).d('pengering',0,1.4,.2).d('tisu',0,1.4,-.5).o('stanam2',-1.1,1.1,0,{s:.55}).d('tanda',0,-.65,1.6,{p:{teks:'DIFABEL',uk:0},c:[c,LS]});return lampu(b,[0,.1]).D}},
rmedis:{n:'Ruang medis',i:'8 × 6 m, dua ranjang, tirai, meja dokter',f(){const b=new B(),c='#3c8f8a';b.R(0,-4,-3,4,3);luar(b);b.dlm(0,0,0,F('cat','#f3f8f6',0,{bawah:c,pm:'cat',pc:'#cfe5e0'}),['vinil','#9cc7c0']);
 b.b(0,'kacad',2.4,3,{w:1.9,h:2.4,c:['#dfe4e6']}).bs(0,'geser',-2.4,-3,1.4,-3,2,{c:['#dfe4e6']});
 b.o('tandu',-3.1,-1.7).o('tiraimedis',-2.05,-1.6,H).o('tandu',-.95,-1.7).o('tiraimedis',.15,-1.6,H).o('pijat',1.3,-1.75).o('timbangan',3.6,-2.6).d('p3k',0,3.9,-.9).o('wastafel',3.62,.6,-H).o('smkerja',-2.4,2.35,PI).o('kursikerja',-2.4,1.35,0,{c:[c,'#20262c']}).o('skmakan',-1.1,1.1,-2.6).o('slaptop',-2.4,2.3,0,{y:.79,dy:.79,s:.75}).o('skursiroda',.2,2.1,-2.6).o('slaci',-3.6,.7,H).d('tanda',0,.7,3.1,{p:{teks:'MEDIS',uk:0},c:[c,LS]}).d('jam',0,-.6,2.9);
 return lampu(b,[-2.4,-1.4],[1.4,-1.4],[-2.4,1.4],[1.4,1.4]).D}},
rpers:{n:'Ruang konferensi pers',i:'12 × 9 m, 32 kursi, latar sponsor, 3 kamera',f(){const b=new B();b.R(0,-6,-4.5,6,4.5);luar(b);b.dlm(0,0,0,F('lamel','#8d6240','#2a1a10',{bawah:'#23282c',pm:'papan',pc:'#6d4a2f'}),['karpet','#33475b']);
 b.b(0,'kacad',4.6,4.5,{w:1.9,c:['#23292d']}).b(0,'polos',-6,-3,{c:['#23292d',nv]});
 b.u(0,'kotak',-4.4,-4.4,4.4,-1.6,'papan','#a8754a').o('latarpers',0,-3.55).o('mejapers',0,-2.1).o('stanam1',-3.1,-3.4).o('stanam1',3.1,-3.4,1);
 for(const z of[.1,1.15,2.2])for(const x of[-2.7,.3])b.o('kursijajar',x,z,PI);b.o('kursijajar',-4.4,3.3,PI).o('kursijajar',-1.4,3.3,PI).o('kamerat',1.1,3.4,PI).o('kamerat',2.2,3.5,PI+.15).o('kamerat',3.2,2.7,PI+.35).d('tv',0,-5.9,.6).d('hurufd',0,5.9,-.6,{p:{teks:'MEDIA',uk:.5,f:0,nyala:1},dy:2.4}).d('tanda',0,3,4.6,{p:{teks:'RUANG PERS',uk:0},c:[nv,LS]});
 return lampu(b,[-3.4,-1.2],[0,-1.2],[3.4,-1.2],[-3.4,2],[0,2],[3.4,2]).D}},
rtaktik:{n:'Ruang taktik',i:'8 × 6 m, layar, papan taktik, 12 kursi',f(){const b=new B(),c='#2f5d4c';b.R(0,-4,-3,4,3);luar(b);b.dlm(0,0,0,F('cat','#e9eee8',0,{bawah:c,pm:'panelklasik',pc:c}),['karpetpola','#31483f','#4f7363']);
 b.b(0,'polos',3.1,3,{c:['#dfe4e6',c]}).bs(0,'geser',4,-1.4,4,1.2,1,{w:2.4});b.d('tv',0,0,-2.9,{s:1.5}).o('papantaktik',-2.7,-2.1,.35).o('spapan',2.7,-2.1,-.35);
 for(const z of[-.1,1,2.1])b.o('kursijajar',-.4,z,PI,{c:[c]});b.o('smeja4',3.3,-.3).d('tanda',0,1.9,3.1,{p:{teks:'RUANG TAKTIK',uk:0},c:[c,LS]}).d('jam',0,-3.9,0);return lampu(b,[-2,-1],[2,-1],[-2,1.6],[2,1.6]).D}},
rpanas:{n:'Ruang pemanasan',i:'12 × 8 m, rumput sintetis, cermin, alat latihan',f(){const b=new B(),c='#d9763a';b.R(0,-6,-4,6,4,4.8);luar(b);b.dlm(0,0,0,F('cat','#f2f3f0',0,{bawah:'#23282c',pm:'sabuk',pc:'#ffffff',pc2:c}),['sintetis','#3f9a4a','#4fae55']);
 b.b(0,'hanggar',0,4,{w:3.6,h:3,c:['#2b3338',c]}).bs(0,'pita',-4,-4,4,-4,2,{w:3.6,h:.8,y:3.4});
 for(const x of[-3.4,-.9,1.6])b.d('cermin',0,x,-3.9);b.o('sepeda',-5.2,-2.7,H).o('sepeda',-5.2,-1.5,H).o('sepeda',-5.2,-.3,H).o('bolar',5.3,-2.6,-H).o('rakbeban',5.4,.4,-H).o('matras',-1.2,-1.6).o('tangga',2.2,.6,H).o('kerucut',-2.6,1.6).o('bangkuganti',-4,3.5,PI).o('bangkuganti',4,3.5,PI).d('tanda',0,-2.9,4.1,{p:{teks:'PEMANASAN',uk:0},c:[c,LS]});
 for(const x of[-3.6,0,3.6])for(const z of[-1.6,1.6])b.g('lpanel',x,z,{h:4.6});return b.D}},
rvip:{n:'Lounge VIP',i:'10 × 7 m, bar, sofa kulit, dinding kaca',f(){const b=new B(),e='#c9a24b';b.R(0,-5,-3.5,5,3.5);luar(b);b.dlm(0,0,0,F('panelklasik','#24352f',0,{bawah:e,atas:e,pm:'marmer',pc:'#23272b',pc2:'#c9a25e'}),['ikan','#8a5a34']);
 b.b(0,'tirai',-1,-3.5,{w:7,h:3.2,c:['#1d2224']}).b(0,'panel',3.6,3.5,{w:1.8,h:2.4,c:[e,'#24352f']});
 b.o('ssofa2',-3.2,-1.9).o('ssofa2',-3.2,1.1,PI).o('smeja1',-3.2,-.4).o('skursi3',-.9,-.4,-H).o('rugp',-3,-.4,0,{c:['#24352f',e]}).o('counter',3.6,-1.4,-H,{c:['#24352f','#8a5a34',e]});for(const z of[-2.4,-1.4,-.4])b.o('sbar',2.0,z,H);b.o('kulkas',4.55,1.2,-H).o('lemaripiala',-.2,3.1,PI).o('stanam1',-4.5,3).o('stanam1',-4.5,-3).o('llantai',-1.1,1.7,2.4).d('slukis',0,-4.9,-.4,{s:1.5}).d('tanda',0,2,3.6,{p:{teks:'LOUNGE VIP',uk:0},c:['#24352f',e]}).g('slamp2',3,-2).g('slamp2',3,-.8).g('lbola',-3.2,-.4);return b.D}},
rmusala:{n:'Musala',i:'8 × 6 m, 12 sajadah, tempat wudu',f(){const b=new B(),c='#2f6f5a';b.R(0,-4,-3,4,3).W(0,2,-3,2,3);luar(b);
 b.dlm(0,-1,0,F('cat','#fbf6ea',0,{bawah:c,atas:em,pm:'kawung',pc:'#f1e6cb',pc2:'#c9a86a'}),['karpet','#d9cdb8']).dlm(0,3,0,basah(c,'#7fae9b'),['kotak','#e6ecea','#a9bab7']);
 b.b(0,'arkad',-1,3,{w:1.8,h:2.6,c:['#f4ead2','#6b3f22']}).b(0,'arkad',3,3,{w:1.1,h:2.4,c:['#f4ead2','#6b3f22']}).b(0,'lubangk',2,1.9,{w:1.1,h:2.3,c:['#f4ead2']}).bs(0,'arka',-4,-1.4,-4,1.2,2,{w:1.2,h:2,y:.7,c:['#f4ead2']}).bs(0,'rosterj',3,-3,3,-3,1,{w:1.2,h:.8,y:2.4,c:['#f1e6cb']});
 b.o('mimbar',1.35,-2.45).o('sajadah',-1.3,-1.2).o('sajadah',-1.3,.1).o('sajadah',-1.3,1.4).o('skabinet',-3.68,-.1,H).o('wudu',3.45,-1.2,-H).d('tanda',0,-2.7,3.1,{p:{teks:'MUSALA',uk:0},c:[c,LS]}).d('jam',0,-1.2,-2.9).g('lrotan',-1.2,0);return lampu(b,[3,0,H]).D}},
rkantin:{n:'Kantin pemain',i:'10 × 7 m, konter saji, 4 meja makan',f(){const b=new B(),c='#e07a3f';b.R(0,-5,-3.5,5,3.5);luar(b);b.dlm(0,0,0,F('cat','#fff6e6',0,{bawah:c,pm:'metro',pc:'#ffffff',pc2:'#e6d6bd'}),['catur','#fbf3e4','#d98a5a']);
 b.b(0,'kacad',3.4,3.5,{w:2,c:['#23292d']}).bs(0,'geser',-3.4,3.5,0,3.5,2).bs(0,'geser',-5,-.2,-5,-.2,1);b.o('counter',-2.4,-2.2,0,{c:[c,'#d9b27c','#ffffff']}).d('menu',0,-2.4,-3.4).o('kulkas',.9,-3).o('mesin',2.1,-3.05).o('skopi',4.35,-1.6,-H);
 for(const[x,z]of[[-3.1,1.6],[-.3,1.6],[2.7,1.0],[1.5,-1.0]])b.o('smbundar',x,z).o('skmakan',x-1,z,H).o('skmakan',x+1,z,-H);b.o('stanam1',4.5,-3).o('sampah',4.55,1.8,-H,{s:.8}).g('slamp1',-2.4,-1.8).g('slamp1',-3.1,1.6).g('slamp1',-.3,1.6).g('slamp1',2.4,.6).d('tanda',0,1.9,3.6,{p:{teks:'KANTIN',uk:0},c:[c,LS]});return b.D}},
rmanajer:{n:'Kantor manajer',i:'6 × 5 m, meja kerja, sofa tamu, rak piala',f(){const b=new B(),c='#7b2f36';b.R(0,-3,-2.5,3,2.5);luar(b);b.dlm(0,0,0,F('cat','#efe6d6',0,{bawah:'#5a3420',atas:'#5a3420',pm:'panelklasik',pc:'#7a4b30'}),['parket','#a86f3c']);
 b.b(0,'panel',2.1,2.5,{c:['#5a3420','#7a4b30']}).b(0,'kisi',-.6,-2.5,{w:2.4,h:1.6,c:['#5a3420']});b.o('rugp',-.6,-.6,0,{c:[c,em]}).o('smkerja',-.6,-1.0).o('kursikerja',-.6,-1.95,0,{c:[c,'#20262c']}).o('slaptop',-.6,-1.0,PI,{y:.79,dy:.79,s:.75}).o('slampum',-1.35,-1.05,2,{y:.79,dy:.79,s:.8}).o('skursi2',-1.3,.5,PI).o('skursi2',.2,.5,PI).o('rakbuku',-2.65,1.3,H).o('lemaripiala',2.6,-1.1,-H).d('jerseybingkai',0,-1,2.4,{c:['#5a3420',c,LS]}).d('slukis',0,.4,2.4).o('stanam1',-2.5,-2).d('tanda',0,1.1,2.6,{p:{teks:'MANAJER',uk:0},c:['#5a3420',em]});return lampu(b,[-1.2,.2],[1.4,.2]).D}},
rgudang:{n:'Gudang alat',i:'6 × 5 m, rak besi, bola, gawang kecil',f(){const b=new B();b.R(0,-3,-2.5,3,2.5);luar(b);b.dlm(0,0,0,F('beton','#d8d5cd',0,{bawah:'#f2a541'}),['betonhalus','#a8a49c']);b.b(0,'rolling',.9,2.5,{w:2.8,h:2.7,c:['#39434a','#f2a541']});
 b.o('srak2',-1.6,-2.08).o('srak2',.95,-2.08).o('skardus',-.3,1.9,.3).o('bolar',-2.45,.2,H).o('kerucut',.4,-.2,0,{s:.7}).o('stroli',2.4,-.5,-H).o('speti',2.4,-2.1,.1).o('speti',2.4,.9,H).o('sapar',-.95,2.2,PI).o('sbolaasli',-.6,-.9).d('jam',0,-2.9,1.6).d('tanda',0,-1.4,2.6,{p:{teks:'GUDANG ALAT',uk:0},c:['#39434a','#f2a541']});return lampu(b,[-1,0],[1.4,0]).D}},
};
