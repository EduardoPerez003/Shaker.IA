(()=>{
"use strict";
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const T=window.SIA,reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
const fine=matchMedia('(pointer:fine)').matches;
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const ease=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;

/* ---------- reveal ---------- */
const rio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');rio.unobserve(e.target)}}),{threshold:.12});
$$('.rv').forEach(el=>rio.observe(el));

/* ---------- hero demo ---------- */
const desk=$('#desk'),cur=$('.cursor',desk),sel=$('.sel',desk),card=$('.card',desk),tagEl=$('.dim-tag',desk),hint=$('.hint',desk),playBtn=$('#play');
const body=$('.c-body',card),input=$('input',card),form=$('form',card),modelBtn=$('.model',card);
let S=0,samples=[],sx=0,sy=0,sim=false,cancel=false,touched=false,mi=0,busy=false,timers=[];
if(fine)desk.classList.add('fine');
const coarse=matchMedia('(pointer:coarse)').matches;

function setHint(){hint.innerHTML=S===0?(coarse?T.hint0t:T.hint0):S===1?(coarse?T.hint1t:T.hint1):''}
function setS(n){S=n;desk.dataset.s=n;$$('.stp').forEach(el=>{const k=+el.dataset.k,a=n<=1?(n===0?1:2):n===2?2:3;el.classList.toggle('on',k===a);el.classList.toggle('done',k<a)});setHint()}
setS(0);

function place(x,y){cur.style.transform=`translate3d(${x}px,${y}px,0)`}
function rect(){return desk.getBoundingClientRect()}
function pt(e){const r=rect();return{x:e.clientX-r.left,y:e.clientY-r.top}}

function shaken(){let dir=0,ext=samples[0].x,prev=ext,rev=0;
  for(const s of samples){const dx=s.x-prev;if(dx){const d=dx>0?1:-1;if(!dir)dir=d;else if(d!==dir&&Math.abs(prev-ext)>=45){rev++;ext=prev;dir=d}}prev=s.x}
  return rev>=3}

function summon(){if(S!==0)return;setS(1);cur.classList.remove('ping');void cur.offsetWidth;cur.classList.add('ping')}

desk.addEventListener('pointerenter',e=>{if(e.pointerType!=='touch'){desk.classList.add('live')}});
desk.addEventListener('pointerleave',()=>{if(!sim){desk.classList.remove('live');samples=[];if(S===2)endSel()}});
desk.addEventListener('pointermove',e=>{
  if(sim||e.pointerType==='touch'&&S!==2)return;
  const p=pt(e);place(p.x,p.y);
  if(S===0){samples.push({x:p.x,t:e.timeStamp});while(samples.length&&e.timeStamp-samples[0].t>700)samples.shift();if(samples.length>6&&shaken()){samples=[];summon()}}
  else if(S===2)updateSel(p.x,p.y);
});
card.addEventListener('pointerenter',()=>desk.classList.add('over-card'));
card.addEventListener('pointerleave',()=>desk.classList.remove('over-card'));
desk.addEventListener('pointerdown',e=>{
  if(card.contains(e.target)||e.target.closest('button'))return;
  touched=true;if(sim)cancel=true;
  const p=pt(e);place(p.x,p.y);
  if(S===0&&e.pointerType==='touch'){summon();return}
  if(S===1){desk.setPointerCapture?.(e.pointerId);beginSel(p.x,p.y);cur.classList.add('press')}
});
desk.addEventListener('pointerup',()=>{cur.classList.remove('press');if(S===2)endSel()});
desk.addEventListener('pointercancel',()=>{cur.classList.remove('press');if(S===2)endSel()});

function beginSel(x,y){sx=x;sy=y;setS(2);sel.className='sel on';updateSel(x,y)}
function updateSel(x,y){const l=Math.min(sx,x),t=Math.min(sy,y),w=Math.abs(x-sx),h=Math.abs(y-sy);
  Object.assign(sel.style,{left:l+'px',top:t+'px',width:w+'px',height:h+'px'});
  tagEl.style.display='block';tagEl.style.left=(x+14)+'px';tagEl.style.top=(y+18)+'px';tagEl.textContent=Math.round(w)+' × '+Math.round(h)}
function endSel(){tagEl.style.display='none';const w=parseFloat(sel.style.width)||0,h=parseFloat(sel.style.height)||0;
  if(w<36||h<28){sel.className='sel';setS(1);return}
  sel.classList.add('set');openCard()}

function modelSet(i){mi=i%T.models.length;const m=T.models[mi];modelBtn.firstChild.nodeValue=m.n;modelBtn.style.setProperty('--mc',m.c)}
function openCard(){
  setS(3);body.innerHTML='';
  const r=rect(),W=r.width,H=r.height,l=parseFloat(sel.style.left),t=parseFloat(sel.style.top),w=parseFloat(sel.style.width),h=parseFloat(sel.style.height);
  card.classList.add('on');const cw=card.offsetWidth,ch=card.offsetHeight;
  let x=l+w+14;if(x+cw>W-8)x=l-cw-14;if(x<8)x=Math.max(8,Math.min(W-cw-8,l+w/2-cw/2));
  let y=Math.max(8,Math.min(H-ch-8,t));
  card.style.left=x+'px';card.style.top=y+'px';card.style.setProperty('--ox',x>l?'0':'100%');
  body.append(chips());modelSet(mi);input.value='';
  if(fine&&!sim)input.focus({preventScroll:true});
}
function chips(){const d=document.createElement('div');d.className='chips';
  d.innerHTML=T.chips.map(c=>`<button type="button" class="chip" data-q="${c}"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.2 6.8L21 11l-6.8 2.2L12 20l-2.2-6.8L3 11l6.8-2.2z"/></svg>${c}</button>`).join('')+
  `<button type="button" class="chip cont"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>${T.cont}<em>PREMIUM</em></button>`;return d}
function closeCard(){card.classList.remove('on');sel.className='sel';tagEl.style.display='none';busy=false;desk.classList.remove('over-card');setS(0)}
$('.x',card).addEventListener('click',closeCard);
addEventListener('keydown',e=>{if(e.key==='Escape'&&S>0&&!sim)closeCard()});
modelBtn.addEventListener('click',()=>modelSet(mi+1));
$('.hist',card).addEventListener('click',()=>loadPrev());
body.addEventListener('click',e=>{const c=e.target.closest('.chip');if(!c)return;if(c.classList.contains('cont'))loadPrev();else ask(c.dataset.q)});
form.addEventListener('submit',e=>{e.preventDefault();ask(input.value.trim()||T.q);input.value=''});

function msg(cls,html){const m=document.createElement('div');m.className='msg '+cls;m.innerHTML=html;body.append(m);body.scrollTop=body.scrollHeight;return m}
async function stream(text,codeText){
  const m=msg('a','<span class="cur"></span>'),sp=m.firstChild,words=text.split(' ');let out='';
  for(const w of words){if(!card.classList.contains('on'))return;out+=(out?' ':'')+w;sp.textContent=out;sp.className='cur';body.scrollTop=body.scrollHeight;await sleep(reduce?8:75)}
  sp.className='';if(codeText){const c=document.createElement('code');c.textContent=codeText;m.append(c);body.scrollTop=body.scrollHeight}}
async function ask(q){if(busy)return;busy=true;$('.chips',body)?.remove();msg('u',esc(q));await sleep(reduce?0:420);
  await stream(T.a,T.code);busy=false}
function esc(s){return s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))}
async function loadPrev(){if(busy)return;body.innerHTML='';msg('u',esc(T.pq));await sleep(reduce?0:300);
  const m=msg('a',esc(T.pa));const n=document.createElement('div');n.className='c-foot';n.textContent=T.back;body.append(n);body.scrollTop=body.scrollHeight;if(fine&&!sim)input.focus({preventScroll:true})}

/* scripted run (also the fallback for touch and idle) */
const chk=()=>{if(cancel)throw 0};
function mv(x0,y0,x1,y1,ms,fn){return new Promise(res=>{const t0=performance.now();(function f(n){chk();const k=Math.min(1,(n-t0)/ms),e=ease(k),x=x0+(x1-x0)*e,y=y0+(y1-y0)*e;place(x,y);fn&&fn(x,y,k);k<1?requestAnimationFrame(f):res()})(t0)})}
async function play(){
  if(sim)return;closeCard();cancel=false;sim=true;desk.classList.add('live','busy');playBtn.classList.add('hidden');
  try{
    const r=rect(),W=r.width,H=r.height,er=$('.err',desk).getBoundingClientRect(),
      ex=er.left-r.left-8,ey=er.top-r.top-8,ew=er.width+16,eh=er.height+16;
    await mv(-30,H*.9,W*.5,H*.55,650);
    const cx=W*.5,cy=H*.55;let t0=performance.now();
    await new Promise(res=>{(function f(n){chk();const u=(n-t0)/1000;place(cx+Math.sin(u*Math.PI*2*3.2)*W*.2*Math.min(1,u*3),cy+Math.sin(u*9)*5);u<1.05?requestAnimationFrame(f):res()})(t0)});
    summon();await sleep(450);chk();
    await mv(cx,cy,ex,ey,700);cur.classList.add('press');beginSel(ex,ey);
    await mv(ex,ey,ex+ew,ey+eh,800,(x,y)=>updateSel(x,y));cur.classList.remove('press');endSel();await sleep(1000);chk();
    const q=T.q;for(let i=1;i<=q.length;i++){input.value=q.slice(0,i);await sleep(38);chk()}
    await sleep(250);chk();input.value='';await ask(q);await sleep(900);chk();
  }catch(e){if(e!==0)console.error(e)}
  sim=false;cancel=false;desk.classList.remove('busy');playBtn.classList.remove('hidden');if(!desk.matches(':hover'))desk.classList.remove('live');
}
playBtn.addEventListener('click',()=>{touched=true;play()});
addEventListener('keydown',()=>{if(sim)cancel=true},true);
if(!reduce){let tm;new IntersectionObserver(es=>es.forEach(e=>{clearTimeout(tm);if(e.isIntersecting&&!touched)tm=setTimeout(()=>{if(!touched&&S===0)play()},5200)}),{threshold:.6}).observe(desk)}

/* ---------- how it works ---------- */
const steps=$$('.step'),figs=$$('.how-fig img');
function setStep(i){steps.forEach((s,k)=>s.classList.toggle('on',k===i));figs.forEach((f,k)=>f.classList.toggle('on',k===i))}
setStep(0);
const sio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)setStep(steps.indexOf(e.target))}),{rootMargin:'-42% 0px -42% 0px'});
steps.forEach(s=>{sio.observe(s);s.addEventListener('click',()=>setStep(steps.indexOf(s)))});

/* ---------- film ---------- */
const film=$('.film'),vid=$('video',film);
$('.big',film).addEventListener('click',()=>{vid.controls=true;vid.muted=false;vid.currentTime=0;vid.play().then(()=>film.classList.add('playing')).catch(()=>{vid.muted=true;vid.play();film.classList.add('playing')})});
vid.addEventListener('ended',()=>{film.classList.remove('playing');vid.controls=false});

/* ---------- features ---------- */
// models
const mq=$('#mq');
$$('[data-m]').forEach(b=>b.addEventListener('click',()=>{const i=+b.dataset.m,m=T.models[i];$$('[data-m]').forEach(x=>x.setAttribute('aria-selected',x===b));mq.style.setProperty('--mc',m.c);$('b',mq).textContent=m.n;$('span',mq).textContent=T.msample[i]}));
// pointer size
const rng=$('#psz'),pimg=$('#pimg'),pout=$('#pout');
const psz=()=>{pimg.style.transform=`scale(${rng.value/100})`;pout.textContent=rng.value+' %'};rng.addEventListener('input',psz);psz();
// theme
const th=$('#th');const THEMES={auto:['#171d2a','#232b3b','#f2f5fa'],light:['#ffffff','#d6dce8','#10141c'],dark:['#11161f','#2c3242','#f2f5fa'],super:['#000000','#1c1f27','#e8ecf3']};
$$('[data-th]').forEach(b=>b.addEventListener('click',()=>{const v=THEMES[b.dataset.th];$$('[data-th]').forEach(x=>x.setAttribute('aria-pressed',x===b));th.style.setProperty('--tb',v[0]);th.style.setProperty('--tl',v[1]);th.style.setProperty('--tt',v[2])}));
$('[data-th="super"]')?.click();
// keys
const kc={Meta:$('[data-k="meta"]'),Shift:$('[data-k="shift"]'),g:$('[data-k="g"]')},kok=$('.keys-ok');
const downs=new Set();let kt;
function kcheck(){if(downs.size===3){kok.classList.add('on');clearTimeout(kt);kt=setTimeout(()=>kok.classList.remove('on'),2200)}}
addEventListener('keydown',e=>{const k=e.key==='Meta'||e.key==='OS'?'Meta':e.key==='Shift'?'Shift':e.key.toLowerCase()==='g'?'g':null;if(!k)return;kc[k].classList.add('down');downs.add(k);kcheck()});
addEventListener('keyup',e=>{const k=e.key==='Meta'||e.key==='OS'?'Meta':e.key==='Shift'?'Shift':e.key.toLowerCase()==='g'?'g':null;if(!k)return;kc[k].classList.remove('down');downs.delete(k)});
$('.keys').addEventListener('click',async()=>{for(const k of['Meta','Shift','g']){kc[k].classList.add('down');downs.add(k);await sleep(160)}kcheck();await sleep(900);for(const k of['Meta','Shift','g']){kc[k].classList.remove('down');downs.delete(k)}});
// plans
const pl=$('.plans');$$('[data-v]',$('.seg-plan')).forEach(b=>b.addEventListener('click',()=>{pl.dataset.v=b.dataset.v;$$('[data-v]',b.parentNode).forEach(x=>x.setAttribute('aria-pressed',x===b))}));
})();
