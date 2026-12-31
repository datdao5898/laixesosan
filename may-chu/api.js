/* Tài khoản người học. index.js gọi onRequest ở đây, dữ liệu nằm trong kho SQLite của Cloudflare (Durable Object Kho).
   GOOGLE_CLIENT_ID khai trong wrangler.jsonc (mã công khai). ADMIN là email được xem trang quản trị, cách nhau dấu phẩy, khai dạng Secret trong Cloudflare để không lộ trong mã nguồn.
   Đăng nhập bằng Google: máy chủ tự kiểm chữ ký của Google, web không bao giờ thấy hay giữ mật khẩu. */
const NGAY=86400,HAN=90*NGAY,COOKIE='__Host-phien';
const LENH=[
  'CREATE TABLE IF NOT EXISTS nguoi(id INTEGER PRIMARY KEY,sub TEXT UNIQUE NOT NULL,email TEXT NOT NULL,ten TEXT NOT NULL,tao INTEGER NOT NULL,cuoi INTEGER NOT NULL,lan INTEGER NOT NULL DEFAULT 1,ban INTEGER NOT NULL DEFAULT 0,du TEXT NOT NULL DEFAULT \'{}\')',
  'CREATE TABLE IF NOT EXISTS phien(ma TEXT PRIMARY KEY,nguoi INTEGER NOT NULL,het INTEGER NOT NULL)',
  'CREATE INDEX IF NOT EXISTS phien_nguoi ON phien(nguoi)',
];
const gio=()=>Math.floor(Date.now()/1000);
const tra=(o,ma=200,them={})=>new Response(JSON.stringify(o),{status:ma,headers:{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store',...them}});
const b64=s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
const hex=b=>[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('');
const bam=async s=>hex(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s)));

/* ---- Kiểm thẻ đăng nhập của Google ---- */
let khoa=null,khoaHet=0;
async function layKhoa(kid){
  if(!khoa||Date.now()>khoaHet||!khoa.some(k=>k.kid===kid)){
    const r=await fetch('https://www.googleapis.com/oauth2/v3/certs');if(!r.ok)throw Error('khoa');
    khoa=(await r.json()).keys;const m=/max-age=(\d+)/.exec(r.headers.get('Cache-Control')||'');khoaHet=Date.now()+Math.min(m?+m[1]:3600,86400)*1000;
  }
  return khoa.find(k=>k.kid===kid);
}
async function kiemThe(the,id){
  const p=String(the).split('.');if(p.length!==3)return null;
  let d,n;try{d=JSON.parse(new TextDecoder().decode(b64(p[0])));n=JSON.parse(new TextDecoder().decode(b64(p[1])))}catch(e){return null}
  if(d.alg!=='RS256')return null;const k=await layKhoa(d.kid);if(!k)return null;
  const key=await crypto.subtle.importKey('jwk',{kty:k.kty,n:k.n,e:k.e,alg:'RS256',ext:true},{name:'RSASSA-PKCS1-v1_5',hash:'SHA-256'},false,['verify']);
  if(!await crypto.subtle.verify('RSASSA-PKCS1-v1_5',key,b64(p[2]),new TextEncoder().encode(p[0]+'.'+p[1])))return null;
  const t=gio();if(n.aud!==id||!['accounts.google.com','https://accounts.google.com'].includes(n.iss)||!(n.exp>t-30)||!(n.iat<t+300)||!n.sub||!n.email||n.email_verified!==true)return null;
  return n;
}

/* ---- Phiên đăng nhập: trình duyệt giữ mã, máy chủ chỉ giữ bản băm ---- */
const layMa=r=>{const m=(r.headers.get('Cookie')||'').match(new RegExp('(?:^|; )'+COOKIE+'=([0-9a-f]{64})(?:;|$)'));return m&&m[1]};
const cookie=(ma,tuoi)=>({'Set-Cookie':`${COOKIE}=${ma}; Path=/; Max-Age=${tuoi}; HttpOnly; Secure; SameSite=Lax`});
async function aiDo(db,r){
  const ma=layMa(r);if(!ma)return null;
  return db.prepare('SELECT n.* FROM phien p JOIN nguoi n ON n.id=p.nguoi WHERE p.ma=? AND p.het>?').bind(await bam(ma),gio()).first();
}
const laAdmin=(env,n)=>String(env.ADMIN||'').toLowerCase().split(',').map(s=>s.trim()).filter(Boolean).includes(n.email.toLowerCase());
const hoSo=(env,n)=>({ten:n.ten,email:n.email,tao:n.tao,admin:laAdmin(env,n)});

/* ---- Tiến độ học: chỉ nhận đúng các trường đã biết, sai kiểu thì bỏ ---- */
function locDu(d){
  const o={done:[],lt:{},mp:{}};if(!d||typeof d!=='object')return o;
  if(Array.isArray(d.done))o.done=[...new Set(d.done.filter(x=>typeof x==='string'&&/^[\w-]{1,40}$/.test(x)))].slice(0,200);
  if(d.lt&&typeof d.lt==='object')for(const k of Object.keys(d.lt)){const v=d.lt[k];if(/^\d{1,3}$/.test(k)&&+k>=1&&+k<=600&&(v===0||v===1))o.lt[k]=v}
  if(d.mp&&typeof d.mp==='object')for(const k of Object.keys(d.mp)){const v=d.mp[k];if(/^\d{1,3}$/.test(k)&&+k>=1&&+k<=120&&Array.isArray(v)&&v.length===4&&v.every(x=>x===0||x===1||x===null))o.mp[k]=v}
  return o;
}
const doc=s=>{try{return JSON.parse(s)}catch(e){return{}}};

async function xuLy({request:r,env},duong){
  const db=env.DB,m=r.method,u=new URL(r.url);
  if(m==='POST'){
    /* Chỉ nhận lệnh từ chính trang này */
    if(r.headers.get('Origin')!==u.origin||!/^application\/json/.test(r.headers.get('Content-Type')||''))return tra({loi:'nguon'},403);
    if(+(r.headers.get('Content-Length')||0)>60000)return tra({loi:'to'},413);
  }else if(m!=='GET')return tra({loi:'cach'},405);
  let b={};if(m==='POST'){const s=await r.text();if(s.length>60000)return tra({loi:'to'},413);b=doc(s)||{}}
  const k=m+' '+duong;

  if(k==='POST dang-nhap'){
    const g=await kiemThe(b.the,env.GOOGLE_CLIENT_ID);if(!g)return tra({loi:'the'},401);
    const t=gio(),ten=String(g.given_name||g.name||g.email.split('@')[0]).slice(0,60);
    await db.prepare('INSERT INTO nguoi(sub,email,ten,tao,cuoi) VALUES(?,?,?,?,?) ON CONFLICT(sub) DO UPDATE SET email=excluded.email,ten=excluded.ten,cuoi=excluded.cuoi,lan=lan+1').bind(g.sub,String(g.email).slice(0,200),ten,t,t).run();
    const n=await db.prepare('SELECT * FROM nguoi WHERE sub=?').bind(g.sub).first(),ma=hex(crypto.getRandomValues(new Uint8Array(32)));
    await db.batch([db.prepare('DELETE FROM phien WHERE het<?').bind(t),db.prepare('INSERT INTO phien(ma,nguoi,het) VALUES(?,?,?)').bind(await bam(ma),n.id,t+HAN)]);
    return tra({nguoi:hoSo(env,n),ban:n.ban,du:locDu(doc(n.du)),moi:n.lan===1},200,cookie(ma,HAN));
  }
  if(k==='POST dang-xuat'){const ma=layMa(r);if(ma)await db.prepare('DELETE FROM phien WHERE ma=?').bind(await bam(ma)).run();return tra({ok:true},200,cookie('0',0))}

  const n=await aiDo(db,r);if(!n)return tra({loi:'phien'},401);
  if(k==='GET toi'){
    const t=gio();if(t-n.cuoi>1800)await db.prepare('UPDATE nguoi SET cuoi=?,lan=lan+1 WHERE id=?').bind(t,n.id).run();
    return tra({nguoi:hoSo(env,n),ban:n.ban,du:locDu(doc(n.du))});
  }
  if(k==='POST luu'){
    /* ban là số lần lưu mà trình duyệt đã thấy; máy khác vừa lưu thì trả bản mới để trình duyệt gộp rồi gửi lại */
    const x=await db.prepare('UPDATE nguoi SET du=?,ban=ban+1,cuoi=? WHERE id=? AND ban=?').bind(JSON.stringify(locDu(b.du)),gio(),n.id,Number.isInteger(b.ban)?b.ban:-1).run();
    if(x.meta.changes)return tra({ban:b.ban+1});
    const c=await db.prepare('SELECT ban,du FROM nguoi WHERE id=?').bind(n.id).first();return tra({ban:c.ban,du:locDu(doc(c.du))},409);
  }
  if(k==='POST xoa'){await db.batch([db.prepare('DELETE FROM phien WHERE nguoi=?').bind(n.id),db.prepare('DELETE FROM nguoi WHERE id=?').bind(n.id)]);return tra({ok:true},200,cookie('0',0))}
  if(k==='GET nguoi-hoc'){
    if(!laAdmin(env,n))return tra({loi:'quyen'},403);
    const t=gio(),q=await db.prepare('SELECT COUNT(*) tong,SUM(tao>?) moi7,SUM(tao>?) moi28,SUM(cuoi>?) hoc1,SUM(cuoi>?) hoc7,SUM(cuoi>?) hoc28 FROM nguoi').bind(t-7*NGAY,t-28*NGAY,t-NGAY,t-7*NGAY,t-28*NGAY).first();
    const trang=Math.max(0,Math.min(1000,parseInt(u.searchParams.get('trang'))||0)),ds=(await db.prepare('SELECT ten,email,tao,cuoi,lan,du FROM nguoi ORDER BY cuoi DESC LIMIT 100 OFFSET ?').bind(trang*100).all()).results;
    return tra({q,ds:ds.map(x=>{const d=locDu(doc(x.du)),l=Object.values(d.lt);return{ten:x.ten,email:x.email,tao:x.tao,cuoi:x.cuoi,lan:x.lan,lai:d.done.length,lt:l.length,ltDung:l.filter(v=>v===1).length,mp:Object.keys(d.mp).length}})});
  }
  return tra({loi:'khong-co'},404);
}

export async function onRequest(c){
  const duong=[].concat(c.params.duong||[]).join('/');
  if(!c.env.DB||!c.env.GOOGLE_CLIENT_ID)return tra({loi:'chua-bat'},503);
  try{return await xuLy({request:c.request.clone(),env:c.env},duong)}
  catch(e){
    /* Lần chạy đầu tiên chưa có bảng thì tự tạo rồi làm lại */
    if(/no such table/i.test(String(e&&e.message))){
      try{for(const l of LENH)await c.env.DB.prepare(l).run();return await xuLy(c,duong)}catch(e2){e=e2}
    }
    console.error('api',duong,e&&e.message);return tra({loi:'may-chu'},500);
  }
}
