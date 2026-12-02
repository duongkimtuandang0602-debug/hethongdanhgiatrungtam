export default async function handler(req,res){
  res.setHeader('Cache-Control','no-store, private');res.setHeader('X-Content-Type-Options','nosniff');
  const send=(status,body)=>res.status(status).json(body);
  if(req.method!=='POST')return send(405,{ok:false,error:'Chỉ hỗ trợ POST'});
  const origin=req.headers.origin;const host=req.headers.host;
  if(origin){try{if(new URL(origin).host!==host)return send(403,{ok:false,error:'Nguồn yêu cầu không hợp lệ'});}catch{return send(403,{ok:false,error:'Nguồn yêu cầu không hợp lệ'});}}
  if(req.headers['sec-fetch-site']==='cross-site'||!String(req.headers['content-type']||'').includes('application/json'))return send(403,{ok:false,error:'Yêu cầu không hợp lệ'});
  const url=process.env.GAS_URL,secret=process.env.GAS_API_SECRET;
  if(!url||!secret||secret.length<32)return send(503,{ok:false,code:'CONFIG',error:'Chưa cấu hình GAS_URL và GAS_API_SECRET trên Vercel.'});
  try{
    const body=typeof req.body==='string'?JSON.parse(req.body):req.body;
    if(!body||!['login','state','save','userSave','password','logout'].includes(body.action))return send(400,{ok:false,error:'Thao tác không hợp lệ'});
    const token=String(req.headers.cookie||'').split(';').map(x=>x.trim()).find(x=>x.startsWith('tt_session='))?.slice(11)||'';
    if(body.action!=='login'&&!token)return send(401,{ok:false,code:'AUTH',error:'Vui lòng đăng nhập'});
    // Refuse business mutations until the deployed Apps Script supports workflow 6.1.
    if(['save','userSave','password'].includes(body.action)){
      const vr=await fetch(url,{method:'GET',redirect:'follow',cache:'no-store',signal:AbortSignal.timeout(12000)});
      const ver=vr.ok?await vr.json():null;
      if(ver?.workflowVersion!==61)return send(503,{ok:false,code:'CONFIG',error:'Cần cập nhật Google Apps Script V6.1 trước khi lưu hồ sơ hoặc đổi tài khoản.'});
    }
    const response=await fetch(url,{method:'POST',redirect:'follow',headers:{'Content-Type':'application/json'},body:JSON.stringify({...body,secret,token}),signal:AbortSignal.timeout(45000)});
    if(!response.ok)throw Error('Upstream');const result=await response.json();
    if(result.ok&&body.action!=='logout'&&result.user?.workflowVersion!==61)return send(503,{ok:false,code:'CONFIG',error:'Backend chưa được cập nhật V6.1. Quản trị viên cần triển khai lại Apps Script trên URL hiện tại.'});
    const secure=process.env.NODE_ENV==='production'?'; Secure':'';
    if(result.ok&&result.token){res.setHeader('Set-Cookie',`tt_session=${result.token}; Path=/; HttpOnly; SameSite=Strict; Max-Age=28800${secure}`);delete result.token;}
    if(body.action==='logout'&&result.ok||result.code==='AUTH'&&body.action!=='login')res.setHeader('Set-Cookie',`tt_session=; Path=/; HttpOnly; SameSite=Strict; Max-Age=0${secure}`);
    return send(result.ok?200:({AUTH:401,FORBIDDEN:403,CONFLICT:409,RATE:429,CONFIG:503,BUSY:503}[result.code]||400),result);
  }catch{return send(502,{ok:false,error:'Không kết nối được Google Apps Script. Kiểm tra URL /exec, quyền triển khai và cấu hình.'});}
}
