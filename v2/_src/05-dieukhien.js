const GEARKEY={Digit1:'1',Digit2:'2',Digit3:'3',Digit4:'4',Digit5:'5',Numpad1:'1',Numpad2:'2',Numpad3:'3',Numpad4:'4',Numpad5:'5',KeyR:'R',KeyN:'N',Digit0:'N',Numpad0:'N'};
addEventListener('keydown',e=>{
  if(e.ctrlKey||e.metaKey||e.altKey)return;
  const c=e.code;
  if(!$('welcome').hidden){if(c==='Escape')closeWelcome();return}
  if(c==='Escape'){$('menu').hidden=true;dongBang(true);return}
  if(paused())return;
  if(['Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(c))e.preventDefault();
  snd.init();
  switch(c){
    case'KeyI':case'ArrowUp':inp.gasKey=true;break;
    case'KeyK':case'ArrowDown':inp.brakeKey=true;break;
    case'KeyJ':case'ArrowLeft':inp.left=true;break;
    case'KeyL':case'ArrowRight':inp.right=true;break;
    case'Space':inp.clutchKey=true;break;
    case'KeyX':inp.biteKey=true;break;
    case'KeyS':inp.holdKey=true;break;
    case'KeyB':look.back=true;break;
    case'KeyZ':look.side=-1;break;
    case'KeyC':look.side=1;break;
  }
  if(e.repeat)return;
  if(c==='KeyV')toggleView();if(c==='KeyM')toggleMini();if(c==='KeyU')toggleHud();
  if(GEARKEY[c])shift(GEARKEY[c]);
  if(c==='KeyT')toggleBelt();if(c==='KeyG')toggleHazard();
  if(c==='KeyF')ignition();if(c==='KeyH')toggleHb();if(c==='KeyQ')toggleBlink(-1);if(c==='KeyE')toggleBlink(1);
});
addEventListener('keyup',e=>{
  const c=e.code;if(c==='Space')e.preventDefault();
  switch(c){
    case'KeyI':case'ArrowUp':inp.gasKey=false;break;
    case'KeyK':case'ArrowDown':inp.brakeKey=false;break;
    case'KeyJ':case'ArrowLeft':inp.left=false;break;
    case'KeyL':case'ArrowRight':inp.right=false;break;
    case'Space':inp.clutchKey=false;break;
    case'KeyX':inp.biteKey=false;break;
    case'KeyS':inp.holdKey=false;break;
    case'KeyB':look.back=false;break;
    case'KeyZ':if(look.side<0)look.side=0;break;
    case'KeyC':if(look.side>0)look.side=0;break;
  }
});
addEventListener('blur',()=>{look.back=false;look.side=0;Object.assign(inp,{gasKey:false,brakeKey:false,clutchKey:false,biteKey:false,holdKey:false,left:false,right:false})});

/* Nút điều khiển ăn ngay khi chạm. Trình duyệt không tạo sự kiện click khi đang có ngón khác giữ
   trên màn hình, mà người lái luôn phải giữ côn trong lúc vào số hoặc nhả phanh tay. */
/* Xe tạm dừng khi đang mở danh sách bài hoặc popup "Cách dùng"; lúc đó nút và phím điều khiển cũng không ăn */
function paused(){return!V.ready||!$('menu').hidden||!$('welcome').hidden||!!bangMo||!!window.gopYMo}
function press(el,fn){
  el.addEventListener('pointerdown',e=>{if(e.button||paused())return;snd.init();fn()});
  el.addEventListener('click',e=>{if(e.detail===0&&!paused()){snd.init();fn()}if(el.blur)el.blur()});
}
/* ---- Điện thoại nằm ngang ----
   NG (đặt ở đầu index.html) cho biết trang đang chạy kiểu điện thoại và có đang xoay 90 độ không. Khi xoay, tọa độ chạm và khung của các nút
   phải đổi về hệ tọa độ của trang: diem() cho điểm chạm, hop() cho khung của một phần tử. */
const NG=window.NG||{dt:false,xoay:false};
const diem=e=>NG.xoay?{x:e.clientY,y:innerWidth-e.clientX}:{x:e.clientX,y:e.clientY};
function hop(el){const r=el.getBoundingClientRect();return NG.xoay?{left:r.top,right:r.bottom,top:innerWidth-r.right,bottom:innerWidth-r.left,width:r.height,height:r.width}:r}
/* Hai ngón cái phải làm hết việc: côn (và ga, nếu bật) đứng yên ở chỗ vừa thả tay để ngón đó còn vào số hoặc đạp phanh */
const GIU={clutch:true,gas:false};
document.querySelectorAll('[data-giu]').forEach(b=>press(b,()=>{const k=b.dataset.giu;GIU[k]=!GIU[k];b.setAttribute('aria-pressed',GIU[k]);if(!GIU[k])inp[k+'Ptr']=null;track('pedal_hold',{pedal:k,on:GIU[k]})}));
const PED={};
document.querySelectorAll('.pedal').forEach(p=>{
  const name=p.dataset.p,track=p.querySelector('.track'),key=name+'Ptr';
  PED[name]={plate:p.querySelector('.plate'),fill:p.querySelector('.fill'),pv:p.querySelector('.pv'),track};
  /* lech: bàn đạp đang đứng yên mà chạm vào thì đi tiếp từ chỗ đó, không nhảy theo ngón tay; chạm thấp hơn hẳn thì coi như đạp thêm */
  let tay=false,lech=0;
  const val=e=>{const r=hop(track);return(diem(e).y-r.top-15)/(r.height-30)};
  track.addEventListener('pointerdown',e=>{if(NG.dt&&paused())return;snd.init();track.setPointerCapture(e.pointerId);const v=val(e),c=inp[key];lech=NG.dt&&c!=null&&v<c+22/(hop(track).height-30)?c-clamp(v,0,1):0;tay=true;inp[key]=clamp(v+lech,0,1);e.preventDefault()});
  track.addEventListener('pointermove',e=>{if(tay&&inp[key]!=null)inp[key]=clamp(val(e)+lech,0,1)});
  const up=()=>{tay=false;if(!(NG.dt&&GIU[name]&&inp[key]>.04))inp[key]=null};track.addEventListener('pointerup',up);track.addEventListener('pointercancel',up);
});
{ /* Cần số */
  const POS={'1':[25,25],'3':[60,25],'5':[95,25],'N':[60,75],'2':[25,125],'4':[60,125],'R':[95,125]};
  const g=$('slots');
  for(const k in POS){
    const[x,y]=POS[k];const el=document.createElementNS('http://www.w3.org/2000/svg','g');
    el.setAttribute('class','slot');el.setAttribute('role','button');el.setAttribute('tabindex','0');el.setAttribute('aria-label',k==='N'?'Số mo':k==='R'?'Số lùi':'Số '+k);
    el.innerHTML=`<rect class="hit" x="${x-17.5}" y="${y-25}" width="35" height="50"></rect><circle cx="${x}" cy="${y}" r="16"></circle><text x="${x}" y="${y}">${k}</text>`;
    press(el,()=>shift(k));
    el.addEventListener('keydown',e=>{if(e.key==='Enter'){shift(k)}});
    g.appendChild(el);
  }
  window.__POS=POS;
  if(NG.dt)$('gate').setAttribute('viewBox','6 6 108 138');
}
/* Vô lăng cho ngón cái: xoay 300 độ là hết lái, ít hơn vô lăng thật để khỏi phải nhấc tay nhiều lần */
const VL_TAY=300;
{const w=$('vlTay');let id=null,a0=0;
  const goc=e=>{const r=hop(w),p=diem(e);return Math.atan2(p.y-r.top-r.height/2,p.x-r.left-r.width/2)};
  w.addEventListener('pointerdown',e=>{if(id!=null||paused())return;snd.init();w.setPointerCapture(e.pointerId);id=e.pointerId;a0=goc(e);inp.wheelPtr=true;e.preventDefault()});
  w.addEventListener('pointermove',e=>{if(e.pointerId!==id)return;const a=goc(e);let d=a-a0;if(d>Math.PI)d-=2*Math.PI;if(d<-Math.PI)d+=2*Math.PI;a0=a;s.steer=clamp(s.steer+d*180/Math.PI/VL_TAY,-1,1)});
  const tha=e=>{if(e.pointerId!==id)return;id=null;inp.wheelPtr=false};w.addEventListener('pointerup',tha);w.addEventListener('pointercancel',tha);
}
press($('gocNhin'),()=>toggleView());
$('lesson').addEventListener('pointerdown',e=>{if(NG.dt&&!e.target.closest('button'))$('lesson').classList.toggle('het')});
press($('btnIgn'),ignition);
press($('btnHb'),toggleHb);
press($('blinkL'),()=>toggleBlink(-1));
press($('blinkR'),()=>toggleBlink(1));
press($('btnBelt'),toggleBelt);
press($('btnHaz'),toggleHazard);
$('btnRestart').onclick=e=>{loadLesson(lesson);e.currentTarget.blur()};
$('btnMin').onclick=e=>{const m=$('lesson').classList.toggle('min');e.currentTarget.textContent=m?'Mở rộng':'Thu gọn';e.currentTarget.setAttribute('aria-pressed',m);e.currentTarget.blur()};
function openMenu(){
  const list=$('menuList');list.innerHTML='';
  const add=(l,no)=>{
    const b=document.createElement('button');const d=doneSet.has(l.id);
    b.className='mitem'+(d?' done':'');
    b.innerHTML=`<span class="tick">${d?'✓':no}</span><span><b>${l.name}</b><small>${l.sub}</small></span>`;
    b.onclick=()=>loadLesson(l);list.appendChild(b);
  };
  const head=t=>{const h=document.createElement('div');h.className='mhead';h.textContent=t;list.appendChild(h)};
  LESSONS.forEach((l,i)=>add(l,i+1));add(FREE,'');
  head('Thi sa hình hạng B');add(EXAM_FULL,'');
  head('Luyện từng bài thi');EXAM_SINGLES.forEach(l=>add(l,ST[l.ids[0]].no||'!'));
  head('Thi đường trường');add(DUONG,'');add(DUONG_DAI,'');DUONG_LE.forEach((l,i)=>add(l,i+1));
  const note=document.createElement('p');note.className='mnote';note.textContent=EXAM_NOTE+' '+DUONG_NOTE;list.appendChild(note);
  $('menu').hidden=false;
}
$('lessonName').onclick=$('btnMenu').onclick=openMenu;
$('menuClose').onclick=()=>{$('menu').hidden=true};
$('menu').addEventListener('click',e=>{if(e.target===$('menu'))$('menu').hidden=true});
/* Ba góc nhìn lần lượt: khoang lái, từ ngoài xe, từ trên cao */
function toggleView(){opt.view={cab:'chase',chase:'top',top:'cab'}[opt.view]||'cab';look.back=false;look.side=0;look.drag=0;look.yaw=0;look.pitch=0;camH=null;syncOpts();saveLocal()}
$('optView').onclick=e=>{toggleView();e.currentTarget.blur()};
{ /* Giữ nút để nhìn sau; kéo chuột để nhìn quanh; nắm vô lăng trên màn hình để xoay */
  const b=$('btnLook');
  b.addEventListener('pointerdown',e=>{b.setPointerCapture(e.pointerId);look.back=true;e.preventDefault()});
  const off=()=>{look.back=false};b.addEventListener('pointerup',off);b.addEventListener('pointercancel',off);
  const w=$('world');let px=null,py=0,vl=null;
  w.addEventListener('pointerdown',e=>{if(paused())return;snd.init();w.setPointerCapture(e.pointerId);const q=vlManHinh(),{x:X1,y:Y1}=diem(e),d=Math.hypot(X1-q.x,(Y1-q.y)*1.15);
    if(q.ok&&d<q.r*1.25&&d>q.r*.35){vl={x:q.x,y:q.y,a:Math.atan2(Y1-q.y,X1-q.x)};inp.wheelPtr=true;w.style.cursor='grabbing'}else if(opt.view!=='top'){px=X1;py=Y1}});
  w.addEventListener('pointermove',e=>{const{x:X1,y:Y1}=diem(e);
    if(vl){const a=Math.atan2(Y1-vl.y,X1-vl.x);let d=a-vl.a;if(d>Math.PI)d-=2*Math.PI;if(d<-Math.PI)d+=2*Math.PI;vl.a=a;s.steer=clamp(s.steer+d/(3*Math.PI),-1,1);return}
    if(px==null)return;const m=opt.view==='chase'?Math.PI:2.2;look.drag=clamp(look.drag-(X1-px)*.0045,-m,m);look.pitch=clamp(look.pitch+(Y1-py)*.003,-.7,.5);px=X1;py=Y1});
  const end=()=>{if(vl){vl=null;inp.wheelPtr=false;w.style.cursor=''}px=null;look.drag=0;look.pitch=0};w.addEventListener('pointerup',end);w.addEventListener('pointercancel',end);
}
function syncOpts(){
  const cab=opt.view==='cab',top=opt.view==='top';
  $('optView').firstChild.textContent={top:'Vào khoang lái ',cab:'Nhìn từ ngoài xe ',chase:'Nhìn từ trên cao '}[opt.view];
  $('optCam').hidden=!top;$('btnLook').hidden=!cab;$('optFov').hidden=!cab;$('optPath').hidden=cab;
  {const f=FOVS.reduce((a,b)=>Math.abs(b[0]-opt.fovK)<Math.abs(a[0]-opt.fovK)?b:a);$('optFov').textContent='Tầm nhìn '+f[1]}
  $('mini').hidden=!opt.mini;$('view').classList.toggle('an',opt.hud===false);$('optHud').firstChild.textContent=opt.hud===false?'Hiện bảng nút ':'Ẩn bảng nút ';$('optMini').setAttribute('aria-pressed',opt.mini);
  {const n=hinhNhe();$('optHinh').textContent=n?'Hình Nhẹ':'Hình Đẹp';$('optHinh').title=(opt.hinh?'Anh chị đang tự chọn mức này. ':'Web tự chọn theo máy. ')+(n?'Bấm để chuyển sang hình Đẹp.':'Bấm để chuyển sang hình Nhẹ, chạy mượt hơn.')}
  $('optCam').textContent=opt.heading?'Xe luôn hướng lên':'Bản đồ cố định';
  $('optPath').setAttribute('aria-pressed',opt.path);$('optSnd').setAttribute('aria-pressed',opt.sound);
}
$('optFov').onclick=e=>{const i=FOVS.findIndex(f=>Math.abs(f[0]-opt.fovK)<.03);opt.fovK=FOVS[(i+1)%FOVS.length][0];syncOpts();saveLocal();e.currentTarget.blur()};
/* Lăn chuột để thu hẹp hoặc mở rộng tầm nhìn */
$('world').addEventListener('wheel',e=>{e.preventDefault();const u=e.deltaY>0;if(opt.view==='top')opt.topK=clamp((opt.topK||1)*(u?.93:1.08),.35,2.4);else if(opt.view==='chase')opt.chaseD=clamp(opt.chaseD*(u?1.08:.93),4.5,18);else opt.fovK=clamp(opt.fovK*(u?.95:1.05),.36,.8);syncOpts();clearTimeout(syncOpts.t);syncOpts.t=setTimeout(saveLocal,400)},{passive:false});
$('optHinh').onclick=e=>{opt.hinh=hinhNhe()?'dep':'nhe';datHinh();syncOpts();saveLocal();e.currentTarget.blur()};
function toggleHud(){opt.hud=opt.hud===false;syncOpts();saveLocal()}
$('optHud').onclick=e=>{toggleHud();e.currentTarget.blur()};
function toggleMini(){opt.mini=!opt.mini;syncOpts();saveLocal()}
$('optMini').onclick=e=>{toggleMini();e.currentTarget.blur()};
$('optCam').onclick=e=>{opt.heading=!opt.heading;syncOpts();saveLocal();e.currentTarget.blur()};
$('optPath').onclick=e=>{opt.path=!opt.path;syncOpts();saveLocal();e.currentTarget.blur()};
$('optSnd').onclick=e=>{opt.sound=!opt.sound;snd.init();syncOpts();saveLocal();e.currentTarget.blur()};
