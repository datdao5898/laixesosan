/* ---------- Hình học dùng chung ---------- */
const gRect=(x0,y0,x1,y1)=>[[x0,y0,0],[x1,y0,0],[x1,y1,0],[x0,y1,0]];
function gLine(x1,y1,x2,y2,w){const dx=x2-x1,dy=y2-y1,l=Math.hypot(dx,dy)||1,nx=-dy/l*w/2,ny=dx/l*w/2;return[[x1+nx,y1+ny,0],[x2+nx,y2+ny,0],[x2-nx,y2-ny,0],[x1-nx,y1-ny,0]]}
function segRect([a,b,c,d],w){return gRect(Math.min(a,c)-w/2,Math.min(b,d)-w/2,Math.max(a,c)+w/2,Math.max(b,d)+w/2)}
/* Độ cao mặt dốc: cộng dồn độ dốc slopeX theo trục x trong dải dốc của bản đồ đang dùng */
function hillH(x,y){
  if(y<HILL.yMin||y>HILL.yMax)return 0;
  const g=HILL.grade*HILL.dir;
  return g*(clamp(x,HILL.up[0],HILL.up[1])-HILL.up[0])-g*(clamp(x,HILL.down[0],HILL.down[1])-HILL.down[0]);
}
/* Cắt đa giác lồi theo đường thẳng x = c (ax 0) hoặc y = c (ax 1), giữ phần lớn hơn (keep 1) hoặc nhỏ hơn (keep -1) */
function clipPoly(p,ax,c,keep){
  const o=[],n=p.length,inside=q=>(q[ax]-c)*keep>=0;
  for(let i=0;i<n;i++){const a=p[i],b=p[(i+1)%n],ia=inside(a),ib=inside(b);
    if(ia)o.push(a);
    if(ia!==ib){const t=(c-a[ax])/(b[ax]-a[ax]);o.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,0])}}
  return o.length>2?o:null;
}
/* Chia đa giác trong dải dốc thành các mảnh phẳng để nâng lên đúng mặt dốc; mảnh nào nằm trên dốc thì đánh dấu để vẽ sau mặt đất bằng */
function hillSplit(p){
  const xs=p.map(q=>q[0]),ys=p.map(q=>q[1]);
  if(Math.max(...ys)<HILL.yMin||Math.min(...ys)>HILL.yMax||Math.max(...xs)<Math.min(HILL.up[0],HILL.down[0])||Math.min(...xs)>Math.max(HILL.up[1],HILL.down[1]))return[[p,false]];
  if(p.length>12)return[[p,false]];
  const out=[],below=clipPoly(p,1,HILL.yMin,-1),above=clipPoly(p,1,HILL.yMax,1);
  if(below)out.push([below,false]);if(above)out.push([above,false]);
  let mid=clipPoly(p,1,HILL.yMin,1);if(mid)mid=clipPoly(mid,1,HILL.yMax,-1);
  if(mid){let parts=[mid];
    for(const c of[...HILL.up,...HILL.down].sort((a,b)=>a-b)){const nx=[];for(const q of parts){const L=clipPoly(q,0,c,-1),R=clipPoly(q,0,c,1);if(L)nx.push(L);if(R)nx.push(R)}parts=nx}
    /* Chỉ mảnh có độ cao thật mới vẽ sau mặt đất bằng; mảnh phẳng trong dải dốc (ngoài đoạn dốc) vẫn là mặt đất bằng, nếu không cỏ sẽ đè lên đường */
    for(const q of parts){const z=q.map(v=>[v[0],v[1],hillH(v[0],v[1])]);out.push([z,z.some(v=>v[2]>1e-3)])}}
  return out;
}
/* Bó vỉa sân thi: dải đỏ trắng xen kẽ từng mét, cao 15 cm. Phần nào lọt vào lòng đường khác (chỗ giao nhau, cửa ô ghép xe) thì cắt bỏ,
   khúc vắt qua mép được dò từng 5 cm để đầu bó vỉa dừng đúng mép, không thò ra giữa lối vào ô ghép xe. */
function curbRuns3D(){
  const runs=[],bays=[];
  for(const st of STRIPS){const cap=st.cap||[0,0],e0=cap[0]?st.w/2:0,e1=cap[1]?st.w/2:0;
    for(const k of[1,-1])runs.push(offsetLine(st.p,k*(st.w/2+CURB/2),e0+CURB,e1+CURB));
    if(st.end)runs.push(endCurb(st))}
  for(const f of FILLETS)runs.push(filletArc(f,f[4]-CURB/2));
  /* Bốn chỗ đường 7 m nối vào đường quanh co 5 m: bó vỉa chạy ngang bít phần hẹp lại */
  for(const[x0,x1,y]of[[-3.5,-1.1,-16.175],[3.85,4.25,-15.825],[22.5,24.9,-15.825],[29.85,30.25,-16.175]])runs.push([[x0,y],[x1,y]]);
  /* Hai chỗ đường 7 m nối vào đường vuông góc hẹp hơn */
  for(const[x,y0,y1]of[[16.175,32.5,35.275],[32.425,23.9,26.675]])runs.push([[x,y0],[x,y1]]);
  /* Hai cạnh dọc dừng trước cạnh đáy để góc ô không có hai khối chồng lên nhau */
  for(const b of[EX_DOC,EX_NGANG])bays.push(...bayWalls(b,.2+CURB/2,.2,.2+CURB));
  const out=[],G=.2+CURB,mouth=(x,y)=>[EX_DOC,EX_NGANG].some(b=>b.open==='w'?y>b.y0-G&&y<b.y1+G&&x>b.x0-.1&&x<b.x1:x>b.x0-G&&x<b.x1+G&&y>b.y0-.1&&y<b.y1);
  for(const p of[...runs,...bays]){let acc=0;const own=bays.includes(p),keep=(x,y)=>examOutside(x,y)>-.05&&(own||!mouth(x,y));
    for(let i=1;i<p.length;i++){const[a,b]=p[i-1],[c,d]=p[i],l=Math.hypot(c-a,d-b);if(!l)continue;let t=0;
      while(t<l-1e-9){const ph=(acc+t)%1,t1=Math.min(l,t+1-ph),red=Math.floor(acc+t+1e-6)%2===0;
        const n=Math.max(1,Math.round((t1-t)/.05)),at=k=>{const u=(t+(t1-t)*k/n)/l;return[a+(c-a)*u,b+(d-b)*u]};
        /* Cả khúc cùng nằm ngoài hoặc cùng nằm trong lòng đường thì khỏi dò từng đoạn, cho nhẹ lúc dựng cảnh */
        const w=[.5,n/2,n-.5].map(k=>keep(...at(k))),same=w[0]===w[1]&&w[1]===w[2];
        if(same){if(w[0])out.push([gLine(...at(0),...at(n),CURB),red])}
        else for(let k=0,k0=-1;k<=n;k++){const on=k<n&&keep(...at(k+.5));
          if(on&&k0<0)k0=k;else if(!on&&k0>=0){if(k-k0>1)out.push([gLine(...at(k0),...at(k),CURB),red]);k0=-1}}
        t=t1}
      acc+=l}}
  return out;
}
