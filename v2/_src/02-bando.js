/* ---------- Bản đồ ---------- */
let WALL={x:130,y:90},curMap='yard';const RW=8;
const ROADS=[[-100,-60,100,-60],[100,-60,100,60],[100,60,-100,60],[-100,60,-100,-60],[-100,0,100,0],[0,-60,0,60]];
const DASHES=[[-96,0,-8,0],[8,0,96,0],[0,-56,0,-8],[0,8,0,56],[-96,-60,-8,-60],[8,-60,96,-60],[-96,60,-8,60],[8,60,96,60],[-100,-56,-100,-8],[-100,8,-100,56],[100,-56,100,-8],[100,8,100,56]];
const BAY={x0:-51.9,x1:-48.1,y0:4,y1:10.6};
let TREES=[[-70,-30,4],[-40,-40,3.4],[-22,-22,3],[-78,-14,2.8],[60,-25,4],[30,-38,3.2],[80,-40,2.8],[-70,30,3.6],[-30,32,4],[-84,44,3],[22,44,3],[84,42,3.6],[-118,-70,4],[118,75,4],[-118,76,3.6],[118,-76,4]];
let BLDS=[[32,16,34,20]];
const YARD={WALL,TREES,BLDS,hill:{...HILL},
  /* Chỗ để trống không trồng cây: bãi xe trước nhà trường lái, biển dốc */
  keep:[[33,3,47,15],[70,-68,76,-63]]};
function rng(seed){let x=seed;return()=>(x=(x*16807)%2147483647)/2147483647}
/* Khoảng cách từ một điểm tới mép đường gần nhất của bản đồ, âm là đang ở trên đường */
function roadGap(key,x,y){
  if(key==='exam')return examOutside(x,y);if(key==='pho')return phoGap(x,y);
  let d=99;for(const r of ROADS)d=Math.min(d,segDist(x,y,r)-RW/2);
  return Math.min(d,Math.max(BAY.x0-x,x-BAY.x1,BAY.y0-y,y-BAY.y1));
}
/* Trồng thêm cây theo lưới có xê dịch ngẫu nhiên (cố định theo hạt giống): dày dọc tường rào, thưa trong sân, cách mép đường ít nhất 3,5 m */
function growTrees(d,key){
  const r=rng(key==='exam'?7:3),W=d.WALL,keep=d.keep||[];
  for(let x=-W.x+3;x<=W.x-3;x+=8)for(let y=-W.y+3;y<=W.y-3;y+=8){
    const px=x+(r()-.5)*5,py=y+(r()-.5)*5,rad=2.4+r()*1.4,edge=Math.min(W.x-Math.abs(px),W.y-Math.abs(py)),lot=r();
    if(edge<2.5+rad*.4||lot>(edge<16?.65:.12))continue;
    if(roadGap(key,px,py)<rad*.5+3.5)continue;
    if(d.BLDS.some(([a,b,w,h])=>px>a-rad-2&&px<a+w+rad+2&&py>b-rad-2&&py<b+h+rad+2))continue;
    if(keep.some(([a,b,c,e])=>px>a-rad&&px<c+rad&&py>b-rad&&py<e+rad))continue;
    if(d.TREES.some(([a,b,q])=>Math.hypot(a-px,b-py)<q+rad+1.5))continue;
    d.TREES.push([+px.toFixed(1),+py.toFixed(1),+rad.toFixed(1)]);
  }
}
growTrees(YARD,'yard');
function initCones(){return[[BAY.x0,BAY.y0],[BAY.x1,BAY.y0],[BAY.x0,BAY.y1],[BAY.x1,BAY.y1],[BAY.x0,(BAY.y0+BAY.y1)/2],[BAY.x1,(BAY.y0+BAY.y1)/2]].map(([x,y])=>({x,y,vx:0,vy:0,hit:false}))}
function segDist(px,py,[ax,ay,bx,by]){const dx=bx-ax,dy=by-ay,t=clamp(((px-ax)*dx+(py-ay)*dy)/(dx*dx+dy*dy),0,1);const ex=px-ax-t*dx,ey=py-ay-t*dy;return Math.sqrt(ex*ex+ey*ey)}
function isOnRoad(x,y){if(curMap==='pho')return phoGap(x,y)<=.3;if(curMap==='exam')return examOutside(x,y)<=.3;for(const r of ROADS)if(segDist(x,y,r)<=RW/2+.3)return true;
  return x>=BAY.x0-.3&&x<=BAY.x1+.3&&y>=BAY.y0-.3&&y<=BAY.y1+.3}
function carCorners(s,m=0){const c=Math.cos(s.h),n=Math.sin(s.h),w=CAR.width/2+m,o=[];
  for(const[a,b]of[[CAR.front+m,w],[CAR.front+m,-w],[-CAR.rear-m,w],[-CAR.rear-m,-w]])o.push([s.x+a*c-b*n,s.y+a*n+b*c]);return o}
function isBlocked(s){if(curMap==='pho')return phoBlocked();for(const[x,y]of carCorners(s)){
    if(Math.abs(x)>WALL.x||Math.abs(y)>WALL.y)return'wall';
    for(const[a,b,w,h]of BLDS)if(x>a&&x<a+w&&y>b&&y<b+h)return'bld';
    for(const[a,b,r]of TREES)if(Math.hypot(x-a,y-b)<r*.45)return'tree';
  }
  const cx=s.x+Math.cos(s.h)*1.3,cy=s.y+Math.sin(s.h)*1.3;
  for(const[a,b,r]of TREES)if(Math.hypot(cx-a,cy-b)<r*.45+.8)return'tree';
  return null}
