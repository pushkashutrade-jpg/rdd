'use strict';
let trainingTab='overview',period=14;
function trend(key,title,unit){
  const dates=daysTo(sel,period),points=[];
  dates.forEach((d,i)=>{
    const value=Number(bodyState(d)[key]);
    if(value>0&&Number.isFinite(value))points.push({d,i,value});
  });
  const values=points.map(p=>p.value),last=values.at(-1);
  const low=key==='mood'?1:Math.min(...values)-.5,high=key==='mood'?5:Math.max(...values)+.5;
  const xy=points.map(p=>[8+p.i*284/(period-1),76-68*(p.value-low)/(high-low)]);
  return `<section class="c"><div class="row sp"><h3>${title}</h3><b>${last?NF.format(last)+unit:'—'}</b></div>
  ${points.length?`<svg viewBox="0 0 300 88" width="100%" aria-label="${title}">
  <path d="M8 8H292M8 42H292M8 76H292" stroke="var(--ln)" stroke-dasharray="3 4"/>
  <polyline points="${xy.join(' ')}" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/>
  ${xy.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3" fill="currentColor"/>`).join('')}</svg>
  <div class="row sp"><small>${dateLabel(dates[0])}</small><small>${dateLabel(sel)}</small></div>
  <details><summary>История · ${points.length}</summary>${points.reverse().map(p=>`<div class="t" data-a="measure" data-d="${p.d}">${dateLabel(p.d)} · ${p.value}${unit}</div>`).join('')}</details>`:'<small>Добавь замер за выбранный период</small>'}</section>`;
}
const measurements=[['weight','Вес, кг',600],['mood','Самочувствие, 1–5',5],['energy','Энергия, 1–5',5],['sleep','Сон, ч',24]];
A.measure=({d=sel})=>{
  if(d>T())return toast('Выбери сегодняшний или прошедший день');
  const next={...bodyState(d)};
  form(dateLabel(d),measurements.map(([k,l,max])=>{
    const last=Object.keys(S.body).filter(day=>day<d&&bodyState(day)[k]!=null).sort().pop();
    const base=Number(last&&bodyState(last)[k]);
    const min=k==='sleep'?0:k==='weight'?0.1:1;
    const fallback={weight:70,sleep:8,mood:3,energy:3};
    return {k,l,v:next[k]??'',optional:true,count:[min,max,k==='weight'?0.1:k==='sleep'?0.25:1,base>=min&&base<=max?base:fallback[k]]};
  }),v=>{
    for(const [k,l,max] of measurements){
      const raw=v[k].trim();
      if(!raw){delete next[k];continue}
      const n=Number(raw.replace(',','.'));
      if(!Number.isFinite(n)||n>max||n<0||(!n&&k!=='sleep')||(max===5&&!Number.isInteger(n)))return 'Проверь поле «'+l+'»';
      next[k]=n;
    }
    S.body[d]=next;
  });
};
A.span=d=>{period=+d.n;render()};
function body(){
  const tabs=[['overview','Сводка'],['plans','Дневник']];
  const nav=screenHead('Тело')+`<div class="seg">${tabs.map(([k,l])=>`<div data-a="training" data-k="${k}" class="${trainingTab===k?'on':''}">${l}</div>`).join('')}</div>`;
  if(trainingTab==='plans')return nav+strip()+plans();
  const b=bodyState(sel),month=pd(sel),stat=monthStat(month.getFullYear(),month.getMonth());
  const week=daysTo(add(mon(sel),6),7).map(workoutStats);
  return nav+bodyCal(1)+`<div class="c focus"><div class="row sp"><h3>${dateLabel(sel)}</h3><button class="b sm" data-a="measure">Замер</button></div>
  <div class="stats">${metric('Энергия',b.energy||'—')}${metric('Сон',b.sleep==null?'—':Math.floor(Math.round(b.sleep*60)/60)+':'+String(Math.round(b.sleep*60)%60).padStart(2,'0'))}${metric('Самочувствие',b.mood||'—')}</div></div>
  <section class="c"><div class="row sp"><button class="link fold" data-a="foldWork" aria-expanded="${!S.hideWork}">Тренировки <span>${S.hideWork?"＋":"−"}</span></button><button class="link" data-a="mgoal">Цель месяца ›</button></div>
  <div ${S.hideWork?"hidden":""}>${workoutRows(sel)}</div><div class="stats">${metric('Неделя',week.reduce((a,r)=>a+r[0],0))}${metric('Месяц',stat.dn)}${metric('Цель',S.mGoal||'—')}</div>
  <div class="row"><button class="b sm" data-a="bodyDetail">+ Разовая</button><button class="b gh sm" data-a="cycleEdit">Цикл</button></div></section>
  <div class="seg">${[7,14,30].map(n=>`<div class="${period===n?'on':''}" data-a="span" data-n="${n}">${n} дней</div>`).join('')}</div>
  ${trend('weight','Вес',' кг')}${trend('mood','Самочувствие','/5')}`;
}
let openedProgram=null;
A.foldWork=()=>{S.hideWork=!S.hideWork;render()};
A.foldProgram=({i})=>{openedProgram=openedProgram===i?null:i;render()};
A.library=()=>A.training({k:'plans'});
A.training=({k})=>{tab=2;trainingTab=k;render();$('#v').scrollTop=0;};
function plans(){
  return `<div class="row sp"><button class="link" data-a="today">${dateLabel(sel)}</button><button class="b sm" data-a="program">+ Программа</button></div>
  ${[...S.programs,...S.programArchive.filter(p=>S.logs[sel]?.[p.id]?.length)].map(p=>{
    const log=S.logs[sel]?.[p.id]||[];
    const open=openedProgram===p.id;
    const total=p.items.reduce((n,e)=>n+e.sets,0);
    return `<article class="c diary"><button class="diary-head" data-a="foldProgram" data-i="${p.id}" aria-expanded="${open}"><strong>${esc(p.name)}${p.archived?' · архив':''}</strong><small>${log.length} / ${total}</small><span>${open?'−':'＋'}</span></button>
    <div ${open?'':'hidden'}><div class="row sp"><small>Подходы</small>${p.archived?'':`<button class="link" data-a="program" data-i="${p.id}">Изменить</button>`}</div>
    ${p.items.map((e,i)=>`<div class="exercise"><b>${esc(e.name)}</b><br><small>${e.sets} × ${esc(e.reps)} · ${esc(e.note||'свой вес')}</small><div class="sets">${Array.from({length:e.sets},(_,j)=>`<button ${p.archived?'disabled':''} aria-pressed="${log.includes(i+'-'+j)}" data-a="setDone" data-i="${p.id}" data-k="${i}-${j}" class="${log.includes(i+'-'+j)?'marked':''}">${j+1}</button>`).join('')}</div></div>`).join('')}
    </div></article>`;
  }).join('')||'<div class="c">Создай программу, добавь упражнения и отмечай подходы по мере выполнения.</div>'}`;
}
A.setDone=({i,k})=>{
  if(sel>T())return toast('Этот день ещё не наступил');
  const dayLog=S.logs[sel]??={},log=dayLog[i]??=[];
  if(log.includes(k))log.splice(log.indexOf(k),1);else log.push(k);
  render();
};
function exerciseRow(e={}){
  return `<fieldset><input placeholder="Упражнение" value="${esc(e.name||'')}">${counter("Подходы",e.sets||3,1,50)}<div class="repBox">${/^\d+$/.test(e.reps||"10")?counter("Повторы",e.reps||10,1,99999):repText(e.reps)}<button class="link" data-a="repMode">Повторы / время · сменить формат</button></div><input placeholder="Вес, отдых, техника" value="${esc(e.note||'')}"><button class="link" data-a="removeExercise">Убрать упражнение</button></fieldset>`;
}
A.program=({i})=>{
  const p=S.programs.find(x=>x.id===i);
  modal(`<h3>Программа</h3><input id="programName" placeholder="Например, Силовая" value="${esc(p?.name||'')}"><div id="exercises">${(p?.items||[{}]).map(exerciseRow).join('')}</div>
  <button class="link" data-a="moreExercise">+ Упражнение</button><div class="err" id="er"></div>
  <div class="row"><button class="b" data-a="saveProgram" data-i="${i||''}">Сохранить</button><button class="b gh" data-a="close">Отмена</button>${p?`<button class="link" data-a="deleteProgram" data-i="${i}">Удалить</button>`:''}</div>`);
};
A.moreExercise=()=>$('#exercises').insertAdjacentHTML('beforeend',exerciseRow());
A.removeExercise=(_,el)=>el.closest('fieldset').remove();
function archiveProgram(p){
  if(p&&Object.values(S.logs).some(day=>day[p.id]?.length))S.programArchive.push({...p,archived:true});
}
A.deleteProgram=({i})=>{if(confirm('Удалить программу?')){archiveProgram(S.programs.find(p=>p.id===i));S.programs=S.programs.filter(p=>p.id!==i);close();render()}};
A.saveProgram=({i})=>{
  const name=$('#programName').value.trim(),items=[...document.querySelectorAll('#exercises fieldset')].map(row=>{
    const [name,n,reps,note]=[...row.querySelectorAll('input')].map(el=>el.value.trim());
    return {name,sets:Number(n),reps,note};
  });
  if(!name||!items.length||items.some(e=>!e.name||!e.reps||!Number.isInteger(e.sets)||e.sets<1||e.sets>50))return $('#er').textContent='Укажи название, упражнения, 1–50 подходов и повторы';
  const p=S.programs.find(x=>x.id===i);
  if(p){
    if((items.length!==p.items.length||items.some((e,k)=>e.name!==p.items[k].name||e.sets!==p.items[k].sets))&&Object.values(S.logs).some(day=>day[i]?.length)){
      if(!confirm('Сохранить старые подходы в архиве и начать новую версию?'))return;
      archiveProgram(p);p.id=i=uid();S.diaryIds.push(i);
    }
    Object.assign(p,{name,items});
  }else { i=uid(); S.programs.push({id:i,name,items}); S.diaryIds.push(i); }
  openedProgram=i;
  close();render();
};
function counter(label,value,min,max,step=1,base=min,key='',optional=false){
  const empty=value==null||value==='';
  const v=empty?base:Number(value);
  return `<div class="counter" role="group" aria-label="${esc(label)}" data-min="${min}" data-max="${max}" data-step="${step}" data-base="${base}" data-key="${key}">
    <div class="row sp"><span>${esc(label)}</span>${optional?'<button type="button" class="link" data-a="eraseCount">Очистить</button>':''}</div>
    <input type="hidden" ${key?'id="f_'+key+'"':''} value="${empty?'':v}">
    <div class="adjust">
    <button type="button" data-a="adjust" data-dir="-1" aria-label="Уменьшить · ${esc(label)}" ${!empty&&v<=min?'disabled':''}>−</button>
    <button type="button" data-a="pickCount" aria-live="polite" ${empty?'':'disabled'}>${countText(key,v,empty)}</button>
    <button type="button" data-a="adjust" data-dir="1" aria-label="Увеличить · ${esc(label)}" ${!empty&&v>=max?'disabled':''}>+</button>
    </div></div>`;
}
function countText(key,v,empty){
  const text=key==='sleep'?Math.floor(Math.round(v*60)/60)+' ч '+String(Math.round(v*60)%60).padStart(2,'0')+' мин':String(v).replace('.',',')+(key==='weight'?' кг':'');
  return empty?'Выбрать '+text:text;
}
function setCount(box,value){
  const {min,max,base,key}=box.dataset;
  const empty=value==='';
  const v=empty?+base:Math.max(+min,Math.min(+max,+value.toFixed(5)));
  box.querySelector('input').value=empty?'':v;
  const center=box.querySelector('[data-a=pickCount]');
  center.textContent=countText(key,v,empty);
  center.disabled=!empty;
  box.querySelector('[data-dir="-1"]').disabled=!empty&&v<=+min;
  box.querySelector('[data-dir="1"]').disabled=!empty&&v>=+max;
}
A.eraseCount=(_,el)=>setCount(el.closest('.counter'),'');
A.pickCount=(_,el)=>{const box=el.closest('.counter');setCount(box,+box.dataset.base)};
function tick(el,mult=1){
  const box=el.closest('.counter');
  const current=Number(box.querySelector('input').value||box.dataset.base);
  setCount(box,current+Number(el.dataset.dir)*box.dataset.step*mult);
}
let holdTimer,heldButton;
A.adjust=(_,el,event)=>{if(heldButton!==el)tick(el);heldButton=null};
function endCount(){clearTimeout(holdTimer)}
document.addEventListener('pointerdown',e=>{
  endCount();heldButton=null;
  const el=e.target.closest('[data-a=adjust]');
  if(!el||el.disabled||e.button!==0||!e.isPrimary)return;
  let n=0;
  const repeat=()=>{
    if(!el.isConnected||el.disabled||!modalOpen())return;
    heldButton=el;
    tick(el,++n>12&&el.closest('.counter').dataset.key==='weight'?10:1);
    holdTimer=setTimeout(repeat,95);
  };
  holdTimer=setTimeout(repeat,390);
});
for(const event of ['pointerup','pointercancel','pointerleave','visibilitychange'])document.addEventListener(event,endCount);
window.addEventListener('blur',endCount);

function repText(v){return '<label>Повторы / время<input value="'+esc(v)+'"></label>'}
A.repMode=(_,el)=>{
  const box=el.closest('.repBox'),input=box.querySelector('input');
  const value=input.value;
  if(input.type!=='hidden'&&!/^[1-9]\d{0,4}$/.test(value))return toast('Для счётчика укажи число повторов');
  box.firstElementChild.outerHTML=input.type==='hidden'?repText(value):counter('Повторы',value,1,99999);
};
