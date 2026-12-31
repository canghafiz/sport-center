// Roda bundar buatan sendiri: ban, pelek menurut jenis kendaraan, rem, dan rongga gelap di balik spatbor.
// Sumbu roda dibuat tegak (y keluar), lalu direbahkan ke sisi kendaraan.
import*as THREE from'three';import{Kit}from'./kit.js';
const PI=Math.PI,TAU=PI*2,V=(x,y)=>new THREE.Vector2(x,y);
// jendela antar jari: ri..ro, tebal setengah jari di dalam dan luar, tw puntiran
const BB=(K,m,c,p,x,y,z,o)=>K.bubut(m,c,p.reverse(),x,y,z,o);
const jdl=(a0,a1,ri,ro,wi,wo,tw=0)=>{const p=[],o=Math.asin(wo/ro),i=Math.asin(Math.min(.95,wi/ri)),n=7;let b0=a0+i,b1=a1-i;if(b1-b0<.05){const m=(b0+b1)/2;b0=m-.025;b1=m+.025}
 const sd=(ro-ri)*.1,c0=a0+o,c1=a1-o,da=Math.min(.09,(c1-c0)*.2);for(let k=0;k<=n;k++){const e=k/n,a=c0+(c1-c0)*e,r=ro-(k===0||k===n?sd:0);p.push([Math.cos(a+tw)*r,Math.sin(a+tw)*r]);if(k===0)p.push([Math.cos(c0+da+tw)*(ro-sd*.2),Math.sin(c0+da+tw)*(ro-sd*.2)]);if(k===n-1)p.push([Math.cos(c1-da+tw)*(ro-sd*.2),Math.sin(c1-da+tw)*(ro-sd*.2)])}
 // urutkan sudutnya supaya tidak bersilang, sisi dalam menyusul
 const L=p.sort((u,v)=>{const f=q=>{let z=Math.atan2(q[1],q[0])-(a0+a1)/2-tw;while(z>PI)z-=TAU;while(z<-PI)z+=TAU;return z};return f(u)-f(v)});const D=[];for(let k=3;k>=0;k--){const a=b0+(b1-b0)*k/3;D.push([Math.cos(a)*ri,Math.sin(a)*ri])}
 if(tw){const s=(a,b)=>{const O=[];for(let k=1;k<6;k++){const e=k/6,ra=Math.hypot(...a),rb=Math.hypot(...b);let u=Math.atan2(a[1],a[0]),v=Math.atan2(b[1],b[0]);while(v-u>PI)v-=TAU;while(v-u<-PI)v+=TAU;const r=ra+(rb-ra)*e,g=u+(v-u)*(e*e*.5+e*.5);O.push([Math.cos(g)*r,Math.sin(g)*r])}return O};return[...L,...s(L.at(-1),D[0]),...D,...s(D.at(-1),L[0])]}return[...L,...D]};
const lbg=(r,rr,n,f=0)=>Array.from({length:n},(_,i)=>{const a=(i+f)*TAU/n;return Array.from({length:14},(_,k)=>[Math.cos(a)*r+Math.cos(k*TAU/14)*rr,Math.sin(a)*r+Math.sin(k*TAU/14)*rr])});
// muka pelek satu lempeng berlubang, dicekungkan ke arah poros
const muka=(K,m,c,R,H,t,y,cek,bb=.007)=>{const s=new THREE.Shape();s.absarc(0,0,R,0,TAU);for(const h of H)s.holes.push(new THREE.Path(h.map(q=>V(...q))));const b=Math.min(bb,t*.3),g=new THREE.ExtrudeGeometry(s,{depth:t-2*b,bevelEnabled:true,bevelSize:b,bevelThickness:b,bevelOffset:-b,bevelSegments:2,curveSegments:40});g.rotateX(-PI/2);const p=g.attributes.position;for(let i=0;i<p.count;i++){const r=Math.min(1,Math.hypot(p.getX(i),p.getZ(i))/R);p.setY(i,p.getY(i)+y-cek*(1-r*r))}g.computeVertexNormals();K.geo(m,c,g)};
const bau=(K,r,n,y,e,c='#c9ced1')=>{for(let i=0;i<n;i++){const a=i*TAU/n;K.s('l',c,e,e,.018,Math.cos(a)*r,y,Math.sin(a)*r,{n:6})}};
// jenis pelek: P pelek/ban, warna, dan penggambar mukanya
const JP={
 ganda:{p:.70,c:'#d5dadd',f:(K,r,y,c)=>{const H=[],n=5;for(let i=0;i<n;i++){const a=i*TAU/n,q=.17;H.push(jdl(a-q,a+q,r*.42,r*.9,r*.035,r*.035));H.push(jdl(a+q,a+TAU/n-q,r*.3,r*.9,r*.035,r*.035))}muka(K,'l',c,r*.97,H,.034,y,.045)}},
 lima:{p:.70,c:'#aeb5ba',f:(K,r,y,c)=>{muka(K,'l',c,r*.97,Array.from({length:5},(_,i)=>jdl(i*TAU/5,(i+1)*TAU/5,r*.3,r*.9,r*.11,r*.085)),.036,y,.05)}},
 banyak:{p:.72,c:'#6f767c',f:(K,r,y,c)=>{const H=[],n=10;for(let i=0;i<n;i++){const a=i*TAU/n;H.push(jdl(a-.13,a+.13,r*.46,r*.91,r*.026,r*.028));H.push(jdl(a+.13,a+TAU/n-.13,r*.34,r*.91,r*.03,r*.03))}muka(K,'l',c,r*.97,H,.032,y,.05,.0035)}},
 turbin:{p:.73,c:'#8d959b',f:(K,r,y,c)=>{muka(K,'l',c,r*.97,Array.from({length:9},(_,i)=>jdl(i*TAU/9,(i+1)*TAU/9,r*.3,r*.9,r*.05,r*.075,.42)),.032,y,.04)}},
 baja:{p:.62,c:'#e4e4df',f:(K,r,y,c)=>{muka(K,'m',c,r*.97,lbg(r*.7,r*.1,8),.02,y-.02,.03);BB(K,'m',c,[[r*.02,.05],[r*.24,.045],[r*.3,.0]],0,y-.045,0,{n:32});bau(K,r*.4,5,y-.035,.013)}},
 krom:{p:.64,c:'#e8ecee',f:(K,r,y,c)=>{muka(K,'c',c,r*.97,Array.from({length:5},(_,i)=>jdl(i*TAU/5,(i+1)*TAU/5,r*.36,r*.8,r*.16,r*.2)),.034,y,.03);BB(K,'c','#f0f2f3',[[.001,.045],[r*.12,.04],[r*.2,.022],[r*.24,0]],0,y-.03,0,{n:32})}},
 dop:{p:.62,c:'#eceae2',f:(K,r,y,c)=>{BB(K,'m',c,[[r*.4,-.02],[r*.6,-.012],[r*.84,-.03],[r*.97,.0]],0,y,0,{n:48});BB(K,'c','#eef1f2',[[.001,.05],[r*.14,.047],[r*.3,.035],[r*.42,.012],[r*.5,-.02]],0,y,0,{n:48})}},
 kayu:{p:.80,c:'#b98a4e',lis:'#c9a24a',f:(K,r,y,c)=>{for(let i=0;i<12;i++){const a=i*TAU/12;K.bilah('m',c,[Math.cos(a)*r*.12,y-.05,Math.sin(a)*r*.12],[Math.cos(a)*r*.96,y-.05,Math.sin(a)*r*.96],r*.036,{n:10})}BB(K,'l','#c9a24a',[[.001,.06],[r*.1,.055],[r*.13,.03],[r*.22,.02],[r*.23,-.02]],0,y-.05,0,{n:32});bau(K,r*.18,6,y-.03,.008,'#8a6a2a')}},
 truk:{p:.565,c:'#c3c9cd',f:(K,r,y,c,bl)=>{const d=bl?.13:.02;BB(K,'l',c,[[r*.62,-d-.012],[r*.8,-d+.004],[r*.9,-.05],[r*.97,0]],0,y,0,{n:56});muka(K,'l',c,r*.78,lbg(r*.62,r*.075,10,.5),.014,y-d-.004,0);bau(K,r*.42,10,y-d+.008,.016,'#dfe3e5');BB(K,'l',bl?'#8f969b':'#dfe3e5',bl?[[.001,.11],[r*.2,.105],[r*.25,.09],[r*.27,-.0]]:[[.001,.055],[r*.18,.05],[r*.27,.03],[r*.3,-.0]],0,y-d,0,{n:40})}},
 trukcat:{p:.565,c:'#e9e6dc',f:(K,r,y,c,bl)=>JP.truk.f(K,r,y,c,bl)}};
export const JR={coupe:'banyak',jip:'baja',terbuka:'kayu',bulat:'trukcat',sedang:'trukcat',sekolah:'trukcat',klasik:'trukcat',kota:'trukcat'};
const WR={coupe:'#7a8187',jip:'#ecebe6',bulat:'#d8d8d2',sekolah:'#22272b'};
const kaliper={coupe:'#2457b5'};
const satu=(K,md,bus,r,w,bl)=>{const J=JP[JR[md]||(bus?'truk':'lima')],c=WR[md]||J.c,p=r*J.p,h=w/2,tb=r-p,n=64;
 // ban: dinding samping menggembung, bahu membulat, alur telapak
 const alur=[];for(const e of w>.2?[-.5,-.17,.17,.5]:[-.3,.3]){const y=e*h*1.1,g=.009;alur.push([r,y-g*1.4],[r-.011,y-g],[r-.011,y+g],[r,y+g*1.4])}
 K.geo('m','#17191b',new THREE.LatheGeometry([[p*.97,-h*.8],[p+tb*.2,-h*.97],[p+tb*.52,-h*1.02],[p+tb*.8,-h*.93],[r-.013,-h*.8],[r-.002,-h*.7],...alur,[r-.002,h*.7],[r-.013,h*.8],[p+tb*.8,h*.93],[p+tb*.66,h*1.0],[p+tb*.6,h*1.035],[p+tb*.5,h*1.03],[p+tb*.42,h*1.01],[p+tb*.2,h*.97],[p*.97,h*.8]].map(q=>V(...q)),n));
 // bibir dan tabung pelek
 const lp=J.lis||c,y=h*.9;K.geo('l',lp,new THREE.LatheGeometry([[p*1.03,y-.012],[p*1.035,y+.004],[p*1.01,y+.01],[p*.975,y],[p*.95,y-.02],[p*.94,-h*.7]].map(q=>V(...q)),n));
 K.geo('d','#0c0d0e',new THREE.CylinderGeometry(p*.96,p*.96,.01,40),0,-h*.7,0);
 if(!bus){K.s('l','#7d8488',p*.72,p*.72,.022,0,-h*.35,0,{n:48});if(kaliper[md]){const g=new THREE.RingGeometry(p*.46,p*.84,16,1,-.5,1);const s=new THREE.Shape();s.absarc(0,0,p*.82,-.5,.5);s.absarc(0,0,p*.48,.5,-.5,true);const e=new THREE.ExtrudeGeometry(s,{depth:.05,bevelEnabled:false,curveSegments:12});e.rotateX(-PI/2);K.geo('m',kaliper[md],e,0,-h*.3,0);g.dispose()}}
 J.f(K,p,y-.012,c,bl)};
const jauhR=(K,md,bus,r,w)=>{const J=JP[JR[md]||(bus?'truk':'lima')],c=WR[md]||J.c,p=r*J.p,h=w/2;K.geo('m','#17191b',new THREE.LatheGeometry([[p*.9,-h],[r*.93,-h],[r,-h*.7],[r,h*.7],[r*.93,h],[p,h]].map(q=>V(...q)),24));K.geo('m',c,new THREE.LatheGeometry([[p,h],[p*.86,h*.8],[p*.8,h*.5]].map(q=>V(...q)),24));K.geo('m',/kayu|truk/.test(JR[md]||'truk')&&bus?c:'#3a3f43',new THREE.CylinderGeometry(p*.82,p*.82,.02,20),0,h*.5,0);K.geo('m',c,new THREE.CylinderGeometry(p*.3,p*.3,.02,12),0,h*.58,0);if(!bus)for(let i=0;i<5;i++){const a=i*TAU/5;K.bilah('m',c,[0,h*.6,0],[Math.cos(a)*p*.84,h*.66,Math.sin(a)*p*.84],p*.075,{kotak:1})}};
// rd: [z, jari-jari, x dalam, x luar] tiap sumbu
const SIAP={};export const bagianRoda=(md,bus,rd,jauh)=>SIAP[md+jauh]??=(()=>{const T=new Kit([]);T.ao=0;rd.forEach(([z,r,x0,x1],i)=>{const lb=x1-x0,mx=bus?(md==='terbuka'?.12:0?.2:.29):Math.min(.3,.2+r*.2),ganda=bus&&lb>.45,w=ganda?.27:Math.min(mx,Math.max(.16,lb)),K=new Kit([]);K.ao=0;(jauh?jauhR:satu)(K,md,bus,r,w,i<rd.length-1&&bus);
  if(ganda&&!jauh){const g=new THREE.LatheGeometry([[r*.6,-.13],[r*.92,-.135],[r-.01,-.11],[r,-.09],[r,.09],[r-.01,.11],[r*.92,.135],[r*.6,.13]].map(q=>V(...q)),40);K.geo('m','#141618',g,0,-.31,0)}
  // rongga spatbor
  const R=r*(jauh?1.12:1.17),d=Math.max(.2,ganda?.62:w+.06);K.geo('d','#0a0b0c',new THREE.CircleGeometry(R,jauh?14:32).rotateX(-PI/2),0,w/2-d,0);
  const bb={tingkat:[.66,.055,.05]}[md];if(bb&&!jauh){for(const s of[-1,1]){const g=new THREE.TorusGeometry(bb[0],bb[1],10,40,PI*1.06).rotateZ(-PI*.03).rotateY(PI/2);g.translate(s*(x1+.0),r+(md==='hongkong'?.04:0),z);T.geo('m','#121416',g)}}
  for(const s of[-1,1]){const M=new THREE.Matrix4().makeRotationZ(-s*PI/2);if(s<0)M.multiply(new THREE.Matrix4().makeRotationY(PI));M.setPosition(s*(x1-w/2),r,z);for(const[m,G]of K.P){if(!T.P.has(m))T.P.set(m,[]);for(const g of G)T.P.get(m).push(g.clone().applyMatrix4(M))}
   if(!jauh)T.geo('d','#0a0b0c',new THREE.CylinderGeometry(R,R,d-.09,28,1,true,0,PI).rotateZ(PI/2).rotateX(-PI/2+PI/2),s*(x1-.09-(d-.09)/2),r,z)}});
 return T.bagian().map(q=>({...q,pinjam:1}))})();
