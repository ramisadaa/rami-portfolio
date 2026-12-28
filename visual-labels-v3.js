(()=>{
const hero=document.querySelector('.hero-visual');
if(!hero||hero.querySelector('.rami-map'))return;
const items=[
['من الفكرة','إلى التطبيق','#ff967f','M9 18h6M10 22h4M9 15C1 7 10 -1 16 4Q22 9 15 15'],
['تطوير الويب','Full Stack','#67dcff','M7 6l-6 6 6 6M17 6l6 6-6 6M15 3L9 21'],
['سطح المكتب','Python · Qt','#baa2ff','M2 4h20v13H2zM12 17v4M7 21h10'],
['قواعد البيانات','SQL','#54e2ca','M3 6a9 4 0 1 0 18 0a9 4 0 1 0-18 0v12a9 4 0 0 0 18 0V6M3 12a9 4 0 0 0 18 0'],
['تصميم الواجهات','UI Design','#ff9fc9','M3 3h18v18H3zM3 9h18M10 9v12'],
['أتمتة المهام','Python','#ffca72','M14 2L4 14h7l-1 8 10-12h-7z']];
const original=[2,5,4,3,1,0].map(i=>items[i]);
items.splice(0,6,...original);
const css=document.createElement('style');
css.textContent=`
.hero-visual .rami-map{position:absolute;inset:0;z-index:5;container-type:inline-size;pointer-events:none}
.rami-map .visual-label{all:unset;box-sizing:border-box;position:absolute;top:var(--y);transform:translateY(-50%);display:flex;align-items:center;gap:1.15cqw;padding:.85cqw;width:25cqw;border-radius:99px;background:linear-gradient(115deg,#1e3543,#101e29);border:1px solid color-mix(in srgb,var(--tone) 55%,transparent);box-shadow:0 6px 16px #0004;color:white;text-align:center;line-height:1.55;font-weight:800;font-size:min(2.14cqw,13px);white-space:nowrap}
.rami-map .west{left:var(--x);direction:rtl}
.rami-map .east{right:var(--x);direction:ltr}
.rami-map .visual-label span{direction:rtl;flex:1}
.rami-map small{display:block;color:var(--tone);font-size:.88em;font-weight:600}
.rami-map .symbol{width:6cqw;height:6cqw;padding:1.3cqw;box-sizing:border-box;border-radius:50%;color:#0c1c2b;background:linear-gradient(140deg,#fff,var(--tone) 52%);box-shadow:0 0 0 2px #ffffff20}
 .rami-map .lines{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
.rami-map .visual-label{width:max-content;padding:4px 6px;gap:6px;font-size:clamp(10px,2.1cqw,12px)}
.rami-map .symbol{width:clamp(23px,5.6cqw,32px);height:auto;padding:5px}
.rami-map .compact small{display:none}
.rami-map .compact{flex-direction:column;gap:1px;padding:2px;border-radius:14px;font-size:10px}
.rami-map .compact .symbol{width:20px;padding:3px}.rami-map .compact span{white-space:normal;line-height:1.15}
`;
css.textContent+=`
.hero-visual .rami-star{position:absolute;top:72%;left:80%;transform:translateX(-50%);z-index:8;pointer-events:auto;display:grid;place-items:center;width:44px;height:44px;margin:0;padding:0;border-radius:50%;border:1px solid #ffac7880;background:radial-gradient(circle at 35% 20%,#513644,#162633 75%);box-shadow:0 0 18px #ff876226,inset 0 0 0 3px #152631;color:#ffbc85;cursor:pointer}
.rami-star svg{width:26px;height:26px;filter:drop-shadow(0 0 5px #fa825690)}
.rami-star:is(:hover,:focus-visible){outline:2px solid #ffb794;outline-offset:3px}
@media(max-width:700px){.hero-visual .rami-star{top:-4px}}
`;
document.head.append(css);
const map=document.createElement('div');map.className='rami-map';
let left=4,offsets=[.32,.48,.69,.22,.41,.12];
function render(){
map.innerHTML='<svg class="lines" aria-hidden="true"></svg>'+items.map(([title,sub,color,path],i)=>{
return `<div class="visual-label ${i<left?'west':'east'}" style="--tone:${color}">
<svg class="symbol" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${path}"/></svg><span>${title}<small dir="auto">${sub}</small></span></div>`
}).join('');
layout();
}
const star=document.createElement('button');
star.type='button';star.className='rami-star';
star.title='غيّر ترتيب الشارات';
star.setAttribute('aria-label',star.title);
star.innerHTML='<svg aria-hidden="true" viewBox="0 0 28 28" fill="currentColor"><path d="M12 2Q13 13 24 14Q13 15 12 26Q11 15 0 14Q11 13 12 2"/><path fill="#fff2dd" d="M22 0Q22 5 28 6Q22 7 22 12Q21 7 16 6Q21 5 22 0"/></svg>';
hero.querySelector('.visual-label')?.remove();hero.append(map,star);
star.addEventListener('click',()=>{
 left=[2,3,4].filter(n=>n!==left)[Math.floor(Math.random()*2)];
 for(let i=5;i>0;i--){
  const j=Math.floor(Math.random()*(i+1));
  [items[i],items[j]]=[items[j],items[i]];
 }
 offsets=items.map(()=>Math.random());
 render();
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&map.animate){
  map.animate([{opacity:.2},{opacity:1}],{duration:300});
  star.firstChild.animate([{transform:'rotate(0deg)'},{transform:'rotate(180deg)'}],{duration:400,easing:'ease-out'});
 }
});
render();

function layout(){
 const w=map.clientWidth,h=map.clientHeight;
 if(!w||!h)return;
 const ring=getComputedStyle(hero,'::after'),b=parseFloat(ring.borderTopWidth)||0;
 const radius=(parseFloat(ring.width)+(ring.boxSizing==='border-box'?-b:b))/2;
 const cy=parseFloat(ring.top)+radius+b/2,cx=w/2;
 const bounds=map.getBoundingClientRect();
 const extra=Math.max(0,Math.min(w<480?10:19,bounds.left-6,document.documentElement.clientWidth-bounds.right-6));
 const shapes=[];
 map.querySelectorAll('.visual-label').forEach((el,i)=>{
  const west=i<left,n=west?left:6-left,k=west?i:i-left,sign=west?-1:1;
  const t=k/(n-1),u=offsets[i];
  const angle=(n===2?26+61*t:18+86*t)+(u-.5)*6;
  const a=angle*Math.PI/180;
  const x=cx+sign*radius*Math.sin(a),y=cy-radius*Math.cos(a);
  const room=cx+extra-radius-8;
  el.classList.remove('compact');el.style.width='max-content';
  const nat=el.offsetWidth;
  if(k>0||nat>cx-32+extra){
   el.classList.add('compact');el.style.width=Math.max(47,Math.min(82,room))+'px';
  }
  const height=el.offsetHeight;
  const pos=Math.max(height/2+2,Math.min(.7*h-height/2-3,h*(.082+.53*t+.015*(u-.5))));
  const inset=Math.max(-extra,Math.min((1-t)*w*(.09+.04*u),cx-29-el.offsetWidth,Math.min(cx-Math.abs(x-cx)-16,k===0?cx-30:cx-radius-8)-el.offsetWidth));
  el.style.setProperty('--x',inset+'px');el.style.setProperty('--y',pos+'px');
  const end=west?inset+el.offsetWidth:w-inset-el.offsetWidth;
  const mid=(x+end)/2;
  shapes.push(`<g stroke="${items[i][2]}" stroke-width="1.65" fill="none"><path d="M${x} ${y} C${mid} ${y} ${mid} ${pos} ${end} ${pos}"/><circle cx="${x}" cy="${y}" r="3.3" fill="${items[i][2]}" stroke="#172834"/><circle cx="${end}" cy="${pos}" r="3.2" fill="#132632"/></g>`);
 });
 map.querySelector('.lines').innerHTML=shapes.join('');
}
new ResizeObserver(layout).observe(hero);
window.addEventListener('resize',layout);
document.fonts.ready.then(layout);layout();
})();
