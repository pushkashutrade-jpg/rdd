'use strict';
/* ===== RD · DARK MODE (режим изоляции) · Work in silence =====
   Данные режима хранятся отдельно (rd2_dm) и никак не пересекаются с обычным RD.
   Слой данных (DKEY, DMX, DARK, fixD) лежит в app.js, здесь интерфейс и логика. */
const PIN_HASH='aa7199ccab630bb6c40be140f076da50c265f3cdc86df0e7b88c1049d0782025';
ICO.moon='<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5z"/>';
ICO.lock='<rect x="5" y="11" width="14" height="9" rx="2.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>';
ICO.cal='<rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M8 3v4M16 3v4M3.5 10h17"/>';

const dmDiff=(a,b)=>Math.round((pd(b)-pd(a))/864e5);
const dmClamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const dmHM=h=>{const m=Math.round(h*60);return Math.floor(m/60)+':'+pad(m%60)};
const dmLast=k=>{const ds=Object.keys(S.body).filter(d=>d<=T()&&+OB(S.body[d])[k]>0).sort();return ds.length?+S.body[ds[ds.length-1]][k]:null};

/* ---------- цитаты: 60% Библия (синодальный перевод) · 40% мотивация ---------- */
const DMV=`Флп 4:13|Всё могу в укрепляющем меня Иисусе Христе.
Ин 3:16|Ибо так возлюбил Бог мир, что отдал Сына Своего Единородного, дабы всякий верующий в Него не погиб, но имел жизнь вечную.
Пс 22:1|Господь — Пастырь мой; я ни в чем не буду нуждаться.
Притч 3:5|Надейся на Господа всем сердцем твоим, и не полагайся на разум твой.
Притч 3:6|Во всех путях твоих познавай Его, и Он направит стези твои.
Мф 7:7|Просите, и дано будет вам; ищите, и найдете; стучите, и отворят вам.
Мф 6:33|Ищите же прежде Царства Божия и правды Его, и это все приложится вам.
Мф 6:34|Итак не заботьтесь о завтрашнем дне, ибо завтрашний сам будет заботиться о своем: довольно для каждого дня своей заботы.
Мф 11:28|Придите ко Мне все труждающиеся и обремененные, и Я успокою вас.
Мф 5:9|Блаженны миротворцы, ибо они будут наречены сынами Божиими.
Мф 5:14|Вы — свет мира. Не может укрыться город, стоящий на верху горы.
Мф 7:12|Итак во всем, как хотите, чтобы с вами поступали люди, так поступайте и вы с ними.
Мф 6:21|Ибо где сокровище ваше, там будет и сердце ваше.
Мк 9:23|Если сколько-нибудь можешь веровать, всё возможно верующему.
Лк 1:37|Ибо у Бога не останется бессильным никакое слово.
Лк 16:10|Верный в малом и во многом верен.
Ин 8:32|И познаете истину, и истина сделает вас свободными.
Ин 14:6|Я есмь путь и истина и жизнь.
Ин 14:27|Мир оставляю вам, мир Мой даю вам.
Ин 16:33|В мире будете иметь скорбь; но мужайтесь: Я победил мир.
Рим 8:28|Притом знаем, что любящим Бога, призванным по Его изволению, все содействует ко благу.
Рим 8:31|Если Бог за нас, кто против нас?
Рим 12:21|Не будь побежден злом, но побеждай зло добром.
Рим 12:12|Утешайтесь надеждою; в скорби будьте терпеливы, в молитве постоянны.
1 Кор 13:4|Любовь долготерпит, милосердствует, любовь не завидует, любовь не превозносится, не гордится.
1 Кор 16:13|Бодрствуйте, стойте в вере, будьте мужественны, тверды.
1 Кор 10:23|Все мне позволительно, но не все полезно.
2 Кор 5:7|Ибо мы ходим верою, а не видением.
Гал 6:9|Делая добро, да не унываем, ибо в свое время пожнем, если не ослабеем.
Еф 4:26|Гневаясь, не согрешайте: солнце да не зайдет во гневе вашем.
Флп 4:6|Не заботьтесь ни о чем, но всегда в молитве и прошении с благодарением открывайте свои желания пред Богом.
Кол 3:23|И все, что делаете, делайте от души, как для Господа, а не для человеков.
1 Фес 5:16|Всегда радуйтесь.
2 Тим 1:7|Ибо дал нам Бог духа не боязни, но силы и любви и целомудрия.
Евр 11:1|Вера же есть осуществление ожидаемого и уверенность в невидимом.
Иак 1:19|Всякий человек да будет скор на слышание, медлен на слова, медлен на гнев.
Иак 2:26|Вера без дел мертва.
1 Петр 5:7|Все заботы ваши возложите на Него, ибо Он печется о вас.
1 Ин 4:8|Бог есть любовь.
Нав 1:9|Будь тверд и мужествен, не страшись и не ужасайся; ибо с тобою Господь Бог твой везде, куда ни пойдешь.
Пс 26:1|Господь — свет мой и спасение мое: кого мне бояться?
Пс 36:5|Предай Господу путь твой и уповай на Него, и Он совершит.
Пс 45:2|Бог нам прибежище и сила, скорый помощник в бедах.
Пс 117:24|Сей день сотворил Господь: возрадуемся и возвеселимся в оный!
Пс 118:105|Слово Твое — светильник ноге моей и свет стезе моей.
Притч 4:23|Больше всего хранимого храни сердце твое, потому что из него источники жизни.
Притч 16:3|Предай Господу дела твои, и предприятия твои совершатся.
Притч 16:32|Долготерпеливый лучше храброго, и владеющий собою лучше завоевателя города.
Еккл 3:1|Всему свое время, и время всякой вещи под небом.
Ис 41:10|Не бойся, ибо Я с тобою; не смущайся, ибо Я Бог твой.`.split('\n'),DMQ=`Конфуций|Неважно, как медленно ты идешь, главное — не останавливаться.
Лао-цзы|Путь в тысячу ли начинается с первого шага.
Лао-цзы|Побеждающий других силен, побеждающий себя — могуществен.
Сенека|Когда не знаешь, к какой пристани держишь путь, ни один ветер не будет попутным.
Сенека|Пока мы откладываем жизнь, она проходит.
Сенека|Многое не потому трудно, что мы не решаемся; мы не решаемся потому, что оно трудно.
Марк Аврелий|Наша жизнь есть то, что мы думаем о ней.
Марк Аврелий|Перестань рассуждать, каким должен быть хороший человек, и будь им.
Марк Аврелий|Лучший способ защититься — не уподобляться обидчику.
Эпиктет|Людей мучают не вещи, а представления о них.
Эпиктет|Если хочешь стать лучше, не бойся показаться несведущим.
Сократ|Я знаю, что ничего не знаю.
Платон|Победа над собой — первая и лучшая из побед.
Аристотель|Начало есть более чем половина всего.
Демокрит|Мужествен не только тот, кто побеждает врагов, но и тот, кто господствует над своими желаниями.
Гераклит|Характер человека — его судьба.
Пифагор|Не гоняйся за счастьем: оно всегда находится в тебе самом.
Гораций|Кто начал, тот уже сделал половину дела.
Овидий|Капля долбит камень.
Вергилий|Труд побеждает всё.
Цицерон|Привычка — вторая натура.
Публилий Сир|Сильнее всех — владеющий собой.
Латинская мудрость|Через тернии к звездам.
Латинская мудрость|Дорогу осилит идущий.
Латинская мудрость|Повторение — мать учения.
Леонардо да Винчи|Кто мало думает, тот много ошибается.
Микеланджело|Я всё еще учусь.
Шекспир|Наши сомнения — наши предатели.
Паскаль|Всё наше достоинство заключается в мысли.
Ньютон|Если я видел дальше других, то потому, что стоял на плечах гигантов.
Франклин|Не откладывай на завтра то, что можешь сделать сегодня.
Франклин|Время — деньги.
Гете|Мало знать, надо и применять. Мало хотеть, надо и делать.
Гете|Лишь тот достоин жизни и свободы, кто каждый день за них идет на бой.
Наполеон|Победа принадлежит самому упорному.
Эмерсон|То, что позади нас, и то, что впереди, мало значит по сравнению с тем, что внутри нас.
Ницше|То, что нас не убивает, делает нас сильнее.
Ницше|У кого есть «зачем» жить, вынесет почти любое «как».
Суворов|Тяжело в учении — легко в бою.
Суворов|Дисциплина — мать победы.
Пушкин|Привычка свыше нам дана: замена счастию она.
Пушкин|Чтение — вот лучшее учение.
Толстой|Все думают изменить мир, но никто не думает изменить себя.
Толстой|Если хочешь быть счастливым, будь им.
Достоевский|Сострадание есть главнейший закон бытия человеческого.
Чехов|В человеке должно быть всё прекрасно: и лицо, и одежда, и душа, и мысли.
Чехов|Краткость — сестра таланта.
Русская пословица|Без труда не вытащишь и рыбку из пруда.
Русская пословица|Терпенье и труд всё перетрут.
Русская пословица|Глаза боятся, а руки делают.`.split('\n');
function dmQuote(d){
  const n=Math.max(0,dmDiff('2026-01-01',d||T())),b=n%2==0,[a,t]=(b?DMV:DMQ)[Math.floor(n/2)%50].split('|');
  return{b,t,r:a};
}

/* ---------- период изоляции ---------- */
function dmPeriod(){
  const m=S.dm,td=T();if(!m.start)return null;
  const total=dmDiff(m.start,m.end)+1,phase=td<m.start?'pre':td>m.end?'done':'on';
  const day=phase=='pre'?0:Math.min(total,dmDiff(m.start,td)+1);
  const last=phase=='done'?m.end:phase=='pre'?m.start:td;
  return{total,day,phase,last,start:m.start,end:m.end,left:phase=='pre'?dmDiff(td,m.start):phase=='done'?0:total-day};
}
function dmCd(){
  const p=dmPeriod();if(!p)return'';if(p.phase=='done')return'завершён';
  const e=pd(p.phase=='pre'?p.start:p.end);if(p.phase!='pre')e.setDate(e.getDate()+1);
  const s=Math.max(0,Math.floor((e.getTime()-Date.now())/1000)),d=Math.floor(s/86400);
  return (d?d+' д ':'')+pad(Math.floor(s%86400/3600))+':'+pad(Math.floor(s%3600/60))+':'+pad(s%60);
}
function dmRange(){
  const p=dmPeriod();
  if(p){if(p.phase=='pre')return[];const n=dmDiff(p.start,p.last)+1;return Array.from({length:n},(_,i)=>add(p.start,i))}
  const from=S.dm.since&&S.dm.since>add(T(),-13)?S.dm.since:add(T(),-13),n=dmDiff(from,T())+1;
  return Array.from({length:n},(_,i)=>add(from,i));
}
/* индекс дисциплины: задачи 50% · стрики 30% · тренировки 20% (веса перераспределяются, если чего-то нет) */
function dmStats(){
  const days=dmRange();let done=0,tot=0,perfect=0,wo=0,woPl=0;
  days.forEach(d=>{const[a,b]=dayS(d);done+=a;tot+=b;if(b&&a==b)perfect++;const w=workoutStats(d);wo+=w[0];woPl+=w[1]});
  const pctT=tot?Math.round(done/tot*100):0;
  let sp=null;
  if(days.length&&S.st.length){let c=0,n=0;S.st.forEach(s=>days.forEach(d=>{if(d>=s.s){n++;if(has(s,d))c++}}));sp=n?Math.round(c/n*100):null}
  const parts=[[pctT,.5,tot>0],[sp,.3,sp!=null],[woPl?Math.round(wo/woPl*100):0,.2,woPl>0]].filter(x=>x[2]);
  const w=parts.reduce((a,x)=>a+x[1],0),idx=parts.length?Math.round(parts.reduce((a,x)=>a+x[0]*x[1],0)/w):0;
  const diary=days.filter(d=>{const e=S.dm.diary[d];return e&&(e.t||e.s)}).length;
  return{days,done,tot,perfect,wo,woPl,pctT,sp,idx,diary,best:Math.max(0,...S.st.map(best))};
}
let DST=null;

/* ---------- кольцо периода ---------- */
function dmRing(day,total){
  const R=44,C=2*Math.PI*R,p=total?dmClamp(day/total,0,1):0,ticks=Math.min(total||60,90),lit=Math.round(p*ticks);
  let t='';
  for(let i=0;i<ticks;i++){
    const a=i/ticks*2*Math.PI-Math.PI/2,r1=58.5,r2=i%5==0?53.5:55.5;
    t+=`<line x1="${(60+r1*Math.cos(a)).toFixed(2)}" y1="${(60+r1*Math.sin(a)).toFixed(2)}" x2="${(60+r2*Math.cos(a)).toFixed(2)}" y2="${(60+r2*Math.sin(a)).toFixed(2)}" class="${i<lit?'on':''}"/>`;
  }
  return`<svg class="dmring" viewBox="0 0 120 120" aria-hidden="true"><defs><linearGradient id="dmg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#c2314a"/><stop offset="1" stop-color="#6d1220"/></linearGradient></defs>
  <g class="tk">${t}</g><circle cx="60" cy="60" r="${R}" fill="none" stroke="var(--s3)" stroke-width="4"/>
  ${p>0?`<circle class="pg" cx="60" cy="60" r="${R}" fill="none" stroke="url(#dmg)" stroke-width="4" stroke-linecap="round" stroke-dasharray="${(C*p).toFixed(1)} ${C.toFixed(1)}" transform="rotate(-90 60 60)"/>`:''}</svg>`;
}

/* ================= ГЛАВНАЯ ================= */
function dmHome(){
  const p=dmPeriod(),st=DST,q=dmQuote(),[x,y]=dayS(sel),dt=pd(sel),end=sel>T()?T():sel,days7=daysTo(end,7),e=S.dm.diary[sel]||{};
  const head=`<header class="row sp"><div class="brand"><img class="m2" src="data:image/jpeg;base64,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BjK/rXf6fq+k6vCJtK1SyvkPIa2nWT/0EmgC5RQQR1GKKACuJ+LPhB/Gvws1DSraESX8WLmzHfzU7D6gsv4121FAGZ4P0O38KeCdL8P2wGyyt1jZh/E/V2/FiT+NdVbz8jmsip4ZcGgDqbW44HNblrcdOa4+2n6c1tWk5LADJ+lAHXW0+QOa0Y5NwxXBah408LeHIDL4g8SaTpigZP2u6SM/kTk1554i/a6+EPh1XjsNQv8AxDcL0j023ITP/XSTaMe4zQB9C1yfiax+HmiawvxA8YjSLW6tYRDDqWquuLdAScRBzhSSSTtG4+9fGnjT9t3x5q6yWvg3RNP8OQHIFxL/AKXcY9QWAQH/AICfrXzt4k8XeJ/F+rtqfifX9Q1a6Y58y8mMm32UHhR7DAoA+y/if+2zounLPpnwv006rdcr/a+oIUgQ+qRcM/1baPY18ceLvGvinx34ik1zxbrV1ql8/AknbhB/dRRwi+wAFYNFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABUkFxPbTCW3mkicdGjYqR+IqOigDrNO+J3xB0lQth4w1dFHRHuGkX8myK6az/aG+KFof3mr2t2PS4tIz/6CAa8tooA9qt/2nfH0Z/f6doU494JF/k9Xh+1N4rxz4b0X8DL/APFV4PRQB7w37UviwqdvhzRQexJlP/s1UJ/2nfiDIf3FjocA9rd2/m9eLUUAepXv7RHxWu8iPxBFZqRjFraxrj8SpP61y+qfEz4g6zkal4z1udT/AAfa3Rf++VIFcrRQA+SWSaQySuzuerMck/jTKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooA//9k=" alt=""></div><div class="row"><span class="dmtag">DARK</span><button class="ib w" data-a="set" aria-label="Настройки">${svg(GEAR)}</button></div></header>`;
  const mission=p?`<section class="c dmm"><div class="dml">${p.phase=='pre'?'До старта протокола':p.phase=='done'?'Протокол завершён':'Протокол изоляции'}</div>
  <div class="dmrw">${dmRing(p.day,p.total)}<div class="dmc">${p.phase=='pre'?`<small>старт через</small><b>${p.left}</b><small>дн.</small>`:`<small>день</small><b>${p.day}</b><small>из ${p.total}</small>`}</div></div>
  <div class="dmcd"><small>${p.phase=='pre'?'до старта':p.phase=='done'?'итог периода':'до завершения'}</small><b id="dmcd">${dmCd()}</b></div>
  <div class="dmgl" data-a="dmPlan"><small>ГЛАВНАЯ ЦЕЛЬ</small><p>${S.dm.goal?esc(S.dm.goal):'Задай главную цель периода'}</p></div>
  <div class="row sp"><small>${dateLabel(p.start)} — ${dateLabel(p.end)}</small><button class="link" data-a="dmPlan">${p.phase=='done'?'Новый период':'Изменить'}</button></div></section>`
  :`<section class="c dmm"><div class="dml">Режим изоляции</div><h2 class="dmh">Work in silence</h2><p class="mu">Задай период, главную цель и начни работу над собой. Всё здесь хранится отдельно от обычного RD.</p><button class="b" data-a="dmPlan" style="width:100%">Задать период и цель</button></section>`;
  const heat=st.days.length?`<div class="dmheat">${st.days.slice(-140).map(d=>{const r=dayS(d);return`<i class="l${r[1]?Math.ceil(r[0]/r[1]*4):0}" title="${d}"></i>`}).join('')}</div><div class="row sp"><small>${dateLabel(st.days[Math.max(0,st.days.length-140)])}</small><small>${dateLabel(st.days[st.days.length-1])}</small></div>`:'';
  return head+mission+`
  <section class="c dmq"><div class="dml">Фокус дня</div><p class="dmqt">«${esc(q.t)}»</p>${q.r?`<small>${esc(q.r)}</small>`:''}</section>
  <section class="c"><div class="stats">${metric('Индекс дисциплины',`<span class="dmred">${st.idx}</span>`)}${metric('Идеальных дней',st.perfect)}${metric('Выполнение',st.pctT+'%')}</div>${prog(st.idx)}<small style="display:block;margin-top:8px">индекс: задачи 50% · стрики 30% · тренировки 20%</small></section>
  <section class="c"><div class="row sp"><b>${dateLabel(sel)}</b><button class="link" data-a="today">Сегодня</button></div>${strip()}</section>
  <section class="c daily-tasks"><div class="row sp"><button class="task-toggle row" data-a="tt" aria-expanded="${!S.hideT}" aria-controls="daily-list">Задачи <small>${x}/${y}</small><span class="chev ${S.hideT?'':'up'}">${svg(CHEV,18)}</span></button><button class="b gh sm" data-a="ta">+ Задача</button></div>
  <div id="daily-list" ${S.hideT?'inert aria-hidden="true"':''}><div>${tasks(sel,false)}<button class="link" data-a="cycleEdit">Настроить цикл ›</button></div></div></section>
  <section class="c"><div class="row sp"><h3>Последние 7 дней</h3><small>по ${dateLabel(end)}</small></div>${bars(days7.map(pc),days7.map(d=>DN[wd(d)]),84)}
  <div class="row sp"><small>Неделя</small><b>${wkPct(end)}%</b></div>${prog(wkPct(end))}</section>
  <section class="c"><div class="row sp"><h3>Весь период</h3><small>${st.days.length} дн.</small></div>
  <div class="stats">${metric('Задач',st.done+'/'+st.tot)}${metric('Тренировок',st.wo)}${metric('Лучшая серия',st.best+' дн.')}</div>${heat}</section>
  <section class="c"><div class="row sp"><h3>Дневник</h3><button class="link" data-a="dmDiaryAll">Все записи ›</button></div>
  ${e.t||e.s||e.r?`<div class="dmen">${e.r?`<span class="dmrt">${'●'.repeat(e.r)}<i>${'●'.repeat(5-e.r)}</i></span>`:''}${e.t?`<p>${esc(e.t)}</p>`:''}${e.s?`<small>ИТОГ ДНЯ</small><p>${esc(e.s)}</p>`:''}</div>`:`<p class="mu">Нет записи за ${dt.getDate()} ${MG[dt.getMonth()]}</p>`}
  <div class="g2"><button class="b gh" data-a="dmDiary" data-m="n">Запись</button><button class="b" data-a="dmDiary" data-m="s">Итог дня</button></div></section>
  <p class="dmfoot">WORK IN SILENCE</p>`;
}
A.dmPlan=()=>{
  const m=S.dm;
  form('Период изоляции',[{k:'g',l:'Главная цель периода',v:m.goal},{k:'s',t:'date',l:'Начало',v:m.start||T()},{k:'e',t:'date',l:'Завершение',v:m.end||add(m.start||T(),89)}],v=>{
    if(!v.s||!v.e)return'Укажи даты начала и завершения';
    if(v.e<v.s)return'Завершение раньше начала';
    if(dmDiff(v.s,v.e)>1825)return'Период не может быть длиннее 5 лет';
    m.start=v.s;m.end=v.e;m.goal=v.g.trim();
  });
};
/* --- дневник --- */
let DMR=0;
A.dmDiary=({m})=>{
  if(sel>T())return toast('Этот день ещё не наступил');
  const e=S.dm.diary[sel]||{};DMR=e.r||0;
  modal(`<h3>${m=='s'?'Итог дня':'Запись'} · ${dateLabel(sel)}</h3>
  <textarea id="dmt" rows="7" placeholder="${m=='s'?'Что получилось, что нет, вывод на завтра…':'Мысли, наблюдения, что важно не забыть…'}">${esc(m=='s'?e.s||'':e.t||'')}</textarea>
  ${m=='s'?`<small style="display:block;margin-top:12px">Оценка дня</small><div class="dmrate">${[1,2,3,4,5].map(i=>`<button class="${DMR==i?'on':''}" data-a="dmRate" data-r="${i}">${i}</button>`).join('')}</div>`:''}
  <div class="row" style="margin-top:14px"><button class="b" data-a="dmDiarySave" data-m="${m}">Сохранить</button><button class="b gh" data-a="close">Отмена</button></div>`);
};
A.dmRate=d=>{DMR=+d.r===DMR?0:+d.r;document.querySelectorAll('.dmrate button').forEach(b=>b.classList.toggle('on',+b.dataset.r===DMR))};
A.dmDiarySave=({m})=>{
  const v=$('#dmt').value.trim(),e=S.dm.diary[sel]||{t:'',s:'',r:0};
  if(m=='s'){e.s=v;e.r=DMR}else e.t=v;
  if(!e.t&&!e.s&&!e.r)delete S.dm.diary[sel];else S.dm.diary[sel]=e;
  if(flush()){close();render();toast('Сохранено')}
};
let diaryLimit=60;
A.dmDiaryMore=()=>{const y=$('#md .sh').scrollTop;diaryLimit+=60;A.dmDiaryAll();$('#md .sh').scrollTop=y};
A.dmDiaryAll=()=>{
  const all=Object.keys(S.dm.diary).sort().reverse(),ks=all.slice(0,diaryLimit);
  modal(`<h3>Дневник</h3>${ks.length?ks.map(k=>{const e=S.dm.diary[k],tx=(e.s||e.t||'').replace(/\s+/g,' ').slice(0,90);return`<div class="t" data-a="dmDiaryGo" data-d="${k}"><div class="tt">${dateLabel(k)}<br><small>${esc(tx)}</small></div><span class="mu">${e.r?e.r+'/5':''}</span></div>`}).join(''):'<p class="mu">Записей пока нет</p>'}<button class="b gh" data-a="close" style="width:100%;margin-top:12px">Закрыть</button>${all.length>ks.length?'<button class="b gh full" data-a="dmDiaryMore">Ещё записи</button>':''}`);
};
A.dmDiaryGo=d=>{sel=d.d;tab=0;close();render()};

/* ================= ТЕЛО ================= */
let dmBT='prog';
A.dmbt=({k})=>{dmBT=k;render();$('#v').scrollTop=0};
const DMF={weight:['Вес, кг',20,400,.1,70],waist:['Талия, см',30,250,.5,80],chest:['Грудь, см',40,250,.5,100],arm:['Бицепс, см',10,100,.5,35],
  sleep:['Сон',0,24,.25,8],energy:['Энергия, 1–5',1,5,1,3],rec:['Восстановление, 1–5',1,5,1,3],mood:['Самочувствие, 1–5',1,5,1,3]};
const DMLB={weight:'Вес',waist:'Талия',chest:'Грудь',arm:'Бицепс'},DMUN={weight:'кг',waist:'см',chest:'см',arm:'см'};
const dmCnt=(k,v,base)=>{const f=DMF[k],b=+base;return{k,l:f[0],v:v??'',optional:true,count:[f[1],f[2],f[3],b>=f[1]&&b<=f[2]?b:f[4]]}};
const dmParse=(v,keys)=>{const r={};for(const k of keys){const raw=String(v[k]).trim();if(!raw)continue;const n=Number(raw.replace(',','.')),f=DMF[k];if(!isFinite(n)||n<f[1]||n>f[2]||(f[3]==1&&!Number.isInteger(n)))return{err:'Проверь поле «'+f[0]+'»'};r[k]=n}return{r}};
A.dmBase=()=>{
  const b=S.dm.bs;
  form('Стартовые показатели',DMK.map(k=>dmCnt(k,b[k],b[k])),v=>{
    const o=dmParse(v,DMK);if(o.err)return o.err;if(!Object.keys(o.r).length)return'Укажи хотя бы один показатель';
    o.r.at=b.at||T();S.dm.bs=o.r;
  });
};
A.dmGoals=()=>{
  const g=S.dm.bg;
  form('Целевые показатели',DMK.map(k=>dmCnt(k,g[k],g[k]??S.dm.bs[k])),v=>{const o=dmParse(v,DMK);if(o.err)return o.err;S.dm.bg=o.r});
};
A.dmMeasure=({d=sel})=>{
  if(d>T())return toast('Выбери сегодняшний или прошедший день');
  const next={...bodyState(d)},keys=['weight','waist','chest','arm','sleep','energy','rec','mood'];
  form(dateLabel(d),keys.map(k=>{
    const last=Object.keys(S.body).filter(x=>x<d&&+bodyState(x)[k]>0).sort().pop();
    return dmCnt(k,next[k],last?bodyState(last)[k]:S.dm.bs[k]);
  }),v=>{
    const o=dmParse(v,keys);if(o.err)return o.err;
    keys.forEach(k=>{if(k in o.r)next[k]=o.r[k];else delete next[k]});
    if(Object.keys(next).length)S.body[d]=next;else delete S.body[d];
  });
};
A.dmWeek=()=>{
  const k=mon(sel),w=S.dm.wk[k]||{};
  form('Оценка недели · '+dateLabel(k),[
    {k:'a',l:'Сила',v:w.a||3,count:[1,5,1,3]},{k:'b',l:'Выносливость',v:w.b||3,count:[1,5,1,3]},{k:'c',l:'Восстановление',v:w.c||3,count:[1,5,1,3]},{k:'n',l:'Заметка',v:w.n||''}
  ],v=>{
    const a=+v.a,b=+v.b,c=+v.c;
    if(![a,b,c].every(n=>Number.isInteger(n)&&n>=1&&n<=5))return'Оценки от 1 до 5';
    S.dm.wk[k]={a,b,c,n:v.n.trim()};
  });
};
function dmCompare(){
  const b=S.dm.bs,g=S.dm.bg;
  const rows=DMK.map(k=>{
    const s=b[k],n=dmLast(k)??s,t=g[k];if(s==null&&n==null&&t==null)return'';
    const dl=s!=null&&n!=null?Math.round((n-s)*10)/10:null,toward=t!=null&&dl!=null&&dl!==0?((t-s)*dl>0):null;
    const pr=s!=null&&t!=null&&n!=null&&s!==t?dmClamp((s-n)/(s-t)*100,0,100):null;
    return`<div class="dmcmp"><div class="row sp"><b>${DMLB[k]}</b>${dl?`<span class="${toward===true?'pos':toward===false?'neg':'mu'}">${dl>0?'+':'−'}${NF.format(Math.abs(dl))} ${DMUN[k]}</span>`:''}</div>
    <div class="dm3"><div><small>До</small><b>${s!=null?NF.format(s):'—'}</b></div><div><small>Сейчас</small><b>${n!=null?NF.format(n):'—'}</b></div><div><small>Цель</small><b>${t!=null?NF.format(t):'—'}</b></div></div>${pr!=null?prog(pr):''}</div>`;
  }).join('');
  return`<section class="c"><div class="row sp"><h3>До · Сейчас · Цель</h3><button class="link" data-a="dmGoals">Цели ›</button></div>
  ${b.at?rows||'<p class="mu">Добавь целевые показатели</p>':'<p class="mu">Зафиксируй точку отсчёта, чтобы видеть изменения на всём периоде.</p>'}
  <div class="row" style="margin-top:10px">${b.at?`<button class="b gh sm" data-a="dmBase">Стартовые ${dateLabel(b.at).slice(0,-5)}</button>`:'<button class="b sm" data-a="dmBase">Зафиксировать старт</button>'}<button class="b sm" data-a="dmMeasure">Замер</button></div></section>`;
}
function dmWeightChart(){
  const from=S.dm.start||S.dm.bs.at||'0000-00-00',pts=Object.keys(S.body).filter(d=>d>=from&&d<=T()&&+bodyState(d).weight>0).sort().map(d=>({d,v:+S.body[d].weight}));
  if(S.dm.bs.weight&&S.dm.bs.at&&S.dm.bs.at>=from&&!pts.some(p=>p.d==S.dm.bs.at))pts.push({d:S.dm.bs.at,v:S.dm.bs.weight});
  pts.sort((a,b)=>a.d.localeCompare(b.d));
  if(!pts.length)return'<small>Добавь замер веса, чтобы увидеть динамику</small>';
  const g=S.dm.bg.weight,vals=pts.map(p=>p.v).concat(g?[g]:[]);
  let lo=Math.min(...vals),hi=Math.max(...vals);if(hi-lo<1){lo-=.5;hi+=.5}const pp=(hi-lo)*.14;lo-=pp;hi+=pp;
  const t0=pd(pts[0].d).getTime(),t1=pd(pts[pts.length-1].d).getTime(),W=300,H=112;
  const X=d=>pts.length==1?W/2:10+(pd(d).getTime()-t0)/(t1-t0||1)*(W-20),Y=v=>10+(1-(v-lo)/(hi-lo))*(H-24);
  const xy=pts.map(p=>[X(p.d).toFixed(1),Y(p.v).toFixed(1)]),line=xy.map(a=>a.join(',')).join(' ');
  const area=pts.length>1?`<path d="M${xy[0][0]},${H-10} L${line.replace(/ /g,' L')} L${xy[xy.length-1][0]},${H-10}Z" fill="url(#dmw)"/>`:'';
  const diff=Math.round((pts[pts.length-1].v-pts[0].v)*10)/10;
  return`<svg viewBox="0 0 ${W} ${H}" width="100%" aria-label="Динамика веса"><defs><linearGradient id="dmw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--vi)" stop-opacity=".35"/><stop offset="1" stop-color="var(--vi)" stop-opacity="0"/></linearGradient></defs>
  ${g?`<line x1="6" x2="${W-6}" y1="${Y(g).toFixed(1)}" y2="${Y(g).toFixed(1)}" stroke="var(--em)" stroke-dasharray="4 4" stroke-width="1.2"/><text x="${W-8}" y="${(Y(g)-4).toFixed(1)}" font-size="9" fill="var(--em)" text-anchor="end">цель ${NF.format(g)}</text>`:''}
  ${area}${pts.length>1?`<polyline points="${line}" fill="none" stroke="var(--vi)" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>`:''}
  ${xy.map(a=>`<circle cx="${a[0]}" cy="${a[1]}" r="3" fill="var(--bg)" stroke="var(--sv)" stroke-width="1.6"/>`).join('')}</svg>
  <div class="row sp"><small>${dateLabel(pts[0].d)} · ${NF.format(pts[0].v)} кг</small><small>${dateLabel(pts[pts.length-1].d)} · ${NF.format(pts[pts.length-1].v)} кг</small></div>
  ${pts.length>1?`<div class="row sp" style="margin-top:6px"><small>Изменение за период</small><b class="${g&&((g-pts[0].v)*diff>0)?'pos':''}">${diff>0?'+':diff<0?'−':''}${NF.format(Math.abs(diff))} кг</b></div>`:''}`;
}
function dmSpark(key,label,max,fmt,col){
  const ds=daysTo(T(),14),vs=ds.map(d=>+bodyState(d)[key]||0),have=vs.filter((v,i)=>v>0||(key==='sleep'&&bodyState(ds[i]).sleep===0)),avg=have.length?have.reduce((a,b)=>a+b,0)/have.length:null;
  return`<div class="dmsp"><div class="row sp"><small>${label}</small><b>${avg==null?'—':fmt(avg)}</b></div><svg viewBox="0 0 140 28" width="100%" preserveAspectRatio="none" aria-hidden="true">${vs.map((v,i)=>`<rect x="${i*10}" y="${28-Math.max(v/max*26,1.5)}" width="7" height="${Math.max(v/max*26,1.5)}" rx="2" fill="${v>0?col:'var(--s3)'}" opacity="${v>0?.9:.5}"/>`).join('')}</svg></div>`;
}
function dmReady(){
  const ds=daysTo(T(),3),parts=[];
  ds.forEach(d=>{const b=bodyState(d);if(b.sleep!=null&&+b.sleep>=0)parts.push(dmClamp(b.sleep/8,0,1));['energy','rec','mood'].forEach(k=>{if(+b[k]>0)parts.push(b[k]/5)})});
  return parts.length?Math.round(parts.reduce((a,b)=>a+b,0)/parts.length*100):null;
}
function dmBody(){
  const tabs=[['prog','Прогресс'],['train','Тренировки'],['photo','Фото']];
  const nav=screenHead('Тело')+`<div class="seg">${tabs.map(([k,l])=>`<div data-a="dmbt" data-k="${k}" class="${dmBT===k?'on':''}">${l}</div>`).join('')}</div>`;
  if(dmBT=='train')return nav+dmTrain();
  if(dmBT=='photo')return nav+dmPhotos();
  const b=bodyState(sel),rd=dmReady(),wk=mon(sel),w=S.dm.wk[wk];
  const weeks=Array.from({length:6},(_,i)=>add(wk,i*7-35)),wv=weeks.map(k=>{const e=S.dm.wk[k];return e?Math.round((e.a+e.b+e.c)/15*100):0});
  return nav+bodyCal(1)+`
  <div class="c focus"><div class="row sp"><h3>${dateLabel(sel)}</h3><button class="b sm" data-a="dmMeasure">Замер</button></div>
  <div class="stats">${metric('Энергия',b.energy||'—')}${metric('Сон',b.sleep==null?'—':dmHM(b.sleep))}${metric('Восстан.',b.rec||'—')}</div></div>
  ${dmCompare()}
  <section class="c"><div class="row sp"><h3>Динамика веса</h3><small>весь период</small></div>${dmWeightChart()}</section>
  <section class="c"><div class="row sp"><h3>Восстановление</h3><b class="${rd!=null&&rd>=70?'pos':''}">${rd==null?'—':rd+'%'}</b></div><small style="display:block;margin-bottom:8px">готовность по последним 3 дням · график за 14 дней</small>
  ${dmSpark('sleep','Сон, ч',10,v=>dmHM(v),'var(--vi)')}${dmSpark('energy','Энергия',5,v=>NF.format(Math.round(v*10)/10)+'/5','var(--em)')}${dmSpark('rec','Восстановление',5,v=>NF.format(Math.round(v*10)/10)+'/5','var(--sv)')}</section>
  <section class="c"><div class="row sp"><h3>Оценка недели</h3><small>с ${dateLabel(wk).slice(0,-5)}</small></div>
  ${w?`<div class="stats">${metric('Сила',w.a+'/5')}${metric('Выносл.',w.b+'/5')}${metric('Восстан.',w.c+'/5')}</div>${w.n?`<p class="dmen"><span style="white-space:pre-wrap">${esc(w.n)}</span></p>`:''}`:'<p class="mu">Оцени физическое состояние за эту неделю</p>'}
  ${wv.some(Boolean)?bars(wv,weeks.map(k=>pd(k).getDate()),50):''}
  <button class="b gh" data-a="dmWeek" style="width:100%;margin-top:8px">${w?'Изменить оценку':'Оценить неделю'}</button></section>`;
}
function dmTrain(){
  const month=pd(sel),stat=monthStat(month.getFullYear(),month.getMonth()),week=daysTo(add(mon(sel),6),7).map(workoutStats);
  return`<div class="c"><div class="row sp"><b>${dateLabel(sel)}</b><button class="link" data-a="today">Сегодня</button></div>${strip()}</div>
  <section class="c"><div class="row sp"><h3>Тренировки</h3><button class="link" data-a="mgoal">Цель месяца ›</button></div>${workoutRows(sel)}
  <div class="stats">${metric('Неделя',week.reduce((a,r)=>a+r[0],0))}${metric('Месяц',stat.dn)}${metric('Период',DST.wo)}</div>
  <div class="row"><button class="b sm" data-a="bodyDetail">+ Разовая</button><button class="b gh sm" data-a="cycleEdit">Цикл</button></div></section>
  ${plans()}`;
}

/* --- фото прогресса --- */
function dmReadPhoto(file){
  return new Promise((res,rej)=>{
    const r=new FileReader();r.onerror=rej;
    r.onload=()=>{const im=new Image();im.onerror=rej;im.onload=()=>{
      const mk=(max,q)=>{const k=Math.min(1,max/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.max(1,Math.round(im.width*k));c.height=Math.max(1,Math.round(im.height*k));c.getContext('2d').drawImage(im,0,0,c.width,c.height);return c.toDataURL('image/jpeg',q)};
      res({u:mk(720,.7),t:mk(170,.62)})};im.src=r.result};
    r.readAsDataURL(file);
  });
}
document.addEventListener('change',e=>{
  const t=e.target;if(t.id!=='dmpf'||!DARK)return;const f=t.files&&t.files[0];if(!f)return;
  const owner=S;dmReadPhoto(f).then(p=>{
    if(owner!==S||!DARK)return;
    if(JSON.stringify(S).length+p.u.length+p.t.length>4.4e6)return toast('Память почти заполнена. Удали старые фото или сделай экспорт.');
    S.dm.photos.push({id:uid(),d:T(),u:p.u,t:p.t,n:''});render();if(flush())toast('Фото добавлено');
  }).catch(()=>toast('Не удалось открыть фото'));
});
function dmPhotos(){
  const ph=S.dm.photos.slice().sort((a,b)=>a.d<b.d?-1:a.d>b.d?1:0),f=ph[0],l=ph[ph.length-1];
  return`<section class="c"><div class="row sp"><h3>Фото прогресса</h3><small>${ph.length}</small></div>
  ${ph.length>1?`<div class="g2 dmcmpph"><figure data-a="dmPh" data-i="${f.id}"><img src="${f.t}" alt=""><figcaption>До · ${dateLabel(f.d).slice(0,-5)}</figcaption></figure><figure data-a="dmPh" data-i="${l.id}"><img src="${l.t}" alt=""><figcaption>Сейчас · ${dateLabel(l.d).slice(0,-5)}</figcaption></figure></div>`:'<p class="mu">Делай фото раз в неделю при одинаковом свете и позе. Первое станет точкой отсчёта.</p>'}
  <label class="b" style="display:block;text-align:center;margin:12px 0 0">+ Добавить фото<input type="file" id="dmpf" accept="image/*" hidden></label></section>
  ${ph.length?`<section class="c"><h3>Все фото</h3><div class="dmphg">${ph.slice().reverse().map(p=>`<button class="dmph" data-a="dmPh" data-i="${p.id}"><img src="${p.t}" alt="" loading="lazy"><small>${dateLabel(p.d).slice(0,-5)}</small></button>`).join('')}</div></section>`:''}`;
}
A.dmPh=({i})=>{
  const p=S.dm.photos.find(x=>x.id===i);if(!p)return;
  modal(`<h3>${dateLabel(p.d)}</h3><img class="dmbig" src="${p.u}" alt=""><div class="row" style="margin-top:12px"><button class="b gh" style="flex:1" data-a="close">Закрыть</button><button class="b red" style="flex:1" data-a="dmPhDel" data-i="${i}">Удалить</button></div>`);
};
A.dmPhDel=({i})=>{if(confirm('Удалить фото?')){S.dm.photos=S.dm.photos.filter(p=>p.id!==i);close();render()}};

/* ================= СТРИК ================= */
const DRT=[
{d:0,n:'Тишина',gl:'rgba(120,124,132,.18)',g:'conic-gradient(from 20deg,#24262a,#5b5f66,#24262a,#464950,#24262a)'},
{d:3,n:'Порог',gl:'rgba(143,29,44,.25)',g:'conic-gradient(from 20deg,#2a2c31,#8b8f97,#2a2c31,#8f1d2c,#2a2c31)'},
{d:7,n:'Решимость',gl:'rgba(160,30,50,.45)',g:'conic-gradient(from 20deg,#3a0a12,#b3283f,#3a0a12,#8f1d2c,#3a0a12)'},
{d:14,n:'Закалка',gl:'rgba(160,30,50,.5)',g:'conic-gradient(from 20deg,#2b0a10,#c0334a,#c9cdd4,#8f1d2c,#2b0a10)'},
{d:21,n:'Сталь',gl:'rgba(201,205,212,.35)',g:'conic-gradient(from 20deg,#3a3d44,#e1e4ea,#7d828b,#c9cdd4,#3a3d44)'},
{d:30,n:'Клятва',gl:'rgba(109,90,143,.5)',g:'conic-gradient(from 20deg,#1e1830,#8a79b0,#4c3f73,#a898cc,#1e1830)'},
{d:45,n:'Монолит',gl:'rgba(138,121,176,.5)',g:'conic-gradient(from 20deg,#241d3a,#a898cc,#e1e4ea,#6d5a8f,#241d3a)'},
{d:60,n:'Обсидиан',gl:'rgba(143,29,44,.6)',g:'conic-gradient(from 20deg,#050506,#2a2a30,#a32239,#2a2a30,#050506)'},
{d:90,n:'Легион',gl:'rgba(201,205,212,.4)',g:'conic-gradient(from 20deg,#e1e4ea,#8f1d2c,#c9cdd4,#5b0f1b,#e1e4ea)'},
{d:120,n:'Зенит',gl:'rgba(47,158,117,.5)',g:'conic-gradient(from 20deg,#0e3b2c,#2f9e75,#7fd6b4,#1e6e52,#0e3b2c)'},
{d:180,n:'Абсолют',gl:'rgba(63,191,143,.55)',g:'conic-gradient(from 20deg,#0e3b2c,#3fbf8f,#e1e4ea,#2f9e75,#0e3b2c)'},
{d:365,n:'Протокол',gl:'rgba(201,205,212,.5)',g:'conic-gradient(from 20deg,#8f1d2c,#6d5a8f,#c9cdd4,#2f9e75,#8f1d2c)'}
];
const dmRank=n=>{let k=0;DRT.forEach((t,i)=>{if(n>=t.d)k=i});return k};
const dmEmblem=(n,size,k)=>{const t=DRT[k==null?dmRank(n):k];return`<span class="dmem" style="--sz:${size}px;--rw:${Math.max(3,Math.round(size*.07))}px;--rg:${t.g};--gl:${t.gl}"><span class="dmrg"></span><span class="dmin"><img src="rd-silver.jpg" alt=""></span></span>`};
function dmDayScore(d){
  const r=dayS(d),sc=[];if(r[1])sc.push(r[0]/r[1]);
  const act=S.st.filter(s=>s.s<=d);if(act.length)sc.push(act.filter(s=>has(s,d)).length/act.length);
  return sc.length?sc.reduce((a,b)=>a+b,0)/sc.length:null;
}
function dmCal(){
  const d=pd(sel),y=d.getFullYear(),m=d.getMonth(),n=dim(y,m),off=(new Date(y,m,1).getDay()+6)%7,td=T();
  let h=DL.map(x=>`<span class="mw">${x}</span>`).join('');
  for(let i=0;i<off;i++)h+='<i class="mc of"></i>';
  for(let i=1;i<=n;i++){const ds=ymd(new Date(y,m,i)),s=ds>td?null:dmDayScore(ds),lv=s==null?0:s>0?Math.min(4,Math.ceil(s*4)):0;h+=`<i class="mc dmlv l${lv} ${ds==sel?'on':''} ${ds==td?'td':''}" data-a="msel" data-d="${ds}">${i}</i>`}
  return`<section class="c"><div class="row sp"><h3>Календарь дисциплины</h3><span class="row" style="gap:4px"><button class="ib w" data-a="mn" data-n="-1" style="font-size:22px;padding:0 10px" aria-label="Предыдущий месяц">‹</button><button class="ib w" data-a="mn" data-n="1" style="font-size:22px;padding:0 10px" aria-label="Следующий месяц">›</button></span></div>
  <small style="display:block;margin-bottom:10px">${MN[m]} ${y} · задачи и стрики</small><div class="mg">${h}</div>
  <div class="dmleg"><small>меньше</small><i class="l1"></i><i class="l2"></i><i class="l3"></i><i class="l4"></i><small>больше</small></div></section>`;
}
function dmAch(st,p){
  const L=[],push=(id,g,n,ok)=>L.push({id,g,n,ok}),bs=st.best,sm=Object.values(S.dm.diary).filter(e=>e.s).length;
  [3,7,14,30,60,90,180,365].forEach(n=>push('s'+n,'Серия',n+' дней подряд',bs>=n));
  [1,7,30].forEach(n=>push('p'+n,'Дисциплина','Идеальных дней: '+n,st.perfect>=n));
  [7,30,60,90].forEach(n=>push('i'+n,'Изоляция','День '+n+' протокола',!!p&&p.phase!='pre'&&(p.phase=='done'?p.total:p.day)>=n));
  [10,30,100].forEach(n=>push('w'+n,'Тело','Тренировок: '+n,st.wo>=n));
  [7,30].forEach(n=>push('d'+n,'Дневник','Итогов дня: '+n,sm>=n));
  push('ph','Тело','Первое фото прогресса',S.dm.photos.length>0);
  const g=S.dm.bg.weight,b=S.dm.bs.weight,w=dmLast('weight');
  push('wg','Тело','Цель по весу достигнута',!!(g&&b&&w!=null&&((b>g&&w<=g)||(b<g&&w>=g))));
  return L.map(a=>({...a,ok:a.ok||!!S.dm.ach[a.id]}));
}
function dmCheckAch(){
  if(!DARK||!DST)return;
  const nw=dmAch(DST,dmPeriod()).filter(x=>x.ok&&!S.dm.ach[x.id]);if(!nw.length)return;
  nw.forEach(x=>S.dm.ach[x.id]=T());save();
  setTimeout(()=>toast(nw.length==1?'Достижение · '+nw[0].n:'Достижений открыто: '+nw.length),350);
}
function dmStreaks(){
  const dt=pd(sel),y=dt.getFullYear(),mo=dt.getMonth(),nd=dim(y,mo),td=T(),ms=mainSeries(),allBest=DST.best;
  const rk=dmRank(allBest),ach=dmAch(DST,dmPeriod()),got=ach.filter(x=>x.ok).length;
  const card=s=>{
    const cells=!S.ex[s.id]?'':[...Array(nd)].map((_,i)=>{const d=ymd(new Date(y,mo,i+1));return`<i class="${s.ch[d]?'on':s.fr&&s.fr[d]?'fz':''} ${d==td?'td':''}">${i+1}</i>`}).join('');
    const c=cur(s),gl=S.g.s,isM=!!ms&&ms.id==s.id;
    return`<div class="c"><div class="row sp"><div class="row" style="flex:1;gap:12px;min-height:34px" data-a="ex" data-i="${esc(s.id)}"><h3 style="font-size:22px;margin:0">${esc(s.n)}</h3><span class="row" style="gap:4px;color:var(--mu)">${svg(FL,16)}<b>${c}</b></span></div>
    <button class="ib star ${isM?'on':''}" data-a="mainSt" data-i="${esc(s.id)}" aria-label="Главный стрик"><svg width="23" height="23" viewBox="0 0 24 24" fill="${isM?'currentColor':'none'}" stroke="currentColor" stroke-width="1.85" stroke-linejoin="round"><path d="M12 2 15 9 22.5 9.5 16.7 14.4 18.6 22 12 17.8 5.4 22 7.3 14.4 1.5 9.5 9 9Z"/></svg></button>
    <div class="ck ${s.ch[sel]?'on':''}" data-a="sk" data-i="${esc(s.id)}" role="checkbox" aria-checked="${!!s.ch[sel]}">${s.ch[sel]?'✓':s.fr&&s.fr[sel]?'❄':''}</div></div>${recoveryBar(s)}
    ${!S.ex[s.id]?'':`<div>${s.desc?`<small>${esc(s.desc)}</small>`:''}<div class="g3" style="border-radius:16px;margin:14px 0"><div><b class="row" style="justify-content:center;gap:4px">${c}${svg(FL,18)}</b><small>серия</small></div><div><b>${best(s)}</b><small>рекорд</small></div><div><b>${spct(s)}%</b><small>успешных дней</small></div></div>
    ${prog(c/gl*100)}<div class="row sp" style="margin-top:6px"><small>цель серии</small><small>${c} / ${gl} дн.</small></div>
    <div class="t" style="margin-top:10px"><span class="tt">Отметок всего</span><span class="mu">${Object.keys(s.ch).length}</span></div><div class="t"><span class="tt">Начало</span><span class="mu">${esc(s.s)}</span></div>
    <small style="display:block;margin-top:12px">${MN[mo]} ${y}</small><div class="dots" style="margin-top:6px">${cells}</div><button class="b gh" data-a="se" data-i="${esc(s.id)}" style="width:100%;margin-top:12px">Изменить</button></div>`}</div>`;
  };
  const n0=ms?cur(ms):0,k0=dmRank(n0),nx=DRT[k0+1];
  const hero=`<section class="c dmhero"><div class="dmew">${dmEmblem(n0,116,k0)}</div><div class="dml">Ранг</div><h2 class="dmh">${DRT[k0].n}</h2>
  <small>${ms?esc(ms.n)+' · '+n0+' дн.':'Создай первый стрик'}</small>
  ${nx&&ms?`${prog((n0-DRT[k0].d)/(nx.d-DRT[k0].d)*100)}<small>До «${nx.n}» ещё ${nx.d-n0} дн.</small>`:ms?'<small>Высший ранг серии</small>':''}
  <div class="dmpips">${DRT.map((t,i)=>`<i class="${i<=k0?'on':''}"></i>`).join('')}</div></section>`;
  return`<div class="streak-view"><h1 style="margin:6px 0 12px">Стрик</h1><div class="c">${strip()}</div>${hero}
  <button class="b" data-a="sa" style="width:100%;margin-bottom:12px">Новый стрик</button>${S.st.length?S.st.map(card).join(''):'<p class="mu">Пока нет ни одного стрика</p>'}
  ${dmCal()}
  <section class="c"><details><summary>Ранги и обводки · рекорд ${allBest} дн.</summary><div class="dmranks">${DRT.map((t,i)=>`<div class="${i<=rk?'':'lk'}">${dmEmblem(0,54,i)}<b>${t.n}</b><small>${t.d} дн.</small></div>`).join('')}</div></details></section>
  <section class="c"><details><summary>Достижения · ${got} / ${ach.length}</summary><div class="dmach">${ach.map(x=>`<div class="${x.ok?'on':''}"><b>${x.ok?'◆':'◇'}</b><span>${esc(x.n)}</span><small>${x.g}</small></div>`).join('')}</div></details></section></div>`;
}

/* ================= НАСТРОЙКИ / ЦИКЛ ================= */
function dmCycle(){return`<header class="row sp"><h1>Цикл</h1><button class="b gh" data-a="go" data-n="0">Готово</button></header>`+cyclePanel()}
function dmSettings(){
  const R=RW,sw=swt,ch=chv,p=dmPeriod();
  return`<div class="row sp"><h1>Настройки</h1><button class="b gh" data-a="go" data-n="0">Готово</button></div>
<div class="sh2">Режим изоляции</div><div class="grp">${R(ICO.moon,'Dark Mode',sw(true),'dmOff')}${R(ICO.cal,'Период и цель',ch(p?(p.phase=='done'?'завершён':'день '+p.day+' / '+p.total):'не задан'),'dmPlan')}${R(ICO.goal,'Цель серии',ch(S.g.s+' дн.'),'gs','data-k="s"')}${R(ICO.lock,'Заблокировать доступ','','dmLock')}</div>
<div class="sh2">Данные</div><div class="grp">${R(ICO.up,'Экспорт',ch(''),'exp')}${R(ICO.dn,'Импорт',ch(''),'imp')}</div><small style="display:block;margin:0 4px 6px">Копия Dark Mode включает дневник и фото. Обычный режим сохраняется отдельно.</small>
<div class="sh2">Сброс</div><div class="grp">${R(ICO.tr,'Сбросить Dark Mode','','rall','','dg')}</div>
<div class="sh2">О приложении</div><div class="grp">${R(ICO.inf,'Версия',`<span class="v">${VER} · ${VER_DATE}</span>`,'nop')}</div>`;
}
function dmSettingsRows(){
  if(!DMX.u)return'';
  return`<div class="sh2">Режим изоляции</div><div class="grp">${RW(ICO.moon,'Dark Mode',swt(false),'dmOn')}${RW(ICO.lock,'Заблокировать доступ','','dmLock')}</div>`;
}

/* ---------- PIN ---------- */
let PINV='',PINBUSY=false;
/* счётчик ошибок переживает перезапуск */
const PKEY='rd2_pin';
const pinState=()=>readKey(PKEY)||{n:0,l:0,until:0};
const pinStore=o=>{try{localStorage.setItem(PKEY,JSON.stringify(o))}catch(e){}};
const pinWait=ms=>ms>=6e4?Math.ceil(ms/6e4)+' мин':Math.ceil(ms/1000)+' с';
const pinHash=async v=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode('rd-dm:'+v)))].map(b=>b.toString(16).padStart(2,'0')).join('');
A.dmPin=()=>{
  PINV='';
  modal(`<div class="dmpin"><div class="dmvault"><div class="dmdots">${[0,1,2,3,4].map(n=>`<i style="--i:${n}"></i>`).join('')}</div><img src="rd-silver.jpg" alt=""></div><h3>Введите код</h3><div class="dmpe" id="dmpe" aria-live="polite"></div>
  <div class="dmkeys">${[1,2,3,4,5,6,7,8,9].map(n=>`<button data-a="dmK" data-k="${n}">${n}</button>`).join('')}<button class="dmko" data-a="close">Отмена</button><button data-a="dmK" data-k="0">0</button><button class="dmko" data-a="dmK" data-k="x" aria-label="Стереть">⌫</button></div></div>`);
};
A.dmK=async({k})=>{
  const msg=$('#dmpe'),box=$('.dmdots');if(!box||PINBUSY)return;
  let p=pinState();
  if(Date.now()<p.until){msg.textContent='Подожди '+pinWait(p.until-Date.now());return}
  if(k=='x')PINV=PINV.slice(0,-1);else if(PINV.length<5)PINV+=k;
  const dots=box.querySelectorAll('i');dots.forEach((e,i)=>e.classList.toggle('on',i<PINV.length));
  if(PINV.length<5)return;
  PINBUSY=true;let ok=false;
  try{ok=await pinHash(PINV)===PIN_HASH}catch(e){PINBUSY=false;msg.textContent='Нужен запуск по https';return}
  PINBUSY=false;if(!box.isConnected)return;
  if(ok){pinStore({n:0,l:0,until:0});DMX.u=true;saveDmx();PINBUSY=true;box.closest('.dmpin').classList.add('ok');msg.textContent='Доступ открыт';
    setTimeout(()=>{PINBUSY=false;if(box.isConnected)close();render();toast('Режим в настройках')},900);return}
  p.n++;box.classList.add('bad');try{navigator.vibrate&&navigator.vibrate(60)}catch(e){}
  if(p.n>=5){const ms=[3e4,3e5,36e5][Math.min(p.l,2)];p={n:0,l:p.l+1,until:Date.now()+ms};msg.textContent='Слишком много попыток. Подожди '+pinWait(ms)}else msg.textContent='Неверный код';
  pinStore(p);
  setTimeout(()=>{PINV='';dots.forEach(e=>e.classList.remove('on'));box.classList.remove('bad')},450);
};
A.dmLock=()=>modal(`<h3>Заблокировать доступ?</h3><small>${DARK?'Dark Mode отключится и будет скрыт':'Dark Mode будет скрыт'} до повторного ввода кода. Данные режима сохранятся.</small><div class="row" style="margin-top:14px"><button class="b" style="flex:1" data-a="dmLockOk">Заблокировать</button><button class="b gh" style="flex:1" data-a="close">Отмена</button></div>`);
A.dmLockOk=()=>{close();const lock=()=>{DMX.u=false;DMX.a=false;saveDmx();render()};if(DARK)dmFx(false,lock);else lock()};
A.dmOn=()=>{if(DMX.u)dmFx(true)};
A.dmOff=()=>dmFx(false);

/* ---------- переключение режима и анимация ---------- */
function dmSwitch(toDark){
  if(!flush())return false;
  DARK=!!toDark;DMX.a=DARK;saveDmx();
  S=loadS();
  if(DARK&&!S.dm.since)S.dm.since=T();
  S.seenVer=VER;
  tab=0;sel=T();per='m';dir=0;F=null;ps=0;DR={};PEND=null;AFTER=null;calOpen=false;lastTab=-1;trainingTab='overview';openedProgram=null;dmBT='prog';
  checkpoint();flush();render();return true;
}
let FXB=false;
/* переход режим → режим: новый экран разрывает старый от точки нажатия */
let TAPX=innerWidth/2,TAPY=innerHeight/2;
document.addEventListener('pointerdown',e=>{TAPX=e.clientX;TAPY=e.clientY},true);
function dmFx(toDark,after){
  if(FXB||!!toDark===DARK||!flush())return;
  if(matchMedia('(prefers-reduced-motion: reduce)').matches){
    close();if(dmSwitch(toDark)){after?.();if(toDark&&!S.dm.start&&!S.dm.intro){S.dm.intro=true;A.dmPlan()}}return;
  }
  if(!document.startViewTransition)return dmFxVeil(toDark,after);
  if(FXB||(!!toDark===DARK))return;FXB=true;close();
  const x=TAPX,y=TAPY,R=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y))*1.7,root=document.documentElement;
  const tear=(r,turn)=>'polygon('+Array.from({length:36},(_,i)=>{const a=i/36*6.2832+turn,k=r*(i%2?.62:1+(i%6)*.05);return`${(x+Math.cos(a)*k).toFixed(1)}px ${(y+Math.sin(a)*k).toFixed(1)}px`}).join(',')+')';
  root.classList.add('dmvt');
  const vt=document.startViewTransition(()=>{if(toDark&&!DMX.u)return;if(dmSwitch(toDark))after?.()});
  vt.ready.then(()=>{
    const o={duration:520,easing:'cubic-bezier(.75,0,.2,1)',fill:'both'};
    root.animate([{clipPath:tear(0,0),filter:`brightness(2.4) ${toDark?'sepia(1) hue-rotate(-50deg) saturate(6)':'saturate(0)'}`},{clipPath:tear(R*.16,.35),offset:.35},{clipPath:tear(R,1.3),filter:'none'}],{...o,pseudoElement:'::view-transition-new(root)'});
    root.animate([{transform:'none',filter:'none'},{transform:`scale(.82) rotate(${toDark?-5:5}deg)`,filter:'blur(3px) brightness(.25) grayscale(1)'}],{...o,pseudoElement:'::view-transition-old(root)'});
  }).catch(()=>{});
  vt.finished.finally(()=>{root.classList.remove('dmvt');FXB=false;toast(toDark?'DARK MODE':'NORMAL MODE');if(toDark&&DARK&&!S.dm.start&&!S.dm.intro){S.dm.intro=true;save();A.dmPlan()}});
}
function dmFxVeil(toDark,after){
  if(FXB||(!!toDark===DARK))return;FXB=true;close();
  const rm=false,o=document.createElement('div');
  o.id='dmfx';o.className=toDark?'in':'out';if(rm)o.classList.add('rm');
  const title=toDark?'DARK MODE':'NORMAL MODE';
  o.innerHTML=`<div class="fxb">${Array.from({length:9},(_,i)=>`<i style="--i:${i}"></i>`).join('')}</div><div class="fxline"></div><div class="fxl"><img src="rd-silver.jpg" alt=""><s></s></div><div class="fxt"><b>${[...title].map((c,i)=>`<em style="--i:${i}">${c==' '?'&nbsp;':c}</em>`).join('')}</b><span>${toDark?'PROTOCOL ACTIVATED':'PROTOCOL DEACTIVATED'}</span></div>`;
  document.body.appendChild(o);
  setTimeout(()=>{if(toDark&&!DMX.u)return;if(dmSwitch(toDark))after?.()},rm?160:410);
  setTimeout(()=>o.classList.add('end'),rm?520:680);
  setTimeout(()=>{o.remove();FXB=false;if(toDark&&DARK&&!S.dm.start&&!S.dm.intro){S.dm.intro=true;A.dmPlan()}},rm?900:1050);
}

/* ---------- обёртки экранов ---------- */
const dmV=f=>()=>{DST=dmStats();const h=f();dmCheckAch();return h};
const dmViews=[dmV(dmHome),dmV(dmHome),dmV(dmBody),dmV(dmHome),dmV(dmStreaks),dmSettings,dmCycle];
setInterval(()=>{if(!DARK||document.hidden||tab!=0)return;const e=$('#dmcd');if(e){const t=dmCd();if(e.textContent!==t)e.textContent=t}},1000);
