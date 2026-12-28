const origin = 'https://ramisadaa.github.io';
const topics = {
 services:'ما الخدمات التي يقدمها رامي؟ تطوير الويب والبرامج',
 web:'هل يصمم رامي مواقع وصفحات هبوط وواجهات متاجر إلكترونية؟',
 desktop:'هل يبرمج تطبيقات سطح المكتب باستخدام بايثون و PyQt6؟',
 work:'أين أجد نماذج أعمال رامي ومشاريعه على GitHub؟',
 contact:'كيف أتواصل مع رامي عبر البريد الإلكتروني؟',
 price:'كم تكلفة المشروع وما هي الأسعار ومدة التنفيذ؟'
};
const cosine=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0)/(Math.hypot(...a)*Math.hypot(...b));
export default {
 async fetch(req,env){
  const headers={'Access-Control-Allow-Origin':origin,'Access-Control-Allow-Methods':'POST, OPTIONS','Access-Control-Allow-Headers':'Content-Type','Cache-Control':'no-store'};
  const reply=(id,status=200)=>Response.json({id},{headers,status});
  if(req.method==='GET')return Response.json({configured:!!env.AI});
  if(req.headers.get('Origin')!==origin)return reply('unknown',403);
  if(req.method==='OPTIONS')return new Response(null,{status:204,headers});
  if(req.method!=='POST'||!req.headers.get('Content-Type')?.startsWith('application/json'))return reply('unknown',400);
  const size=Number(req.headers.get('Content-Length'));
  if(!size||size>2048)return reply('unknown',413);
  const body=await req.json().catch(()=>null);
  const q=typeof body?.q==='string'?body.q.trim():'';
  if(q.length<2||q.length>240)return reply('unknown',400);
  try{
   const {data}=await env.AI.run('@cf/baai/bge-m3',{text:[q,...Object.values(topics)]});
   const [a,b]=Object.keys(topics).map((id,i)=>({id,score:cosine(data[0],data[i+1])})).sort((a,b)=>b.score-a.score);
   return reply(a.score>=.62&&a.score-b.score>=.045?a.id:'unknown');
  }catch{return reply('unknown',503)}
 }
};
