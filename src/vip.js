// Deretan ruang VIP di tribun: kotak berdinding kaca dengan balkon kursinya sendiri. Depan menghadap +z, lantainya di y 0.
import{Kit}from'./kit.js';import{mix}from'./bahan.js';
export const VIP={letak:{tanpa:'Tanpa ruang VIP',antara:'Di antara tingkat',puncak:'Di puncak tribun',semua:'Di semua tingkat'},gaya:{modern:'Modern gelap',kayu:'Kayu hangat',marmer:'Marmer emas',klub:'Warna klub'},muka:{buka:'Pintu kaca terbuka',tutup:'Kaca penuh',teras:'Tanpa kaca'},isi:{campur:'Bergantian',sofa:'Sofa santai',makan:'Meja makan',bar:'Bar menghadap lapangan'}};
// dinding, dinding aksen, lantai, kain, kayu, logam
export const warnaVip=(g,c1,c2)=>({modern:['#3a4146','#23292d','#4b5156','#8d979c','#5b4534','#c4cacd'],kayu:['#d9c4a2','#7d5433','#6a4a32','#c98f4e','#8a5f3a','#c9a24b'],marmer:['#f3f0ea','#e3ded4','#c9b9a2','#7f2338','#efece6','#d2a640'],klub:['#eef0f1',c1,mix(c1,'#1b2126',.62),mix(c1,'#000000',.15),'#d6bd96',c2]}[g]||['#3a4146','#23292d','#4b5156','#8d979c','#5b4534','#c4cacd']);
const kursi=(k,x,z,r,W)=>{const K=new Kit();K.b('k',W[3],.5,.12,.48,0,.4,0,{r:.04}).b('k',W[3],.5,.5,.1,0,.48,-.2,{r:.04,rx:-.1}).b('l',W[5],.05,.4,.05,0,0,0,{r:0}).b('l',W[5],.4,.03,.4,0,0,0,{r:0});k.gabung(K,x,0,z,r)};
const bangkuB=(k,x,z,W)=>{k.b('k',W[3],.38,.09,.38,x,.72,z,{r:.03}).b('k',W[3],.38,.22,.05,x,.8,z+.17,{r:.02}).b('l',W[5],.05,.72,.05,x,0,z,{r:0}).b('l',W[5],.36,.03,.36,x,0,z,{r:0})};
const sofa=(k,x,z,r,l,W)=>{const K=new Kit();K.b('k',W[3],l,.3,.8,0,.12,0,{r:.07}).b('k',W[3],l,.5,.2,0,.36,-.32,{r:.07});for(const s of[-1,1])K.b('k',W[3],.18,.46,.8,s*(l/2-.09),.12,0,{r:.06}).b('k',W[5],.36,.34,.12,s*(l/2-.42),.44,-.14,{r:.05,rx:-.25});k.gabung(K,x,0,z,r)};
export const isiVip=(w,d,g,jenis,c1,c2,no)=>{const k=new Kit([c1,c2]),W=warnaVip(g,c1,c2),x0=-w/2+.1,x1=w/2-.1,b=-d+.12,emas=W[5];
 // dinding belakang: panel, pintu, konter saji, layar
 k.b('w',W[4],.92,2.1,.06,x1-.62,0,b+.03,{r:.01}).b('l',emas,.04,.26,.05,x1-1,.95,b+.09,{r:0});
 const lk=Math.min(2.6,w-1.7),xk=x0+lk/2+.05;k.b('w',W[4],lk,.86,.56,xk,0,b+.3,{r:.015}).b('m',g==='modern'?'#e9ecec':'#f6f2ea',lk+.05,.05,.62,xk,.86,b+.31,{r:.01}).b('h','#ffdca6',lk-.1,.03,.03,xk,1.42,b+.12,{r:0}).b('w',W[4],lk,.05,.3,xk,1.46,b+.16,{r:0});
 for(let i=0;i<Math.floor(lk/.34);i++){const x=x0+.25+i*.34;i%3===0?k.b('m','#fff',.26,.03,.26,x,.92,b+.32,{r:0}).b('m',['#d98a3a','#7fa14a','#c8553d'][i/3%3|0],.18,.07,.18,x,.95,b+.32,{r:.03}):k.b('g',['#2f5a3c','#7a2230','#c9a24b'][i%3],.075,.3,.075,x,1.51,b+.16,{r:.02}).b('a','#dff0f2',.07,.13,.07,x,.91,b+.24,{r:0})}
 // lampu gantung dan garis cahaya
 for(const s of w>4.4?[-1,0,1]:[-.7,.7])k.b('l',emas,.015,.5,.015,s*w*.22,2.1,-d*.5,{r:0}).b('h','#ffe2b0',.16,.16,.16,s*w*.22,1.95,-d*.5,{r:.07});
 k.b('h','#fff0d6',w-.5,.03,.05,0,2.6,-.45,{r:0}).b('h','#fff0d6',w-.5,.03,.05,0,2.6,b+.75,{r:0});
 // televisi di dinding samping
 k.b('m','#14181b',.05,.72,1.24,x0+.04,1.2,-d*.45,{r:.01}).b('h','#4a9a58',.02,.62,1.12,x0+.075,1.25,-d*.45,{r:0}).b('h','#eaf4ea',.022,.62,.02,x0+.076,1.25,-d*.45,{r:0});
 const tg=-d*.46;
 if(jenis==='makan'){const l=Math.min(3.4,w-1.6);k.b('w',W[4],l,.06,.95,.15,.72,tg,{r:.02});for(const s of[-1,1])k.b('l',emas,.07,.72,.6,.15+s*(l/2-.35),0,tg,{r:0});const n=Math.max(2,Math.floor(l/.72));for(let i=0;i<n;i++){const x=.15-l/2+(i+.5)*l/n;kursi(k,x,tg-.75,0,W);kursi(k,x,tg+.75,Math.PI,W);for(const s of[-1,1])k.b('m','#ffffff',.24,.02,.24,x,.78,tg+s*.28,{r:0}).b('a','#dff0f2',.06,.14,.06,x+.17,.78,tg+s*.2,{r:0})}k.b('m','#3f7a45',.3,.24,.2,.15,.78,tg,{r:.08})}
 else if(jenis==='bar'){const n=Math.max(3,Math.floor((w-.8)/.7));k.b('w',W[4],w-.5,.06,.42,0,1.02,-.62,{r:.015});for(const s of[-1,1])k.b('l',emas,.06,1.02,.3,s*(w/2-.55),0,-.62,{r:0});for(let i=0;i<n;i++){const x=-w/2+.4+(i+.5)*(w-.8)/n;bangkuB(k,x,-1.12,W);if(i%2)k.b('a','#f0c766',.07,.15,.07,x,1.08,-.6,{r:0})}sofa(k,x1-.55,tg-.35,-Math.PI/2,1.7,W);k.b('m',W[1],.6,.36,.6,x1-1.5,0,tg-.35,{r:.05})}
 else{k.b('k',mix(W[3],W[2],.55),Math.min(3,w-1),.02,2,.1,.005,tg,{r:0});sofa(k,.1,tg-.75,0,Math.min(2.3,w-1.4),W);if(w>4)sofa(k,x1-.55,tg+.35,-Math.PI/2,1.3,W);k.b('m',W[1],1,.05,.6,.1,.34,tg+.25,{r:.02}).b('l',emas,.7,.34,.36,.1,0,tg+.25,{r:.02}).b('m','#3f7a45',.16,.2,.16,.3,.39,tg+.25,{r:.06}).b('m','#fff',.24,.02,.24,-.1,.39,tg+.25,{r:0});if(w>3.4)k.b('m',W[1],.34,.4,.34,x0+.35,0,-.5,{r:.04}).b('m','#4d8a4a',.46,.7,.46,x0+.35,.4,-.5,{r:.2})}
 return k};
