(()=>{
"use strict";
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches,fine=matchMedia('(pointer:fine)').matches,coarse=matchMedia('(pointer:coarse)').matches;
const sleep=ms=>new Promise(r=>setTimeout(r,ms)),ease=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const store={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
const LANGS=window.SIA_LANGS,root=document.documentElement;
window.SIA_I18N=window.SIA_I18N||{};
let lang='en',theme=store.get('sia-theme')||'auto';
let cfg={sens:5,size:180,ripple:true,start:'capture',shake:true,model:0,auto:false};
try{Object.assign(cfg,JSON.parse(store.get('sia-cfg')||'{}'))}catch(e){}
const t=k=>(SIA_I18N[lang]&&SIA_I18N[lang][k])||SIA_I18N.en[k]||'';
const MODELS=[{n:'Gemini',c:'#7aa7ff'},{n:'ChatGPT',c:'#3ddc97'},{n:'Claude',c:'#ff9b6b'}];
const THEMES=[['auto','THEME_AUTO'],['light','THEME_LIGHT'],['dark','THEME_DARK'],['super','THEME_SUPER']];

/* ---------- language ---------- */
function detect(){
  const q=new URLSearchParams(location.search).get('lang');const ok=c=>LANGS.some(l=>l.c===c)?c:null;
  if(q&&ok(q))return q;const s=store.get('sia-lang');if(s&&ok(s))return s;
  for(const raw of(navigator.languages||[navigator.language||'en'])){
    const l=raw.toLowerCase();if(l.startsWith('zh'))return /tw|hk|mo|hant/.test(l)?'zh-TW':'zh-CN';
    if(l.startsWith('pt'))return 'pt-BR';if(l.startsWith('nb')||l.startsWith('nn')||l==='no')return 'nb';if(l.startsWith('iw'))return 'he';
    const b=ok(l.slice(0,2));if(b)return b}
  return 'en'}
function loadLang(c){return new Promise(res=>{if(SIA_I18N[c])return res();const s=document.createElement('script');s.src='i18n/'+c+'.js';s.onload=res;s.onerror=res;document.head.append(s)})}
async function setLang(c,persist=true){
  await loadLang(c);if(!SIA_I18N[c])c='en';lang=c;if(persist)store.set('sia-lang',c);
  const L=LANGS.find(x=>x.c===c);root.lang=c;root.dir=L&&L.r?'rtl':'ltr';applyText()}
function applyText(){
  $$('[data-i]').forEach(el=>{const v=t(el.dataset.i);if(!v)return;
    if(el.hasAttribute('data-kbd'))el.innerHTML=esc(v).replace(/Win\+Shift\+G/g,'<kbd>Win+Shift+G</kbd>');else el.textContent=v});
  document.title=t('title');$('meta[name=description]').content=t('lead');
  $('#langName').textContent=LANGS.find(x=>x.c===lang).n;
  const tl=THEMES.find(x=>x[0]===theme);$('#themeName').textContent=t(tl[1]);
  input.placeholder=t('ph');input.setAttribute('aria-label',t('ph'));
  $('.hist',card).title=$('.hist',card).ariaLabel=t('cont');$('.model',card).title=t('CHANGE_MODEL');$('.x',card).title=$('.x',card).ariaLabel=t('close');
  $('#swT').textContent='Shaker.IA - '+t('MENU_SETTINGS').replace(/[….]+$/,'');
  $$('.chips .chip[data-ci]').forEach(c=>c.lastChild.textContent=t('c'+c.dataset.ci));$$('.chip.cont').forEach(c=>c.firstElementChild.nextSibling.textContent=t('cont'));
  setHint();buildMenus();buildSettingsLists();buildFeatures();syncVideo();
  $('#mcp').textContent='Copy'}
function buildMenus(){
  const lm=$('.menu',$('#langPick'));lm.innerHTML=LANGS.map(l=>`<button role="option" data-c="${l.c}" aria-selected="${l.c===lang}" lang="${l.c}">${l.n}</button>`).join('');
  const tm=$('.menu',$('#themePick'));tm.innerHTML=THEMES.map(([v,k])=>`<button role="option" data-v="${v}" aria-selected="${v===theme}">${esc(t(k))}</button>`).join('')}
function pickToggle(p,on){const m=$('.menu',p),b=$('.pk',p);on=on??!m.classList.contains('on');$$('.menu').forEach(x=>x.classList.remove('on'));$$('.pk').forEach(x=>x.setAttribute('aria-expanded','false'));if(on){m.classList.add('on');b.setAttribute('aria-expanded','true');$('[aria-selected=true]',m)?.scrollIntoView({block:'center'})}}
$$('.pick').forEach(p=>{$('.pk',p).addEventListener('click',e=>{e.stopPropagation();pickToggle(p)})});
$('#langPick .menu').addEventListener('click',e=>{const b=e.target.closest('button');if(b){setLang(b.dataset.c);pickToggle($('#langPick'),false)}});
$('#themePick .menu').addEventListener('click',e=>{const b=e.target.closest('button');if(b){setTheme(b.dataset.v);pickToggle($('#themePick'),false)}});
addEventListener('click',()=>{$$('.menu').forEach(x=>x.classList.remove('on'));$$('.pk').forEach(x=>x.setAttribute('aria-expanded','false'))});
addEventListener('keydown',e=>{if(e.key==='Escape')$$('.menu').forEach(x=>x.classList.remove('on'))});

/* ---------- theme ---------- */
const mq=matchMedia('(prefers-color-scheme: light)');
function resolveTheme(){return theme==='auto'?(mq.matches?'light':'dark'):theme}
function setTheme(v,persist=true){theme=v;if(persist)store.set('sia-theme',v);root.dataset.t=resolveTheme();
  $('meta[name=theme-color]').content={light:'#f4f7fc',dark:'#07090f',super:'#000000'}[resolveTheme()];
  const tl=THEMES.find(x=>x[0]===theme);$('#themeName').textContent=t(tl[1]);buildMenus();buildFeatures();const s=$('#sTheme');if(s)s.value=theme}
mq.addEventListener?.('change',()=>{if(theme==='auto')setTheme('auto',false)});

/* ---------- reveal ---------- */
const rio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');rio.unobserve(e.target)}}),{threshold:.12});
$$('.rv').forEach(el=>rio.observe(el));

/* ---------- desk demo ---------- */
const desk=$('#desk'),cur=$('.cursor',desk),curSvg=$('svg',cur),sel=$('.sel',desk),card=$('.card',desk),tagEl=$('.dim-tag',desk),hint=$('.hint',desk),playBtn=$('#play'),toastEl=$('#toast');
const body=$('.c-body',card),input=$('input',card),form=$('form',card),modelBtn=$('.model',card);
let S=0,samples=[],sx=0,sy=0,sim=false,cancel=false,touched=false,busy=false;
if(fine)desk.classList.add('fine');
function setHint(){hint.textContent=S===0?(coarse?t('hint0t'):t('hint0')):S===1?t('hint1'):''}
function setS(n){S=n;desk.dataset.s=n;$$('.stp').forEach(el=>{const k=+el.dataset.k,a=n===0?1:n===3?3:2;el.classList.toggle('on',k===a);el.classList.toggle('done',k<a)});setHint()}
function toast(m){toastEl.textContent=m;toastEl.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>toastEl.classList.remove('on'),2600)}
function place(x,y){cur.style.transform=`translate3d(${x}px,${y}px,0)`}
const rect=()=>desk.getBoundingClientRect();
function pt(e){const r=rect();return{x:e.clientX-r.left,y:e.clientY-r.top}}
function applySize(){const k=cfg.size/180;curSvg.style.width=22*k+'px';curSvg.style.height=28*k+'px';$('img',cur).style.width=34*k+'px';
  const p=$('#pimg');if(p)p.style.transform=`scale(${cfg.size/100})`;const o=$('#pout');if(o)o.textContent=cfg.size+' %';const r=$('#psz');if(r)r.value=cfg.size}
function shaken(){const need=Math.max(2,Math.round(6-cfg.sens*.6));let dir=0,ext=samples[0].x,prev=ext,rev=0;
  for(const s of samples){const dx=s.x-prev;if(dx){const d=dx>0?1:-1;if(!dir)dir=d;else if(d!==dir&&Math.abs(prev-ext)>=45){rev++;ext=prev;dir=d}}prev=s.x}return rev>=need}
function summon(){
  if(S===3)closeCard();if(S!==0)return;
  if(cfg.start==='chat'){desk.classList.add('live');openCard(true);return}
  setS(1);if(cfg.ripple){cur.classList.remove('ping');void cur.offsetWidth;cur.classList.add('ping')}}
desk.addEventListener('pointerenter',e=>{if(e.pointerType!=='touch')desk.classList.add('live')});
desk.addEventListener('pointerleave',()=>{if(!sim){desk.classList.remove('live');samples=[];if(S===2)endSel()}});
desk.addEventListener('pointermove',e=>{
  if(sim||(e.pointerType==='touch'&&S!==2))return;const p=pt(e);place(p.x,p.y);
  if(S===0&&cfg.shake){samples.push({x:p.x,t:e.timeStamp});while(samples.length&&e.timeStamp-samples[0].t>700)samples.shift();if(samples.length>6&&shaken()){samples=[];summon()}}
  else if(S===2)updateSel(p.x,p.y)});
for(const el of [card,$('#tmenu'),$('.tbar',desk)]){el.addEventListener('pointerenter',()=>desk.classList.add('over-card'));el.addEventListener('pointerleave',()=>desk.classList.remove('over-card'))}
desk.addEventListener('pointerdown',e=>{
  if(e.target.closest('.card,.tbar,.tmenu,button'))return;touched=true;tmenu(false);if(sim)cancel=true;
  const p=pt(e);place(p.x,p.y);
  if(S===0&&e.pointerType==='touch'){summon();return}
  if(S===1){desk.setPointerCapture?.(e.pointerId);beginSel(p.x,p.y);cur.classList.add('press')}});
const up=()=>{cur.classList.remove('press');if(S===2)endSel()};desk.addEventListener('pointerup',up);desk.addEventListener('pointercancel',up);
function beginSel(x,y){sx=x;sy=y;setS(2);sel.className='sel on';updateSel(x,y)}
function updateSel(x,y){const l=Math.min(sx,x),tp=Math.min(sy,y),w=Math.abs(x-sx),h=Math.abs(y-sy);
  Object.assign(sel.style,{left:l+'px',top:tp+'px',width:w+'px',height:h+'px'});
  tagEl.style.display='block';tagEl.style.left=(x+14)+'px';tagEl.style.top=(y+18)+'px';tagEl.textContent=Math.round(w)+' × '+Math.round(h)}
function endSel(){tagEl.style.display='none';const w=parseFloat(sel.style.width)||0,h=parseFloat(sel.style.height)||0;
  if(w<36||h<28){sel.className='sel';setS(1);return}sel.classList.add('set');openCard()}
function modelSet(i){cfg.model=i%3;const m=MODELS[cfg.model];modelBtn.firstChild.nodeValue=m.n;modelBtn.style.setProperty('--mc',m.c)}
function chips(){const d=document.createElement('div');d.className='chips';
  d.innerHTML=[0,1,2].map(i=>`<button type="button" class="chip" data-ci="${i}"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.2 6.8L21 11l-6.8 2.2L12 20l-2.2-6.8L3 11l6.8-2.2z"/></svg>${esc(t('c'+i))}</button>`).join('')+
  `<button type="button" class="chip cont"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>${esc(t('cont'))}<em>PREMIUM</em></button>`;return d}
function openCard(noSel){
  setS(3);body.innerHTML='';const r=rect(),W=r.width,H=r.height;card.classList.add('on');const cw=card.offsetWidth,ch=card.offsetHeight;let x,y;
  $('.thumb',card).style.display=noSel?'none':'';
  if(noSel){x=(W-cw)/2;y=Math.max(8,(H*.9-ch)/2)}else{const l=parseFloat(sel.style.left),tp=parseFloat(sel.style.top),w=parseFloat(sel.style.width);
    x=l+w+14;if(x+cw>W-8)x=l-cw-14;if(x<8)x=Math.max(8,Math.min(W-cw-8,l+w/2-cw/2));y=Math.max(8,Math.min(H*.9-ch-8,tp))}
  card.style.left=x+'px';card.style.top=y+'px';card.style.setProperty('--ox',x>0?'0':'100%');
  body.append(chips());modelSet(cfg.model);input.value='';if(fine&&!sim)input.focus({preventScroll:true})}
function closeCard(){card.classList.remove('on');sel.className='sel';tagEl.style.display='none';busy=false;desk.classList.remove('over-card');setS(0)}
$('.x',card).addEventListener('click',closeCard);
addEventListener('keydown',e=>{if(e.key==='Escape'&&S>0&&!sim&&!$('#swBack').classList.contains('on'))closeCard();
  if(e.shiftKey&&e.metaKey&&e.key.toLowerCase()==='g'){e.preventDefault();desk.scrollIntoView({block:'center',behavior:'smooth'});summon()}});
modelBtn.addEventListener('click',()=>modelSet(cfg.model+1));
$('.hist',card).addEventListener('click',()=>loadPrev());
body.addEventListener('click',e=>{const c=e.target.closest('.chip');if(!c)return;if(c.classList.contains('cont'))loadPrev();else ask(c.textContent.trim())});
form.addEventListener('submit',e=>{e.preventDefault();ask(input.value.trim()||t('q'));input.value=''});
$('#hk').addEventListener('click',()=>{desk.scrollIntoView({block:'center',behavior:'smooth'});touched=true;summon()});
function msg(cls,html){const m=document.createElement('div');m.className='msg '+cls;m.innerHTML=html;body.append(m);body.scrollTop=body.scrollHeight;return m}
async function stream(text,code){const m=msg('a','<span class="cur"></span>'),sp=m.firstChild,sep=/[　-鿿฀-๿]/.test(text)?'':' ',words=sep?text.split(' '):[...text];let out='';
  for(const w of words){if(!card.classList.contains('on'))return;out+=(out&&sep?sep:'')+w;sp.textContent=out;sp.className='cur';body.scrollTop=body.scrollHeight;await sleep(reduce?8:sep?75:28)}
  sp.className='';if(code){const c=document.createElement('code');c.textContent=code;m.append(c);body.scrollTop=body.scrollHeight}}
async function ask(q){if(busy)return;busy=true;$('.chips',body)?.remove();msg('u',esc(q));await sleep(reduce?0:420);await stream(t('a'),'(items ?? []).map(renderItem)');busy=false}
async function loadPrev(q){if(busy)return;if(S!==3){desk.scrollIntoView({block:'center',behavior:'smooth'});desk.classList.add('live');openCard(true)}
  body.innerHTML='';msg('u',esc(q||t('pq')));await sleep(reduce?0:300);msg('a',esc(t('pa')));const n=document.createElement('div');n.className='c-foot';n.textContent=t('back');body.append(n);body.scrollTop=body.scrollHeight;if(fine&&!sim)input.focus({preventScroll:true})}

/* tray + settings window */
const tm=$('#tmenu');function tmenu(on){tm.classList.toggle('on',on)}
$('#trayBtn').addEventListener('click',e=>{e.stopPropagation();desk.classList.add('tried');tmenu(!tm.classList.contains('on'))});
tm.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;tmenu(false);if(b.dataset.act==='settings')openSettings();else toast(t('demo_only'))});
addEventListener('click',()=>tmenu(false));
const sw=$('#swBack'),sLang=$('#sLang'),sTheme=$('#sTheme');let snap=null;
function buildSettingsLists(){
  sLang.innerHTML=LANGS.map(l=>`<option value="${l.c}">${l.n}</option>`).join('');sLang.value=lang;
  sTheme.innerHTML=THEMES.map(([v,k])=>`<option value="${v}">${esc(t(k))}</option>`).join('');sTheme.value=theme;
  renderHist()}
let hist=null;
function renderHist(){const hl=$('#hList');if(!hist)hist=[0,1];
  hl.innerHTML=hist.length?hist.map(i=>`<div class="hl-row"><span>${esc(i?t('q'):t('pq'))}</span><button data-c="${i}">${esc(t('HIST_CONTINUE'))}</button><button data-d="${i}">${esc(t('HIST_DELETE'))}</button></div>`).join('')+`<button class="cp" data-clr style="justify-self:start">${esc(t('HIST_CLEAR'))}</button>`:`<p class="sw-note">${esc(t('HIST_EMPTY'))}</p>`}
$('#hList').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
  if(b.dataset.clr!==undefined)hist=[];else if(b.dataset.d!==undefined)hist=hist.filter(i=>i!=b.dataset.d);
  else if(b.dataset.c!==undefined){const i=+b.dataset.c;closeSettings(true);loadPrev(i?t('q'):t('pq'));return}renderHist()});
function sync(){$('#sShake').checked=cfg.shake;$('#sSens').value=cfg.sens;$('#oSens').textContent=cfg.sens;$('#sStart').value=cfg.start;$('#sSize').value=cfg.size;$('#oSize').textContent=cfg.size+' %';$('#sRip').checked=cfg.ripple;$('#sAuto').checked=cfg.auto;sLang.value=lang;sTheme.value=theme}
function openSettings(){snap={lang,theme,cfg:{...cfg}};sync();$$('.sw-tabs button').forEach(b=>b.setAttribute('aria-selected',b.dataset.p==='g'));$$('.sw-p').forEach(p=>p.classList.toggle('on',p.dataset.p==='g'));sw.classList.add('on');$('.sw-x',sw).focus()}
function closeSettings(keep){if(!keep&&snap){setLang(snap.lang,false);setTheme(snap.theme,false);cfg=snap.cfg;applySize();store.set('sia-lang',snap.lang);store.set('sia-theme',snap.theme)}sw.classList.remove('on');snap=null;$('#trayBtn').focus({preventScroll:true})}
$('.sw-x',sw).addEventListener('click',()=>closeSettings());$('#swCancel').addEventListener('click',()=>closeSettings());
$('#swSave').addEventListener('click',()=>{store.set('sia-cfg',JSON.stringify(cfg));closeSettings(true)});
sw.addEventListener('pointerdown',e=>{if(e.target===sw)closeSettings()});
addEventListener('keydown',e=>{if(e.key==='Escape'&&sw.classList.contains('on'))closeSettings()});
$$('.sw-tabs button').forEach(b=>b.addEventListener('click',()=>{$$('.sw-tabs button').forEach(x=>x.setAttribute('aria-selected',x===b));$$('.sw-p').forEach(p=>p.classList.toggle('on',p.dataset.p===b.dataset.p))}));
sLang.addEventListener('change',()=>setLang(sLang.value));sTheme.addEventListener('change',()=>setTheme(sTheme.value));
$('#sShake').addEventListener('change',e=>cfg.shake=e.target.checked);$('#sRip').addEventListener('change',e=>cfg.ripple=e.target.checked);$('#sAuto').addEventListener('change',e=>cfg.auto=e.target.checked);
$('#sStart').addEventListener('change',e=>cfg.start=e.target.value);
$('#sSens').addEventListener('input',e=>{cfg.sens=+e.target.value;$('#oSens').textContent=cfg.sens});
$('#sSize').addEventListener('input',e=>{cfg.size=+e.target.value;$('#oSize').textContent=cfg.size+' %';applySize()});
$('#sShow').addEventListener('change',e=>$('#sKey').type=e.target.checked?'text':'password');
const mc=[...Array(16)].map(()=>'0123456789ABCDEF'[Math.random()*16|0]).join('');$('#mcode').value=mc.replace(/(.{4})(?=.)/g,'$1-');
$('#mcp').addEventListener('click',async e=>{try{await navigator.clipboard.writeText($('#mcode').value);e.target.textContent='✓'}catch(_){$('#mcode').select()}});

/* scripted run */
const chk=()=>{if(cancel)throw 0};
function mv(x0,y0,x1,y1,ms,fn){return new Promise(res=>{const t0=performance.now();(function f(n){chk();const k=Math.min(1,(n-t0)/ms),e=ease(k),x=x0+(x1-x0)*e,y=y0+(y1-y0)*e;place(x,y);fn&&fn(x,y,k);k<1?requestAnimationFrame(f):res()})(t0)})}
async function play(){
  if(sim)return;if(sw.classList.contains('on'))return;closeCard();tmenu(false);cancel=false;sim=true;desk.classList.add('live','busy');playBtn.classList.add('hidden');
  try{const r=rect(),W=r.width,H=r.height,er=$('.err',desk).getBoundingClientRect(),ex=er.left-r.left-8,ey=er.top-r.top-8,ew=er.width+16,eh=er.height+16;
    await mv(-30,H*.9,W*.5,H*.5,650);const cx=W*.5,cy=H*.5,t0=performance.now();
    await new Promise(res=>{(function f(n){chk();const u=(n-t0)/1000;place(cx+Math.sin(u*Math.PI*2*3.2)*W*.2*Math.min(1,u*3),cy+Math.sin(u*9)*5);u<1.05?requestAnimationFrame(f):res()})(t0)});
    const keep=cfg.start;cfg.start='capture';summon();cfg.start=keep;await sleep(450);chk();
    await mv(cx,cy,ex,ey,700);cur.classList.add('press');beginSel(ex,ey);
    await mv(ex,ey,ex+ew,ey+eh,800,(x,y)=>updateSel(x,y));cur.classList.remove('press');endSel();await sleep(1000);chk();
    const q=t('q');for(let i=1;i<=q.length;i++){input.value=q.slice(0,i);await sleep(38);chk()}
    await sleep(250);chk();input.value='';await ask(q);await sleep(900);chk()
  }catch(e){if(e!==0)console.error(e)}
  sim=false;cancel=false;desk.classList.remove('busy');playBtn.classList.remove('hidden');if(!desk.matches(':hover'))desk.classList.remove('live')}
playBtn.addEventListener('click',()=>{touched=true;play()});
$('#tryAgain').addEventListener('click',()=>{touched=true;desk.scrollIntoView({block:'center',behavior:'smooth'});setTimeout(play,reduce?0:650)});
addEventListener('keydown',()=>{if(sim)cancel=true},true);
if(!reduce){let tmr;new IntersectionObserver(es=>es.forEach(e=>{clearTimeout(tmr);if(e.isIntersecting&&!touched)tmr=setTimeout(()=>{if(!touched&&S===0&&!sw.classList.contains('on'))play()},5200)}),{threshold:.6}).observe(desk)}
const clk=()=>{const d=new Date();$('#clk').textContent=d.getHours()+':'+String(d.getMinutes()).padStart(2,'0')};clk();setInterval(clk,30000);

/* ---------- film ---------- */
const film=$('.film'),vid=$('video',film);
function syncVideo(){if(film.classList.contains('playing')||vid.currentTime>0)return;const m=lang==='es'||lang==='fr'?lang:'en';const s=`media/${m}/ShakerIA-promo.mp4`;if(!vid.src.endsWith(s)){vid.src=s;vid.poster=`media/${m}/poster.png`}}
$('.big',film).addEventListener('click',()=>{vid.controls=true;vid.muted=false;vid.currentTime=0;vid.play().then(()=>film.classList.add('playing')).catch(()=>{vid.muted=true;vid.play();film.classList.add('playing')})});
vid.addEventListener('ended',()=>{film.classList.remove('playing');vid.controls=false});

/* ---------- features ---------- */
function buildFeatures(){
  const tabs=$('#mtabs');tabs.innerHTML=MODELS.map((m,i)=>`<button role="tab" data-m="${i}" aria-selected="${i===cfg.model}">${m.n}</button>`).join('');
  const m=MODELS[cfg.model];$('#mq').style.setProperty('--mc',m.c);$('b',$('#mq')).textContent=m.n;$('span',$('#mq')).textContent=t('q');
  $('#thseg').innerHTML=THEMES.map(([v,k])=>`<button data-th="${v}" aria-pressed="${v===theme}">${esc(t(k))}</button>`).join('');
  const names=LANGS.map(l=>l.n),mk=a=>'<div class="marq"><div>'+[...a,...a].map(n=>`<span data-n="${n}" ${n===LANGS.find(x=>x.c===lang).n?'aria-current="true"':''}>${n}</span>`).join('')+'</div></div>';
  $('#marq').innerHTML=mk(names.slice(0,17))+mk(names.slice(17));
  const tv={auto:['#171d2a','#232b3b','#f2f5fa'],light:['#ffffff','#d6dce8','#10141c'],dark:['#11161f','#2c3242','#f2f5fa'],super:['#000000','#1c1f27','#e8ecf3']}[theme];const th=$('#th');th.style.setProperty('--tb',tv[0]);th.style.setProperty('--tl',tv[1]);th.style.setProperty('--tt',tv[2])}
document.addEventListener('click',e=>{
  const mt=e.target.closest('[data-m]');if(mt){cfg.model=+mt.dataset.m;store.set('sia-cfg',JSON.stringify(cfg));buildFeatures();return}
  const th=e.target.closest('[data-th]');if(th){setTheme(th.dataset.th);return}
  const sp=e.target.closest('.marq span');if(sp){const l=LANGS.find(x=>x.n===sp.dataset.n);if(l)setLang(l.c)}});
$('#psz').addEventListener('input',e=>{cfg.size=+e.target.value;applySize();store.set('sia-cfg',JSON.stringify(cfg))});
const kc={Meta:$('[data-k="meta"]'),Shift:$('[data-k="shift"]'),g:$('[data-k="g"]')},kok=$('.keys-ok'),downs=new Set();let kt;
const kname=e=>e.key==='Meta'||e.key==='OS'?'Meta':e.key==='Shift'?'Shift':e.key.toLowerCase()==='g'?'g':null;
function kcheck(){if(downs.size===3){kok.classList.add('on');clearTimeout(kt);kt=setTimeout(()=>kok.classList.remove('on'),2200)}}
addEventListener('keydown',e=>{const k=kname(e);if(!k)return;kc[k].classList.add('down');downs.add(k);kcheck()});
addEventListener('keyup',e=>{const k=kname(e);if(!k)return;kc[k].classList.remove('down');downs.delete(k)});
$('.keys').addEventListener('click',async()=>{for(const k of['Meta','Shift','g']){kc[k].classList.add('down');downs.add(k);await sleep(160)}kcheck();await sleep(900);for(const k of['Meta','Shift','g']){kc[k].classList.remove('down');downs.delete(k)}});
const pl=$('.plans');$$('[data-v]',$('.seg-plan')).forEach(b=>b.addEventListener('click',()=>{pl.dataset.v=b.dataset.v;$$('[data-v]',b.parentNode).forEach(x=>x.setAttribute('aria-pressed',x===b))}));

/* ---------- boot ---------- */
(async()=>{
  setTheme(theme,false);applySize();modelSet(cfg.model);setS(0);
  await setLang(detect(),false);
  if(new URLSearchParams(location.search).get('open')==='settings')openSettings()})();
})();
