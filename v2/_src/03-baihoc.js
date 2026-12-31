/* ---------- Bài học ---------- */
const kmh=s=>Math.abs(s.v)*3.6;
const inZone=(s,z)=>{const cx=s.x+Math.cos(s.h)*1.3,cy=s.y+Math.sin(s.h)*1.3;return Math.abs(cx-z.x)<z.w/2&&Math.abs(cy-z.y)<z.h/2};
const needEngine=s=>s.engine||s.crank>0?null:{m:'Máy đang tắt. Đạp côn rồi nổ máy.',hl:['clutch','ign']};
const needGear=g=>s=>s.gear===g?null:{m:`Xe cần ở số ${g==='R'?'lùi (R)':g}. Đạp hết côn rồi vào số.`,hl:['clutch','shifter']};
const needHbOff=s=>s.hb?{m:'Phanh tay vẫn đang kéo. Nhả phanh tay.',hl:['hb']}:null;
const needHbOn=s=>s.hb?null:{m:'Phanh tay đã nhả quá sớm. Đạp phanh cho xe dừng rồi kéo lại phanh tay.',hl:['brake','hb']};
const K={clutch:['Space','giữ để đạp côn'],bite:['X','giữ ở điểm bám'],gas:['I','ga'],hold:['S','giữ đều ga'],brake:['K','phanh'],hb:['H','phanh tay'],ign:['F','nổ máy'],steer:['J L','đánh lái'],bl:['Q','xi nhan trái'],br:['E','xi nhan phải'],belt:['T','dây an toàn'],haz:['G','đèn khẩn cấp'],view:['V','đổi góc nhìn'],look:['B','nhìn sau'],side:['Z C','nhìn trái, phải']};
const startPos=(rest={})=>Object.assign({engine:true,gear:'N',hb:false},rest);
function departSteps(g='1',target=10){return[
  {t:`Đạp côn, vào số ${g}, nhả côn từ từ rồi thêm ga tới ${target} km/h`,why:'Khi xe bắt đầu bò mới thêm ga. Nhả côn nhanh là chết máy.',keys:['clutch','gas'],hl:['clutch','shifter','gas'],need:[needEngine,needHbOff],done:s=>s.gear===g&&kmh(s)>=target&&s.clutch<.25}]}
function turnLesson(id,name,sub,dir,zone){const right=dir>0,word=right?'phải':'trái';return{id,name,sub,
  pose:startPos({x:-72,y:2,h:0}),zone,
  steps:[...departSteps('1',12),
   {t:'Đạp côn, lên số 2, nhả côn',why:'Số 2 đủ khỏe để qua giao lộ ở tốc độ thấp.',keys:['clutch','gas'],hl:['clutch','shifter'],need:[needEngine],done:s=>s.gear==='2'&&s.clutch<.25},
   {t:`Bật xi nhan ${word}`,why:'Báo cho xe xung quanh trước khi rẽ, cách giao lộ khoảng 30 m.',keys:[right?'br':'bl'],hl:[right?'blinkR':'blinkL'],done:s=>s.blink===dir},
   {t:'Rà phanh, giữ dưới 15 km/h, tới vạch dừng',why:'Giảm tốc xong rồi mới rẽ. Nếu vòng tua tụt dưới 1000, đạp thêm côn cho khỏi giật.',keys:['brake','clutch'],hl:['brake'],need:[needEngine],done:s=>s.x>-14&&kmh(s)<16},
   {t:`Qua vạch thì đánh lái ${word}, đi tới ô sáng`,why:right?'Rẽ phải vòng hẹp: ôm sát lề phải, vào đúng làn bên phải của đường mới.':'Rẽ trái vòng rộng: đi qua tâm giao lộ rồi mới vào làn bên phải của đường mới.',keys:['steer','gas','brake'],hl:['wheel'],need:[needEngine],done:s=>inZone(s,zone)},
  ]}}

const LESSONS=[
{id:'start',name:'Nổ máy và xuất phát',sub:'Côn, số 1, điểm bám, xe bò đi',pose:{x:-85,y:2,h:0,engine:false,gear:'N',hb:true},steps:[
  {t:'Đạp hết côn và giữ nguyên',why:'Côn tách máy khỏi bánh xe. Luôn đạp côn trước khi nổ máy hoặc vào số.',keys:['clutch'],hl:['clutch'],done:s=>s.clutch>.85},
  {t:'Nổ máy, chân vẫn giữ côn',why:'Kim vòng tua lên khoảng 800 là máy đã chạy không tải.',keys:['ign','clutch'],hl:['ign'],done:s=>s.engine},
  {t:'Vào số 1',why:'Số 1 khỏe nhất, chuyên dùng để xuất phát.',keys:['clutch'],hl:['shifter'],need:[needEngine],done:s=>s.gear==='1'},
  {t:'Nhả phanh tay',why:'Côn vẫn đang đạp nên xe chưa đi đâu cả.',keys:['hb','clutch'],hl:['hb'],need:[needEngine,needGear('1')],done:s=>!s.hb},
  {t:'Nhả côn thật chậm cho tới khi xe bò',why:'Tới vùng “bám”, vòng tua tụt nhẹ và xe nhúc nhích. Đây là điểm quan trọng nhất của số sàn. Giữ X để dừng chân ở đó.',keys:['bite'],hl:['clutch'],need:[needEngine,needGear('1'),needHbOff],done:s=>kmh(s)>1.5},
  {t:'Nhả hết côn, xe tự chạy khoảng 6 km/h',why:'Không cần ga xe vẫn bò được trên đường bằng ở số 1.',keys:[],hl:['clutch'],need:[needEngine,needGear('1')],done:s=>s.clutch<.05&&kmh(s)>2},
  {t:'Đạp ga nhẹ tới 15 km/h',why:'Đạp ga từng chút. Vòng tua quá 3000 là đã đến lúc lên số.',keys:['gas'],hl:['gas'],need:[needEngine,needGear('1')],done:s=>kmh(s)>=15},
]},
{id:'up',name:'Lên số',sub:'Từ số 1 lên số 3 trên đường thẳng',pose:startPos({x:-92,y:62,h:0}),steps:[
  ...departSteps('1',12),
  {t:'Nhả ga, đạp côn, vào số 2',why:'Ba động tác liền nhau: chân phải rời ga, chân trái đạp côn, tay vào số.',keys:['clutch','gas'],hl:['gas','clutch','shifter'],need:[needEngine],done:s=>s.gear==='2'},
  {t:'Nhả côn, thêm ga tới 25 km/h',why:'Vòng tua tụt xuống khi vừa lên số là bình thường.',keys:['gas'],hl:['clutch','gas'],need:[needEngine,needGear('2')],done:s=>s.clutch<.15&&kmh(s)>=25},
  {t:'Nhả ga, đạp côn, vào số 3',why:'Lên số quanh 2000 đến 2500 vòng cho xe êm và đỡ tốn xăng.',keys:['clutch'],hl:['gas','clutch','shifter'],need:[needEngine],done:s=>s.gear==='3'},
  {t:'Nhả côn, thêm ga tới 40 km/h',why:'Chú ý vòng tua: cùng tốc độ, số cao thì máy quay chậm hơn.',keys:['gas'],hl:['clutch','gas'],need:[needEngine,needGear('3')],done:s=>s.clutch<.15&&kmh(s)>=40},
]},
{id:'down',name:'Về số và dừng xe',sub:'Rà phanh, về số, đạp côn đúng lúc',pose:startPos({x:-92,y:62,h:0}),steps:[
  {t:'Chạy tới 30 km/h ở số 3',why:'Đi lần lượt số 1, số 2 rồi số 3.',keys:['clutch','gas'],hl:['clutch','shifter','gas'],need:[needEngine,needHbOff],done:s=>s.gear==='3'&&kmh(s)>=30&&s.clutch<.25},
  {t:'Nhả ga, rà phanh xuống 18 km/h',why:'Phanh giảm tốc, số chỉ để máy kéo khỏe ở tốc độ mới.',keys:['brake'],hl:['brake'],done:s=>kmh(s)<=18},
  {t:'Đạp côn, về số 2, nhả côn',why:'Về số thấp hơn để máy không bị ì.',keys:['clutch'],hl:['clutch','shifter'],need:[needEngine],done:s=>s.gear==='2'&&s.clutch<.25},
  {t:'Phanh tiếp, dưới 10 km/h thì đạp hết côn',why:'Không đạp côn trước khi xe dừng là chết máy, vì bánh xe dừng kéo máy dừng theo.',keys:['brake','clutch'],hl:['brake','clutch'],done:s=>kmh(s)<10&&s.clutch>.8},
  {t:'Giữ côn, phanh tới khi xe dừng hẳn',why:'Đạp phanh đều chân, gần dừng thì nhả bớt cho xe khỏi giật.',keys:['brake','clutch'],hl:['brake'],done:s=>kmh(s)<.3},
  {t:'Về số N, nhả côn, kéo phanh tay',why:'Thứ tự đỗ xe an toàn. Số N rồi mới được nhả côn.',keys:['hb'],hl:['shifter','hb'],done:s=>s.gear==='N'&&s.hb&&s.clutch<.2},
]},
turnLesson('right','Rẽ phải','Xi nhan, giảm tốc, ôm cua vào làn phải',1,{x:-2,y:30,w:6,h:9}),
turnLesson('left','Rẽ trái','Đi qua tâm giao lộ rồi mới vào làn',-1,{x:2,y:-30,w:6,h:9}),
{id:'rev',name:'Lùi xe',sub:'Vào số R, lùi thẳng, đuôi xe đi theo vô lăng',pose:startPos({x:-20,y:2,h:0}),steps:[
  {t:'Đạp hết côn, vào số lùi R',why:'Chỉ vào R khi xe đã dừng hẳn. Đèn lùi trắng sẽ bật.',keys:['clutch'],hl:['clutch','shifter'],need:[needEngine],done:s=>s.gear==='R'},
  {t:'Nhả côn thật chậm, lùi thẳng 6 m',why:'Vạch cam sau đuôi xe là đường xe sẽ đi. Lùi bằng nửa côn, gần như không cần ga.',keys:['bite','brake'],hl:['clutch'],need:[needEngine,needGear('R'),needHbOff],done:(s,m)=>m.back>=6},
  {t:'Đánh lái phải: đuôi xe đi sang phải',why:'Khi lùi, đánh lái bên nào thì đuôi xe đi về bên đó. Đầu xe văng sang phía ngược lại.',keys:['steer'],hl:['wheel'],need:[needEngine,needGear('R')],done:(s,m)=>s.steer>.3&&m.back>=7&&Math.abs(s.h-m.h0)>.3},
  {t:'Đánh lái trái để kéo đuôi xe về',why:'Quan sát vạch cam đổi hướng ngay khi xoay vô lăng.',keys:['steer'],hl:['wheel'],need:[needEngine,needGear('R')],done:(s,m)=>s.steer<-.3&&s.v<-.1},
  {t:'Đạp côn và phanh, dừng xe',why:'Luôn đạp côn cùng phanh khi xe gần dừng ở số thấp.',keys:['clutch','brake'],hl:['clutch','brake'],done:s=>kmh(s)<.3&&s.clutch>.7},
]},
{id:'bay',name:'Lùi vào chuồng',sub:'Bài sa hình: lùi vào khung, không đụng cọc',pose:startPos({x:-46.4,y:1.7,h:0}),bay:true,steps:[
  {t:'Đạp hết côn, vào số lùi R',why:'Xe đã đứng đúng vị trí. Chuồng nằm phía sau, bên phải xe.',keys:['clutch'],hl:['clutch','shifter'],need:[needEngine],done:s=>s.gear==='R'},
  {t:'Đánh hết lái phải trước khi xe lăn bánh',why:'Xoay vô lăng khi xe đứng yên cho đủ lái. Xe chưa đi thì không tự trả lái.',keys:['steer'],hl:['wheel'],done:s=>s.steer>.9},
  {t:'Giữ nguyên lái, nhả côn thật chậm cho xe lùi',why:'Vẫn giữ phím L (hoặc giữ vô lăng) vì vô lăng tự trả về khi xe chạy. Giữ X ở nửa côn cho xe đi chậm, theo vạch cam vào giữa hai cọc.',keys:['steer','bite','brake'],hl:['clutch','wheel'],need:[needEngine,needGear('R')],done:s=>{const a=Math.abs(((s.h+Math.PI/2)%(2*Math.PI)+2*Math.PI)%(2*Math.PI));return Math.min(a,2*Math.PI-a)<.18}},
  {t:'Xe thẳng với chuồng thì trả lái, lùi tiếp',why:'Thả phím lái để vô lăng tự về giữa. Sửa nhẹ nếu xe lệch.',keys:['steer','bite','brake'],hl:['wheel','clutch'],need:[needEngine,needGear('R')],done:(s)=>carCorners(s).every(([x,y])=>x>BAY.x0&&x<BAY.x1&&y>BAY.y0&&y<BAY.y1)},
  {t:'Đạp côn và phanh, dừng trong khung',why:'Toàn bộ thân xe phải nằm trong vạch trắng khi dừng hẳn.',keys:['clutch','brake'],hl:['clutch','brake'],need:[s=>carCorners(s).every(([x,y])=>x>BAY.x0&&x<BAY.x1&&y>BAY.y0&&y<BAY.y1)?null:{m:'Xe đã ra khỏi khung. Chỉnh lại cho cả thân xe nằm trong vạch trắng.',hl:['clutch','brake','wheel']}],done:s=>kmh(s)<.3},
]},
{id:'hill',name:'Khởi hành ngang dốc',sub:'Dốc 10%, không để xe trôi lùi',pose:{x:58,y:-62,h:Math.PI,engine:true,gear:'N',hb:true},zone:{x:43,y:-62,w:9,h:3.8},steps:[
  {t:'Đạp hết côn, vào số 1',why:'Xe đang đứng giữa dốc, nhờ có phanh tay giữ lại.',keys:['clutch'],hl:['clutch','shifter'],need:[needEngine,needHbOn],done:s=>s.gear==='1'},
  {t:'Nhả côn tới điểm bám rồi giữ nguyên',why:'Giữ X. Vòng tua tụt nhẹ, đầu xe hơi trồi lên. Lúc này máy đã bắt đầu kéo xe.',keys:['bite'],hl:['clutch'],need:[needEngine,needGear('1'),needHbOn],done:s=>clutchEngage(s.clutch)>.03&&s.hb},
  {t:'Thêm ga tới khoảng 1800 vòng',why:'Dốc cần nhiều lực hơn đường bằng, không có ga là chết máy. Giữ S thì chân ga đứng yên ở mức này.',keys:['gas','hold','bite'],hl:['gas'],need:[needEngine,needGear('1'),needHbOn],done:s=>s.we*RPM>1500&&s.gas>.05},
  {t:'Vẫn giữ ga và nửa côn, nhả phanh tay',why:'Máy đã đỡ xe, nên xe không bị trôi lùi. Nếu xe vẫn trôi, thêm ga và nhả thêm chút côn.',keys:['hb','bite','hold'],hl:['hb'],need:[needEngine,needGear('1')],done:s=>!s.hb},
  {t:'Nhả côn dần, giữ ga, chạy lên đỉnh dốc',why:'Đi tới ô sáng trên đỉnh dốc.',keys:['gas','hold'],hl:['clutch','gas'],need:[needEngine,needGear('1'),needHbOff],done:s=>inZone(s,{x:43,y:-62,w:9,h:3.8})},
]},
];
const FREE={id:'free',name:'Lái tự do',sub:'Toàn bộ sân tập, không có bài',pose:{x:-85,y:2,h:0,engine:false,gear:'N',hb:true},steps:[]};
