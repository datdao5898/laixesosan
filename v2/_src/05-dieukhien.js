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
const PED={};
document.querySelectorAll('.pedal').forEach(p=>{
  const name=p.dataset.p,track=p.querySelector('.track'),key=name+'Ptr';
  PED[name]={plate:p.querySelector('.plate'),fill:p.querySelector('.fill'),pv:p.querySelector('.pv'),track};
  const val=e=>{const r=track.getBoundingClientRect();return clamp((e.clientY-r.top-15)/(r.height-30),0,1)};
  track.addEventListener('pointerdown',e=>{snd.init();track.setPointerCapture(e.pointerId);inp[key]=val(e);e.preventDefault()});
  track.addEventListener('pointermove',e=>{if(inp[key]!=null)inp[key]=val(e)});
  const up=()=>{inp[key]=null};track.addEventListener('pointerup',up);track.addEventListener('pointercancel',up);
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
}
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
$('lessonName').onclick=openMenu;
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
  w.addEventListener('pointerdown',e=>{if(paused())return;snd.init();w.setPointerCapture(e.pointerId);const q=vlManHinh(),d=Math.hypot(e.clientX-q.x,(e.clientY-q.y)*1.15);
    if(q.ok&&d<q.r*1.25&&d>q.r*.35){vl={x:q.x,y:q.y,a:Math.atan2(e.clientY-q.y,e.clientX-q.x)};inp.wheelPtr=true;w.style.cursor='grabbing'}else if(opt.view!=='top'){px=e.clientX;py=e.clientY}});
  w.addEventListener('pointermove',e=>{
    if(vl){const a=Math.atan2(e.clientY-vl.y,e.clientX-vl.x);let d=a-vl.a;if(d>Math.PI)d-=2*Math.PI;if(d<-Math.PI)d+=2*Math.PI;vl.a=a;s.steer=clamp(s.steer+d/(3*Math.PI),-1,1);return}
    if(px==null)return;const m=opt.view==='chase'?Math.PI:2.2;look.drag=clamp(look.drag-(e.clientX-px)*.0045,-m,m);look.pitch=clamp(look.pitch+(e.clientY-py)*.003,-.7,.5);px=e.clientX;py=e.clientY});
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
