/* ---------- Máy ảnh, gương, khung hình ---------- */
const FOVS=[[.40,'rộng'],[.47,'vừa'],[.58,'hẹp']],look={yaw:0,drag:0,back:false,side:0,pitch:0,py:0};
const BASE_PITCH=-.115,EXPO=.74;
const TS=[['troi','troi.webp',1],['mt','moitruong.webp',0],['cay','cay.webp',1],['cayBong','cay-bong.webp',0],['nhua','nhua_d.webp',1],['nhuaN','nhua_n.webp',0],['betong','betong_d.webp',1],['betongN','betong_n.webp',0],['co1','co1.webp',1],['co2','co2.webp',1],['coN','co_n.webp',0],['vimo','vimo.webp',0],['aoI','ao_in.webp',0],['aoE','ao_ex.webp',0]];
async function taiHinh(bao){
  let xong=0;const N=TS.length+2,b=()=>bao(++xong/N),L=new T.TextureLoader().setPath('/v2/assets/'),G=new GLTFLoader().setPath('/v2/assets/').setMeshoptDecoder(MeshoptDecoder),an=V.r.capabilities.getMaxAnisotropy();
  const tex=TS.map(async([k,f,s])=>{const t=await L.loadAsync(f);t.colorSpace=s?T.SRGBColorSpace:T.NoColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=Math.min(8,an);
    if(k==='troi'){t.wrapT=T.ClampToEdgeWrapping;t.generateMipmaps=false;t.minFilter=T.LinearFilter}if(k==='cay'||k==='cayBong'){t.wrapS=t.wrapT=T.ClampToEdgeWrapping;t.anisotropy=4}if(k.startsWith('ao'))t.flipY=false;V.tex[k]=t;b()});
  const g=['cabin.glb','body.glb'].map(async f=>{const m=await G.loadAsync(f);b();return m.scene});
  await Promise.all(tex);for(const[u,k]of[['tNhua','nhua'],['tNhuaN','nhuaN'],['tVimo','vimo'],['tCo1','co1'],['tCo2','co2'],['tCoN','coN']])U[u].value=V.tex[k];const[cab,body]=await Promise.all(g);return{cab,body};
}
function dungTroi(){
  /* Ánh sáng bầu trời cho mọi bề mặt */
  const im=V.tex.mt.image,c=document.createElement('canvas');c.width=im.width;c.height=im.height;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(im,0,0);const d=x.getImageData(0,0,c.width,c.height).data,W=c.width,H=c.height,o=new Float32Array(W*H*4);
  for(let j=0;j<H;j++)for(let i=0;i<W;i++){const a=(j*W+i)*4,b=((H-1-j)*W+i)*4;for(let k=0;k<3;k++){const v=d[a+k]/255;o[b+k]=v*v*3}o[b+3]=1}
  const t=new T.DataTexture(o,W,H,T.RGBAFormat,T.FloatType);t.mapping=T.EquirectangularReflectionMapping;t.minFilter=t.magFilter=T.LinearFilter;t.needsUpdate=true;
  const p=new T.PMREMGenerator(V.r);V.sc.environment=p.fromEquirectangular(t).texture;p.dispose();t.dispose();V.sc.environmentIntensity=1.15;
  const m=new T.Mesh(new T.SphereGeometry(900,64,32,0,Math.PI*2,0,Math.PI*.52),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,uniforms:{t:{value:V.tex.troi}},
    vertexShader:'varying vec3 d;void main(){d=position;vec4 q=projectionMatrix*viewMatrix*vec4(cameraPosition+position,1.);gl_Position=q.xyww;gl_Position.z=q.w*.999999;}',
    fragmentShader:`uniform sampler2D t;varying vec3 d;
#include <common>
void main(){vec3 n=normalize(d);float u=atan(n.z,n.x)/6.2831853+.5,el=asin(clamp(n.y,-1.,1.))*57.29578;vec2 q=vec2(u,1.-clamp((90.-el)/93.,0.,1.));
 vec3 c=textureGrad(t,q,vec2(fwidth(n.x)*.1,0.),vec2(0.)).rgb*3.0;gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));m.frustumCulled=false;m.renderOrder=6;V.sc.add(m);V.troi=m;
}
function dungCanhChung(){
  const r=V.r;r.outputColorSpace=T.SRGBColorSpace;r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=EXPO;r.shadowMap.enabled=true;r.shadowMap.type=T.PCFShadowMap;r.shadowMap.autoUpdate=false;r.autoClear=true;
  const sc=V.sc=new T.Scene();sc.fog=new T.FogExp2(0x9fb0c4,.0021);sc.fog.color.setRGB(.60,.66,.74);
  V.cam=new T.PerspectiveCamera(60,1,.06,1400);V.cam.matrixAutoUpdate=false;V.cam.layers.enable(1);
  V.phu=new T.PerspectiveCamera(14,1,.06,1400);V.phu.matrixAutoUpdate=false;V.phu.layers.enable(1);
  const d=V.nang=new T.DirectionalLight(0xfff0da,6.2);d.castShadow=true;d.shadow.mapSize.set(2048,2048);const c=d.shadow.camera;c.left=c.bottom=-3.3;c.right=c.top=3.3;c.near=1;c.far=40;d.shadow.bias=-.0006;d.shadow.normalBias=.012;d.shadow.radius=1.6;sc.add(d,d.target);
}
function moSan(){
  if(!V.ready)return;const k=curMap;if(V.W&&V.W.key===k)return;if(V.W)V.sc.remove(V.W.g);
  const W=V.worlds[k]||(V.worlds[k]=k==='pho'?dungPho():dungSan(k));V.W=W;V.sc.add(W.g);
  U.tNang.value=W.nang.t;U.oNang.value.copy(W.nang.o);U.tSdf.value=W.mep.t;U.oSdf.value.copy(W.mep.o);
}
/* Máy quay của người lái, gắn vào thân xe nên nhún theo giảm xóc */
const _r=new T.Matrix4(),_e=new T.Euler(0,0,0,'YXZ');
function mayTrongXe(cam,yaw,pitch,dx=0,dy=0,dz=0){_e.set(pitch,-Math.PI/2-yaw,0);_r.makeRotationFromEuler(_e).setPosition(EYE.x+dx,EYE.y+dy,EYE.z+dz);cam.matrix.multiplyMatrices(X.than.matrixWorld,_r);cam.matrixWorldNeedsUpdate=true;cam.updateMatrixWorld(true)}
const mucNhin=()=>{
  if(look.back)return[2.84,-.12];if(look.side)return look.side<0?[-.98,-.14]:[1.0,-.16];
  const g=opt.view==='cab'?clamp(s.steer,-1,1)*(.10+.26*clamp(1-Math.abs(kmh(s))/15,0,1))*(s.v<-.05?0:1):0;return[look.drag+g,look.pitch];
};
let camH=null;
/* Điện thoại: nút nằm hai bên màn hình, nên dời tâm hình vào giữa khoảng trống và chọn góc nhìn vừa đủ rộng để gương trái không nằm dưới nút */
const KT={co:false,trai:0,phai:0,so:0};
function doKhungTrong(){KT.co=NG.dt;if(!NG.dt)return;const v=hop($('view')),t=hop($('trai')),p=hop($('pedals')),g=hop($('hopSo'));KT.trai=t.right-v.left;KT.phai=p.left-v.left;KT.so=g.left-v.left}
function datMay(w,h,dt){
  const c=V.cam,[ty,tp]=mucNhin(),e=1-Math.exp(-dt*(look.back||look.side?9:7));look.yaw+=(ty-look.yaw)*e;look.py+=(tp-look.py)*e;c.aspect=w/h;
  const cab=opt.view==='cab';uKinh.k.value=cab?.03:1;uKinh.a.value=cab?.035:.30;for(const m of X.aoI)m.aoMapIntensity=cab?7:3;
  if(cab){
    const f=KT.co?Math.min(.5,(KT.phai-KT.trai)/2/w/.85)*opt.fovK/.47:Math.max(opt.fovK,.40*h/w*1.18);c.fov=2*Math.atan(.5*h/(f*w))*180/Math.PI;c.near=.06;
    const q=clamp((Math.abs(look.yaw)-.9)/1.7,0,1);mayTrongXe(c,look.yaw,BASE_PITCH+look.py,-.02*q,.06*q,look.yaw>0?.24*q:-.05*q);
  }else if(opt.view==='chase'){
    if(camH==null)camH=s.h;let d=s.h-camH;d=Math.atan2(Math.sin(d),Math.cos(d));camH+=d*(1-Math.exp(-dt*3.2));
    c.fov=46;c.near=.3;const D=opt.chaseD,a=camH+look.yaw*1.0,el=.24+look.py*-.8,x=s.x+Math.cos(s.h)*1.35,z=s.y+Math.sin(s.h)*1.35,y=hillH(x,z);
    const p=v3(x-Math.cos(a)*D*Math.cos(el),y+1.0+D*Math.sin(el),z-Math.sin(a)*D*Math.cos(el));p.x=clamp(p.x,-WALL.x+.6,WALL.x-.6);p.z=clamp(p.z,-WALL.y+.6,WALL.y-.6);
    c.matrix.lookAt(p,v3(x,y+.85,z),v3(0,1,0)).setPosition(p);c.updateMatrixWorld(true);
  }else{
    updateCam(w,h);const a=opt.heading?cam.a:-Math.PI/2,el=1.0,z=cam.z*1.5*(opt.topK||1);c.fov=32;c.near=2;const D=h/(2*Math.tan(16*Math.PI/180)*z),y=hillH(cam.x,cam.y),p=v3(cam.x-Math.cos(a)*D*Math.cos(el),y+D*Math.sin(el),cam.y-Math.sin(a)*D*Math.cos(el));
    c.matrix.lookAt(p,v3(cam.x,y,cam.y),v3(0,1,0)).setPosition(p);c.updateMatrixWorld(true);
  }
  if(KT.co)c.setViewOffset(w,h,w/2-(KT.trai+(cab?KT.phai:KT.so))/2,0,w,h);else if(c.view)c.view=null;
  c.updateProjectionMatrix();
}
const _f=new T.Frustum(),_b=new T.Box3();
function thayGuong(c,g){_f.setFromProjectionMatrix(_m.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse));_b.setFromObject(g.me);return _f.intersectsBox(_b)}
function chupGuong(ten){
  const g=X.guong[ten],r=V.r,c=g.cam;c.matrixWorldNeedsUpdate=true;c.updateMatrixWorld(true);c.layers.set(0);if(ten==='giua')c.layers.enable(1);
  const k=uKinh.k.value,a=uKinh.a.value;uKinh.k.value=ten==='giua'?.03:1;uKinh.a.value=ten==='giua'?.10:.85;X.noc.visible=false;
  r.setRenderTarget(g.rt);r.render(V.sc,c);r.setRenderTarget(null);X.noc.visible=true;uKinh.k.value=k;uKinh.a.value=a;
}
/* ---- Hai mức hình ----
   Đẹp: khung nào cũng vẽ đủ ba gương. Nhẹ: mỗi khung chỉ vẽ một gương, gương người học đang cần thì được vẽ dày hơn.
   opt.hinh trống là web tự chọn (V.may); người học bấm nút thì giữ theo lựa chọn đó. */
const CARD_YEU=/UHD|HD Graphics|SwiftShader|Basic Render|GMA|Mali|Adreno|PowerVR|Radeon(\(TM\))? (R[2-7]|HD|Vega [3-8]\b)/i;
const hinhNhe=()=>(opt.hinh||V.may)==='nhe';
function doanMay(){
  let ten='';try{const x=V.r.getContext(),e=x.getExtension('WEBGL_debug_renderer_info');ten=String(x.getParameter(e?e.UNMASKED_RENDERER_WEBGL:x.RENDERER))}catch(e){}
  V.may=CARD_YEU.test(ten)?'nhe':'dep';
}
function datHinh(){
  const n=hinhNhe()?2:4;if(X.guong)for(const k in X.guong){const rt=X.guong[k].rt;if(rt.samples!==n){rt.dispose();rt.samples=n}}
  V.q=1;V.qt=0;V.ema=16.7;V.cho=5000;V.lenLuc=0;if(V.r&&V.ready)kichThuoc(true);
}
/* Giữ hình mượt: chậm thì chuyển sang mức Nhẹ trước, vẫn chậm mới giảm độ nét; hết chậm thì tăng nét trở lại */
/* Đã giảm hết mức mà vẫn dưới 25 hình/giây thì mời về bản cũ, chỉ nhắc một lần */
function moiV1(){if(V.daMoi)return;V.daMoi=true;$('chamV1').hidden=false;track('slow_hint',{})}
function giuMuot(ms){
  if(ms>200){V.lu=(V.lu||0)+1;if(V.lu>7)moiV1();return}
  V.lu=0;V.tre=V.ema>40&&V.q<=.56?(V.tre||0)+ms:0;if(V.tre>6000)moiV1();
  V.ema+=(ms-V.ema)*.04;V.qt+=ms;V.lenLuc+=ms;if(V.qt<1400)return;
  if(V.ema>20.5&&!opt.hinh&&V.may==='dep'){if(V.qt<2600)return;V.may='nhe';datHinh();syncOpts();return}
  if(V.ema>25&&V.q>.55){if(V.lenLuc<9000&&V.daLen)V.cho=Math.min(120000,V.cho*3);V.q=Math.max(.55,V.q*.86);V.qt=0;V.daLen=false;kichThuoc(true)}
  else if(V.ema<18&&V.q<1&&V.qt>V.cho){V.q=Math.min(1,V.q*1.1);V.qt=0;V.lenLuc=0;V.daLen=true;kichThuoc(true)}
}
/* Bóng của xe chỉ vẽ lại khi xe đổi hướng, nghiêng, đánh lái; chạy thẳng thì bóng đi theo xe */
const bongCu=[];
function veBong(c){
  const e=X.than.matrixWorld.elements,k=[e[0],e[1],e[2],e[4],e[5],e[6],e[8],e[9],e[10],(e[13]-c.y),s.steer*.4,s.hb?1:0,X.so.x,X.so.y,s.clutch*.2,s.brake*.2,s.gas*.2];
  let d=bongCu.length?0:9;for(let i=0;i<k.length&&d<.004;i++)d+=Math.abs(k[i]-bongCu[i]);
  const coc=cones.some(q=>Math.hypot(q.x-c.x,q.y-c.z)<6);
  if(d>=.004||coc||V.bongW!==V.W){for(let i=0;i<k.length;i++)bongCu[i]=k[i];V.bongW=V.W;V.r.shadowMap.needsUpdate=true}
  else V.nang.shadow.updateMatrices(V.nang);
}
/* Mức Nhẹ: chọn gương cho khung này. Lúc lùi, ghép xe thì hai gương ngoài được vẽ dày hơn gương giữa */
function chonGuong(o,pip){
  if(o.length<2)return o;const d=(pip||s.gear==='R'?['phai','trai','phai','trai','giua']:['trai','giua','phai']).filter(k=>o.includes(k));return[d[guongT%d.length]];
}
let vw=0,vh=0;
function kichThuoc(ep){const r=hop($('view')),w=Math.max(2,Math.round(r.width)),h=Math.max(2,Math.round(r.height));if(!ep&&w===vw&&h===vh)return;vw=w;vh=h;doKhungTrong();V.r.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)*V.q);V.r.setSize(w,h,false)}
function canGuongPhai(){
  if(opt.view!=='cab'||look.back||look.side)return false;const ex=lesson&&lesson.exam&&exam&&!exam.over&&exam.active?exam.ids[exam.i]:'';
  return s.gear==='R'||s.blink===1||ex==='ngang'||ex==='vet'||ex==='doc'||!!(lesson&&(lesson.bay||lesson.id==='rev'));
}
function vung(t){
  const W=V.W,z=lesson&&!finished&&lesson.zone,p=.5+.5*Math.sin(t/300),hien=o=>{o.visible=true};W.zone.visible=W.bay.visible=false;
  const dat=(o,x,y,a,b)=>{hien(o);o.position.set(x,hillH(x,y)+.012,y);o.scale.set(a,1,b);const sl=hillH(x+.5,y)-hillH(x-.5,y);o.rotation.z=Math.atan(sl);o.material.opacity=.14+p*.18};
  if(z&&curMap!=='pho')dat(W.zone,z.x,z.y,z.w,z.h);if(lesson&&lesson.bay&&!finished)dat(W.bay,(BAY.x0+BAY.x1)/2,(BAY.y0+BAY.y1)/2,BAY.x1-BAY.x0,BAY.y1-BAY.y0);
  W.path.visible=opt.path&&opt.view!=='cab'&&(s.engine||s.v!==0);
  if(W.path.visible){const{L,R,rev}=pathPoints(),a=W.pathGeo.attributes.position,q=a.array;let n=0;
    for(const P of[L,R])for(let i=1;i<P.length&&n<3*6*598;i++){if(i%4===0)continue;const[x0,y0]=P[i-1],[x1,y1]=P[i],l=Math.hypot(x1-x0,y1-y0)||1,nx=-(y1-y0)/l*.05,ny=(x1-x0)/l*.05,A=[x0+nx,y0+ny],B=[x1+nx,y1+ny],C=[x1-nx,y1-ny],D=[x0-nx,y0-ny];for(const[u,v]of[A,B,C,A,C,D]){q[n++]=u;q[n++]=hillH(u,v)+.02;q[n++]=v}}
    W.pathGeo.setDrawRange(0,n/3);a.needsUpdate=true;W.path.material.color.set(rev?'#ff9d2e':'#6fe88c')}
}
function den(t){
  const D=V.W.den;if(!D)return;const L=exam?exam.light:'green',n=exam&&L==='red'&&exam.lightLeft>0?String(Math.ceil(exam.lightLeft)).padStart(2,'0'):'',k=L+n;if(k===D.key)return;D.key=k;
  ['red','yellow','green'].forEach((c,i)=>{const m=D.lamps[i];if(c===L)m.material.color.copy(m.userData.on);else m.material.color.copy(m.userData.on).multiplyScalar(.012)});
  const c=D.cd.getContext('2d');c.fillStyle='#060708';c.fillRect(0,0,128,96);if(n){c.fillStyle='#ff3222';c.font='700 78px "Chakra Petch",monospace';c.textAlign='center';c.textBaseline='middle';c.fillText(n,64,52)}D.tx.needsUpdate=true;
}
let guongT=0;
function veKhung(t,dt){
  const r=V.r,W=V.W;kichThuoc();capXe(t,dt);datMay(vw,vh,dt||.0001);vung(t);den(t);if(W.xe)W.xe.ve();
  const c=v3(s.x+Math.cos(s.h)*1.35,.6+X.g.position.y,s.y+Math.sin(s.h)*1.35);V.nang.target.position.copy(c);V.nang.position.copy(c).addScaledVector(SUN,20);V.nang.target.updateMatrixWorld();V.nang.updateMatrixWorld();
  const cab=opt.view==='cab',pip=canGuongPhai();$('guongPhai').hidden=!pip;X.gam.visible=true;
  V.mCay.uniforms.k.value=1;V.mCay.uniforms.ng.value.copy(opt.view==='top'?v3().setFromMatrixColumn(V.cam.matrix,1).lerp(v3(0,1,0),.45):v3(0,1,0));
  if(cab){if(W.xe)locPho(W,true);guongT++;const o=[];if(thayGuong(V.cam,X.guong.giua))o.push('giua');if(thayGuong(V.cam,X.guong.trai))o.push('trai');if(pip||thayGuong(V.cam,X.guong.phai))o.push('phai');
    (hinhNhe()?chonGuong(o,pip):o).forEach(chupGuong)}
  if(W.xe)locPho(W,false);
  veBong(c);r.setRenderTarget(null);r.setViewport(0,0,vw,vh);r.setScissorTest(false);r.render(V.sc,V.cam);
  if(pip){/* Ô gương phải: đúng hình người lái thấy khi liếc sang gương phải */
    const q=hop($('guongPhai')),v=hop($('view')),w=q.width,h=q.height,p=V.phu,C=X.guong.phai.C,dx=C.x-EYE.x,dy=C.y-EYE.y,dz=C.z-EYE.z,yaw=Math.atan2(dz,dx),l=Math.hypot(dx,dz);
    p.aspect=w/h;p.fov=2*Math.atan(.083/Math.hypot(l,dy))*180/Math.PI;p.updateProjectionMatrix();mayTrongXe(p,yaw+.004,Math.atan2(dy,l));
    r.autoClear=false;const X0=q.left-v.left,Y0=v.bottom-q.bottom;r.setViewport(X0,Y0,w,h);r.setScissor(X0,Y0,w,h);r.setScissorTest(true);r.clear();r.render(V.sc,p);r.setScissorTest(false);r.autoClear=true}
}
/* Vô lăng trên màn hình: tâm và bán kính (điểm ảnh), để kéo bằng chuột */
function vlManHinh(){const a=v3(1.8857,.8564,-.3668).applyMatrix4(X.than.matrixWorld),b=v3(1.8857,.8564,-.3668+.19).applyMatrix4(X.than.matrixWorld),q=p=>{p.project(V.cam);return[(p.x+1)/2*vw,(1-p.y)/2*vh,p.z]},A=q(a),B=q(b),k=hop($('view'));return{x:A[0]+k.left,y:A[1]+k.top,r:Math.hypot(B[0]-A[0],B[1]-A[1]),ok:A[2]<1&&opt.view==='cab'}}
