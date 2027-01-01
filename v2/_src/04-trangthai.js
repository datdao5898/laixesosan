/* ---------- Trạng thái ---------- */
const $=id=>document.getElementById(id);
const s=newCar(),inp=newInput();
let exam=null,cones=initCones(),lesson=null,stepIdx=0,mem={},stats={stalls:0,cones:0},stepHold=0,finished=false;
/* fovK: tiêu cự so với bề rộng màn hình; .40 là góc nhìn ngang khoảng 100 độ */
const opt={heading:true,path:true,sound:true,view:'cab',fovK:.47,chaseD:7.5,mini:true};
let doneSet=new Set();
try{doneSet=new Set(JSON.parse(localStorage.getItem('sts-done')||'[]'))}catch(e){}
try{const c=JSON.parse(localStorage.getItem('sts2-opt')||'null');if(c)Object.assign(opt,c)}catch(e){}
loadLesson.n=0;
function track(ev,p){try{(window.dataLayer=window.dataLayer||[]).push(Object.assign({event:ev},p))}catch(e){}}
const clk={c:0,k:0,sc:0,sk:0};
addEventListener('pointerdown',()=>{clk.c++},{capture:true,passive:true});
addEventListener('keydown',e=>{if(!e.repeat)clk.k++},{capture:true});
function flushClicks(){const dc=clk.c-clk.sc,dk=clk.k-clk.sk;if(!dc&&!dk)return;clk.sc=clk.c;clk.sk=clk.k;
  track('session_clicks',{click_count:dc,key_count:dk,click_total:clk.c,key_total:clk.k})}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')flushClicks()});
addEventListener('pagehide',flushClicks);
window.tkNhan={done:ds=>{const n=doneSet.size;ds.forEach(x=>doneSet.add(x));if(doneSet.size!==n)saveLocal()}};
function saveLocal(){try{localStorage.setItem('sts-done',JSON.stringify([...doneSet]));localStorage.setItem('sts2-opt',JSON.stringify(opt))}catch(e){}}
const cam={x:0,y:0,a:0,z:13};

/* Thân xe đặt trên lò xo giảm xóc, chỉ để nhìn, không ảnh hưởng vật lý. Phanh thì chúi, máy kéo thì nhấc đầu (kể cả khi phanh tay còn giữ xe đứng yên,
   nên thấy được điểm bám), vào cua thì nghiêng ra ngoài, vòng tua tụt gần mức chết máy thì rung.
   pitch dương là đầu xe nhấc lên, roll dương là nghiêng sang phải, spin là góc quay của bánh xe. */
const sus={pitch:0,vp:0,roll:0,vr:0,spin:0,shake:0},calm=matchMedia('(prefers-reduced-motion:reduce)');
function tickBody(dt,t){
  if(!dt)return;
  const brake=Math.abs(s.v)>.05?Math.sign(s.v)*(s.brake*9000+(s.hb?4500:0)):0;
  const P=clamp((s.fd-brake)/CAR.mass*.009,-.035,.035),R=clamp(-s.v*s.v/CAR.L*Math.tan(steerAngle(s))*.011,-.05,.05);
  const n=Math.ceil(dt*120-.05),k=dt/n,W=9,Z=.42;
  for(let i=0;i<n;i++){
    sus.vp+=(W*W*(P-sus.pitch)-2*Z*W*sus.vp)*k;sus.pitch+=sus.vp*k;
    sus.vr+=(W*W*(R-sus.roll)-2*Z*W*sus.vr)*k;sus.roll+=sus.vr*k;
  }
  /* Mâm 7 nan: mỗi khung quay quá nửa khoảng nan thì mắt thấy bánh quay ngược, nên giới hạn ở .36 rad */
  sus.spin=(sus.spin+clamp(s.v/CAR.R*dt,-.36,.36))%(2*Math.PI);
  const lug=s.engine&&s.gear!=='N'?clamp((720-s.we*RPM)/300,0,1)*clutchEngage(s.clutch):0;
  sus.shake=calm.matches?0:lug*.0045*Math.sin(t*.06);
}
function applyPose(p){
  Object.assign(sus,{pitch:0,vp:0,roll:0,vr:0,shake:0});
  Object.assign(s,newCar(),{x:p.x,y:p.y,h:p.h,gear:p.gear,hb:p.hb,engine:p.engine,we:p.engine?CAR.idle/RPM:0});
  s.ev=[];cam.x=p.x;cam.y=p.y;cam.a=p.h;
  inp.clutchPtr=inp.gasPtr=inp.brakePtr=null;
}
function loadLesson(l){
  if(l.duong){snd.init();if(!PHO.san){taiPho(l);return}}LOA.im();
  lesson=l;hlKey="";stepIdx=0;finished=false;stepHold=0;stats={stalls:0,cones:0};
  useMap(l.duong?'pho':l.exam?'exam':'yard');moSan();exam=null;camH=null;coachT=0;$('coach').style.opacity=0;for(const k in lastSay)delete lastSay[k];
  mem={back:0,h0:l.pose.h,rollback:0};cones=l.exam?[]:initCones();applyPose(l.pose);
  $('menu').hidden=true;$('lessonBtns').hidden=true;$('need').hidden=true;
  $('examBox').hidden=!l.exam;$('dangerFlash').hidden=true;
  if(l.exam)startExam(l);if(l.duong)xeCoDat();
  if(loadLesson.n++)track('lesson_start',{lesson_id:l.id,lesson_name:l.name});
  renderLesson();
}
function chipsHtml(keys){return keys.map(k=>{const[c,txt]=K[k];return`<span><kbd>${c}</kbd> ${txt}</span>`}).join('')}
function setHL(ids){document.querySelectorAll('[data-hl]').forEach(el=>el.classList.toggle('glow',ids.includes(el.dataset.hl)))}
function renderLesson(){
  $('lessonName').textContent=lesson.name;
  if(lesson.exam){$('dots').hidden=true;renderExam();return}
  const n=lesson.steps.length;
  $('dots').innerHTML=lesson.steps.map((_,i)=>`<i class="${i<stepIdx||finished?'done':i===stepIdx?'cur':''}"></i>`).join('');
  $('dots').hidden=n===0;
  if(lesson===FREE){
    $('stepNo').textContent='Không có bài';
    $('stepText').textContent='Đi đâu tùy ý: cua, dốc, chuồng đều có sẵn';
    $('stepWhy').textContent='Máy tắt thì đạp côn rồi nổ máy là đi được.';
    $('stepKeys').innerHTML=chipsHtml(['clutch','bite','gas','brake','steer','hb','ign','bl','br','view','look','side'])+'<span><kbd>1-5 R N</kbd> vào số</span>';
    setHL([]);return;
  }
  if(finished){
    $('stepNo').textContent='Hoàn thành';
    $('stepText').textContent=lesson.name+': xong';
    const parts=[`Chết máy ${stats.stalls} lần`];
    if(lesson.bay)parts.push(`đụng ${stats.cones} cọc`);
    if(lesson.id==='hill')parts.push(`xe trôi lùi ${mem.rollback.toFixed(1)} m`);
    $('stepWhy').textContent=parts.join(', ')+'.';$('stepKeys').innerHTML='';setHL([]);
    const nxt=LESSONS[LESSONS.indexOf(lesson)+1];
    $('lessonBtns').hidden=false;
    $('lessonBtns').innerHTML=(nxt?`<button class="primary" id="btnNext">Bài tiếp: ${nxt.name}</button>`:'<button class="primary" id="btnNext">Lái tự do</button>')+'<button class="ghost" id="btnAgain">Làm lại</button>';
    $('btnNext').onclick=()=>loadLesson(nxt||FREE);$('btnAgain').onclick=()=>loadLesson(lesson);
    return;
  }
  const st=lesson.steps[stepIdx];
  $('stepNo').textContent=`BƯỚC ${stepIdx+1} / ${n}`;
  $('stepText').textContent=st.t;$('stepWhy').textContent=st.why;
  $('stepKeys').innerHTML=chipsHtml(st.keys||[]);
}
function tickLesson(dt){
  if(lesson&&lesson.exam){tickExam(dt);return}
  if(!lesson||lesson===FREE||finished)return;
  if(s.v<0)mem.back+=-s.v*dt;
  if((lesson.id==='bay'||lesson.id==='rev')&&s.v<-1.5)say('Lùi hơi nhanh. Rà phanh cho xe chậm lại.','warn','slowrev');
  if(lesson.id==='hill'&&!s.hb&&s.v<0){mem.rollback+=-s.v*dt;if(mem.rollback>.6)say('Xe đang trôi lùi. Thêm ga, nhả thêm chút côn.','warn','roll')}
  const st=lesson.steps[stepIdx];
  let miss=null;for(const f of st.need||[]){miss=f(s);if(miss)break}
  const nd=$('need');
  if(miss){if(nd.textContent!==miss.m)nd.textContent=miss.m;nd.hidden=false;setHLcached(miss.hl);stepHold=0;return}
  nd.hidden=true;setHLcached(st.hl||[]);
  if(st.done(s,mem)){stepHold+=dt;if(stepHold>.18){stepHold=0;stepIdx++;snd.tick(880);
      if(stepIdx>=lesson.steps.length){finished=true;track('lesson_complete',{lesson_id:lesson.id,lesson_name:lesson.name,stalls:stats.stalls});doneSet.add(lesson.id);saveLocal();snd.done();say('Hoàn thành bài!','good','done');nd.hidden=true}
      renderLesson()}}
  else stepHold=0;
}
let hlKey='';function setHLcached(ids){const k=ids.join();if(k!==hlKey){hlKey=k;setHL(ids)}}

/* ---------- Thông báo ---------- */
let coachT=0;const lastSay={};
function say(msg,kind='',key=msg){const now=performance.now();if(lastSay[key]&&now-lastSay[key]<3000)return;lastSay[key]=now;
  const c=$('coach');c.textContent=msg;c.className=kind;c.style.opacity=1;coachT=now+3400}

/* ---------- Thao tác ---------- */
function shift(g){
  if(g===s.gear)return;
  if(g==='N'){s.gear='N';snd.clunk();return}
  if(s.clutch<.72){snd.grind();say('Đạp hết côn rồi mới vào số.','bad','noclutch');flash('clutch');return}
  if(g==='R'&&s.v>.3){snd.grind();say('Dừng hẳn xe rồi mới vào số lùi.','bad','norev');return}
  if(g!=='R'&&s.v<-.3){snd.grind();say('Xe đang lùi. Dừng lại rồi mới vào số tiến.','bad','nofwd');return}
  const nr=Math.abs(s.v)/CAR.R*CAR.ratios[g]*CAR.final*RPM;
  if(nr>6600){snd.grind();say(`Xe đang nhanh quá so với số ${g}. Giảm tốc trước.`,'bad','over');return}
  s.gear=g;snd.clunk();
  if(g==='R'&&opt.view==='cab')say((NG.dt?'Giữ nút nhìn sau':'Giữ B')+' để ngoái nhìn phía sau. Gương đã hạ xuống để thấy bánh sau.','','cabrev');
}
function flash(hl){const el=document.querySelector(`[data-hl="${hl}"]`);if(!el)return;el.classList.add('glow');setTimeout(()=>{el.classList.remove('glow');hlKey=''},1200)}
function ignition(){
  snd.init();
  if(s.engine){s.engine=false;s.crank=0;return}
  if(s.crank>0)return;
  if(s.gear!=='N'&&s.clutch<.72){say('Đang vào số. Đạp hết côn hoặc về số N rồi mới nổ máy.','bad','startgear');flash('clutch');snd.clunk();return}
  s.crank=.55;snd.starter();
}
function toggleHb(){s.hb=!s.hb;snd.clunk()}
function toggleBlink(d){s.blink=s.blink===d?0:d;s.blinkTurn=0;snd.tick(620)}
function toggleBelt(){s.belt=!s.belt;snd.tick(900)}
function toggleHazard(){s.hazard=!s.hazard;snd.tick(620)}
