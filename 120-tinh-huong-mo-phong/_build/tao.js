/* Sinh tinh-huong.json và bảng tra cứu trong index.html.
   Nguồn: phu-luc-1.tsv = nguyên văn Phụ lục I, Thông tư 17/2026/TT-BXD (số, tên, gián tiếp, trực tiếp, xử lý).
   Đáp án nhiễu do trang soạn. Chạy: node _build/tao.js   (thêm --xem để in hết câu hỏi ra đọc lại) */
const fs=require('fs'),path=require('path'),dir=path.join(__dirname,'..');
const D={};fs.readFileSync(path.join(__dirname,'phu-luc-1.tsv'),'utf8').trim().split('\n').forEach(l=>{const[i,n,g,t,x]=l.split('\t');D[i]={n,g,t,x}});

/* Bài học: khóa | nhóm | tên | các số */
const BAI=[
['nguoi','hb','Người đi bộ và trẻ em',[1,2,7,32,33,75,76]],
['hai-banh','hb','Xe đạp, xe máy',[5,8,13,36,37,38,40,42,74,79]],
['giao-nhau','oto','Nơi giao nhau, đường nhánh',[4,10,12,16,22,27,39,41,77,78]],
['xe-khach','oto','Xe buýt, xe khách, taxi',[3,6,17,25,34,35,86,87]],
['vuot','oto','Xe vượt, xe ngược chiều',[9,44,45,46,47,51,53,56,62]],
['lan','oto','Chuyển làn, nhập làn, lấn làn',[11,48,49,50,54,59,60,61]],
['dung-lui','oto','Dừng, lùi, mở cửa xe',[15,18,19,20,21,23,24,52]],
['duong-kho','duong','Đường xấu, đường hẹp, thi công',[14,26,28,29,43,55,57,58,80]],
['cong-suong','duong','Đường cong, đèo núi, sương mù',[64,65,68,69,70,71,72,73]],
['gia-suc','duong','Gia súc, hàng hóa rơi, xe đổ dốc',[30,31,63,67,66,90,91,101]],
['truoc-dung','truoc','Phanh, dừng, đi chậm',[81,82,89,93,96,97,103,104,105,109,117]],
['truoc-re','truoc','Rẽ, quay đầu, đổi hướng',[83,84,85,88,92,98,99,100,102,106]],
['truoc-ne','truoc','Tránh vật cản, qua đoạn khó',[94,95,107,108,110,111,112,113,114,115,116,118,119,120]]];

/* Tên nhiễu: số của 3 tình huống khác hẳn hình đang hỏi */
const TEN=`1:40,55,18 2:13,85,51 3:6,86,34 4:8,12,44 5:36,74,49 6:3,45,60 7:13,31,20 8:4,79,75 9:12,85,61 10:22,79,85 11:39,66,92 12:9,10,61 13:75,63,36 14:26,109,70 15:66,45,92 16:84,61,36 17:3,45,22 18:19,21,83 19:62,53,10 20:109,21,33 21:85,84,90 22:4,39,83 23:45,39,92 24:47,86,3 25:56,54,35 26:29,28,109 27:78,98,109 28:29,26,68 29:28,26,66 30:67,13,26 31:67,13,75 32:13,79,31 33:67,13,20 34:45,35,22 35:34,3,92 36:37,38,5 37:36,75,4 38:1,42,79 39:45,49,92 40:1,42,79 41:10,9,83 42:78,36,38 43:15,39,45 44:41,61,85 45:15,39,6 46:47,61,10 47:24,86,34 48:82,21,46 49:15,39,23 50:15,66,39 51:4,46,85 52:61,60,109 53:40,46,1 54:45,92,15 55:45,39,15 56:47,61,51 57:28,29,109 58:28,29,64 59:15,39,23 60:54,6,92 61:54,46,85 62:46,51,47 63:67,74,32 64:28,111,57 65:70,68,28 66:15,45,39 67:30,33,18 68:65,28,29 69:44,62,14 70:65,14,68 71:14,28,111 72:65,28,70 73:65,68,14 74:75,63,42 75:74,31,67 76:74,67,36 77:39,46,84 78:42,5,38 79:8,42,5 80:28,26,66 81:83,85,90 82:84,90,101 83:84,85,88 84:83,90,104 85:83,82,90 86:24,47,3 87:24,3,47 88:90,103,89 89:90,85,101 90:89,83,104 91:15,92,66 92:15,45,66 93:83,90,104 94:82,90,83 95:101,104,85 96:85,88,104 97:98,85,104 98:97,84,82 99:84,82,90 100:82,90,83 101:104,89,85 102:83,82,101 103:83,90,88 104:101,83,89 105:90,83,98 106:102,84,90 107:94,98,90 108:107,94,106 109:102,94,106 110:102,112,109 111:112,113,102 112:111,94,119 113:111,98,109 114:115,112,111 115:114,112,120 116:114,109,111 117:102,100,101 118:107,111,102 119:111,114,98 120:112,98,109`;
const ten=Object.fromEntries(TEN.split(/\s+/).map(s=>{const[i,a]=s.split(':');return[i,a.split(',')]}));

/* Loại mối nguy: hai tình huống chung loại thì không lấy dấu hiệu của nhau làm đáp án nhiễu */
const LOAI={nguoi:'1 2 3 7 13 32 33 74 75 76 86 104 105 107 119 120',xedap:'8 13 37 74',xemay:'5 36 38 40 42 78 79',nhanh:'4 8 10 16 22 36 37 39 41 77 78 79 106 27 12 42 84 83 54 61 60 50 23 24 97',khuat:'1 3 4 10 16 22 23 38 40 53 95 65 68 70 71 72 73 114 115 116 36 37 8 64',khach:'3 25 86 87 104 105 24',vuot:'6 9 17 34 44 45 46 56 11 100 51 47 91 98 41 12',lan:'5 6 9 11 17 25 34 35 45 48 49 50 54 55 59 60 61 88 99 100 23 24 43 44 85 92 108 64 69 94 118 51 53',re:'10 12 16 41 42 77 83 84 85 92 102 106 88 99 94 107 108 118 80 29 100 48 44',dung:'3 7 15 21 23 24 52 81 82 86 87 89 93 96 97 103 104 105 109 117 28 29 107 110 111 112 119 120 58 83 106 108',cua:'18 19 20 104 105 86 23 24 1 87 103',nguoc:'9 11 14 19 44 51 53 62 64 69 17',cong:'64 65 69 70 71 73 113 91',mu:'65 68 72 73 114 115 116 95 70 71',xau:'28 29 80 94 112 68 55 118 91',thicong:'26 43 55 57 58 118 94 14 110 23 24',suc:'30 31 63 67',hang:'66 90 101 55 118 11',den:'27 78 97 98',uutien:'47 62 46 56',hep:'14 44 110 111 11',xinhan:'62 12 58 86 83 84 85 106 89 48 49 59 42 41 43 46 56 25 92 23 24 116',lui:'21 52',dong:'20 108 109 7 119 33'};
const loai=i=>Object.keys(LOAI).filter(k=>LOAI[k].split(' ').includes(String(i)));
/* Dấu hiệu đủ rõ, đứng riêng vẫn hiểu được: dùng làm đáp án nhiễu */
const RO={g:[1,2,3,4,5,6,8,10,11,12,13,14,17,18,19,20,21,24,25,26,28,29,31,32,33,34,42,44,45,46,47,54,64,67,69,71,84,85,86,90,91,97,101,102,111],
t:[1,2,5,6,8,10,11,13,14,15,17,18,20,21,22,25,26,27,31,32,33,34,36,38,39,41,42,44,47,50,51,52,54,62,63,66,67,74,78,83,84,85,86,90,91,92,97,102,104,109]};
/* Hai dấu hiệu của chính tình huống này quá giống nhau, không đem ra bẫy lẫn nhau */
const LAN=new Set([6,7,15,19,23,46,51,56,58,62,64,65,68,69,70,71,72,73,75,81,87,88,90,95,96,102,103,107,114,115,116,117,120]);

/* Cách xử lý sai, soạn theo từng loại */
const SAI={
nguoi:['Bấm còi liên tục và giữ nguyên tốc độ để người đi bộ dừng lại','Tăng tốc đi qua trước khi họ kịp bước ra','Đánh lái gấp sang phần đường ngược chiều để vòng qua'],
haibanh:['Bấm còi dồn dập và tăng tốc để đi qua trước','Giữ nguyên tốc độ vì xe hai bánh phải tự tránh ô tô','Đánh lái gấp sang trái để vòng qua đầu xe đó'],
nhanh:['Tăng tốc để qua trước khi xe kia kịp ra','Giữ nguyên tốc độ vì mình đang đi trên đường chính','Đánh lái gấp sang phần đường ngược chiều để tránh'],
vuot:['Tăng tốc để không cho xe đó vượt','Đánh lái sang trái để chặn đường xe đó','Phanh gấp ngay trước đầu xe đó'],
truocvuot:['Tăng tốc bám theo để vượt cùng','Bám sát xe đó để không bị xe khác chen vào','Lấn sang làn ngược chiều để nhìn cho rõ'],
lan:['Tăng tốc lấp khoảng trống để xe đó không vào được','Giữ nguyên tốc độ và bấm còi buộc xe đó quay về làn cũ','Đánh lái gấp sang bên cạnh mà không quan sát gương'],
nguoc:['Giữ nguyên tốc độ, nháy đèn pha buộc xe kia tránh','Đánh lái sang trái để vòng qua xe kia','Tăng tốc đi qua thật nhanh trước khi xe kia tới'],
truoc:['Bám sát xe trước để không bị xe khác chen vào','Tăng tốc vượt ngay mà không cần quan sát','Giữ nguyên tốc độ và bấm còi thúc xe trước'],
re:['Tăng tốc vượt lên trước khi xe đó kịp chuyển hướng','Bám sát đuôi xe đó để đi theo cho nhanh','Giữ nguyên tốc độ và bấm còi thúc xe đó đi nhanh hơn'],
cua:['Đi sát xe đang đỗ để nhường chỗ cho xe ngược chiều','Giữ nguyên tốc độ và bấm còi để họ đóng cửa lại','Tăng tốc đi qua trước khi cửa mở hết'],
lui:['Tiến lên sát đuôi xe đó rồi bấm còi','Tăng tốc vượt qua trước khi xe đó lùi tới','Giữ nguyên tốc độ vì xe lùi phải tự tránh'],
cong:['Giữ nguyên tốc độ, cắt cua sang phần đường ngược chiều','Tăng tốc để ra khỏi đoạn cong nhanh hơn','Vượt xe khác ngay trong đoạn cong'],
mu:['Tăng tốc để sớm ra khỏi đoạn khó nhìn','Bám sát đuôi xe trước để dễ thấy đường','Giữ nguyên tốc độ và đi vào giữa đường'],
duong:['Phanh gấp khi đã vào đoạn đường xấu','Tăng tốc để qua đoạn đường xấu thật nhanh','Đánh lái gấp sang trái rồi sang phải để né'],
thicong:['Tăng tốc đi qua khu vực thi công cho nhanh','Đi vào phần đường đã rào chắn vì ngắn hơn','Giữ nguyên tốc độ và bấm còi để công nhân tránh'],
suc:['Bấm còi liên tục và lao tới để con vật sợ mà chạy','Tăng tốc đi qua trước khi con vật tới gần','Đánh lái gấp sang phần đường ngược chiều để vòng qua'],
hang:['Bám sát xe chở hàng để dễ quan sát','Tăng tốc chạy song song với xe chở hàng','Đánh lái gấp sang bên cạnh mà không quan sát gương'],
uutien:['Tăng tốc chạy trước để khỏi cản đường','Giữ nguyên làn và tốc độ, để xe cứu thương tự tìm đường','Đợi xe cứu thương qua rồi bám theo sau cho nhanh'],
xanh:['Tăng tốc ngay khi đèn vừa chuyển xanh','Bấm còi thúc xe khác rồi đi ngay','Cho xe lăn bánh trước khi đèn chuyển xanh'],
vach:['Lách lên đứng trước vạch dừng','Bấm còi thúc xe trước đi tiếp','Chuyển làn vượt lên để qua đèn'],
vang:['Tăng tốc bám theo để kịp qua đèn','Bấm còi thúc xe trước đi nhanh hơn','Chuyển làn vượt lên để qua đèn trước']};
const XL={nguoi:'1 2 3 7 32 33 75 76 104 105 107 120',haibanh:'8 13 36 37 38 40 42 74 78 79',nhanh:'4 10 16 22 39 41 77',vuot:'6 17 34 45 46 56',truocvuot:'9 44',lan:'5 11 25 35 48 49 50 54 55 59 60 61 99 100',nguoc:'14 51 53 62',truoc:'15 23 24 81 82 86 87 88 89 93 94 95 96 103 108 109 110 111 117 118 119',re:'12 83 84 85 92 102 106',cua:'18 19 20',lui:'21 52',cong:'64 69 70 71 73 113',mu:'65 68 72 114 115 116',duong:'28 29 80 112',thicong:'26 43 57 58',suc:'30 31 63 67',hang:'66 90 91 101',uutien:'47',xanh:'27',vach:'97',vang:'98'};

/* Dấu hiệu chỉ bối cảnh phải sai với cả hình vẽ: 'khu dân cư' không đi với hình phố, 'nông thôn' chỉ đi với hình phố */
const PHO=new Set('1 3 4 7 10 12 13 16 18 19 20 21 22 24 25 27 32 33 36 37 39 41 42 75 76 77 78 83 84 86 87 97 98 102 104 105 106 107 119 120'.split(' ').map(Number));
const hopHinh=(f,i,k)=>f!=='g'||(k===32?!PHO.has(i):k===67?PHO.has(i):true);
const chung=(a,b)=>loai(a).some(k=>loai(b).includes(k));
const out={},err=[];let dem={g:{},t:{}};
for(let i=1;i<=120;i++){
  const d=D[i],q=[d.n,...ten[i].map(k=>D[k].n)];
  const nhieu=(f)=>{const kia=f==='g'?'t':'g',r=[d[f]];if(!LAN.has(i))r.push(d[kia]);
    /* ưu tiên dấu hiệu ít dùng để các câu không lặp mãi một kiểu; thứ tự cố định theo số câu */
    const ds=RO[f].filter(k=>k!==i&&hopHinh(f,i,k)&&!chung(i,k)&&!r.includes(D[k][f])).sort((a,b)=>(dem[f][a]||0)-(dem[f][b]||0)||((a*37+i*11)%101)-((b*37+i*11)%101));
    const vatDung=new Set();
    for(const k of ds){if(r.length===4)break;if(loai(k).some(x=>vatDung.has(x)))continue;loai(k).forEach(x=>vatDung.add(x));r.push(D[k][f]);dem[f][k]=(dem[f][k]||0)+1}
    return r};
  const c=Object.keys(XL).filter(k=>XL[k].split(' ').includes(String(i)));if(c.length!==1)err.push('xử lý '+i+' '+c);
  out[i]={q:[q,nhieu('g'),nhieu('t'),[d.x,...SAI[c[0]]]]};
  if(!loai(i).length)err.push('chưa có loại '+i);
  out[i].q.forEach((o,p)=>{if(o.length!==4||new Set(o).size!==4)err.push(`câu ${i}.${p+1}: ${o.length} đáp án`)});
}
const co=BAI.flatMap(b=>b[3]).sort((a,b)=>a-b);if(co.length!==120||co.some((x,k)=>x!==k+1))err.push('bài học thiếu hoặc trùng số');
if(err.length){console.error(err.join('\n'));process.exit(1)}
if(process.argv.includes('--so')){const so=(f,t)=>Object.keys(D).find(k=>D[k][f]===t&&RO[f].includes(+k))||'*';for(let i=1;i<=120;i++)console.log(i+' g:'+out[i].q[1].slice(1).map(t=>so('g',t))+' t:'+out[i].q[2].slice(1).map(t=>so('t',t)))}
if(process.argv.includes('--xem'))for(let i=1;i<=120;i++)console.log(i+' '+out[i].q.slice(0,3).map(o=>o.join(' / ')).join('\n   '));
fs.writeFileSync(path.join(dir,'tinh-huong.json'),JSON.stringify({nguon:'Phụ lục I, Thông tư 17/2026/TT-BXD ngày 29/4/2026 của Bộ Xây dựng',cau:Object.fromEntries(Object.entries(out).map(([i,o])=>[i,o.q]))}));

/* Chèn lộ trình và bảng tra cứu vào index.html */
const f=path.join(dir,'index.html');if(fs.existsSync(f)){
  const NHOM=[['hb','Người đi bộ, xe đạp, xe máy','Đối tượng dễ bị thương nhất, hay xuất hiện từ chỗ khuất','<path d="M24 4 46 43H2Z" fill="#ffd21f" stroke="#d0202e" stroke-width="4.5" stroke-linejoin="round"/><circle cx="24" cy="19" r="3.2" fill="#111"/><path d="M24 23v8M24 31l-5 7M24 31l5 7M18 27h12" stroke="#111" stroke-width="3.2" stroke-linecap="round"/>'],
  ['oto','Ô tô khác quanh bạn','Vượt, nhập làn, đi ra từ nhánh, dừng, mở cửa','<path d="M24 4 46 43H2Z" fill="#ffd21f" stroke="#d0202e" stroke-width="4.5" stroke-linejoin="round"/><path d="M24 17v22M14.5 29h19" stroke="#111" stroke-width="5"/>'],
  ['duong','Mặt đường, thời tiết, vật cản','Đường cong, sương mù, thi công, gia súc','<path d="M24 4 46 43H2Z" fill="#ffd21f" stroke="#d0202e" stroke-width="4.5" stroke-linejoin="round"/><path d="M20 38q-6-6 2-11t3-10" fill="none" stroke="#111" stroke-width="4.5"/>'],
  ['truoc','Xe ngay phía trước','Phanh, rẽ, tránh vật cản. Phần lớn xử lý: giảm tốc, giữ khoảng cách','<circle cx="24" cy="24" r="22" fill="#0b62b4"/><path d="M13 32V21l4-7h14l4 7v11Z" fill="#fff"/><circle cx="17.5" cy="26" r="2.6" fill="#d0202e"/><circle cx="30.5" cy="26" r="2.6" fill="#d0202e"/>']];
  const lt=NHOM.map(([k,t,s,svg],j)=>{const bs=BAI.filter(b=>b[1]===k);return `<details class="nhom" data-g="${k}"${j?'':' open'}><summary><svg viewBox="0 0 48 48" aria-hidden="true">${svg}</svg><span class="nt"><b>${t}</b><small>${s}</small></span><span class="nc">${bs.flatMap(b=>b[3]).length} tình huống</span></summary><ul>\n${bs.map(b=>`<li><a href="#bai-${b[0]}" data-r="${b[3].join()}"><i class="ring"></i><b>${b[2]}</b><span>${b[3].length} tình huống</span></a></li>`).join('\n')}\n</ul></details>`}).join('\n');
  const tb=[[1,30],[31,60],[61,90],[91,120]].map(([a,b])=>`<details class="hoi rong"><summary>Tình huống ${a} đến ${b}</summary><div class="tw"><table class="tbl tra"><thead><tr><th scope="col">Số</th><th scope="col">Tên tình huống</th><th scope="col">Dấu hiệu gián tiếp</th><th scope="col">Dấu hiệu trực tiếp</th><th scope="col">Phương án xử lý</th></tr></thead><tbody>\n${Array.from({length:b-a+1},(_,k)=>a+k).map(i=>`<tr><td><a href="#so-${i}" aria-label="Mở tình huống ${i}">${i}</a></td><td data-l="Tên"><b>${D[i].n}</b></td><td data-l="Gián tiếp">${D[i].g}</td><td data-l="Trực tiếp">${D[i].t}</td><td data-l="Xử lý">${D[i].x}</td></tr>`).join('\n')}\n</tbody></table></div></details>`).join('\n');
  let h=fs.readFileSync(f,'utf8');
  for(const[m,v]of[['LO-TRINH',lt],['TRA-CUU',tb]]){const re=new RegExp(`<!--${m}-->[\\s\\S]*?<!--/${m}-->`);if(!re.test(h))throw Error('thiếu mốc '+m);h=h.replace(re,()=>`<!--${m}-->\n${v}\n<!--/${m}-->`)}
  fs.writeFileSync(f,h);
}
console.log('Xong 120 tình huống, 480 câu hỏi');
