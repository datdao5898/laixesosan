/* Đăng nhập bằng Google và giữ tiến độ học trên mọi máy. Dùng cho trang lái (bản thường, v2), lý thuyết, mô phỏng.
   Không đăng nhập thì mọi thứ vẫn chạy như cũ, tiến độ chỉ nằm trong trình duyệt. Phần máy chủ: functions/api/[[duong]].js */
(function(){
  /* Mã ứng dụng Google, được phép công khai. Chưa có thì không hiện nút trên trang thật */
  var MA='315323705822-ps0nut96kk4a73vtk901m77kcvvlo69h.apps.googleusercontent.com';
  var thu=/^(localhost|127\.0\.0\.1)$/.test(location.hostname);
  if(!MA&&thu)MA='thu-tren-may';
  if(!MA)return;

  var D=document,lai=D.getElementById('mucHoc'),hd=D.querySelector('.hd'),h=null,nguoi=null,ban=0,nut=[],dang=false,hen=0,PHAN=['done','lt','mp'];
  function lay(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}}
  function ghi(k,v){try{v===null?localStorage.removeItem(k):localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
  function dem(ten,p){try{(window.dataLayer=window.dataLayer||[]).push(Object.assign({event:ten},p))}catch(e){}}
  function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}

  /* ---- Tiến độ: mỗi phần là bảng khóa → giá trị ---- */
  function trenMay(){
    var d={},a=lay('sts-done')||[],l=lay('lt600')||{},m=lay('mp120')||{};if(Array.isArray(a))a.forEach(function(k){d[k]=1});
    return{done:d,lt:l.d||{},mp:m.d||{}};
  }
  function tuMang(du){var d={};(du.done||[]).forEach(function(k){d[k]=1});return{done:d,lt:du.lt||{},mp:du.mp||{}}}
  function raMang(x){return{done:Object.keys(x.done),lt:x.lt,mp:x.mp}}
  function giong(a,b){return JSON.stringify(a)===JSON.stringify(b)}
  /* Gộp ba phía: chỗ nào máy này vừa đổi so với lần gộp trước thì lấy máy này, còn lại lấy máy chủ. Máy này thiếu không có nghĩa là đã xóa */
  function gop(goc,may,chu,xoa){
    var r={};PHAN.forEach(function(p){var o=xoa[p]?{}:Object.assign({},chu[p]),M=may[p],G=goc[p]||{};
      Object.keys(M).forEach(function(k){if(!(k in o)||!giong(M[k],G[k]))o[k]=M[k]});r[p]=o});return r;
  }
  function khac(a,b){return PHAN.some(function(p){var x=a[p],y=b[p],i=Object.keys(x);return i.length!==Object.keys(y).length||i.some(function(k){return!giong(x[k],y[k])})})}
  function nhan(r){
    /* Mỗi trang giữ tiến độ của mình trong bộ nhớ, nên phải báo cho trang; phần của trang khác thì ghi thẳng */
    var f=window.tkNhan||{},v=trenMay();
    if(f.done)f.done(Object.keys(r.done));else if(khac({done:v.done,lt:{},mp:{}},{done:r.done,lt:{},mp:{}}))ghi('sts-done',Object.keys(r.done));
    [['lt','lt600'],['mp','mp120']].forEach(function(q){if(f[q[0]])f[q[0]](r[q[0]]);else{var s=lay(q[1])||{};if(!giong(s.d||{},r[q[0]])){s.d=r[q[0]];ghi(q[1],s)}}});
    ghi('tk-goc',r);ghi('tk-xoa',null);
  }
  function api(duong,b,them){
    return fetch('/api/'+duong,Object.assign({method:b?'POST':'GET',credentials:'same-origin',headers:b?{'Content-Type':'application/json'}:{}},b?{body:JSON.stringify(b)}:{},them||{}))
      .then(function(r){return r.json().catch(function(){return{}}).then(function(j){return{ma:r.status,j:j}})});
  }
  function luu(chu,lan){
    var r=gop(lay('tk-goc')||{},trenMay(),chu,lay('tk-xoa')||{});
    if(!khac(r,chu)){nhan(r);return Promise.resolve()}
    return api('luu',{ban:ban,du:raMang(r)}).then(function(x){
      if(x.ma===409&&lan<4){ban=x.j.ban;return luu(tuMang(x.j.du),lan+1)}
      if(x.ma!==200)throw x.ma;ban=x.j.ban;nhan(r);
    });
  }
  function dongBo(){
    if(!nguoi||dang)return Promise.resolve();dang=true;
    return api('toi').then(function(x){
      if(x.ma===401){thoat();return}
      if(x.ma!==200)throw x.ma;nguoi=x.j.nguoi;ban=x.j.ban;ve();return luu(tuMang(x.j.du),0);
    }).catch(function(){}).then(function(){dang=false;veHop()});
  }
  /* Rời trang thì gửi phần vừa học. Không kịp thì lần mở sau gộp tiếp */
  function guiNhanh(){
    if(!nguoi||dang||!ban&&ban!==0)return;var g=lay('tk-goc');if(!g||lay('tk-xoa'))return;var r=gop(g,trenMay(),g,{});if(!khac(r,g))return;
    api('luu',{ban:ban,du:raMang(r)},{keepalive:true}).then(function(x){if(x.ma===200){ban=x.j.ban;ghi('tk-goc',r)}}).catch(function(){});
  }
  D.addEventListener('visibilitychange',function(){if(D.visibilityState==='hidden')guiNhanh();else if(nguoi&&Date.now()-hen>60000){hen=Date.now();dongBo()}});
  window.tkXoa=function(p){if(!nguoi)return;var x=lay('tk-xoa')||{};x[p]=1;ghi('tk-xoa',x);dongBo()};

  /* ---- Đăng nhập ---- */
  function vao(j){nguoi=j.nguoi;ban=j.ban;ghi('tk',{ten:nguoi.ten});dem('login',{method:'google',is_new:!!j.moi});ve();return luu(tuMang(j.du),0).catch(function(){}).then(veHop)}
  function thoat(){nguoi=null;ghi('tk',null);ghi('tk-goc',null);ghi('tk-xoa',null);ve();veHop()}
  function taiGoogle(){
    if(window.google&&google.accounts)return Promise.resolve();
    return new Promise(function(ok,hong){var s=D.createElement('script');s.src='https://accounts.google.com/gsi/client?hl=vi';s.async=true;s.onload=ok;s.onerror=function(){s.remove();hong()};D.head.appendChild(s)});
  }
  function hienNutGoogle(){
    var o=h.querySelector('.tk-g');if(!o||o.dataset.co)return;o.dataset.co=1;o.textContent='Đang mở nút đăng nhập...';
    taiGoogle().then(function(){
      o.textContent='';google.accounts.id.initialize({client_id:MA,ux_mode:'popup',callback:function(c){
        bao('Đang đăng nhập...');api('dang-nhap',{the:c.credential}).then(function(x){if(x.ma!==200)throw x.ma;return vao(x.j)}).catch(function(){bao('Chưa đăng nhập được. Bạn thử lại giúp nhé.',1);dem('login_error')});
      }});
      google.accounts.id.renderButton(o,{type:'standard',theme:'outline',size:'large',text:'signin_with',locale:'vi',width:280});
    }).catch(function(){delete o.dataset.co;o.textContent='';bao('Không mở được nút của Google. Bạn kiểm tra mạng rồi mở lại hộp này.',1)});
  }
  function bao(t,loi){var p=h&&h.querySelector('.tk-bao');if(p){p.textContent=t;p.classList.toggle('loi',!!loi)}}

  /* ---- Hộp tài khoản ---- */
  var css=D.createElement('style');css.textContent=
  '#taiKhoan{--g-nen:var(--bg,var(--nen,#0f151b));--g-chu:var(--ink);--g-mo:var(--dim);--g-vien:var(--line);--g-chon:var(--blue,var(--amber));--g-tren:var(--onblue,#1d1600);width:min(430px,calc(100vw - 24px));max-height:calc(100dvh - 24px);padding:20px;border:1px solid var(--g-vien);border-radius:14px;background:var(--g-nen);color:var(--g-chu);font-size:16px;line-height:1.5;white-space:normal;text-align:left}'+
  '#taiKhoan::backdrop{background:rgba(7,10,13,.6)}#taiKhoan *{box-sizing:border-box}#taiKhoan h2{font-size:22px;line-height:1.25;margin:0 70px 10px 0;overflow-wrap:anywhere}#taiKhoan h2:focus{outline:none}#taiKhoan p{margin:0 0 12px;max-width:none}'+
  '#taiKhoan button{font:inherit;font-weight:600;color:inherit;min-height:44px;padding:0 16px;border:1.5px solid var(--g-vien);border-radius:10px;background:none;cursor:pointer}#taiKhoan .tk-dong{position:absolute;right:14px;top:14px;min-height:36px;padding:0 12px;font-size:14px}'+
  '#taiKhoan .tk-hang{display:flex;flex-wrap:wrap;gap:8px}#taiKhoan .tk-chinh{background:var(--g-chon);border-color:var(--g-chon);color:var(--g-tren)}#taiKhoan .tk-ghi{font-size:14px;color:var(--g-mo);margin:14px 0 0}#taiKhoan .tk-ghi a{color:inherit}'+
  '#taiKhoan ul{list-style:none;margin:0 0 16px;padding:0;border-top:1px solid var(--g-vien)}#taiKhoan li{display:flex;justify-content:space-between;gap:12px;padding:9px 0;border-bottom:1px solid var(--g-vien)}#taiKhoan li b{font-variant-numeric:tabular-nums}'+
  '#taiKhoan .tk-g{min-height:44px;color-scheme:light}#taiKhoan .tk-bao:empty{display:none}#taiKhoan .tk-bao{margin:12px 0 0}#taiKhoan .tk-bao.loi{color:#e0523f;font-weight:600}'+
  '.hd .tk-mo{margin-left:auto;min-height:44px;padding:0 14px;border:1.5px solid var(--line);border-radius:10px;background:none;font-weight:600;max-width:150px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.hd .g-mo+.tk-mo,.hd .tk-mo+.g-mo{margin-left:0}#mucHoc .tk-mo{max-width:130px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}'+
  '.tk-link{border:0;padding:0;background:none;color:var(--blue,var(--amber));text-decoration:underline;font:inherit;cursor:pointer}@media(max-width:720px){.hd .tk-mo,#mucHoc .tk-mo{display:none}}';
  D.head.appendChild(css);
  function so(){var m=trenMay();return[['Bài lái đã xong',Object.keys(m.done).length],['Câu lý thuyết đã làm',Object.keys(m.lt).length+' / 600'],['Tình huống mô phỏng đã học',Object.keys(m.mp).length+' / 120']]}
  function veHop(){
    if(!h)return;
    h.innerHTML=nguoi?'<h2 id="tkTen" tabindex="-1">Chào '+esc(nguoi.ten)+'</h2><button class="tk-dong">Đóng</button><p>Đang đăng nhập bằng '+esc(nguoi.email||'Google')+'. Tiến độ học được lưu trên mọi thiết bị.</p><ul>'+so().map(function(x){return'<li>'+x[0]+'<b>'+x[1]+'</b></li>'}).join('')+'</ul>'+
      '<div class="tk-hang">'+(nguoi.admin?'<a class="tk-link" href="/quan-tri/" style="align-self:center;margin-right:auto">Xem người học</a>':'')+'<button class="tk-ra">Đăng xuất</button><button class="tk-xoa">Xóa tài khoản</button></div><p class="tk-bao" role="status"></p>'
      :'<h2 id="tkTen" tabindex="-1">Lưu tiến độ học</h2><button class="tk-dong">Đóng</button><p>Đăng nhập để tiến độ bài lái, lý thuyết và mô phỏng luôn theo bạn trên mọi thiết bị. Chưa đăng nhập, bạn vẫn học được toàn bộ nội dung.</p><div class="tk-g"></div><p class="tk-bao" role="status"></p>'+
      '<p class="tk-ghi">Trang chỉ nhận tên và email từ Google, không biết mật khẩu của bạn. Bạn có thể xóa tài khoản bất cứ lúc nào. Xem <a href="/chinh-sach-bao-mat.html" target="_blank" rel="noopener">chính sách bảo mật</a>.</p>';
    h.querySelector('.tk-dong').onclick=function(){h.close()};
    if(!nguoi){if(h.open)hienNutGoogle();return}
    h.querySelector('.tk-ra').onclick=function(){bao('Đang đăng xuất...');dongBo().then(function(){return api('dang-xuat',{})}).then(function(x){if(x.ma!==200)throw 0;thoat()}).catch(function(){bao('Chưa đăng xuất được. Bạn thử lại giúp nhé.',1)})};
    var x=h.querySelector('.tk-xoa');x.onclick=function(){
      if(!x.dataset.chac){x.dataset.chac=1;x.textContent='Bấm lần nữa để xóa';bao('Xóa tên, email và tiến độ khỏi máy chủ. Bài đã học trong trình duyệt này vẫn còn.');return}
      bao('Đang xóa...');api('xoa',{}).then(function(r){if(r.ma!==200)throw 0;dem('account_deleted');thoat();bao('Đã xóa tài khoản.')}).catch(function(){bao('Chưa xóa được. Bạn thử lại giúp nhé.',1)})};
  }
  function mo(){
    if(!h){h=D.createElement('dialog');h.id='taiKhoan';h.setAttribute('aria-labelledby','tkTen');D.body.appendChild(h);
      /* Phím gõ trong hộp không được lọt ra phần lái */
      ['keydown','keyup','keypress'].forEach(function(t){h.addEventListener(t,function(e){e.stopPropagation()})});
      h.addEventListener('close',function(){window.gopYMo=false;if(lai&&D.activeElement)D.activeElement.blur()});h.addEventListener('click',function(e){if(e.target===h)h.close()})}
    if(h.open)return;window.dispatchEvent(new Event('blur'));window.gopYMo=true;h.showModal();veHop();h.querySelector('h2').focus();dem('login_open');if(nguoi)dongBo();
  }
  function them(cha,lop,truoc){if(!cha)return;var b=D.createElement('button');b.type='button';b.className=lop;b.onclick=mo;truoc?cha.insertBefore(b,truoc):cha.appendChild(b);nut.push(b)}
  function ve(){nut.forEach(function(b){b.textContent=nguoi?nguoi.ten:'Đăng nhập';b.title=nguoi?'Tài khoản của '+nguoi.ten:''})}
  function dat(){
    if(lai){them(lai,'tk-mo');them(D.querySelector('#menu nav'),'tk-link')}
    else if(hd){them(hd,'tk-mo',hd.querySelector('.set'));var r=D.getElementById('reset');if(r){var p=D.createElement('p');p.className='small dim';p.textContent='Tài khoản giữ tiến độ trên mọi máy: ';r.closest('p').after(p);them(p,'tk-link')}}
    var t=lay('tk');if(t){nguoi={ten:t.ten||'Tài khoản',email:''};hen=Date.now();setTimeout(dongBo,lai?2500:300)}ve();
  }
  /* Chạy sau gop-y.js để nút nằm sau nút Góp ý */
  setTimeout(dat,0);
})();
