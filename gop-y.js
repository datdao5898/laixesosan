/* Nút "Góp ý" và hộp gửi góp ý, dùng chung cho mọi trang (bản cũ, v2, lý thuyết, mô phỏng, các trang đọc).
   Góp ý gửi qua Web3Forms rồi tới hộp thư của người làm trang. Mã dưới đây được phép để công khai:
   nó chỉ gửi được thư tới đúng một hộp thư, không đọc được gì và không lộ địa chỉ thư. */
(function(){
  var MA='82337ebc-2e90-4952-88dc-b82a5375de0c';
  var thu=/^(localhost|127\.0\.0\.1)$/.test(location.hostname);
  /* Chưa có mã thì không hiện nút trên trang thật, để không ai viết góp ý rồi mất */
  if(!MA&&!thu)return;

  var lai=document.getElementById('mucHoc'),hd=document.querySelector('.hd'),h=null;
  var css=document.createElement('style');
  css.textContent=
  '#gopY{--g-nen:var(--bg,var(--nen,#0f151b));--g-chu:var(--ink);--g-mo:var(--dim);--g-vien:var(--line);--g-chon:var(--blue,var(--amber));--g-tren:var(--onblue,#1d1600);'+
  'width:min(460px,calc(100vw - 24px));max-height:calc(100dvh - 24px);padding:0;border:1px solid var(--g-vien);border-radius:14px;background:var(--g-nen);color:var(--g-chu);font-size:16px;line-height:1.5;white-space:normal;overflow:auto;-webkit-user-select:text;user-select:text}'+
  '#gopY::backdrop{background:rgba(7,10,13,.6)}#gopY *{box-sizing:border-box}#gopY [hidden]{display:none!important}'+
  '#gopY form,#gopY .g-xong{display:flex;flex-direction:column;gap:14px;padding:20px}'+
  '#gopY h2{font-size:22px;line-height:1.25;margin:0;padding-right:70px}#gopY p{margin:0;max-width:none}'+
  '#gopY .g-dong{position:absolute;right:14px;top:14px;min-height:36px;padding:0 12px;border:1px solid var(--g-vien);border-radius:8px;background:none;font-size:14px;font-weight:600}'+
  '#gopY fieldset{border:0;margin:0;padding:0;display:flex;flex-wrap:wrap;gap:8px}#gopY legend,#gopY .g-nhan{font-weight:600;padding:0;margin-bottom:6px;display:block}'+
  '#gopY fieldset label{position:relative;flex:1 1 auto;display:grid;place-items:center;min-height:44px;padding:0 12px;border:1.5px solid var(--g-vien);border-radius:10px;font-weight:600;cursor:pointer;text-align:center}'+
  '#gopY fieldset input{position:absolute;opacity:0;inset:0;width:100%;height:100%;margin:0;cursor:pointer}'+
  '#gopY fieldset label:has(:checked){background:var(--g-chon);border-color:var(--g-chon);color:var(--g-tren)}#gopY fieldset label:has(:focus-visible){outline:3px solid var(--g-chon);outline-offset:2px}'+
  '#gopY textarea,#gopY input[type=email]{width:100%;font:inherit;color:inherit;background:transparent;border:1.5px solid var(--g-vien);border-radius:10px;padding:10px 12px}'+
  '#gopY textarea{min-height:120px;resize:vertical;display:block}#gopY input[type=email]{min-height:46px}'+
  '#gopY [aria-invalid=true]{border-color:#e0523f}#gopY .g-ghi{font-size:14px;color:var(--g-mo)}#gopY .g-ghi a{color:inherit}'+
  '#gopY .g-loi{color:#e0523f;font-weight:600}#gopY .g-loi:empty{display:none}#gopY .g-bay{position:absolute;left:-9999px}'+
  '#gopY .g-gui{min-height:50px;border:0;border-radius:10px;background:var(--g-chon);color:var(--g-tren);font-weight:700;font-size:16px}#gopY .g-gui[disabled]{opacity:.6;cursor:default}'+
  '.hd .g-mo{margin-left:auto;min-height:44px;padding:0 14px;border:1.5px solid var(--line);border-radius:10px;background:none;font-weight:600}'+
  'footer .g-mo,.g-link{border:0;padding:0;background:none;color:var(--blue,var(--amber));text-decoration:underline;font:inherit}'+
  '@media(max-width:480px){#gopY fieldset label{padding:0 8px;font-size:15px}#mucHoc button{flex:auto}}@media(max-width:420px){.hd{gap:8px}.hd .g-mo,.hd .set summary{padding:0 10px;font-size:15px}}';
  document.head.appendChild(css);

  function dem(ten,p){try{(window.dataLayer=window.dataLayer||[]).push(Object.assign({event:ten},p))}catch(e){}}

  function dung(){
    h=document.createElement('dialog');h.id='gopY';h.setAttribute('aria-labelledby','gopYTen');
    h.innerHTML='<form novalidate><h2 id="gopYTen">Góp ý cho trang</h2><button type="button" class="g-dong">Đóng</button>'+
      '<fieldset><legend>Bạn muốn</legend>'+['Báo lỗi','Góp ý','Hỏi cách dùng'].map(function(t,i){return'<label><input type="radio" name="loai" value="'+t+'"'+(i===1?' checked':'')+'>'+t+'</label>'}).join('')+'</fieldset>'+
      '<label><span class="g-nhan">Nội dung</span><textarea name="noidung" maxlength="2000" required placeholder="Ví dụ: ở bài ghép ngang, lời nhắc đánh lái hiện hơi trễ"></textarea></label>'+
      '<label><span class="g-nhan">Email của bạn, nếu muốn nhận trả lời</span><input type="email" name="email" autocomplete="email" maxlength="120"></label>'+
      '<input class="g-bay" type="checkbox" name="botcheck" tabindex="-1" aria-hidden="true">'+
      '<p class="g-loi" role="alert"></p><button class="g-gui">Gửi góp ý</button>'+
      '<p class="g-ghi">Thư gửi kèm tên trang, bài đang mở, loại trình duyệt và cỡ màn hình để dễ tìm lỗi. Xem <a href="/chinh-sach-bao-mat.html" target="_blank" rel="noopener">chính sách bảo mật</a>.</p></form>'+
      '<div class="g-xong" hidden><h2 tabindex="-1">Đã gửi, cảm ơn bạn!</h2><p>Nếu bạn có để lại email, chúng tôi sẽ trả lời qua đó.</p><button type="button" class="g-gui">Quay lại trang</button></div>';
    document.body.appendChild(h);
    var f=h.querySelector('form'),x=h.querySelector('.g-xong'),loi=h.querySelector('.g-loi'),gui=f.querySelector('.g-gui'),o=f.noidung,m=f.email;
    /* Phím gõ trong hộp không được lọt ra trang, nếu không chữ "f" sẽ nổ máy, dấu cách sẽ đạp côn */
    ['keydown','keyup','keypress'].forEach(function(t){h.addEventListener(t,function(e){e.stopPropagation()})});
    h.addEventListener('close',function(){window.gopYMo=false;if(!x.hidden){x.hidden=true;f.hidden=false;f.reset()}if(lai&&document.activeElement)document.activeElement.blur()});
    h.addEventListener('click',function(e){if(e.target===h)h.close()});
    h.querySelector('.g-dong').onclick=x.querySelector('button').onclick=function(){h.close()};
    function bao(el,t){loi.textContent=t;[o,m].forEach(function(i){i.removeAttribute('aria-invalid')});if(el){el.setAttribute('aria-invalid','true');el.focus()}}
    o.oninput=m.oninput=function(){if(loi.textContent)bao(null,'')};
    f.onsubmit=function(e){
      e.preventDefault();if(gui.disabled)return;
      var nd=o.value.trim(),em=m.value.trim(),loai=f.loai.value;
      if(nd.length<5)return bao(o,'Bạn viết thêm vài chữ để chúng tôi hiểu ý nhé.');
      if(em&&!m.checkValidity())return bao(m,'Email chưa đúng, bạn xem lại giúp. Có thể để trống.');
      bao(null,'');gui.disabled=true;gui.textContent='Đang gửi...';
      var bai=document.getElementById('lessonName'),d={access_key:MA,subject:'[laixesosan.com] '+loai+': '+nd.replace(/\s+/g,' ').slice(0,60),from_name:'Góp ý laixesosan.com',
        'Loại':loai,'Nội dung':nd,'Trang':location.pathname+location.hash,'Bài đang mở':lai&&bai?bai.textContent.trim():'không','Màn hình':innerWidth+'×'+innerHeight,'Trình duyệt':navigator.userAgent};
      if(em)d.email=em;if(f.botcheck.checked)d.botcheck=true;
      var hen=new AbortController(),t=setTimeout(function(){hen.abort()},20000);
      fetch('https://api.web3forms.com/submit',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(d),signal:hen.signal})
        .then(function(r){return r.json().then(function(j){if(!r.ok||!j.success)throw 0})})
        .then(function(){f.hidden=true;x.hidden=false;x.querySelector('h2').focus();dem('feedback_sent',{kind:loai})})
        .catch(function(){bao(null,'Chưa gửi được. Bạn kiểm tra mạng rồi bấm gửi lại, nội dung vẫn còn ở đây.');dem('feedback_error')})
        .then(function(){clearTimeout(t);gui.disabled=false;gui.textContent='Gửi góp ý'});
    };
  }
  function mo(){
    if(!h)dung();if(h.open)return;
    /* Nhả hết phím đang giữ rồi mới dừng xe: phím nhả lúc hộp đang mở sẽ không tới được phần lái */
    window.dispatchEvent(new Event('blur'));window.gopYMo=true;h.showModal();h.querySelector('textarea').focus();dem('feedback_open');
  }
  function nut(cha){var b=document.createElement('button');b.type='button';b.className='g-mo';b.textContent='Góp ý';b.onclick=mo;cha.appendChild(b);return b}
  if(lai){
    nut(lai);
    /* Điện thoại xoay ngang ẩn dải menu, nên thêm một nút trong danh sách bài */
    var dm=document.querySelector('#menu nav');if(dm){var n2=nut(dm);n2.className='g-link'}
  }
  else{
    if(hd){var b=nut(hd),s=hd.querySelector('.set');if(s)hd.insertBefore(b,s)}
    var ft=document.querySelector('footer');if(ft){ft.appendChild(document.createTextNode(' · '));nut(ft)}
  }
})();
