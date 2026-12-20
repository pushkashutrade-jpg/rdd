document.addEventListener('click',e=>{
  const el=e.target.closest('[data-a]');if(!el)return;
  if(el.id=='md'&&e.target!==el)return;
  const f=A[el.dataset.a];if(f)f(el.dataset,el,e);
});
document.addEventListener('keydown',e=>{if(e.key=='Enter'&&F&&e.target.tagName=='INPUT'&&e.target.type!='file'){e.preventDefault();A.ok()}});
let sx=0;
document.addEventListener('touchstart',e=>{sx=e.touches[0].clientX;LT=Date.now()},{passive:true});
document.addEventListener('touchend',e=>{LT=Date.now();if(!e.target.closest('.strip'))return;const dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>60){dir=dx<0?1:-1;sel=add(sel,dx<0?7:-7);render()}},{passive:true});
['gesturestart','gesturechange','gestureend'].forEach(n=>document.addEventListener(n,e=>e.preventDefault()));
document.addEventListener('dblclick',e=>e.preventDefault());
document.addEventListener('contextmenu',e=>{if(!e.target.closest('input,textarea'))e.preventDefault()});
document.addEventListener('selectstart',e=>{if(!e.target.closest('input,textarea'))e.preventDefault()});
document.addEventListener('pointerdown',e=>{if(e.target.closest('#pb')){lpF=false;clearTimeout(lpT);lpT=setTimeout(()=>{lpF=true;avModal()},550)}});
['pointerup','pointercancel','touchmove','scroll'].forEach(n=>document.addEventListener(n,()=>clearTimeout(lpT),true));
document.addEventListener('input',e=>{
  const t=e.target;
  if(t.id=='imp'){impArm=false;return}
  if(t.tagName!='TEXTAREA'||t.dataset.w==null)return;
  DR[t.dataset.w]=t.value;const b=$('#psv');if(b)b.classList.toggle('gh',!dirty());
});
document.addEventListener('change',e=>{
  const t=e.target,f=t.files&&t.files[0];if(!f)return;
  if(t.id=='impf'){const r=new FileReader();r.onload=()=>{$('#imp').value=r.result;impArm=false;const i=$('#impi');if(i)i.textContent='Файл «'+f.name+'» загружен. Нажмите «Импортировать».'};r.onerror=()=>toast('Не удалось прочитать файл');r.readAsText(f)}
  else if(t.id=='avf')openCrop(f,d=>{S.avatar=d;render();toast('Фото обновлено')});
  setTimeout(()=>{try{t.value=''}catch(e){}},0);
});
let day=T();
document.addEventListener('visibilitychange',()=>{
  if(document.hidden){flush();return}
  if(T()!=day){if(sel==day)sel=T();day=T();if(!modalOpen()&&tab!=6)render()}
  checkRemind();updRates();setTimeout(checkBuddy,1000);
});
addEventListener('pagehide',flush);
if('serviceWorker' in navigator){
  addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));
}
addEventListener('resize',fixSp);
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fixSp);
setInterval(()=>{if(T()!=day){if(sel==day)sel=T();day=T();if(!modalOpen()&&tab!=6)render()}checkRemind();checkBuddy()},60000);
try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(e){}

const NAVL=['Главная','План','Тело','Деньги','Стрики'];
/* жидкая обводка: пружина с растяжением по скорости */
const NB={x:0,v:0,tx:0,s:1,sv:0,ts:1,w:0,run:false,t0:0,drag:false,rm:matchMedia('(prefers-reduced-motion:reduce)').matches};
const navItems=()=>$('#nv').querySelectorAll('div');
function nbDraw(){const b=$('#nv').firstChild,sp=Math.min(.22,Math.abs(NB.v)/1400);b.style.transform=`translate3d(${NB.x.toFixed(2)}px,0,0) scale(${(NB.s*(1+sp)).toFixed(3)},${(NB.s*(1-sp*.5)).toFixed(3)})`}
function nbLoop(t){
  const dt=Math.min(.032,(t-NB.t0)/1000||.016);NB.t0=t;
  const K=NB.drag?420:260,C=NB.drag?30:22;
  NB.v+=((NB.tx-NB.x)*K-NB.v*C)*dt;NB.x+=NB.v*dt;
  NB.sv+=((NB.ts-NB.s)*300-NB.sv*20)*dt;NB.s+=NB.sv*dt;
  if(Math.abs(NB.tx-NB.x)<.05&&Math.abs(NB.v)<.5&&Math.abs(NB.ts-NB.s)<.002&&Math.abs(NB.sv)<.02){NB.x=NB.tx;NB.v=0;NB.s=NB.ts;NB.sv=0;nbDraw();NB.run=false;return}
  nbDraw();requestAnimationFrame(nbLoop);
}
function nbGo(tx,ts,snap){NB.tx=tx;NB.ts=ts;if(snap||NB.rm){NB.x=tx;NB.v=0;NB.s=ts;NB.sv=0;nbDraw();return}if(!NB.run){NB.run=true;NB.t0=performance.now();requestAnimationFrame(nbLoop)}}
function navBub(i,snap,sc){const nv=$('#nv');if(i<0){nv.classList.remove('has');return}const it=navItems()[i];if(!it)return;nv.firstChild.style.width=it.offsetWidth+'px';NB.w=it.offsetWidth;const was=nv.classList.contains('has');nv.classList.add('has');nbGo(it.offsetLeft,sc||1,snap||!was)}
function renderNav(){
  const nv=$('#nv'),first=!nv.firstChild;
  if(first)nv.innerHTML='<i class="nbub"></i>'+NAVL.map((x,i)=>`<div data-n="${i}"><b>${svg(NAVIC[i])}</b>${x}</div>`).join('');
  navItems().forEach((e,i)=>e.classList.toggle('on',tab==i));
  navBub(tab<5?tab:-1,first);
}
/* нижнее меню: зажать и вести пальцем, обводка течёт за пальцем */
(function(){
  const nv=$('#nv');let on=false,hv=-1;
  const cl=(v,a,b)=>Math.max(a,Math.min(b,v)),home=()=>navBub(tab<5?tab:-1);
  const idx=(x,y)=>{const r=nv.getBoundingClientRect();if(y<r.top-110)return -1;const w=(r.width-16)/5;return cl(Math.floor((x-r.left-8)/w),0,4)};
  const mark=i=>{hv=i;navItems().forEach((e,k)=>e.classList.toggle('hv',k==i))};
  nv.addEventListener('pointerdown',e=>{on=true;NB.drag=false;try{nv.setPointerCapture(e.pointerId)}catch(x){}nv.classList.add('prs');const i=idx(e.clientX,e.clientY);mark(i);if(i>=0)navBub(i,false,1.08)});
  nv.addEventListener('pointermove',e=>{
    if(!on)return;const i=idx(e.clientX,e.clientY);if(i!=hv)mark(i);
    if(i<0){NB.drag=false;home();return}
    const r=nv.getBoundingClientRect(),its=navItems(),l0=its[0].offsetLeft,l4=its[4].offsetLeft;
    NB.drag=true;nv.classList.add('has');nbGo(cl(e.clientX-r.left-NB.w/2,l0,l4),1.08);
  });
  const end=go=>{if(!on)return;on=false;NB.drag=false;nv.classList.remove('prs');const i=hv;mark(-1);if(go&&i>=0)A.go({n:i});home()};
  nv.addEventListener('pointerup',()=>end(1));nv.addEventListener('pointercancel',()=>end(0));
  addEventListener('resize',()=>navBub(tab<5?tab:-1,true));
})();

function showTransferNotice(){
  const key='rd-transfer-2:'+location.pathname.replace(/index\.html$/,'');
  try{if(localStorage.getItem(key))return}catch{}
  modal(`<section role="dialog" aria-labelledby="transfer-title" aria-modal="true">
    <h2 id="transfer-title">Важно · переход на RD 2.0</h2>
    <p>Если ты уже пользуешься RD, перенеси данные перед началом работы.</p>
    <p>1. В старой версии открой <b>Настройки → Экспорт → Скопировать</b>.</p>
    <p>2. Открой RD по новой ссылке, чтобы загрузить обновление.</p>
    <p>3. Если данные не появились, выбери <b>Импорт</b>, вставь скопированный текст и подтверди замену данных.</p>
    <small>Если всё уже на месте или ты впервые в RD, нажми «Продолжить». Видео хранятся отдельно.</small>
    ${FRESH?'':'<button class="b gh full" data-a="exp">Экспорт данных</button>'}
    <button class="b full" data-a="imp">Импорт из текста</button>
    <button class="b gh full" data-a="close">Продолжить</button>
  </section>`);
  try{localStorage.setItem(key,'1')}catch{}
}
S.seenVer=VER;
flush();
render();
showTransferNotice();
setTimeout(checkRemind,700);
setTimeout(updRates,1200);
setTimeout(checkBuddy,3000);

