/* jaula3d.js: maqueta 3D interactiva de la jaula y del gabinete (Proyecto codorniz).
   Medidas en mm. Las de la jaula y las del animal son supuestos; las de la caja salen de la PCB.
   Usa three.js 0.128, que se descarga recien cuando la maqueta esta por entrar en pantalla.
   Los textos estan en espanol y EN tiene su version en ingles (la pagina avisa con "langchange"). */
(() => {
'use strict';
const root=document.getElementById('cage3d');
if(!root)return;
const CDN='https://cdn.jsdelivr.net/npm/three@0.128.0/';
const LIBS=[['build/three.min.js','sha384-CI3ELBVUz9XQO+97x6nwMDPosPR5XvsxW2ua7N1Xeygeh1IxtgqtCkGfQY9WWdHu'],['examples/js/controls/OrbitControls.js','sha384-wagZhIFgY4hD+7awjQjR4e2E294y6J2HSnd8eTNc15ZubTeQeVRZwhQJ+W6hnBsf']];
const TEX=root.dataset.board;
const $=k=>root.querySelector('[data-c3="'+k+'"]');
const EN={'Cargando la maqueta…':'Loading the model…',
'No se pudo cargar la maqueta 3D. Hace falta conexión a internet y un navegador con WebGL.':'The 3D model could not be loaded. It needs an internet connection and a browser with WebGL.',
'Panel solar 10 W':'10 W solar panel','Antena LTE':'LTE antenna','Caja: cámara, PIR y sirena':'Box: camera, PIR and siren','Traba de la puerta':'Door latch','Barrera B1':'Beam B1','Barrera B2':'Beam B2','Cebo':'Bait',
'Ventana LED IR':'IR LED window','Ventana cámara':'Camera window','Sirena':'Siren','PIR':'PIR','Prensacables':'Cable glands','SMA antena LTE':'LTE antenna SMA','Membrana de ventilación':'Vent membrane','240 mm':'240 mm','200 mm':'200 mm','85 mm':'85 mm',
'Batería LiFePO4 12 Ah':'LiFePO4 battery, 12 Ah','Placa 140 × 100 mm':'PCB, 140 × 100 mm','Cámara':'Camera','LED IR':'IR LEDs','Puerta y auxiliar':'Door and auxiliary','Barreras y PIR':'Beams and PIR','SIM':'SIM','Tapa trasera':'Rear cover','Puente impreso':'Printed bridge','Ventanas':'Windows',
'La puerta está arriba, sostenida por la traba. Arrastrá para girar.':'The door is up, held by the latch. Drag to rotate.',
'La cara que mira a la jaula: sirena, PIR, ventana de los LED y ventana de la cámara.':'The side facing the cage: siren, PIR, LED window and camera window.',
'La tapa baja con la placa: conectores, SIM y llave de mantenimiento quedan a mano.':'The cover folds down with the board, so connectors, SIM and maintenance switch are within reach.',
'De atrás hacia adelante: tapa, puente, placa con cámara, cuerpo con batería y ventanas.':'Back to front: cover, bridge, board with camera, body with battery, and windows.'};
const tr=s=>document.documentElement.lang==='es'?s:(EN[s]||s);
let said='';
const say=s=>{said=s;const t=tr(s);if($('msg').textContent!==t)$('msg').textContent=t};
document.addEventListener('langchange',()=>{if(said)say(said)});
let started=false;
const load=([u,h])=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=CDN+u;s.integrity=h;s.crossOrigin='anonymous';s.onload=ok;s.onerror=no;document.head.append(s)});
async function start(){
 if(started)return;started=true;say('Cargando la maqueta…');
 try{await load(LIBS[0]);await load(LIBS[1]);init();root.classList.add('is-live')}
 catch(e){console.warn(e);say('No se pudo cargar la maqueta 3D. Hace falta conexión a internet y un navegador con WebGL.')}
}
if('IntersectionObserver'in window){const io=new IntersectionObserver(e=>{if(e.some(x=>x.isIntersecting)){io.disconnect();start()}},{rootMargin:'300px'});io.observe(root)}else start();

function init(){
const C={e:'#B3392B',a:'#6C151E',s:'#4F7A1E',d:'#2563A8',n:'#77756a'};
// ---------- medidas de la caja (mm). x: derecha vista desde la jaula, y: arriba, z: hacia la jaula
const B={w:240,h:200,d:85,t:3},P={x:83,y:162,z:54},TILT=20*Math.PI/180;
const LW={x:148.6,y:158.2,w:62,h:48},CW={x:194,y:174,r:9.5},BAT={x:9,y:3,z:8,w:36,h:75,d:68};
const SIR={x:40,y:125,r:21},PIRW={x:40,y:180,r:6};
const B1=60,B2=250;
// x, y, ancho, alto en la placa (de codorniz.kicad_pcb) y altura nominal
const COMP=[[1.2,8.6,10,11,11],[.8,22.8,9,17,18],[0,43.8,8.5,9.5,3.3],[.6,57.3,12.3,12.6,9],[.6,73.2,12.3,12.6,9],[15.4,86.6,12.6,12.4,9],[31.9,86.6,12.6,12.4,9],[49.3,89.6,12.4,9.5,7.5],[65.6,89.6,15.8,9.5,7.5],[84.8,89.6,19.4,9.5,7.5],[111.8,89.6,19.4,9.5,7.5],[58.4,62,10.4,10.4,10.2],[70.4,62,10.4,10.4,10.2],[29.2,57.8,8.5,8.5,10.2],[29.2,68.8,8.5,8.5,10.2],[121.8,68.6,8.5,8.5,10.2],[114,5.2,25.4,18,3.2],[106,40.5,24,24,2.5],[62.5,41.8,7.2,7.2,4],[57.3,8.4,6.6,6.5,4.5],[40.4,33,6,5.6,3],[79.5,1.5,12.6,11.4,1.8],[82.8,50.7,14.6,12.6,1.5],[96,1,15.2,5.8,2],[44.2,1.4,6.8,3,2],[133.8,57,4.5,8,2.9]];
const LED=[[72.5,3.8],[65.6,3.8],[58.8,3.8]];
// ---------- escena
const V=(x,y,z)=>new THREE.Vector3(x,y,z),AX=V(1,0,0),stage=$('stage'),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const rd=new THREE.WebGLRenderer({antialias:true});
rd.setPixelRatio(Math.min(devicePixelRatio,2));rd.shadowMap.enabled=true;rd.shadowMap.type=THREE.PCFSoftShadowMap;rd.outputEncoding=THREE.sRGBEncoding;
rd.domElement.setAttribute('aria-hidden','true');stage.prepend(rd.domElement);
let dirty=1;
const sc=new THREE.Scene(),cam=new THREE.PerspectiveCamera(36,1,20,20000);
const oc=new THREE.OrbitControls(cam,rd.domElement);oc.maxPolarAngle=Math.PI*.56;oc.minDistance=250;oc.maxDistance=6000;oc.enableZoom=false;oc.enablePan=false;
// En pantallas tactiles el gesto vertical sigue moviendo la pagina; el horizontal gira la maqueta.
rd.domElement.style.touchAction='pan-y';let tx=null;
rd.domElement.addEventListener('pointerdown',e=>{if(e.pointerType==='touch'){oc.enabled=false;tx=e.clientX}},true);
rd.domElement.addEventListener('pointermove',e=>{if(tx===null||e.pointerType!=='touch')return;const o=cam.position.clone().sub(oc.target).applyAxisAngle(V(0,1,0),(tx-e.clientX)*.008);tx=e.clientX;cam.position.copy(oc.target).add(o);oc.update();dirty=1});
for(const n of['pointerup','pointercancel'])rd.domElement.addEventListener(n,()=>{tx=null});
rd.domElement.addEventListener('touchstart',()=>{oc.enabled=false},{capture:true,passive:true});
const hemi=new THREE.HemisphereLight(0xffffff,0xb5a67a,.75),sun=new THREE.DirectionalLight(0xfff3da,.85);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-1500,right:1500,top:1500,bottom:-1500,near:100,far:7000});sun.shadow.bias=-.0006;sc.add(hemi,sun,sun.target);
const K=c=>new THREE.Color(c).convertSRGBToLinear(),M=(c,o={})=>new THREE.MeshStandardMaterial({color:K(c),roughness:.6,metalness:.05,...o});
const m={steel:M(0xa9b1b4,{metalness:.25,roughness:.45}),dark:M(0x2f3130),body:M(0xdadcd6),lid:M(0xc9cdc6),glass:M(0x9cc4e6,{transparent:true,opacity:.35,roughness:.1}),bat:M(0xd0402f),brass:M(0xd9a83a),grn:M(0x58b37b),pcb:M(0x1f4a35),asa:M(0x55595a),wht:M(0xf3f3ee),sol:M(0x1d3160,{metalness:.2,roughness:.3}),mag:M(0xb0267f),s:M(0x5c8a12),d:M(0x2563c0),fur:M(0xc06a2c),furd:M(0x3a2a20),ground:M(0xa3aea6,{roughness:1}),bait:M(0x8d4b2a),hot:M(0xe5401c),floor:M(0x9a9e97,{roughness:.9})};
const tex=new THREE.TextureLoader().load(TEX,()=>dirty=1);tex.encoding=THREE.sRGBEncoding;tex.anisotropy=8;const mTex=new THREE.MeshStandardMaterial({map:tex,roughness:.7});
const add=(g,geo,mat,x,y,z,sh=1)=>{const o=new THREE.Mesh(geo,mat);o.position.set(x,y,z);o.castShadow=o.receiveShadow=!!sh;g.add(o);return o};
const box=(g,x,y,z,w,h,d,mat,sh)=>add(g,new THREE.BoxGeometry(w,h,d),mat,x+w/2,y+h/2,z+d/2,sh);
const cyl=(g,x,y,z,r,l,mat,ax='y',r2=r)=>{const o=add(g,new THREE.CylinderGeometry(r,r2,l,28),mat,x,y,z);if(ax=='z')o.rotation.x=Math.PI/2;if(ax=='x')o.rotation.z=Math.PI/2;return o};
const ground=add(sc,new THREE.CircleGeometry(9000,48),m.ground,0,-1,0);ground.rotation.x=-Math.PI/2;ground.castShadow=false;

// caja: se arma una sola vez
const G=()=>new THREE.Group(),boxG=G(),lidG=G(),lidP=G(),brk=G(),pcbG=G(),winG=G(),batG=G(),inC=G();
sc.add(boxG);boxG.add(lidG,winG,batG,inC);lidG.add(lidP,brk,pcbG);
{const t=B.t,b=G();boxG.add(b);
box(b,0,0,4,B.w,t,B.d-4,m.body);box(b,0,B.h-t,4,B.w,t,B.d-4,m.body);box(b,0,t,4,t,B.h-2*t,B.d-4,m.body);box(b,B.w-t,t,4,t,B.h-2*t,B.d-4,m.body);
const s=new THREE.Shape();s.moveTo(t,t);s.lineTo(B.w-t,t);s.lineTo(B.w-t,B.h-t);s.lineTo(t,B.h-t);
const h=new THREE.Path(),a=LW.x-LW.w/2,c=LW.y-LW.h/2;h.moveTo(a,c);h.lineTo(a,c+LW.h);h.lineTo(a+LW.w,c+LW.h);h.lineTo(a+LW.w,c);s.holes.push(h);
for(const[x,y,rr]of[[CW.x,CW.y,CW.r],[SIR.x,SIR.y,15],[PIRW.x,PIRW.y,PIRW.r]]){const k=new THREE.Path();k.absarc(x,y,rr,0,Math.PI*2,true);s.holes.push(k)}
add(b,new THREE.ExtrudeGeometry(s,{depth:t,bevelEnabled:false}),m.body,0,0,B.d-t);
box(b,181.5,140,62,1.5,55,20,m.dark);
box(winG,a-3,c-3,B.d,LW.w+4,LW.h+6,2,m.glass,0);cyl(winG,CW.x,CW.y,B.d+1.5,CW.r+1.5,2,m.glass,'z').castShadow=false;
for(let i=0;i<8;i++)cyl(b,96+(i%4)*30,-9,i<4?24:58,i==7?4:8.5,18,i==7?m.brass:m.dark);
cyl(b,SIR.x,SIR.y,70,SIR.r,30,m.dark,'z');cyl(b,SIR.x,SIR.y,B.d+1.5,SIR.r,3,m.mag,'z');for(const d of[-10,-5,0,5,10])box(b,SIR.x-12,SIR.y+d-1,B.d+3,24,2,1,m.dark,0);
box(b,PIRW.x-10,PIRW.y-10,B.d-t-2,20,20,1.6,m.pcb);add(b,new THREE.SphereGeometry(5,20,12,0,Math.PI*2,0,Math.PI/2),m.wht,PIRW.x,PIRW.y,B.d-1).rotation.x=Math.PI/2;
cyl(b,B.w+2,100,42,8,4,m.dark,'x');
box(batG,BAT.x,BAT.y,BAT.z,BAT.w,BAT.h,BAT.d,m.bat);for(const z of[12,50])box(batG,BAT.x-2,BAT.y,BAT.z+z,BAT.w+4,BAT.h+2,6,m.asa);
box(lidP,0,0,0,B.w,B.h,4,m.lid);for(const[x,y]of[[8,8],[232,8],[8,192],[232,192]])cyl(lidP,x,y,-1,4,3,m.dark,'z');
for(const x of[40,180])cyl(lidP,x,0,-2,4,30,m.dark,'x');
for(const[x,y]of[[4,4],[4,96],[136,96],[136,70]])cyl(brk,P.x+x,P.y-y,28,4,48,m.asa,'z');
for(const y of[99,7])box(brk,P.x,P.y-y,4,140,6,5,m.asa);
box(pcbG,P.x,P.y-100,P.z-1.6,140,100,1.5,m.pcb);add(pcbG,new THREE.PlaneGeometry(140,100),mTex,P.x+70,P.y-50,P.z);
for(const[x,y,w,h2,z]of COMP){const g=new THREE.BoxGeometry(w,h2,z),u=g.attributes.uv;
 for(let i=16;i<20;i++)u.setXY(i,(x+u.getX(i)*w)/140,1-(y+(1-u.getY(i))*h2)/100);
 const sd=z==9||z==7.5||z==11?m.grn:z==18?m.wht:z>3.3?m.dark:m.steel;
 add(pcbG,g,[sd,sd,sd,sd,mTex,sd],P.x+x+w/2,P.y-y-h2/2,P.z+z/2)}
for(const[x,y]of LED)add(pcbG,new THREE.SphereGeometry(1.7,16,10),M(0x5a3f9a,{emissive:0x6a2bd0,emissiveIntensity:.6}),P.x+x,P.y-y,P.z+1.6);
box(pcbG,CW.x-13,CW.y-12,57,26,26,2,m.pcb);cyl(pcbG,CW.x,CW.y,70,7,22,m.dark,'z');cyl(pcbG,CW.x,CW.y,81.2,4.5,.8,m.d,'z');
box(pcbG,CW.x-15,P.y-3,P.z,12,16,1,M(0xc98a2e));box(brk,CW.x+9,P.y-3,30,4,24,27,m.asa)}
const wire=(g,pts,c,r=2.4)=>add(g,new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts,false,'catmullrom',.12),pts.length*14,r,8),c,0,0,0);
wire(inC,[V(27,78,40),V(52,100,34),V(72,126,42),V(88,130,52)],m.bat,2);
[[89,150,96,24,m.bat],[94,101,126,24,m.mag],[166,71,156,24,m.s],[170,71,96,58,m.s],[194,71,186,24,m.s],[198,71,156,58,m.s]].forEach(a=>wire(inC,[V(a[0],a[1],60),V((a[0]+a[2])/2,32,60),V(a[2],0,a[3])],a[4],1.8));
wire(inC,[V(102,73,60),V(80,70,62),V(SIR.x+16,SIR.y-10,58)],m.mag,1.4);wire(inC,[V(135,71,60),V(110,110,48),V(60,170,62),V(PIRW.x+8,PIRW.y,80)],m.s,1.2);

// jaula: se rearma con cada cambio de medidas
let cage,cabG,door,S={},tags=[],view='jaula',openA=0,openT=0,ex=0,exT=0;
const tube=(g,x,y,z,w,h,d)=>box(g,x,y,z,w,h,d,m.steel);
function mesh(g,o,u,v,nu,nv,hole){const p=[],st=25,L=(a,b,c,d)=>p.push(o.clone().addScaledVector(u,a).addScaledVector(v,b),o.clone().addScaledVector(u,c).addScaledVector(v,d));
 for(let a=0;a<=nu;a+=st)if(hole&&a>hole[0]&&a<hole[2]){L(a,0,a,hole[1]);L(a,hole[3],a,nv)}else L(a,0,a,nv);
 for(let b=0;b<=nv;b+=st)if(hole&&b>hole[1]&&b<hole[3]){L(0,b,hole[0],b);L(hole[2],b,nu,b)}else L(0,b,nu,b);
 g.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(p),new THREE.LineBasicMaterial({color:K(0x6d7678),transparent:true,opacity:.7})))}
function free(g){g.traverse(o=>o.geometry&&o.geometry.dispose());sc.remove(g)}
function build(){
 const L=1400,W=400,H=500;S={L,W,H};[cage,cabG].forEach(g=>g&&free(g));
 cage=G();cabG=G();sc.add(cage,cabG);
 const X=AX,Y=V(0,1,0),Z=V(0,0,1),q=14,c=Math.cos(TILT),s=Math.sin(TILT);
 S.bx=Math.max(0,Math.min(W-B.w,W/2-CW.x)); // lente centrada si entra
 S.pos=V(S.bx,H-18-(B.h*c-B.d*s),-10-(B.h*s+B.d*c));S.wpt=p=>p.clone().applyAxisAngle(X,TILT).add(S.pos);
 const hx0=S.bx+LW.x-LW.w/2-8,hx1=S.bx+CW.x+CW.r+8,a=S.wpt(V(0,LW.y-LW.h/2-14,B.d)),b=S.wpt(V(0,LW.y+LW.h/2+8,B.d));
 for(const x of[0,W-q])for(const z of[0,L-q])tube(cage,x,0,z,q,H,q);
 for(const y of[0,H-q]){for(const x of[0,W-q])tube(cage,x,y,q,q,q,L-2*q);tube(cage,q,y,0,W-2*q,q,q);if(y)tube(cage,q,y,L-q,W-2*q,q,q)}
 mesh(cage,V(1,0,0),Z,Y,L,H);mesh(cage,V(W-1,0,0),Z,Y,L,H);mesh(cage,V(0,H-1,0),X,Z,W,L);mesh(cage,V(0,0,2),X,Y,W,H,[hx0,a.y,hx1,b.y]);
 box(cage,q,1,q,W-2*q,2,L-2*q,m.floor);
 box(cage,hx0-5,a.y-5,-2,hx1-hx0+10,5,6,m.dark);box(cage,hx0-5,b.y,-2,hx1-hx0+10,5,6,m.dark);box(cage,hx0-5,a.y,-2,5,b.y-a.y,6,m.dark);box(cage,hx1,a.y,-2,5,b.y-a.y,6,m.dark);
 const sh=new THREE.Shape(),f0=S.wpt(V(0,6,B.d)),f1=S.wpt(V(0,B.h-4,B.d));sh.moveTo(0,f0.y);sh.lineTo(-f0.z,f0.y);sh.lineTo(-f1.z,f1.y);sh.lineTo(0,f1.y);
 box(cage,S.bx+8,f0.y-3,f0.z,B.w-16,3,-f0.z,m.asa);for(const x of[S.bx+8,S.bx+B.w-14])add(cage,new THREE.ExtrudeGeometry(sh,{depth:6,bevelEnabled:false}),m.asa,x,0,0).rotation.y=Math.PI/2;
 // puerta guillotina
 const HR=2*H+40;for(const x of[-16,W])tube(cage,x,0,L,16,HR,26);tube(cage,-16,HR,L,W+32,16,26);
 door=G();cage.add(door);const w=W-4;box(door,2,4,L+8,w,16,8,m.steel);box(door,2,H-12,L+8,w,16,8,m.steel);box(door,2,20,L+8,14,H-32,8,m.steel);box(door,w-12,20,L+8,14,H-32,8,m.steel);mesh(door,V(2,4,L+12),X,Y,w,H);box(door,2,4,L+16.5,w,8,1,m.hot);
 S.open=H+20;door.position.y=S.open;
 // actuadores y sensores
 const yl=H+60;box(cage,W+16,yl-14,L,36,28,26,m.mag);cyl(cage,W+6,yl,L+13,4,30,m.wht,'x');
  for(const z of[L-B1,B2])for(const x of[-14,W])box(cage,x,86,z-12,14,28,24,m.s);
 S.beams=[L-B1,B2].map(z=>{const o=cyl(cage,W/2,100,z,2.2,W,new THREE.MeshBasicMaterial({color:0xff3a20,transparent:true,opacity:.75}),'x');o.castShadow=false;return o});
 box(cage,W/2-35,3,70,70,18,50,m.bait);
 // panel y antena
 const pn=G();cage.add(pn);pn.position.set(W/2,H+120,-45);pn.rotation.x=-28*Math.PI/180;box(pn,-170,0,-120,340,17,240,m.steel);box(pn,-163,17,-113,326,1.5,226,m.sol);
 for(let i=1;i<9;i++)box(pn,-163+i*36.2,18.6,-113,1,.4,226,m.steel,0);for(let i=1;i<4;i++)box(pn,-163,18.6,-113+i*56.5,326,.4,1,m.steel,0);
 for(const x of[W/2-140,W/2+130]){const xx=Math.max(2,Math.min(W-12,x));tube(cage,xx,H,16,10,148,10)}
 const ax=W-8;tube(cage,ax-4,H,60,8,170,8);cyl(cage,ax,H+182,64,9,24,m.dark);cyl(cage,ax,H+275,64,5,165,m.dark);S.ant=V(ax,H+340,64);
 // cables externos, por fuera de la jaula
 const g=i=>S.wpt(V(96+(i%4)*30,-18,i<4?24:58)),dn=p=>V(p.x,p.y-35,p.z-4),xl=-9,xr=W+9,yt=H+9,run=(i,pts,c,r)=>{const p=g(i);wire(cabG,[p,dn(p),...pts],c,r)},yb=Math.max(g(0).y-60,30);
 run(0,[V(xr,yb,-30),V(xr,yt+30,-30),V(W/2+60,H+95,-45)],m.bat);
 run(7,[V(xr-6,yb+12,-20),V(xr-2,yt,-14),V(ax,yt+10,64),V(ax,H+165,64)],m.dark,2);
 run(1,[V(xr,yb,-12),V(xr,yt,-8),V(xr,yt,L-30),V(W+30,yl,L-6)],m.mag);
 run(4,[V(xr,yb-8,-12),V(xr+5,yt-6,-8),V(xr+5,yt-6,L-B1-40),V(xr+5,yt-40,L-B1-6),V(xr,112,L-B1)],m.s);
 run(6,[V(xr,yb-16,-14),V(xr+5,104,20),V(xr+3,100,B2-12)],m.s);
 run(2,[V(xl,yb,-12),V(xl-5,yt-6,-8),V(xl-5,yt-6,L-B1-30),V(xl-5,yt-40,L-B1),V(xl,112,L-B1)],m.s);
 run(5,[V(xl-2,yb-16,-14),V(xl-4,104,20),V(xl-2,100,B2-12)],m.s);
 tags=[['Panel solar 10 W',V(W/2,H+140,-45),'e'],['Antena LTE',S.ant,'d'],['Caja: cámara, PIR y sirena',S.wpt(V(120,110,0)),'d'],['Traba de la puerta',V(W+34,yl,L+13),'a'],['Barrera B1',V(W+14,100,L-B1),'s'],['Barrera B2',V(W+14,100,B2),'s'],['Cebo',V(W/2,20,95),'n']];
 foxSize();setView(view,1);dirty=1}

// animal de referencia: mira al fondo (-z), hocico en z=0
const fox=G();sc.add(fox);
const ball=(g,x,y,z,a,b,c,mt)=>{const o=add(g,new THREE.SphereGeometry(1,22,16),mt,x,y,z);o.scale.set(a,b,c);return o};
ball(fox,0,262,62,16,14,62,m.fur);ball(fox,0,262,4,7,7,7,m.furd);ball(fox,0,275,122,46,42,48,m.fur);
for(const x of[-27,27]){add(fox,new THREE.ConeGeometry(17,48,14),m.fur,x,328,132).rotation.z=-x*.008;ball(fox,x*.62,284,80,5,6,4,m.furd)}
ball(fox,0,250,190,42,48,80,m.fur).rotation.x=.45;ball(fox,0,222,390,62,66,220,m.fur);ball(fox,0,200,270,44,52,70,m.wht);
[[-32,270],[32,270],[-32,540],[32,540]].map(([x,z])=>{const p=G();p.position.set(x,200,z);fox.add(p);cyl(p,0,-60,0,17,120,m.fur,'y',12);cyl(p,0,-152,0,12,90,m.furd,'y',11)});
ball(fox,0,185,745,32,34,170,m.fur).rotation.x=.22;ball(fox,0,150,895,20,21,50,m.wht);
function foxSize(){S.k=Math.min(1,S.H/430,(S.L-B1-B2)/1000,S.W/300);fox.scale.setScalar(S.k);fox.position.set(S.W/2,2,B2-40)}
const SAY={jaula:'La puerta está arriba, sostenida por la traba. Arrastrá para girar.',cerrada:'La cara que mira a la jaula: sirena, PIR, ventana de los LED y ventana de la cámara.',abierta:'La tapa baja con la placa: conectores, SIM y llave de mantenimiento quedan a mano.',despiece:'De atrás hacia adelante: tapa, puente, placa con cámara, cuerpo con batería y ventanas.'};
const on3=(g,x,y,z)=>g.localToWorld(V(x,y,z));
const boxTags=()=>view=='cerrada'?[['Ventana LED IR',V(LW.x-10,LW.y,87),'d'],['Ventana cámara',V(CW.x,CW.y,87),'d'],['Sirena',V(SIR.x,SIR.y-8,89),'a'],['PIR',V(PIRW.x,PIRW.y,90),'s'],['Prensacables',V(96,-12,58),'n'],['SMA antena LTE',V(216,-16,58),'d'],['Membrana de ventilación',V(244,80,42),'n'],['240 mm',V(60,0,85),'n'],['200 mm',V(0,100,85),'n'],['85 mm',V(240,200,42),'n']]:
 [['Batería LiFePO4 12 Ah',on3(batG,27,78,42),'e'],['Placa 140 × 100 mm',on3(pcbG,P.x+50,P.y-40,P.z+3),'d'],['Cámara',on3(pcbG,CW.x,CW.y,82),'d'],['LED IR',on3(pcbG,P.x+65,P.y-4,P.z+3),'d'],['Puerta y auxiliar',on3(pcbG,P.x+5,P.y-70,P.z+9),'a'],['Barreras y PIR',on3(pcbG,P.x+95,P.y-95,P.z+8),'s'],['SIM',on3(pcbG,P.x+90,P.y-57,P.z+2),'d'],['Tapa trasera',on3(lidP,225,view=='abierta'?170:30,4),'n'],...(view=='despiece'?[['Puente impreso',on3(brk,P.x+4,P.y-96,28),'n'],['Ventanas',on3(winG,LW.x,LW.y,87),'d']]:[])];
function setView(v,keep){const ch=!keep;view=v;for(const b of root.querySelectorAll('[data-view]'))b.setAttribute('aria-pressed',String(b.dataset.view==v));
 const all=v=='jaula';cage.visible=all;cabG.visible=all;fox.visible=all;ground.position.y=all?-1:-60;
 openT=v=='abierta'?1:0;exT=v=='despiece'?1:0;if(still){openA=openT;ex=exT}
 boxG.rotation.x=all?TILT:0;if(all)boxG.position.copy(S.pos);else boxG.position.set(0,0,0);inC.visible=v!='abierta'&&v!='despiece';
 if(ch){const{L,W,H}=S,n=stage.clientWidth/stage.clientHeight,f=Math.max(1,1.35/n);
  const [p,t]=all?[V(W/2+L*1.22*f,H*1.1*f+330,L*.46-L*.98*f),V(W/2,H*.82,L*.46)]:v=='cerrada'?[V(360,250,640*f),V(120,90,40)]:v=='abierta'?[V(520*f,470*f,-480*f),V(120,60,-60)]:[V(760*f,400*f,330*f),V(120,80,-150)];
  cam.position.copy(p);oc.target.copy(t);oc.update()}
 sun.target.position.set(all?S.W/2:120,0,all?S.L/2:0);sun.position.copy(sun.target.position).add(all?V(1500,2600,-1100):v=='abierta'?V(700,1900,-700):V(700,1900,1100));
 say(SAY[v]);dirty=1}
for(const b of root.querySelectorAll('[data-view]'))b.onclick=()=>setView(b.dataset.view);
const pv=V(0,0,0);
function label(W,H){const ls=view=='jaula'?tags:boxTags(),el=$('tags');
 while(el.children.length<ls.length)el.append(document.createElement('span'));while(el.children.length>ls.length)el.lastChild.remove();
 const its=ls.map((t,i)=>{const e=el.children[i];const nm=tr(t[0]);if(e.textContent!=nm)e.textContent=nm;e.style.setProperty('--c',C[t[2]]);pv.copy(t[1]).project(cam);return{e,x:(pv.x+1)/2*W,y:(1-pv.y)/2*H,z:pv.z,w:e.offsetWidth,h:e.offsetHeight}}).sort((a,b)=>b.y-a.y);
 const pl=[];let s='';for(const a of its){const vis=a.z<1&&a.x>0&&a.x<W&&a.y>0&&a.y<H;a.e.style.visibility=vis?'':'hidden';if(!vis)continue;const x=Math.max(4,Math.min(W-a.w-4,a.x-a.w/2));let y=Math.max(4,a.y-a.h-20),n=0;
  const hit=()=>pl.some(b=>x<b.x+b.w+4&&x+a.w+4>b.x&&y<b.y+b.h+3&&y+a.h+3>b.y);while(hit()&&n++<40)y-=6;if(y<4||hit()){a.e.style.visibility='hidden';continue}
  a.e.style.transform=`translate(${x}px,${y}px)`;pl.push({x,y,w:a.w,h:a.h});s+=`<line x1="${Math.max(x+4,Math.min(x+a.w-4,a.x))}" y1="${y+a.h}" x2="${a.x}" y2="${a.y}"/>`}
 $('lead').innerHTML=s}
sc.background=new THREE.Color(0xe3eae7);hemi.intensity=.8;sun.intensity=.95;
let shown=true;if('IntersectionObserver'in window)new IntersectionObserver(e=>{shown=e[e.length-1].isIntersecting;dirty=1}).observe(root);
function loop(){requestAnimationFrame(loop);if(!shown)return;
 const mv=(a,b)=>Math.abs(b-a)<.002?b:a+(b-a)*.14;if(openA!=openT||ex!=exT){openA=mv(openA,openT);ex=mv(ex,exT);dirty=1}
 if(!dirty)return;dirty=0;const W=stage.clientWidth,H=stage.clientHeight;
 lidG.rotation.x=-openA*110*Math.PI/180;lidP.position.z=-400*ex;brk.position.z=-310*ex;pcbG.position.z=-200*ex;winG.position.z=60*ex;boxG.updateMatrixWorld(true);
 const r=rd.getPixelRatio();if(rd.domElement.width!=Math.floor(W*r)||rd.domElement.height!=Math.floor(H*r))rd.setSize(W,H,false);
 rd.setViewport(0,0,W,H);cam.aspect=W/H;cam.updateProjectionMatrix();rd.render(sc,cam);
 label(W,H)}
oc.addEventListener('change',()=>dirty=1);const ro=new ResizeObserver(()=>dirty=1);ro.observe(stage);
document.addEventListener('langchange',()=>dirty=1);
build();setView('jaula');requestAnimationFrame(loop);
}
})();
