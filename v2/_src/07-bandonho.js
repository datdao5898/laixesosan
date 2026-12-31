/* ---------- Vẽ ---------- */
const dpr=()=>Math.min(window.devicePixelRatio||1,2);
function fit(cv){const r=cv.getBoundingClientRect(),d=dpr(),w=Math.round(r.width*d),h=Math.round(r.height*d);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}return{w:r.width,h:r.height,d}}
function speckle(base,dots,size,scale){const c=document.createElement('canvas');c.width=c.height=size;const x=c.getContext('2d');x.fillStyle=base;x.fillRect(0,0,size,size);
  let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
  for(const[col,n,r]of dots){x.fillStyle=col;for(let i=0;i<n;i++){x.beginPath();x.arc(rnd()*size,rnd()*size,rnd()*r+.4,0,7);x.fill()}}
  const wc=document.createElement('canvas').getContext('2d'),p=wc.createPattern(c,'repeat');p.setTransform(new DOMMatrix().scale(scale));p.src=c;p.metres=size/scale;return p}
const PAT={
  grass:speckle('#5c7a44',[['#54703e',900,2.6],['#67864c',800,2],['#4c6838',260,3.2]],256,1/9),
  out:speckle('#47603a',[['#3f5634',800,2.6],['#50693f',500,2]],256,1/9),
  road:speckle('#3b4045',[['#34383d',1400,1.3],['#454a50',1200,1.1],['#2d3135',300,1.5]],256,1/18),
};
function dashPath(c,x1,y1,x2,y2){c.moveTo(x1,y1);c.lineTo(x2,y2)}
function drawGround(c){
  if(curMap==='exam'){drawExamGround(c);return}if(curMap==='pho'){veNenPho(c);return}
  c.fillStyle=PAT.grass;c.fillRect(-WALL.x,-WALL.y,WALL.x*2,WALL.y*2);
  // Mép đường
  c.lineJoin='round';c.lineCap='butt';
  const road=()=>{c.beginPath();c.moveTo(-100,-60);c.lineTo(100,-60);c.lineTo(100,60);c.lineTo(-100,60);c.closePath();c.moveTo(-100,0);c.lineTo(100,0);c.moveTo(0,-60);c.lineTo(0,60)};
  c.strokeStyle='#eceee8';c.lineWidth=RW+.3;road();c.stroke();
  c.strokeStyle=PAT.road;c.lineWidth=RW;road();c.stroke();
  // Dốc
  const hillRect=(a,b,uphillWest)=>{
    c.save();c.beginPath();c.rect(a,-64,b-a,8);c.clip();
    c.fillStyle=uphillWest?'#00000033':'#ffffff14';c.fillRect(a,-64,b-a,8);
    c.strokeStyle='#ffb53d66';c.lineWidth=.35;
    for(let x=a+1;x<b;x+=3){c.beginPath();const d=uphillWest?-1:1;c.moveTo(x-d,-63.4);c.lineTo(x+d*.5,-60);c.lineTo(x-d,-56.6);c.stroke()}
    c.restore();};
  hillRect(HILL.up[0],HILL.up[1],true);hillRect(HILL.down[0],HILL.down[1],false);
  c.fillStyle='#ffffff10';c.fillRect(HILL.down[1],-64,HILL.up[0]-HILL.down[1],8);
  // Nét đứt giữa đường
  c.strokeStyle='#f0c23c';c.lineWidth=.16;c.setLineDash([2,2]);c.beginPath();for(const d of DASHES)dashPath(c,...d);c.stroke();c.setLineDash([]);
  // Vạch dừng
  c.strokeStyle='#f4f5f0';c.lineWidth=.45;c.beginPath();
  dashPath(c,-8,0,-8,4);dashPath(c,8,0,8,-4);dashPath(c,0,-8,-4,-8);dashPath(c,0,8,4,8);c.stroke();
  // Vạch dừng dốc
  c.beginPath();c.moveTo(52,-64);c.lineTo(52,-60);c.stroke();
  // Chuồng
  c.fillStyle='#ffffff0d';c.fillRect(BAY.x0,BAY.y0,BAY.x1-BAY.x0,BAY.y1-BAY.y0);
  c.strokeStyle='#f4f5f0';c.lineWidth=.14;c.beginPath();c.moveTo(BAY.x0,BAY.y0);c.lineTo(BAY.x0,BAY.y1);c.lineTo(BAY.x1,BAY.y1);c.lineTo(BAY.x1,BAY.y0);c.stroke();
  paintText(c,'CHUỒNG',(BAY.x0+BAY.x1)/2,BAY.y1+1.5,.8,'#f4f5f0cc');
  paintText(c,'DỐC 10%',59,-54,.95,'#ffb53d');
  drawScenery(c);
}
function drawScenery(c){
  // Tường rào
  c.strokeStyle='#c9ced1';c.lineWidth=.5;c.setLineDash([3,1.2]);c.strokeRect(-WALL.x,-WALL.y,WALL.x*2,WALL.y*2);c.setLineDash([]);
  // Nhà
  for(const[a,b,w,h]of BLDS){
    c.fillStyle='#00000033';c.fillRect(a+.8,b+.8,w,h);
    c.fillStyle='#b5543c';c.fillRect(a,b,w,h);
    c.fillStyle='#c76750';c.fillRect(a,b,w,h/2);
    c.strokeStyle='#8f3f2c';c.lineWidth=.25;c.strokeRect(a,b,w,h);c.beginPath();c.moveTo(a,b+h/2);c.lineTo(a+w,b+h/2);c.stroke();
    paintText(c,'TRƯỜNG LÁI',a+w/2,b+h/2,2,'#fff4e6');
  }
  // Cây
  for(const[a,b,r]of TREES){
    c.fillStyle='#00000030';c.beginPath();c.arc(a+.7,b+.7,r,0,7);c.fill();
    c.fillStyle='#3c6030';c.beginPath();c.arc(a,b,r,0,7);c.fill();
    c.fillStyle='#4c7a3a';c.beginPath();c.arc(a-r*.2,b-r*.2,r*.68,0,7);c.fill();
    c.fillStyle='#5d9046';c.beginPath();c.arc(a-r*.34,b-r*.34,r*.35,0,7);c.fill();
  }
}
function paintText(c,t,x,y,size,col){
  c.save();c.translate(x,y);
  if(opt.heading)c.rotate(cam.a+Math.PI/2);
  c.scale(size/20,size/20);c.fillStyle=col;c.font='700 20px "Chakra Petch","Segoe UI",sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(t,0,0);c.restore();
}
function drawCones(c){for(const k of cones){
  c.fillStyle='#00000040';c.beginPath();c.arc(k.x+.05,k.y+.05,.26,0,7);c.fill();
  c.fillStyle=k.hit?'#8d4a24':'#ff7a1a';c.beginPath();c.arc(k.x,k.y,.24,0,7);c.fill();
  c.fillStyle='#fff';c.beginPath();c.arc(k.x,k.y,.11,0,7);c.fill();
}}
function drawZone(c,t){
  const z=lesson&&!finished&&lesson.zone;if(!z)return;
  const p=.5+.5*Math.sin(t/300);
  c.fillStyle=`rgba(255,181,61,${.18+p*.22})`;c.fillRect(z.x-z.w/2,z.y-z.h/2,z.w,z.h);
  c.strokeStyle='#ffb53d';c.lineWidth=.22;c.strokeRect(z.x-z.w/2,z.y-z.h/2,z.w,z.h);
}
function drawBayHint(c,t){
  if(!lesson||!lesson.bay||finished)return;const p=.5+.5*Math.sin(t/300);
  c.fillStyle=`rgba(255,181,61,${.1+p*.14})`;c.fillRect(BAY.x0,BAY.y0,BAY.x1-BAY.x0,BAY.y1-BAY.y0);
}
function pathPoints(){
  const rev=s.gear==='R'||(s.v<-.2),dir=rev?-1:1;
  const d=steerAngle(s),k=Math.tan(d)/CAR.L,w=CAR.width/2,inSide=d>=0?1:-1;
  const len=rev?9:14,reach=len+(rev?CAR.rear:CAR.front);
  // Vết của một điểm trên thân xe (a dọc xe, b ngang xe) khi xe đi hết quãng dist
  const trail=(a,b,dist)=>{
    const P=[],n=Math.ceil(dist/.25);
    for(let i=0;i<=n;i++){
      const t=dir*dist*i/n,h=s.h+k*t,c=Math.cos(h),o=Math.sin(h);
      const x=s.x+(Math.abs(k)<1e-6?t*Math.cos(s.h):(o-Math.sin(s.h))/k);
      const y=s.y+(Math.abs(k)<1e-6?t*Math.sin(s.h):(Math.cos(s.h)-c)/k);
      P.push([x+a*c-b*o,y+a*o+b*c]);
    }
    return P;
  };
  // Dải thân xe quét qua: mép ngoài là góc cản trước phía ngoài cua, mép trong là hông xe ngang bánh sau phía trong cua. Khi lùi vẫn đúng hai điểm này, nên thấy được đầu xe văng ra.
  const outer=trail(CAR.front,-inSide*w,rev?reach+CAR.front:len);
  const inner=trail(0,inSide*w,reach);
  return inSide>0?{L:outer,R:inner,rev}:{L:inner,R:outer,rev};
}
function drawPath(c){
  if(!opt.path||(!s.engine&&s.v===0))return;
  const{L,R,rev}=pathPoints();
  c.lineWidth=.13;c.lineCap='round';c.setLineDash([.55,.45]);c.strokeStyle=rev?'#ff9d2e':'#8df0a2';
  for(const P of[L,R]){c.beginPath();P.forEach(([a,b],i)=>i?c.lineTo(a,b):c.moveTo(a,b));c.stroke()}
  c.setLineDash([]);c.lineCap='butt';
}
function rr(c,x,y,w,h,r){c.beginPath();c.roundRect(x,y,w,h,r)}
function drawCar(c,t){
  c.save();c.translate(s.x,s.y);c.rotate(s.h);
  const W=CAR.width,F=CAR.front,Rr=-CAR.rear,len=F-Rr;
  c.fillStyle='#00000045';rr(c,Rr+.08,-W/2+.14,len,W,.45);c.fill();
  const wheel=(x,y,a)=>{c.save();c.translate(x,y);c.rotate(a);c.fillStyle='#14171a';rr(c,-.33,-CAR.tire/2,.66,CAR.tire,.05);c.fill();c.restore()};
  const st=steerAngle(s),wy=CAR.wheelFace-CAR.tire/2;
  c.fillStyle='#f4f5f2';rr(c,Rr,-W/2+.04,len,W-.08,[.5,.65,.65,.5]);c.fill();
  c.strokeStyle='#b8bfc4';c.lineWidth=.03;c.stroke();
  // Nắp capô và kính
  c.fillStyle='#e4e7e6';rr(c,2.2,-W/2+.2,1.15,W-.4,.3);c.fill();
  c.fillStyle='#2b3a47';c.beginPath();c.moveTo(2.1,-.66);c.quadraticCurveTo(2.32,0,2.1,.66);c.lineTo(1.5,.56);c.lineTo(1.5,-.56);c.closePath();c.fill();
  c.beginPath();c.moveTo(-.2,-.6);c.lineTo(-.48,-.52);c.quadraticCurveTo(-.56,0,-.48,.52);c.lineTo(-.2,.6);c.closePath();c.fill();
  c.fillStyle='#fbfcfa';rr(c,-.2,-.62,1.7,1.24,.15);c.fill();
  // Biển tập lái trên nóc
  c.fillStyle='#1b63b8';rr(c,.3,-.46,.72,.92,.05);c.fill();
  c.save();c.translate(.66,0);c.rotate(Math.PI/2);c.scale(.0118,.0118);c.fillStyle='#fff';c.font='700 20px "Chakra Petch","Segoe UI",sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('TẬP',0,-11);c.fillText('LÁI',0,11);c.restore();
  // Bốn bánh vẽ nổi để thấy vị trí bánh và góc lái
  wheel(0,wy,0);wheel(0,-wy,0);
  wheel(CAR.L,wy,st);wheel(CAR.L,-wy,st);
  c.save();c.strokeStyle='#ffb53d';c.lineWidth=.04;
  for(const y of[wy,-wy]){c.save();c.translate(CAR.L,y);c.rotate(st);c.beginPath();c.moveTo(-.33,0);c.lineTo(.33,0);c.stroke();c.restore()}
  c.restore();
  // Đèn
  c.fillStyle='#fff6c8';c.fillRect(F-.09,-W/2+.16,.07,.34);c.fillRect(F-.09,W/2-.5,.07,.34);
  const braking=s.brake>.05;
  c.fillStyle=braking?'#ff2a1f':'#7a1c18';c.fillRect(Rr+.02,-W/2+.14,.08,.38);c.fillRect(Rr+.02,W/2-.52,.08,.38);
  if(braking){c.fillStyle='#ff2a1f55';c.beginPath();c.arc(Rr,-W/2+.33,.42,0,7);c.arc(Rr,W/2-.33,.42,0,7);c.fill()}
  if(s.gear==='R'){c.fillStyle='#ffffff';c.fillRect(Rr+.02,-.3,.08,.18);c.fillRect(Rr+.02,.12,.08,.18);c.fillStyle='#ffffff40';c.beginPath();c.arc(Rr,0,.55,0,7);c.fill()}
  if((s.blink||s.hazard)&&Math.floor(t/380)%2===0){
    for(const sd of s.hazard?[1,-1]:[s.blink]){
      const y=sd>0?W/2-.1:-W/2+.1;
      c.fillStyle='#ffb000';c.beginPath();c.arc(F-.14,y,.13,0,7);c.arc(Rr+.14,y,.13,0,7);c.fill();
      c.fillStyle='#ffb00055';c.beginPath();c.arc(F-.14,y,.34,0,7);c.arc(Rr+.14,y,.34,0,7);c.fill();
    }
  }
  c.restore();
}
/* Hệ số làm mượt quy về 60 khung/giây, để màn 120 Hz và 60 Hz cho cùng một độ trễ */
let fdt=0;const ease=r=>1-Math.pow(1-r,fdt*60);
function updateCam(w,h){
  const speed=Math.abs(s.v);
  const base=Math.min(w,h)<520?10.5:14;
  const zt=base*clamp(1.15-speed/22,.58,1.15);cam.z+=(zt-cam.z)*ease(.03);
  const la=clamp(s.v*.5,-6,9),tx=s.x+Math.cos(s.h)*(1.3+la),ty=s.y+Math.sin(s.h)*(1.3+la);
  const e=ease(.12);cam.x+=(tx-cam.x)*e;cam.y+=(ty-cam.y)*e;
  let da=s.h-cam.a;da=Math.atan2(Math.sin(da),Math.cos(da));cam.a+=da*ease(.08);
}
function drawOutside(c){c.fillStyle=PAT.out;c.fillRect(-WALL.x-200,-WALL.y-200,WALL.x*2+400,WALL.y*2+400)}
let miniT=0;
function drawMini(t){
  const m=$('mini');if(!m.offsetParent)return;
  const fm=fit(m);if(opt.view!=='top')updateCam(vw,vh);
  { /* Ô nhìn từ trên, bám sát xe, để căn vị trí khi lùi và rẽ */
    if(miniT++%2)return;
    const c=m.getContext('2d');c.setTransform(1,0,0,1,0,0);c.fillStyle='#47603a';c.fillRect(0,0,m.width,m.height);
    c.save();c.translate(m.width/2,m.height*.55);c.scale(fm.d*5.2,fm.d*5.2);
    if(opt.heading)c.rotate(-(cam.a+Math.PI/2));
    c.translate(-(s.x+Math.cos(s.h)*1.3),-(s.y+Math.sin(s.h)*1.3));
    drawOutside(c);drawGround(c);drawZone(c,t);drawBayHint(c,t);drawCones(c);drawPath(c);drawCar(c,t);
    c.restore();
  }
}
