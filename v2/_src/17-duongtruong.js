/* ---------- Thi đường trường: máy trên xe báo bài, chấm điểm ----------
   Bốn bài xuất phát, tăng số, giảm số, kết thúc và điểm trừ: Thông tư 12/2025/TT-BCA (quãng đường từ 2 km, đạt từ 80 điểm).
   Quay đầu lấy cách chấm của bài 6 trong Thông tư 108/2026/TT-BCA, áp dụng từ 1/3/2027. */
const TOC_DO_PHO=60,NOI_DAI={chuanbi:3.1,xuatphat:1.3,tang:3,giam:2.8,quay:3.3,ket:5.2,ketle:3.5,xong:.9,tru2:1.3,tru5:1,tru10:.8,dat:3.2,truot:2.8};
const DUONG_NOTE='Đường trường: 4 bài xuất phát, tăng số, giảm số, kết thúc và điểm trừ theo Thông tư 12/2025/TT-BCA, quãng đường từ 2 km. Quay đầu chấm theo bài 6 của Thông tư 108/2026/TT-BCA; từ 1/3/2027 phần thi này đổi thành 12 bài, đi từ 5 km.';
const poPho=(u,ol,dir,o={})=>{const[x,y]=phoP(u,dir*ol);return{x,y,h:phoH(u)+(dir<0?Math.PI:0),engine:true,gear:'N',hb:false,...o}};
const BAI_DUONG={
  start:{ten:'Xuất phát',keys:['belt','bl','clutch','hb'],hl:['belt','blinkL'],chu:'Thắt dây an toàn, chờ loa báo. Có lệnh thì bật xi nhan trái, nhìn gương, nhả phanh tay và qua vạch trong 30 giây. Qua vạch khoảng 15 m phải lên tới số 3.'},
  tang:{ten:'Tăng số, tăng tốc độ',keys:['gas','clutch'],hl:['shifter','gas'],chu:'Trong 100 m phải lên thêm một số và nhanh thêm ít nhất 5 km/h.'},
  giam:{ten:'Giảm số, giảm tốc độ',keys:['brake','clutch'],hl:['shifter','brake'],chu:'Trong 100 m phải về một số và chậm lại ít nhất 5 km/h.'},
  quay:{ten:'Quay đầu',keys:['bl','brake','steer','look'],hl:['blinkL','brake'],chu:'Bật xi nhan trái, vào làn sát dải phân cách. Về số thấp, tới chỗ mở thì nhường xe ngược chiều rồi mới đánh hết lái trái.'},
  ket:{ten:'Kết thúc',keys:['br','brake','hb'],hl:['blinkR','brake'],chu:'Bật xi nhan phải, nhìn gương phải rồi tấp vào lề. Dừng hẳn, về số N, kéo phanh tay.'},
};
const DUONG={id:'duong',name:'Thi đường trường 2 km',sub:'Xuất phát, tăng số, giảm số, quay đầu, kết thúc. Loa báo bài, 100 điểm, đạt từ 80',exam:true,duong:true,km:2,ids:[],steps:[],pose:poPho(PHO.XP-8.5,10.1,1,{hb:true})};
const DUONG_DAI={...DUONG,id:'duong-5km',name:'Chạy đường trường 5 km',sub:'Đi dài hơn, nhiều lượt quay đầu và tăng giảm số'};DUONG_DAI.km=5;
const DUONG_LE=[['start',DUONG.pose],['tang',poPho(-380,PHO.LAN2,1)],['giam',poPho(-380,PHO.LAN2,1)],['quay',poPho(360,PHO.LAN1,1)],['ket',poPho(-200,PHO.LAN2,1)]].map(([k,pose])=>({id:'duong-'+k,name:BAI_DUONG[k].ten,sub:'Luyện riêng, chấm điểm như thi thật',exam:true,duong:true,le:k,ids:[],steps:[],pose}));
/* ---- Tiếng loa trên xe ---- */
const LOA={b:null,het:0,ds:[],tai(){if(this.b||!snd.ac)return;this.b={};for(const k in NOI_DAI)fetch(`/v2/assets/noi/${k}.mp3`).then(r=>r.ok?r.arrayBuffer():null).then(a=>a&&snd.ac.decodeAudioData(a)).then(x=>{if(x)this.b[k]=x}).catch(()=>{})},
  im(){for(const q of this.ds)try{q.stop()}catch(e){}this.ds=[];this.het=0},
  noi(k){this.tai();const a=snd.ac;if(!a||!opt.sound||!this.b[k]||a.state!=='running')return;const t=Math.max(a.currentTime+.05,this.het+.12);if(t-a.currentTime>5&&k.startsWith('tru'))return;
    const q=a.createBufferSource(),g=a.createGain();q.buffer=this.b[k];g.gain.value=.95;q.connect(g);g.connect(a.destination);q.start(t);this.het=t+this.b[k].duration;this.ds.push(q);q.onended=()=>{this.ds=this.ds.filter(x=>x!==q)}}};
function khoiDuong(){
  LOA.im();LOA.tai();Object.assign(exam,{duong:true,dist:0,dir:1,b:null,xongB:{},ke:55,nhan:{'-1':-9,'1':-9},lan:0,tVaoLan:-9,tSo:-9,so:s.gear,tGat:-9,tGear:0,tNhanh:0,tLan3:0,tDung:0,tLug:0,tTruot:0,tGiat:-9,san:0});
  if(!exam.l.le||exam.l.le==='start')moBaiDuong('start');
}
function moBaiDuong(k){
  const E=exam,v=kmh(s),g=+s.gear||0;E.b={k,t:0,d0:E.dist,g0:g,v0:v};
  if(k==='tang')E.b.dich=`Đang số ${g}, ${Math.round(v)} km/h. Trong 100 m: lên số ${g+1} và đạt từ ${Math.ceil(v+5)} km/h.`;
  if(k==='giam')E.b.dich=`Đang số ${g}, ${Math.round(v)} km/h. Trong 100 m: về số ${g-1} và xuống còn ${Math.floor(v-5)} km/h.`;
  if(k==='quay'){E.b.q=PHO.QD.find(q=>(q-E.u)*E.dir>0&&(q-E.u)*E.dir<200);const[x,y]=phoP(E.b.q,0);lesson.zone={x,y,w:PHO.MO*2-3,h:2.6}}
  if(k!=='start'){LOA.noi(k==='ket'&&E.l.le?'ketle':k);snd.tone(740,.12,.12);say('Loa báo: bài '+BAI_DUONG[k].ten.toLowerCase(),'','bao'+k+(E.dist|0))}
  renderExam();
}
function xongBaiDuong(tot){
  const E=exam,k=E.b.k;if(E.over)return;E.xongB[k]=(E.xongB[k]||0)+1;E.b=null;E.ke=E.dist+70+Math.random()*110;lesson.zone=null;XC.nhuong=null;
  if(tot!==false)say('Hoàn thành bài '+BAI_DUONG[k].ten.toLowerCase()+'.','good','xb'+k+(E.dist|0));
  if(E.l.le||k==='ket'){endExam();return}LOA.noi('xong');renderExam();
}
function tickDuong(dt){
  const E=exam,v=kmh(s),rpm=s.we*RPM,[u,o]=phoUO(s.x+Math.cos(s.h)*1.35,s.y+Math.sin(s.h)*1.35),th=phoH(u),[fu]=phoUO(...frontPt()),ol=o*E.dir,B=E.b,thuan=Math.cos(s.h-th)*E.dir;
  E.u=u;E.ol=ol;E.dt=dt;if(s.v>0)E.dist+=s.v*dt;if(s.blink)E.nhan[s.blink]=E.t;if(s.gear!==E.so){E.so=s.gear;E.tSo=E.t}
  /* ---- Lỗi chung ---- */
  if(s.engine&&rpm>RPM_MAX&&!E.rpmHigh){E.rpmHigh=true;deduct(5,'Tốc độ động cơ quá 4000 vòng/phút')}else if(rpm<RPM_MAX-200)E.rpmHigh=false;
  if(+s.gear>=3&&v<20&&v>1.5&&s.engine){E.tGear+=dt;if(E.tGear>=3){E.tGear-=3;deduct(2,`Để số ${s.gear} khi xe chạy dưới 20 km/h`)}}else E.tGear=0;
  E.tLug=s.engine&&s.gear!=='N'&&rpm<610&&clutchEngage(s.clutch)>.5&&v>1?E.tLug+dt:0;E.tTruot=s.skid&&v>.5?E.tTruot+dt:0;
  if((E.tLug>.45||E.tTruot>.22)&&E.t-E.tGiat>6){E.tGiat=E.t;deduct(5,'Xe bị rung giật mạnh')}
  if(v>TOC_DO_PHO+1){E.tNhanh+=dt;if(E.tNhanh>1.5&&!E.nhanh){E.nhanh=true;deduct(10,`Chạy quá ${TOC_DO_PHO} km/h`)}}else{E.tNhanh=0;if(v<TOC_DO_PHO-2)E.nhanh=false}
  if(E.over)return;
  let out=-9;for(const[x,y]of examWheels()){const g=phoGap(x,y);if(g>out)out=g}
  E.cachLe=-Math.max(...examWheels().filter((_,i)=>i%2===0).map(([x,y])=>Math.abs(phoUO(x,y)[1])-PHO.BE));
  if(out>.25){dq(Math.abs(o)<4?'Lái xe lên dải phân cách':'Lái xe lên vỉa hè');return}
  const quay=B&&B.k==='quay',cat=quay&&B.cat;
  if(!quay&&ol<.6){dq('Đi vào phần đường ngược chiều');return}
  if(!quay&&thuan<-.3&&v>2){dq('Đi ngược chiều');return}
  /* Chuyển làn phải có xi nhan */
  const L0=E.lan,M=.35,lan=!L0?(ol<PHO.V12?1:ol<PHO.V23?2:3):L0===1?(ol>PHO.V23+M?3:ol>PHO.V12+M?2:1):L0===2?(ol<PHO.V12-M?1:ol>PHO.V23+M?3:2):(ol<PHO.V12-M?1:ol<PHO.V23-M?2:3);
  if(!cat&&lan!==L0){E.lan=lan;if(L0){E.tVaoLan=E.t;const sd=lan>L0?1:-1;if(E.t-E.nhan[sd]>3){if(E.t-E.tSo<.9)dq('Khi vào số, xe choạng lái qua làn khác');else if(!(B&&B.k==='ket'&&B.loi))deduct(10,'Chuyển làn không bật xi nhan')}}if(E.over)return}
  if(E.lan===3&&!(B&&(B.k==='start'||B.k==='ket'))&&E.dist>60){E.tLan3+=dt;if(E.tLan3>2)say('Đây là làn xe máy. Bật xi nhan trái, nhìn gương rồi về làn ô tô.','warn','lan3');if(E.tLan3>8){E.tLan3=-12;deduct(10,'Chạy trong làn xe máy')}}else if(E.tLan3>0)E.tLan3=0;
  if(XC.gat&&E.t-E.tGat>8&&(cat||E.t-E.tVaoLan<3.5||B&&B.k==='start'&&B.qua)){E.tGat=E.t;snd.tone(392,.5,.22,'square');snd.tone(494,.5,.18,'square');deduct(10,'Không nhường đường, xe khác phải phanh gấp')}
  E.tNhan=s.blink&&!s.hazard&&!B&&v>12?(E.tNhan||0)+dt:0;if(E.tNhan>7){E.tNhan=-8;say('Đã qua làn rồi, nhớ tắt xi nhan.','warn','tatxn')}
  if(v<1&&!B){E.tDung+=dt;if(E.tDung>25){E.tDung=0;deduct(10,'Dừng xe giữa đường, cản trở giao thông')}}else E.tDung=0;
  if(E.over)return;
  if(B){B.t+=dt;setHLcached(hlDuong(B));TICK_DUONG[B.k](B,{dt,v,u,fu,ol,thuan})}else{setHLcached([]);henBai(v,u)}
}
const hlDuong=B=>B.k==='start'?[...(s.belt?[]:['belt']),...(B.lenh&&s.blink!==-1&&!B.qua?['blinkL']:[]),...(B.lenh&&s.hb?['hb']:[]),...(B.qua?['shifter']:[])]:B.k==='quay'?(s.blink===-1||B.cat?['wheel']:['blinkL']):B.k==='ket'?(B.dung?[...(s.gear!=='N'?['shifter']:[]),...(s.hb?[]:['hb'])]:s.blink===1?['wheel','brake']:['blinkR']):BAI_DUONG[B.k].hl;
/* Chọn lúc báo bài kế tiếp */
function henBai(v,u){
  const E=exam,g=+s.gear||0,le=E.l.le,kq=Math.min(...PHO.QD.map(q=>{const k=(q-u)*E.dir;return k>0?k:9e3}));
  if(le){const ok=le==='quay'?kq<155:le==='tang'?g>=1&&g<5&&v>13:le==='giam'?g>=3&&v>=28:v>20&&E.dist>60;E.san=ok?E.san+E.dt:0;if(le==='quay'?ok:E.san>.5)moBaiDuong(le);return}
  const T=E.xongB.tang||0,G=E.xongB.giam||0,du=E.dist>=E.l.km*1000;
  if(du&&((T&&G)||E.dist>E.l.km*1000+350)){moBaiDuong('ket');return}
  if(kq<155&&kq>35){moBaiDuong('quay');return}
  if(E.dist<E.ke||v<13||kq<295||s.clutch>.5)return;
  /* Phía trước có xe sát quá thì chờ, để người học đủ chỗ tăng tốc */
  if(XC.p&&XC.ds.some(x=>x.d===E.dir&&Math.abs(x.l+x.lt-E.ol)<1.6&&(x.u-u)*E.dir>0&&(x.u-u)*E.dir<(x.v*3.6>v+7?20:55)))return;
  const len=g>=1&&g<5&&v<51,xuong=g>=3&&v>=22,k=len&&(!xuong||T<=G)?'tang':xuong?'giam':null;if(k)moBaiDuong(k);
}
const TICK_DUONG={
  start(b,{dt,v,fu}){
    const E=exam;if(!b.noi&&b.t>.5){b.noi=1;LOA.noi('chuanbi')}
    if(!b.lenh&&b.t>(s.belt?4.2:7)){b.lenh=true;b.tl=0;LOA.noi('xuatphat');snd.done();say('Có lệnh xuất phát!','good','lenh');renderExam()}
    if(s.hb&&v>2&&!b.hb){b.hb=true;deduct(5,'Xuất phát: chưa nhả hết phanh tay')}
    if(!b.qua){
      if(b.lenh){b.tl+=dt;if(b.tl>30){dq('Xuất phát: quá 30 giây chưa qua vạch');return}}
      if(fu>=PHO.XP){if(!b.lenh){dq('Xuất phát khi chưa có lệnh');return}b.qua=true;b.d1=E.dist;if(!s.belt)deduct(5,'Xuất phát: không thắt dây an toàn');if(E.t-E.nhan[-1]>1.5)deduct(5,'Xuất phát: không bật xi nhan trái')}
      return}
    if(+s.gear>=3)b.so3=true;
    if(E.dist-b.d1>=15){if(!b.so3)deduct(5,'Xuất phát: qua vạch 15 m chưa lên tới số 3');xongBaiDuong(b.so3)}
  },
  tang(b,{v}){if(+s.gear>b.g0&&v>=b.v0+5&&s.clutch<.5){xongBaiDuong();return}
    if(exam.dist-b.d0>=100){deduct(5,+s.gear>b.g0?'Tăng số: trong 100 m chưa nhanh thêm 5 km/h':'Tăng số: trong 100 m chưa lên được số');xongBaiDuong(false)}},
  giam(b,{v}){if(+s.gear&&+s.gear<b.g0&&v<=b.v0-5&&s.clutch<.5){xongBaiDuong();return}
    if(exam.dist-b.d0>=100){deduct(5,+s.gear&&+s.gear<b.g0?'Giảm số: trong 100 m chưa chậm lại 5 km/h':'Giảm số: trong 100 m chưa về được số');xongBaiDuong(false)}},
  quay(b,{dt,v,u,ol,thuan}){
    const E=exam,k=(b.q-u)*E.dir,C=carCorners(s).map(([x,y])=>phoUO(x,y)[1]*E.dir);
    if(!b.lanTruoc&&k<PHO.MO+5){b.lanTruoc=E.lan;if(E.lan!==1)deduct(10,'Quay đầu: chưa vào làn sát dải phân cách')}
    if(!b.cat){
      if(k<PHO.MO+4&&Math.min(...C)<1.25){b.cat=true;if(E.t-E.nhan[-1]>2.5)deduct(10,'Quay đầu: không bật xi nhan trái');if(v>20)deduct(5,'Quay đầu: chưa giảm tốc độ đến mức an toàn')}
      else if(k<-(PHO.MO+12)){dq('Không thực hiện theo hiệu lệnh quay đầu');return}
    }
    b.cho=v<1.2&&k<PHO.MO+9?(b.cho||0)+dt:b.cho||0;if(b.cho>(b.cat?3:6))XC.nhuong={u:b.q,d:-E.dir};
    if(b.cat&&thuan<-.93&&Math.max(...C)<-PHO.GIUA+.1){b.xg=(b.xg||0)+dt;if(b.xg>.7){E.dir*=-1;const l=-ol;E.lan=l<PHO.V12?1:l<PHO.V23+.2?2:3;if(E.lan===3)deduct(10,'Quay đầu: ra khỏi chỗ quay lại đi vào làn xe máy');E.tVaoLan=E.t-2;xongBaiDuong()}}else b.xg=0;
    if(b.cat&&thuan>.9&&ol<0&&k<-(PHO.MO+4))dq('Đi vào phần đường ngược chiều');
  },
  ket(b,{dt,v,ol}){
    const E=exam,noi=NOI_DAI[E.l.le?'ketle':'ket']+.4;if(s.blink===1)b.sig=true;
    if(b.t>noi&&b.moc===undefined)b.moc=E.dist;
    if(b.moc!==undefined&&E.dist-b.moc>5&&!b.sig&&!b.loi){b.loi=true;deduct(5,'Kết thúc: không bật xi nhan phải')}
    if(E.dist-b.d0>300){dq('Không thực hiện theo hiệu lệnh kết thúc');return}
    if(v<.15&&ol>PHO.V23-.1){b.td=(b.td||0)+dt;if(b.td>.5&&!b.dung){b.dung=true;b.cach=E.cachLe;renderExam()}
      if(b.dung&&(s.gear==='N'&&s.hb&&b.td>1.2||b.td>9)){
        if(b.cach>.27)deduct(10,`Kết thúc: dừng cách lề ${fmtM(b.cach)}, luật chỉ cho tối đa 0,25 m`);
        if(s.gear!=='N')deduct(5,'Kết thúc: dừng xe chưa về số N');if(!s.hb)deduct(5,'Kết thúc: dừng xe chưa kéo phanh tay');xongBaiDuong()}
    }else if(v>.5){b.td=0;if(b.dung){b.dung=false;renderExam()}}
  },
};
const km2=m=>(m/1000).toFixed(2).replace('.',',');
function hudDuong(){
  const E=exam,B=E.b,p=[`<b class="${E.score<85?'low':''}">${E.score}</b><span>/100 điểm</span>`];
  if(!E.l.le)p.push(`<i>Đã đi ${km2(E.dist)} / ${E.l.km},00 km</i>`);
  if(B&&!E.over){const con=B.k==='start'?B.qua?15-(E.dist-B.d1):null:B.k==='tang'||B.k==='giam'?100-(E.dist-B.d0):B.k==='quay'&&!B.cat?(B.q-E.u)*E.dir-PHO.MO:null;
    if(B.k==='start'&&B.lenh&&!B.qua)p.push(`<i>Còn ${Math.max(0,Math.ceil(30-B.tl))} giây để qua vạch</i>`);
    if(con!==null&&con>0)p.push(`<i>${B.k==='quay'?'Chỗ mở còn':'Còn'} ${Math.ceil(con)} m</i>`);
    if(B.k==='ket'&&E.ol>PHO.V12)p.push(`<i>Bánh phải cách lề ${fmtM(Math.max(0,E.cachLe))}</i>`)}
  $('examHud').innerHTML=p.join('');
}
function veDuong(){
  const E=exam,B=E.b,nd=$('need');nd.hidden=true;
  if(!B){$('stepNo').textContent=E.l.le?'LUYỆN TỪNG BÀI':'ĐANG ĐI TỚI BÀI SAU';$('stepText').textContent=E.l.le?BAI_DUONG[E.l.le].ten:'Đi tiếp, chờ loa báo bài';
    $('stepWhy').textContent={tang:'Vào số 1, đi rồi lên số 2. Xe chạy đều trên 13 km/h thì loa báo bài.',giam:'Chạy lên số 3, khoảng 30 km/h thì loa báo bài.',quay:'Đi ở làn sát dải phân cách. Gần chỗ mở thì loa báo bài.',ket:'Chạy trên 20 km/h, đi vài chục mét thì loa báo kết thúc.'}[E.l.le]||`Đi làn ô tô, không quá ${TOC_DO_PHO} km/h. Muốn chuyển làn phải bật xi nhan và nhìn gương.`;
    $('stepKeys').innerHTML=chipsHtml(['clutch','gas','brake','steer','bl','br']);return}
  const D=BAI_DUONG[B.k];$('stepNo').textContent=(E.l.le?'LUYỆN TỪNG BÀI':'LOA BÁO BÀI')+(B.k==='start'&&!B.lenh?' · CHỜ LỆNH':'');$('stepText').textContent=D.ten;
  $('stepWhy').textContent=B.k==='ket'&&B.dung?'Đã dừng. Về số N rồi kéo phanh tay.':B.dich||D.chu;$('stepKeys').innerHTML=chipsHtml(D.keys);
}
/* ---- Đường phố trên bản đồ nhỏ ---- */
function veNenPho(c){
  if(!PHO.p2){const mk=ds=>{const P=new Path2D();for(const p of ds){p.forEach((q,i)=>i?P.lineTo(q[0],q[1]):P.moveTo(q[0],q[1]));P.closePath()}return P},L=PHO.DAI,g=[],w=[],y=[];
    for(let u=-L;u<L;u+=3){const a=phoGiua(u),b=phoGiua(u+3);if(a+b>.2)g.push([phoP(u,-a),phoP(u+3,-b),phoP(u+3,b),phoP(u,a)])}
    for(const k of[1,-1])for(let u=-L;u<L;u+=6){w.push(...phoDai(k*(PHO.V12-.09),k*(PHO.V12+.09),u,u+2.4),...phoDai(k*(PHO.V23-.1),k*(PHO.V23+.1),u,u+3.4))}
    PHO.p2=[['#a79f92',mk([...phoDai(-PHO.NHA,-PHO.BE,-L,L),...phoDai(PHO.BE,PHO.NHA,-L,L)])],['road',mk(phoDai(-PHO.BE,PHO.BE,-L,L))],['#5f8a4c',mk(g)],['#e9e9e2',mk(w)]]}
  c.fillStyle='#8a7f72';c.fillRect(-WALL.x,-WALL.y,WALL.x*2,WALL.y*2);for(const[k,P]of PHO.p2){c.fillStyle=k==='road'?PAT.road:k;c.fill(P)}
  for(const x of XC.ds){if(Math.abs(x.u-s.x)>70)continue;const[a,b]=phoP(x.u,x.d*(x.l+x.lt));c.save();c.translate(a,b);c.rotate(phoH(x.u)+(x.d<0?Math.PI:0));c.fillStyle=x.k==='may'?'#ffd27a':'#cfe0ee';rr(c,-x.L/2,-x.W/2,x.L,x.W,.3);c.fill();c.fillStyle='#22303a';c.fillRect(x.L*.1,-x.W*.4,x.L*.14,x.W*.8);c.restore()}
}
