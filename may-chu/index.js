/* Máy chủ của laixesosan.com trên Cloudflare Workers: /api/* là tài khoản người học, / chọn bản theo máy, còn lại là file tĩnh. */
import{DurableObject}from'cloudflare:workers';
import{onRequest}from'./api.js';

/* Cho kho SQLite của Durable Object nói cùng cách gọi với D1: prepare, bind, first, all, run, batch */
const khoD1=st=>{
  const lam=(q,a)=>{const c=st.sql.exec(q,...a),results=c.toArray();return{results,meta:{changes:c.rowsWritten}}};
  const lenh=(q,a=[])=>({bind:(...b)=>lenh(q,b),chay:()=>lam(q,a),async first(){return lam(q,a).results[0]??null},async all(){return lam(q,a)},async run(){return lam(q,a)}});
  return{prepare:q=>lenh(q),async batch(ds){return st.transactionSync(()=>ds.map(l=>l.chay()))}};
};
export class Kho extends DurableObject{
  constructor(ctx,env){super(ctx,env);this.moi={...env,DB:khoD1(ctx.storage)}}
  fetch(r){return onRequest({request:r,env:this.moi,params:{duong:new URL(r.url).pathname.slice(5).split('/')}})}
}
/* Trang chủ: máy tính nhận bản 3D, điện thoại nhận bản cũ ngay tại địa chỉ này vì bản 3D nặng và cần bàn phím.
   Bài đường trường chỉ có ở bản 3D; ?mo=1 là người dùng điện thoại vẫn muốn mở bản 3D. */
async function trangChu(r,u,env){
  const dt=r.headers.get('Sec-CH-UA-Mobile')==='?1'||/Mobi/i.test(r.headers.get('User-Agent')||'');
  const x=await env.ASSETS.fetch(dt&&!/[?&](mo=1|bai=duong)/.test(u.search)?new Request(new URL('/v1/',u),r):r);
  const y=new Response(x.body,x);y.headers.append('Vary','User-Agent, Sec-CH-UA-Mobile');return y;
}
export default{
  async fetch(r,env){
    const u=new URL(r.url);
    if(u.pathname==='/')return trangChu(r,u,env);
    if(!u.pathname.startsWith('/api/'))return env.ASSETS.fetch(r);
    if(!env.GOOGLE_CLIENT_ID)return Response.json({loi:'chua-bat'},{status:503,headers:{'Cache-Control':'no-store'}});
    return env.KHO.get(env.KHO.idFromName('chinh')).fetch(r);
  }
};
