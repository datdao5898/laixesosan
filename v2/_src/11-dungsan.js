/* ---------- Dựng sân: đường, bó vỉa, nhà, biển, đèn, đường sắt ---------- */
function vatLieu(){
  if(V.m)return V.m;
  const bt=V.tex.betong,btn=V.tex.betongN;
  return V.m={
    son:matDat('son'),duong:matDat('duong'),
    mat:coNang(new T.MeshStandardMaterial({map:bt,vertexColors:true,roughness:.88,metalness:0,envMapIntensity:.9})),
    kl:new T.MeshStandardMaterial({vertexColors:true,roughness:.38,metalness:.75}),
    nhua:new T.MeshStandardMaterial({vertexColors:true,roughness:.45,metalness:0}),
    kinh:new T.MeshStandardMaterial({color:0x10181d,roughness:.06,metalness:0,envMapIntensity:1.6}),
  };
}
/* Nhà chính hai tầng của trung tâm; huong=1 là mặt tiền quay về phía nam, -1 quay về phía bắc */
function nhaChinh(B,[x0,y0,w,d],huong,ten,chu){
  const cx=x0+w/2,cz=y0+d/2,q=huong<0?Math.PI:0,X=(x,z)=>cx+huong*x,Z=(x,z)=>cz+huong*z,F=d/2;
  const hop=(K,x,y,z,a,h,b,c,bo)=>K.hop(X(x,z),y,Z(x,z),a,h,b,c,q,bo),o=(K,x,y,z,a,h,uv,col='#fff')=>K.quad([X(x-a/2,z),y,Z(x-a/2,z)],[X(x+a/2,z),y,Z(x+a/2,z)],[X(x+a/2,z),y+h,Z(x+a/2,z)],[X(x-a/2,z),y+h,Z(x-a/2,z)],col,uv);
  const TG='#d9c79c',TR='#ece9e0',H=3.5;
  hop(B.mat,0,0,0,w,.7,d,'#8d8a84');hop(B.mat,0,.7,0,w-.1,H*2-.1,d-.1,TG);
  const n=Math.round(w/4.4),b=w/n;
  for(let i=0;i<=n;i++)for(const z of[F,-F])hop(B.mat,-w/2+i*b,0,z,.42,H*2+.7,.42,TR);
  for(const y of[H+.45,H*2+.55])hop(B.mat,0,y,0,w+.7,.28,d+.7,TR);
  hop(B.mat,0,H*2+.83,F+.18,w+.3,.75,.16,TR);hop(B.mat,0,H*2+.83,-F-.18,w+.3,.75,.16,TR);
  for(const s of[-1,1]){hop(B.mat,s*(w/2+.18),H*2+.83,0,.16,.75,d+.3,TR)}
  /* Cửa sổ: khung trắng, kính tối phản chiếu trời */
  const cua=(x,y,z,a,h)=>{const dz=z>0?1:-1,zz=z;
    const G=(xx,yy,aa,hh)=>B.kinh.quad([X(xx-dz*aa/2,zz),yy,Z(xx-dz*aa/2,zz+dz*.03)],[X(xx+dz*aa/2,zz),yy,Z(xx+dz*aa/2,zz+dz*.03)],[X(xx+dz*aa/2,zz),yy+hh,Z(xx+dz*aa/2,zz+dz*.03)],[X(xx-dz*aa/2,zz),yy+hh,Z(xx-dz*aa/2,zz+dz*.03)],'#fff');
    G(x,y,a,h);for(const k of[-a/2,-a/6,a/6,a/2])hop(B.nhua,x+k,y,zz+dz*.05,.07,h,.09,'#e9ebea');for(const k of[0,h*.68,h])hop(B.nhua,x,y+k-.03,zz+dz*.05,a+.07,.07,.09,'#e9ebea');
    hop(B.mat,x,y-.16,zz+dz*.12,a+.35,.1,.34,TR);hop(B.mat,x,y+h+.12,zz+dz*.22,a+.4,.1,.55,TR)};
  const giua=Math.floor(n/2);
  for(let i=0;i<n;i++){const x=-w/2+(i+.5)*b;for(let t=0;t<2;t++){if(!(t===0&&i===giua))cua(x,1.45+t*H,F-.05,b-1.5,1.75);cua(x,1.45+t*H,-F+.05,b-1.9,1.55)}}
  const gx=-w/2+(giua+.5)*b;
  B.kinh.quad([X(gx-1.6,F),.3,Z(gx-1.6,F)],[X(gx+1.6,F),.3,Z(gx+1.6,F)],[X(gx+1.6,F),3.1,Z(gx+1.6,F)],[X(gx-1.6,F),3.1,Z(gx-1.6,F)],'#fff');
  for(const k of[-1.6,-.03,1.6])hop(B.kl,gx+k,.3,F+.03,.07,2.8,.08,'#b9bfc4');
  hop(B.mat,gx,3.35,F+1.5,5.4,.22,3.4,TR);for(const k of[-2.4,2.4])hop(B.mat,gx+k,.3,F+2.9,.32,3.05,.32,TR);
  hop(B.mat,gx,0,F+1.7,6.4,.15,4,'#a7a39b');hop(B.mat,gx,.15,F+1.5,5.6,.15,3.4,'#b5b1a8');
  /* Bảng tên trên mặt tiền */
  const uv=chu.o(1500,130,(c,W,H2)=>{c.fillStyle='#0a3f86';c.fillRect(0,0,W,H2);c.strokeStyle='#fff';c.lineWidth=5;c.strokeRect(7,7,W-14,H2-14);c.fillStyle='#fff';c.font='800 74px "Be Vietnam Pro",sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(ten,W/2,H2/2+4)});
  const bw=Math.min(w*.62,22),bh=bw*130/1500;hop(B.kl,0,H*2+1.0,F+.36,bw+.2,bh+.2,.12,'#c9ced2');o(B.chu,0,H*2+1.1,F+.43,bw,bh,uv);
  /* Mái ngói, bồn nước inox, cục nóng điều hoà */
  {const y=H*2+.9,r=1.9,a=w/2-1,e=d/2-1,P=(x,yy,z)=>[X(x,z),yy,Z(x,z)],k='#8b4634',in_=e;
    B.mat.quad(P(-a,y,e),P(a,y,e),P(a-in_,y+r,0),P(-a+in_,y+r,0),k);B.mat.quad(P(a,y,-e),P(-a,y,-e),P(-a+in_,y+r,0),P(a-in_,y+r,0),k);
    B.mat.quad(P(a,y,e),P(a,y,-e),P(a-in_,y+r,0),P(a-in_,y+r,0),k);B.mat.quad(P(-a,y,-e),P(-a,y,e),P(-a+in_,y+r,0),P(-a+in_,y+r,0),k)}
  for(const s of[-1,1]){const x=s*(w/2-3),y=H*2+2.2;B.kl.tru([X(x-1,0),y+.6,Z(x-1,-1.5)],[X(x+1,0),y+.6,Z(x+1,-1.5)],.55,.55,'#d3d7da',14);hop(B.kl,x,y-1,-1.5,1.7,1.1,.7,'#8b9094')}
  for(let i=1;i<n;i+=2)hop(B.nhua,-w/2+i*b+.9,H+.75,F+.28,.8,.55,.32,'#dfe1df');
}
/* Dãy nhà phố ngoài tường rào */
function nhaPho(B,r,x,z,ry){
  const w=4.4+r()*1.6,d=9+r()*5,t=2+Math.floor(r()*3.2),h=t*3.3+.6,mau=['#d8c9a4','#c9d3cf','#d9b8a0','#b9c7d6','#e2ddd0','#cfd6b8','#c7a58c','#dcdcdc'][Math.floor(r()*8)],c=Math.cos(ry),s=Math.sin(ry),P=(a,b)=>[x+a*c+b*s,z-a*s+b*c];
  B.mat.hop(x,0,z,w,h,d,mau,ry);B.mat.hop(x,h,z,w+.3,.25,d+.3,'#e8e5dc',ry);
  for(let i=0;i<t;i++){const y=.9+i*3.3,[gx,gz]=P(0,d/2+.03);B.kinh.hop(gx,y,gz,w*.62,1.7,.05,'#fff',ry,'t');const[bx,bz]=P(0,d/2+.35);if(i)B.mat.hop(bx,y-.75,bz,w*.9,.16,.8,'#e8e5dc',ry);
    const[hx,hz]=P(0,d/2+.72);if(i)B.kl.hop(hx,y-.6,hz,w*.9,.85,.05,'#5c6468',ry)}
  if(r()<.6){const[tx,tz]=P(w*.15,-d*.2);B.kl.tru([tx-.8*c,h+1.4,tz+.8*s],[tx+.8*c,h+1.4,tz-.8*s],.5,.5,'#d3d7da',12);B.kl.hop(tx,h+.2,tz,1.3,.8,.6,'#8b9094',ry)}
  else B.mat.hop(P(0,-d*.25)[0],h+.2,P(0,-d*.25)[1],w*.7,2.3,d*.35,mau,ry);
}
function cotDen(B,x,z,hx,hz){B.kl.tru([x,0,z],[x,6.6,z],.075,.05,'#9aa1a6',8);B.kl.tru([x,6.5,z],[x+hx*1.5,7.0,z+hz*1.5],.04,.035,'#9aa1a6',6);B.kl.hop(x+hx*1.7,6.95,z+hz*1.7,Math.abs(hx)*.7+.22,.08,Math.abs(hz)*.7+.22,'#c4c9cc')}
function dayDien(B,ds,W){const p=[];for(const[x,z]of ds){B.mat.tru([x,0,z],[x,8.6,z],.17,.11,'#a9a69f',8);for(const y of[7.4,8.2])B.kl.hop(x,y,z,W==='x'?.1:1.9,.09,W==='x'?1.9:.1,'#6d7276')}
  for(let i=1;i<ds.length;i++)for(const y of[7.5,8.3])for(const k of[-.8,0,.8]){const A=ds[i-1],C=ds[i],N=8;for(let j=0;j<N;j++)for(const u of[j/N,(j+1)/N])p.push(A[0]+(C[0]-A[0])*u+(W==='x'?0:k),y-1.1*4*u*(1-u)*.5,A[1]+(C[1]-A[1])*u+(W==='x'?k:0))}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));return new T.LineSegments(g,new T.LineBasicMaterial({color:0x1a1c1e}))}
function dungBoVia(){
  const K=new Khoi(),DO=lin('#b02a22'),TR=lin('#dcdcd4'),toi=c=>c.clone().multiplyScalar(.5),D2=toi(DO),T2=toi(TR),H=.15,C=.035;
  let tam=[0,0,0];const day=(a,b,c,d,ka,kb)=>{/* a b dưới, c d trên, màu theo cao độ */
    const e=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],f=[d[0]-a[0],d[1]-a[1],d[2]-a[2]];let n=[e[1]*f[2]-e[2]*f[1],e[2]*f[0]-e[0]*f[2],e[0]*f[1]-e[1]*f[0]];const l=Math.hypot(...n)||1;n=n.map(x=>x/l);
    if(n[0]*((a[0]+c[0])/2-tam[0])+n[1]*((a[1]+c[1])/2-tam[1])+n[2]*((a[2]+c[2])/2-tam[2])<0){[a,b,c,d]=[b,a,d,c];n=n.map(x=>-x)}
    const V=[[a,ka],[b,ka],[c,kb],[a,ka],[c,kb],[d,kb]];for(const[p,k]of V){K.p.push(...p);K.n.push(...n);K.u.push((p[0]+p[2]*.7)*.4,(p[1]*1.5+p[2]*.4));K.c.push(k.r,k.g,k.b)}};
  for(const[q,red]of curbRuns3D()){
    const top=red?DO:TR,bot=red?D2:T2,B=q.map(v=>[v[0],hillH(v[0],v[1]),v[1]]),up=(p,h)=>[p[0],p[1]+h,p[2]];
    tam=[(B[0][0]+B[2][0])/2,(B[0][1]+B[2][1])/2+H*.4,(B[0][2]+B[2][2])/2];/* mặt nào quay vào trong thì tự lật ra ngoài */
    const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t),w=Math.hypot(B[0][0]-B[3][0],B[0][2]-B[3][2])||1,t=C/w;
    const m=B.map(p=>up(p,H-C)),z=[up(mix(B[0],B[3],t),H),up(mix(B[1],B[2],t),H),up(mix(B[2],B[1],t),H),up(mix(B[3],B[0],t),H)];
    const F=day;
    F(z[0],z[1],z[2],z[3],top,top);
    F(B[1],B[0],m[0],m[1],bot,top);F(m[1],m[0],z[0],z[1],top,top);F(B[3],B[2],m[2],m[3],bot,top);F(m[3],m[2],z[2],z[3],top,top);
    F(B[0],B[3],m[3],m[0],bot,top);F(B[2],B[1],m[1],m[2],bot,top);
  }
  return K;
}
const HUONG_BIEN={'2':-1,'3':-1,'4':-1,'5':1,'6':0,'7':-1,'8':-1,'9':1,'10':1,'11':-1};
const TEN_BIEN={'1':'XUẤT PHÁT','2':'DỪNG XE NHƯỜNG ĐƯỜNG CHO NGƯỜI ĐI BỘ','3':'DỪNG VÀ KHỞI HÀNH XE TRÊN DỐC','4':'QUA VỆT BÁNH XE VÀ ĐƯỜNG VÒNG VUÔNG GÓC','5':'QUA NGÃ TƯ CÓ ĐÈN TÍN HIỆU','6':'QUA ĐƯỜNG VÒNG QUANH CO','7':'GHÉP XE DỌC VÀO NƠI ĐỖ','8':'GHÉP XE NGANG VÀO NƠI ĐỖ','9':'TẠM DỪNG Ở CHỖ CÓ ĐƯỜNG SẮT','10':'THAY ĐỔI SỐ TRÊN ĐƯỜNG BẰNG','11':'KẾT THÚC'};
function bienBai(B,chu,x,z,so){
  const h=HUONG_BIEN[so]??-1,ry=h===0?0:h>0?Math.PI/2:-Math.PI/2,c=Math.cos(ry),s=Math.sin(ry),P=(a,y,e)=>[x+a*c+e*s,y,z-a*s+e*c],w=1.9,hh=1.2,y0=1.55;
  for(const k of[-.75,.75]){const p=P(k,0,-.05);B.kl.tru(p,[p[0],y0+hh,p[2]],.035,.035,'#b9bfc3',8)}
  B.kl.hop(x,y0,z,w+.06,hh+.06,.04,'#aeb4b8',ry);
  const uv=chu.o(480,304,(c,W,H)=>{c.fillStyle='#0c4a9c';c.fillRect(0,0,W,H);c.strokeStyle='#fff';c.lineWidth=7;c.strokeRect(9,9,W-18,H-18);c.fillStyle='#ffd21f';c.font='800 84px "Be Vietnam Pro",sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('BÀI '+so,W/2,84);c.fillStyle='#fff';chuVua(c,TEN_BIEN[so]||'',W/2,206,W-50,40,'700',3)});
  B.chu.quad(P(-w/2,y0+.03,.035),P(w/2,y0+.03,.035),P(w/2,y0+hh+.03,.035),P(-w/2,y0+hh+.03,.035),'#fff',uv);
}
function denTinHieu(g){
  const m=vatLieu(),B={kl:new Khoi(),den:new Khoi()};
  B.kl.tru([0,0,0],[0,3.9,0],.075,.06,'#8f979c',12);B.kl.hop(0,0,0,.34,.05,.34,'#7d8589');
  B.den.hop(.02,2.75,0,.2,1.08,.36,'#0d0f11');B.den.hop(0,2.70,0,.03,1.18,.46,'#101214');B.den.hop(.02,2.05,0,.16,.42,.56,'#0d0f11');
  for(let i=0;i<3;i++)for(let k=0;k<7;k++){const a=Math.PI*(k/6),b=Math.PI*((k+1)/6);if(k>5)break;const y=3.62-i*.34,R=.145;B.den.quad([.12,y+Math.sin(a)*R,-Math.cos(a)*R],[.12,y+Math.sin(b)*R,-Math.cos(b)*R],[.34,y+Math.sin(b)*R-.03,-Math.cos(b)*R],[.34,y+Math.sin(a)*R-.03,-Math.cos(a)*R],'#0d0f11')}
  const kl=new T.Mesh(B.kl.geo(),m.kl),de=new T.Mesh(B.den.geo(),m.nhua.clone());de.material.side=T.DoubleSide;g.add(kl,de);
  const lamps=['#ff2a1c','#ffb314','#1fe06a'].map((c,i)=>{const l=new T.Mesh(new T.CircleGeometry(.125,24),new T.MeshBasicMaterial({color:0x111111}));l.rotation.y=Math.PI/2;l.position.set(.125,3.62-i*.34,0);l.userData.on=new T.Color(c).multiplyScalar(1.9);g.add(l);return l});
  const cd=document.createElement('canvas');cd.width=128;cd.height=96;const tx=new T.CanvasTexture(cd);tx.colorSpace=T.SRGBColorSpace;
  const bang=new T.Mesh(new T.PlaneGeometry(.5,.375),new T.MeshBasicMaterial({map:tx,color:new T.Color(2.4,2.4,2.4)}));bang.rotation.y=Math.PI/2;bang.position.set(.105,2.26,0);g.add(bang);
  return{lamps,cd,tx,key:'',bong:[kl,de]};
}
function duongSat(B){
  for(const x of[53.565,55]){B.kl.hop(x,.0,-42,.075,.022,9.4,'#9a9c9d');for(const k of[-.09,.09])B.nhua.hop(x+k,.0,-42,.05,.008,7,'#1c1d1e')}
  for(const[y0,y1]of[[-47.6,-45.9],[-38.1,-36.4]]){for(const x of[53.565,55])B.kl.hop(x,.13,(y0+y1)/2,.075,.13,y1-y0,'#77716b');for(let y=y0+.2;y<y1;y+=.55)B.mat.hop(54.28,.08,y,2.3,.1,.22,'#8a867e')}
  /* Cần chắn đang mở và biển chữ X */
  for(const[x,z,s]of[[58.4,-46.9,1],[50.2,-37.1,-1]]){
    B.nhua.hop(x,0,z,.42,1.05,.42,'#d9a514');let p=[x,.95,z];const d=[0,Math.sin(1.35),s*Math.cos(1.35)];
    for(let i=0;i<8;i++){const q=p.map((v,j)=>v+d[j]*.55);B.nhua.tru(p,q,.05,.05,i%2?'#e9e9e6':'#c3271e',8);p=q}
    B.kl.tru([x+s*1.1,0,z],[x+s*1.1,2.9,z],.04,.04,'#b9bfc3',8);
    for(const r of[-1,1]){const L=.62;for(const f of[1,-1])B.nhua.quad([x+s*1.1+f*.05,2.6-r*L*.5*f,z-L*f],[x+s*1.1+f*.05,2.6+r*L*.5*f,z+L*f],[x+s*1.1+f*.05,2.75+r*L*.5*f,z+L*f],[x+s*1.1+f*.05,2.75-r*L*.5*f,z-L*f],r>0?'#e9e9e6':'#c3271e')}
  }
}
function lanCanDoc(B){
  const xs=[...HILL.up,...HILL.down].sort((a,b)=>a-b),x0=xs[0],x1=xs[3];
  for(const[y,o]of[[HILL.yMin,-1],[HILL.yMax,1]]){
    for(let i=1;i<xs.length;i++){const a=xs[i-1],b=xs[i],ha=hillH(a,y),hb=hillH(b,y),t=curMap==='exam'?EXAM_H:.02,A=[a,-.05,y],C=[b,-.05,y],D=[b,hb+t,y],E=[a,ha+t,y];o>0?B.mat.quad(A,C,D,E,'#9d9a92'):B.mat.quad(C,A,E,D,'#9d9a92')}
    const yy=y-o*.25;let k=0;for(let x=x0+1;x<=x1-1+.01;x+=2,k++){const h=hillH(x,yy);B.nhua.tru([x,h,yy],[x,h+.85,yy],.045,.045,k%2?'#e6e6e2':'#c3271e',8);
      if(x+2<=x1-1+.01)for(const g of[.45,.82])B.nhua.tru([x,h+g,yy],[x+2,hillH(x+2,yy)+g,yy],.03,.03,k%2?'#c3271e':'#e6e6e2',6,false)}
  }
}
function dungSan(key){
  const g=new T.Group(),W={key,g,bong:[],chan:[],cones:null,coneM:[]},m=vatLieu(),r=rng(77),chu=new TamChu(),B={mat:new Khoi(),kl:new Khoi(),nhua:new Khoi(),kinh:new Khoi(),chu:new Khoi()};
  W.mep=banDoMep(key);
  const X=WALL.x,Y=WALL.y,them=(geo,mat,nhan,thuTu=0)=>{const o=new T.Mesh(geo,mat);o.receiveShadow=nhan;o.renderOrder=thuTu;o.matrixAutoUpdate=false;g.add(o);return o};
  const dat=[[null,[gRect(-1500,-1500,1500,1500)]]];
  let son=[],duong=[];
  if(key==='exam'){
    const bo=new Set(['#00000033','#ffffff14','#ffb53d88','#eceee8','#c8423a','#c9ced1','#6b5a44','#3b4045']);
    for(const[c,p]of examMarks()){if(c==='#3b4045')duong.push([null,p]);else if(!bo.has(c))son.push([c==='#cdb88a'?'#d8a531':c,p])}
    duong.push([null,EX_BASE.road]);
  }else{
    const e=[],L=(a,b,c,d,w=.15)=>e.push(gLine(a,b,c,d,w)),hop=(x0,y0,x1,y1)=>{L(x0,y0,x1,y0);L(x1,y0,x1,y1);L(x1,y1,x0,y1);L(x0,y1,x0,y0)};
    hop(-103.85,-63.85,103.85,63.85);for(const[a,b]of[[-96,-4],[4,96]])for(const[c,d]of[[-56,-4],[4,56]]){const x0=a+(-.15),x1=b+.15,y0=c-.15,y1=d+.15;
      L(x0,y1,x1,y1);L(x1,y0,x1,y1);L(x0,y0,x0,y1);if(a<0&&c>0){L(x0,y0,BAY.x0,y0);L(BAY.x1,y0,x1,y0)}else L(x0,y0,x1,y0)}
    const dash=[];for(const[a,b,c,d]of DASHES){const l=Math.hypot(c-a,d-b),n=Math.floor(l/4);for(let i=0;i<n;i++){const t0=i*4/l,t1=(i*4+2)/l;dash.push(gLine(a+(c-a)*t0,b+(d-b)*t0,a+(c-a)*t1,b+(d-b)*t1,.15))}}
    L(-8,0,-8,3.85,.45);L(8,0,8,-3.85,.45);L(0,-8,-3.85,-8,.45);L(0,8,3.85,8,.45);L(52,-63.85,52,-60,.45);
    L(BAY.x0,BAY.y0,BAY.x0,BAY.y1,.14);L(BAY.x0,BAY.y1,BAY.x1,BAY.y1,.14);L(BAY.x1,BAY.y1,BAY.x1,BAY.y0,.14);
    son=[['#e8b820',dash],['#eeeee8',e]];
    duong=[[null,ROADS.map(q=>segRect(q,RW))],[null,[gRect(BAY.x0-.6,BAY.y0-.2,BAY.x1+.6,BAY.y1+.6)]],[null,[gRect(32,3.9,66,16)]]];
    /* Sân đỗ trước nhà: vạch ô đỗ */
    const od=[];for(let i=0;i<=8;i++)od.push(gLine(36+i*2.9,10.6,36+i*2.9,15.6,.1));son.push(['#eeeee8',od]);
  }
  W.co=matDat('co');if(key==='exam')W.co.defines={...(W.co.defines||{}),CAT_MEP:1};
  them(luoiDat(son,0),m.son,true,1);them(luoiDat(duong,0),m.duong,true,2);them(luoiDat(dat,key==='exam'?EXAM_H:0),W.co,true,3);
  if(key==='exam')them(luoiDat([[null,[gRect(-X,-Y,X,Y)]]],-.03),m.duong,false,4);/* lớp lót nhựa, để khe hở không lộ nền đen */
  if(key==='exam'){const o=them(dungBoVia().geo(),m.mat,true,0);W.boVia=o}
  lanCanDoc(B);
  /* Tường rào: chân tường, trụ, mũ tường */
  for(const[x,z,a,b]of[[0,-Y,X*2,.2],[0,Y,X*2,.2],[-X,0,.2,Y*2],[X,0,.2,Y*2]]){B.mat.hop(x,0,z,a,.5,b+(b<1?.08:0),'#8f8b82');B.mat.hop(x,.5,z,a,1.35,b,'#cfc19a');B.mat.hop(x,1.85,z,a+(a<1?.14:0),.1,b+(b<1?.14:0),'#e4e0d4');W.chan.push([x-a/2,z-b/2,x+a/2,z+b/2,1])}
  for(let x=-X;x<=X+.1;x+=4)for(const z of[-Y,Y])B.mat.hop(x,0,z,.36,2.1,.36,'#ddd6c2');
  for(let z=-Y+4;z<Y;z+=4)for(const x of[-X,X])B.mat.hop(x,0,z,.36,2.1,.36,'#ddd6c2');
  for(const b of BLDS){nhaChinh(B,b,key==='exam'?1:-1,key==='exam'?'TRUNG TÂM SÁT HẠCH LÁI XE':'TRƯỜNG DẠY LÁI XE',chu);W.chan.push([b[0],b[1],b[0]+b[2],b[1]+b[3],1])}
  /* Phố xá quanh sân */
  for(let x=-X-10;x<X+20;x+=5.6+r()*2.5)if(r()<.62)nhaPho(B,r,x,Y+24+r()*4,Math.PI);
  for(let z=-Y;z<Y;z+=5.8+r()*3)if(r()<.5)nhaPho(B,r,X+25+r()*4,z,-Math.PI/2);
  for(let z=-Y;z<Y;z+=6+r()*8)if(r()<.35)nhaPho(B,r,-X-26-r()*5,z,Math.PI/2);
  {const a=[],b=[];for(let x=-X-30;x<=X+30;x+=28)a.push([x,Y+6.5]);for(let z=-Y-20;z<=Y+20;z+=28)b.push([X+6.5,z]);g.add(dayDien(B,a,'x'),dayDien(B,b,'z'))}
  if(key==='exam'){
    for(const[x,z,so]of EX_SIGNS)bienBai(B,chu,x,z,so);bienBai(B,chu,-78.5,42.2,'1');
    duongSat(B);
    for(let x=-70;x<=70;x+=28)cotDen(B,x,-47.2,0,1);for(let x=-66;x<=2;x+=34)cotDen(B,x,41.9,0,-1);for(const z of[-20,14])for(const s of[-1,1])cotDen(B,s*93.2,z,-s,0);for(const x of[-60,-28,30,62])cotDen(B,x,5.2,0,-1);
    /* Cờ trước nhà */
    B.kl.tru([-12,0,-48.9],[-12,8,-48.9],.05,.03,'#d5d9db',8);
    const uv=chu.o(180,120,(c,w,h)=>{c.fillStyle='#d21a16';c.fillRect(0,0,w,h);c.fillStyle='#ffe600';c.beginPath();for(let i=0;i<10;i++){const q=i%2?14:36,t=-Math.PI/2+i*Math.PI/5;c.lineTo(w/2+q*Math.cos(t),h/2+q*Math.sin(t))}c.fill()});
    B.chu.quad([-11.95,6.6,-48.9],[-10,6.45,-48.6],[-10,7.75,-48.6],[-11.95,7.9,-48.9],'#fff',uv);B.chu.quad([-10,6.45,-48.62],[-11.95,6.6,-48.92],[-11.95,7.9,-48.92],[-10,7.75,-48.62],'#fff',[uv[1],uv[0],uv[3],uv[2]]);
    const den=new T.Group();den.position.set(LIGHT_POS[0],0,LIGHT_POS[1]);g.add(den);W.den=denTinHieu(den);den.updateMatrixWorld(true);W.bong.push(...W.den.bong.map(o=>{const q=o.clone();q.geometry=o.geometry.clone().applyMatrix4(o.matrixWorld);return q}));
  }else{
    for(let x=-84;x<=84;x+=28)for(const z of[-65.6,65.6])cotDen(B,x,z,0,z<0?1:-1);for(const x of[-70,-30,30,72])cotDen(B,x,-5.4,0,1);
    const c0=chu.o(200,200,(c,w,h)=>{c.fillStyle='#ffcf1a';c.strokeStyle='#c8201a';c.lineWidth=20;c.lineJoin='round';c.beginPath();c.moveTo(100,16);c.lineTo(186,170);c.lineTo(14,170);c.closePath();c.fill();c.stroke();c.fillStyle='#111';c.font='800 50px "Be Vietnam Pro",sans-serif';c.textAlign='center';c.fillText('10%',100,148)});
    B.kl.tru([73,0,-65.8],[73,2.6,-65.8],.035,.035,'#b9bfc3',8);B.chu.quad([73.05,1.75,-65.2],[73.05,1.75,-66.4],[73.05,2.95,-66.4],[73.05,2.95,-65.2],'#fff',c0);
  }
  for(const k of['mat','kl','nhua','kinh'])if(B[k].p.length){const o=them(B[k].geo(),m[k],false);if(k!=='kinh')W.bong.push(o)}
  if(B.chu.p.length)them(B.chu.geo(),new T.MeshStandardMaterial({map:chu.tex(),roughness:.5,alphaTest:.5}),false);
  const ds=dsCay(key);W.cayTrong=luoiCay(ds.trong);W.cayNgoai=luoiCay(ds.ngoai);W.cayTrong.renderOrder=4;W.cayNgoai.renderOrder=5;g.add(W.cayTrong,W.cayNgoai);
  veNang(W);
  dungVung(W);
  return W;
}

function dungVung(W){const g=W.g;
  /* Ô sáng của bài, vạch dự đoán */
  const op=(c,o)=>new T.MeshBasicMaterial({color:c,transparent:true,opacity:o,depthWrite:false,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-14,toneMapped:false,fog:false});
  const f=new T.PlaneGeometry(1,1);f.rotateX(-Math.PI/2);
  W.zone=new T.Mesh(f,op('#ffb53d',.3));W.bay=new T.Mesh(f,op('#ffb53d',.2));
  W.pathGeo=new T.BufferGeometry();W.pathGeo.setAttribute('position',new T.BufferAttribute(new Float32Array(3*6*600),3));
  W.path=new T.Mesh(W.pathGeo,op('#6fe88c',.85));W.path.frustumCulled=false;for(const o of[W.zone,W.bay,W.path]){o.renderOrder=20;g.add(o)}
}
