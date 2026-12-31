/* ---------- Đường trường: đại lộ hai chiều có dải phân cách giữa ----------
   Toạ độ theo đường: u chạy dọc tim đường (gần bằng trục x), o là khoảng cách ngang tính từ tim đường, dương là phía nam.
   Chiều đi về đông chạy bên o dương, chiều về tây bên o âm. Mỗi chiều: làn 1 sát dải phân cách, làn 2, rồi làn xe máy sát lề. */
const PHO={BE:11.25,GIUA:1.5,V12:5.25,V23:8.75,LAN1:3.45,LAN2:7,LAN3:10,QD:[-600,600],MO:9,DAI:1050,NHA:16.2,XP:-400,gltf:null,noi:null};
const PHO_MAP={WALL:{x:1050,y:60},TREES:[],BLDS:[],hill:{yMin:1e6,yMax:1e6+1,up:[0,1],down:[2,3],grade:0,dir:1,stop:0}};
const phoY=u=>14*Math.sin(u/150),phoD=u=>14/150*Math.cos(u/150),phoH=u=>Math.atan(phoD(u));
function phoP(u,o){const d=phoD(u),k=1/Math.sqrt(1+d*d);return[u-o*d*k,phoY(u)+o*k]}
function phoUO(x,y){let u=x;for(let i=0;i<3;i++){const d=phoD(u);u+=((x-u)+(y-phoY(u))*d)/(1+d*d)}const d=phoD(u);return[u,((y-phoY(u))-(x-u)*d)/Math.sqrt(1+d*d)]}
/* Nửa bề rộng dải phân cách tại u: chỗ mở để quay đầu thì bằng 0, hai đầu bo tròn */
function phoGiua(u){for(const q of PHO.QD){const d=Math.abs(u-q)-PHO.MO;if(d<0)return 0;if(d<PHO.GIUA){const t=PHO.GIUA-d;return Math.sqrt(PHO.GIUA*PHO.GIUA-t*t)}}return PHO.GIUA}
/* Khoảng cách tới mép đường gần nhất: âm là đang trên mặt đường */
function phoGap(x,y){
  const[u,o]=phoUO(x,y),a=Math.abs(o);let g=a-PHO.GIUA;
  for(const q of PHO.QD){const d=Math.abs(u-q),c=PHO.MO+PHO.GIUA;if(d<c)g=Math.hypot(c-d,a)-PHO.GIUA}
  return Math.max(a-PHO.BE,-g);
}
const phoDai=(o0,o1,u0,u1,st=8)=>{const r=[],n=Math.max(1,Math.ceil((u1-u0)/st));for(let i=0;i<n;i++){const a=u0+(u1-u0)*i/n,b=u0+(u1-u0)*(i+1)/n;r.push([phoP(a,o0),phoP(b,o0),phoP(b,o1),phoP(a,o1)].map(q=>[...q,0]))}return r};
/* Hình vẽ trên mặt đường theo chiều đi: a dọc theo hướng xe chạy, b ngang sang phải */
const phoHinh=(u,ol,dir,ds)=>ds.map(p=>p.map(([a,b])=>[...phoP(u+dir*a,dir*(ol+b)),0]));
const MUI_THANG=[[[0,-.08],[2.6,-.08],[2.6,.08],[0,.08]],[[2.6,-.34],[4.2,0],[2.6,.34]]];
const MUI_QUAY=[[[0,.36],[2.7,.36],[2.7,.54],[0,.54]],[[2.7,-.52],[2.9,-.52],[2.9,.54],[2.7,.54]],[[1.7,-.52],[2.7,-.52],[2.7,-.34],[1.7,-.34]],[[1.7,-.80],[1.7,-.06],[.5,-.43]]];
function phoBlocked(){
  if(Math.abs(s.x)>PHO.DAI-20)return'wall';
  for(const[x,y]of carCorners(s)){const[u,o]=phoUO(x,y);if(Math.abs(o)>PHO.NHA-.3)return'bld';for(const[a,b,r]of PHO.cot||[])if(Math.abs(a-x)<1&&Math.hypot(a-x,b-y)<r)return'tree'}
  const c=[s.x+Math.cos(s.h)*1.35,s.y+Math.sin(s.h)*1.35];for(const[a,b,r]of PHO.cot||[])if(Math.abs(a-c[0])<3&&Math.hypot(a-c[0],b-c[1])<r+.8)return'tree';
  return null;
}
/* ---- Ảnh vẽ sẵn cho mặt tiền: cửa cuốn, cửa hàng, cửa sổ, bảng hiệu ---- */
const BANG_HIEU=[['TẠP HÓA CÔ BA','#c3261d','#fff'],['CƠM TẤM SƯỜN BÌ CHẢ','#f3b61d','#b3130d'],['CÀ PHÊ SÂN VƯỜN','#4a2d1a','#f6e3bd'],['NHÀ THUỐC TÂY','#0f8a4a','#fff'],['SỬA XE MÁY · VÁ VỎ','#12468f','#ffe14a'],['BÁNH MÌ NÓNG GIÒN','#d9471c','#fff6d8'],['PHỞ BÒ GIA TRUYỀN','#8c1b16','#ffe9b0'],['ĐIỆN NƯỚC DÂN DỤNG','#1861b5','#fff'],['HỚT TÓC NAM','#1a1c1f','#fff'],['TRÀ SỮA','#f2a7bd','#4a1f2d'],['BÚN BÒ HUẾ','#f7d74a','#7c1410'],['VĂN PHÒNG PHẨM','#0a7ea4','#fff'],['MẮT KÍNH','#f4f4f0','#123a7a'],['GIẶT ỦI LẤY LIỀN','#29a3d6','#fff'],['VẬT LIỆU XÂY DỰNG','#e07b18','#fff'],['RỬA XE Ô TÔ','#0d5bb0','#ffe600'],['NHA KHOA','#e9f6f7','#0b6b78'],['HẢI SẢN TƯƠI SỐNG','#0c3f63','#ffd34a'],['THỜI TRANG NỮ','#efe6dc','#7a2248'],['PHÒNG KHÁM ĐA KHOA','#ffffff','#c01f1f']];
/* Loại cửa hàng ứng với từng bảng hiệu */
const HIEU_TIEM=[0,1,4,2,3,1,1,0,4,4,1,0,2,5,0,3,2,0,5,2];let hieuCu=[];
function phoAnh(chu){
  const r=rng(9),A={};
  A.hieu=BANG_HIEU.map(([t,n,c])=>chu.o(500,108,(x,w,h)=>{x.fillStyle=n;x.fillRect(0,0,w,h);x.fillStyle='#ffffff22';x.fillRect(0,0,w,h*.42);x.strokeStyle='#0003';x.lineWidth=6;x.strokeRect(3,3,w-6,h-6);x.fillStyle=c;let z=62;do{x.font=`800 ${z}px "Be Vietnam Pro",sans-serif`;z-=2}while(x.measureText(t).width>w-44&&z>20);x.textAlign='center';x.textBaseline='middle';x.fillText(t,w/2,h/2+3)}));
  const mau=['#c33','#e8b820','#2f7fc4','#e9e4d8','#3b9b52','#d96b1d','#7d4aa8','#f0f0ec'];
  /* Cửa hàng đang mở: tạp hoá, quán ăn, nhà thuốc, tiệm sửa xe, quán cà phê, thời trang */
  const nen=(x,w,h,a,b)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,a);g.addColorStop(1,b);x.fillStyle=g;x.fillRect(0,0,w,h)},O=(x,c,...q)=>{x.fillStyle=c;x.fillRect(...q)},vien=(x,w,h)=>{O(x,'#0007',0,0,8,h);O(x,'#0007',w-8,0,8,h);const g=x.createLinearGradient(0,h*.6,0,h);g.addColorStop(0,'#0000');g.addColorStop(1,'#0007');x.fillStyle=g;x.fillRect(0,h*.6,w,h*.4)},pick=a=>a[Math.floor(r()*a.length)];
  A.tiem=[
    (x,w,h)=>{nen(x,w,h,'#4a4034','#1d1814');for(let j=0;j<4;j++){const y=40+j*30;O(x,'#7a6650',w*.08,y+22,w*.5,3);for(let q=w*.09;q<w*.56;q+=9+r()*6)O(x,pick(mau),q,y+22-8-r()*8,6+r()*4,16)}for(let i=0;i<5;i++)O(x,pick(mau),w*.62+i*26,64+r()*40,19,30+r()*22);O(x,'#8c6a45',w*.62,h-66,w*.3,66);O(x,'#c9b28c',w*.62,h-70,w*.3,6);for(let i=0;i<7;i++)O(x,pick(mau),w*.06+i*26,h-34-r()*16,22,50);O(x,'#fff3cf',w*.2,10,70,5);O(x,'#fff3cf',w*.6,10,70,5)},
    (x,w,h)=>{nen(x,w,h,'#c9b691','#5c4c3a');O(x,'#e9dcc0',0,0,w,h*.5);O(x,'#b3261d',0,h*.44,w,5);for(let i=0;i<3;i++){const X=26+i*118;O(x,'#d9dde0',X,h-74,92,7);O(x,'#8f979c',X+8,h-67,5,60);O(x,'#8f979c',X+80,h-67,5,60);for(const k of[-4,68])O(x,['#c23b2c','#2c66b0','#3b8f57'][i],X+k,h-44,28,28)}O(x,'#f8f3e2',w*.36,24,96,52);O(x,'#b3261d',w*.39,34,70,6);O(x,'#555',w*.39,48,74,4);O(x,'#555',w*.39,58,60,4);O(x,'#fff',30,8,60,5)},
    (x,w,h)=>{nen(x,w,h,'#eef4f0','#a9b8b0');for(let j=0;j<4;j++){const y=30+j*28;O(x,'#fff',14,y+20,w-28,3);for(let q=18;q<w-24;q+=11+r()*5)O(x,pick(['#e7eef0','#7fb7d9','#f0f0ec','#8fcf9f','#e6a0a0','#dfe6ee']),q,y+20-13-r()*4,9,16)}O(x,'#cfe3da',w*.12,h-72,w*.76,72);O(x,'#0f8a4a',w*.12,h-76,w*.76,8);O(x,'#0f8a4a',w*.47,h-52,22,7);O(x,'#0f8a4a',w*.47+7.5,h-60,7,22)},
    (x,w,h)=>{nen(x,w,h,'#55595c','#1c1e20');O(x,'#2b2f33',10,30,w-20,64);for(let q=20;q<w-30;q+=24){x.strokeStyle=pick(['#9aa1a6','#d97a1d','#777']);x.lineWidth=4;x.beginPath();x.arc(q+8,62,9+r()*5,0,7);x.stroke()}for(let i=0;i<3;i++){const X=40+i*110;x.strokeStyle='#0d0e0f';x.lineWidth=8;for(const k of[0,54]){x.beginPath();x.arc(X+k,h-26,17,0,7);x.stroke()}O(x,pick(['#a51d1a','#1d3d7a','#2d6b4b']),X+4,h-62,48,22);O(x,'#17191b',X-6,h-68,40,8)}O(x,'#e8f0f5',w*.4,10,90,5)},
    (x,w,h)=>{nen(x,w,h,'#5a3d28','#1f150f');for(let i=0;i<4;i++){x.fillStyle='#ffd58a';x.beginPath();x.arc(48+i*94,46,8,0,7);x.fill();x.fillStyle='#ffd58a33';x.beginPath();x.arc(48+i*94,46,26,0,7);x.fill()}O(x,'#2f5a35',14,h-120,34,70);O(x,'#2f5a35',w-50,h-110,34,60);O(x,'#7b5434',w*.55,h-86,w*.3,86);O(x,'#d9b98c',w*.55,h-90,w*.3,6);for(let i=0;i<2;i++){O(x,'#8a623d',70+i*88,h-52,56,6);O(x,'#4a3423',94+i*88,h-46,6,46)}O(x,'#1c1310',w*.5,56,w*.36,40);O(x,'#e8dcc0',w*.53,64,60,4);O(x,'#e8dcc0',w*.53,76,86,4)},
    (x,w,h)=>{nen(x,w,h,'#f2ece4','#b9aa9a');O(x,'#8d949a',16,58,w-32,4);for(let q=24;q<w-40;q+=20)O(x,pick(['#d98aa0','#2b4a7d','#e9e6df','#24282c','#c7a13b','#a32a2a','#5e8a5a']),q,62,16,62+r()*18);for(const X of[.2,.72]){O(x,'#e5d2c0',w*X+8,h-116,14,16);O(x,pick(['#7a2248','#2b4a7d']),w*X,h-100,30,64);O(x,'#999',w*X+13,h-36,4,36)}O(x,'#fff',40,14,80,5);O(x,'#fff',w-130,14,80,5)},
  ].map(ve=>chu.o(380,236,(x,w,h)=>{ve(x,w,h);vien(x,w,h)}));
  A.cuon=['#a9b0b4','#7f8f9c','#b7ab93'].map(c=>chu.o(250,190,(x,w,h)=>{x.fillStyle=c;x.fillRect(0,0,w,h);for(let y=0;y<h;y+=9){x.fillStyle='#0000002e';x.fillRect(0,y,w,3);x.fillStyle='#ffffff2a';x.fillRect(0,y+4,w,2)}x.fillStyle='#0005';x.fillRect(0,h-10,w,10);x.fillStyle='#444a';x.fillRect(w/2-14,h-34,28,8)}));
  A.so=[0,1,2,3].map(k=>chu.o(250,190,(x,w,h)=>{x.fillStyle=['#e8e6df','#d5cbb8','#eceeee','#5d4632'][k];x.fillRect(0,0,w,h);const n=k===2?3:2,b=(w-16-(n-1)*8)/n;for(let i=0;i<n;i++){const X=8+i*(b+8),g=x.createLinearGradient(X,8,X+b,h);g.addColorStop(0,'#7f98a8');g.addColorStop(.45,'#33434e');g.addColorStop(1,'#1d262c');x.fillStyle=g;x.fillRect(X,8,b,h-16);if(k===1||r()<.4){x.fillStyle=['#e7dcc6cc','#b9c9c0cc','#d9b7a4cc'][Math.floor(r()*3)];x.fillRect(X+(i%2?b*.5:0),8,b*.5,h-16);x.fillStyle='#0001';for(let q=0;q<b*.5;q+=8)x.fillRect(X+(i%2?b*.5:0)+q,8,3,h-16)}x.fillStyle='#ffffff20';x.beginPath();x.moveTo(X+b*.2,8);x.lineTo(X+b*.45,8);x.lineTo(X+b*.15,h-8);x.lineTo(X,h-8);x.lineTo(X,h*.6);x.fill()}}));
  const tron=(x,w,ve)=>{x.fillStyle='#fff';x.beginPath();x.arc(w/2,w/2,w/2-3,0,7);x.fill();ve()};
  A.v60=chu.o(200,200,(x,w)=>tron(x,w,()=>{x.strokeStyle='#cf1f1a';x.lineWidth=24;x.beginPath();x.arc(w/2,w/2,w/2-15,0,7);x.stroke();x.fillStyle='#111';x.font='800 92px "Be Vietnam Pro",sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('60',w/2,w/2+6)}));
  A.quay=chu.o(200,200,(x,w)=>{x.fillStyle='#0b4fa8';x.beginPath();x.roundRect(3,3,w-6,w-6,16);x.fill();x.strokeStyle='#fff';x.lineWidth=5;x.strokeRect(13,13,w-26,w-26);x.lineWidth=22;x.beginPath();x.moveTo(132,168);x.lineTo(132,84);x.arc(100,84,32,0,Math.PI,true);x.lineTo(68,112);x.stroke();x.fillStyle='#fff';x.beginPath();x.moveTo(36,108);x.lineTo(100,108);x.lineTo(68,152);x.fill()});
  A.xp=chu.o(640,300,(x,w,h)=>{x.fillStyle='#0b4fa8';x.fillRect(0,0,w,h);x.strokeStyle='#fff';x.lineWidth=8;x.strokeRect(11,11,w-22,h-22);x.fillStyle='#ffd21f';x.font='800 92px "Be Vietnam Pro",sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('XUẤT PHÁT',w/2,104);x.fillStyle='#fff';x.font='700 38px "Be Vietnam Pro",sans-serif';x.fillText('SÁT HẠCH LÁI XE',w/2,190);x.fillText('TRÊN ĐƯỜNG GIAO THÔNG',w/2,240)});
  A.bus=chu.o(360,150,(x,w,h)=>{x.fillStyle='#0a63b8';x.fillRect(0,0,w,h);x.fillStyle='#fff';x.font='800 58px "Be Vietnam Pro",sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('XE BUÝT',w/2,h/2+3)});
  A.xang=chu.o(480,120,(x,w,h)=>{x.fillStyle='#c81f1a';x.fillRect(0,0,w,h);x.fillStyle='#fff';x.font='800 74px "Be Vietnam Pro",sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('XĂNG DẦU',w/2,h/2+4)});
  return A;
}
/* Khung toạ độ của một căn nhà: a dọc theo đường, y cao, e hướng ra mặt đường (0 là mặt tiền) */
function phoKhung(u,ben,lui=0){const[x,z]=phoP(u,ben*(PHO.NHA+lui)),d=phoD(u),k=1/Math.sqrt(1+d*d),f=[ben*d*k,-ben*k],ry=Math.atan2(f[0],f[1]),c=Math.cos(ry),n=Math.sin(ry);
  const P=(a,y,e)=>[x+a*c+e*n,y,z-a*n+e*c];return{P,ry,hop:(B,a,y,e,w,h,d,col,bo)=>{const p=P(a,y,e);B.hop(p[0],y,p[2],w,h,d,col,ry,bo)},tam:(B,a,y,e,w,h,uv,col='#fff')=>B.quad(P(a-w/2,y,e),P(a+w/2,y,e),P(a+w/2,y+h,e),P(a-w/2,y+h,e),col,uv)}}
const MAU_NHA=['#d9cda9','#c5d3cd','#dcbb9f','#b5c5d6','#e4ded0','#cdd6b4','#cba58a','#dedede','#e6cf8f','#a9bfb1','#d8b3ae','#f0ece2'];
function phoNha(B,A,r,u,ben,w,xa){
  const K=phoKhung(u,ben),t=xa?2+Math.floor(r()*3):2+Math.floor(r()*r()*4.2),d=9+r()*4,h=3.9+(t-1)*3.3,mau=MAU_NHA[Math.floor(r()*MAU_NHA.length)],TR='#ece9e1',lo=w*.88,pick=a=>a[Math.floor(r()*a.length)];
  K.hop(B.nha,0,0,-d/2,w-.05,h,d,mau);
  let hi;do hi=Math.floor(r()*A.hieu.length);while(hieuCu.includes(hi));hieuCu=[hi,...hieuCu.slice(0,6)];
  K.tam(B.chu,0,.12,.03,lo,2.85,r()<.64?A.tiem[HIEU_TIEM[hi]]:pick(A.cuon));
  if(r()<.86)K.hop(B.nhua,0,3.0,.12,w*.96,.86,.16,'#c9ccce'),K.tam(B.chu,0,3.02,.205,w*.95,.82,A.hieu[hi]);
  if(!xa&&r()<.45){const c=pick(['#b3302a','#2a6d4a','#285a94','#c98a1c','#d9d6cc']);B.nha.quad(K.P(-lo/2,2.5,1.9),K.P(lo/2,2.5,1.9),K.P(lo/2,2.98,.2),K.P(-lo/2,2.98,.2),c);B.nha.quad(K.P(lo/2,2.49,1.9),K.P(-lo/2,2.49,1.9),K.P(-lo/2,2.97,.2),K.P(lo/2,2.97,.2),'#6a665e')}
  const bc=r()<.7,so=pick(A.so),hai=w>4.9&&r()<.5;
  for(let i=1;i<t;i++){const y=3.9+(i-1)*3.3;K.hop(B.nha,0,y,.06,w+.02,.2,.3,TR);
    if(hai)for(const k of[-1,1])K.tam(B.chu,k*w*.24,y+.75,.03,w*.36,1.75,so);else K.tam(B.chu,0,y+(bc?.22:.8),.03,w*.66,bc?2.35:1.7,so);
    if(bc&&!xa){K.hop(B.nha,0,y+.02,.55,w*.92,.14,1.1,TR,'d');K.hop(B.kl,0,y+1.02,1.05,w*.92,.05,.05,'#4c5357');for(let q=0;q<=8;q++)K.hop(B.kl,-w*.46+q*w*.115,y+.16,1.05,.025,.88,.025,'#5b6367','t')}
    if(!xa&&r()<.4)K.hop(B.nhua,w*.36,y+2.3,.25,.75,.5,.3,'#e2e4e2')}
  K.hop(B.nha,0,h,0,w,.9,.18,TR);
  if(r()<.5){const p=K.P(-w*.2,h+1.7,-d*.6),q=K.P(w*.2,h+1.7,-d*.6);B.kl.tru(p,q,.52,.52,'#d5d9dc',10);K.hop(B.kl,0,h,-d*.6,1.2,1.2,.6,'#8b9094')}else K.hop(B.nha,0,h,-d*.62,w*.72,2.3,d*.4,mau);
}
function phoXang(B,A,u,ben){const K=phoKhung(u,ben,1);K.hop(B.nha,0,0,-12,18,4.2,5,'#e9ebec');K.tam(B.chu,0,.4,-9.46,9,2.6,A.tiem[1]);K.hop(B.nhua,0,4.9,-3.5,17,.9,8,'#e9ecee','d');K.hop(B.nhua,0,4.9,.55,17,.3,.1,'#c81f1a');K.tam(B.chu,0,5.02,.62,5,.78*1.6*.8,A.xang);
  for(const a of[-6,6])for(const e of[-1.5,-5.5])K.hop(B.kl,a,0,e,.35,4.9,.35,'#dfe3e6');for(const a of[-3.4,0,3.4]){K.hop(B.nhua,a,.12,-3.5,.62,1.7,.9,'#d8dbdd');K.hop(B.nhua,a,1.2,-3.5,.66,.5,.94,'#c81f1a')}}
function phoTuong(B,u,ben,w){const K=phoKhung(u,ben);K.hop(B.nha,0,0,-.1,w,2.0,.18,'#cfc39f');K.hop(B.nha,0,2.0,-.1,w,.12,.3,'#e8e4d8');for(let a=-w/2;a<=w/2+.01;a+=w/Math.round(w/3.5))K.hop(B.nha,a,0,-.1,.34,2.3,.34,'#ddd6c2')}
function phoTram(B,A,u,ben){const K=phoKhung(u,ben,-3.2);for(const a of[-1.9,1.9])K.hop(B.kl,a,.15,-.5,.09,2.45,.09,'#8a949b');K.hop(B.nhua,0,2.6,-.1,4.4,.1,1.6,'#2d6fae','d');K.hop(B.kl,0,.6,-.45,3.2,.06,.42,'#b9c0c5');for(const a of[-1.4,1.4])K.hop(B.kl,a,.15,-.45,.06,.45,.35,'#8a949b');K.hop(B.nhua,2.7,1.95,.3,.06,.06,.06,'#888');K.hop(B.kl,2.7,.15,.3,.07,2.9,.07,'#b9bfc3');K.tam(B.chu,2.7,2.45,.36,.95,.42,A.bus)}
/* Biển báo cắm trên lề, mặt quay về phía xe đang tới */
function phoBien(B,uv,u,ol,dir,w,h,y0=2.05){const[x,z]=phoP(u,dir*ol),th=phoH(u)+(dir<0?Math.PI:0),f=[-Math.cos(th),-Math.sin(th)],ry=Math.atan2(f[0],f[1]),c=Math.cos(ry),n=Math.sin(ry),P=(a,y,e)=>[x+a*c+e*n,y,z-a*n+e*c];
  for(const a of w>1.2?[-w*.36,w*.36]:[0]){const p=P(a,0,-.04);B.kl.tru([p[0],.1,p[2]],[p[0],y0+h*.92,p[2]],.035,.035,'#b9bfc3',8)}
  B.chu.quad(P(-w/2,y0,.02),P(w/2,y0,.02),P(w/2,y0+h,.02),P(-w/2,y0+h,.02),'#fff',uv);
  if(w>1.2)B.kl.hop(x,y0,z,w,h,.02,'#9aa1a6',ry)}
function phoGach(){const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d'),r=rng(5);for(let j=0;j<4;j++)for(let i=0;i<4;i++){const v=(i+j)%2?[164,152,140]:[149,143,136],k=.93+r()*.12;x.fillStyle=`rgb(${v.map(a=>a*k|0).join()})`;x.fillRect(i*64,j*64,64,64);for(let q=0;q<90;q++){x.fillStyle=r()<.5?'#ffffff1e':'#0000001e';x.fillRect(i*64+r()*62,j*64+r()*62,2,2)}x.strokeStyle='#5d574f';x.lineWidth=2;x.strokeRect(i*64+1,j*64+1,62,62)}
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;return coNang(new T.MeshStandardMaterial({map:t,roughness:.92}))}
function dungPho(){
  const g=new T.Group(),W={key:'pho',g,bong:[],chan:[],cones:null,coneM:[],kNang:[1420,130,8192]},m=vatLieu(),r=rng(412),chu=new TamChu(),L=PHO.DAI,D0=['mat','kl','nhua','kinh','chu','nha','gach'];
  if(!m.nha){m.nha=new T.MeshStandardMaterial({map:V.tex.betong,vertexColors:true,roughness:.86});m.gach=phoGach()}
  W.mep=banDoMep('pho');const A=phoAnh(chu);
  const them=(geo,mat,nhan,thuTu=0)=>{const o=new T.Mesh(geo,mat);o.receiveShadow=nhan;o.renderOrder=thuTu;o.matrixAutoUpdate=false;g.add(o);return o};
  /* Các đoạn dải phân cách giữa hai chỗ mở */
  const e=PHO.MO,doan=[[-L,PHO.QD[0]-e],[PHO.QD[0]+e,PHO.QD[1]-e],[PHO.QD[1]+e,L]],uDoan=([a,b])=>{const p=[a];const mid=[a,b].map((v,i)=>Math.abs(v)<L?(i?b-1.5:a+1.5):v);if(mid[0]!==a)for(let i=1;i<=8;i++)p.push(a+1.5*i/8);const n=Math.ceil((mid[1]-mid[0])/8);for(let i=1;i<=n;i++)p.push(mid[0]+(mid[1]-mid[0])*i/n);if(mid[1]!==b)for(let i=1;i<=8;i++)p.push(mid[1]+1.5*i/8);return p};
  const TR='#eeeee8',V1=[],khuc=150,n=Math.round(2*L/khuc),nhom=[...Array(n)].map(()=>({son:[],duong:[]}));
  const cho=(u,k,p)=>nhom[clamp(Math.floor((u+L)/khuc),0,n-1)][k].push(...p);
  for(let i=0;i<n;i++){const a=-L+i*khuc,b=a+khuc;for(const s0 of[-1,1]){cho(a+1,'duong',phoDai(s0*PHO.GIUA*.4,s0*PHO.BE,a,b,7.5));
    cho(a+1,'son',phoDai(s0*(PHO.BE-.32),s0*(PHO.BE-.17),a,b,7.5));
    for(let u=a;u<b-.01;u+=6)cho(a+1,'son',phoDai(s0*(PHO.V12-.075),s0*(PHO.V12+.075),u,u+2.2));
    for(let u=a;u<b-.01;u+=6)cho(a+1,'son',phoDai(s0*(PHO.V23-.1),s0*(PHO.V23+.1),u,u+3))}
    cho(a+1,'duong',phoDai(-PHO.GIUA*.4,PHO.GIUA*.4,a,b,7.5))}
  for(const[a,b]of doan)for(const s0 of[-1,1]){const N=Math.max(1,Math.ceil((b-a)/7.5));for(let i=0;i<N;i++){const u=a+(b-a)*i/N,v=a+(b-a)*(i+1)/N;cho(u+.1,'son',phoDai(s0*(PHO.GIUA+.2),s0*(PHO.GIUA+.35),u,v))}}
  for(const q of PHO.QD)for(const d of[1,-1])for(const k of[26,70,120]){cho(q,'son',phoHinh(q-d*k,PHO.LAN1,d,MUI_QUAY));cho(q,'son',phoHinh(q-d*k,PHO.LAN2,d,MUI_THANG))}
  for(let u=-900;u<=900;u+=200)for(const d of[1,-1])for(const o of[PHO.LAN1,PHO.LAN2])cho(u,'son',phoHinh(u,o,d,MUI_THANG));
  cho(PHO.XP,'son',phoDai(PHO.V12+.1,PHO.BE-.35,PHO.XP,PHO.XP+.35));
  W.co=matDat('co');
  for(const k of nhom){them(luoiDat([[TR,k.son]],0),m.son,true,1);them(luoiDat([[null,k.duong]],0),m.duong,true,2)}
  /* Mặt đất sau lưng dãy nhà */
  them(luoiDat([[null,[gRect(-1600,-1500,1600,1500)]]],-.06),W.co,true,3);
  /* Từng khúc phố: lề, bó vỉa, nhà, biển, cột */
  const kh=[...Array(n)].map(()=>Object.fromEntries(D0.map(k=>[k,new Khoi()]))),K0=u=>kh[clamp(Math.floor((u+L)/khuc),0,n-1)],co=[];
  const bo=(B,p,q,h)=>{/* p mép ngoài sát mặt đường, q mép trong */for(let i=1;i<p.length;i++){const[a,b]=[p[i-1],p[i]],[c,d]=[q[i-1],q[i]],Y=(v,y)=>[v[0],y,v[1]],t=[B.mat.p.length];
    const dx=b[0]-a[0],dy=b[1]-a[1],ra=(a[0]-c[0])*-dy+(a[1]-c[1])*dx>0;/* mặt đứng quay ra lòng đường */
    if(ra){B.mat.quad(Y(a,0),Y(b,0),Y(b,h),Y(a,h),'#b9b5ab');B.mat.quad(Y(a,h),Y(b,h),Y(d,h),Y(c,h),'#cbc7bd')}else{B.mat.quad(Y(b,0),Y(a,0),Y(a,h),Y(b,h),'#b9b5ab');B.mat.quad(Y(b,h),Y(a,h),Y(c,h),Y(d,h),'#cbc7bd')}}};
  for(let i=0;i<n;i++){const a=-L+i*khuc,B=kh[i],us=[...Array(21)].map((_,j)=>a+khuc*j/20);
    for(const s0 of[-1,1]){bo(B,us.map(u=>phoP(u,s0*PHO.BE)),us.map(u=>phoP(u,s0*(PHO.BE+.26))),.15);
      for(let j=1;j<us.length;j++){const o0=s0*(PHO.BE+.26),o1=s0*(PHO.NHA+.3),y=.15,q=[[us[j-1],o0],[us[j],o0],[us[j],o1],[us[j-1],o1]],P=q.map(([u,o])=>{const v=phoP(u,o);return[v[0],y,v[1]]}),uv=q.map(([u,o])=>[u/1.6,o/1.6]);s0>0?B.gach.quad(P[3],P[2],P[1],P[0],'#fff',[uv[3],uv[2],uv[1],uv[0]]):B.gach.quad(P[0],P[1],P[2],P[3],'#fff',uv)}}}
  for(const q of doan){const us=uDoan(q);for(let i=1;i<us.length;i++){const a=us[i-1],b=us[i],B=K0((a+b)/2),ha=phoGiua(Math.abs(a)===L?a:a+(i===1?1e-4:0)),hb=phoGiua(b-(i===us.length-1?1e-4:0)),tr=h=>Math.max(0,h-.2);
      for(const s0 of[-1,1])bo(B,[phoP(a,s0*ha),phoP(b,s0*hb)],[phoP(a,s0*tr(ha)),phoP(b,s0*tr(hb))],.17);
      if(tr(ha)+tr(hb)>.05)co.push([phoP(a,-tr(ha)),phoP(b,-tr(hb)),phoP(b,tr(hb)),phoP(a,tr(ha))].map(v=>[...v,0]))}}
  for(let i=0;i<co.length;i+=26)them(luoiDat([[null,co.slice(i,i+26)]],.16),W.co,true,3);
  const cay=[],ngoai=[],tint=()=>{const v=.84+r()*.3;return[v*(.94+r()*.12),v,v*(.9+r()*.12)]};PHO.cot=[];PHO.dau=[];
  /* Dãy nhà hai bên; vài chỗ là cây xăng, tường rào có cây */
  const xang=[[-150,1],[330,-1],[-760,-1]];
  for(const ben of[1,-1]){let u=-L+4;while(u<L-6){const X=xang.find(q=>q[1]===ben&&u+9>q[0]-10&&u<q[0]-8);
      if(X){phoXang(K0(X[0]),A,X[0],ben);u=X[0]+11;continue}
      if(r()<.05){const w=16+r()*10;phoTuong(K0(u+w/2),u+w/2,ben,w);for(let q=0;q<4;q++){const p=phoP(u+w*(q+.5)/4,ben*(PHO.NHA+4+r()*7));ngoai.push([...p,7+r()*4,r()<.6?0:1,tint(),0])}u+=w+.4;continue}
      const w=4+r()*1.9,c=u+w/2;phoNha(K0(c),A,r,c,ben,w,Math.abs(c)>800);if(r()<.42&&Math.abs(c)<760)PHO.dau.push([c+(r()-.5)*1.5,ben*(PHO.NHA-1.35-r()*.6),r()<.5?1:-1]);u+=w+(r()<.05?2.5:0)}}
  /* Hàng cây trên lề, cột đèn đôi trên dải phân cách, dây điện */
  for(const ben of[1,-1])for(let u=-L+9;u<L;u+=15.5){if(r()<.06||PHO.QD.some(q=>Math.abs(u-q)<7)||ben>0&&Math.abs(u-PHO.XP)<9)continue;const p=phoP(u+r()*2,ben*(PHO.BE+1.35)),z=6.2+r()*2.2;cay.push([...p,z,r()<.7?0:1,tint(),.12]);PHO.cot.push([...p,.32])}
  for(let u=-L+20;u<L;u+=42){if(phoGiua(u-4)<1.4||phoGiua(u+4)<1.4)continue;const p=phoP(u,0),d=phoD(u),k=1/Math.sqrt(1+d*d),B=K0(u);cotDen(B,p[0],p[1],-d*k,k);cotDen(B,p[0],p[1],d*k,-k)}
  for(let u=-L+6;u<L;u+=5.2)if(phoGiua(u-2)>1.4&&phoGiua(u+2)>1.4&&(u+L-20)%42>2.2)cay.push([...phoP(u+r(),(r()-.5)*.4),1.5+r()*.6,1,tint(),-.12]);
  {const ds=[];for(let u=-L+3;u<L;u+=33)ds.push(phoP(u,-(PHO.NHA-.75)));const B={mat:new Khoi(),kl:new Khoi()},l=dayDien(B,ds,'x');g.add(l);for(let i=0;i<ds.length;i++)PHO.cot.push([...ds[i],.3]);them(B.mat.geo(),m.mat,false);them(B.kl.geo(),m.kl,false)}
  for(const d of[1,-1]){for(const u of[-250,330])phoBien(K0(d*u),A.v60,d*u,PHO.BE+.75,d,.72,.72);for(const q of PHO.QD){phoBien(K0(q-d*100),A.quay,q-d*100,PHO.BE+.75,d,.75,.75);phoBien(K0(q-d*13),A.quay,q+d*(PHO.MO+3),-.0,d,.75,.75,1.7)}}
  phoBien(K0(PHO.XP),A.xp,PHO.XP+1,PHO.BE+2.1,1,2.6,1.22,1.7);
  for(const[u,b]of[[-60,1],[160,-1],[420,1],[-300,-1]])phoTram(K0(u),A,u,b);
  const mc=new T.MeshStandardMaterial({map:chu.tex(),roughness:.62,alphaTest:.5});
  for(const B of kh)for(const k of D0)if(B[k].p.length){const o=them(B[k].geo(),k==='chu'?mc:m[k],k==='mat'||k==='gach');if(k==='nha'||k==='nhua'||k==='kl')W.bong.push(o)}
  /* Cây xa sau dãy nhà, che chân trời */
  for(const ben of[1,-1])for(const[o,b,c]of[[34,15,11],[52,20,17],[80,28,22]])for(let u=-L-60;u<L+60;u+=b)if(r()<.8)ngoai.push([u+(r()-.5)*b,phoY(u)+ben*(o+r()*9),c*(.75+r()*.5),c>15?2:(r()<.5?0:1),tint(),-.2]);
  for(const d of[1,-1])for(let o=-60;o<=60;o+=9)ngoai.push([d*(L+30+r()*20),phoY(d*L)+o,17+r()*6,2,tint(),-.3]);
  W.cayTrong=luoiCay(cay);W.cayNgoai=luoiCay(ngoai);W.cayTrong.renderOrder=4;W.cayNgoai.renderOrder=5;g.add(W.cayTrong,W.cayNgoai);
  veNang(W);dungVung(W);W.xe=dungXeCo(g);
  return W;
}
/* Tải mẫu xe và tiếng máy báo bài, dựng phố, rồi mới vào bài. Chỉ làm một lần. */
async function taiPho(l){
  if(V.dangTai)return;V.dangTai=true;const o=$('tai');$('taiThanh').style.width='30%';$('taiChu').textContent='Đang dựng đường phố và xe cộ...';o.hidden=false;void o.offsetWidth;o.classList.remove('xong');$('menu').hidden=true;
  try{
    await MeshoptSimplifier.ready;const G=new GLTFLoader();PHO.gltf=PHO.gltf||(await G.loadAsync('../vendor/car-sedan-1.glb')).scene;$('taiThanh').style.width='55%';await new Promise(r=>setTimeout(r,40));
    const cu=curMap;useMap('pho');try{V.worlds.pho=V.worlds.pho||dungPho()}finally{useMap(cu)}
    PHO.san=true;$('taiThanh').style.width='85%';loadLesson(l);
    try{datMay(1280,720,.1);const c=[V.r.compileAsync(V.sc,V.cam)];V.r.setRenderTarget(X.guong.giua.rt);c.push(V.r.compileAsync(V.sc,V.cam));V.r.setRenderTarget(null);await Promise.race([Promise.all(c),new Promise(r=>setTimeout(r,9000))])}catch(e){}
    $('taiThanh').style.width='100%';V.dangTai=false;applyPose(l.pose);startExam(l);xeCoDat();
    let con=3;const cho=()=>{if(--con>0)return requestAnimationFrame(cho);o.classList.add('xong');setTimeout(()=>{if(!V.dangTai)o.hidden=true},520)};requestAnimationFrame(cho);
  }catch(e){console.error(e);V.dangTai=false;o.classList.add('xong');o.hidden=true;say('Không tải được đường phố. Kiểm tra mạng rồi thử lại.','bad','taipho')}
}
