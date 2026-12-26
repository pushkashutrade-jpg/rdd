// Safari exposes pinch gestures separately from touch events.
// Keep single-finger taps native, including rapid taps on counters.
(()=>{
  const options={capture:true,passive:false};
  const cancel=e=>{if(e.cancelable)e.preventDefault()};
  for(const name of ['gesturestart','gesturechange','gestureend'])
    document.addEventListener(name,cancel,options);
  const multi=e=>{
    if(e.touches.length>1)cancel(e);
  };
  document.addEventListener('touchstart',multi,options);
  document.addEventListener('touchmove',multi,options);
  document.addEventListener('dblclick',e=>{
    if(!e.target.closest('input,textarea,[contenteditable=true]'))cancel(e);
  },options);
})();
const textFields='textarea,input:not([type]),input:is([type=text],[type=number],[type=search],[type=email],[type=tel],[type=url],[type=password])';
/* ===== ввод текста и клавиатура iOS =====
   Раньше фокус ставился вручную в touchend. Из-за этого iOS двигал экран под пальцем,
   «призрачный» click попадал в подложку шторки (#md data-a=close) и окно закрывалось,
   а нижнее меню оставалось сдвинутым. Теперь поля фокусируются нативно,
   а положение шторки считается по visualViewport. */
const root=document.documentElement,vv=window.visualViewport;
let kbOn=false,vpT=0,mdDown=false;
function fitViewport(){
  if(vv){
    root.style.setProperty('--vvh',vv.height+'px');
    root.style.setProperty('--vvt',vv.offsetTop+'px');
    kbOn=innerHeight-vv.height>120;
    root.classList.toggle('kb',kbOn);
  }
}
function fieldFocused(){const a=document.activeElement;return !!(a&&a.matches&&a.matches('input,textarea,select'))}
/* вернуть страницу на место после закрытия клавиатуры */
function resetViewport(){
  clearTimeout(vpT);
  vpT=setTimeout(()=>{
    if(fieldFocused())return;
    fitViewport();
    if(scrollX||scrollY||(vv&&vv.offsetTop))scrollTo(0,0);
    if(!NB.run&&!NB.drag&&$('#nv').firstChild)navBub(navIdx());
  },80);
}
function focusField(field){
  if(field && !field.disabled && !field.readOnly && field.isConnected){
    try{field.focus({preventScroll:true})}catch(e){field.focus()}
  }
}
if(vv){
  vv.addEventListener('resize',()=>{fitViewport();if(!kbOn)resetViewport()});
  vv.addEventListener('scroll',fitViewport);
}
document.addEventListener('focusin',e=>{
  fitViewport();
  const f=e.target,sh=f.closest&&f.closest('.sh');
  if(sh&&f.matches(textFields))setTimeout(()=>{if(document.activeElement===f)f.scrollIntoView({block:'nearest',behavior:'smooth'})},320);
});
document.addEventListener('focusout',()=>{setTimeout(()=>{if(!fieldFocused())resetViewport()},60)});
let backdropFocused=false,closingUntil=0;
document.addEventListener('pointerdown',e=>{
  mdDown=e.target.id==='md';backdropFocused=mdDown&&fieldFocused();
},true);
document.addEventListener('input',e=>{if(e.target.closest('#md'))modalDirty=true});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&modalOpen()){e.preventDefault();if(!modalDirty||confirm('Закрыть без сохранения?'))close()}
});
// A drag or long press owns only its own release. Never debounce the next tap.
let press=null,ignoreRelease=false,multiTouch=false;
function clearPress(){
  if(press)press.el.removeAttribute('data-pressed');
  press=null;
}
document.addEventListener('pointerdown',e=>{
  if(!e.isPrimary){multiTouch=true;ignoreRelease=true;clearPress();endCount();clearTimeout(lpT);return}
  clearPress();ignoreRelease=false;multiTouch=false;
  if(e.button!==0||e.target.closest('input,textarea,select,label'))return;
  const el=e.target.closest('[data-a],button,.t,summary');
  if(!el||el.id==='md'||el.disabled)return;
  press={el,x:e.clientX,y:e.clientY,id:e.pointerId};
  el.setAttribute('data-pressed','');
},true);
document.addEventListener('pointermove',e=>{
  if(!press||e.pointerId!==press.id)return;
  if(Math.hypot(e.clientX-press.x,e.clientY-press.y)>12){
    ignoreRelease=true;clearPress();clearTimeout(lpT);endCount();
  }
},true);
document.addEventListener('pointerup',clearPress,true);
document.addEventListener('pointercancel',()=>{ignoreRelease=true;clearPress()},true);
window.addEventListener('blur',()=>{clearPress();clearTimeout(lpT)});
document.addEventListener('keydown',e=>{
  if(!e.repeat&&e.target.matches('[role=checkbox][data-a=tg]')&&['Enter',' '].includes(e.key)){
    e.preventDefault();e.target.click();
  }
});
document.addEventListener('contextmenu',e=>{
  if(!e.target.closest('input,select,textarea,[contenteditable=true],a'))e.preventDefault();
});
document.addEventListener('click',e=>{
  if(performance.now()<closingUntil&&e.isTrusted&&e.detail>0&&!modalOpen()){e.preventDefault();return}
  if(ignoreRelease&&e.isTrusted&&e.detail>0){e.preventDefault();return}
  if(e.target.closest('input,textarea,select,option'))return;
  let el=e.target.closest('[data-a]');
  if(!el&&e.target.closest('.t')&&!e.target.closest('button,a,summary'))el=e.target.closest('.t').querySelector('[data-a=tg]');
  if(!el||el.disabled)return;
  if(el.id=='md'){
    if(e.target!==el)return;
    /* закрывать по подложке только если и нажатие началось на ней, и поле не в фокусе */
    if(!mdDown)return;
    if(backdropFocused||fieldFocused()){document.activeElement.blur();return}
    if(modalDirty&&!confirm('Закрыть без сохранения?'))return;
  }
  if(!NB.rm&&el.id!=='md'&&el.animate)el.animate([{opacity:.64},{opacity:1}],{duration:155,easing:'ease-out'});
  const previous=$('#md .sh');
  const f=A[el.dataset.a];if(f)f(el.dataset,el,e);
  const sheet=$('#md.open .sh');
  if(sheet && sheet!==previous){
    const first=sheet.querySelector('input:not([type=hidden]):not([type=file]),textarea,select');
    if(first?.matches(textFields))focusField(first);
  }
});
document.addEventListener('keydown',e=>{
  if(e.key!='Enter'||!F||e.target.tagName!='INPUT'||e.target.type=='file')return;
  e.preventDefault();
  /* Enter в «Названии» переходит к «Описанию», а не сохраняет форму */
  const sh=e.target.closest('.sh'),all=sh?[...sh.querySelectorAll(textFields)]:[],i=all.indexOf(e.target);
  if(i>=0&&i<all.length-1){focusField(all[i+1]);return}
  e.target.blur();A.ok();
});
document.addEventListener('pointerdown',()=>{LT=Date.now()},{passive:true});
/* удержание профиля 10 секунд открывает ввод кода; фото меняется внутри профиля */
let lpAt=0;
document.addEventListener('pointerdown',e=>{
  if(!e.isPrimary||!e.target.closest('#pb'))return;
  clearTimeout(lpT);lpAt=Date.now();
  lpT=setTimeout(()=>{ignoreRelease=true;lpAt=0;if(DMX.u)toast('Режим уже в настройках');else A.dmPin()},10000);
});
['pointerup','pointercancel','scroll'].forEach(n=>document.addEventListener(n,()=>{
  clearTimeout(lpT);
  if(lpAt&&Date.now()-lpAt>800)ignoreRelease=true;
  lpAt=0;
},true));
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
function updateDay(){
  const now=T();if(now===day||modalOpen()||dirty()||fieldFocused())return;
  if(sel===day)sel=now;
  day=now;render();
}
document.addEventListener('focusout',()=>setTimeout(()=>{updateDay();if(retryRead)refreshStorage()},50));
document.addEventListener('visibilitychange',()=>{
  if(document.hidden){flush();return}
  if(retryRead)refreshStorage();
  updateDay();
  checkRemind();updRates();setTimeout(checkBuddy,1000);
});
addEventListener('pagehide',flush);
if('serviceWorker' in navigator){
  addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));
}
setInterval(()=>{updateDay();checkRemind();checkBuddy()},60000);
try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(e){}

const NAVL=['Главная','План','Тело','Деньги','Стрики'];
const NAVS=()=>DARK?[0,2,4]:[0,1,2,3,4],navIdx=()=>NAVS().indexOf(tab),NAVLD={4:'Стрик'};
/* жидкая обводка: пружина с растяжением по скорости */
const NB={x:0,v:0,tx:0,s:1,sv:0,ts:1,w:0,run:false,t0:0,drag:false,rm:matchMedia('(prefers-reduced-motion:reduce)').matches};
const navItems=()=>$('#nv').querySelectorAll('div');
function nbDraw(){const b=$('#nv').firstChild,sp=Math.min(.22,Math.abs(NB.v)/1400);b.style.transform=`translate3d(${NB.x.toFixed(2)}px,0,0) scale(${(NB.s*(1+sp)).toFixed(3)},${(NB.s*(1-sp*.5)).toFixed(3)})`}
function nbLoop(t){
  const dt=Math.max(.001,Math.min(.032,(t-NB.t0)/1000||.016));NB.t0=t;
  const K=NB.drag?420:260,C=NB.drag?30:22;
  NB.v+=((NB.tx-NB.x)*K-NB.v*C)*dt;NB.x+=NB.v*dt;
  NB.sv+=((NB.ts-NB.s)*300-NB.sv*20)*dt;NB.s+=NB.sv*dt;
  if(Math.abs(NB.tx-NB.x)<.05&&Math.abs(NB.v)<.5&&Math.abs(NB.ts-NB.s)<.002&&Math.abs(NB.sv)<.02){NB.x=NB.tx;NB.v=0;NB.s=NB.ts;NB.sv=0;nbDraw();NB.run=false;return}
  nbDraw();requestAnimationFrame(nbLoop);
}
function nbGo(tx,ts,snap){NB.tx=tx;NB.ts=ts;if(snap||NB.rm){NB.x=tx;NB.v=0;NB.s=ts;NB.sv=0;nbDraw();return}if(!NB.run){NB.run=true;NB.t0=performance.now();requestAnimationFrame(nbLoop)}}
function navBub(i,snap,sc){const nv=$('#nv');if(i<0){nv.classList.remove('has');return}const it=navItems()[i];if(!it)return;nv.firstChild.style.width=it.offsetWidth+'px';NB.w=it.offsetWidth;const was=nv.classList.contains('has');nv.classList.add('has');nbGo(it.offsetLeft,sc||1,snap||!was)}
function renderNav(){
  const nv=$('#nv'),mk=DARK?'d':'n',rebuilt=!nv.firstChild||nv.dataset.m!==mk;
  if(rebuilt){nv.dataset.m=mk;nv.innerHTML='<i class="nbub"></i>'+NAVS().map(t=>`<div data-n="${t}"><b>${svg(NAVIC[t])}</b>${DARK&&NAVLD[t]||NAVL[t]}</div>`).join('')}
  navItems().forEach((e,i)=>e.classList.toggle('on',navIdx()==i));
  navBub(navIdx(),rebuilt);
}
/* нижнее меню: зажать и вести пальцем, обводка течёт за пальцем */
(function(){
  const nv=$('#nv');let on=false,hv=-1;
  const cl=(v,a,b)=>Math.max(a,Math.min(b,v)),home=()=>navBub(navIdx());
  const idx=(x,y)=>{const r=nv.getBoundingClientRect();if(y<r.top-16||y>r.bottom+12||x<r.left-10||x>r.right+10)return -1;const n=NAVS().length,w=(r.width-16)/n;return cl(Math.floor((x-r.left-8)/w),0,n-1)};
  const mark=i=>{hv=i;navItems().forEach((e,k)=>e.classList.toggle('hv',k==i))};
  nv.addEventListener('pointerdown',e=>{if(!e.isPrimary||e.button!==0||on||modalOpen()||performance.now()<closingUntil)return;on=true;NB.drag=false;try{nv.setPointerCapture(e.pointerId)}catch(x){}nv.classList.add('prs');const i=idx(e.clientX,e.clientY);mark(i);if(i>=0)navBub(i,false,1.08)});
  nv.addEventListener('pointermove',e=>{
    if(!on||!e.isPrimary)return;const i=idx(e.clientX,e.clientY);if(i!=hv)mark(i);
    if(i<0){NB.drag=false;home();return}
    const r=nv.getBoundingClientRect(),its=navItems(),l0=its[0].offsetLeft,l4=its[its.length-1].offsetLeft;
    NB.drag=true;nv.classList.add('has');nbGo(cl(e.clientX-r.left-NB.w/2,l0,l4),1.08);
  });
  const end=go=>{if(!on)return;on=false;NB.drag=false;nv.classList.remove('prs');const i=hv;mark(-1);if(go&&i>=0&&!multiTouch)A.go({n:NAVS()[i]});home()};
  nv.addEventListener('pointerup',e=>{if(e.isPrimary&&on){hv=idx(e.clientX,e.clientY);end(1)}});
  nv.addEventListener('pointercancel',e=>{if(e.isPrimary)end(0)});
  nv.addEventListener('lostpointercapture',()=>end(0));
  addEventListener('resize',()=>navBub(navIdx(),true));
})();

const selectorTracks='.seg,.chips,.strip,.thp';
let slide=null;
function moveHighlight(track,item,center){
  const width=item.offsetWidth;
  const left=center==null?item.offsetLeft:Math.max(0,Math.min(track.scrollWidth-width,center-width/2));
  track.style.setProperty('--slide-x',left+'px');
  track.style.setProperty('--slide-y',item.offsetTop+'px');
  track.style.setProperty('--slide-w',width+'px');
  track.style.setProperty('--slide-h',(track.matches('.thp')?item.firstElementChild.offsetHeight:item.offsetHeight)+'px');
}
function positionSelectors(){
  document.querySelectorAll(selectorTracks).forEach(track=>{
    const item=track.querySelector(':scope > .on');
    if(!item||slide?.track===track)return;
    moveHighlight(track,item);
    if(track.matches('.chips')&&track.scrollWidth>track.clientWidth){
      const l=item.offsetLeft,r=l+item.offsetWidth;
      if(l<track.scrollLeft+8||r>track.scrollLeft+track.clientWidth-8){
        const x=l-(track.clientWidth-item.offsetWidth)/2;
        track.scrollTo({left:x,behavior:NB.rm?'instant':'smooth'});
      }
    }
  });
}
addEventListener('resize',positionSelectors);
document.fonts?.ready.then(positionSelectors);
document.addEventListener('pointerdown',e=>{
  if(!e.isPrimary||e.button!==0||slide||performance.now()<closingUntil)return;
  const item=e.target.closest('[data-a]');
  const track=item?.parentElement;
  if(!track?.matches(selectorTracks)||item.tagName==='BUTTON')return;
  slide={track,item,id:e.pointerId,x:e.clientX,y:e.clientY,dragging:false,time:performance.now()};
});
document.addEventListener('pointermove',e=>{
  if(!slide||slide.id!==e.pointerId)return;
  const {track,x,y}=slide;
  if(!slide.dragging){
    if(Math.abs(e.clientY-y)>Math.abs(e.clientX-x)+4){slide=null;return}
    if(Math.abs(e.clientX-x)<10)return;
    slide.dragging=true;ignoreRelease=true;
    track.setPointerCapture(e.pointerId);
    track.classList.add('sliding');
  }
  const rect=track.getBoundingClientRect();
  if(track.matches('.chips')){
    if(e.clientX<rect.left+30)track.scrollLeft-=12;
    if(e.clientX>rect.right-30)track.scrollLeft+=12;
  }
  const center=e.clientX-rect.left+track.scrollLeft;
  const distance=item=>Math.abs(center-item.offsetLeft-item.offsetWidth/2);
  const items=[...track.querySelectorAll(':scope > div[data-a]')];
  slide.item=items.reduce((a,b)=>distance(a)<distance(b)?a:b);
  moveHighlight(track,slide.item,center);
});
function endSlide(e){
  if(slide?.id!==e.pointerId)return;
  const {track,item,x,time,dragging}=slide;
  slide=null;
  if(!dragging)return;
  track.classList.remove('sliding');
  if(e.type==='pointerup'&&!multiTouch){
    const dx=e.clientX-x;
    if(track.matches('.strip')&&Math.abs(dx)>65&&performance.now()-time<270){
      A.wk({n:dx<0?7:-7});
    }else if(!item.classList.contains('on')&&item.isConnected)item.click();
  }
  positionSelectors();
}
document.addEventListener('pointerup',endSlide);
document.addEventListener('pointercancel',endSlide);

S.seenVer=VER;
flush();
render();

setTimeout(checkRemind,700);
setTimeout(updRates,1200);
setTimeout(checkBuddy,3000);
if(navigator.serviceWorker){
  const wasControlled=!!navigator.serviceWorker.controller;
  navigator.serviceWorker.addEventListener('controllerchange',()=>{
    if(wasControlled)toast('Обновление готово. Перезапусти RD после сохранения.');
  });
}

