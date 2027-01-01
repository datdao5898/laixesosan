/* ---------- Dải menu phía trên khung lái ----------
   Nằm ngoài khung hình nên không che đường. Bảng con mở xuống chỉ phủ phần trần xe hoặc trời; nhìn từ trên cao thì khung lái lùi xuống nhường chỗ.
   Xe tạm dừng khi bảng đang mở. */
const HOC={
  lai:()=>[...LESSONS.map((l,i)=>({so:i+1,ten:l.name,bai:l})),{so:'',ten:FREE.name,bai:FREE}],
  sahinh:()=>[{so:'★',ten:'Thi thử đủ 11 bài',bai:EXAM_FULL,cach:'/huong-dan#cham-diem',chu:'Cách chấm'},
    ...[['start','Xuất phát','xuat-phat'],['ped','Nhường người đi bộ','dung-xe-nhuong-nguoi-di-bo'],['hill','Dừng, khởi hành ngang dốc','dung-khoi-hanh-ngang-doc'],['vet','Vệt bánh xe, vuông góc','vet-banh-xe-duong-vong-vuong-goc'],['light','Ngã tư có đèn','nga-tu-den-tin-hieu'],['curve','Đường vòng quanh co','duong-vong-quanh-co'],['doc','Ghép xe dọc','ghep-xe-doc'],['ngang','Ghép xe ngang','ghep-xe-ngang'],['rail','Chỗ có đường sắt','duong-sat'],['gear','Thay đổi số','thay-doi-so'],['finish','Kết thúc','ket-thuc'],['danger','Tình huống nguy hiểm','tinh-huong-nguy-hiem']]
      .map(([k,ten,slug])=>({so:ST[k].no||'!',ten,bai:EXAM_SINGLES.find(l=>l.id==='exam-'+k),cach:'/sa-hinh/'+slug,chu:'Cách làm'}))],
  duong:()=>[{so:'★',ten:DUONG.name,bai:DUONG},{so:'★',ten:DUONG_DAI.name,bai:DUONG_DAI},...DUONG_LE.map((l,i)=>({so:i+1,ten:l.name,bai:l}))],
  lythuyet:()=>[['Học theo từng bài','#loTrinh'],['60 câu điểm liệt','#on-liet'],['Biển báo, vạch kẻ đường','#on-5'],['Quy tắc giao thông','#on-1'],['Sa hình và tình huống','#on-6'],['Ôn lại câu làm sai','#on-sai'],['Thi thử 30 câu','']].map(([ten,h])=>({ten,di:'/ly-thuyet/'+h})),
  mophong:()=>[['Học theo nhóm tình huống','#loTrinh'],['Xem cả 120 tình huống','#tat-ca'],['Ôn lại chỗ làm sai','#on-sai']].map(([ten,h])=>({ten,di:'/120-tinh-huong-mo-phong/'+h})),
  huongdan:()=>[{ten:'Phím bấm và cách dùng',lam:()=>openWelcome()},{ten:'Điểm bám côn là gì',di:'/huong-dan#diem-bam'},{ten:'Các bước nổ máy, xuất phát',di:'/huong-dan#xuat-phat'},{ten:'Cách chấm điểm sa hình',di:'/huong-dan#cham-diem'},{ten:'Câu hỏi thường gặp',di:'/huong-dan#hoi-dap'},{ten:'Bản cũ (v1), chạy nhẹ hơn',di:'/v1/'}],
};
const LOI_BANG={lai:'Chọn bài để tập ngay trên sân',sahinh:'Bấm tên bài để vào lái, bấm Cách làm để xem các bước và video',duong:'Chạy trên phố có xe cộ, loa trên xe báo bài và chấm điểm',lythuyet:'Bộ 600 câu lý thuyết, mở ở thẻ mới',mophong:'120 tình huống mô phỏng, mở ở thẻ mới',huongdan:'Hướng dẫn và giải đáp'};
let bangMo='';
function dongBang(traVe){
  if(!bangMo)return;const b=document.querySelector(`#mucHoc [data-mo="${bangMo}"]`);bangMo='';$('bangHoc').hidden=true;$('view').style.top='';
  document.querySelectorAll('#mucHoc [data-mo]').forEach(x=>x.setAttribute('aria-expanded','false'));if(traVe)b.focus();else if(document.activeElement)document.activeElement.blur();
}
function moBang(k){
  if(bangMo===k){dongBang();return}
  bangMo=k;$('menu').hidden=true;document.querySelectorAll('#mucHoc [data-mo]').forEach(x=>x.setAttribute('aria-expanded',String(x.dataset.mo===k)));
  $('bangLoi').textContent=LOI_BANG[k];const u=$('bangDs');u.innerHTML='';
  for(const m of HOC[k]()){
    const li=document.createElement('li'),c=document.createElement(m.di?'a':'button'),xong=m.bai&&doneSet.has(m.bai.id);c.className='chinh';
    if(m.so!==undefined){const i=document.createElement('i');i.textContent=xong?'✓':m.so;if(xong){i.className='xong';i.title='Đã làm xong'}c.append(i)}
    const t=document.createElement('span');t.textContent=m.ten;c.append(t);
    if(m.di){c.href=m.di;c.target='_blank';c.rel='noopener';c.addEventListener('click',()=>{track('study_menu',{item:m.di});dongBang()})}
    else c.onclick=()=>{track('study_menu',{item:m.bai?m.bai.id:m.ten});dongBang();if(m.bai)loadLesson(m.bai);else m.lam()};
    if(m.bai&&lesson&&m.bai.id===lesson.id)c.setAttribute('aria-current','true');
    li.append(c);
    if(m.cach){const a=document.createElement('a');a.className='cach';a.href=m.cach;a.target='_blank';a.rel='noopener';a.textContent=m.chu;a.setAttribute('aria-label',m.chu+': '+m.ten);a.addEventListener('click',()=>{track('study_menu',{item:m.cach});dongBang()});li.append(a)}
    u.append(li);
  }
  $('bangHoc').hidden=false;$('view').style.top=opt.view==='top'?44+$('bangHoc').offsetHeight+'px':'';
}
document.querySelectorAll('#mucHoc [data-mo]').forEach(b=>{b.onclick=()=>moBang(b.dataset.mo)});
$('bangDong').onclick=()=>dongBang(true);
document.addEventListener('pointerdown',e=>{if(bangMo&&!e.target.closest('#bangHoc,#mucHoc'))dongBang()});
/* Dải menu vừa bề rộng màn hình dù góc nhìn nào, tên người đăng nhập dài ngắn ra sao; nút Bản cũ luôn thấy */
function vuaDau(){
  if(NG.dt)return;const d=$('dau');d.className='';const o=d.querySelector('.opts');
  for(let i=1;i<9&&(d.scrollWidth>d.clientWidth||o.getBoundingClientRect().right>innerWidth);i++)d.classList.add('gon'+i);
}
addEventListener('resize',vuaDau);
/* Điện thoại không có dải menu: các nút tùy chọn dời vào bảng Menu */
if(NG.dt){document.querySelector('#menuCard .lhead').after(document.querySelector('#dau .opts'));$('optFull').hidden=!document.fullscreenEnabled}
$('optDung').onclick=()=>{$('menu').hidden=true;openWelcome()};
$('optFull').onclick=async()=>{$('menu').hidden=true;try{if(document.fullscreenElement)return await document.exitFullscreen();await document.documentElement.requestFullscreen({navigationUI:'hide'});await screen.orientation.lock('landscape')}catch(e){}};
{const r=new ResizeObserver(vuaDau);r.observe($('mucHoc'));if(!NG.dt)r.observe(document.querySelector('#dau .opts'))}
