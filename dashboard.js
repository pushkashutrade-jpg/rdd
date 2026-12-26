'use strict';
const dateLabel=d=>`${pd(d).getDate()} ${MG[pd(d).getMonth()]} ${d.slice(0,4)}`;
const daysTo=(d,count)=>Array.from({length:count},(_,i)=>add(d,i-count+1));
const metric=(label,value)=>`<div><small>${label}</small><strong>${value}</strong></div>`;
const screenHead=(name,action='')=>`<header class="row sp"><h1>${name}</h1>${action}</header>`;
A.today=()=>{sel=T();render()};
function home(){
  const [x,y]=dayS(sel), p=pc(sel), g=S.g.b, dt=pd(sel);
  const end=sel>T()?T():sel,days=daysTo(end,7);
  const count=days.reduce((n,d)=>n+dayS(d)[0],0);
  const perfect=days.filter(d=>pc(d)===100).length;
  return `<header class="row sp"><div class="brand"><svg role="img" aria-label="RD" width="63" height="34" viewBox="244 420 760 402" fill="currentColor"><path d="M246 722V605L385 465Q427 423 481 423H683L596 506H495Q458 506 438 528ZM574 582L738 423H792Q850 423 890 463L964 534Q1039 607 964 685L864 782Q827 819 773 819H696Q634 819 591 778L416 605L480 544L655 711Q678 736 709 736H761Q794 736 815 714L885 645Q914 614 886 581L829 523Q792 488 756 523L633 640Z"/></svg></div>
  <div class="row"><button id="pb" class="ib" data-a="prof" aria-label="Профиль">${portrait(34)}</button><button class="ib w" data-a="set" aria-label="Настройки">${svg(GEAR)}</button></div></header>
  <section class="c"><div class="row sp"><b>${dateLabel(sel)}</b><button class="link" data-a="today">Сегодня</button></div>${strip()}</section>
<div class="c gauge" style="--p:${p}" data-p="${p}"><div class="row" style="gap:10px"><span class="gico">${svg(SUN,16)}</span><small>шкала дня</small></div>
  <div class="row sp" style="margin-top:14px;align-items:flex-end"><div><div class="gt" style="margin:0;font-size:clamp(18px,5.6vw,24px)">${DF[wd(sel)].toLowerCase()}<br>${dt.getDate()} ${MG[dt.getMonth()]}</div><small>${dt.getFullYear()}</small></div><div style="text-align:right"><span class="hero" style="font-size:clamp(32px,11vw,48px)">${x}/${y}</span><br><small>задач выполнено</small></div></div>
  <div class="gb"><div class="gf"></div><i class="gk" style="left:${g}%"></i><div class="gth"></div></div>
  <div class="gl" style="gap:4px"><small>вчера ${pc(add(sel,-1))}%</small><small class="mid" style="position:static;transform:none;margin-inline:auto">цель ${g}%</small><b>${p}%</b></div></div>
  <section class="c daily-tasks">
    <div class="row sp">
      <button class="task-toggle row" data-a="tt" aria-expanded="${!S.hideT}" aria-controls="daily-list">
        Задачи <small>${x}/${y}</small><span class="chev ${S.hideT?'':'up'}">${svg(CHEV,18)}</span>
      </button>
      <button class="b gh sm" data-a="ta">+ Задача</button>
    </div>
    <div id="daily-list" ${S.hideT?'inert aria-hidden="true"':''}><div>${tasks(sel,false)}
      <button class="link" data-a="cycleEdit">Настроить цикл ›</button>
    </div></div>
  </section>
  <section class="c"><div class="row sp"><h3>Последние 7 дней</h3><small>по ${dateLabel(end)}</small></div>
  <div class="stats">${metric('Готово',count)}${metric('Выполнение',rangeS(days[0],7)+'%')}${metric('Все задачи',perfect+'/7 дн.')}</div>
  ${bars(days.map(pc),days.map(d=>DN[wd(d)]),84)}
  <div class="row sp"><small>Неделя · цель ${S.g.b}%</small><b>${wkPct(end)}%</b></div>${prog(wkPct(end))}
  <div class="row sp"><small>За месяц</small><b>${moPct(end)}%</b></div>${prog(moPct(end))}</section>
  <div class="g2"><button class="b gh" data-a="measure">Самочувствие</button><button class="b gh" data-a="library">Дневник</button></div>`;
}
function mainSeries(){return S.st.find(s=>s.id==S.mainSt)||S.st[0]}
function frame(n,size,inside){
  const rank=tierIdx(n),style=RT[rank];
  const facets=Array.from({length:rank+3},(_,k)=>`<path transform="rotate(${360*k/(rank+3)} 50 50)" d="M47 6 50 1 53 6 50 9Z"/>`).join('');
  return `<span class="frame" style="width:${size}px;height:${size}px;--metal:${style.c};--shine:${style.l||'#fff'}">
  ${inside}<svg viewBox="0 0 100 100" aria-hidden="true" fill="var(--metal)">
  <circle cx="50" cy="50" r="44" stroke="var(--metal)" stroke-width="2" fill="none"/>
  <circle cx="50" cy="50" r="41" stroke="var(--shine)" stroke-width="1" fill="none" stroke-dasharray="${rank>=5?'10 3':'4 3'}"/>
  ${rank>0?facets:''}${rank>=6?'<path d="M39 8 36 0 45 4 50 0 55 4 64 0 61 8Z" stroke="var(--cd)"/>':''}</svg></span>`;
}
function portrait(size){
  const s=mainSeries();
  return frame(s?cur(s):0,size,avHTML(Math.round(size*.76),Math.round(size*.5)));
}
function framePanel(){
  const s=mainSeries();
  if(!s)return '<button class="b gh full" data-a="go" data-n="4">Создать стрик для обводки</button>';
  const n=cur(s),rank=tierIdx(n),next=RT[rank+1],record=Math.max(best(s),S.rb?.d||0);
  return `<section class="c"><small>Обводка · ${esc(s.n)}</small><h2>${RT[rank].n} · ${n} дн.</h2>
  ${next?`До «${next.n}» ещё ${next.d-n} дн.${prog((n-RT[rank].d)/(next.d-RT[rank].d)*100)}`:'Все обводки открыты'}
  <details><summary>Коллекция · рекорд ${record} дн.</summary><div class="frames">${RT.map(t=>`<div style="opacity:${t.d<=record?1:.5}">${frame(t.d,50,svg(USER,19))}<br>${t.n}<br>${t.d} дн.</div>`).join('')}</div></details></section>`;
}
const ringEl=(sz,t,inner,at)=>{
  if(!t)return`<div class="av-wrap" ${at||''} style="width:${sz}px;height:${sz}px">${inner}</div>`;
  const k=RT.indexOf(t),big=sz>=40,rt=(sz<40?2:3)+(k>=5&&big?1:0),rw=rt+(sz<40?2:3),es=sz<40?5:sz<60?7:9,no=t.e.includes('orbit2')?2:t.e.includes('orbit')?1:0;
  const tk=big&&t.tk?t.tk:null,out=rw+(tk?tk[4]+tk[3]:0),em=t.cr?(sz<44?'crown':''):t.em;
  const S2=(sz/2+out)*2*1.45,r=37,x=(r*Math.sin(1.082)).toFixed(2),y=(-r*Math.cos(1.082)).toFixed(2);
  const arc=t.cr&&sz>=44?`<svg class="rgs" width="${S2.toFixed(1)}" height="${S2.toFixed(1)}" viewBox="-50 -50 100 100" aria-hidden="true"><path id="c7p${sz}" d="M ${-x} ${y} A ${r} ${r} 0 0 1 ${x} ${y}" fill="none"/><text font-size="11" letter-spacing="4" text-anchor="middle"><textPath href="#c7p${sz}" startOffset="50%">CR7</textPath></text></svg>`:'';
  const lay=`${tk?`<i class="rgt" style="--ts:${tk[0]}deg;--tw:${tk[1]}deg;--tc:${tk[2]};--th:${tk[3]}px;--to:${tk[4]}px"></i>`:''}<i class="rgi"></i>`;
  return`<div class="av-wrap ${ringCls(t)}" ${at||''} style="--rc:${t.c};--re:${t.c2||t.c};${t.c2?`--rc2:${t.c2};`:''}${t.cr?'':`--rg:${t.g||mtl(t.c,t.l,t.k)};`}--rw:${rw}px;--rt:${rt}px;--es:${es}px;width:${sz}px;height:${sz}px">${inner}${lay}${no?'<i class="rgo"></i>':''}${no>1?'<i class="rgo rgo2"></i>':''}${em?`<i class="rgd rge-${em}"></i>`:''}${arc}</div>`;
};
function streaks(){
  const dt=pd(sel),y=dt.getFullYear(),mo=dt.getMonth(),nd=dim(y,mo),td=T(),ms=mainSeries();
  const card=s=>{
    const cells=!S.ex[s.id]?'':[...Array(nd)].map((_,i)=>{const d=ymd(new Date(y,mo,i+1));return`<i class="${s.ch[d]?'on':s.fr&&s.fr[d]?'fz':''} ${d==td?'td':''}">${i+1}</i>`}).join('');
    const c=cur(s),gl=S.g.s,isM=!!ms&&ms.id==s.id;
    return`<div class="c"><div class="row sp"><div class="row" style="flex:1;gap:12px;min-height:34px" data-a="ex" data-i="${esc(s.id)}"><h3 style="font-size:22px;margin:0">${esc(s.n)}</h3><span class="row" style="gap:4px;color:var(--mu)">${svg(FL,16)}<b>${c}</b></span></div><button class="ib star ${isM?'on':''}" data-a="mainSt" data-i="${esc(s.id)}" aria-label="Главный стрик для обводки профиля"><svg width="23" height="23" viewBox="0 0 24 24" fill="${isM?'currentColor':'none'}" stroke="currentColor" stroke-width="1.85" stroke-linejoin="round"><path d="M12 2 15 9 22.5 9.5 16.7 14.4 18.6 22 12 17.8 5.4 22 7.3 14.4 1.5 9.5 9 9Z"/></svg></button><div class="ck ${s.ch[sel]?'on':''}" data-a="sk" data-i="${esc(s.id)}" role="checkbox" aria-checked="${!!s.ch[sel]}">${s.ch[sel]?'✓':s.fr&&s.fr[sel]?'❄':''}</div></div>${recoveryBar(s)}
${!S.ex[s.id]?'':`<div>${s.desc?`<small>${esc(s.desc)}</small>`:''}<div class="g3" style="border-radius:16px;margin:14px 0"><div><b class="row" style="justify-content:center;gap:4px">${c}${svg(FL,18)}</b><small>серия</small></div><div><b>${Object.keys(s.ch).length}</b><small>отметок</small></div><div><b>${spct(s)}%</b><small>выполнение</small></div></div>${prog(c/gl*100)}<div class="row sp" style="margin-top:6px"><small>цель серии</small><small>${c} / ${gl} дн.</small></div><div class="t" style="margin-top:10px"><span class="tt">Рекорд</span><span class="mu">${best(s)} дн.</span></div><div class="t"><span class="tt">Начало</span><span class="mu">${esc(s.s)}</span></div><div class="t" data-a="mainSt" data-i="${esc(s.id)}"><span class="tt">Главный для обводки профиля</span><span class="mu">${isM?'да ★':'сделать главным'}</span></div><small style="display:block;margin-top:12px">${MN[mo]} ${y}</small><div class="dots" style="margin-top:6px">${cells}</div><button class="b gh" data-a="se" data-i="${esc(s.id)}" style="width:100%;margin-top:12px">Изменить</button></div>`}</div>`;
  };
  let rc='';
  if(ms){const d0=cur(ms),rt=RT[tierIdx(d0)],nx=RT[tierIdx(d0)+1];rc=`<div class="c row streak-summary" style="gap:18px;padding:18px 20px">${ringEl(52,rt,`<div class="prof-av" style="width:52px;height:52px">${avHTML(52,26)}</div>`)}<div style="flex:1;min-width:0"><b>Обводка · ${rt.n}</b><br><small>Главный стрик: ${esc(ms.n)} · ${d0} дн.${nx?'. До «'+nx.n+'» ещё '+(nx.d-d0)+' дн.':'. Высший цвет'}</small></div><button class="b gh sm" data-a="prof">Профиль</button></div>`}
  return`<div class="streak-view"><h1 style="margin:6px 0 12px">Стрики</h1><div class="c">${strip()}</div>${rc}<button class="b" data-a="sa" style="width:100%;margin-bottom:12px">Новый стрик</button>${S.st.length?S.st.map(card).join(''):'<p class="mu">Пока нет ни одного стрика</p>'}</div>`;
}
A.mainSt=d=>{const s=S.st.find(x=>x.id==d.i);if(!s)return;S.mainSt=s.id;render();toast('Главный стрик для обводки: «'+s.n+'»')};
function recovery(s){
  const today=T();
  let day=add(today,-1),missed=0,run=0;
  while(day>=s.s&&!has(s,day)&&missed<4){
    missed++;
    day=add(day,-1);
  }
  if(!missed||missed>3)return null;
  while(day>=s.s&&has(s,day)){
    run++;
    day=add(day,-1);
  }
  if(run<5)return null;
  if(missed===1){
    if(Object.keys(s.fr||{}).some(d=>d>add(today,-7)))return null;
    return {missed,run,label:'Заморозить',ready:true};
  }
  return {missed,run,label:'Щит',ready:!S.shAt||add(S.shAt,14)<=today};
}
function recoveryBar(s){
  const info=recovery(s);
  if(!info)return '';
  const {missed,run,label,ready}=info;
  return `<div class="fzbar"><small>${missed===1?'Вчера пропущен':'Пропущено '+missed+' дн.'} · серия ${run} дн.</small>
    ${ready?`<button class="b sm" data-a="restoreAsk" data-i="${esc(s.id)}">${label}</button>`:'<small>Щит перезаряжается</small>'}</div>`;
}
A.restoreAsk=({i})=>{
  const s=S.st.find(x=>x.id==i);
  const info=s&&recovery(s);
  if(!info?.ready)return;
  modal(`<h3>${info.missed===1?'Заморозить вчерашний день?':'Использовать щит обводки?'}</h3>
    <p>«${esc(s.n)}» · серия ${info.run} дн. Заморозить пропущенные дни (${info.missed})?</p>
    <div class="row"><button class="b" data-a="restoreRun" data-i="${esc(i)}" data-d="${T()}">Применить</button>
    <button class="b gh" data-a="close">Отмена</button></div>`);
};
A.restoreRun=({i,d})=>{
  close();
  const s=S.st.find(x=>x.id==i);
  const info=s&&recovery(s);
  if(!info?.ready||d!==T())return toast('Проверь даты серии');
  s.fr??={};
  for(let k=1;k<=info.missed;k++)s.fr[add(d,-k)]=1;
  if(info.missed>1)S.shAt=d;
  render();
  toast('Серия восстановлена · '+cur(s)+' дн.');
};
