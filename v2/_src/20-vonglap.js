/* ---------- Vòng lặp ---------- */
const POS=window.__POS;let lastRo='',lastReco='',lastWheelTxt='',lastSlope='';
function renderUI(t){
  for(const n of['clutch','brake','gas']){
    const v=s[n],P=PED[n];
    P.plate.style.top=`calc(${(v*100).toFixed(1)}% - ${(v*30).toFixed(1)}px)`;
    P.fill.style.height=(v*100).toFixed(1)+'%';
    const tx=Math.round(v*100)+'%';if(P.pv.textContent!==tx){P.pv.textContent=tx;P.track.setAttribute('aria-valuenow',Math.round(v*100))}
  }
  const[kx,ky]=POS[s.gear];$('knob').style.transform=`translate(${kx}px,${ky}px)`;
  if($('knobT').textContent!==s.gear)$('knobT').textContent=s.gear;
  $('btnIgn').classList.toggle('on',s.engine);$('btnIgn').firstChild.textContent=s.engine?'Tắt máy ':s.crank>0?'Đang đề ':'Nổ máy ';
  $('btnHb').classList.toggle('on',s.hb);$('btnHb').firstChild.textContent=s.hb?(NG.dt?'Phanh tay đang kéo':'Đang kéo '):'Phanh tay ';
  $('blinkL').classList.toggle('on',s.blink===-1);$('blinkR').classList.toggle('on',s.blink===1);
  const a=Math.round(Math.abs(s.steer)*100);
  const wt=a<4?'Thẳng':(s.steer>0?'Lái phải ':'Lái trái ')+a+'%';
  if(wt!==lastWheelTxt){$('wheelText').textContent=wt;lastWheelTxt=wt}
  const rpm=s.we*RPM;let r='';{const q=[s.gear,Math.round(kmh(s)),Math.round(rpm/50)*50].join();if(q!==lastRo){lastRo=q;$('roGear').textContent=s.gear;$('roKmh').textContent=Math.round(kmh(s));$('roRpm').textContent=Math.round(rpm/50)*50;$('roBar').style.width=clamp(rpm/7000*100,0,100)+'%'}}
  $('vlIcon').style.transform=`rotate(${(s.steer*540).toFixed(1)}deg)`;
  if(NG.dt){$('vlXoay').style.transform=`rotate(${(s.steer*VL_TAY).toFixed(1)}deg)`;const het=Math.abs(s.steer)>.985;if($('vlHet').hidden===het){$('vlHet').hidden=!het;$('vlTay').classList.toggle('het',het)}$('vlTay').setAttribute('aria-valuenow',Math.round(s.steer*100))}
  if(s.engine&&s.gear!=='N'&&s.gear!=='R'&&s.clutch<.3){if(rpm>3200&&s.gear!=='5')r='↑ Nên lên số';else if(rpm<1050&&+s.gear>1&&kmh(s)>2)r='↓ Nên về số'}
  if(r!==lastReco){$('reco').textContent=r;lastReco=r}
  const sl=slopeX(s.x+Math.cos(s.h)*1.3,s.y+Math.sin(s.h)*1.3);let txt='';
  if(sl){const up=sl*Math.cos(s.h)>0;txt=(up?'▲ Đang lên dốc':'▼ Đang xuống dốc')+' 10%'}
  if(txt!==lastSlope){$('slopeChip').textContent=txt;$('slopeChip').hidden=!txt;lastSlope=txt}
  const co=$('coach');if(coachT&&t>coachT){co.style.opacity=0;coachT=0}
}
function handleEvents(){
  for(const ev of s.ev){
    if(ev==='started'){snd.tone(120,.2,.2,'sawtooth',60)}
    else if(ev.startsWith('stall')){
      stats.stalls++;snd.thud();
      if(lesson&&lesson.exam&&exam&&!exam.over)deduct(5,'Xe bị chết máy');
      const c=ev.split(':')[1];
      say({hb:'Chết máy: phanh tay chưa nhả nên xe không đi được.',brake:'Chết máy: xe gần dừng mà chưa đạp côn.',high:'Chết máy: số quá cao so với tốc độ. Về số thấp hơn.',fast:'Chết máy: nhả côn nhanh quá hoặc thiếu ga.'}[c],'bad');
    }
  }
  s.ev.length=0;
}
const DT=1/240;let last=0;
function frame(t){
  requestAnimationFrame(frame);
  if(last)giuMuot(t-last);
  const dt=paused()?0:Math.min(.05,(t-last)/1000||0);last=t;fdt=dt;
  updatePedals(s,inp,dt);
  const px=s.x,py=s.y,ph=s.h;
  const road=isOnRoad(s.x+Math.cos(s.h)*1.3,s.y+Math.sin(s.h)*1.3);
  /* Chia đều khung hình thành các bước khoảng 1/240 giây. Không để dư sang khung sau, nếu không quãng đường mỗi khung lúc dài lúc ngắn, nhìn thấy giật */
  for(let n=Math.ceil(dt/DT-.05),i=0;i<n;i++)stepCar(s,dt/n,road);
  const b=isBlocked(s);
  if(b){s.x=px;s.y=py;s.h=ph;
    if(lesson&&lesson.exam&&exam&&!exam.over&&Math.abs(s.v)>.3)dq('Xử lý không hợp lý gây tai nạn');
    if(Math.abs(s.v)>.8){snd.thud();say(b==='wall'?'Đụng tường rào. Lùi lại.':b==='tree'?'Đụng cây. Lùi lại.':'Đụng nhà. Lùi lại.','bad','crash')}
    s.v=0}
  if(curMap==='pho')tickXeCo(dt,t);
  tickBody(dt,t);
  if(s.blink&&s.blinkTurn>.75&&Math.abs(s.steer)<.15){s.blink=0}
  if((s.blink||s.hazard)&&Math.floor(t/380)!==Math.floor((t-dt*1000)/380))snd.tick(520);
  $('btnBelt').classList.toggle('on',s.belt);$('btnHaz').classList.toggle('on',s.hazard);
  // cọc
  const co=Math.cos(s.h),si=Math.sin(s.h);
  for(const k of cones){
    const dx=k.x-s.x,dy=k.y-s.y,lx=dx*co+dy*si,ly=-dx*si+dy*co;
    if(lx>-CAR.rear-.2&&lx<CAR.front+.2&&Math.abs(ly)<CAR.width/2+.2&&Math.abs(s.v)>.05){
      k.vx=s.v*co*1.2+(ly>=0?-si:si)*.7;k.vy=s.v*si*1.2+(ly>=0?co:-co)*.7;
      if(!k.hit){k.hit=true;stats.cones++;snd.tone(240,.1,.2,'triangle');say('Đụng cọc!','bad','cone')}
    }
    const damp=Math.pow(.94,dt*60);k.x+=k.vx*dt;k.y+=k.vy*dt;k.vx*=damp;k.vy*=damp;
  }
  // gợi ý khi chạy
  const rpm=s.we*RPM;
  if(s.engine){
    if(rpm>5600&&s.clutch<.5&&s.gear!=='N')say('Máy gào quá. Lên số hoặc nhả ga.','warn','rev');
    if(s.hb&&s.v>1.5)say('Xe đang chạy mà phanh tay còn kéo.','warn','hbmove');
    if(s.gear==='N'&&s.gas>.5&&rpm>3500)say('Đang số N nên ga không làm xe đi.','warn','ngas');
  }
  s.offroad=!road;
  if(!road&&Math.abs(s.v)>1)say('Xe đã ra khỏi đường.','warn','off');
  handleEvents();
  tickLesson(dt);
  snd.update();
  veKhung(t,dt);drawMini(t);renderUI(t);
}
syncOpts();
/* Nút về bản cũ giữ nguyên bài sa hình đang mở qua link */
if(/[?&]bai=(?!duong-truong)/.test(location.search))for(const k of['moV1','taiV1','chamV1'])$(k).href='/v1/'+location.search;
$('moV1').onclick=()=>track('v1_menu',{});
function moBai(){ /* Mở thẳng một bài sa hình từ trang /sa-hinh/<slug>: ?bai=<slug> */
  const DEEP={'xuat-phat':'start','dung-xe-nhuong-nguoi-di-bo':'ped','vet-banh-xe-duong-vong-vuong-goc':'vet','nga-tu-den-tin-hieu':'light','duong-vong-quanh-co':'curve','dung-khoi-hanh-ngang-doc':'hill','ghep-xe-doc':'doc','ghep-xe-ngang':'ngang','duong-sat':'rail','thay-doi-so':'gear','ket-thuc':'finish','tinh-huong-nguy-hiem':'danger'};
  let k=null,q='';try{q=new URLSearchParams(location.search).get('bai')||'';k=DEEP[q]}catch(e){}
  const D={'duong-truong':DUONG,'duong-truong-5km':DUONG_DAI,'duong-truong-xuat-phat':DUONG_LE[0],'duong-truong-tang-so':DUONG_LE[1],'duong-truong-giam-so':DUONG_LE[2],'duong-truong-quay-dau':DUONG_LE[3],'duong-truong-ket-thuc':DUONG_LE[4]}[q];
  if(D){loadLesson(LESSONS[0]);loadLesson(D);track('lesson_deeplink',{lesson_id:D.id});return}
  if(k){loadLesson(EXAM_SINGLES.find(l=>l.id==='exam-'+k));track('lesson_deeplink',{lesson_id:'exam-'+k})}
  else loadLesson(LESSONS[0]);
}

/* Popup chào người mới */
function openWelcome(){$('welcome').hidden=false;$('welcomeStart').focus()}
function closeWelcome(){
  $('welcome').hidden=true;
  try{localStorage.setItem(NG.dt?'sts2-welcome-dt':'sts2-welcome','1')}catch(e){}
}
$('welcomeStart').addEventListener('click',closeWelcome);
$('welcome').addEventListener('click',e=>{if(e.target===$('welcome'))closeWelcome()});


/* ---------- Khởi động ---------- */
async function khoiDong(){
  if(matchMedia('(pointer:coarse) and (max-width:1000px)').matches&&!/[?&]mo=1/.test(location.search)){$('taiO').hidden=$('taiV1').hidden=true;$('taiChu').innerHTML='Bản này làm cho máy tính có bàn phím. Trên điện thoại và máy tính bảng, <a href="/v1/">bản cũ (v1)</a> dễ lái hơn. <a href="?mo=1'+(/[?&]bai=[\w-]+/.exec(location.search)||[''])[0].replace('?','&')+'">Vẫn mở bản này</a>';return}
  const bao=(p,m)=>{$('taiThanh').style.width=Math.round(p*100)+'%';if(m)$('taiChu').textContent=m};
  try{V.r=new T.WebGLRenderer({canvas:$('world'),antialias:true,powerPreference:'high-performance',stencil:false})}catch(e){}
  if(!V.r){$('taiChu').innerHTML='Máy hoặc trình duyệt này không chạy được đồ họa 3D. Anh chị dùng <a href="/v1/">bản cũ (v1)</a> nhé.';$('taiO').hidden=$('taiV1').hidden=true;return}
  try{
    dungCanhChung();const{cab,body}=await taiHinh(p=>bao(p*.86));bao(.9,'Đang dựng sân tập...');await new Promise(r=>setTimeout(r,30));
    try{await document.fonts.load('800 40px "Be Vietnam Pro"','TẬP LÁI');await document.fonts.load('600 40px "Chakra Petch"')}catch(e){}
    doanMay();dungTroi();dungXe(cab,body);datHinh();syncOpts();V.sc.add(X.g);V.ready=true;moBai();bao(.95,'Đang chuẩn bị hình...');
    /* Dựng sẵn hiệu ứng cho màn hình và cho gương, card làm song song nên đỡ phải chờ */
    try{datMay(1280,720,.1);const c=[V.r.compileAsync(V.sc,V.cam)];V.r.setRenderTarget(X.guong.giua.rt);c.push(V.r.compileAsync(V.sc,V.cam));V.r.setRenderTarget(null);await Promise.race([Promise.all(c),new Promise(r=>setTimeout(r,12000))])}catch(e){}
    bao(1);
  }catch(e){console.error(e);$('taiChu').innerHTML='Không tải được hình. Kiểm tra mạng rồi <a href="">tải lại trang</a>, hoặc dùng <a href="/v1/">bản cũ (v1)</a>.';$('taiO').hidden=$('taiV1').hidden=true;return}
  let seen=null;try{seen=localStorage.getItem(NG.dt?'sts2-welcome-dt':'sts2-welcome')}catch(e){}
  /* Vài khung hình đầu máy còn dựng hiệu ứng nên giật: giữ màn chờ tới khi vẽ xong rồi mới mở */
  let con=4;const cho=()=>{if(V.dangTai||--con>0)return requestAnimationFrame(cho);$('tai').classList.add('xong');setTimeout(()=>{$('tai').hidden=true;if(!seen)openWelcome()},520)};
  requestAnimationFrame(t=>{frame(t);requestAnimationFrame(cho)});
}
window.__v2={s,inp,opt,look,V,X,U,EYE,load:id=>loadLesson([...LESSONS,FREE,EXAM_FULL,...EXAM_SINGLES,DUONG,DUONG_DAI,...DUONG_LE].find(l=>l.id===id)),XC,PHO,get exam(){return exam},get lesson(){return lesson},shift,syncOpts,frame,GUONG,datGuong,ST};
khoiDong();
