/* ---------- Thi sa hình hạng B ---------- */
/* Điểm trừ và danh mục bài theo Thông tư 12/2025/TT-BCA, Phụ lục sát hạch lái xe trong hình hạng B (18 phút, 100 điểm, đạt từ 80).
   Hình các bài lấy kích thước dựa theo QCVN 15:2026/BCA (quanh co và ô ghép nới rộng như sân thật), bố cục sân là mô phỏng, không phải bản vẽ của một trung tâm cụ thể. */
const EXAM_NOTE='Điểm trừ, danh mục và số thứ tự bài theo Thông tư 12/2025/TT-BCA. Sân bố trí theo kiểu thường gặp ở các trung tâm sát hạch, đi lần lượt từ bài 1 đến bài 11; kích thước hình các bài dựa theo QCVN 15:2026/BCA với xe dài 4,3 m, rộng 1,75 m (quanh co và hai ô ghép xe nới rộng như sân thật). Đây là công cụ ôn tập, không thay thế quy định và sân thi thật.';
const SPEED_MAX=24,RPM_MAX=4000,TOTAL_LIMIT=18*60,HW=Math.PI,HS=Math.PI/2,HN=-Math.PI/2;
/* ---- Bản đồ sân thi: bố cục gọn kiểu sân sát hạch thật, kích thước hình theo QCVN 15:2026/BCA ----
   Xe sát hạch mô phỏng dài a = 4,3 m, rộng b = 1,75 m. Vuông góc rộng 2,2b = 3,85 m giữa hai vạch giới hạn. Quanh co, ghép dọc và ghép ngang
   nới rộng hơn mức tối thiểu cho giống sân thật: quanh co rộng 4,6 m, bán kính tim đường 6,5 m; ghép dọc 5,8 × 2,8 m; ghép ngang 7,4 × 2,6 m; dốc 10% dài 15 m với vạch dừng cách chân dốc 6 m,
   vạch dừng đường sắt cách ray 5 m, bài thay đổi số trên đoạn thẳng dài hơn 100 m. Xe chỉ cắt ngang làn khác ở ngã tư có đèn.
   Toạ độ: x tăng về phía đông, y tăng về phía nam (như trên màn hình). Đường chính rộng 7 m hai làn, xe đi làn bên phải. */
const CURB=.35;
/* Ô đỗ: open là phía mở ra đường ('w' phía tây, 'n' phía bắc). Ghép dọc nằm bên trái một nhánh cụt như các trường dạy:
   xe rẽ phải vào nhánh, chuồng ở bên trái phía người lái, ra chuồng đánh hết lái phải là về lại đường chính. */
const EX_DOC={x0:43.5,x1:49.3,y0:-13.4,y1:-10.6,open:'w'},EX_NGANG={x0:68,x1:75.4,y0:-22.5,y1:-19.9,open:'n'};
/* Vạch vàng cuối chuồng dọc: hai bánh sau qua vạch này là cả xe đã nằm trong chuồng */
const DOC_YELLOW=EX_DOC.x0+4.15;
/* Toạ độ riêng của ô: a dọc theo cửa ô, d chiều sâu tính từ cửa vào. L là bề ngang cửa, D là chiều sâu */
const bayDim=b=>b.open==='w'?[b.y1-b.y0,b.x1-b.x0]:[b.x1-b.x0,b.y1-b.y0];
const bayPt=(b,a,d)=>b.open==='w'?[b.x0+d,b.y0+a]:[b.x0+a,b.y0+d];
/* Ba cạnh kín của ô, cách mép ô một khoảng o; m là phần cạnh dọc kéo quá cạnh đáy, e là phần cạnh đáy kéo quá hai bên */
const bayWalls=(b,o,m,e)=>{const[L,D]=bayDim(b);return[[[-o,0],[-o,D+m]],[[-e,D+o],[L+e,D+o]],[[L+o,D+m],[L+o,0]]].map(l=>l.map(([a,d])=>bayPt(b,a,d)))};
/* Đèn đặt ở góc phải phía bên kia ngã tư để người lái dừng ở vạch vẫn nhìn thấy */
const LIGHT_POS=[-8.6,-4.9],STOP_LIGHT=8.5;
const D2R=Math.PI/180;
function arcPts(cx,cy,r,a0,a1){const n=Math.max(2,Math.ceil(Math.abs(a1-a0)*r/.5)),o=[];for(let i=1;i<=n;i++){const a=a0+(a1-a0)*i/n;o.push([cx+r*Math.cos(a),cy+r*Math.sin(a)])}return o}
/* w: bề rộng tới bó vỉa; lw: bề rộng chấm vạch (mặc định bằng w); cap: kéo dài nửa bề rộng ở đầu hoặc cuối để góc vuông kín */
const STRIPS=[
  {w:7,p:[[32.6,27.4],[78,27.4],...arcPts(78,17.4,10,90*D2R,0),[88,-32],...arcPts(78,-32,10,0,-90*D2R),[-78,-42],...arcPts(-78,-32,10,-90*D2R,-180*D2R),[-88,26],...arcPts(-78,26,10,180*D2R,90*D2R),[16,36]]},
  {w:7,p:[[-88,0],[88,0]]},
  {w:7,p:[[0,-16],[0,36]]},
  {w:7,p:[[26,-16],[26,-20],...arcPts(32,-20,6,180*D2R,270*D2R),[88,-26]]},
  /* Nhánh cụt vào bài ghép dọc; end: có bó vỉa chặn cuối đường */
  {w:7,end:true,p:[[40,-26],[40,-5]]},
  /* Đường vòng vuông góc: ba đoạn nối nhau bằng góc vuông */
  {w:4.25,lw:3.85,cap:[0,1],p:[[16,37.75],[24,37.75]]},
  {w:4.25,lw:3.85,cap:[1,1],p:[[24,37.75],[24,29.15]]},
  {w:4.25,lw:3.85,cap:[1,0],p:[[24,29.15],[32.6,29.15]]},
  /* Đường vòng quanh co: hai nửa vòng tròn ngược chiều nhau, bán kính tim đường 6,5 m, rộng 4,6 m giữa hai vạch */
  {w:5,lw:4.6,p:[[1.75,-16],...arcPts(8.25,-16,6.5,Math.PI,2*Math.PI),...arcPts(21.25,-16,6.5,Math.PI,0)]},
];
/* Bo góc ở ngã tư và ngã ba: [góc x, góc y, hướng x, hướng y, bán kính] */
const FILLETS=[[3.5,-3.5,1,-1,6],[-3.5,-3.5,-1,-1,6],[3.5,3.5,1,1,6],[-3.5,3.5,-1,1,6],[-84.5,-3.5,1,-1,5],[-84.5,3.5,1,1,5],[84.5,-3.5,-1,-1,5],[84.5,3.5,-1,1,5],[84.5,-22.5,-1,1,5],[36.5,-22.5,-1,1,4.5],[43.5,-22.5,1,1,7.5],[-3.5,32.5,-1,-1,5],[3.5,32.5,1,-1,5]];
/* Vạch giới hạn trắng của hình quanh co và vuông góc, cách mép bó vỉa 0,1 m */
const EX_LINES=(()=>{const d=1.975,o=[],PI=Math.PI;
  o.push([[16,37.75+d],[24+d,37.75+d],[24+d,29.15+d],[32.6,29.15+d]],[[16,37.75-d],[24-d,37.75-d],[24-d,29.15-d],[32.6,29.15-d]]);
  const e=2.35;
  o.push([[1.75-e,-16],...arcPts(8.25,-16,6.5+e,PI,2*PI),...arcPts(21.25,-16,6.5-e,PI,0)]);
  o.push([[1.75+e,-16],...arcPts(8.25,-16,6.5-e,PI,2*PI),...arcPts(21.25,-16,6.5+e,PI,0)]);
  return o})();
const STRIP_SEGS=[];
for(const st of STRIPS){const p=st.p,lw=st.lw||st.w,cap=st.cap||[0,0];
  for(let i=1;i<p.length;i++){const[a,b]=p[i-1],[c,d]=p[i],l=Math.hypot(c-a,d-b)||1;STRIP_SEGS.push({a,b,l,ux:(c-a)/l,uy:(d-b)/l,hw:lw/2,f0:i===1,f1:i===p.length-1,e0:cap[0]?lw/2:.05,e1:cap[1]?lw/2:.05})}}
const filletArc=([cx,cy,sx,sy,R],r)=>{const ox=cx+sx*R,oy=cy+sy*R,a0=Math.atan2(cy-oy,0);let d=Math.atan2(0,cx-ox)-a0;d=Math.atan2(Math.sin(d),Math.cos(d));return[[ox+r*Math.cos(a0),oy+r*Math.sin(a0)],...arcPts(ox,oy,r,a0,a0+d)]};
/* Khoảng cách từ một điểm ra ngoài mép đường hoặc vạch giới hạn của hình, nhỏ hơn hoặc bằng 0 là còn trong đường */
function examOutside(x,y){
  let best=99;
  /* Hàm này chạy hàng chục nghìn lần lúc dựng bó vỉa và nhiều lần mỗi khung hình: đoạn nào chắc chắn xa hơn mức tốt nhất thì bỏ qua ngay */
  for(const o of STRIP_SEGS){const rx=x-o.a,ry=y-o.b,l=o.l,hw=o.hw,t=rx*o.ux+ry*o.uy,n=Math.abs(ry*o.ux-rx*o.uy);
    if(n-hw>=best||-t-hw>=best||t-l-hw>=best)continue;
    /* Đầu và cuối dải là mép cắt vuông, các chỗ nối bên trong dùng khoảng cách tới đoạn thẳng để mép ngoài chỗ cong liền mạch */
    let dd;if(o.f0&&t<0)dd=Math.max(n-hw,-t-o.e0);else if(o.f1&&t>l)dd=Math.max(n-hw,t-l-o.e1);
    else{const q=t<0?-t:t>l?t-l:0;dd=Math.sqrt(q*q+n*n)-hw}
    if(dd<best)best=dd}
  for(const[cx,cy,sx,sy,R]of FILLETS){const u=(x-cx)*sx,v=(y-cy)*sy;if(u>=0&&u<=R&&v>=0&&v<=R){const dd=R-Math.hypot(x-cx-sx*R,y-cy-sy*R);if(dd<best)best=dd}}
  /* Ô đỗ kéo dài 0,1 m từ cửa ô vào lòng đường để chỗ giáp nhau không bị tính là vạch */
  for(const b of[EX_DOC,EX_NGANG]){const w=b.open==='w'?.1:0,n=b.open==='n'?.1:0,dx=Math.max(b.x0-w-x,x-b.x1),dy=Math.max(b.y0-n-y,y-b.y1),d=Math.max(dx,dy);if(d<best)best=d}
  return best;
}
const P0=q=>[q[0],q[1],0];
/* Bó vỉa chắn ngang cuối nhánh cụt */
const endCurb=st=>{const n=st.p.length,[a,b]=st.p[n-2],[c,d]=st.p[n-1],l=Math.hypot(c-a,d-b),ux=(c-a)/l,uy=(d-b)/l,x=c+ux*CURB/2,y=d+uy*CURB/2,w=st.w/2;return[[x-uy*w,y+ux*w],[x+uy*w,y-ux*w]]};
/* Dải quad theo một đường gấp khúc: ext0/ext1 kéo dài hai đầu, chỗ nối kéo dài vừa đủ để không hở */
function polyQuads(p,w,ext0,ext1){const o=[];
  const jt=j=>{const[x0,y0]=p[j-1],[x1,y1]=p[j],[x2,y2]=p[j+1];const t=Math.abs(Math.atan2((x1-x0)*(y2-y1)-(y1-y0)*(x2-x1),(x1-x0)*(x2-x1)+(y1-y0)*(y2-y1)));return Math.min(w/2,w/2*Math.tan(t/2))+.02};
  for(let i=1;i<p.length;i++){const[a,b]=p[i-1],[c,d]=p[i],l=Math.hypot(c-a,d-b)||1,ux=(c-a)/l,uy=(d-b)/l;
    const e0=i===1?ext0:jt(i-1),e1=i===p.length-1?ext1:jt(i);
    o.push(gLine(a-ux*e0,b-uy*e0,c+ux*e1,d+uy*e1,w))}return o}
/* Đường song song lệch off mét sang một bên, kéo dài hai đầu */
function offsetLine(p,off,ext0=0,ext1=0){const n=p.length,o=[];
  const nrm=(P,Q)=>{const l=Math.hypot(Q[0]-P[0],Q[1]-P[1])||1;return[-(Q[1]-P[1])/l,(Q[0]-P[0])/l]};
  for(let i=0;i<n;i++){const n1=i>0?nrm(p[i-1],p[i]):nrm(p[0],p[1]),n2=i<n-1?nrm(p[i],p[i+1]):n1;let mx=n1[0]+n2[0],my=n1[1]+n2[1];const ml=Math.hypot(mx,my)||1;mx/=ml;my/=ml;const k=off/Math.max(.3,mx*n1[0]+my*n1[1]);o.push([p[i][0]+mx*k,p[i][1]+my*k])}
  const dir=(P,Q)=>{const l=Math.hypot(Q[0]-P[0],Q[1]-P[1])||1;return[(Q[0]-P[0])/l,(Q[1]-P[1])/l]};
  const d0=dir(o[0],o[1]),d1=dir(o[n-2],o[n-1]);o[0]=[o[0][0]-d0[0]*ext0,o[0][1]-d0[1]*ext0];o[n-1]=[o[n-1][0]+d1[0]*ext1,o[n-1][1]+d1[1]*ext1];return o}
/* Cắt đường gấp khúc thành vạch đứt: dài on mét, nghỉ off mét; skip(x,y) bỏ đoạn rơi vào vùng cấm */
function dashQuads(p,w,on,off,skip){const o=[];let acc=0;
  for(let i=1;i<p.length;i++){const[a,b]=p[i-1],[c,d]=p[i],l=Math.hypot(c-a,d-b);if(!l)continue;let t=0;
    while(t<l-1e-9){const ph=(acc+t)%(on+off);
      if(ph<on){const t1=Math.min(l,t+on-ph),xa=a+(c-a)*t/l,ya=b+(d-b)*t/l,xb=a+(c-a)*t1/l,yb=b+(d-b)*t1/l;if(!(skip&&(skip(xa,ya)||skip(xb,yb))))o.push(gLine(xa,ya,xb,yb,w));t=t1}
      else t=Math.min(l,t+on+off-ph)}
    acc+=l}return o}
/* Mũi tên chỉ hướng trên mặt đường: 's' đi thẳng, 'r' rẽ phải */
function arrowPolys(x,y,h,kind){const c=Math.cos(h),n=Math.sin(h),T=P=>[x+P[0]*c-P[1]*n,y+P[0]*n+P[1]*c,0],o=[];
  if(kind==='r')o.push([[-2.4,-.14],[.14,-.14],[.14,.14],[-2.4,.14]].map(T),[[-.14,-.14],[.14,-.14],[.14,1],[-.14,1]].map(T),[[-.55,1],[.55,1],[0,1.9]].map(T));
  else o.push([[-2.4,-.14],[.4,-.14],[.4,.14],[-2.4,.14]].map(T),[[.4,-.55],[1.4,0],[.4,.55]].map(T));
  return o}
function examMarks(){
  const white=[];const W=(a,b,c,d,w=.45)=>white.push(gLine(a,b,c,d,w));
  /* Xuất phát, người đi bộ, dốc */
  W(-71,36,-71,39.5);W(-58,36,-58,39.5);W(HILL_EXAM.stop,36,HILL_EXAM.stop,39.5);
  for(let i=0;i<8;i++){const y=32.95+i*.87;W(-57.2,y,-53.4,y,.48)}
  /* Ngã tư: vạch đi bộ bốn phía và vạch dừng */
  for(let i=0;i<8;i++){const q=-3.05+i*.87;W(4.3,q,7.6,q,.48);W(-7.6,q,-4.3,q,.48);W(q,-7.6,q,-4.3,.48);W(q,4.3,q,7.6,.48)}
  W(STOP_LIGHT,-3.5,STOP_LIGHT,0);W(-STOP_LIGHT,0,-STOP_LIGHT,3.5);W(-3.5,-STOP_LIGHT,0,-STOP_LIGHT);W(0,STOP_LIGHT,3.5,STOP_LIGHT);
  /* Đường sắt, thay đổi số, kết thúc */
  W(60,-45.5,60,-42);for(const x of[35,10,-15])W(x,-45.5,x,-42,.25);W(40,0,40,3.5,.8);
  const rail=[];for(const x of[53.565,55])rail.push(gLine(x,-46,x,-38,.14));
  const ties=[];for(let y=-45.6;y<=-38.4;y+=.9)ties.push(gLine(53.08,y,55.48,y,.25));
  /* Vạch tim đường đứt quãng, tránh ngã tư, ngã ba và các bài */
  const nogo=[[0,0,11],[-88,0,10],[88,0,10],[88,-26,8],[0,36,10],[26,-16,2]];
  const skip=(x,y)=>nogo.some(([a,b,r])=>Math.abs(x-a)<r&&Math.abs(y-b)<r)||(x>-60&&x<-4&&y>31&&y<41)||(x>50&&x<58&&y<-35)||(x>34&&x<46&&y>-30&&y<-4);
  for(const st of STRIPS)if(st.w===7)white.push(...dashQuads(st.p,.15,3,3,skip));
  /* Mũi tên */
  for(const[x,y,h,k]of[[20,-1.75,Math.PI,'r'],[24,1.75,0,'s'],[75,-43.75,Math.PI,'s'],[32.5,-24.25,0,'r'],[-89.75,-15,Math.PI/2,'s'],[89.75,10,-Math.PI/2,'s'],[50,29.15,0,'s'],[-30,1.75,0,'s'],[1.75,18,-Math.PI/2,'s']])white.push(...arrowPolys(x,y,h,k));
  /* Vạch giới hạn của hình */
  for(const p of EX_LINES)white.push(...polyQuads(p,.1,0,0));
  for(const b of[EX_DOC,EX_NGANG])for(const[p,q]of bayWalls(b,.05,.1,.1))white.push(gLine(...p,...q,.1));
  /* Ô đỗ: nền đường và bó vỉa ba phía, phía mở là phía giáp đường */
  const bayRoad=[],bayW=[],bayR=[],h=CURB/2,g=.2;
  for(const b of[EX_DOC,EX_NGANG]){const[L,D]=bayDim(b),[x0,y0]=bayPt(b,-g,-.4),[x1,y1]=bayPt(b,L+g,D+g);bayRoad.push(gRect(x0,y0,x1,y1));
    for(const p of bayWalls(b,g+h,g+CURB,g+CURB)){bayW.push(gLine(...p[0],...p[1],CURB));bayR.push(...dashQuads(p,CURB,1,1))}}
  const chev=[],hd=HILL_EXAM.dir;for(const[a,b,dir]of[[HILL_EXAM.up[0],HILL_EXAM.up[1],hd],[HILL_EXAM.down[0],HILL_EXAM.down[1],-hd]])for(let x=a+1;x<b;x+=3)chev.push(gLine(x-dir,32.9,x+dir*.5,36,.28),gLine(x+dir*.5,36,x-dir,39.1,.28));
  return[
    ['#3b4045',bayRoad],['#eceee8',bayW],['#c8423a',bayR],
    ['#00000033',[gRect(HILL_EXAM.up[0],32.5,HILL_EXAM.up[1],39.5)]],
    ['#ffffff14',[gRect(HILL_EXAM.down[0],32.5,HILL_EXAM.down[1],39.5)]],
    ['#ffb53d88',chev],
    ['#6b5a44',ties],['#c9ced1',rail],
    ['#cdb88a',[gRect(8,38.265,12.3,38.665)]],
    ['#f4f5f0',white],
    ['#ffc61a',[gLine(DOC_YELLOW,EX_DOC.y0,DOC_YELLOW,EX_DOC.y1,.16),gLine(EX_NGANG.x0,EX_NGANG.y0,EX_NGANG.x1,EX_NGANG.y0,.12)]],
  ];
}
/* Dốc 10% ngay sau vạch người đi bộ, đi về hướng đông là lên dốc. Chân dốc ở x = -46, vạch dừng cách chân dốc 6 m */
const HILL_EXAM={yMin:31,yMax:41,up:[-46,-31],down:[-23,-8],grade:.1,dir:1,stop:-40};
let EX_MARKS=null,EX_BASE=null,EX_P2D=null;
function buildExamG3(){
  EX_MARKS=examMarks();
  const road=[],white=[],red=[];
  for(const st of STRIPS){const cap=st.cap||[0,0],w=st.w,e0=cap[0]?w/2:0,e1=cap[1]?w/2:0;
    road.push(...polyQuads(st.p,w,e0,e1));
    white.push(...polyQuads(st.p,w+CURB*2,e0+CURB,e1+CURB));
    for(const k of[1,-1])red.push(...dashQuads(offsetLine(st.p,k*(w/2+CURB/2),e0+CURB,e1+CURB),CURB,1,1));
    if(st.end)red.push(...dashQuads(endCurb(st),CURB,1,1));
  }
  for(const f of FILLETS){const a=filletArc(f,f[4]),c=filletArc(f,f[4]-CURB/2);
    road.push([[f[0],f[1],0],...a.map(P0)]);
    white.push(...polyQuads(c,CURB,.1,.1));red.push(...dashQuads(c,CURB,1,1));
  }
  EX_BASE={white,red,road};
}
const EX_SIGNS=[[-60,42,'2'],[-48,42,'3'],[5,42,'4'],[12,-5.6,'5'],[-5.6,-12,'6'],[32.5,-20,'7'],[64,-19.5,'8'],[64,-47.6,'9'],[38,-47.6,'10'],[36,5.6,'11']];
const EX_LABELS=[[-73,44.5,'XUẤT PHÁT'],[-55,44.5,'NGƯỜI ĐI BỘ'],[-31,44.5,'DỐC 10%'],[7,44.5,'VỆT BÁNH XE'],[28,44.5,'VÒNG VUÔNG GÓC'],[24,-7,'NGÃ TƯ'],[8,-28,'QUANH CO'],[53.2,-12,'GHÉP DỌC'],[71,-17.5,'GHÉP NGANG'],[54,-49.5,'ĐƯỜNG SẮT'],[10,-49.5,'THAY ĐỔI SỐ'],[42,8,'KẾT THÚC']];
function lightColor(){return exam&&exam.light==='red'?'#ff3b2f':exam&&exam.light==='yellow'?'#ffc21a':'#35d35f'}
function drawExamGround(c){
  c.fillStyle=PAT.grass;c.fillRect(-WALL.x,-WALL.y,WALL.x*2,WALL.y*2);
  /* Mặt sân không đổi: dựng Path2D một lần rồi tô lại mỗi khung hình */
  if(!EX_P2D){const mk=polys=>{const P=new Path2D();for(const p of polys){p.forEach((q,i)=>i?P.lineTo(q[0],q[1]):P.moveTo(q[0],q[1]));P.closePath()}return P};
    EX_P2D=[['#eceee8',mk(EX_BASE.white)],['#c8423a',mk(EX_BASE.red)],['road',mk(EX_BASE.road)],...EX_MARKS.map(([col,polys])=>[col==='#3b4045'?'road':col,mk(polys)])]}
  for(const[col,P]of EX_P2D){c.fillStyle=col==='road'?PAT.road:col;c.fill(P)}
  for(const[x,y,t]of EX_LABELS)paintText(c,t,x,y,.95,'#ffffffd9');
  c.fillStyle='#14181c';c.beginPath();c.arc(LIGHT_POS[0],LIGHT_POS[1],.7,0,7);c.fill();
  c.fillStyle=lightColor();c.beginPath();c.arc(LIGHT_POS[0],LIGHT_POS[1],.5,0,7);c.fill();
  drawScenery(c);
}
const EXAM_MAP={keep:[[-80,43,-68,50],[-23,-52,-7,-45],[-11,-7,-6,-2]],WALL:{x:104,y:64},
  TREES:[[-95,-56,3.6],[-62,-55,3.4],[40,-55,3.6],[76,-56,3.4],[97,-56,3],[-92,54,3.6],[-48,55,3.4],[-8,55,3.8],[52,54,3.4],[92,54,3.6],[97,-18,3.4],[97,12,3.6],[-97,12,3.6],[-97,-18,3.2]],
  BLDS:[[-30,-63,44,12]],hill:HILL_EXAM};
function useMap(m){
  if(m===curMap&&(m!=='exam'||EX_BASE))return;
  curMap=m;
  if(m==='exam'&&!EX_BASE)buildExamG3();
  if(m==='exam'&&!EXAM_MAP.grown){EXAM_MAP.grown=true;for(const[x,y]of EX_SIGNS)EXAM_MAP.keep.push([x-2,y-2,x+2,y+2]);growTrees(EXAM_MAP,'exam')}
  const d=m==='exam'?EXAM_MAP:m==='pho'?PHO_MAP:YARD;
  WALL=d.WALL;TREES=d.TREES;BLDS=d.BLDS;Object.assign(HILL,d.hill);
}
const frontPt=()=>[s.x+Math.cos(s.h)*CAR.front,s.y+Math.sin(s.h)*CAR.front];
const frontIn=(x0,x1,y0,y1)=>()=>{const[f,g]=frontPt();return f>=x0&&f<=x1&&g>=y0&&g<=y1};
function examWheels(){const c=Math.cos(s.h),n=Math.sin(s.h),w=CAR.wheelFace,o=[];for(const[a,b]of[[CAR.L,w],[CAR.L,-w],[0,w],[0,-w]])o.push([s.x+a*c-b*n,s.y+a*n+b*c]);return o}
const bodyIn=b=>carCorners(s).every(([x,y])=>x>b.x0&&x<b.x1&&y>b.y0&&y<b.y1);
const fmtM=d=>Math.abs(d).toFixed(2).replace('.',',')+' m';
/* Dừng đúng vạch: d là khoảng cách từ cản trước tới vạch, dương là chưa tới vạch */
function checkStop(st,dt,d,cb){
  st.d=d;if(st.stopped)return;
  if(Math.abs(s.v)<.03&&d<=3&&d>-8){st.still=(st.still||0)+dt;if(st.still>.35){st.stopped=true;cb(d)}}
  else st.still=0;
}
function stopResult(d,name){
  if(d<0)deduct(5,`${name}: dừng quá vạch ${fmtM(d)}`);
  else if(d>.5)deduct(5,`${name}: dừng chưa tới vạch, còn cách ${fmtM(d)}`);
  else say(`Dừng đúng: cách vạch ${fmtM(d)}`,'good');
}
/* Vùng mũi xe theo từng bài. Làn đi: đường đầu sân (đi về đông) y≈37,75; đường giữa sân y≈∓1,75; đường ghép xe y≈-24,25; đường cuối sân (đi về tây) y≈-43,75 */
const ST={
 start:{no:1,name:'Xuất phát',pose:{x:-76,y:37.75,h:0,engine:true,gear:'N',hb:true},enter:()=>true,exit:frontIn(-66,-48,31,43),
  text:'Thắt dây an toàn, chờ lệnh (đèn xanh trên xe bật). Có lệnh thì bật xi nhan trái và qua vạch xuất phát trong 20 giây. Tắt xi nhan trước khi qua vạch 5 m (đèn xanh trên xe tắt).',keys:['belt','bl','clutch','hb'],hl:[],zone:{x:-69,y:37.75,w:4,h:3.5},
  tick(st,dt){
    st.t=(st.t||0)+dt;
    if(st.t<2.5)return;
    if(!st.go){st.go=true;snd.done();say('Có lệnh xuất phát!','good');st.t0=st.t}
    const el=st.t-st.t0,[fx]=frontPt();
    if(!st.crossed&&fx>=-71){st.crossed=true;
      if(!s.belt)deduct(5,'Xuất phát: không thắt dây an toàn');
      if(s.blink!==-1)deduct(5,'Xuất phát: không bật xi nhan trái');
    }
    if(!st.crossed){
      if(el>20&&!st.l20){st.l20=true;deduct(5,'Xuất phát: quá 20 giây chưa qua vạch')}
      if(el>30)dq('Xuất phát: quá 30 giây chưa qua vạch');
    }
  },
  done(){if(s.blink===-1)deduct(5,'Xuất phát: không tắt xi nhan trái ở khoảng cách 5 m sau vạch')}},
 ped:{no:2,name:'Dừng xe nhường đường cho người đi bộ',pose:{x:-74,y:37.75,h:0,engine:true,gear:'N',hb:false},enter:frontIn(-64,-46,31,43),exit:frontIn(-51,-44,31,43),
  text:'Dừng sao cho cản trước cách vạch không quá 0,5 m, rồi đi tiếp.',keys:['brake','clutch'],hl:['brake','clutch'],zone:{x:-58.25,y:37.75,w:.5,h:3.5},
  tick(st,dt){checkStop(st,dt,-58-frontPt()[0],d=>stopResult(d,'Người đi bộ'))},
  done(st){if(!st.stopped)deduct(5,'Người đi bộ: không dừng ở vạch')}},
 hill:{no:3,name:'Dừng và khởi hành xe trên dốc',pose:{x:-62,y:37.75,h:0,engine:true,gear:'N',hb:false},enter:frontIn(-50,-25,31,43),exit:frontIn(-8,2,31,43),
  text:'Dừng cách vạch không quá 0,5 m. Khởi hành trong 30 giây, không tụt quá 0,5 m. Dùng nửa côn, ga và phanh tay.',keys:['brake','hb','bite','gas','hold'],hl:['brake','hb'],zone:{x:HILL_EXAM.stop-.25,y:37.75,w:.5,h:3.5},
  tick(st,dt){
    const d=HILL_EXAM.stop-frontPt()[0];
    if(!st.stopped&&d<-1)dq('Dốc: không dừng ở vạch');
    checkStop(st,dt,d,x=>{
      if(x<0)dq(`Dốc: dừng quá vạch ${fmtM(x)}`);
      else if(x>.5)deduct(5,`Dốc: dừng chưa tới vạch, còn cách ${fmtM(x)}`);
      else say(`Dừng đúng: cách vạch ${fmtM(x)}`,'good');
      st.x0=s.x;st.w=0;
    });
    if(st.stopped&&!exam.over){
      if((st.x0-s.x)*HILL_EXAM.dir>.5)dq('Dốc: xe tụt dốc quá 0,5 m');
      if(!st.passed){st.w+=dt;if(d<-.05)st.passed=true;if(!st.passed&&st.w>30)dq('Dốc: quá 30 giây chưa khởi hành qua vạch')}
    }
  }},
 vet:{no:4,name:'Qua vệt bánh xe và đường vòng vuông góc',pose:{x:-4,y:37.75,h:0,engine:true,gear:'N',hb:false},enter:frontIn(4,14,31,43),exit:frontIn(33,60,24,34),lines:true,limit:120,
  text:'Cho hai bánh bên phải đi trên vệt bánh xe, rồi qua đường vòng vuông góc mà không đè vạch. Không quá 2 phút.',keys:['steer','bite','brake'],hl:['wheel'],zone:{x:10.15,y:38.465,w:4.3,h:.4},
  tick(st){
    const[fr,,rr]=examWheels();
    /* examWheels trả về mép ngoài lốp; chấm theo tim lốp nên lùi vào trong nửa bề rộng lốp */
    const ty=CAR.tire/2*Math.cos(s.h);
    const chk=(p,flag,n)=>{if(!st[flag]&&p[0]>=10.15){st[flag]=true;if(Math.abs(p[1]-ty-38.465)>.3)dq(`Vệt bánh xe: bánh ${n} bên phải không đi qua vệt`)}};
    chk(fr,'fOk','trước');chk(rr,'rOk','sau');
  }},
 light:{no:5,name:'Qua ngã tư có đèn tín hiệu (rẽ phải)',pose:{x:40,y:-1.75,h:HW,engine:true,gear:'N',hb:false},enter:frontIn(2,30,-4,1),exit:frontIn(-1,5,-13,-8),
  text:'Đèn đỏ thì dừng trước vạch, không quá 0,5 m. Bật xi nhan phải. Đèn xanh hoặc vàng thì được đi, qua ngã tư trong 20 giây.',keys:['br','brake','steer'],hl:['blinkR','brake'],zone:{x:STOP_LIGHT+.25,y:-1.75,w:.5,h:3.5},
  /* Thi đủ bài: đèn chạy theo chu kỳ nên có lúc tới nơi gặp đèn xanh. Luyện riêng bài này luôn gặp đèn đỏ để tập dừng. */
  onEnter(st){st.t=0;st.g=0;if(exam.full&&Math.random()<.35){exam.light='green';lesson.zone=null}else{exam.light='red';st.red=6+Math.random()*6}},
  tick(st,dt){
    st.t+=dt;
    if(exam.light==='red'){exam.lightLeft=st.red-st.t;if(st.t>=st.red){exam.light='green';st.g=0;snd.tick(990)}}else exam.lightLeft=0;
    if(exam.light==='green')st.g+=dt;
    /* Xe đi về hướng tây: khoảng cách tới vạch là toạ độ mũi xe trừ toạ độ vạch */
    const[fx,fy]=frontPt(),d=fx-STOP_LIGHT;
    if(exam.light==='red'){
      /* Đã vượt đèn đỏ rồi mới dừng thì chỉ tính lỗi vượt đèn. Dừng xong mà đi tiếp khi đèn còn đỏ vẫn là vượt đèn. */
      checkStop(st,dt,d,x=>{if(!st.ran)stopResult(x,'Ngã tư');st.fx0=STOP_LIGHT+x});
      if(!st.ran&&fx<(st.stopped?Math.min(STOP_LIGHT,st.fx0):STOP_LIGHT)-.5){st.ran=true;deduct(10,'Ngã tư: vượt đèn đỏ')}
    }
    if(fx<=STOP_LIGHT&&s.blink===1)st.sig=true;
    if(st.g>20&&!st.l20){st.l20=true;deduct(5,'Ngã tư: quá 20 giây từ khi đèn xanh chưa qua được')}
    if(st.g>30)dq('Ngã tư: quá 30 giây từ khi đèn xanh chưa qua được');
    if(fx<-6||fy>6)dq('Ngã tư: đi sai hướng của bài thi');
  },
  done(st){if(!st.sig)deduct(5,'Ngã tư: không bật xi nhan phải');exam.light='green'}},
 curve:{no:6,name:'Qua đường vòng quanh co',pose:{x:1.75,y:-2,h:HN,engine:true,gear:'N',hb:false},enter:frontIn(-1,5,-18,-13),exit:frontIn(24,31,-24,-19),lines:true,limit:120,
  text:'Đi trong vùng giới hạn, không đè vạch, hoàn thành trong 2 phút.',keys:['steer','bite','brake'],hl:['wheel'],zone:{x:27.75,y:-19,w:4.6,h:2}},
 /* Vào bài khi mũi xe đã rẽ vào nhánh. Chạy thẳng qua nhánh luôn thì cũng tính là vào rồi ra khỏi bài mà chưa ghép xe. */
 doc:{no:7,name:'Ghép xe dọc vào nơi đỗ',pose:{x:29,y:-24.25,h:0,engine:true,gear:'N',hb:false},enter:()=>frontIn(36,44,-20.5,-4)()||frontIn(52,62,-30,-22)(),exit:frontIn(52,70,-30,-22),lines:true,limit:120,
  text:'Rẽ phải vào nhánh, chuồng ở bên trái. Bám trái, cách vạch 30 cm, vai ngang giữa chuồng thì dừng. Lái hết phải, tiến tới khi xe chéo 45°. Số lùi, lái hết trái, lùi tới khi xe thẳng chuồng: trả lái, lùi cho bánh sau qua vạch vàng thì dừng. Ra: vai ngang cửa chuồng thì lái hết phải.',keys:['steer','bite','brake'],hl:['wheel','clutch'],zone:{x:46.4,y:-12,w:5.8,h:2.8},
  tick(st,dt){const p=st.parked;checkPark(st,dt,EX_DOC,()=>Math.cos(s.h)<-.85);if(st.parked&&!p)lesson.zone={x:54,y:-24.25,w:4,h:3.5};parkCoach(st,'doc')},done(st){parkDone(st,'Ghép dọc')}},
 ngang:{no:8,name:'Ghép xe ngang vào nơi đỗ',pose:{x:55,y:-24.25,h:0,engine:true,gear:'N',hb:false},enter:frontIn(62,95,-30,-16),exit:frontIn(86,94,-40,-31),lines:true,limit:120,
  text:'Đi cách vạch vàng cửa chuồng 70 cm. Gương phải vừa thấy góc vạch vàng ở mép dưới (bánh sau ngang đầu chuồng): dừng. Số lùi, lái hết phải, lùi tới khi gương phải ngang vạch đầu chuồng: trả thẳng lái. Lùi tới khi gương phải ngang vạch vàng: lái hết trái, xe song song thì dừng. Ra: lái hết trái, xe chéo 45° thì trả lái.',keys:['steer','bite','brake'],hl:['wheel','clutch'],zone:{x:71.7,y:-21.2,w:7.4,h:2.6},
  tick(st,dt){checkPark(st,dt,EX_NGANG,()=>Math.cos(s.h)>.9);parkCoach(st,'ngang')},done(st){parkDone(st,'Ghép ngang')}},
 rail:{no:9,name:'Tạm dừng ở chỗ có đường sắt chạy qua',pose:{x:76,y:-43.75,h:HW,engine:true,gear:'N',hb:false},enter:frontIn(61,80,-48,-38),exit:frontIn(42,50,-48,-38),
  text:'Dừng cách vạch không quá 0,5 m, rồi đi qua đường sắt.',keys:['brake','clutch'],hl:['brake','clutch'],zone:{x:60.25,y:-43.75,w:.5,h:3.5},
  tick(st,dt){checkStop(st,dt,frontPt()[0]-60,d=>stopResult(d,'Đường sắt'))},
  done(st){if(!st.stopped)deduct(5,'Đường sắt: không dừng ở vạch')}},
 gear:{no:10,name:'Thay đổi số trên đường bằng',pose:{x:50,y:-43.75,h:HW,engine:true,gear:'N',hb:false},enter:frontIn(10,35,-48,-38),exit:frontIn(-40,-15,-48,-38),noSpeed:true,limit:120,
  text:'Vào bài ở số 1. Trong 25 m đầu lên số 2 và vượt 24 km/h. Trong 25 m sau về số 1 và xuống từ 24 km/h trở xuống.',keys:['clutch','gas','brake'],hl:['shifter','clutch'],zone:{x:22.5,y:-43.75,w:25,h:3.5},
  onEnter(st){st.g1=s.gear==='1';if(!st.g1)say('Vào bài này phải đang ở số 1.','warn')},
  tick(st){
    if(!st.mid&&frontPt()[0]<=10){st.mid=true;lesson.zone={x:-2.5,y:-43.75,w:25,h:3.5};
      const g=st.g1&&s.gear==='2',v=kmh(s)>SPEED_MAX;
      if(!g&&!v)deduct(5,'Thay đổi số: 25 m đầu sai cả số và tốc độ');
      else if(!g)deduct(5,'Thay đổi số: 25 m đầu chưa đúng số');
      else if(!v)deduct(5,`Thay đổi số: 25 m đầu chỉ đạt ${Math.round(kmh(s))} km/h`);
      else say('Đúng số và tốc độ. Giờ về số 1, giảm tốc.','good');
    }
  },
  done(){const g=s.gear==='1',v=kmh(s)<=SPEED_MAX;
    if(!g&&!v)deduct(5,'Thay đổi số: 25 m sau sai cả số và tốc độ');
    else if(!g)deduct(5,'Thay đổi số: 25 m sau chưa về số 1');
    else if(!v)deduct(5,'Thay đổi số: 25 m sau chưa giảm tốc');
  }},
 finish:{no:11,name:'Kết thúc',pose:{x:-20,y:1.75,h:0,engine:true,gear:'N',hb:false},enter:frontIn(10,38,-1,4),exit:frontIn(40,60,-1,4),
  text:'Bật xi nhan phải rồi đi qua vạch kết thúc.',keys:['br'],hl:['blinkR'],zone:{x:40,y:1.75,w:1,h:3.5},
  done(){if(s.blink!==1)deduct(5,'Kết thúc: không bật xi nhan phải khi qua vạch')}},
 danger:{no:0,name:'Thao tác khi gặp tình huống nguy hiểm',pose:{x:60,y:-1.75,h:HW,engine:true,gear:'N',hb:false},enter:()=>true,exit:()=>exam.d&&exam.d.done,
  text:'Chạy trên 8 km/h, còi sẽ báo bất ngờ. Phanh dừng trong 3 giây, bật đèn khẩn cấp trong 5 giây. Có tín hiệu đi tiếp thì tắt đèn rồi mới đi.',keys:['clutch','gas','brake','haz'],hl:[],
  tick(st,dt){st.t=(st.t||0)+dt;if(!exam.d&&kmh(s)>8&&st.t>2)startDanger()}},
};
function checkPark(st,dt,b,headingOk){
  if(st.parked)return;
  if(bodyIn(b)&&headingOk())st.inside=true;
  if(bodyIn(b)&&Math.abs(s.v)<.05){
    st.p=(st.p||0)+dt;
    if(st.p>.6){
      if(!headingOk()){dq(`${st===exam.st?ST[exam.ids[exam.i]].name:'Ghép xe'}: đi sai hình quy định`);return}
      st.parked=true;snd.done();say('Đã ghép đúng vị trí. Tiến ra và đi tiếp.','good');
      lesson.zone=null;
    }
  }else st.p=0;
}
/* Nhắc mốc ghép xe theo cách giáo viên dạy, chỉ khi tập riêng từng bài (thi thử đủ bài thì không nhắc).
   Mốc đã thử trên mô hình xe này. Ghép dọc: cách vạch cửa chuồng 0,3 đến 1 m, vai dừng sớm hoặc muộn 0,2 m vẫn vào khung.
Ghép ngang: các mốc tính theo mặt gương phải thật của xe, không theo thân xe.
   Lời nhắc phát sớm 0,45 giây theo tốc độ xe để người học kịp dừng đúng mốc. */
const GUONG_PHAI=[1.99,.92];
/* Góc xe so với lúc đi vào nhánh ghép dọc: 0 là song song nhánh, 90 là thẳng chuồng */
const gocNhanh=()=>{const q=s.h-Math.PI/2;return Math.atan2(Math.sin(q),Math.cos(q))*180/Math.PI};
function parkCoach(st,k){
  if(exam.full)return;
  const c=Math.cos(s.h),n=Math.sin(s.h),P=(a,b=0)=>[s.x+a*c-b*n,s.y+a*n+b*c],deg=Math.atan2(n,c)*180/Math.PI,ph=st.ph||0,som=Math.abs(s.v)*.45,gocSom=som/3.64*180/Math.PI;
  const tell=(m,next)=>{st.ph=next;st.xet=0;say(m,'good','park'+k+next);coachT=performance.now()+6000};
  /* Dừng xong thì so với mốc như thầy ngồi bên: con là quãng còn thiếu theo hướng xe đang chạy (m), âm là đã quá mốc */
  const con=st.parked?null:k==='doc'?ph===1?(EX_DOC.y0+EX_DOC.y1)/2-.1-P(EYE.x)[1]:ph===2?(44-gocNhanh())*D2R*3.64:ph===3?(89-gocNhanh())*D2R*3.64:ph===4?DOC_YELLOW+.3-s.x:null
    :ph===1?EX_NGANG.x1+.03-s.x:ph===2?P(GUONG_PHAI[0],GUONG_PHAI[1])[0]-EX_NGANG.x1:ph===3?(EX_NGANG.y0-P(GUONG_PHAI[0],GUONG_PHAI[1])[1])/Math.max(.2,Math.abs(n)):ph===4?-deg*D2R*3.64:null;
  st.con=con;
  if(con!==null&&!st.xet&&Math.abs(s.v)<.02){st.xet=1;const lui=k==='doc'?ph>=3:ph>=2,cm=Math.max(10,Math.round(Math.abs(con)*20)*5);
    if(con>.1){say(`Chưa tới mốc: giữ nguyên lái, ${lui?'lùi':'tiến'} thêm khoảng ${cm} cm.`,'warn','thieu'+k+ph);st.xet=0}
    else if(con<-.14){say(`Quá mốc khoảng ${cm} cm: giữ nguyên lái, ${lui?'tiến':'lùi'} lại từng ấy.`,'warn','qua'+k+ph);st.xet=0}}

  if(k==='doc'){
    const rel=gocNhanh(),vai=P(EYE.x);
    if(st.parked){
      if(ph<5)tell('Số 1, tiến thẳng ra. Vai ngang cửa chuồng mới đánh lái.',5);
      else if(ph===5&&vai[0]<=EX_DOC.x0)tell('Vai ngang cửa chuồng: đánh hết lái phải, xe thẳng đường thì trả lái.',6);
      else if(ph===6&&vai[1]<-17)tell('Tới đường chính: rẽ phải, đi tiếp.',7);
      return}
    if(st.ph===undefined)tell('Bám trái, thân xe cách vạch cửa chuồng khoảng 30 cm, đi thật chậm.',0);
    else if(ph===0&&s.v>0&&Math.abs(rel)<20&&vai[1]>=(EX_DOC.y0+EX_DOC.y1)/2-.1-som)tell('Vai ngang giữa chuồng: dừng, đánh hết lái phải, tiến chậm.',1);
    else if(ph===1&&rel>=44-gocSom)tell('Xe chéo 45°: dừng, vào số lùi, đánh hết lái trái rồi lùi chậm.',2);
    else if(ph===2&&s.v<0&&rel>=89-gocSom)tell('Xe đã thẳng chuồng: trả thẳng lái, lùi thẳng.',3);
    else if(ph===3&&s.x>=DOC_YELLOW+.3-som)tell('Bánh sau đã qua vạch vàng: dừng hẳn.',4);
  }else{
    /* Gương phải của xe trong v2 nằm trước cầu sau 1,99 m, cách tim xe 0,92 m */
    const guong=P(GUONG_PHAI[0],GUONG_PHAI[1]);
    if(st.parked){if(ph<5)tell('Số 1, đánh hết lái trái, tiến chậm ra. Xe chéo 45° thì trả lái.',5);return}
    if(st.ph===undefined)tell('Đi thật chậm, thân xe cách vạch vàng cửa chuồng khoảng 70 cm. Nhìn gương phải.',0);
    else if(ph===0&&s.v>0&&s.x>=EX_NGANG.x1+.03-som)tell('Gương phải vừa thấy góc vạch vàng ở mép dưới, bánh sau ngang đầu chuồng: dừng, vào số lùi, đánh hết lái phải.',1);
    else if(ph===1&&s.v<0&&guong[0]<=EX_NGANG.x1+som)tell('Gương phải ngang vạch đầu chuồng: dừng, trả thẳng lái rồi lùi tiếp.',2);
    else if(ph===2&&s.v<0&&guong[1]>=EX_NGANG.y0-som*Math.abs(n))tell('Gương phải ngang vạch vàng cửa chuồng: dừng, đánh hết lái trái rồi lùi tiếp.',3);
    else if(ph===3&&deg>=-1-gocSom)tell('Xe đã song song: dừng hẳn, chờ tiếng tút.',4);
  }
}
/* TT 12/2025: thân xe đã nằm trọn trong khu vực ghép mà không có tín hiệu kết thúc thì trừ 5 điểm; hết bài vẫn chưa vào được thì đình chỉ */
function parkDone(st,n){if(st.parked)return;if(st.inside)deduct(5,`${n}: ghép xe không đúng vị trí, không có tín hiệu báo kết thúc`);else dq(`${n}: chưa ghép được xe vào nơi đỗ`)}
const stationLesson=k=>({id:'exam-'+k,name:ST[k].name,sub:(ST[k].lines?'Có vạch giới hạn, ':'')+'chấm điểm như thi thật',exam:true,ids:[k],pose:ST[k].pose,steps:[]});
const EXAM_FULL={id:'exam',name:'Thi thử sa hình đủ bài',sub:'11 bài và tình huống nguy hiểm, 18 phút, 100 điểm, đạt từ 80',exam:true,full:true,ids:['start','ped','hill','vet','light','curve','doc','ngang','rail','gear','finish'],pose:ST.start.pose,steps:[]};
const EXAM_SINGLES=['start','ped','hill','vet','light','curve','doc','ngang','rail','gear','finish','danger'].map(stationLesson);
function startExam(l){
  exam={l,ids:l.ids,i:0,active:false,st:{},score:100,log:[],t:0,sT:0,over:false,reason:'',pass:false,full:!!l.full,light:'green',speedT:0,timeT:0,rpmHigh:false,lineOn:false,lineT:0,d:null,dI:0,hudT:0};
  if(l.full){const g=[4,8,10];exam.dI=g[Math.floor(Math.random()*g.length)]}
  lesson.zone=null;if(l.duong)khoiDuong();
  renderExam();
}
let logSeq=0;
function deduct(n,why){
  if(!exam||exam.over)return;
  if(!why.includes(':')&&exam.active)why=ST[exam.ids[exam.i]].name+': '+why;
  exam.score-=n;exam.log.push({n,why});if(exam.duong)LOA.noi('tru'+n);
  snd.tone(300,.14,.18,'square',200);say(`−${n} điểm: ${why}`,'bad','ded'+(++logSeq));
  renderExam();
  if(exam.score<80)dq('Điểm dưới 80');
}
function dq(why){
  if(!exam||exam.over)return;
  exam.over=true;exam.pass=false;exam.reason=why;exam.log.push({n:0,why:'Đình chỉ: '+why});
  snd.thud();say('Đình chỉ sát hạch: '+why,'bad','dq');
  track('exam_fail',{lesson_id:exam.l.id,lesson_name:exam.l.name,score:exam.score,reason:why});
  endExamUi();
}
function endExam(){
  if(!exam||exam.over)return;
  exam.over=true;exam.pass=exam.score>=80;
  track(exam.pass?'exam_pass':'exam_fail',{lesson_id:exam.l.id,lesson_name:exam.l.name,score:exam.score});
  if(exam.pass){doneSet.add(exam.l.id);saveLocal();snd.done();say(`Đạt: ${exam.score} điểm`,'good','done')}
  endExamUi();
}
function endExamUi(){if(exam.duong){XC.nhuong=null;LOA.noi(exam.pass?'dat':'truot')}exam.light='green';lesson.zone=null;$('dangerFlash').hidden=true;setHL([]);hlKey='';renderExam()}
function startDanger(){
  exam.d={t:0,phase:1,stopped:false,hz:false,fS:false,fH:false,done:false};
  $('dangerFlash').hidden=false;lesson.zone=null;snd.grind();renderExam();
}
function tickDanger(dt){
  const d=exam.d;d.t+=dt;
  if(d.phase===1){
    if(Math.floor(d.t/.5)!==Math.floor((d.t-dt)/.5))snd.tone(880,.2,.18,'square');
    if(kmh(s)<.3)d.stopped=true;
    if(s.hazard)d.hz=true;
    if(d.t>3&&!d.stopped&&!d.fS){d.fS=true;deduct(10,'Tình huống nguy hiểm: không phanh dừng trong 3 giây')}
    if(d.t>5&&!d.hz&&!d.fH){d.fH=true;deduct(10,'Tình huống nguy hiểm: không bật đèn khẩn cấp trong 5 giây')}
    if(d.t>=7){d.phase=2;$('dangerFlash').hidden=true;snd.done();say('Có tín hiệu đi tiếp: tắt đèn khẩn cấp rồi mới đi.','good');renderExam()}
  }else{
    if(Math.abs(s.v)>.4){
      if(s.hazard)deduct(10,'Tình huống nguy hiểm: không tắt đèn trước khi đi tiếp');
      d.done=true;renderExam();
    }
  }
}
function tickExam(dt){
  if(!exam||exam.over)return;
  exam.t+=dt;
  exam.hudT+=dt;if(exam.hudT>.25){exam.hudT=0;renderHud()}
  if(exam.duong){tickDuong(dt);return}
  const key=exam.ids[exam.i],cur=ST[key],rpm=s.we*RPM;
  /* Lỗi chung của mọi bài */
  if(s.engine&&rpm>RPM_MAX&&!exam.rpmHigh){exam.rpmHigh=true;deduct(5,'Tốc độ động cơ quá 4000 vòng/phút')}
  else if(rpm<RPM_MAX-200)exam.rpmHigh=false;
  if(kmh(s)>SPEED_MAX&&!(exam.active&&cur.noSpeed)){exam.speedT+=dt;if(exam.speedT>=3){exam.speedT-=3;deduct(1,`Quá tốc độ ${SPEED_MAX} km/h`)}}
  if(exam.full&&exam.t>TOTAL_LIMIT){exam.timeT+=dt;if(exam.timeT>=3){exam.timeT-=3;deduct(1,'Tổng thời gian quá 18 phút')}}
  if(exam.over)return;
  /* Bánh xe và lề đường */
  let out=-9;for(const[x,y]of examWheels()){const o=examOutside(x,y);if(o>out)out=o}
  if(exam.active&&cur.lines){
    if(out>1.2){dq('Lái xe lên vỉa hè');return}
    if(out>0){
      if(!exam.lineOn){exam.lineOn=true;exam.lineT=0;deduct(5,'Bánh xe đè vạch giới hạn')}
      else{exam.lineT+=dt;if(exam.lineT>=5){exam.lineT-=5;deduct(5,'Bánh xe đè vạch quá 5 giây')}}
    }else exam.lineOn=false;
  }else if(out>.4){dq('Lái xe lên vỉa hè');return}
  if(exam.over)return;
  /* Tình huống nguy hiểm */
  if(exam.d&&!exam.d.done){tickDanger(dt);if(exam.over)return;if(exam.full)return}
  if(exam.full&&!exam.d&&!exam.active&&exam.i===exam.dI&&kmh(s)>5){exam.dW=(exam.dW||0)+dt;if(exam.dW>1.2){startDanger();return}}
  /* Đi quá chậm qua đoạn chuyển bài nên còi chưa kịp báo: dời tình huống sang đoạn chuyển bài kế tiếp */
  if(exam.full&&!exam.d&&exam.i>exam.dI){const n=[8,10].find(v=>exam.active?v>exam.i:v>=exam.i);if(n){exam.dI=n;exam.dW=0}}
  /* Tiến trình bài */
  if(!exam.active){
    lesson.zone=cur.zone||null;
    if(cur.enter()){exam.active=true;exam.st={};exam.sT=0;exam.lineOn=false;if(cur.onEnter)cur.onEnter(exam.st);if(cur.no>1)snd.tick(780);renderExam()}
    else{setHLcached([]);return}
  }
  exam.sT+=dt;
  if(cur.limit&&exam.sT>=cur.limit){exam.sT-=cur.limit;deduct(5,`${cur.name}: quá 2 phút`);if(exam.over)return}
  setHLcached(cur.hl||[]);
  if(cur.tick)cur.tick(exam.st,dt);
  if(exam.over)return;
  if(cur.exit()){
    if(cur.done)cur.done(exam.st);
    if(exam.over)return;
    exam.active=false;exam.i++;
    if(exam.i>=exam.ids.length){endExam();return}
    exam.st={};lesson.zone=ST[exam.ids[exam.i]].zone||null;renderExam();
  }
}
const mmss=t=>{const v=Math.max(0,Math.floor(t));return String(Math.floor(v/60)).padStart(2,'0')+':'+String(v%60).padStart(2,'0')};
function renderHud(){
  if(!exam)return;if(exam.duong){hudDuong();return}
  const cur=ST[exam.ids[exam.i]];
  const parts=[`<b class="${exam.score<85?'low':''}">${exam.score}</b><span>/100 điểm</span>`];
  if(exam.full)parts.push(`<i>Tổng ${mmss(exam.t)} / 18:00</i>`);
  if(!exam.over&&exam.active&&cur&&cur.limit)parts.push(`<i>Bài này ${mmss(exam.sT)} / 02:00</i>`);
  $('examHud').innerHTML=parts.join('');
}
function renderExam(){
  if(!exam)return;
  renderHud();
  $('btnBelt').classList.toggle('on',s.belt);
  const log=$('examLog');
  const lines=exam.log.map(e=>`<li>${e.n?`<b>−${e.n}</b> `:''}${e.why}</li>`);
  if(exam.over){
    $('stepNo').textContent=exam.pass?'KẾT QUẢ: ĐẠT':'KẾT QUẢ: KHÔNG ĐẠT';
    $('stepText').textContent=exam.pass?`Đạt ${exam.score} điểm`:(exam.reason||'Không đạt');
    $('stepWhy').textContent=exam.log.length?(exam.pass?'Các lỗi đã bị trừ điểm:':'Quá trình thi:'):'Không có lỗi nào.';
    $('stepKeys').innerHTML='';$('need').hidden=true;
    log.innerHTML=lines.join('');log.classList.add('all');
    $('lessonBtns').hidden=false;
    $('lessonBtns').innerHTML='<button class="primary" id="btnAgain">Thi lại</button><button class="ghost" id="btnPick">Chọn bài khác</button>';
    $('btnAgain').onclick=()=>loadLesson(exam.l);$('btnPick').onclick=openMenu;
    return;
  }
  log.classList.remove('all');log.innerHTML=lines.slice(-3).join('');
  $('lessonBtns').hidden=true;if(exam.duong){veDuong();return}
  const cur=ST[exam.ids[exam.i]],d=exam.d;
  const nd=$('need');
  if(d&&!d.done&&exam.full||d&&!d.done&&cur.no===0){
    const G=NG.dt?'':' (G)';nd.hidden=false;nd.textContent=d.phase===1?`TÌNH HUỐNG NGUY HIỂM: phanh dừng ngay, bật đèn khẩn cấp${G}.`:`Tắt đèn khẩn cấp${G} rồi mới đi tiếp.`;
  }else nd.hidden=true;
  const tot=exam.ids.length;
  $('stepNo').textContent=(exam.full?`BÀI ${cur.no} / ${tot}`:'LUYỆN TỪNG BÀI')+(exam.active?'':' · ĐANG ĐI TỚI');
  $('stepText').textContent=cur.name;
  $('stepWhy').textContent=cur.text;
  $('stepKeys').innerHTML=chipsHtml(cur.keys||[]);
}
