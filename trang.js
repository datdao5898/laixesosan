/* Nút "Cỡ chữ, nền" cho các trang đọc. Lưu chung khóa lt600 với /ly-thuyet/, chỉ đổi hai mục co và nen. */
(function(){
  var hd=document.querySelector('.hd');if(!hd||!window.giaoDien)return;
  function doc(){try{return JSON.parse(localStorage.getItem('lt600'))||{}}catch(e){return{}}}
  var o=doc();
  var d=document.createElement('details');d.className='set';
  d.innerHTML='<summary>Cỡ chữ, nền</summary><div><p id="coT">Cỡ chữ</p><div class="seg" data-s="co" role="group" aria-labelledby="coT"><button type="button" data-v="0">Vừa</button><button type="button" data-v="1">Lớn</button><button type="button" data-v="2">Rất lớn</button></div><p id="nenT">Màu nền</p><div class="seg" data-s="nen" role="group" aria-labelledby="nenT"><button type="button" data-v="">Sáng</button><button type="button" data-v="toi">Tối</button><button type="button" data-v="may">Theo máy</button></div></div>';
  hd.appendChild(d);
  function ve(){giaoDien(o);d.querySelectorAll('.seg').forEach(function(g){var v=String(o[g.dataset.s]||(g.dataset.s==='co'?0:''));g.querySelectorAll('button').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.v===v)})})}
  d.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;var s=b.parentNode.dataset.s;o=doc();o[s]=s==='co'?+b.dataset.v:b.dataset.v;try{localStorage.setItem('lt600',JSON.stringify(o))}catch(x){}ve()});
  document.addEventListener('click',function(e){if(d.open&&!d.contains(e.target))d.open=false});
  addEventListener('keydown',function(e){if(e.key==='Escape')d.open=false});
  addEventListener('pageshow',function(e){if(e.persisted){o=doc();ve()}});
  var m=matchMedia('(prefers-color-scheme:dark)');if(m.addEventListener)m.addEventListener('change',ve);
  ve();
})();
