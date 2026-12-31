/*SIM-START*/
const CAR={mass:1250,R:.3,final:4.1,L:2.6,maxSteer:.62,Ie:.25,clMax:350,clK:15,idle:880,stallRpm:380,limit:6300,
  /* grip: lực kéo lớn nhất hai bánh trước truyền xuống đường nhựa khô trước khi trượt (N), khoảng 0,5 g như xe con cầu trước */
  grip:6200,
  /* wheelFace: mép ngoài lốp tính từ tim xe, cũng là mốc chấm "bánh đè vạch"; thân xe rộng hơn lốp mỗi bên 6 cm */
  width:1.75,rear:.8,front:3.5,wheelFace:.815,tire:.2,
  ratios:{R:-3.4,N:0,'1':3.6,'2':2.05,'3':1.4,'4':1.03,'5':.8}};
const RPM=60/(2*Math.PI);
const clamp=(v,a,b)=>v<a?a:v>b?b:v;
function lerpTable(t,x){if(x<=t[0][0])return t[0][1];for(let i=1;i<t.length;i++)if(x<=t[i][0]){const a=t[i-1],b=t[i];return a[1]+(b[1]-a[1])*(x-a[0])/(b[0]-a[0])}return t[t.length-1][1]}
const TORQUE=[[400,90],[1000,115],[2000,125],[4000,132],[5500,120],[6500,80]];
/* Độ nạp của máy theo chân ga (0 đến 1): vòng tua thấp chỉ cần hé ga là đã có lực, vòng tua cao phải đạp sâu hơn. Nhờ vậy ga nhẹ cũng làm kim nhích lên,
   và mỗi mức ga ở số N cho một vòng tua ổn định: 5% khoảng 1100, 10% khoảng 1500, 20% khoảng 2300, 30% khoảng 3100.
   Buông hẳn ga khi máy còn quay nhanh thì ngắt xăng, máy hãm xe lại. */
function engineLoad(p,rpm){return p<.01&&rpm>1200?0:1-Math.exp(-(.06+1.9*p+p*p+14*p*p*p*p)*1000/Math.max(rpm,300))}
/* Độ ăn côn: bàn đạp từ .75 (bắt đầu bám) đến .3 (ăn hoàn toàn) */
function clutchEngage(p){const t=clamp((.75-p)/.45,0,1);return t*t*(3-2*t)}
/* Mặt dốc chạy theo trục x. dir là hướng đi lên dốc: -1 là đi về hướng tây (sân tập), 1 là đi về hướng đông (sân thi) */
const HILL={yMin:-66,yMax:-54,up:[48,70],down:[16,38],grade:.1,dir:-1};
function slopeX(x,y){if(y<HILL.yMin||y>HILL.yMax)return 0;if(x>=HILL.up[0]&&x<=HILL.up[1])return HILL.grade*HILL.dir;if(x>=HILL.down[0]&&x<=HILL.down[1])return -HILL.grade*HILL.dir;return 0}
function newCar(){return{x:0,y:0,h:0,v:0,we:0,engine:false,crank:0,gear:'N',clutch:0,gas:0,brake:0,hb:true,steer:0,blink:0,blinkTurn:0,tc:0,fd:0,skid:false,offroad:false,belt:false,hazard:false,ev:[]}}
function newInput(){return{gasKey:false,brakeKey:false,clutchKey:false,biteKey:false,holdKey:false,giuGa:null,left:false,right:false,gasPtr:null,brakePtr:null,clutchPtr:null,wheelPtr:false}}
function approach(v,t,r,dt){return v<t?Math.min(t,v+r*dt):Math.max(t,v-r*dt)}
const GA_NHE=.3;
function updatePedals(s,i,dt){
  /* Giữ phím ga: lên nhanh tới 30% rồi tăng chậm, để phím cũng có thể đạp ga nhẹ */
  if(i.gasPtr!=null)s.gas=i.gasPtr;
  else if(i.gasKey)s.gas=approach(s.gas,1,s.gas<.3?.85:.22,dt);
  else s.gas=i.holdKey&&i.giuGa!=null?approach(s.gas,i.giuGa,.85,dt):approach(s.gas,0,3,dt);
  /* Phím S giữ đều ga: đang đạp thì đứng yên ở mức đó, chưa đạp thì lên mức ga nhẹ để đề pa */
  if(!i.holdKey)i.giuGa=null;else if(i.gasPtr!=null||i.gasKey)i.giuGa=s.gas;else if(i.giuGa==null)i.giuGa=s.gas>.04?s.gas:GA_NHE;
  s.brake=i.brakePtr!=null?i.brakePtr:approach(s.brake,i.brakeKey?1:0,i.brakeKey?1.7:5,dt);
  if(i.clutchPtr!=null)s.clutch=i.clutchPtr;
  else if(i.clutchKey)s.clutch=approach(s.clutch,1,4.5,dt);
  else if(i.biteKey)s.clutch=approach(s.clutch,.6,1.2,dt);
  /* Thả phím côn: rất chậm ở vùng bám khi xuất phát, nhanh hơn khi xe đã lăn bánh để lên số không mất đà */
  else{const r=s.clutch>.72?2.2:s.clutch>.32?(Math.abs(s.v)>1.5?.8:.2):1.6;s.clutch=approach(s.clutch,0,r,dt)}
  if(!i.wheelPtr){
    const k=(i.right?1:0)-(i.left?1:0);
    if(k)s.steer=clamp(s.steer+k*(Math.sign(s.steer)===-k?2.2:1.05)*dt,-1,1);
    else s.steer=approach(s.steer,0,Math.min(1,Math.abs(s.v)/4)*1.25,dt);
  }
}
/* Góc lái thực của bánh trước: càng nhanh càng bị giới hạn */
function steerAngle(s){const a=Math.abs(s.v),limit=a>1?Math.atan(CAR.L*7/(a*a)):CAR.maxSteer;return clamp(s.steer*CAR.maxSteer,-limit,limit)}
function stepCar(s,dt,onRoad){
  const G=CAR.ratios[s.gear]*CAR.final,e=clutchEngage(s.clutch),wt=s.v/CAR.R*G;
  let Tc=0;
  if(G!==0&&e>0)Tc=CAR.clMax*e*e*clamp((s.we-wt)/CAR.clK,-1,1);
  s.tc=Tc;
  const rpm=s.we*RPM;let Te;
  if(s.crank>0){
    s.crank-=dt;s.we=26;Tc=0;
    if(s.crank<=0){s.engine=true;s.we=1050/RPM;s.ev.push('started')}
    Te=0;
  }else if(s.engine){
    const gov=clamp((CAR.idle-rpm)/350,0,.6);
    let th=1-(1-engineLoad(s.gas,rpm))*(1-gov);if(rpm>CAR.limit)th=0;
    Te=th*lerpTable(TORQUE,rpm)-(7+rpm*.0075);
  }else Te=-(38+rpm*.012);
  if(s.crank<=0){
    s.we=Math.max(0,s.we+(Te-Tc)/CAR.Ie*dt);
    if(s.engine&&s.we*RPM<CAR.stallRpm){
      s.engine=false;
      s.ev.push('stall:'+(s.hb?'hb':s.brake>.15?'brake':(+s.gear>=2)?'high':'fast'));
    }
  }
  /* Nhả côn gấp thì lốp trượt, lực kéo không vượt quá độ bám */
  const Fw=Tc*G/CAR.R,Fd=clamp(Fw,-CAR.grip,CAR.grip);s.fd=Fd;s.skid=Math.abs(Fw)>CAR.grip;
  const cx=s.x+Math.cos(s.h)*1.3,cy=s.y+Math.sin(s.h)*1.3;
  const Fg=-CAR.mass*9.81*slopeX(cx,cy)*Math.cos(s.h);
  const Faero=-.42*s.v*Math.abs(s.v);
  s.v+=(Fd+Fg+Faero)/CAR.mass*dt;
  const res=s.brake*9000+(s.hb?4500:0)+(onRoad?170:620);
  const dv=res/CAR.mass*dt;
  s.v=Math.abs(s.v)<=dv?0:s.v-Math.sign(s.v)*dv;
  const dh=s.v/CAR.L*Math.tan(steerAngle(s))*dt;
  s.h+=dh;if(s.blink)s.blinkTurn+=Math.abs(dh);
  s.x+=s.v*Math.cos(s.h)*dt;s.y+=s.v*Math.sin(s.h)*dt;
}
/*SIM-END*/
