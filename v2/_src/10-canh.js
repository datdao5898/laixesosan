/* ---------- Cảnh 3D của sân ---------- */
/* Toạ độ sân (x đông, y nam, z lên) đổi sang three.js là (x, z, y): trục y của three.js hướng lên. */
const SUN=new T.Vector3(-.52,.69,-.50).normalize(),EXAM_H=.13;
const V={r:null,sc:null,cam:null,worlds:{},W:null,tex:{},env:null,ready:false,q:1,ema:1/60,qt:0};
/* Uniform dùng chung: mặt nạ nắng của sân đang mở (R: có nắng, G: độ thoáng với bầu trời) */
const U={tNang:{value:null},oNang:{value:new T.Vector4(0,0,1,1)},hNang:{value:SUN},tNhua:{value:null},tNhuaN:{value:null},tVimo:{value:null},tCo1:{value:null},tCo2:{value:null},tCoN:{value:null},tSdf:{value:null},oSdf:{value:new T.Vector4(0,0,1,1)},kAO:{value:1}};
/* Mã hoá căn bậc hai trong ảnh nướng sáng để vùng tối không bị sọc */
T.ShaderChunk.aomap_fragment=T.ShaderChunk.aomap_fragment.replace('float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;','float ambientOcclusion = texture2D( aoMap, vAoMapUv ).r; ambientOcclusion *= ambientOcclusion; ambientOcclusion = aoMapIntensity * ambientOcclusion / ( 1. + ( aoMapIntensity - 1. ) * ambientOcclusion );');
const GL_NANG=`
varying vec3 vWP;uniform sampler2D tNang;uniform vec4 oNang;uniform vec3 hNang;
vec2 nangTai(vec3 p){vec2 g=p.xz-hNang.xz*(max(p.y,0.)/hNang.y);return texture2D(tNang,(g-oNang.xy)*oNang.zw+.5).rg;}
`;
/* Gắn bóng cây, bóng nhà đã vẽ sẵn (mặt nạ nắng) vào một chất liệu; thêm: đoạn mã riêng cho mặt đường và cỏ */
function coNang(m,them){
  m.onBeforeCompile=sh=>{
    for(const k of['tNang','oNang','hNang'])sh.uniforms[k]=U[k];
    sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vWP;').replace('#include <project_vertex>',`#include <project_vertex>
      {vec4 w4=vec4(transformed,1.);
      #ifdef USE_INSTANCING
      w4=instanceMatrix*w4;
      #endif
      vWP=(modelMatrix*w4).xyz;}`);
    sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\n'+GL_NANG)
      .replace('#include <lights_fragment_begin>',T.ShaderChunk.lights_fragment_begin.replace('getDirectionalLightInfo( directionalLight, directLight );','getDirectionalLightInfo( directionalLight, directLight );\ndirectLight.color*=nangTai(vWP).r;'));
    if(them)them(sh);
  };
  m.customProgramCacheKey=()=>'nang'+(them?them.ten:'');return m;
}
/* Mặt đường, vạch sơn và cỏ dùng chung một chất liệu, khác nhau ở phần lấy màu */
function matDat(loai){
  const them=sh=>{
    for(const k of['tNhua','tNhuaN','tVimo','tCo1','tCo2','tCoN','tSdf','oSdf'])sh.uniforms[k]=U[k];
    sh.fragmentShader=sh.fragmentShader.replace('void main() {',`
uniform sampler2D tNhua,tNhuaN,tVimo,tCo1,tCo2,tCoN,tSdf;uniform vec4 oSdf;vec3 gPh;float gRo;
void main() {`).replace('#include <map_fragment>',`
  vec2 p=vWP.xz;float sd=texture2D(tSdf,(p-oSdf.xy)*oSdf.zw+.5).r;
  float vm=texture2D(tVimo,p/23.).r,n1=texture2D(tVimo,p/61.).g,n2=texture2D(tVimo,p/9.7).b;
  ${loai==='co'?`
  #ifdef CAT_MEP
  if(sd<${(CURB-.12).toFixed(2)})discard;
  #endif
  vec3 c1=texture2D(tCo1,p/2.3).rgb,c2=texture2D(tCo2,p/3.1).rgb,c3=texture2D(tCo2,p.yx/11.7).rgb;
  vec3 col=mix(c1*vec3(1.25,1.12,.9),c2*vec3(.92,.98,.72),smoothstep(.34,.66,n1+(n2-.5)*.5));
  col*=mix(vec3(1.),c3*3.6,.35)*(.72+.62*n2);
  col=mix(col,vec3(.19,.155,.10),.35*smoothstep(.66,.78,n2)*smoothstep(.45,.6,n1));
  vec3 nt=texture2D(tCoN,p/3.1).rgb;gPh=vec3((nt.xy-.5)*1.7,0.);gRo=.95;col*=mix(.62,1.,nt.b);
  `:`
  vec3 a1=texture2D(tNhua,p/2.7).rgb,a2=texture2D(tNhua,p.yx/6.9+.37).rgb;
  vec3 col=mix(a1,a2,.38);float hat=col.g;
  col*=vec3(1.0,.985,.955)*(.50+.50*vm+.30*(n1-.5)+.35*(n2-.5));
  float d=-sd,v1=(d-.95)*2.6,v2=(d-2.6)*2.6;
  float vet=exp(-v1*v1)+exp(-v2*v2);col*=1.-.13*vet;
  col=mix(col,vec3(.235,.205,.165)*(.7+.6*n2),.55*smoothstep(.55,-.05,d+(n2-.5)*.5)*step(-.6,d));
  vec3 nt=texture2D(tNhuaN,p/2.7).rgb;gPh=vec3((nt.xy-.5)*1.5,0.);gRo=mix(.80,.97,nt.b)-.10*vet;
  ${loai==='son'?`
  float mon=smoothstep(.10,.34,hat*1.15+(n2-.5)*.55+(vm-.5)*.5+.10);
  col=mix(col,vColor.rgb*(.94+.22*n2),mon*.94);gRo=mix(gRo,.62,mon);gPh*=1.-.5*mon;
  `:''}`}
  diffuseColor.rgb=col;`).replace('#include <color_fragment>','').replace('#include <roughnessmap_fragment>','float roughnessFactor=gRo;')
    .replace('#include <normal_fragment_maps>',`{vec3 bn=inverseTransformDirection(normal,viewMatrix);bn=normalize(bn+vec3(gPh.x,0.,-gPh.y));normal=normalize((viewMatrix*vec4(bn,0.)).xyz);}`)
    .replace('#include <aomap_fragment>','{float th=nangTai(vWP).g;reflectedLight.indirectDiffuse*=th;reflectedLight.indirectSpecular*=th;}');
  };
  Object.defineProperty(them,'ten',{value:loai+(loai==='co'?Math.random():'')});
  const m=coNang(new T.MeshStandardMaterial({color:0xffffff,roughness:1,metalness:0,vertexColors:loai==='son',envMapIntensity:1,side:T.DoubleSide}),them);
  m.polygonOffset=true;const k=loai==='son'?-3:loai==='duong'?-1.5:0;m.polygonOffsetFactor=k*.6;m.polygonOffsetUnits=k*3;
  return m;
}
const lin=h=>new T.Color(h);
/* Gom khối: hộp, trụ, tứ giác cùng chất liệu thành một lưới */
class Khoi{
  constructor(){this.p=[];this.n=[];this.u=[];this.c=[]}
  tri(a,b,c,n,ua,ub,uc,k){this.p.push(...a,...b,...c);this.n.push(...n,...n,...n);this.u.push(...ua,...ub,...uc);for(let i=0;i<3;i++)this.c.push(k.r,k.g,k.b)}
  /* Tứ giác a b c d theo chiều ngược kim đồng hồ nhìn từ phía pháp tuyến */
  quad(a,b,c,d,col,uv,S=2.5){const k=col.isColor?col:lin(col),v=(p,q)=>[q[0]-p[0],q[1]-p[1],q[2]-p[2]],e=v(a,b),f=v(a,d);
    let n=[e[1]*f[2]-e[2]*f[1],e[2]*f[0]-e[0]*f[2],e[0]*f[1]-e[1]*f[0]];const l=Math.hypot(...n)||1;n=n.map(x=>x/l);
    if(!uv){const w=Math.hypot(...e)/S,h=Math.hypot(...f)/S,o=(a[0]+a[2]*1.7+a[1])*.31;uv=[[o,0],[o+w,0],[o+w,h],[o,h]]}
    this.tri(a,b,c,n,uv[0],uv[1],uv[2],k);this.tri(a,c,d,n,uv[0],uv[2],uv[3],k)}
  /* Hộp: tâm đáy (x, y0, z), cỡ (dài x, cao, dày z), xoay quanh trục đứng */
  hop(x,y0,z,w,h,d,col,ry=0,bo=''){const c=Math.cos(ry),s=Math.sin(ry),P=(a,b,e)=>[x+a*c+e*s,y0+b,z-a*s+e*c],a=w/2,e=d/2;
    if(!bo.includes('t'))this.quad(P(-a,h,e),P(a,h,e),P(a,h,-e),P(-a,h,-e),col);if(bo.includes('d'))this.quad(P(-a,0,-e),P(a,0,-e),P(a,0,e),P(-a,0,e),col);
    this.quad(P(-a,0,e),P(a,0,e),P(a,h,e),P(-a,h,e),col);this.quad(P(a,0,-e),P(-a,0,-e),P(-a,h,-e),P(a,h,-e),col);
    this.quad(P(a,0,e),P(a,0,-e),P(a,h,-e),P(a,h,e),col);this.quad(P(-a,0,-e),P(-a,0,e),P(-a,h,e),P(-a,h,-e),col)}
  /* Trụ từ điểm A tới điểm B (toạ độ three) */
  tru(A,B,r0,r1,col,n=10,nap=true){const k=lin(col),a=new T.Vector3(...A),b=new T.Vector3(...B),d=b.clone().sub(a),l=d.length();d.normalize();
    const t=Math.abs(d.y)<.9?new T.Vector3(0,1,0):new T.Vector3(1,0,0),x=t.cross(d).normalize(),z=d.clone().cross(x),q=(o,r,i)=>{const g=i/n*2*Math.PI;return o.clone().addScaledVector(x,Math.cos(g)*r).addScaledVector(z,Math.sin(g)*r)};
    for(let i=0;i<n;i++){const P=[q(a,r0,i),q(a,r0,i+1),q(b,r1,i+1),q(b,r1,i)],N=[i,i+1,i+1,i].map(j=>q(new T.Vector3(),1,j));
      for(const j of[[0,1,2],[0,2,3]])for(const m of j){this.p.push(...P[m].toArray());this.n.push(...N[m].toArray());this.u.push((m===0||m===3?i:i+1)/n,m<2?0:l);this.c.push(k.r,k.g,k.b)}
      if(nap)for(const[o,r,s]of[[b,r1,1]])if(r>.005)this.tri(o.toArray(),q(o,r,i).toArray(),q(o,r,i+1).toArray(),d.clone().multiplyScalar(s).toArray(),[0,0],[0,0],[0,0],k)}}
  geo(){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(this.p,3));g.setAttribute('normal',new T.Float32BufferAttribute(this.n,3));g.setAttribute('uv',new T.Float32BufferAttribute(this.u,2));g.setAttribute('color',new T.Float32BufferAttribute(this.c,3));return g}
}
/* Đa giác trên mặt đất thành lưới, nâng theo mặt dốc; nhóm: [[màu, [đa giác...]]...] */
function luoiDat(nhom,dy=0){
  const pos=[],nor=[],col=[];
  for(const[mau,polys]of nhom){const k=mau?lin(mau):null;
    for(const p of polys)for(const[q]of hillSplit(p)){
      const P=q.map(v=>[v[0],hillH(v[0],v[1])+dy,v[1]]);
      for(let i=1;i<P.length-1;i++){let a=P[0],b=P[i],c=P[i+1];
        const e=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],f=[c[0]-a[0],c[1]-a[1],c[2]-a[2]];let n=[e[1]*f[2]-e[2]*f[1],e[2]*f[0]-e[0]*f[2],e[0]*f[1]-e[1]*f[0]];const l=Math.hypot(...n);if(l<1e-9)continue;
        if(n[1]<0){[b,c]=[c,b];n=n.map(x=>-x)}n=n.map(x=>x/l);
        pos.push(...a,...b,...c);nor.push(...n,...n,...n);if(k)for(let j=0;j<3;j++)col.push(k.r,k.g,k.b)}}}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('normal',new T.Float32BufferAttribute(nor,3));if(col.length)g.setAttribute('color',new T.Float32BufferAttribute(col,3));return g;
}
/* Bản đồ khoảng cách tới mép đường, để cắt cỏ đúng mép bó vỉa và làm bụi mép đường */
function banDoMep(key){
  const W=WALL.x*2+8,H=WALL.y*2+8,st=.25,nx=Math.ceil(W/st),ny=Math.ceil(H/st),a=new Uint16Array(nx*ny),f=T.DataUtils.toHalfFloat;
  for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const x=(i+.5)/nx*W-W/2,y=(j+.5)/ny*H-H/2;a[j*nx+i]=f(clamp(roadGap(key,x,y),-8,8))}
  const t=new T.DataTexture(a,nx,ny,T.RedFormat,T.HalfFloatType);t.minFilter=t.magFilter=T.LinearFilter;t.needsUpdate=true;return{t,o:new T.Vector4(0,0,1/W,1/H)};
}
/* ---------- Cây: ảnh chụp 8 hướng từ mẫu cây thật, luôn quay mặt về phía người nhìn ---------- */
const CAY=[{f:4.557},{f:5.06},{f:25.64}];
function matCay(){
  return new T.ShaderMaterial({uniforms:{t:{value:V.tex.cay},k:{value:1.55},ng:{value:new T.Vector3(0,1,0)},fogColor:{value:new T.Color()},fogDensity:{value:0}},fog:true,side:T.DoubleSide,alphaToCoverage:true,
    vertexShader:`uniform vec3 ng;attribute vec4 aT;attribute vec4 aC;varying vec2 v0,v1;varying float vm;varying vec4 vC;varying float vY;
#include <fog_pars_vertex>
void main(){vec3 c=vec3(aT.x,aC.w,aT.y);vec2 d=cameraPosition.xz-c.xz;float L=max(length(d),.001);d/=L;
 float lat=fract(aT.x*7.31+aT.y*3.17)>.5?1.:1.;vec3 P=c+vec3(d.y,0.,-d.x)*position.x*aT.z*lat;P+=ng*position.y*aT.z;
 float a=atan(-d.y,d.x)/6.2831853*8.;a=mod(a+8.,8.);float i=floor(a),f=a-i;vm=smoothstep(.36,.64,f);
 float row=2.-aT.w;vec2 u=vec2(position.x*lat+.5,position.y);v0=vec2((mod(i,8.)+u.x)/8.,(row+u.y)/3.);v1=vec2((mod(i+1.,8.)+u.x)/8.,(row+u.y)/3.);
 vC=aC;vY=position.y;vec4 mvPosition=viewMatrix*vec4(P,1.);gl_Position=projectionMatrix*mvPosition;
#include <fog_vertex>
}`,
    fragmentShader:`uniform sampler2D t;uniform float k;varying vec2 v0,v1;varying float vm;varying vec4 vC;varying float vY;
#include <common>
#include <fog_pars_fragment>
void main(){vec4 A=texture2D(t,v0),B=texture2D(t,v1);float a=mix(A.a,B.a,vm);
 vec2 dx=fwidth(v0*vec2(4096.,1536.));float lod=log2(max(max(dx.x,dx.y),1.));a*=1.+lod*.22;if(vY>1.-max(.008,exp2(lod)*1.5/512.))discard;/* mép trên khung ảnh lẫn sang ô bên cạnh */
 if(a<.08)discard;vec3 c=(A.rgb*A.a*(1.-vm)+B.rgb*B.a*vm)/max(A.a*(1.-vm)+B.a*vm,.01);
 float s=clamp((a-.5)/max(fwidth(a),.001)+.5,0.,1.);if(s<.02)discard;
 gl_FragColor=vec4(c*vC.rgb*k*mix(.62,1.,smoothstep(0.,.35,vY)),s);
#include <tonemapping_fragment>
#include <colorspace_fragment>
#include <fog_fragment>
}`});
}
/* ds: [x, y, cỡ khung, loại, màu, cao độ] */
function luoiCay(ds){
  const g=new T.InstancedBufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0],3));g.setIndex([0,1,2,0,2,3]);
  const a=[],c=[];for(const[x,y,z,k,m,h]of ds){a.push(x,y,z,k);c.push(...m,h||0)}
  g.setAttribute('aT',new T.InstancedBufferAttribute(new Float32Array(a),4));g.setAttribute('aC',new T.InstancedBufferAttribute(new Float32Array(c),4));g.instanceCount=ds.length;
  const m=new T.Mesh(g,V.mCay||(V.mCay=matCay()));m.frustumCulled=false;return m;
}
function dsCay(key){
  const r=rng(key==='exam'?31:17),trong=[],ngoai=[],tint=()=>{const v=.86+r()*.3;return[v*(.94+r()*.12),v,v*(.9+r()*.12)]};
  for(const[x,y,q]of TREES){const k=r()<.62?0:1;trong.push([x,y,(k?1.9:2.05)*q*(.92+r()*.2),k,tint(),-.05])}
  /* Vành cây ngoài tường rào: hàng gần thấp, hàng xa cao, che kín chân trời */
  for(const[off,buoc,cao,l]of[[9,7,9,0],[17,9,13,2],[30,12,18,2],[52,15,21,2],[85,20,24,2]]){
    const X=WALL.x+off,Y=WALL.y+off;
    const dat=(x,y)=>{if(r()<.08)return;ngoai.push([x+(r()-.5)*buoc,y+(r()-.5)*buoc*.8,cao*(.75+r()*.5),l===0?(r()<.5?0:1):2,tint(),-.3])};
    for(let x=-X;x<=X;x+=buoc){dat(x,-Y);dat(x,Y)}for(let y=-Y;y<=Y;y+=buoc){dat(-X,y);dat(X,y)}
  }
  return{trong,ngoai};
}
/* ---------- Mặt nạ nắng: chiếu bóng cây, nhà, cột xuống đất theo hướng mặt trời, vẽ một lần lúc mở sân ---------- */
function veNang(W){
  const[w,h,px0]=W.kNang||[WALL.x*2+60,WALL.y*2+60,4096],px=Math.min(px0,V.r.capabilities.maxTextureSize),rt=new T.WebGLRenderTarget(px,Math.round(px*h/w),{format:T.RGFormat,type:T.UnsignedByteType,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter,magFilter:T.LinearFilter,depthBuffer:false});
  rt.texture.anisotropy=8;
  const sc=new T.Scene(),cam=new T.OrthographicCamera(-1,1,1,-1,0,1),B={blending:T.CustomBlending,blendSrc:T.ZeroFactor,blendDst:T.SrcColorFactor,blendEquation:T.AddEquation,depthTest:false,depthWrite:false,side:T.DoubleSide};
  const uni={S:{value:SUN},b:{value:new T.Vector2(2/w,2/h)}},CH='vec4 chieu(vec3 P,float y0){vec2 g=P.xz-S.xz*((P.y-y0)/S.y);return vec4(g.x*b.x,g.y*b.y,0.,1.);}';
  const mk=new T.ShaderMaterial({...B,uniforms:uni,vertexShader:`uniform vec3 S;uniform vec2 b;${CH}void main(){vec3 P=(modelMatrix*vec4(position,1.)).xyz;gl_Position=chieu(P,0.);}`,fragmentShader:'void main(){gl_FragColor=vec4(0.,1.,1.,1.);}'});
  for(const o of W.bong){const m=new T.Mesh(o.geometry,mk);m.frustumCulled=false;sc.add(m)}
  /* Bóng cây: ảnh cây nhìn từ hướng mặt trời */
  const up=new T.Vector3(0,1,0).addScaledVector(SUN,-SUN.y).normalize(),rt3=new T.Vector3().crossVectors(up,SUN).normalize();
  const g=new T.InstancedBufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3));g.setIndex([0,1,2,0,2,3]);
  const gc=W.cayTrong.geometry;g.setAttribute('aT',gc.attributes.aT);g.instanceCount=gc.instanceCount;
  const mt=new T.ShaderMaterial({...B,uniforms:{...uni,Up:{value:up},Rt:{value:rt3},t:{value:V.tex.cayBong}},vertexShader:`attribute vec4 aT;uniform vec3 S,Up,Rt;uniform vec2 b;varying vec2 u;${CH}
void main(){vec3 C=vec3(aT.x,aT.z*.5,aT.y),P=C+(Rt*position.x+Up*position.y)*1.1*aT.z;u=vec2((aT.w+position.x+.5)/3.,position.y+.5);gl_Position=chieu(P,0.);}`,
    fragmentShader:'uniform sampler2D t;varying vec2 u;void main(){float a=texture2D(t,u).r;gl_FragColor=vec4(1.-.93*a,1.,1.,1.);}'});
  const mb=new T.Mesh(g,mt);mb.frustumCulled=false;sc.add(mb);
  /* Chỗ kém thoáng dưới tán cây */
  const ma=new T.ShaderMaterial({...B,uniforms:uni,vertexShader:`attribute vec4 aT;uniform vec2 b;varying vec2 u;void main(){u=position.xy*2.;vec2 g=aT.xy+position.xy*aT.z*1.05;gl_Position=vec4(g*b,0.,1.);}`,fragmentShader:'varying vec2 u;void main(){float d=length(u);float k=smoothstep(1.,.0,d);gl_FragColor=vec4(1.,1.-.5*k,1.,1.);}'});
  const mc=new T.Mesh(g,ma);mc.frustumCulled=false;sc.add(mc);
  /* Chân tường và chân nhà */
  const ga=[];for(const[x0,y0,x1,y1,k]of W.chan)ga.push([x0,y0,x1,y1,k]);
  if(ga.length){const p=[],q=[];for(const[x0,y0,x1,y1,k]of ga){const R=1.6,A=[x0-R,y0-R],C=[x1+R,y1+R];for(const[a,c]of[[A[0],A[1]],[C[0],A[1]],[C[0],C[1]],[A[0],A[1]],[C[0],C[1]],[A[0],C[1]]]){p.push(a,c,0);q.push(x0,y0,x1,y1)}}
    const gg=new T.BufferGeometry();gg.setAttribute('position',new T.Float32BufferAttribute(p,3));gg.setAttribute('q',new T.Float32BufferAttribute(q,4));
    sc.add(new T.Mesh(gg,new T.ShaderMaterial({...B,uniforms:uni,vertexShader:'attribute vec4 q;uniform vec2 b;varying vec2 p;varying vec4 Q;void main(){p=position.xy;Q=q;gl_Position=vec4(p*b,0.,1.);}',fragmentShader:'varying vec2 p;varying vec4 Q;void main(){vec2 d=max(Q.xy-p,p-Q.zw);float l=length(max(d,0.));gl_FragColor=vec4(1.,1.-.45*exp(-l*2.2),1.,1.);}'})))}
  const r=V.r,c0=new T.Color();r.getClearColor(c0);const a0=r.getClearAlpha();r.setRenderTarget(rt);r.setClearColor(0xffffff,1);r.clear();r.render(sc,cam);r.setRenderTarget(null);r.setClearColor(c0,a0);
  W.nang={t:rt.texture,o:new T.Vector4(0,0,1/w,1/h)};
}
/* ---------- Chữ trên biển: một tấm ảnh chung cho mọi biển của sân ---------- */
class TamChu{
  constructor(w=2048,h=2048){this.cv=document.createElement('canvas');this.cv.width=w;this.cv.height=h;this.c=this.cv.getContext('2d');this.x=this.y=this.hh=0}
  o(w,h,ve){if(this.x+w>this.cv.width){this.x=0;this.y+=this.hh+4;this.hh=0}const x=this.x,y=this.y,c=this.c;c.save();c.beginPath();c.rect(x,y,w,h);c.clip();c.translate(x,y);ve(c,w,h);c.restore();this.x+=w+4;this.hh=Math.max(this.hh,h);
    const W=this.cv.width,H=this.cv.height;return[[x/W,1-(y+h)/H],[(x+w)/W,1-(y+h)/H],[(x+w)/W,1-y/H],[x/W,1-y/H]]}
  tex(){const t=new T.CanvasTexture(this.cv);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t}
}
function chuVua(c,txt,x,y,w,size,font='700',max=2){
  const ds=[];let d='';c.font=`${font} ${size}px "Be Vietnam Pro",sans-serif`;
  for(const t of txt.split(' ')){const n=d?d+' '+t:t;if(c.measureText(n).width>w&&d){ds.push(d);d=t}else d=n}ds.push(d);
  if(ds.length>max&&size>12)return chuVua(c,txt,x,y,w,size*.9,font,max);
  c.textAlign='center';c.textBaseline='middle';ds.forEach((l,i)=>c.fillText(l,x,y+(i-(ds.length-1)/2)*size*1.18));
}
