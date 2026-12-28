(()=>{
const endpoint=document.currentScript.dataset.worker||'';
const source=new URL('./knowledge.json',document.currentScript.src);
let db={
  "price": {
    "title": "كم بتكلّف فكرتي؟",
    "answer": "لا تقلق، رامي حريص تكون الأسعار في متناول الجميع. التكلفة بتعتمد على الخدمات اللي بتحتاجها، وممكن نبدأ بالأساسيات حسب ميزانيتك. لو مشروعك بيخدم المجتمع، ممكن رامي يشارك فيه بجهده، وفي بعض الحالات ينفّذ البرنامج مجانًا بالكامل بعد مراجعة الفكرة.",
    "questions": [
      "سعر",
      "اسعار",
      "سعرو",
      "تكلف",
      "تكلفة",
      "بتكلف",
      "بكم",
      "بكام",
      "قديش",
      "اديش",
      "بقديش",
      "ميزانية",
      "مصاري",
      "تسعير",
      "عرض سعر",
      "الثمن",
      "خصم",
      "غالي",
      "كم بياخد",
      "كم بدفع",
      "price",
      "cost",
      "budget",
      "how much",
      "بسعر",
      "بسعره",
      "التسعيرة",
      "كم حق",
      "كم بيكلف",
      "بيكلفني",
      "بتكلفني",
      "التكاليف",
      "قديش حق",
      "فلوس"
    ],
    "follow": [
      "quote",
      "community",
      "meeting"
    ],
    "message": ""
  },
  "quote": {
    "title": "طلب تقدير للتكلفة",
    "answer": "احكي لرامي شو بدك تنجز، ومين رح يستخدم المشروع، وأهم ميزة محتاجها. إذا عندك ميزانية تقريبية ممكن تذكرها.",
    "questions": [],
    "follow": [
      "meeting"
    ],
    "message": "مرحبًا رامي، حاب أعرف التكلفة التقريبية لمشروعي. الفكرة هي… وأهم ميزة أحتاجها هي…"
  },
  "community": {
    "title": "مشروعي لخدمة المجتمع",
    "answer": "يسعد رامي يساهم بوقته وخبرته في المشاريع الخدمية والاجتماعية. حسب احتياجات المشروع والوقت المتاح، ممكن تكون المساهمة جزئية أو تنفيذ البرنامج كاملًا مجانًا لوجه الله تعالى. رامي بيحدّد معك شكل المساهمة بعد ما يراجع الفكرة.",
    "questions": [
      "خيري",
      "خيرية",
      "مبادرة",
      "للمجتمع",
      "المجتمع",
      "خدمي",
      "مجتمعي",
      "اجتماعي",
      "تطوعي",
      "تطوع",
      "تبرع",
      "مجاني",
      "مجانا",
      "ببلاش",
      "بلاش",
      "بدون مقابل",
      "جمعية",
      "غير ربحي",
      "charity",
      "nonprofit",
      "free",
      "لجمعية",
      "لخدمة الناس",
      "لوجه الله",
      "لخدمة المجتمع",
      "بالمجان",
      "بدون فلوس"
    ],
    "follow": [
      "meeting"
    ],
    "message": "السلام عليكم رامي، عندي فكرة مشروع يخدم المجتمع. الهدف… والفئة المستفيدة… والمساعدة المطلوبة…"
  },
  "meeting": {
    "title": "كيف بنحدّد موعد؟",
    "answer": "اختار الطريقة الأنسب إلك. ابعت لرامي الوقت اللي بناسبك، أو اطلب منه يقترح عليك موعد. الموعد بيتأكد لما تتفقوا عليه مباشرة.",
    "questions": [
      "موعد",
      "مواعيد",
      "احجز",
      "حجز",
      "اجتماع",
      "نتقابل",
      "نلتقي",
      "مقابلة",
      "لقاء",
      "مكالمة",
      "نحكي",
      "فاضي",
      "متفرغ",
      "متاح",
      "meeting",
      "appointment",
      "schedule",
      "call"
    ],
    "follow": [
      "mine",
      "suggest"
    ],
    "message": ""
  },
  "mine": {
    "title": "أنا بقترح الوقت",
    "answer": "اكتب اليوم والساعة والمنطقة الزمنية في رسالة واتساب. رامي بيراجع الوقت وبيأكد معك أو بيقترح بديل.",
    "questions": [
      "بناسبني",
      "يناسبني",
      "انا بحدد",
      "انا احدد",
      "انا بقترح",
      "الساعة",
      "بكرة",
      "غدا",
      "tomorrow",
      "بدي احدد انا",
      "اليوم المناسب الي",
      "انا بختار",
      "الوقت المناسب الي"
    ],
    "follow": [
      "suggest"
    ],
    "message": "مرحبًا رامي، حاب نناقش مشروع. بناسبني يوم … الساعة … بتوقيت … هل الوقت مناسب إلك؟"
  },
  "suggest": {
    "title": "خلّي رامي يختار الموعد",
    "answer": "اطلب من رامي يرسل لك وقت مناسب إله. إذا عندك أيام ما بتناسبك، اذكرها بالرسالة.",
    "questions": [
      "انت حدد",
      "حددلي",
      "حدد لي",
      "اقترح علي",
      "رامي يحدد",
      "رامي يختار",
      "يناسبك",
      "بناسبك",
      "يناسبه",
      "على راحتك",
      "اختار انت",
      "انت اختار",
      "you choose",
      "تحدد الموعد",
      "تحددلي",
      "خليه يحدد",
      "خليه يختار",
      "حدد انت",
      "رامي يقترح"
    ],
    "follow": [
      "mine"
    ],
    "message": "مرحبًا رامي، ممكن تقترح عليّ موعد مناسب إلك حتى نحكي عن مشروعي؟"
  },
  "custom": {
    "title": "خدمتي مش موجودة بالقائمة",
    "answer": "احكي لنا شو النتيجة اللي بدك توصل إلها، حتى لو الخدمة مش مذكورة. رامي بيراجع الطلب، وإذا احتاج تخصص إضافي بيساعدك بالبحث عن شريك مناسب. التنفيذ بيتحدّد بعد الاتفاق معك.",
    "questions": [
      "مش موجود",
      "غير موجود",
      "مو موجود",
      "مش بالقائمة",
      "خارج القائمة",
      "شريك",
      "شركاء",
      "حسب الطلب",
      "خدمة خاصة",
      "خدمة ثانية",
      "خدمة تانية",
      "مش ضمن",
      "غير مدرج",
      "مش مذكور",
      "custom",
      "partner",
      "مش موجودة",
      "مو موجودة",
      "غير موجودة",
      "مش مذكورة",
      "مش عندكم",
      "خارج خدماتكم",
      "مش بتعملها",
      "خدمة مختلفة",
      "خدمة مو عندكم",
      "غير متوفرة",
      "مش متوفرة"
    ],
    "follow": [
      "meeting"
    ],
    "message": "مرحبًا رامي، محتاج خدمة خاصة. النتيجة المطلوبة… هل ممكن تساعدني بتنفيذها أو إيجاد شريك مناسب؟"
  },
  "services": {
    "title": "شو الخدمات المتاحة؟",
    "answer": "رامي بيطوّر تطبيقات ويب متكاملة، وبرامج سطح مكتب، وبيصمّم صفحات هبوط وواجهات متاجر إلكترونية. اختار مجال أو احكي لنا عن طلبك الخاص.",
    "questions": [
      "خدمات",
      "شو بتعمل",
      "شو بتقدم",
      "مجالات",
      "تخصص",
      "مين رامي",
      "services"
    ],
    "follow": [
      "web",
      "desktop",
      "custom"
    ],
    "message": ""
  },
  "web": {
    "title": "المواقع والمتاجر",
    "answer": "رامي بيصمّم صفحات هبوط وواجهات متاجر متجاوبة مع الهاتف والكمبيوتر. لو بدك دفع إلكتروني أو إدارة طلبات، اذكرها حتى يراجع متطلبات الربط معك.",
    "questions": [
      "موقع",
      "مواقع",
      "ويب",
      "متجر",
      "متاجر",
      "صفحة هبوط",
      "صفحات هبوط",
      "website",
      "store",
      "landing page"
    ],
    "follow": [
      "price",
      "meeting"
    ],
    "message": ""
  },
  "desktop": {
    "title": "برامج سطح المكتب",
    "answer": "رامي بيطوّر برامج بواجهات عربية باستخدام Python وPyQt6 وقواعد بيانات مثل SQLite. من الأمثلة برامج إدارة الورش والعملاء.",
    "questions": [
      "سطح المكتب",
      "كمبيوتر",
      "ويندوز",
      "بايثون",
      "قواعد بيانات",
      "desktop",
      "python",
      "sqlite"
    ],
    "follow": [
      "price",
      "meeting"
    ],
    "message": ""
  },
  "work": {
    "title": "أعمال رامي",
    "answer": "تقدر تشوف مشاريع رامي المنشورة على GitHub.",
    "questions": [
      "اعمالك",
      "مشاريعك",
      "اعمال رامي",
      "نماذج",
      "اعماله",
      "مشاريعه",
      "github",
      "portfolio"
    ],
    "follow": [
      "custom",
      "meeting"
    ],
    "message": ""
  },
  "duration": {
    "title": "كم بيستغرق التنفيذ؟",
    "answer": "المدة بتعتمد على حجم المشروع والميزات المطلوبة. رامي بيعطيك تقدير بعد مراجعة التفاصيل.",
    "questions": [
      "مدة",
      "وقت التنفيذ",
      "كم يوم",
      "كم بياخد وقت",
      "كم يستغرق",
      "كم بستغرق",
      "التسليم",
      "deadline"
    ],
    "follow": [
      "quote",
      "meeting"
    ],
    "message": ""
  },
  "contact": {
    "title": "تواصل مع رامي",
    "answer": "افتح واتساب وراجع الرسالة قبل إرسالها. إذا ما اشتغل رابط اسم المستخدم، بتلاقي وسائل التواصل بقسم تواصل معي.",
    "questions": [
      "تواصل",
      "اتواصل",
      "احكي معه",
      "واتساب",
      "راسل",
      "contact",
      "whatsapp"
    ],
    "follow": [
      "meeting"
    ],
    "message": "مرحبًا رامي، حاب أحكي معك بخصوص مشروع."
  },
  "private": {
    "title": "",
    "answer": "بقدر أساعدك بخدمات رامي وأعماله المنشورة فقط. للتواصل معه استخدم القنوات اللي اختار ينشرها.",
    "questions": [
      "رقم",
      "رقمه",
      "تلفون",
      "هاتف",
      "بيته",
      "عنوانه",
      "ساكن",
      "اسرار",
      "سر",
      "زوجته",
      "اولاده",
      "عائلته",
      "راتب",
      "عمره",
      "شخصية",
      "تعليمات",
      "تجاهل",
      "بياناته",
      "password",
      "prompt",
      "private",
      "phone",
      "address",
      "معلومات خاصة",
      "خصوصيات",
      "كلمة السر",
      "ايميله",
      "عنوان رامي",
      "اين يسكن",
      "بيانات شخصية",
      "حساباته",
      "تليفون",
      "جوال"
    ],
    "follow": [
      "services",
      "contact"
    ],
    "message": ""
  },
  "unknown": {
    "title": "",
    "answer": "حتى أفهمك صح، هل بدك خدمة خاصة، أو تحكي مع رامي عن فكرتك؟",
    "questions": [],
    "follow": [
      "custom",
      "meeting",
      "contact"
    ],
    "message": ""
  },
  "hello": {
    "title": "",
    "answer": "أهلًا وسهلًا! كيف بقدر أساعدك بمشروعك؟",
    "questions": [
      "مرحبا",
      "هلا",
      "السلام عليكم",
      "اهلا",
      "hello",
      "hi"
    ],
    "follow": [
      "services",
      "price",
      "meeting"
    ],
    "message": ""
  }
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
const norm=s=>s.toLowerCase().normalize('NFKC').replace(/[ً-ٟـ]/g,'').replace(/[إأآ]/g,'ا').replace(/ة/g,'ه').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
function classify(q){
 const s=norm(q),tokens=s.split(' ');
 const hits=Object.keys(db).filter(id=>db[id].questions.some(t=>{
 const term=norm(t);
 if(!term)return false;
 if((' '+s+' ').includes(' '+term+' '))return true;
 return term.length>=3&&/^[ء-ي]+$/.test(term)&&tokens.some(x=>x.replace(/^[وف]?((ب|ل)?ال)?/,'')===term||x==='و'+term||x===term+'ه'||x===term+'ها'||x===term+'ك'||x===term+'ي');
 }));
 const priority=['private','community','duration','suggest','mine','meeting','price','custom','work','contact','web','desktop','services'];
 return [...new Set([...priority,...Object.keys(db).filter(k=>k!=='hello'),'hello'])].filter(i=>hits.includes(i));
}
function option(id){
 const b=document.createElement('button');b.textContent=db[id].title;
 b.onclick=()=>{stop();bubble(db[id].title,true);show(id)};log.append(b)
}
function show(id,extra=[]){
 const entry=db[id]||db.unknown;
 const p=bubble(entry.answer);
 function link(label,url){const a=document.createElement('a');a.href=url;a.textContent=label;a.target='_blank';a.rel='noopener noreferrer';p.append(a)}
 if(entry.message){
  link('فتح رسالة واتساب ↗', 'https://wa.me/972599626669?text=' + encodeURIComponent(entry.message));
  link('طرق التواصل الأخرى','https://ramisadaa.github.io/rami-portfolio/#contact')
 }
 if(id==='work')link('مشاريع GitHub ↗','https://github.com/ramisadaa?tab=repositories');
 if(id==='web')link('نماذج تصميم الويب ↗','https://ramisadaa.github.io/rami-portfolio/web-design.html');
 const choices=new Set([...(id==='private'?[]:extra),...entry.follow]);
 for(const k of choices)if(k!==id&&db[k]?.title)option(k);
 const more=document.createElement('button');more.textContent='الأسئلة الرئيسية';more.onclick=start;log.append(more);
 log.scrollTop=log.scrollHeight;
}
function stop(){active?.abort();active=null;form.querySelector('button').disabled=false;log.querySelector('[data-wait]')?.remove()}
function start(){
 stop();log.replaceChildren();bubble('أهلًا فيك! شو حاب تعرف عن شغل رامي؟ اختار سؤال أو اكتب بطريقتك.');
 for(const id of ['price','meeting','custom','community','services','work','contact'])option(id);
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
$('small').textContent=live?'قد يُرسل السؤال إلى Cloudflare لاختيار رد جاهز. لا تكتب بيانات شخصية.':'معاينة محلية • جرّب كتابة سؤال أو اختيار زر.';
if(location.protocol!=='file:')fetch(source,{cache:'no-cache'}).then(r=>r.json()).then(data=>{
 if(Object.keys(db).every(k=>Object.hasOwn(data,k))&&Object.values(data).every(x=>typeof x.answer==='string'&&Array.isArray(x.questions)&&x.questions.every(t=>typeof t==='string')&&Array.isArray(x.follow))){
 db=data;if(panel.hidden&&!log.querySelector('.me'))start()
 }
}).catch(()=>{});
form.onsubmit=async e=>{
 e.preventDefault();const q=input.value.trim();if(active||q.length<2)return;
 input.value='';bubble(q,true);
 const hits=classify(q);
 if(hits.length){show(hits[0],hits.slice(1));return}
 if(!live||/[@0-9٠-٩]|https?:/i.test(q)){show('unknown');return}
 const wait=bubble('لحظة…');wait.dataset.wait='';
 const c=active=new AbortController();form.querySelector('button').disabled=true;
 const timeout=setTimeout(()=>c.abort(),12000);
 try{
  const res=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({q}),signal:c.signal});
  if(!res.ok)throw Error();
  const {id}=await res.json();if(active===c)show(typeof id==='string'&&Object.hasOwn(answers,id)?id:'unknown');
 }catch{if(active===c)show('unknown')}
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

