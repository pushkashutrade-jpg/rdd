function money(){
  const P=[['d','День'],['w','Неделя'],['m','Месяц'],['y','Год']],av=S.cards.reduce((a,c)=>a+bal(c.id),0),sv=bal('sav'),spend=Math.max(0,av-sv),lim=S.budget||0;
  const chp=k=>`<button class="cch" data-a="pcur" data-k="${k}" aria-label="Валюта панели">${csym(pcc(k))}</button>`;
  const days=new Map(Array.from({length:7},(_,k)=>[add(sel,k-6),k]));
  const dsp=Array(7).fill(0), h=[], selectedMonth=sel.slice(0,7);
  let i=0,o=0,spent=0;
  for(const t of S.tx){
    if(t.k==='out'){
      const k=days.get(t.date);if(k!==undefined)dsp[k]+=t.a;
      if(t.date.startsWith(selectedMonth))spent+=t.a;
    }
    if(!inP(t.date))continue;
    h.push(t);
    if(t.k==='in')i+=t.a;
    if(t.k==='out')o+=t.a;
  }
  h.sort((a,b)=>a.date<b.date?1:a.date>b.date?-1:0);
  const mx=Math.max(...dsp,1),dsum=dsp.reduce((a,b)=>a+b,0);
  const pct=S.goal>0?sv/S.goal*100:0,used=100-free(),hc=pcc('hist');
  const hist=t=>{
    const nm=t.n||(t.k=='in'?'Пополнение':t.k=='out'?'Списание':'Перевод');
    const cn=id=>esc((S.cards.find(c=>c.id==id)||{n:'--'}).n);
    let sub=`<small>${t.date}${t.k=='out'?' · '+cn(t.c):''}</small>`;
    if((t.k=='out'||t.k=='in')&&t.cc&&t.cc!=hc&&t.ca)sub+=`<br><small>${fm(t.ca,t.cc)}</small>`;
    if(t.k=='in')sub+=Object.keys(t.al).filter(k=>t.al[k]>0).map(k=>{const c=S.cards.find(x=>x.id==k);return`<br><small>${c?esc(c.n):'удалённая карта'} · ${Math.round(t.al[k]/t.a*100)}% · ${cv(t.al[k],hc)}</small>`}).join('');
    if(t.k=='tr')sub+=`<br><small>${cn(t.c)} → ${cn(t.to)}</small>`;
    return`<div class="t" data-a="tx" data-i="${t.id}"><div class="tt">${esc(nm)}<br>${sub}</div><b>${t.k=='in'?'+':t.k=='out'?'−':'⇄ '}${cv(t.a,hc)}</b></div>`;
  };

  const balance=lim-spent;
  return `<header class="row sp"><h1>Деньги</h1><button class="link" data-a="hm">${S.hideMoney?'Показать':'Скрыть'}</button></header>
  <div class="c focus">${chp('hero')}<small>На всех счетах</small>
  <div class="amount">${S.hideMoney?'••••••':pfm('hero',av)}</div>
  <small>Доступно без накоплений · ${S.hideMoney?'••••':pfm('hero',spend)}</small></div>
  <div class="row" style="margin-bottom:12px"><button class="b" data-a="qsp" style="flex:1">− Расход</button><button class="b gh" data-a="inc" style="flex:1">+ Пополнить</button><button class="b gh" data-a="trf">⇄</button></div>

  ${S.hideMoney?'':`<section class="c"><div class="row sp"><h3>Счета</h3><button class="link" data-a="nc">+ Счёт</button></div>
  ${S.cards.map(c=>`<div class="t" data-a="oc" data-i="${c.id}"><div class="tt">${esc(c.n)}<br><small>${c.p}% поступлений</small></div><b>${cfm(c.id)} ›</b></div>`).join('')}
  <small>Свободно для распределения · ${free()}%</small></section>
  <section class="c"><div class="row sp"><h3>Лимит · ${MN[pd(sel).getMonth()]}</h3><button class="link" data-a="bud">${lim?'Изменить':'Задать'}</button></div>
  ${lim?`${prog(spent/lim*100)}<small>Расходы ${dfm(spent)} из ${dfm(lim)}</small><p>${balance<0?'Превышение':'Осталось'} · ${dfm(Math.abs(balance))}</p>`:'Лимит пока не задан'}</section>
  <div class="c">${chp('goal')}<h3 data-a="gl">Цель накоплений ›</h3><div class="row sp"><b>${pfm('goal',sv)}</b><span class="mu">из ${pfm('goal',S.goal)}</span></div><div style="margin:8px 0">${prog(pct)}</div><small>${sv>=S.goal?'Превышение '+pfm('goal',sv-S.goal):'Осталось '+pfm('goal',S.goal-sv)} · ${Math.round(pct)}%</small></div>

  <div class="row sp"><h2>Операции</h2><button class="link" data-a="today">Сегодня</button></div>${bodyCal(1)}
  <div class="seg">${P.map(x=>`<div class="${per==x[0]?'on':''}" data-a="per" data-p="${x[0]}">${x[1]}</div>`).join('')}</div>

  <div class="g2"><div class="c">${chp('in')}<small>Пришло</small><h2>${pfm('in',i)}</h2></div><div class="c">${chp('out')}<small>Ушло</small><h2>${pfm('out',o)}</h2></div></div>
  <div class="c">${chp('chart')}<h3>Расходы за 7 дней</h3><small style="display:block;margin:-4px 0 6px">всего ${pfm('chart',dsum)}</small>${bars(dsp.map(x=>x/mx*100),[...Array(7)].map((_,k)=>pd(add(sel,k-6)).getDate()))}</div>
<div class="c">${chp('hist')}<h3>История</h3>${h.length?h.slice(0,HL).map(hist).join(''):'<p class="mu">Нет операций за период</p>'}${h.length>HL?`<button class="b gh" data-a="hmore" style="width:100%;margin-top:10px">Показать ещё (${h.length-HL})</button>`:''}</div>`}`;
}
