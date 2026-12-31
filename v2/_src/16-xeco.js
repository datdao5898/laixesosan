/* ---------- Xe cộ trên đường trường ----------
   Mỗi xe: u (tâm xe, dọc đường), d (chiều đi: 1 về đông, -1 về tây), l (vị trí ngang tính từ tim đường theo chiều đi, luôn dương), v (m/s).
   Xe giữ khoảng cách với xe trước, vượt khi bị cản, phanh khi người học tạt đầu. Đường là một cửa sổ dài 800 m chạy theo xe học. */
const XC={ds:[],cua:400,nhuong:null,gat:0,vaCham:null,on:0};
const LOAI_XE={con:{L:4.5,W:1.8,H:1.45},tai:{L:6.9,W:2.15,H:2.95},buyt:{L:9.6,W:2.45,H:2.95},may:{L:1.95,W:.72,H:1.6}};
const MAU_XE=['#e9ebec','#e9ebec','#b9bfc4','#1c1f22','#1c1f22','#7d8388','#8e1f1c','#1f3f73','#c9c2b2','#e9ebec','#d9a514'],MAU_AO=['#d6d8da','#2b4a7d','#a32a2a','#24282c','#5e8a5a','#c7a13b','#d98aa0','#6b5b95','#e9e6df'],MAU_MAY=['#a51d1a','#1d3d7a','#1b1d20','#d9dcdf','#2d6b4b','#b9742a'];
const MAU_MU=['#e9ebec','#1b1d20','#2f7fc4','#c33','#e8b820','#d98aa0','#3b7d5a'];
/* Ghép nhiều khối có màu riêng thành một lưới */
function gopKhoi(ds){
  const L=ds.map(([g,c,m])=>{g=g.index?g.toNonIndexed():g;for(const k of Object.keys(g.attributes))if(k!=='position'&&k!=='normal')g.deleteAttribute(k);if(m)g.applyMatrix4(m);const n=g.attributes.position.count,a=new Float32Array(n*3),k=lin(c);for(let i=0;i<n;i++){a[i*3]=k.r;a[i*3+1]=k.g;a[i*3+2]=k.b}g.setAttribute('color',new T.BufferAttribute(a,3));return g});
  return mergeGeometries(L);
}
const M4=(x,y,z,rz=0,ry=0,rx=0)=>new T.Matrix4().makeRotationFromEuler(new T.Euler(rx,ry,rz)).setPosition(x,y,z);
const hopBo=(w,h,d,r=.06,n=1)=>new RoundedBoxGeometry(w,h,d,n,r);
function que(A,B,r,n){const a=new T.Vector3(...A),b=new T.Vector3(...B),d=b.clone().sub(a),l=d.length(),g=n?new T.CylinderGeometry(r,r,l+r,n+1,1):new T.CapsuleGeometry(r,l,2,7),q=new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());return[g,new T.Matrix4().compose(a.add(b).multiplyScalar(.5),q,new T.Vector3(1,1,1))]}
const truZ=(r,w,x,y,z,n=16)=>{const g=new T.CylinderGeometry(r,r,w,n);g.rotateX(Math.PI/2);g.translate(x,y,z);return g};
/* Mẫu xe con: tách sơn, kính, phần còn lại và bánh xe từ mẫu của MaG80 */
function mauXeCon(root){
  root.updateMatrixWorld(true);const P=[];
  root.traverse(o=>{if(!o.isMesh)return;const s0=o.geometry.index?o.geometry.toNonIndexed():o.geometry,g=new T.BufferGeometry();for(const k of['position','normal']){const a=s0.attributes[k],f=new Float32Array(a.count*3);for(let i=0;i<a.count;i++){f[i*3]=a.getX(i);f[i*3+1]=a.getY(i);f[i*3+2]=a.getZ(i)}g.setAttribute(k,new T.BufferAttribute(f,3))}
    g.applyMatrix4(o.matrixWorld);P.push({m:(o.material&&o.material.name)||'',b:o.parent&&/^Wheel/.test(o.parent.name)?o.parent.name:null,g})});
  const hop=g=>{g.computeBoundingBox();return g.boundingBox},wb={},than=new T.Box3();for(const p of P)if(p.b)(wb[p.b]=wb[p.b]||new T.Box3()).union(hop(p.g));else than.union(hop(p.g));
  const ten=Object.keys(wb),tc=than.getCenter(new T.Vector3()),sz=than.getSize(new T.Vector3()),ax=sz.x>sz.z?'x':'z',gr=hop(P.find(p=>p.m==='Grill').g).getCenter(new T.Vector3()),f=new T.Vector3();f[ax]=Math.sign(gr[ax]-tc[ax])||1;
  const R=new T.Matrix4().makeRotationY(Math.atan2(f.z,f.x)),C=ten.map(n=>wb[n].getCenter(new T.Vector3()).applyMatrix4(R)),mx=C.reduce((a,c)=>a+c.x,0)/4,tb=(l,k)=>l.reduce((a,c)=>a+c[k],0)/l.length,tr=C.filter(c=>c.x>mx),sa=C.filter(c=>c.x<=mx),rx=tb(sa,'x'),k=2.68/(tb(tr,'x')-rx),ban=.315;
  const M=new T.Matrix4().makeTranslation(-1.34,ban,0).multiply(new T.Matrix4().makeScale(k,k,k)).multiply(new T.Matrix4().makeTranslation(-rx,-tb(C,'y'),-tb(C,'z'))).multiply(R);
  for(const p of P)p.g.applyMatrix4(M);const banh=ten.map(n=>({n,c:wb[n].getCenter(new T.Vector3()).applyMatrix4(M)})),sau=banh.find(b=>b.c.x<0&&b.c.z>0),MAU={Plastic:'#15171a',Grill:'#2c3034',LightR:'#8a1410',LightW:'#e6edf5',LightO:'#a86518',material:'#c4cacf',Rubber:'#141516'};
  const lay=(k)=>P.filter(p=>!p.b&&k(p.m)).map(p=>[p.g,p.m==='CarPaint'||p.m==='Glass'?'#fff':MAU[p.m]||'#15171a']);
  const bg=gopKhoi(P.filter(p=>p.b===sau.n).map(p=>[p.g,MAU[p.m]||'#141516',M4(-sau.c.x,-sau.c.y,-sau.c.z)]));
  return{son:gopKhoi(lay(m=>m==='CarPaint')),kinh:gopKhoi(lay(m=>m==='Glass')),khac:gopKhoi(lay(m=>m!=='CarPaint'&&m!=='Glass'&&m!=='LightGlass')),banh:bg,cho:banh.map(b=>b.c),r:ban};
}
/* Rút bớt mặt lưới: ti là phần giữ lại, có tính hướng mặt và màu để mép xe không bị vỡ */
function rutLuoi(g0,ti,sai=.02){
  try{const g=mergeVertices(g0.clone(),1e-4),p=g.attributes.position,n=g.attributes.normal,c=g.attributes.color,N=p.count,P=new Float32Array(N*3),A=new Float32Array(N*6),ix=new Uint32Array(g.index.array);
    for(let i=0;i<N;i++){P[i*3]=p.getX(i);P[i*3+1]=p.getY(i);P[i*3+2]=p.getZ(i);A[i*6]=n.getX(i);A[i*6+1]=n.getY(i);A[i*6+2]=n.getZ(i);A[i*6+3]=c.getX(i);A[i*6+4]=c.getY(i);A[i*6+5]=c.getZ(i)}
    const[k]=MeshoptSimplifier.simplifyWithAttributes(ix,P,3,A,6,[.25,.25,.25,.6,.6,.6],null,Math.floor(ix.length*ti/3)*3,sai,['Permissive']);g.setIndex(new T.BufferAttribute(k,1));return g.toNonIndexed()}catch(e){console.warn('rutLuoi',e.message);return g0}
}
/* Xe con nhìn từ xa: vài khối bo tròn là đủ */
function mauXeXa(){const h=(a,b,c,x,y,r)=>{const g=hopBo(a,b,c,r);g.translate(x,y,0);return g},cab=hopBo(2.35,.56,1.5,.2);{const p=cab.attributes.position;for(let i=0;i<p.count;i++){const y=p.getY(i);if(y>0){p.setX(i,p.getX(i)*.72-.08);p.setZ(i,p.getZ(i)*.84)}}cab.computeVertexNormals()}cab.translate(-.25,1.12,0);
  const w=[];for(const x of[-1.34,1.34])for(const z of[-.78,.78])w.push([truZ(.315,.2,x,.315,z,10),'#141516']);
  return{son:gopKhoi([[h(4.45,.62,1.78,0,.62,.16),'#fff'],[h(1.5,.04,1.18,-.36,1.41,.02),'#fff']]),khac:gopKhoi([[cab,'#12181d'],...w,[h(.05,.14,1.5,-2.22,.78,.02),'#8a1410'],[h(.05,.12,1.5,2.22,.68,.02),'#dfe6ee']])}}
function mauXeTai(){const w=[];for(const[x,z]of[[2.2,.86],[2.2,-.86],[-1.75,.84],[-1.75,-.84],[-1.75,.62],[-1.75,-.62]])w.push([truZ(.42,.24,x,.42,z,18),'#151617'],[truZ(.2,.26,x,.42,z,10),'#8b9196']);const b=(a,h,c,x,y,z,col,r=.05)=>[hopBo(a,h,c,r),col,M4(x,y,z)];
  return{son:gopKhoi([[hopBo(1.75,1.75,2.05,.14,3),'#fff',M4(2.5,1.45,0)]]),khac:gopKhoi([b(4.75,2.15,2.15,-1.02,1.86,0,'#d8dcdd',.04),b(6.6,.22,.9,0,.68,0,'#25282b'),b(.12,.8,1.86,3.36,1.78,0,'#10161a',.03),b(.95,.62,2.08,2.62,1.82,0,'#10161a',.05),b(.14,.34,2.05,3.36,.72,0,'#2b2f33',.04),b(.06,.18,.36,3.42,.98,.74,'#eef3f8',.02),b(.06,.18,.36,3.42,.98,-.74,'#eef3f8',.02),b(.05,.16,.3,-3.4,.72,.8,'#8a1410',.02),b(.05,.16,.3,-3.4,.72,-.8,'#8a1410',.02),b(.03,1.9,.05,-3.41,1.86,0,'#9aa1a6',.01),...[-2.6,-1.8,-1,-.2,.6].map(x=>b(.05,2.1,2.19,x,1.86,0,'#c3c8ca',.01)),...w])}}
function mauBuyt(){const w=[];for(const x of[3.05,-2.75])for(const z of[.98,-.98])w.push([truZ(.48,.28,x,.48,z,18),'#151617'],[truZ(.22,.3,x,.48,z,10),'#8b9196']);const b=(a,h,c,x,y,z,col,r=.05)=>[hopBo(a,h,c,r),col,M4(x,y,z)];
  return{son:gopKhoi([[hopBo(9.6,2.5,2.45,.16,3),'#fff',M4(0,1.66,0)]]),khac:gopKhoi([b(8.3,.95,2.5,-.35,2.05,0,'#11181d',.05),b(.1,1.35,2.2,4.78,1.95,0,'#11181d',.05),b(.1,.8,2.0,-4.78,2.1,0,'#11181d',.04),b(1.1,2.0,.04,3.95,1.4,1.235,'#1b242a',.01),b(9.0,.16,2.49,0,.86,0,'#e8b820',.02),b(.06,.2,.4,4.8,.86,.85,'#eef3f8',.02),b(.06,.2,.4,4.8,.86,-.85,'#eef3f8',.02),b(.06,.3,.2,-4.8,.95,1,'#8a1410',.02),b(.06,.3,.2,-4.8,.95,-1,'#8a1410',.02),b(.06,.26,1.5,4.81,2.72,0,'#ffb52e',.02),b(2.6,.24,1.7,-1.6,3.0,0,'#cfd4d6',.06),...[-3.6,-2.2,-.8,.6,2].map(x=>b(.08,.95,2.52,x,2.05,0,'#2a3238',.01)),...w])}}
/* Xe máy: thân sơn, phần đen và kim loại, người lái. q nối hai điểm bằng một thanh tròn */
/* xa: mẫu ít mặt cho xe ở xa, nhìn từ 25 m trở lên không phân biệt được */
function mauXeMay(xa){
  const son=[],ao=[],ng=[],kh=[],b=(L,a,h,c,x,y,z,col,rz=0,r=.03,n=1)=>L.push([xa?new T.BoxGeometry(a,h,c):hopBo(a,h,c,r,n),col,M4(x,y,z,rz)]),q=(L,A,B,r,col)=>{if(xa&&r<.018)return;const[g,m]=que(A,B,r,xa?4:0);L.push([g,col,m])},cau=(L,r,x,y,z,col,sy=1)=>{const g=new T.SphereGeometry(r,xa?6:12,xa?4:8);g.scale(1,sy,1);g.translate(x,y,z);L.push([g,col])};
  for(const x of[-.6,.6]){const g=new T.TorusGeometry(.245,.042,xa?3:6,xa?9:18);g.translate(x,.287,0);kh.push([g,'#141516']);if(xa){kh.push([truZ(.21,.02,x,.287,0,7),'#4b5054']);continue}const v=new T.TorusGeometry(.2,.012,4,16);v.translate(x,.287,0);kh.push([v,'#a9afb3']);kh.push([truZ(.06,.12,x,.287,0,8),'#7d8489']);for(let i=0;i<3;i++)kh.push([new T.BoxGeometry(.4,.022,.03),'#8f969b',M4(x,.287,0,i*Math.PI/3)])}
  /* Yếm trước, đầu đèn, dè, ốp sườn vuốt ra đuôi */
  b(son,.07,.56,.30,.36,.66,0,'#fff',.42,.03);b(son,.2,.2,.2,.31,.97,0,'#fff',.3,.07,2);b(son,.36,.05,.11,.63,.56,0,'#fff',-.12,.02);b(son,.5,.17,.2,-.46,.66,0,'#fff',.2,.06,2);b(son,.3,.12,.15,-.72,.76,0,'#fff',.32,.045,2);b(son,.42,.1,.11,.06,.50,0,'#fff',-.1,.04);
  b(kh,.62,.09,.23,-.3,.79,0,'#17191b',.07,.04,2);b(kh,.36,.24,.17,-.02,.36,0,'#3a3f43',0,.05);b(kh,.5,.04,.13,.1,.29,0,'#1d1f21',0,.015);
  q(kh,[.6,.29,.07],[.38,.92,.06],.02,'#9aa1a6');q(kh,[.6,.29,-.07],[.38,.92,-.06],.02,'#9aa1a6');q(kh,[.29,1.03,-.3],[.29,1.03,.3],.015,'#1b1d1f');q(kh,[-.08,.3,.12],[-.78,.40,.13],.04,'#8d9499');q(kh,[-.6,.29,-.1],[-.44,.62,-.11],.022,'#6d7479');
  cau(kh,.075,.41,.98,0,'#eef3f8');b(kh,.05,.08,.15,-.87,.78,0,'#9a1512',.3,.015);b(kh,.02,.13,.19,-.9,.6,0,'#e9ebec',-.25,.005);
  for(const z of[-1,1]){q(kh,[.29,1.03,z*.2],[.25,1.22,z*.26],.007,'#444');b(kh,.02,.07,.11,.25,1.25,z*.28,'#22262a',0,.01);
    q(ao,[-.12,1.36,z*.18],[.02,1.13,z*.26],.052,'#fff');q(ng,[.02,1.13,z*.26],[.27,1.05,z*.26],.034,'#c99a78');q(ng,[-.24,.90,z*.09],[.13,.82,z*.16],.08,'#232a38');q(ng,[.13,.82,z*.16],[.06,.42,z*.15],.058,'#232a38');b(ng,.24,.07,.09,.11,.36,z*.15,'#141516',0,.02)}
  q(ao,[-.23,.98,0],[-.14,1.30,0],.16,'#fff');q(ng,[-.12,1.43,0],[-.09,1.53,0],.05,'#c99a78');cau(ng,.1,-.06,1.60,0,'#c99a78',1.15);
  return{son:gopKhoi(son),ao:gopKhoi(ao),kh:gopKhoi(kh),ng:gopKhoi(ng)};
}
/* Mũ bảo hiểm: nửa cầu ôm đầu, có lưỡi trai */
function mauMu(){const g=new T.SphereGeometry(.138,14,8,0,Math.PI*2,0,Math.PI*.56);g.scale(1.08,1,1);g.translate(-.06,1.625,0);return gopKhoi([[g,'#fff'],[hopBo(.1,.015,.17,.007),'#fff',M4(.09,1.635,0,-.12)]])}
const GL_BONGXE={v:`attribute vec3 aS;uniform vec3 S;varying vec2 p;varying vec2 q;varying vec2 h;varying float f;
void main(){h=aS.xy*.5;vec2 w=-S.xz/S.y*aS.z*.82;vec2 X=normalize(instanceMatrix[0].xz),Z=normalize(instanceMatrix[2].xz);q=vec2(dot(w,X),dot(w,Z));
 vec2 c=position.xz*2.;p=c*(h+.45)+vec2(c.x*q.x>0.?q.x:0.,c.y*q.y>0.?q.y:0.);vec4 m=viewMatrix*instanceMatrix*vec4(p.x,0.,p.y,1.);f=exp(-m.z*m.z*.0000055);gl_Position=projectionMatrix*m;}`,
f:`varying vec2 p;varying vec2 q;varying vec2 h;varying float f;
float hop(vec2 a,vec2 b){vec2 d=abs(a)-b;return length(max(d,0.))+min(max(d.x,d.y),0.);}
void main(){float a=0.;for(int i=0;i<8;i++){float t=float(i)/7.;float d=hop(p-q*t,h*vec2(1.-.42*t,1.-.16*t));a=max(a,1.-smoothstep(-.06-.12*t,.06+.16*t,d));}
 float g=1.-smoothstep(-.35,.28,hop(p,h));gl_FragColor=vec4(0.012,0.016,0.024,max(a*.66,g*.86)*f);}`};
function dungXeCo(g){
  const N={con:26,xa:26,tai:6,buyt:4,may:34},I={},paint=coNang(new T.MeshStandardMaterial({vertexColors:true,roughness:.22,metalness:.12,envMapIntensity:1.25})),mo=coNang(new T.MeshStandardMaterial({vertexColors:true,roughness:.5,metalness:.15})),vai=coNang(new T.MeshStandardMaterial({vertexColors:true,roughness:.9})),kinh=new T.MeshStandardMaterial({vertexColors:true,color:'#0a1014',roughness:.05,metalness:0,envMapIntensity:1.5});
  const im=(geo,mat,n,mau)=>{const o=new T.InstancedMesh(geo,mat,n);o.frustumCulled=false;o.count=0;o.instanceMatrix.setUsage(T.DynamicDrawUsage);if(mau){o.setColorAt(0,new T.Color('#fff'));o.instanceColor.setUsage(T.DynamicDrawUsage)}g.add(o);return o};
  const c=mauXeCon(PHO.gltf),x=mauXeXa(),t=mauXeTai(),b=mauBuyt(),y=mauXeMay();
  I.con=[im(c.son,paint,N.con,1),im(c.kinh,kinh,N.con),im(c.khac,mo,N.con)];I.vua=[im(rutLuoi(c.son,.45),paint,N.con,1),im(c.kinh,kinh,N.con),im(rutLuoi(c.khac,.16,.05),mo,N.con)];I.xa=[im(x.son,paint,N.xa,1),im(x.khac,mo,N.xa)];I.tai=[im(t.son,paint,N.tai,1),im(t.khac,mo,N.tai)];I.buyt=[im(b.son,paint,N.buyt,1),im(b.khac,mo,N.buyt)];
  const bo=(y,n)=>[im(y.son,paint,n,1),im(y.kh,mo,n),im(y.ao,vai,n,1),im(mauMu(),paint,n,1),im(y.ng,vai,n)],yx=mauXeMay(true);I.may=bo(y,N.may);I.mayxa=bo(yx,N.may);
  I.banh=im(c.banh,mo,N.con*4);I.banhv=im(rutLuoi(c.banh,.1,.08),mo,N.con*4);
  const op=c=>new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(2.2),fog:true}),den=new T.BoxGeometry(.05,.13,.34);I.phanh=im(den,op('#ff1c10'),120);I.nhan=im(new T.BoxGeometry(.07,.11,.15),op('#ff9a00'),60);
  const sg=new T.PlaneGeometry(1,1);sg.rotateX(-Math.PI/2);const aS=new T.InstancedBufferAttribute(new Float32Array(80*3),3);aS.setUsage(T.DynamicDrawUsage);sg.setAttribute('aS',aS);
  I.bong=im(sg,new T.ShaderMaterial({uniforms:{S:{value:SUN}},vertexShader:GL_BONGXE.v,fragmentShader:GL_BONGXE.f,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-10}),80);I.bong.renderOrder=8;I.bong.userData.aS=aS;
  /* Xe máy dựng trên lề trước nhà: chia theo khúc phố để khúc khuất thì khỏi vẽ; vài chiếc gần nhất thay bằng mẫu nhiều chi tiết */
  {const k=rng(3),kh={};PHO.xd=[];for(const d of PHO.dau){const q=Math.floor(d[0]/180);(kh[q]=kh[q]||[]).push(d)}
    for(const ds of Object.values(kh)){const md=[im(yx.son,paint,ds.length,1),im(yx.kh,mo,ds.length)];ds.forEach(([u,o,q],i)=>{const[X0,Z0]=phoP(u,o),m=new T.Matrix4().makeRotationFromEuler(new T.Euler(-.13,-phoH(u)-q*Math.PI/2+(k()-.5)*.25,0,'YXZ')).setPosition(X0,.15,Z0),mau=new T.Color(MAU_MAY[Math.floor(k()*6)]);for(const e of md)e.setMatrixAt(i,m);md[0].setColorAt(i,mau);PHO.xd.push({x:X0,z:Z0,m,mau,md,i,gan:false})});for(const e of md){e.userData.xeDau=true;e.count=ds.length;e.frustumCulled=true;e.computeBoundingSphere()}}
    I.dau=[im(y.son,paint,16,1),im(y.kh,mo,16)]}
  return{I,N,c,ve:()=>{veXeCo(I,c,N);veXeDau(I)}};
}
const _x0=new T.Matrix4().makeScale(0,0,0);let dauT=0;
function veXeDau(I){
  if(dauT++%6)return;const cx=V.cam.matrix.elements[12],cz=V.cam.matrix.elements[14],L=PHO.xd.filter(d=>Math.abs(d.x-cx)<24&&Math.hypot(d.x-cx,d.z-cz)<24).slice(0,16);
  for(const d of PHO.xd){const g=L.includes(d);if(g!==d.gan){d.gan=g;for(const e of d.md){e.setMatrixAt(d.i,g?_x0:d.m);e.instanceMatrix.needsUpdate=true}}}
  L.forEach((d,i)=>{for(const e of I.dau)e.setMatrixAt(i,d.m);I.dau[0].setColorAt(i,d.mau)});for(const e of I.dau){e.count=L.length;e.instanceMatrix.needsUpdate=true;if(e.instanceColor)e.instanceColor.needsUpdate=true}
}
/* Khúc phố ở xa quá thì khỏi vẽ. Gương nhỏ nên chỉ cần thấy gần hơn */
function locPho(W,guong){
  if(!W.khuc){W.khuc=[];for(const o of W.g.children){if(!o.isMesh||!o.frustumCulled)continue;let b=o.boundingSphere;if(!b){if(!o.geometry.boundingSphere)o.geometry.computeBoundingSphere();b=o.geometry.boundingSphere}if(b.radius<150&&o!==W.zone&&o!==W.bay&&o!==W.path)W.khuc.push({o,x:b.center.x+o.position.x,z:b.center.z+o.position.z,r:b.radius,d:o.userData.xeDau})}}
  const cx=V.cam.matrix.elements[12],cz=V.cam.matrix.elements[14];for(const k of W.khuc)k.o.visible=Math.hypot(k.x-cx,k.z-cz)-k.r<(guong?k.d?45:170:k.d?110:900);
}
/* ---- Đặt xe lúc bắt đầu ---- */
function xeCoDat(){
  const nhe=hinhNhe(),[pu]=phoUO(s.x,s.y),r=Math.random;XC.ds=[];XC.nhuong=null;XC.vaCham=null;
  for(const d of[1,-1])for(const[l,n]of nhe?[[PHO.LAN1,3],[PHO.LAN2,4],[PHO.LAN3,6]]:[[PHO.LAN1,5],[PHO.LAN2,6],[PHO.LAN3,12]]){
    for(let i=0;i<n;i++){const u=pu-XC.cua+(i+.2+r()*.6)*2*XC.cua/n;XC.ds.push(xeMoi({},d,l,u))}}
  XC.ds=XC.ds.filter(x=>!(x.d*x.l>0&&Math.abs(x.u-pu)<34));
}
function xeMoi(x,d,l,u){
  const r=Math.random,may=l>PHO.V23,k=may?'may':l>PHO.V12&&r()<.22?(r()<.6?'tai':'buyt'):'con',K=LOAI_XE[k];
  return Object.assign(x,{k,d,u,l:may?9.1+r()*1.7:l+(r()-.5)*.3,lt:0,v0:(may?27+r()*13:k!=='con'?32+r()*8:l<PHO.V12?44+r()*10:35+r()*11)/3.6,a:0,L:K.L,W:K.W,H:K.H,mau:(may?MAU_MAY:k==='buyt'?['#2f8f4e','#c0392b','#2b6cb0']:k==='tai'?['#2f6fb5','#e9ebec','#3d8b57','#c9452f']:MAU_XE)[Math.floor(r()*(may?6:k==='buyt'?3:k==='tai'?4:MAU_XE.length))],ao:MAU_AO[Math.floor(r()*MAU_AO.length)],mu:MAU_MU[Math.floor(r()*MAU_MU.length)],ph:r()*9,q:0,nhan:0,doi:0,nh:0,cho:r()*3,g:0,lc:undefined,v:8+r()*3});
}
/* Xe học nhìn theo toạ độ đường */
function xeHoc(){const C=carCorners(s).map(([x,y])=>phoUO(x,y)),[u,o]=phoUO(s.x+Math.cos(s.h)*1.35,s.y+Math.sin(s.h)*1.35);return{u,o,u0:Math.min(...C.map(c=>c[0])),u1:Math.max(...C.map(c=>c[0])),o0:Math.min(...C.map(c=>c[1])),o1:Math.max(...C.map(c=>c[1])),vu:s.v*Math.cos(s.h-phoH(u))}}
function tickXeCo(dt,t){
  if(!dt||!XC.ds.length)return;const P=XC.p=xeHoc(),D=XC.ds;XC.gat=0;let gan=0;XC.xn=s.blink&&!s.hazard?(XC.xn||0)+dt:0;
  for(const x of D){
    if(x.u-P.u>XC.cua||x.u-P.u<-XC.cua){const phia=x.u>P.u?-1:1;const u=P.u+phia*(XC.cua-2);if(D.some(y=>y!==x&&y.d===x.d&&Math.abs(y.u-u)<16&&Math.abs(y.l-x.l)<1.6))x.u=P.u-phia*(XC.cua-.5);else xeMoi(x,x.d,x.l>PHO.V23?PHO.LAN3:x.l>PHO.V12?PHO.LAN2:PHO.LAN1,u)}
    /* Vật cản gần nhất phía trước, tính theo phần thân xe chồng nhau theo bề ngang */
    const may=x.k==='may',l0=x.l+x.lt-x.W/2-.22,l1=x.l+x.lt+x.W/2+.22,mui=x.u*x.d+x.L/2;let kc=1e3,vt=0,hoc=false,tr=null;
    for(const y of D){if(y===x||y.d!==x.d)continue;const ly=y.l+y.lt;if(ly+y.W/2<l0||ly-y.W/2>l1)continue;const k=y.u*y.d-y.L/2-mui;if(k>-2.5&&k<kc&&y.u*y.d>x.u*x.d){kc=k;vt=y.v;tr=y}}
    {const a=P.o0*x.d,b=P.o1*x.d,p0=Math.min(a,b),p1=Math.max(a,b),h0=Math.min(P.u0*x.d,P.u1*x.d);if(p1>l0&&p0<l1){const k=h0-mui;if(k>-3&&k<kc){kc=k;vt=Math.max(0,P.vu*x.d);hoc=true}}
      /* Xe học bật xi nhan xin vào: xe phía sau ở bên đó nhường, nếu chỉ cần phanh nhẹ */
      else if(XC.xn>.8&&P.vu*x.d>.5||XC.xn>.8&&P.vu>-.3&&P.o*x.d>0){const sd=s.blink,b0=sd>0?p1:p0-2.6,b1=sd>0?p1+2.6:p0,k=h0-mui,vh=Math.max(0,P.vu*x.d);if(b1>l0&&b0<l1&&k>2.5&&k<32&&k<kc&&(x.v<=vh||(x.v-vh)*(x.v-vh)/(2*Math.max(.5,k-3))<1.9)){kc=k+(may?.4:0);vt=vh;tr=null}}}
    /* Nhường cho xe học đang chờ quay đầu, nếu còn dừng kịp mà không phải phanh gấp */
    if(XC.nhuong&&XC.nhuong.d===x.d){const k=XC.nhuong.u*x.d-PHO.MO-3-mui;if(k>-1&&k<kc&&(x.nh||k>x.v*x.v/4.2+3)){x.nh=1;kc=Math.max(k,.3);vt=0;tr=null;hoc=false}}else x.nh=0;
    const T0=may?.9:1.25,s0=may?1.2:2.4,A=may?1.8:1.5,sao=s0+Math.max(0,x.v*T0+x.v*(x.v-vt)/(2*Math.sqrt(A*2.3))),a=A*(1-Math.pow(x.v/x.v0,4)-Math.pow(sao/Math.max(kc,.35),2));
    x.a+=(clamp(a,-8.5,A)-x.a)*Math.min(1,dt*9);x.v=Math.max(0,x.v+x.a*dt);if(kc<.4)x.v=0;
    if(hoc&&x.v>4&&x.v>vt){const can=(x.v-vt)*(x.v-vt)/(2*Math.max(.4,kc-.8));if(can>3.6)XC.gat=Math.max(XC.gat,can)}
    x.u+=x.v*x.d*dt;x.q+=x.v*dt;
    /* Vượt xe chậm; xe máy lách sang bên */
    x.cho-=dt;
    if(may){const ne=hoc&&kc<26&&vt<x.v0*.8?clamp(Math.min(P.o0*x.d,P.o1*x.d)-.62-x.l,-4.4,0):tr&&kc<9&&vt<x.v0*.8?(x.l>9.9?-.95:.95):Math.sin(t*.0006+x.ph)*.18;const l2=x.l+ne,dich=l2<9||l2>10.95?clamp(l2,hoc&&ne<0?5.6:8.95,10.95)-x.l:ne;x.lt+=clamp(dich-x.lt,-1.5*dt,1.5*dt)}
    else if(x.doi){x.lt+=clamp(x.doi-x.lt,-1.25*dt,1.25*dt);if(Math.abs(x.doi-x.lt)<.02){x.l+=x.doi;x.lt=0;x.doi=0;x.nhan=0;x.cho=6}}
    else if(x.cho<0&&x.k==='con'){x.cho=.6;if(kc<24&&vt<x.v0*.72&&x.v>1.5){const toi_=x.l<PHO.V12?PHO.LAN2:PHO.LAN1,ok=y=>{const h=(y.u-x.u)*x.d;return Math.abs(y.l+y.lt-toi_)>1.7||h>17||h<-(9+Math.max(0,y.v-x.v)*3.2+y.L/2)};
      const pl=[P.o0*x.d,P.o1*x.d],ph=(P.u-x.u)*x.d,trong=Math.max(...pl)<toi_-1.2||Math.min(...pl)>toi_+1.2||ph>17||ph<-14;if(trong&&D.every(y=>y===x||y.d!==x.d||ok(y))){x.doi=toi_-x.l;x.nhan=Math.sign(x.doi)}}}
    const du=x.u-P.u,dl=x.d*(x.l+x.lt)-P.o,k2=du*du+dl*dl;gan+=x.v/(18+k2)*(may?.6:x.k==='con'?1:2.4);
    /* Va chạm: chỉ xét xe ở sát bên */
    if(k2<90&&!XC.vaCham&&chongXe(x))XC.vaCham=x;
  }
  XC.on+=(gan-XC.on)*Math.min(1,dt*5);
  if(XC.vaCham){const x=XC.vaCham,v=Math.abs(s.v);x.v=0;XC.vaCham=null;snd.thud();s.v=0;x.dung=1;for(let i=0;i<12&&chongXe(x);i++)x.u-=x.d*.12;
    if(lesson&&lesson.duong&&exam&&!exam.over)dq(v>.3||P.o*x.d>0&&exam.b&&exam.b.k==='quay'?'Xử lý tình huống không hợp lý gây tai nạn':'Va chạm với xe khác');else say('Va vào xe khác. Dừng lại, nhìn quanh rồi đi tiếp.','bad','vaxe')}
}
/* Hai hình chữ nhật xoay có chồng lên nhau không */
function chongXe(x){
  const h=phoH(x.u)+(x.d<0?Math.PI:0),[cx,cy]=phoP(x.u,x.d*(x.l+x.lt)),B=[],c=Math.cos(h),n=Math.sin(h);for(const[a,b]of[[1,1],[1,-1],[-1,-1],[-1,1]]){const p=a*x.L/2*.98,q=b*x.W/2*.94;B.push([cx+p*c-q*n,cy+p*n+q*c])}
  const A=carCorners(s,-.03);for(const g of[s.h,s.h+Math.PI/2,h,h+Math.PI/2]){const X0=Math.cos(g),Y0=Math.sin(g),f=P=>{const v=P.map(q=>q[0]*X0+q[1]*Y0);return[Math.min(...v),Math.max(...v)]},[a0,a1]=f(A),[b0,b1]=f(B);if(a1<b0||b1<a0)return false}return true;
}
/* ---- Đưa vị trí xe lên hình ---- */
const _xm=new T.Matrix4(),_xq=new T.Matrix4(),_xc=new T.Color();
function veXeCo(I,c,N){
  const n={con:0,vua:0,banhv:0,xa:0,tai:0,buyt:0,may:0,mayxa:0,banh:0,phanh:0,nhan:0,bong:0},cx=V.cam.matrix.elements[12],cz=V.cam.matrix.elements[14],nhay=Math.floor(performance.now()/380)%2===0,aS=I.bong.userData.aS.array;
  const dat=(o,i,x,y,z)=>{_xq.copy(_xm).multiply(M4(x,y,z));o.setMatrixAt(i,_xq)};
  for(const x of XC.ds){
    if(Math.abs(x.u)>PHO.DAI-6)continue;const l=x.l+x.lt,[px,pz]=phoP(x.u,x.d*l),dl=x.lt-(x.lc===undefined?x.lt:x.lc);x.lc=x.lt;x.g+=(clamp(dl/Math.max(.02,x.v*fdt||.02),-.14,.14)-x.g)*.12;
    const h=phoH(x.u)+(x.d<0?Math.PI:0)+(x.k==='may'||x.doi?x.g:0),xa=Math.hypot(px-cx,pz-cz),k=x.k==='con'?(xa>62?'xa':xa>15?'vua':'con'):x.k==='may'?(xa>24?'mayxa':'may'):x.k;if(n[k]>=(N[k]||(k==='vua'?N.con:N.may)))continue;const i=n[k]++;
    _xm.makeRotationFromEuler(new T.Euler(x.k==='may'?-x.g*1.6:0,-h,x.k==='may'?0:clamp(x.a*.0055,-.035,.02),'YXZ')).setPosition(px,0,pz);
    for(const o of I[k])o.setMatrixAt(i,_xm);I[k][0].setColorAt(i,_xc.set(x.mau));if(x.k==='may'){I[k][2].setColorAt(i,_xc.set(x.ao));I[k][3].setColorAt(i,_xc.set(x.mu))}
    if(k==='con'||k==='vua')for(const b of c.cho){const B=k==='con'?'banh':'banhv';_xq.copy(_xm).multiply(M4(b.x,b.y,b.z,(b.z>0?-1:1)*0,b.z>0?0:Math.PI)).multiply(new T.Matrix4().makeRotationZ((b.z>0?-1:1)*x.q/c.r));I[B].setMatrixAt(n[B]++,_xq)}
    const j=n.bong++;_xq.copy(_xm).setPosition(px,.014,pz);_xq.makeRotationY(-h).setPosition(px,.014,pz);I.bong.setMatrixAt(j,_xq);aS[j*3]=x.L*.97;aS[j*3+1]=x.W*.96;aS[j*3+2]=x.H;
    if(x.a<-.9||x.v<.3){const Y=x.k==='con'?.84:x.k==='tai'?.72:x.k==='buyt'?.95:.66;if(x.k==='may')dat(I.phanh,n.phanh++,-.78,Y,0);else for(const z of[-1,1])dat(I.phanh,n.phanh++,-x.L/2-.0,Y,z*(x.W/2-.3))}
    if(x.nhan&&nhay)for(const e of[-1,1])dat(I.nhan,n.nhan++,e*(x.L/2-.08),.72,x.nhan*(x.W/2-.06));
  }
  for(const k of['con','vua','xa','tai','buyt','may','mayxa'])for(const o of I[k]){o.count=n[k];o.instanceMatrix.needsUpdate=true;if(o.instanceColor)o.instanceColor.needsUpdate=true}
  for(const k of['banh','banhv','phanh','nhan','bong']){I[k].count=n[k];I[k].instanceMatrix.needsUpdate=true}I.bong.userData.aS.needsUpdate=true;
}
