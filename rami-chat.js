(()=>{
const endpoint=document.currentScript.dataset.worker||'';
const answers={
 services:['شو الخدمات اللي بقدّمها رامي؟','يطوّر رامي تطبيقات ويب متكاملة وبرامج سطح مكتب، ويصمّم صفحات هبوط وواجهات متاجر إلكترونية.'],
 web:['بدي صفحة هبوط أو متجر','يصمّم رامي صفحات هبوط وواجهات متاجر تناسب الهاتف والكمبيوتر.','شاهد نماذج الواجهات','https://ramisadaa.github.io/rami-portfolio/web-design.html'],
 desktop:['هل يطوّر برامج سطح مكتب؟','نعم، يطوّر رامي برامج سطح مكتب بواجهات عربية باستخدام Python وPyQt6، مع قواعد بيانات محلية مثل SQLite.'],
 work:['وين بشوف أعماله؟','تقدر تتصفّح مشاريع رامي المنشورة على GitHub.','تصفّح المشاريع','https://github.com/ramisadaa?tab=repositories'],
 contact:['كيف أتواصل مع رامي؟','راسل رامي مباشرة على بريده الإلكتروني.','rami.sadaa@gmail.com','mailto:rami.sadaa@gmail.com'],
 price:['كم التكلفة ووقت التنفيذ؟','رامي يحدّد التكلفة والمدة بعد مراجعة تفاصيل مشروعك.','أرسل تفاصيل المشروع','mailto:rami.sadaa@gmail.com'],
 unknown:[null,'ما عندي إجابة معتمدة لهذا السؤال. بإمكانك سؤال رامي مباشرة.','راسل رامي','mailto:rami.sadaa@gmail.com']
};
const host=document.createElement('div');document.body.append(host);
const root=host.attachShadow({mode:'closed'});
root.innerHTML=`<style>
*{box-sizing:border-box}section{position:fixed;bottom:18px;right:18px;z-index:2147483600;font:15px/1.7 Cairo,Tahoma,Arial,sans-serif;color:#f6f8fa;text-align:right;direction:rtl}
button,input{font:inherit;color:inherit;background:none;border:0}button{cursor:pointer}button:hover,a:hover{filter:brightness(1.2)}:focus-visible{outline:2px solid #ff987f}
#launch{display:block;margin-right:auto;border-radius:32px;padding:10px 16px;background:#ff927c;color:#142531;font-weight:bold;box-shadow:0 6px 25px #0004}
article{background:#101e28;border:1px solid #37505f;border-radius:20px;overflow:hidden;width:min(365px,100vw - 36px);height:min(560px,100dvh - 105px);margin-bottom:12px;box-shadow:0 18px 55px #0007}
article:not([hidden]){display:flex;flex-direction:column}header,form{display:flex;align-items:center;padding:12px;gap:8px;background:#192e3b}header b,input{flex:1;min-width:0}header button{font-size:21px}
main{padding:16px;overflow:auto;flex:1}p{white-space:pre-wrap;overflow-wrap:anywhere;margin:8px 0;padding:10px 13px;background:#203744;border-radius:14px}p.me{background:#553735;margin-right:24px}
a{color:#ffb09c;display:block}main button{display:block;margin:7px 0;border:1px solid #80524c;border-radius:22px;padding:6px 12px;font-size:14px}small{padding:8px 15px;color:#b1c5cf;font-size:12px}form button{background:#ff987f;color:#132431;border-radius:12px;padding:6px 12px}button:disabled{opacity:.5}

#launch{display:grid;place-items:center;width:76px;height:84px;background:transparent;padding:0;box-shadow:none;filter:drop-shadow(0 4px 6px #0005)}
#launch svg{width:100%;height:100%;overflow:visible}
#launch[aria-expanded=true]{width:44px;height:44px;background:#ff927c;font:26px Arial;margin-top:0}
#launch .head{transform-origin:50px 45px;transition:transform .35s}
#launch:is(:hover,:focus-visible) .head{transform:rotate(-12deg)}
#launch .hand{transform-origin:73px 64px}
#launch .eyes{transform-origin:50px 36px;filter:drop-shadow(0 0 3px #00e8ff)}
@keyframes hoverbot{50%{transform:translateY(-5px)}}
@keyframes blinkbot{0%,45%,49%,100%{transform:scaleY(1)}47%{transform:scaleY(.08)}}
@keyframes wavebot{0%,65%,100%{transform:rotate(0)}73%,84%,94%{transform:rotate(-128deg)}79%,89%{transform:rotate(-101deg)}}
@keyframes greetbot{0%,100%{transform:rotate(-110deg)}50%{transform:rotate(-145deg)}}
@media(prefers-reduced-motion:no-preference){
.float{animation:hoverbot 3.2s ease-in-out infinite}
.eyes{animation:blinkbot 4.1s infinite}
.hand{animation:wavebot 9s ease-in-out infinite}
#launch:is(:hover,:focus-visible) .hand{animation:greetbot .65s ease-in-out infinite}
#launch:active{transform:scale(.9)}
}
@media(max-width:700px){#launch{width:60px;height:68px}}
</style><section lang="ar"><article hidden aria-label="مساعد رامي"><header><b>✦　مساعد رامي</b><button aria-label="محادثة جديدة">↻</button><button aria-label="إغلاق">×</button></header><main role="log"></main><small></small><form><input aria-label="سؤالك" placeholder="اكتب سؤالك هنا…" maxlength="240" required autocomplete="off"><button>إرسال</button></form></article><button id="launch" aria-expanded="false"></button></section>`;
const $=s=>root.querySelector(s),panel=$('article'),log=$('main'),launch=$('#launch'),input=$('input'),form=$('form');
let active;
function bubble(text,me=false){
 const p=document.createElement('p');p.textContent=text;if(me)p.className='me';log.append(p);log.scrollTop=log.scrollHeight;return p;
}
function show(id){
 const [,text,label,url]=answers[id]||answers.unknown;
 const p=bubble(text);
 if(url){const a=document.createElement('a');a.href=url;a.textContent=label;p.append(a)}
 const more=document.createElement('button');
 more.textContent='رجوع للأسئلة';more.onclick=start;log.append(more);
 log.scrollTop=log.scrollHeight;
}
function stop(){active?.abort();active=null;form.querySelector('button').disabled=false;log.querySelector('[data-wait]')?.remove()}
function start(){
 stop();log.replaceChildren();bubble('أهلًا فيك! شو حاب تعرف عن خدمات رامي وأعماله؟');
 for(const [id,[title]] of Object.entries(answers)){
  if(!title)continue;
  const b=document.createElement('button');b.textContent=title;b.onclick=()=>{stop();bubble(title,true);show(id)};log.append(b);
 }
 log.scrollTop=0;
}
const robot=`<svg viewBox="0 0 100 112" aria-hidden="true">
<defs>
<radialGradient id="shell" cx=".37" cy=".24" r=".8"><stop stop-color="white"/><stop offset=".48" stop-color="#e6eff9"/><stop offset=".85" stop-color="#a5bed6"/><stop offset="1" stop-color="#526f89"/></radialGradient>
<linearGradient id="visor" x2=".4" y2="1"><stop stop-color="#4a647a"/><stop offset=".53" stop-color="#0b2033"/><stop offset="1" stop-color="#06131e"/></linearGradient>
<linearGradient id="ice"><stop stop-color="#06bfcf"/><stop offset=".55" stop-color="#98ffff"/><stop offset="1" stop-color="#00bfdc"/></linearGradient>
</defs>
<ellipse cx="50" cy="106" rx="21" ry="3" fill="#61efff" opacity=".2"/>
<g class="float">
<path d="M28 68Q30 53 50 55T72 68C72 88 60 99 50 99S28 88 28 68" fill="url(#shell)"/>
<path d="M43 71h14" stroke="#21637c" stroke-width="6" stroke-linecap="round"/><path d="M44 70h12" stroke="#6effff" stroke-width="3" stroke-linecap="round"/>
<ellipse cx="21" cy="74" rx="7" ry="15" transform="rotate(26 21 74)" fill="url(#shell)"/>
<g class="hand"><ellipse cx="79" cy="74" rx="7" ry="15" transform="rotate(-26 79 74)" fill="url(#shell)"/></g>
<g class="head">
<path d="M50 16V7" stroke="#8cbdcf" stroke-width="3"/><circle cx="50" cy="7" r="4" fill="#ff957c"/>
<rect x="6" y="26" width="88" height="24" rx="11" fill="url(#ice)"/>
<rect x="12" y="11" width="76" height="52" rx="25" fill="url(#shell)"/>
<rect x="20" y="18" width="60" height="38" rx="18" fill="url(#visor)" stroke="#ecffff" stroke-width="1.4"/>
<path d="M28 29Q36 18 59 23" stroke="#fff" opacity=".25" stroke-width="2" fill="none"/>
<g class="eyes" fill="#67fcff"><rect x="33" y="30" width="8" height="12" rx="4"/><rect x="59" y="30" width="8" height="12" rx="4"/></g>
<path d="M45 44Q50 50 55 44" stroke="#67fcff" stroke-width="2.4" stroke-linecap="round" fill="none"/>
</g></g></svg>`;
function paintButton(){
 launch.innerHTML=panel.hidden?robot:'×';
 launch.setAttribute('aria-label',panel.hidden?'فتح مساعد رامي الذكي':'إغلاق المحادثة');
 launch.title=panel.hidden?'AI Agent':'إغلاق المحادثة';
}
paintButton();
function toggle(){panel.hidden=!panel.hidden;launch.setAttribute('aria-expanded',String(!panel.hidden));paintButton();if(panel.hidden)launch.focus();else $('header button').focus()}
launch.onclick=toggle;$('header button').onclick=start;$('header button:last-child').onclick=toggle;
root.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden)toggle()});
const live=/^https:\/\/[a-z0-9.-]+\.workers\.dev\/?$/i.test(endpoint)&&location.origin==='https://ramisadaa.github.io';
$('small').textContent=live?'يُرسل السؤال المكتوب إلى Cloudflare لاختيار ردّ جاهز. تجنّب البيانات الخاصة.':'معاينة محلية • جرّب الأسئلة الجاهزة.';
if(!live)form.style.display='none';
form.onsubmit=async e=>{
 e.preventDefault();const q=input.value.trim();if(!live||active||q.length<2)return;
 input.value='';bubble(q,true);const wait=bubble('لحظة…');wait.dataset.wait='';
 const c=active=new AbortController();form.querySelector('button').disabled=true;
 const timeout=setTimeout(()=>c.abort(),12000);
 try{
  const res=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({q}),signal:c.signal});
  if(!res.ok)throw Error();
  const {id}=await res.json();if(active===c)show(typeof id==='string'&&Object.hasOwn(answers,id)?id:'unknown');
 }catch{if(active===c)bubble('تعذّر الاتصال. جرّب أحد الأسئلة الجاهزة بالأعلى.')}
 finally{clearTimeout(timeout);if(active===c)stop()}
};
start();

const actions=document.querySelector('.hero-actions');
if(actions){
 const box=$('section');
 function place(){
  const r=actions.getBoundingClientRect();
  const bottom=innerHeight-18;
  const overlap=panel.hidden && r.bottom+12>bottom-launch.offsetHeight-8 && r.top-12<bottom;
  const left=overlap && r.left>launch.offsetWidth+42;
  box.style.right=left?'auto':'18px';
  box.style.left=left?'18px':'auto';
  box.style.bottom=(overlap&&!left?Math.max(18,innerHeight-r.top+12):18)+'px';
 }
 let pending=false;
 function schedule(){
  if(!pending){pending=true;requestAnimationFrame(()=>{pending=false;place()})}
 }
 window.addEventListener('scroll',schedule,{passive:true});
 window.addEventListener('resize',schedule);
 new ResizeObserver(schedule).observe(actions);
 new MutationObserver(schedule).observe(panel,{attributes:true,attributeFilter:['hidden']});
 document.fonts.ready.then(schedule);
 place();
}
})();
