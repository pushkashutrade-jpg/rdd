'use strict';
let trainingTab='overview',period=14,clips=[],playingURL;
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
  form(dateLabel(d),measurements.map(([k,l])=>({k,l,v:next[k]??''})),v=>{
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
  const tabs=[['overview','Сводка'],['plans','Тренировки'],['video','Видео']];
  const nav=screenHead('Тело')+`<div class="seg">${tabs.map(([k,l])=>`<div data-a="training" data-k="${k}" class="${trainingTab===k?'on':''}">${l}</div>`).join('')}</div>`;
  if(trainingTab==='video')return nav+videoList();
  if(trainingTab==='plans')return nav+plans();
  const b=bodyState(sel),month=pd(sel),stat=monthStat(month.getFullYear(),month.getMonth());
  const week=daysTo(add(mon(sel),6),7).map(workoutStats);
  return nav+bodyCal(1)+`<div class="c focus"><div class="row sp"><h3>${dateLabel(sel)}</h3><button class="b sm" data-a="measure">Замер</button></div>
  <div class="stats">${metric('Энергия',b.energy||'—')}${metric('Сон',(b.sleep??'—')+' ч')}${metric('Ощущение',b.mood||'—')}</div></div>
  <section class="c"><div class="row sp"><h3>Тренировки</h3><button class="link" data-a="mgoal">Цель месяца ›</button></div>
  ${workoutRows(sel)}<div class="stats">${metric('Неделя',week.reduce((a,r)=>a+r[0],0))}${metric('Месяц',stat.dn)}${metric('Цель',S.mGoal||'—')}</div>
  <div class="row"><button class="b sm" data-a="bodyDetail">+ Разовая</button><button class="b gh sm" data-a="cycleEdit">Цикл</button><button class="link" data-a="library">Программы ›</button></div></section>
  <div class="seg">${[7,14,30].map(n=>`<div class="${period===n?'on':''}" data-a="span" data-n="${n}">${n} дней</div>`).join('')}</div>
  ${trend('weight','Вес',' кг')}${trend('mood','Самочувствие','/5')}`;
}
A.library=()=>A.training({k:'plans'});
A.training=({k})=>{tab=2;trainingTab=k;render();if(k==='video')refreshVideos()};
function plans(){
  return `<div class="row sp"><button class="link" data-a="today">${dateLabel(sel)}</button><button class="b sm" data-a="program">+ Программа</button></div>
  ${S.programs.map(p=>{
    const log=S.logs[sel]?.[p.id]||[];
    return `<article class="c"><div class="row sp"><h2>${esc(p.name)}</h2><button class="link" data-a="program" data-i="${p.id}">Изменить</button></div>
    ${p.items.map((e,i)=>`<div class="exercise"><b>${esc(e.name)}</b><br><small>${e.sets} × ${esc(e.reps)} · ${esc(e.note||'свой вес')}</small><div class="sets">${Array.from({length:e.sets},(_,j)=>`<button data-a="setDone" data-i="${p.id}" data-k="${i}-${j}" class="${log.includes(i+'-'+j)?'marked':''}">${j+1}</button>`).join('')}</div></div>`).join('')}
    <button class="b gh full" data-a="schedule" data-i="${p.id}">Добавить в план на ${dateLabel(sel)}</button></article>`;
  }).join('')||'<div class="c">Создай программу, добавь упражнения и отмечай подходы по мере выполнения.</div>'}`;
}
A.schedule=({i})=>{
  const p=S.programs.find(x=>x.id===i),a=S.once[sel]??=[];
  if(a.some(t=>t.id===i))return toast('Уже в плане');
  a.push({id:i,t:p.name,w:1});trainingTab='overview';render();
};
A.setDone=({i,k})=>{
  if(sel>T())return toast('Этот день ещё не наступил');
  const dayLog=S.logs[sel]??={},log=dayLog[i]??=[];
  if(log.includes(k))log.splice(log.indexOf(k),1);else log.push(k);
  render();
};
function exerciseRow(e={}){
  return `<fieldset><input placeholder="Упражнение" value="${esc(e.name||'')}"><div class="g2"><label>Подходы<input type="number" value="${e.sets||3}"></label><label>Повторы / время<input value="${esc(e.reps||'10')}"></label></div><input placeholder="Вес, отдых, техника" value="${esc(e.note||'')}"><button class="link" data-a="removeExercise">Убрать упражнение</button></fieldset>`;
}
A.program=({i})=>{
  const p=S.programs.find(x=>x.id===i);
  modal(`<h3>Программа</h3><input id="programName" placeholder="Например, Силовая" value="${esc(p?.name||'')}"><div id="exercises">${(p?.items||[{}]).map(exerciseRow).join('')}</div>
  <button class="link" data-a="moreExercise">+ Упражнение</button><div class="err" id="er"></div>
  <div class="row"><button class="b" data-a="saveProgram" data-i="${i||''}">Сохранить</button><button class="b gh" data-a="close">Отмена</button>${p?`<button class="link" data-a="deleteProgram" data-i="${i}">Удалить</button>`:''}</div>`);
};
A.moreExercise=()=>$('#exercises').insertAdjacentHTML('beforeend',exerciseRow());
A.removeExercise=(_,el)=>el.closest('fieldset').remove();
A.deleteProgram=({i})=>{if(confirm('Удалить программу?')){S.programs=S.programs.filter(p=>p.id!==i);close();render()}};
A.saveProgram=({i})=>{
  const name=$('#programName').value.trim(),items=[...document.querySelectorAll('#exercises fieldset')].map(row=>{
    const [name,n,reps,note]=[...row.querySelectorAll('input')].map(el=>el.value.trim());
    return {name,sets:Number(n),reps,note};
  });
  if(!name||!items.length||items.some(e=>!e.name||!e.reps||!Number.isInteger(e.sets)||e.sets<1||e.sets>50))return $('#er').textContent='Укажи название, упражнения, 1–50 подходов и повторы';
  const p=S.programs.find(x=>x.id===i);
  if(p){
    if(JSON.stringify(items)!==JSON.stringify(p.items)&&Object.values(S.logs).some(day=>day[i]?.length)){
      if(!confirm('Состав изменился. Сбросить отметки подходов этой программы?'))return;
      for(const day of Object.values(S.logs))delete day[i];
    }
    Object.assign(p,{name,items});
  }else S.programs.push({id:uid(),name,items});
  close();render();
};
const videoDB='rd-training-'+location.pathname.replace(/index\.html$/,'');
function videoRequest(method,...args){
  return new Promise((resolve,reject)=>{
    const open=indexedDB.open(videoDB,1);
    open.onupgradeneeded=()=>open.result.createObjectStore('lessons');
    open.onerror=()=>reject(open.error);
    open.onsuccess=()=>{
      const db=open.result;
      db.onversionchange=()=>db.close();
      const tx=db.transaction('lessons',method.startsWith('get')?'readonly':'readwrite');
      const request=tx.objectStore('lessons')[method](...args);
      tx.oncomplete=()=>{db.close();resolve(request.result)};
      tx.onabort=()=>{db.close();reject(tx.error)};
    };
  });
}
async function refreshVideos(){
  try{clips=await videoRequest('getAllKeys');if(tab===2&&trainingTab==='video')render()}
  catch{toast('Хранилище видео недоступно')}
}
function videoList(){
  return `<label class="b full">+ Видео из галереи<input id="lesson" type="file" accept="video/*" hidden></label>
  <p class="mu">Видео хранятся на этом устройстве отдельно от JSON-копии. Сохрани оригиналы в галерее.</p>
  ${clips.map((name,i)=>`<div class="c row"><button class="link tt" data-a="playLesson" data-i="${i}">▷ ${esc(name.slice(14))}</button><button class="link" data-a="deleteLesson" data-i="${i}">Удалить</button></div>`).join('')}`;
}
document.addEventListener('change',async e=>{
  if(e.target.id!=='lesson')return;
  const file=e.target.files[0];if(!file)return;
  try{await videoRequest('put',file,Date.now()+'-'+file.name);await refreshVideos()}
  catch{toast('Не удалось сохранить видео. Проверь свободное место')}
});
A.playLesson=async({i})=>{
  try{
    const file=await videoRequest('get',clips[i]);
    playingURL=URL.createObjectURL(file);
    modal('<video controls playsinline style="width:100%;max-height:65vh"></video><button class="b gh full" data-a="close">Закрыть</button>');
    const player=$('#md video');player.onerror=()=>toast('Нужен формат, поддерживаемый браузером');player.src=playingURL;
  }catch{toast('Видео недоступно')}
};
A.deleteLesson=async({i})=>{
  if(!confirm('Удалить видео из RD?'))return;
  try{await videoRequest('delete',clips[i]);await refreshVideos()}catch{toast('Не удалось удалить видео')}
};
