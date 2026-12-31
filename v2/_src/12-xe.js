/* ---------- Xe: thân, khoang lái, cần số, đồng hồ, gương ---------- */
/* Khung toạ độ của xe: x về phía trước tính từ cầu sau, y lên, z sang phải (người lái ngồi bên trái, z âm) */
const EYE={x:1.15,y:1.155,z:-.367},X={parts:{},g:null,than:null,mat:{},guong:{},so:{x:0,y:0},hb:1};
const v3=(x,y,z)=>new T.Vector3(x,y,z);
/* Kính: chỉ thêm phản chiếu và lớp phủ mỏng. Ngồi trong xe nhìn ra thì gần như trong suốt */
const uKinh={k:{value:.05},a:{value:.05}};
function matKinh(){
  const m=new T.MeshStandardMaterial({color:0x000000,roughness:.02,metalness:0,transparent:true,premultipliedAlpha:true,depthWrite:false,side:T.DoubleSide,envMapIntensity:1});
  m.onBeforeCompile=sh=>{sh.uniforms.kK=uKinh.k;sh.uniforms.aK=uKinh.a;sh.fragmentShader=sh.fragmentShader.replace('void main() {','uniform float kK,aK;\nvoid main() {').replace('#include <opaque_fragment>','gl_FragColor=vec4(outgoingLight*kK,1.);').replace('#include <premultiplied_alpha_fragment>','gl_FragColor.a=aK;')};
  return m;
}
/* Mặt gương: lấy ảnh chụp từ mắt ảo phía sau gương, tính đúng theo vị trí mắt người lái */
function matGuong(tex){
  return new T.ShaderMaterial({uniforms:{t:{value:tex},E:{value:v3()},C:{value:v3()},N:{value:v3()},Ux:{value:v3()},Uy:{value:v3()},R:{value:new T.Vector4()},M:{value:new T.Matrix4()},toi:{value:.88}},side:T.DoubleSide,
    vertexShader:'uniform mat4 M;varying vec3 p;void main(){p=(M*vec4(position,1.)).xyz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:`uniform sampler2D t;uniform vec3 E,C,N,Ux,Uy;uniform vec4 R;uniform float toi;varying vec3 p;
void main(){vec3 d=p-E;vec3 q=E+d*(dot(C-E,N)/dot(d,N))-C;vec2 u=(vec2(dot(q,Ux),dot(q,Uy))-R.xy)/(R.zw-R.xy);gl_FragColor=vec4(texture2D(t,u).rgb*toi,1.);
#include <colorspace_fragment>
}`});
}
/* k: độ lồi (1 là gương phẳng). huong: hướng nhìn phản chiếu của tia giữa gương; huongHa: khi hạ gương để ghép xe */
const GUONG={
  trai:{ten:'mir_left',k:.37,w:448,h:280,huong:[-1,-.165,-.16],huongHa:[-1,-.30,-.13]},
  phai:{ten:'mir_right',k:.30,w:448,h:280,huong:[-1,-.165,.17],huongHa:[-1,-.47,.135]},
  giua:{ten:'mir_rear',k:1,w:640,h:192,huong:[-1,-.035,-.02],huongHa:[-1,-.035,-.02]},
};
function datGuong(g,ha){
  const h=v3(...g.huong).lerp(v3(...g.huongHa),ha).normalize(),E=v3(EYE.x,EYE.y,EYE.z),C=g.C;
  const toi=C.clone().sub(E).normalize(),N=h.clone().sub(toi).normalize();/* pháp tuyến quay về phía người lái */
  const D=E.clone().sub(C).dot(N),Er=E.clone().addScaledVector(N,-2*D),Ev=C.clone().lerp(Er,g.k);
  const z=N.clone().negate(),x=v3(0,1,0).cross(z).normalize(),y=z.clone().cross(x);
  let a0=9,a1=-9,b0=9,b1=-9;const q=v3();
  for(const p of g.pts){q.copy(p).sub(E);const t=C.clone().sub(E).dot(N)/q.dot(N);q.multiplyScalar(t).add(E).sub(C);const a=q.dot(x),b=q.dot(y);a0=Math.min(a0,a);a1=Math.max(a1,a);b0=Math.min(b0,b);b1=Math.max(b1,b)}
  const u=g.mat.uniforms;u.E.value.copy(E);u.C.value.copy(C);u.N.value.copy(N);u.Ux.value.copy(x);u.Uy.value.copy(y);u.R.value.set(a0,b0,a1,b1);
  const dist=C.clone().sub(Ev).dot(N),cx=C.clone().sub(Ev).dot(x),cy=C.clone().sub(Ev).dot(y),n=dist+.035*g.k,f=n/dist;
  g.cam.projectionMatrix.makePerspective((cx+a0)*f,(cx+a1)*f,(cy+b1)*f,(cy+b0)*f,n,500);g.cam.projectionMatrixInverse.copy(g.cam.projectionMatrix).invert();
  g.cam.matrix.makeBasis(x,y,z).setPosition(Ev);
}
/* Quay một bộ phận quanh trục đi qua điểm P (toạ độ xe) */
function khop(o,P,A){o.updateMatrix();return{o,m:o.matrix.clone(),P:v3(...P),A:v3(...A).normalize()}}
const _q=new T.Quaternion(),_m=new T.Matrix4();
function xoay(k,g){_q.setFromAxisAngle(k.A,g);_m.makeRotationFromQuaternion(_q);const p=k.P.clone().applyQuaternion(_q);_m.setPosition(k.P.x-p.x,k.P.y-p.y,k.P.z-p.z);k.o.matrixAutoUpdate=false;k.o.matrix.multiplyMatrices(_m,k.m);k.o.matrixWorldNeedsUpdate=true}
/* Mặt đồng hồ */
function veMat(max,buoc,nho,nhan,don,nho2,do_){
  const c=document.createElement('canvas');c.width=c.height=512;const x=c.getContext('2d'),R=256;
  const g=x.createRadialGradient(R,R,60,R,R,256);g.addColorStop(0,'#15181b');g.addColorStop(.75,'#090b0c');g.addColorStop(1,'#050607');x.fillStyle=g;x.fillRect(0,0,512,512);
  x.translate(R,R);const A=v=>(-225+270*v/max)*Math.PI/180;
  x.strokeStyle='#5fb7ff55';x.lineWidth=3;x.beginPath();x.arc(0,0,236,A(0),A(max));x.stroke();
  if(do_){x.strokeStyle='#e0322a';x.lineWidth=12;x.beginPath();x.arc(0,0,226,A(do_),A(max));x.stroke()}
  for(let v=0;v<=max+1e-6;v+=nho){const l=Math.abs(v/buoc-Math.round(v/buoc))<1e-6,a=A(v);x.strokeStyle=do_&&v>=do_?'#ff5a4a':'#f2f6f8';x.lineWidth=l?7:3;x.beginPath();x.moveTo(Math.cos(a)*(l?196:212),Math.sin(a)*(l?196:212));x.lineTo(Math.cos(a)*232,Math.sin(a)*232);x.stroke()}
  x.textAlign='center';x.textBaseline='middle';x.font='600 46px "Chakra Petch","Segoe UI",sans-serif';
  for(let v=0;v<=max+1e-6;v+=nhan){const a=A(v);x.fillStyle=do_&&v>=do_?'#ff6a5a':'#f4f7f8';x.fillText(String(v),Math.cos(a)*158,Math.sin(a)*158)}
  x.fillStyle='#9fb0bb';x.font='500 27px "Chakra Petch","Segoe UI",sans-serif';don.split('|').forEach((t,i,a)=>x.fillText(t,0,-92+i*28));
  /* Kim nhỏ có sẵn trên mẫu xe: nhiệt độ nước, mức xăng */
  x.strokeStyle='#dfe7ea';x.lineWidth=5;for(let i=0;i<=4;i++){const a=(140-i*25)*Math.PI/180,r=i%2?100:92;x.beginPath();x.moveTo(Math.cos(a)*r,84+Math.sin(a)*r);x.lineTo(Math.cos(a)*112,84+Math.sin(a)*112);x.stroke()}x.font='600 22px "Chakra Petch","Segoe UI",sans-serif';x.fillStyle=nho2==='E'?'#ff6a5a':'#9fc9ff';x.fillText(nho2,-52,132);x.fillStyle=nho2==='E'?'#f4f7f8':'#ff6a5a';x.fillText(nho2==='E'?'F':'H',52,132);
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t;
}
function kim(tam,n){
  const g=new T.Group(),r=v3(0,0,1),u=n.clone().cross(r).normalize();g.matrixAutoUpdate=false;g.matrix.makeBasis(r,u,n).setPosition(tam.clone().addScaledVector(n,.0035));
  const s=new T.Shape();s.moveTo(-.0014,-.009);s.lineTo(.0014,-.009);s.lineTo(.0005,.0435);s.lineTo(-.0005,.0435);
  const k=new T.Mesh(new T.ShapeGeometry(s),new T.MeshBasicMaterial({color:new T.Color(1.6,.16,.06),side:T.DoubleSide}));k.position.z=.0008;
  const nut=new T.Mesh(new T.CylinderGeometry(.0072,.008,.005,24),new T.MeshStandardMaterial({color:0x0b0c0d,roughness:.4}));nut.rotation.x=Math.PI/2;nut.position.z=.0025;
  g.add(k,nut);X.than.add(g);return k;
}
function phang(o){/* Trải ảnh phẳng lên màn hình, mặt đồng hồ: u theo bề ngang, v theo chiều cao */
  const p=o.geometry.attributes.position,uv=new Float32Array(p.count*2),b=new T.Box3().setFromBufferAttribute(p),q=v3();
  for(let i=0;i<p.count;i++){q.fromBufferAttribute(p,i);uv[i*2]=(q.z-b.min.z)/(b.max.z-b.min.z);uv[i*2+1]=(q.y-b.min.y)/(b.max.y-b.min.y)}
  o.geometry.setAttribute('uv',new T.BufferAttribute(uv,2));
}
/* Cần số sàn: núm có in sơ đồ số, thân thép, bọc da nhún theo cần */
function dungCanSo(){
  const g=new T.Group();g.position.set(1.853,.523,.002);X.than.add(g);
  const den=new T.MeshStandardMaterial({color:0x0c0d0e,roughness:.38}),bac=new T.MeshStandardMaterial({color:0xb7babd,roughness:.28,metalness:.9}),da=new T.MeshStandardMaterial({color:0x17181a,roughness:.62,side:T.DoubleSide,normalMap:X.mat.da&&X.mat.da.normalMap,normalScale:new T.Vector2(.6,.6)});
  const tam=(w,d,r,h,m,y)=>{const s=new T.Shape(),a=w/2,b=d/2;s.moveTo(-a+r,-b);s.lineTo(a-r,-b);s.quadraticCurveTo(a,-b,a,-b+r);s.lineTo(a,b-r);s.quadraticCurveTo(a,b,a-r,b);s.lineTo(-a+r,b);s.quadraticCurveTo(-a,b,-a,b-r);s.lineTo(-a,-b+r);s.quadraticCurveTo(-a,-b,-a+r,-b);
    const o=new T.Mesh(new T.ExtrudeGeometry(s,{depth:h,bevelSize:.0015,bevelThickness:.0015,bevelSegments:2,curveSegments:8}),m);o.rotation.x=-Math.PI/2;o.position.y=y;o.receiveShadow=o.castShadow=true;g.add(o);return o};
  tam(.198,.132,.012,.004,den,-.004);tam(.134,.104,.03,.004,bac,.001);tam(.124,.094,.026,.005,den,.0015);
  const can=new T.Group();can.position.y=-.03;g.add(can);
  const tru=new T.Mesh(new T.CylinderGeometry(.0058,.0065,.16,14),bac);tru.position.y=.08;can.add(tru);
  const co=new T.Mesh(new T.CylinderGeometry(.0125,.0105,.022,20),bac);co.position.y=.150;can.add(co);
  const P=[[.0001,.2075],[.010,.2068],[.017,.2035],[.0215,.1965],[.0228,.187],[.0215,.175],[.0175,.1635],[.0128,.158]].map(([x,y])=>new T.Vector2(x,y)).reverse();
  const num=new T.Mesh(new T.LatheGeometry(P,40),new T.MeshStandardMaterial({color:0x101113,roughness:.42}));can.add(num);
  const cv=document.createElement('canvas');cv.width=cv.height=256;const c=cv.getContext('2d');c.fillStyle='#d9dcde';c.beginPath();c.arc(128,128,126,0,7);c.fill();c.fillStyle='#17191b';c.beginPath();c.arc(128,128,112,0,7);c.fill();
  c.strokeStyle='#fff';c.lineWidth=8;c.lineCap='round';c.beginPath();for(const x of[74,128,182]){c.moveTo(x,88);c.lineTo(x,168)}c.moveTo(74,128);c.lineTo(182,128);c.stroke();
  c.fillStyle='#fff';c.font='700 38px "Chakra Petch","Segoe UI",sans-serif';c.textAlign='center';c.textBaseline='middle';[['1',74,62],['3',128,56],['5',182,62],['2',74,196],['4',128,202],['R',182,196]].forEach(([t,x,y])=>c.fillText(t,x,y));
  const tx=new T.CanvasTexture(cv);tx.colorSpace=T.SRGBColorSpace;tx.anisotropy=8;const mt=new T.Mesh(new T.CircleGeometry(.0165,32),new T.MeshStandardMaterial({map:tx,roughness:.3,transparent:true}));
  mt.rotation.set(-Math.PI/2,0,-Math.PI/2,'YXZ');mt.position.y=.2079;can.add(mt);
  /* Bọc da: các vòng nối từ viền tấm ốp lên cổ cần, có nếp gấp */
  const nR=14,nA=48,pos=new Float32Array((nR+1)*(nA+1)*3),uv=new Float32Array((nR+1)*(nA+1)*2),ix=[];
  for(let i=0;i<nR;i++)for(let j=0;j<nA;j++){const a=i*(nA+1)+j,b=a+nA+1;ix.push(a,b,a+1,b,b+1,a+1)}
  const bg=new T.BufferGeometry();bg.setAttribute('position',new T.BufferAttribute(pos,3));bg.setAttribute('uv',new T.BufferAttribute(uv,2));bg.setIndex(ix);
  for(let i=0;i<=nR;i++)for(let j=0;j<=nA;j++){const k=(i*(nA+1)+j)*2;uv[k]=j/nA*3;uv[k+1]=i/nR*1.2}
  const boc=new T.Mesh(bg,da);boc.frustumCulled=false;g.add(boc);
  for(const o of[tru,co,num])o.castShadow=true;
  X.canSo={g,can,boc,pos,nR,nA,bg};capCanSo();
}
function capCanSo(){
  const c=X.canSo,L=X.so;c.can.rotation.set(L.x*.155,0,-L.y*.20,'ZXY');c.can.updateMatrix();
  const dinh=v3(0,.108,0).applyMatrix4(c.can.matrix),q=v3();let k=0;
  for(let i=0;i<=c.nR;i++){const t=i/c.nR,e=t*t*(3-2*t);
    for(let j=0;j<=c.nA;j++){const a=j/c.nA*2*Math.PI,ca=Math.cos(a),sa=Math.sin(a),s=Math.pow(Math.abs(ca),4)+Math.pow(Math.abs(sa),4),ro=1/Math.pow(s,.25);
      const rx=.058*ro*(1-t)+.0115*t,rz=.043*ro*(1-t)+.0115*t,phong=Math.sin(Math.PI*Math.pow(t,.7))*.010,nep=Math.sin(t*Math.PI*4.2+ca*.8)*.0028*Math.sin(Math.PI*t)+Math.sin(a*5+t*4)*.0014*Math.sin(Math.PI*t);
      c.pos[k++]=dinh.x*Math.pow(t,1.3)+ca*(rx+phong+nep);c.pos[k++]=.006+(dinh.y-.006)*Math.pow(t,.86);c.pos[k++]=dinh.z*Math.pow(t,1.3)+sa*(rz+phong+nep)}}
  c.bg.attributes.position.needsUpdate=true;c.bg.computeVertexNormals();
}
const VI_TRI={'1':[-1,1],'3':[0,1],'5':[1,1],N:[0,0],'2':[-1,-1],'4':[0,-1],R:[1,-1]};
function anhPhang(w,h,ve){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');ve(x,w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return{c,x,t}}
function dungXe(cab,body){
  const g=X.g=new T.Group(),than=X.than=new T.Group();g.add(than);
  const nhat=(sc,ex)=>{sc.updateMatrixWorld(true);const ds=[];for(const o of[...sc.children]){const n=o.name;const w=new T.Group();if(o.isMesh)ds.push([n,o]);else ds.push([n,o])}return ds};
  const aoI=V.tex.aoI,aoE=V.tex.aoE;aoI.channel=aoE.channel=1;
  const M=new Map(),lam=(m,ex)=>{const k=m.name+(ex?'#e':'#i');if(M.has(k))return M.get(k);const n=m.name,q=new T.MeshStandardMaterial({name:n,color:m.color,map:m.map,normalMap:m.normalMap,normalScale:m.normalScale,roughness:m.roughness,metalness:m.metalness,roughnessMap:m.roughnessMap,metalnessMap:m.metalnessMap,side:T.DoubleSide,emissive:m.emissive,emissiveIntensity:.4});
    const S=(c,r,mt)=>{q.color.setRGB(...(Array.isArray(c)?c:[c,c,c]));q.roughness=r;if(mt!=null)q.metalness=mt};
    if(n==='dark_plastic_grainy'){S(.036,.6);q.emissive.setRGB(.005,.005,.0052);q.emissiveIntensity=1}if(n==='fabric_high'){S([.52,.50,.47],.95);q.map=null;q.emissive.setRGB(.085,.081,.075);q.emissiveIntensity=1}if(n==='seat_fabric'||n==='leather')q.color.setScalar(1.6);if(n==='M_Steering_wheel'||n==='M_dashboard')q.color.setScalar(1.7);if(n==='Material.021'){S([.02,.035,.06],.3);q.emissive.setRGB(.05,.09,.16)}if(n==='car_plastic_grainy_gray'){S([.42,.405,.38],.85);q.emissive.setRGB(.05,.048,.045);q.emissiveIntensity=1}if(n==='main_paint')S(.40,.40,.7);if(n==='klosz')S(.012,.08,0);
    if(n==='plastic1')S(.012,.5);if(n==='speaker')S(.02,.7);if(n==='carpet.002'||n==='belts')S(.02,.95);if(n==='Material.010')S(.8,.5);
    if(n==='Material.008')S(.012,.6);if(n==='invisible_dark')S(.004,1);if(n==='Material.013')S(.02,.8,.3);
    if(n==='main_paint.001'){const p=new T.MeshPhysicalMaterial({name:n,side:T.DoubleSide});p.color.setRGB(.60,.61,.62);p.roughness=.38;p.metalness=.0;p.clearcoat=1;p.clearcoatRoughness=.03;M.set(k,p);p.aoMap=aoE;p.userData.ao='e';return coNang(p)}
    if(n==='Material.005'){S([.32,.006,.006],.08,0);q.emissive.setRGB(1,.012,.008);q.emissiveIntensity=0;X.mat.do=q}
    if(n==='Material.003'){S(.5,.08,.1);q.emissive.setRGB(1,1,.95);q.emissiveIntensity=0;X.mat.trang=q}
    if(ex&&n==='klosz'){S([.20,.215,.235],.12,.7);q.map=null}/* chóa đèn pha mạ bạc sau lớp kính */
    if(n==='leather')X.mat.da=q;
    M.set(k,q);return coNang(q)};
  for(const[sc,ex]of[[cab,false],[body,true]]){
    sc.updateMatrixWorld(true);
    for(const o of[...sc.children]){
      o.removeFromParent();const n=o.name;X.parts[n]=o;const la=[];o.traverse(q=>{if(q.isMesh)la.push(q)});
      for(const q of la){const co1=!!q.geometry.attributes.uv1;const m=lam(q.material,ex);if(co1&&!m.aoMap){m.aoMap=ex?aoE:aoI}q.material=m;q.castShadow=q.receiveShadow=true;q.frustumCulled=false;if(!ex)q.layers.set(1)}
      (n.startsWith('w_')?g:than).add(o);
    }
  }
  X.aoI=[...M.entries()].filter(([k,m])=>k.endsWith('#i')&&m.aoMap).map(e=>e[1]);X.aoE=[...M.entries()].filter(([k,m])=>k.endsWith('#e')&&m.aoMap).map(e=>e[1]);
  const P=X.parts,L=(o,f)=>o.traverse(q=>{if(q.isMesh)f(q)});
  /* Kính */
  const kinh=matKinh();for(const n of['glass_front','glass_rest','x_lens'])L(P[n],q=>{q.material=kinh;q.castShadow=q.receiveShadow=false;q.renderOrder=30;q.layers.set(n==='x_lens'?0:0)});
  /* Đèn xi nhan trên vỏ gương: mẫu xe gộp hai bên làm một, tách ra để bên nào nháy bên đó */
  {const xn=()=>new T.MeshStandardMaterial({color:0x2a1503,roughness:.15,emissive:new T.Color(1,.36,.01),emissiveIntensity:0,side:T.DoubleSide});X.mat.xnL=xn();X.mat.xnR=xn();const ds=[];L(P.l_mirind,q=>ds.push(q));
    for(const q of ds){q.layers.set(0);q.updateWorldMatrix(true,false);X.than.updateMatrixWorld(true);const M=new T.Matrix4().copy(X.than.matrixWorld).invert().multiply(q.matrixWorld),p=q.geometry.attributes.position,I=q.geometry.index,a=[],b=[],w=v3();for(let i=0;i<I.count;i+=3)(w.fromBufferAttribute(p,I.getX(i)).applyMatrix4(M).z<0?a:b).push(I.getX(i),I.getX(i+1),I.getX(i+2));
      const o=q.clone();o.geometry=q.geometry.clone();o.geometry.setIndex(b);q.geometry=q.geometry.clone();q.geometry.setIndex(a);q.material=X.mat.xnL;o.material=X.mat.xnR;o.layers.set(0);q.parent.add(o)}}
  /* Gương */
  than.updateMatrixWorld(true);const inv=than.matrixWorld.clone().invert();
  for(const k in GUONG){const c=GUONG[k],o=P[c.ten];let me;L(o,q=>me=q);
    const rt=new T.WebGLRenderTarget(c.w,c.h,{type:T.HalfFloatType,samples:4});rt.texture.generateMipmaps=false;
    const mat=matGuong(rt.texture);me.material=mat;me.castShadow=false;me.layers.set(1);me.updateWorldMatrix(true,false);mat.uniforms.M.value.multiplyMatrices(inv,me.matrixWorld);
    const p=me.geometry.attributes.position,pts=[];for(let i=0;i<p.count;i++)pts.push(v3().fromBufferAttribute(p,i).applyMatrix4(mat.uniforms.M.value));
    const b=new T.Box3().setFromPoints(pts),cam=new T.PerspectiveCamera();cam.matrixAutoUpdate=false;than.add(cam);
    X.guong[k]={...c,mat,rt,pts,cam,C:b.getCenter(v3()),me};datGuong(X.guong[k],0)}
  /* Khớp quay */
  const truc=[-.9697,.2442,0];
  X.k={vl:khop(P.steer,[1.8857,.8564,-.3668],truc),xn:khop(P.stalk,[1.968,.863,-.439],truc),hb:khop(P.handbrake,[1.4537,.5075,-.0592],[0,0,1]),hbb:khop(P.hbboot,[1.4537,.5075,-.0592],[0,0,1]),
    gas:khop(P.pedal_gas,[2.342,.633,-.198],[0,0,1]),brake:khop(P.pedal_brake,[2.342,.6536,-.3574],[0,0,1]),clutch:khop(P.pedal_clutch,[2.342,.6536,-.485],[0,0,1])};
  X.banh=['w_fl','w_fr','w_rl','w_rr'].map((n,i)=>{const o=P[n],z=[-.715,.715,-.715,.715][i],x=i<2?2.6:0,h=new T.Group();h.position.set(x,.3,z);o.position.x-=x;o.position.y-=.3;o.position.z-=z;const q=new T.Group();q.add(o);h.add(q);g.add(h);return{h,q,lai:i<2}});
  /* Đồng hồ */
  const mat=(o,t,e)=>L(o,q=>{phang(q);q.castShadow=false;q.material=new T.MeshStandardMaterial({color:0x000000,emissive:0xffffff,emissiveMap:t,emissiveIntensity:e,roughness:.35,side:T.DoubleSide})});
  mat(P.g_rpm,veMat(8,1,.25,1,'x1000|vòng/phút','C',6),.85);mat(P.g_speed,veMat(180,20,5,20,'km/h','E'),.85);
  const nd=v3(-.978,.21,0).normalize();X.kimR=kim(v3(2.1585,.912,-.4726),nd);X.kimV=kim(v3(2.1585,.912,-.2757),nd);
  {const b=new T.Box3().setFromObject(P.g_rpm);const c=new T.Box3().setFromObject(P.g_speed);X.kimR.parent.matrix.setPosition(b.getCenter(v3()).addScaledVector(nd,.004));X.kimV.parent.matrix.setPosition(c.getCenter(v3()).addScaledVector(nd,.004))}
  /* Mẫu xe có sẵn hai kim lớn đứng yên: bỏ đi, chỉ giữ kim nhỏ báo nhiệt độ nước và mức xăng */
  /* Bỏ các tam giác nằm gọn trong vùng cho trước (toạ độ xe) của một vật liệu */
  const botTam=(ten,fn)=>L(P.cabin,q=>{if(q.material.name!==ten)return;const p=q.geometry.attributes.position,I=q.geometry.index,o=[],w=[v3(),v3(),v3()];q.updateWorldMatrix(true,false);const M=new T.Matrix4().copy(X.than.matrixWorld).invert().multiply(q.matrixWorld);
    for(let i=0;i<I.count;i+=3){for(let j=0;j<3;j++)w[j].fromBufferAttribute(p,I.getX(i+j)).applyMatrix4(M);if(!fn(w))o.push(I.getX(i),I.getX(i+1),I.getX(i+2))}
    q.geometry=q.geometry.clone();q.geometry.setIndex(o)});
  botTam('Material.016',w=>w.some(a=>{const z=Math.abs(a.z);return a.y>.8865||(z>.2735&&z<.33)||z>.4755}));
  /* Tấm che nắng của mẫu xe thõng xuống che mất đèn tín hiệu: thay bằng tấm mỏng gập sát trần */
  botTam('car_plastic_grainy_gray',w=>w.every(a=>{const z=Math.abs(a.z);return a.x>1.611&&a.x<1.767&&z>.163&&z<.547&&a.y>1.234&&a.y<1.311}));
  {X.than.updateMatrixWorld(true);const tran=[];L(P.cabin,q=>{if(q.material.name==='fabric_high')tran.push(q)});const rc=new T.Raycaster();rc.layers.enableAll();
    const cao=(x,z)=>{rc.set(v3(x,1.2,z).applyMatrix4(X.than.matrixWorld),v3(0,1,0));const h=rc.intersectObjects(tran,false)[0];return h?1.2+h.distance:null};
    for(const d of[-1,1]){const x0=1.612,x1=1.752,a=cao(x0,d*.355),b=cao(x1,d*.355);if(a===null||b===null)continue;
      const w=.385,l=Math.hypot(x1-x0,b-a),r=.022,sh=new T.Shape();sh.moveTo(-l/2+r,-w/2);sh.lineTo(l/2-r,-w/2);sh.quadraticCurveTo(l/2,-w/2,l/2,-w/2+r);sh.lineTo(l/2,w/2-r);sh.quadraticCurveTo(l/2,w/2,l/2-r,w/2);sh.lineTo(-l/2+r,w/2);sh.quadraticCurveTo(-l/2,w/2,-l/2,w/2-r);sh.lineTo(-l/2,-w/2+r);sh.quadraticCurveTo(-l/2,-w/2,-l/2+r,-w/2);
      const m=X.mat.cheNang||(X.mat.cheNang=new T.MeshStandardMaterial({color:new T.Color(.34,.33,.31),roughness:.95,emissive:new T.Color(.075,.072,.067),envMapIntensity:.28})),o=new T.Mesh(new T.ExtrudeGeometry(sh,{depth:.006,bevelSize:.004,bevelThickness:.004,bevelSegments:3,curveSegments:6}),m),h=new T.Group();
      o.rotation.x=Math.PI/2;h.add(o);h.rotation.z=Math.atan2(b-a,x1-x0);h.position.set((x0+x1)/2,(a+b)/2-.007,d*.355);o.layers.set(1);X.than.add(h)}}
  X.lcd=anhPhang(192,272,()=>{});mat(P.g_lcd,X.lcd.t,1.1);X.man=anhPhang(620,360,()=>{});mat(P.g_screen,X.man.t,.95);
  dungCanSo();
  /* Biển số, biển TẬP LÁI trên nóc */
  const bien=anhPhang(520,112,(c,w,h)=>{c.fillStyle='#f3f4f2';c.fillRect(0,0,w,h);c.strokeStyle='#15171a';c.lineWidth=6;c.strokeRect(6,6,w-12,h-12);c.fillStyle='#121417';c.font='800 76px "Be Vietnam Pro","Segoe UI",sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('TẬP LÁI',w/2,h/2+4)}).t;
  for(const[n,d]of[['plate_front',1],['plate_rear',-1]])L(P[n],q=>{phang(q);if(d>0){const u=q.geometry.attributes.uv;for(let i=0;i<u.count;i++)u.setX(i,1-u.getX(i))}q.layers.set(0);q.material=new T.MeshStandardMaterial({map:bien,roughness:.5,side:T.DoubleSide})});
  const noc=anhPhang(512,160,(c,w,h)=>{c.fillStyle='#0d4fa8';c.fillRect(0,0,w,h);c.strokeStyle='#fff';c.lineWidth=6;c.strokeRect(9,9,w-18,h-18);c.fillStyle='#fff';c.font='800 92px "Be Vietnam Pro","Segoe UI",sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('TẬP LÁI',w/2,h/2+5)}).t;
  const mx=new T.MeshStandardMaterial({color:0x0d4fa8,roughness:.35}),mb=new T.MeshStandardMaterial({map:noc,roughness:.35}),hop=new T.Mesh(new T.BoxGeometry(.13,.155,.52),[mb,mb,mx,mx,mx,mx]);hop.position.set(.98,1.485,0);hop.castShadow=true;
  {const p=hop.geometry.attributes.position;for(let i=0;i<p.count;i++)if(p.getY(i)>0)p.setX(i,p.getX(i)*.45);hop.geometry.computeVertexNormals()}than.add(hop);X.noc=hop;
  /* Quầng sáng của đèn xi nhan, đèn phanh khi nhìn từ ngoài */
  const qs=anhPhang(64,64,(c)=>{const r=c.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,'#ffffffff');r.addColorStop(.25,'#ffffff88');r.addColorStop(1,'#ffffff00');c.fillStyle=r;c.fillRect(0,0,64,64)}).t;
  const den=(x,y,z,c,s)=>{const q=new T.Sprite(new T.SpriteMaterial({map:qs,color:c,blending:T.AdditiveBlending,depthWrite:false,transparent:true,fog:false}));q.position.set(x,y,z);q.scale.setScalar(s);q.visible=false;than.add(q);return q};
  const cam_=new T.Color(1.3,.42,.01),do_=new T.Color(.75,.012,.006),tr_=new T.Color(.7,.7,.66);
  X.den={L:[den(3.42,.70,-.80,cam_,.42),den(-.62,.70,-.74,cam_,.42)],R:[den(3.42,.70,.80,cam_,.42),den(-.62,.70,.74,cam_,.42)],P:[den(-.70,.84,-.62,do_,.42),den(-.70,.84,.62,do_,.42)],lui:[den(-.72,.86,-.45,tr_,.32),den(-.72,.86,.45,tr_,.32)]};
  /* Vùng tối dưới gầm xe */
  const gb=new T.PlaneGeometry(5.4,3);gb.rotateX(-Math.PI/2);
  X.gam=new T.Mesh(gb,new T.ShaderMaterial({transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-10,blending:T.CustomBlending,blendSrc:T.ZeroFactor,blendDst:T.SrcColorFactor,
    vertexShader:'varying vec2 p;void main(){p=vec2(position.x,position.z);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:'varying vec2 p;void main(){vec2 d=abs(p)-vec2(1.95,.72);float s=length(max(d,0.))+min(max(d.x,d.y),0.);float k=1.-.86*smoothstep(.42,-.42,s);gl_FragColor=vec4(vec3(k),1.);}'}));
  X.gam.position.set(1.35,.012,0);X.gam.renderOrder=8;g.add(X.gam);
  /* Cọc tiêu */
  const K=new Khoi();K.hop(0,0,0,.36,.035,.36,'#1b1c1e');for(const[a,b,r,q,c]of[[.03,.2,.13,.098,'#ff5a12'],[.2,.34,.098,.07,'#f1f1ee'],[.34,.46,.07,.047,'#ff5a12'],[.46,.55,.047,.03,'#f1f1ee'],[.55,.66,.03,.014,'#ff5a12']])K.tru([0,a,0],[0,b,0],r,q,c,20,false);
  X.cocGeo=K.geo();X.cocMat=coNang(new T.MeshStandardMaterial({vertexColors:true,roughness:.5}));X.coc=[];
  X.nangO=new T.DirectionalLight(0xffffff,1);
}
function capCoc(){
  while(X.coc.length<cones.length){const m=new T.Mesh(X.cocGeo,X.cocMat);m.castShadow=m.receiveShadow=true;V.sc.add(m);X.coc.push(m)}
  X.coc.forEach((m,i)=>{const k=cones[i];m.visible=!!k;if(!k)return;m.position.set(k.x,hillH(k.x,k.y)+(k.hit?.12:0),k.y);m.rotation.set(0,-Math.atan2(k.vy,k.vx)*(k.hit?1:0),k.hit?-1.45:0,'YXZ')});
}
/* Màn hình giữa táp-lô: thiết bị báo điểm sát hạch */
let manKey='',lcdKey='';
function capManHinh(t){
  const ex=lesson&&lesson.exam&&exam,cur=ex?exam.duong?{no:0,name:exam.b?BAI_DUONG[exam.b.k].ten:'Chờ loa báo bài'}:ST[exam.ids[Math.min(exam.i,exam.ids.length-1)]]:null,n=ex?null:lesson;
  const key=ex?[exam.score,exam.i,exam.active,exam.over,Math.floor(exam.t),Math.floor(exam.sT),exam.d&&exam.d.phase,exam.b&&exam.b.k].join():[n&&n.id,stepIdx,finished].join();
  if(key!==manKey){manKey=key;const{x:c,c:cv,t:tx}=X.man,W=cv.width,H=cv.height,F=(s,w=600)=>{c.font=`${w} ${s}px "Be Vietnam Pro","Segoe UI",sans-serif`};
    c.fillStyle='#07131f';c.fillRect(0,0,W,H);c.fillStyle='#0e3f73';c.fillRect(0,0,W,58);c.fillStyle='#fff';c.textBaseline='middle';c.textAlign='left';F(27,700);c.fillText(ex?'THIẾT BỊ CHẤM ĐIỂM':'XE TẬP LÁI',20,31);
    c.textAlign='right';F(25);c.fillText(ex?mmss(exam.t):'Hạng B',W-20,31);c.textAlign='left';
    if(ex){const dA=exam.d&&!exam.d.done&&exam.d.phase===1;if(dA){c.fillStyle='#c81f16';c.fillRect(0,58,W,H-58);c.fillStyle='#fff';c.textAlign='center';F(56,800);c.fillText('NGUY HIỂM!',W/2,170);F(32);c.fillText('Dừng xe, bật đèn khẩn cấp',W/2,245)}
      else{c.fillStyle=exam.score<85?'#ff5b4a':'#3ee07a';F(150,800);c.fillText(String(exam.score),20,155);const w=c.measureText(String(exam.score)).width;c.fillStyle='#9db4c8';F(34);c.fillText('/100 điểm',34+w,190);
        c.fillStyle='#ffd34d';F(32,700);c.fillText(exam.over?(exam.pass?'KẾT QUẢ: ĐẠT':'KẾT QUẢ: KHÔNG ĐẠT'):exam.duong?`ĐƯỜNG TRƯỜNG  ${km2(exam.dist)} km`:cur.no?'BÀI '+cur.no+(exam.active?'':'  (đang đi tới)'):'TÌNH HUỐNG',20,262);c.fillStyle='#fff';F(27);let tt=exam.over?'':cur.name;while(c.measureText(tt).width>W-40)tt=tt.slice(0,-2);c.fillText(tt===(cur&&cur.name)||!tt?tt:tt+'…',20,310)}}
    else{c.fillStyle='#ffd34d';F(38,700);c.fillText(n?n.name:'',20,120);c.fillStyle='#d5e2ec';F(28);const st=n&&n.steps&&n.steps[stepIdx];if(finished){c.fillStyle='#3ee07a';F(44,800);c.fillText('Hoàn thành',20,200)}else if(st){let l='',y=180;for(const w of st.t.split(' ')){const q=l?l+' '+w:w;if(c.measureText(q).width>W-40){c.fillText(l,20,y);l=w;y+=42}else l=q}c.fillText(l,20,y)}else c.fillText('Lái tự do',20,180)}
    tx.needsUpdate=true}
  const nh=Math.floor(t/380)%2===0,bl=(s.blink===-1||s.hazard)&&nh,br=(s.blink===1||s.hazard)&&nh,k2=[s.gear,Math.round(kmh(s)),s.hb,s.belt,bl,br,s.engine].join();
  if(k2!==lcdKey){lcdKey=k2;const{x:c,c:cv,t:tx}=X.lcd,W=cv.width,H=cv.height;c.fillStyle='#05090c';c.fillRect(0,0,W,H);c.textAlign='center';c.textBaseline='middle';
    const mt=(x,d,on)=>{c.fillStyle=on?'#2bff77':'#12251a';c.beginPath();c.moveTo(x+d*26,34);c.lineTo(x,12);c.lineTo(x,25);c.lineTo(x-d*22,25);c.lineTo(x-d*22,43);c.lineTo(x,43);c.lineTo(x,56);c.closePath();c.fill()};mt(44,-1,bl);mt(148,1,br);
    c.fillStyle='#eaf6ff';c.font='700 96px "Chakra Petch","Segoe UI",sans-serif';c.fillText(s.gear,W/2,122);c.font='600 46px "Chakra Petch","Segoe UI",sans-serif';c.fillText(String(Math.round(kmh(s))),W/2,196);c.fillStyle='#7f96a6';c.font='500 20px "Chakra Petch","Segoe UI",sans-serif';c.fillText('km/h',W/2,228);
    c.font='700 24px "Segoe UI",sans-serif';if(s.hb){c.fillStyle='#ff3a2c';c.beginPath();c.arc(36,252,15,0,7);c.lineWidth=3;c.strokeStyle='#ff3a2c';c.stroke();c.font='700 18px "Segoe UI",sans-serif';c.fillText('P',36,253)}
    if(!s.belt){c.fillStyle='#ff3a2c';c.font='600 17px "Segoe UI",sans-serif';c.fillText('DÂY',100,253)}if(!s.engine){c.fillStyle='#ffae1c';c.font='600 17px "Segoe UI",sans-serif';c.fillText('MÁY',157,253)}
    tx.needsUpdate=true}
}
/* Mỗi khung hình: đặt xe theo vật lý, quay vô lăng, cần, bàn đạp, kim */
let kR=0,kV=0,guongHa=0;
function capXe(t,dt){
  const c=Math.cos(s.h),n=Math.sin(s.h),F=[s.x+c*CAR.L,s.y+n*CAR.L],h0=hillH(s.x,s.y),h1=hillH(...F),g=X.g;
  g.position.set(s.x,h0,s.y);g.rotation.set(0,-s.h,Math.atan2(h1-h0,CAR.L),'YXZ');
  const r=sus.roll,p=sus.pitch;X.than.rotation.set(r,0,p,'YXZ');X.than.position.set(-Math.sin(p)*0+(0),-1.35*Math.sin(p)+.0+sus.shake*.5,0);
  const st=steerAngle(s);for(const b of X.banh){if(b.lai)b.h.rotation.y=-st;b.q.rotation.z=-sus.spin}
  const K=X.k,e=1-Math.pow(.001,dt*3);xoay(K.vl,-s.steer*3*Math.PI);
  X.xn=(X.xn||0)+((s.blink||0)-(X.xn||0))*Math.min(1,e*2);xoay(K.xn,-X.xn*.13);
  X.hb+=((s.hb?1:0)-X.hb)*Math.min(1,e*1.6);xoay(K.hb,.42*X.hb);xoay(K.hbb,.17*X.hb);
  for(const q of['gas','brake','clutch'])xoay(K[q],s[q]*(q==='gas'?.20:.26));
  /* Cần số: qua số mo rồi mới sang ngang, như tay người kéo cần */
  const[tx,ty]=VI_TRI[s.gear],L=X.so,v=dt*11;let ty2=ty;if(Math.abs(L.x-tx)>.04&&Math.abs(L.y)>.06)ty2=0;const x0=L.x,y0=L.y;L.y+=clamp(ty2-L.y,-v,v);if(Math.abs(L.y)<.35)L.x+=clamp(tx-L.x,-v,v);
  if(L.x!==x0||L.y!==y0)capCanSo();
  const rpm=s.we*RPM;kR+=(rpm-kR)*Math.min(1,dt*18);kV+=(kmh(s)-kV)*Math.min(1,dt*14);X.kimR.rotation.z=(135-270*clamp(kR/8000,0,1))*Math.PI/180;X.kimV.rotation.z=(135-270*clamp(kV/180,0,1))*Math.PI/180;
  const nh=Math.floor(t/380)%2===0,bl=nh&&(s.blink===-1||s.hazard),br=nh&&(s.blink===1||s.hazard),ph=s.brake>.05,lu=s.gear==='R'&&(s.engine||s.v);
  X.mat.do.emissiveIntensity=ph?1.1:0;X.mat.trang.emissiveIntensity=lu?1.2:0;X.mat.xnL.emissiveIntensity=bl?1.8:0;X.mat.xnR.emissiveIntensity=br?1.8:0;
  for(const q of X.den.L)q.visible=bl;for(const q of X.den.R)q.visible=br;for(const q of X.den.P)q.visible=ph;for(const q of X.den.lui)q.visible=lu;
  /* Hạ gương khi lùi hoặc đang ghép xe, để thấy bánh sau và vạch */
  const ex=lesson&&lesson.exam&&exam&&!exam.over?exam.ids[exam.i]:'',ha=s.gear==='R'||['doc','ngang','vet','curve'].includes(ex)||(lesson&&(lesson.bay||lesson.id==='rev'))?1:0,g0=guongHa;
  guongHa+=(ha-guongHa)*Math.min(1,dt*3);if(Math.abs(ha-guongHa)<.004)guongHa=ha;if(guongHa!==g0){datGuong(X.guong.trai,guongHa);datGuong(X.guong.phai,guongHa)}
  g.updateMatrixWorld(true);capCoc();capManHinh(t);
}
