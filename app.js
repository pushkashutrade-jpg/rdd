'use strict';
/* ========== JS ========== */
const VER='2.1.0',VER_DATE='25.12.2026';
const $=s=>document.querySelector(s);
const DN=['Пн','Вт','Ср','Чт','Пт','Сб','Вс'],DL=['П','В','С','Ч','П','С','В'];
const DF=['Понедельник','Вторник','Среда','Четверг','Пятница','Суббота','Воскресенье'];
const MN=['январь','февраль','март','апрель','май','июнь','июль','август','сентябрь','октябрь','ноябрь','декабрь'];
const MG=['января','февраля','марта','апреля','мая','июня','июля','августа','сентября','октября','ноября','декабря'];
const pad=n=>String(n).padStart(2,'0');
const ymd=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const pd=s=>{const[a,b,c]=s.split('-');return new Date(+a,b-1,+c)};
const add=(s,n)=>{const d=pd(s);d.setDate(d.getDate()+n);return ymd(d)};
const wd=s=>(pd(s).getDay()+6)%7,mon=s=>add(s,-wd(s));
const dim=(y,m)=>new Date(y,m+1,0).getDate();
const T=()=>ymd(new Date());
const NF=new Intl.NumberFormat('ru-RU',{maximumFractionDigits:2});
const rub=n=>NF.format(Math.round(n*100)/100)+' ₽';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid=()=>Math.random().toString(36).slice(2,9);
const num=v=>parseFloat(String(v).replace(/\s/g,'').replace(',','.'));
const svg=(p,s=24)=>`<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;

const FL='<path d="M12 3c1 4 6 6 6 11a6 6 0 0 1-12 0c0-3 2-4 3-6 1 1 1 2 2 3 1-2 1-5 1-8z"/>';
const NAVIC=['<rect x="3.5" y="3.5" width="7" height="9" rx="2"/><rect x="13.5" y="3.5" width="7" height="5" rx="2"/><rect x="13.5" y="11.5" width="7" height="9" rx="2"/><rect x="3.5" y="15.5" width="7" height="5" rx="2"/>','<rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M8 3v4M16 3v4M3.5 10h17M9 15l2 2 4-4"/>','<path d="M12 20.5S3 15.5 3 9.2A4.7 4.7 0 0 1 7.7 4.5C9.6 4.5 11.2 5.5 12 7c.8-1.5 2.4-2.5 4.3-2.5A4.7 4.7 0 0 1 21 9.2C21 15.5 12 20.5 12 20.5z"/><path d="M7 12h2.5l1.5-2.5 2 5 1.5-2.5H17"/>','<path d="M4 7.5A2.5 2.5 0 0 1 6.5 5H18v3"/><path d="M4 7.5V17a2.500 2.500 0 0 0 2.5 2.5H19a1 1 0 0 0 1-1V9a1 1 0 0 0-1-1H6.5A2.5 2.5 0 0 1 4 7.5z"/><circle cx="16" cy="13.5" r="1.2"/>','<path d="M12 21c4 0 7-2.800 7-7 0-3.500-2.300-5.600-3.800-7.600-.4 2-1.500 3-2.700 3.200C12.800 6.500 11.500 4 9.500 2.500 9.500 6 5 8.500 5 14c0 4.200 3 7 7 7z"/><path d="M12 21c-1.700 0-3-1.200-3-3 0-1.800 1.500-2.800 3-4.500 1.500 1.700 3 2.700 3 4.500 0 1.800-1.300 3-3 3z"/>'];
const GEAR='<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>';
const USER='<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-7 8-7s8 3 8 7"/>';
const SUN='<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M5.6 18.4L7 17M17 7l1.4-1.4"/>';
const EYE1='<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',EYE0=EYE1+'<path d="M4 4l16 16"/>';
const CHEV='<path d="M6 9l6 6 6-6"/>';
const ICO={snow:'<path d="M12 2v20M4.9 7l14.2 10M19.1 7L4.9 17"/>',goal:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4.5"/>',bell:'<path d="M6 16v-5a6 6 0 0112 0v5l2 2H4z"/><path d="M10 21h4"/>',ref:'<path d="M20 11a8 8 0 10-2.3 5.7"/><path d="M20 4v7h-7"/>',rub:'<path d="M8 4h5a4 4 0 010 8H8M8 4v16M6 16h8"/>',up:'<path d="M12 16V4M7 9l5-5 5 5"/><path d="M4 20h16"/>',dn:'<path d="M12 4v12M7 11l5 5 5-5"/><path d="M4 20h16"/>',tr:'<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',inf:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',spk:'<path d="M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/>',fl:'<path d="M12 3c1 4 5 5 5 10a5 5 0 01-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-5 1-9z"/>'};
const SANTA='<svg viewBox="0 0 40 44" width="34" xmlns="http://www.w3.org/2000/svg"><path d="M7 19C8 5 21 1 29 8c2 2 3 6 4 11z" fill="#d62828"/><circle cx="31" cy="7" r="4.2" fill="#fff"/><rect x="4" y="16" width="32" height="8" rx="4" fill="#fff"/><ellipse cx="20" cy="29" rx="9.5" ry="7.5" fill="#f6c6a0"/><circle cx="16" cy="28" r="1.2" fill="#222"/><circle cx="24" cy="28" r="1.2" fill="#222"/><circle cx="20" cy="31" r="1.8" fill="#e58a7a"/><path d="M9 29c1 9 5 14 11 14s10-5 11-14c-3 3-6 4-11 4s-8-1-11-4z" fill="#fff"/><path d="M13 31.5c2-1.6 4-1.6 7 0 3-1.6 5-1.6 7 0-2 2-5 2-7 1-2 0-5-.5-7-1z" fill="#fff" stroke="#e4e4e4" stroke-width=".5"/></svg>';
const BATMAN_SVG='<svg viewBox="0 0 100 100" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg"><path d="M15 90 Q 20 65 50 60 Q 80 65 85 90 Z" fill="#222"/><path d="M 25 40 L 20 10 L 40 30 Z" fill="#111"/><path d="M 75 40 L 80 10 L 60 30 Z" fill="#111"/><path d="M 20 45 Q 50 20 80 45 Q 90 60 50 75 Q 10 60 20 45 Z" fill="#111"/><path d="M 35 55 Q 50 80 65 55 Z" fill="#f6c6a0"/><path d="M 28 45 L 45 40 L 45 48 L 30 50 Z" fill="#fff"/><path d="M 72 45 L 55 40 L 55 48 L 70 50 Z" fill="#fff"/><path d="M 25 38 L 45 42" stroke="#111" stroke-width="3" stroke-linecap="round"/><path d="M 75 38 L 55 42" stroke="#111" stroke-width="3" stroke-linecap="round"/></svg>';

const AR=x=>Array.isArray(x)?x.filter(q=>q&&typeof q=='object'):[];
const OB=x=>x&&typeof x=='object'&&!Array.isArray(x)?x:{};
const TASKS=x=>AR(x).filter(t=>t.id!=null).map(t=>({id:t.id,t:String(t.t==null?'':t.t),...(t.w?{w:1}:{})}));
const OLDW=/(силов|футбол|тренир|бег|кардио|йог|растяж|плаван|ходьб|прогул|спорт|зал|фитнес|вело)/i;
const CHIDS=['batman','jesus','warrior','champion','titan','custom'],SEIDS=['std','ocean','forest','sunset','violet'],NVIDS=['classic','bold','soft','neon','fill','thin'],FZ_MAX=3,CUK=['RUB','USD','EUR','UZS'];
/* цвета обводки профиля: d = с какой серии, e = эффекты */
const mtl=(c,l,k)=>`conic-gradient(from 30deg,${k},${c},${l},${c},${k},${c},${l},${c},${k})`;
const RT=[
{d:0,n:'Росток',c:'#9aa0a6',l:'#e4e8ec',k:'#555b61',tk:[10,2,'#9aa0a6',2,3],e:''},
{d:3,n:'Искра',c:'#cd7f32',l:'#f8d2a0',k:'#6a3a10',tk:[15,3,'#cd7f32',2,3],e:''},
{d:7,n:'Привычка',c:'#30d158',l:'#c2f7d0',k:'#0d6b2a',tk:[12,4,'#7cf0a0',3,3],e:'',em:'leaf'},
{d:14,n:'Ритм',c:'#19c6b7',l:'#a8f7ef',k:'#0a625c',tk:[20,10,'#19c6b7',3,3],e:'glow'},
{d:21,n:'Закалка',c:'#0a84ff',l:'#a8d1ff',k:'#04388a',tk:[6,1.5,'#7db8ff',3,3],e:'glow'},
{d:30,n:'Стойкость',c:'#5e5ce6',l:'#c4c3ff',k:'#26258a',c2:'#a9a7ff',tk:[30,6,'#a9a7ff',3,3],e:'glow dbl',em:'mountain'},
{d:45,n:'Упорство',c:'#bf5af2',l:'#f0d0ff',k:'#561a96',tk:[15,7.5,'#e0aaff',4,3],e:'glow',em:'star'},
{d:60,n:'Дисциплина',c:'#ff375f',l:'#ffc0cd',k:'#85102e',c2:'#ff8aa3',tk:[10,3,'#ff8aa3',3,3],e:'breath glow dbl'},
{d:80,n:'Железная воля',c:'#ff9f0a',l:'#ffe2a8',k:'#7d4600',tk:[15,7.5,'#ffcf6b',4,3],e:'glow orbit tspin',em:'shield'},
{d:100,n:'Центурион',c:'#e10600',l:'#ff9a90',k:'#5e0000',c2:'#ffd60a',tk:[12,4,'#ffd60a',3,3],e:'breath glow dbl',em:'star'},
{d:140,n:'Гранит',c:'#6cc4ff',l:'#f0faff',k:'#1f5f8f',tk:[8,2,'#e8f6ff',3,3],e:'glow2 orbit',em:'diamond'},
{d:190,n:'Титан',c:'#00e08a',l:'#b8ffe0',k:'#005c37',c2:'#b8ffe0',tk:[18,9,'#00e08a',4,3],e:'glow2 dbl orbit2 tspin'},
{d:250,n:'Неукротимый',c:'#ff2bd6',l:'#ffb8f2',k:'#6e005c',tk:[10,5,'#ff8ae8',4,3],e:'glow2 breath fast',em:'bolt'},
{d:320,n:'Бессмертный',c:'#9b5de5',l:'#ecd4ff',k:'#34086a',c2:'#ffd60a',tk:[12,6,'#ffd60a',4,3],e:'glow2 dbl orbit tspin',em:'diamond'},
{d:400,n:'Гоггинс',c:'#ff2a2a',g:'conic-gradient(from 30deg,#120000,#ff2a2a,#120000,#8a0f0f,#120000,#ff5a3c,#120000)',c2:'#ff2a2a',tk:[18,6,'#ff2a2a',5,3],e:'glow2 breath fast dbl tspin',em:'flame'},
{d:500,n:'CR7',cr:1,c:'#ffd76a',c2:'#ffd76a',tk:[12,6,'var(--c7t)',4,3],e:'glow2 dbl orbit shine tspin'}];
const tierIdx=d=>{let k=0;RT.forEach((t,i)=>{if(d>=t.d)k=i});return k};
const ringCls=t=>'rg '+t.e.split(' ').filter(Boolean).map(x=>'rg-'+x).join(' ')+(t.cr?' rg-c7':'');
const numMap=x=>{const r={};Object.keys(OB(x)).forEach(k=>{if(isFinite(x[k])&&+x[k]!==0)r[k]=+x[k]});return r};

function fixS(o){
  if(!o||typeof o!='object'||Array.isArray(o))o={};
  const dm=!!o.demo;
  o.plan=Array.from({length:7},(_,i)=>TASKS(AR((Array.isArray(o.plan)?o.plan:[])[i]).filter(t=>!(dm&&t.d))));
  o.pastCycles=AR(o.pastCycles).filter(e=>isDay(e.until)&&Array.isArray(e.daily)&&Array.isArray(e.wdaily)&&[e.plan,e.wplan].every(a=>Array.isArray(a)&&a.length===7&&a.every(Array.isArray)));
  o.done=OB(o.done);Object.keys(o.done).forEach(k=>{if(!Array.isArray(o.done[k]))delete o.done[k]});
  o.cards=AR(o.cards).filter(c=>c.id!=null);
  if(!o.cards.some(c=>c.id=='sav'))o.cards.unshift({id:'sav',n:'Накопления',p:100});
  o.cards.forEach(c=>{c.n=String(c.n==null?'':c.n);c.p=Math.max(0,+c.p||0)});
  o.tx=AR(o.tx).filter(t=>t.k&&isFinite(t.a)&&!(dm&&t.d));
  o.tx.forEach(t=>{t.a=+t.a;t.date=t.date||T();if(t.k=='in')t.al=OB(t.al)});
  o.st=AR(o.st).filter(x=>x.id!=null&&!(dm&&x.d));
  o.st.forEach(x=>{x.ch=OB(x.ch);x.n=String(x.n==null?'':x.n);x.s=x.s||T()});
  o.cards=o.cards.filter(c=>c.id=='sav'||!['c1','c2','c3','c4'].includes(c.id)||o.tx.some(t=>t.c==c.id||t.to==c.id||(t.al&&t.al[c.id])));
  
  o.goal=+o.goal>0?+o.goal:100000;
  o.budget=Math.max(0,+o.budget||0);
  o.body=OB(o.body);
  o.logs=OB(o.logs);o.programArchive=AR(o.programArchive).filter(p=>/^[a-z0-9]+$/i.test(p.id)&&Array.isArray(p.items));
  o.programs=AR(o.programs).filter(p=>/^[a-z0-9]+$/i.test(p.id)&&Array.isArray(p.items)&&p.items.every(e=>e&&Number.isInteger(e.sets)&&e.sets>0&&e.sets<=50));
  o.diaryIds=[...new Set([...(Array.isArray(o.diaryIds)?o.diaryIds.filter(id=>typeof id==="string"):[]),...o.programs.map(p=>p.id)])];
  o.g=OB(o.g);o.g.b=+o.g.b>=1&&+o.g.b<=100?Math.round(+o.g.b):80;o.g.s=+o.g.s>=1?Math.round(+o.g.s):30;
  o.daily=TASKS(o.daily);
  o.once=OB(o.once);Object.keys(o.once).forEach(k=>{o.once[k]=TASKS(o.once[k])});
  o.goals=AR(o.goals).filter(x=>x.id!=null);
  o.goals.forEach(x=>{x.t=String(x.t==null?'':x.t);x.until=typeof x.until=='string'?x.until:'';x.done=!!(x.done||x.p>=100);delete x.p});
  o.ex=OB(o.ex);o.rates=OB(o.rates);
  o.theme=['system','light','dark'].includes(o.theme)?o.theme:'dark';
  o.wplan=Array.from({length:7},(_,i)=>TASKS(AR((Array.isArray(o.wplan)?o.wplan:[])[i])).map(t=>({...t,w:1})));
  o.wdaily=TASKS(o.wdaily).map(t=>({...t,w:1}));
  if(!o.mig13){
    for(let i=0;i<7;i++){const mv=o.plan[i].filter(t=>OLDW.test(t.t));o.plan[i]=o.plan[i].filter(t=>!OLDW.test(t.t));o.wplan[i].push(...mv.map(t=>({...t,w:1})))}
    const md=o.daily.filter(t=>OLDW.test(t.t));o.daily=o.daily.filter(t=>!OLDW.test(t.t));o.wdaily.push(...md.map(t=>({...t,w:1})));
    Object.keys(o.once).forEach(k=>o.once[k].forEach(t=>{if(OLDW.test(t.t))t.w=1}));
    o.mig13=1;
  }
  o.pts=numMap(o.pts);o.own=OB(o.own);Object.keys(o.own).forEach(k=>{o.own[k]=!!o.own[k]});
  o.fz=Math.min(FZ_MAX,Math.max(0,Math.round(+o.fz)||0));
  o.st.forEach(x=>{x.fr=OB(x.fr);Object.keys(x.fr).forEach(k=>{if(!x.fr[k])delete x.fr[k]})});
  if(o.buddyAvatar)o.own['ch:custom']=true;
  o.buddy=CHIDS.includes(o.buddy)&&(o.buddy=='batman'||o.own['ch:'+o.buddy])&&(o.buddy!='custom'||o.buddyAvatar)?o.buddy:'batman';
  {const SEM={winter:'ocean',space:'violet',retro:'sunset'};if(SEM[o.season])o.season=SEM[o.season]}
  if(o.own['th:pack'])SEIDS.forEach(k=>{if(k!='std')o.own['th:'+k]=true});
  o.season=SEIDS.includes(o.season)&&(o.season=='std'||o.own['th:'+o.season])?o.season:'std';
  o.navSet=NVIDS.includes(o.navSet)&&(o.navSet=='classic'||o.own['nav:pack'])?o.navSet:'classic';
  o.mascot=o.mascot=='santa'||(CHIDS.includes(o.mascot)&&(o.mascot=='batman'||o.own['ch:'+o.mascot])&&(o.mascot!='custom'||o.buddyAvatar))?o.mascot:'santa';
  o.promo=OB(o.promo);o.bn=OB(o.bn);o.bk=OB(o.bk);o.seenVer=typeof o.seenVer=='string'?o.seenVer:'';
  o.buddyOff=!!o.buddyOff;o.hidePts=!!o.hidePts;
  o.buddyName=String(o.buddyName||'Помощник');
  o.buddyAvatar=typeof o.buddyAvatar=='string'?o.buddyAvatar:null;
  o.hideRg=!!o.hideRg;o.mGoal=Math.max(0,Math.round(+o.mGoal)||0);o.defCur=CUK.includes(o.defCur)?o.defCur:'RUB';o.pc=OB(o.pc);Object.keys(o.pc).forEach(k=>{if(!CUK.includes(o.pc[k]))delete o.pc[k]});
  o.mainSt=typeof o.mainSt=='string'?o.mainSt:'';o.shAt=typeof o.shAt=='string'?o.shAt:'';
  o.rb=o.rb&&+o.rb.d>=0?{d:Math.round(+o.rb.d),i:tierIdx(+o.rb.d),n:String(o.rb.n||'')}:null;
  delete o.frame;delete o.profSkin;
  delete o.demo;
  return o;
}
function readKey(k){try{const r=localStorage.getItem(k);return r?JSON.parse(r):null}catch(e){return null}}
let FRESH=false;
/* ===== Dark Mode: независимое хранилище (ключ rd2_dm), флаги доступа в rd2_dmx ===== */
const DKEY='rd2_dm',DMKEY='rd2_dmx',DMK=['weight','waist','chest','arm'];
let DMX=(()=>{const o=readKey(DMKEY);return{u:!!(o&&o.u),a:!!(o&&o.u&&o.a)}})();
DMX.a=false;let DARK=false; /* запуск всегда в обычном режиме */
const saveDmx=()=>{try{localStorage.setItem(DMKEY,JSON.stringify({u:DMX.u?1:0,a:DMX.u&&DMX.a?1:0}))}catch(e){}};
const SKEY=()=>DARK?DKEY:'rd2';
const isDay=x=>typeof x=='string'&&/^\d{4}-\d{2}-\d{2}$/.test(x);
const dmNum=(o,keys)=>{const r={};o=OB(o);keys.forEach(k=>{const v=+o[k];if(isFinite(v)&&v>0)r[k]=v});return r};
function fixDM(d){
  d=OB(d);const r={},ok=isDay(d.start)&&isDay(d.end)&&d.end>=d.start;
  r.start=ok?d.start:'';r.end=ok?d.end:'';r.goal=String(d.goal||'');
  r.since=isDay(d.since)?d.since:'';r.intro=!!d.intro;
  r.diary={};const dd=OB(d.diary);
  Object.keys(dd).forEach(k=>{if(!isDay(k))return;const e=OB(dd[k]),t=String(e.t||''),s=String(e.s||''),q=Math.min(5,Math.max(0,Math.round(+e.r)||0));if(t||s||q)r.diary[k]={t,s,r:q}});
  const bs=dmNum(d.bs,DMK);bs.at=Object.keys(bs).length&&isDay(OB(d.bs).at)?d.bs.at:'';r.bs=bs;
  r.bg=dmNum(d.bg,DMK);
  r.photos=AR(d.photos).filter(p=>typeof p.u=='string'&&p.u.startsWith('data:image/')&&isDay(p.d)).map(p=>({id:String(p.id||uid()),d:p.d,u:p.u,t:typeof p.t=='string'&&p.t.startsWith('data:image/')?p.t:p.u,n:String(p.n||'').slice(0,80)}));
  r.wk={};const w=OB(d.wk),c=v=>Math.min(5,Math.max(0,Math.round(+v)||0));
  Object.keys(w).forEach(k=>{if(isDay(k)){const e=OB(w[k]);r.wk[k]={a:c(e.a),b:c(e.b),c:c(e.c),n:String(e.n||'')}}});
  r.ach=OB(d.ach);Object.keys(r.ach).forEach(k=>{if(!isDay(r.ach[k]))delete r.ach[k]});
  return r;
}
function fixD(o){o=fixS(o);o.theme='dark';o.season='std';o.buddyOff=true;o.remOff=true;o.autoOff=true;o.dm=fixDM(o.dm);return o}
function loadS(){
  if(DARK){const raw=localStorage.getItem(DKEY);const o=readKey(DKEY);if(raw&&!o){try{localStorage.setItem('rd2_dm_corrupt',raw)}catch(e){}}FRESH=false;return fixD(o)}
  let o=readKey('rd2'),nm=false;try{nm=!!localStorage.getItem('rd2_nomig')}catch(e){}
  if(!o&&!nm)for(const k of['rd','chal26']){o=readKey(k);if(o)break}
  FRESH=!o;
  try{const raw=localStorage.getItem('rd2');if(raw&&!readKey('rd2'))localStorage.setItem('rd2_corrupt',raw)}catch(e){}
  return fixS(o);
}
let S=loadS();if(FRESH)S.seenVer=VER;
const bodyState=d=>OB(S.body[d]);
const coach=()=>{
  const [done,total]=dayS(T()), left=Math.max(0,total-done), savings=bal('sav'), moneyLeft=Math.max(0,S.goal-savings);
  if(total&&left)return {title:'Есть следующий шаг',text:`Сегодня осталось ${left} ${left==1?'задача':'задачи'}. Выбери одну и закрой её до переключения на другое.`,action:'Открыть план'};
  if(moneyLeft>0)return {title:'Проверим курс',text:`До накопительной цели ${scfm(moneyLeft)}. Я могу помочь быстро занести расход или пополнение.`,action:'Разобрать деньги'};
  return {title:'День под контролем',text:'План закрыт, цель накоплений достигнута. Самое время добавить следующий маленький шаг.',action:'Новая цель'};
};
let svT=0,RESETTING=false;

function save(){
  if(!svT)svT=setTimeout(()=>{
    if(typeof requestIdleCallback==='function'){
      const token=svT;
      requestIdleCallback(()=>{if(svT===token)flush()},{timeout:320});
    }else flush();
  },180);
}

let tab=0,sel=T(),per='m',dir=0,F=null,HL=60,ps=0,ck='d',DR={},PEND=null,AFTER=null,calOpen=false,lastTab=-1,lpT=0,LT=0,EXP='',impArm=false;

const CS={RUB:'₽',USD:'$',EUR:'€',UZS:'сум'};
const alloc=(a,cs)=>{const o={};let s=0;cs.forEach(c=>{o[c.id]=Math.floor(a*c.p)/100;s+=o[c.id]});o.sav=+((o.sav||0)+a-s).toFixed(2);return o};
const rate=c=>c=='RUB'||!c?1:((S.rates||{})[c]||0);
const CUR=[['RUB','Рубли ₽'],['USD','Доллары $'],['EUR','Евро €'],['UZS','Узбекский сум']],CURN={RUB:'Рубли ₽',USD:'Доллары $',EUR:'Евро €',UZS:'Узбекский сум'};
const NORATE='Сначала задайте курс валюты в настройках';
const dcur=()=>S.defCur&&rate(S.defCur)?S.defCur:'RUB';
const pcc=k=>{const c=S.pc&&S.pc[k];return c&&rate(c)?c:dcur()};
const csym=c=>c=='UZS'?'сум':CS[c]||'₽';
const cuOK=u=>u=='RUB'||!!rate(u);
const toR=(a,u)=>u=='RUB'?a:+(a*rate(u)).toFixed(6);
const ccur=id=>{const c=S.cards.find(x=>x.id==id),u=c&&c.cur||dcur();return rate(u)?u:'RUB'};
const cv=(n,c)=>!c||c=='RUB'?rub(n):fm(n/rate(c),c);
const pfm=(k,n)=>cv(n,pcc(k));
const fm=(n,c)=>{if(!c||c=='RUB')return rub(n);const v=NF.format(Math.round(n*100)/100);return c=='UZS'?v+' сум':CS[c]+v};
const dfm=n=>cv(n,dcur());
const scfm=n=>{const c=ccur('sav');return c=='RUB'?rub(n):fm(n/rate(c),c)};
const bal=c=>+S.tx.reduce((s,t)=>s+(t.k=='in'?(t.al[c]||0):t.k=='out'?(t.c==c?-t.a:0):(t.to==c?t.a:0)-(t.c==c?t.a:0)),0).toFixed(6);
const cbal=id=>{const c=ccur(id);return c=='RUB'?bal(id):bal(id)/rate(c)};
const cfm=id=>fm(cbal(id),ccur(id));
const sumK=(k,f=()=>true)=>S.tx.filter(t=>t.k==k&&f(t.date)).reduce((s,t)=>s+t.a,0);
let weekKey,weekStart,weekEnd;
function inWeek(d){if(weekKey!==sel){weekKey=sel;weekStart=mon(sel);weekEnd=add(weekStart,7)}return d>=weekStart&&d<weekEnd}
const inP=d=>per=='d'?d==sel:per=='w'?inWeek(d):per=='m'?d.slice(0,7)==sel.slice(0,7):d.slice(0,4)==sel.slice(0,4);
const free=ex=>100-S.cards.filter(c=>c.id!=ex).reduce((s,c)=>s+c.p,0);
const negOK=()=>S.cards.every(c=>bal(c.id)>=-0.001);
const col=i=>['#3a3a3a','#585858','#2a2a2a','#6e6e6e','#444','#858585','#222'][i%7];
function savMonthly(){const from=add(T(),-90);let s=0;S.tx.forEach(t=>{if(t.date<from)return;if(t.k=='in')s+=t.al.sav||0;else if(t.k=='tr'){if(t.to=='sav')s+=t.a;if(t.c=='sav')s-=t.a}});return s/3}

// Retain older diary links for backup only.
const dayExtras=d=>(S.once[d]||[]).filter(t=>!t.w||!S.diaryIds.includes(t.id));
function cycleFor(d){
  for(const entry of S.pastCycles||[])if(d<entry.until)return entry;
  return S;
}
function freezeCycle(){
  const until=T();const arr=S.pastCycles??=[];
  if(!arr.length||arr.at(-1).until<until)arr.push(JSON.parse(JSON.stringify({until,plan:S.plan,wplan:S.wplan,daily:S.daily,wdaily:S.wdaily})));
}
const dayItems=d=>{const c=cycleFor(d),i=wd(d);return [...c.plan[i],...c.wplan[i],...c.daily,...c.wdaily,...dayExtras(d)]};
const dayS=d=>{const ids=dayItems(d).map(t=>t.id),dn=(S.done[d]||[]).filter(i=>ids.includes(i)).length;return[dn,ids.length]};
const pc=d=>{const r=dayS(d);return r[1]?Math.round(r[0]/r[1]*100):0};
const rangeS=(a,n)=>{let x=0,y=0;for(let i=0;i<n;i++){const d=add(a,i);if(d>T())break;const[p,q]=dayS(d);x+=p;y+=q}return y?Math.round(x/y*100):0};
const wkPct=d=>rangeS(mon(d),7);
const moPct=d=>{const dt=pd(d);return rangeS(d.slice(0,7)+'-01',dim(dt.getFullYear(),dt.getMonth()))};
const totDone=()=>Object.keys(S.done).reduce((s,d)=>s+dayS(d)[0],0);

const prevCache=new Map();
function prevDay(d){
  if(prevCache.size>5000)prevCache.clear();
  if(!prevCache.has(d))prevCache.set(d,add(d,-1));
  return prevCache.get(d)
}
const has=(s,d)=>!!(s.ch[d]||(s.fr&&s.fr[d]));
const cur=s=>{let d=has(s,T())?T():add(T(),-1),n=0;while(has(s,d)&&d>=s.s){n++;d=prevDay(d)}return n};
const best=s=>{let b=0,n=0,p=null;Object.keys(Object.assign({},s.ch,s.fr||{})).sort().forEach(k=>{n=p&&prevDay(k)==p?n+1:1;p=k;b=Math.max(b,n)});return b};
const spct=s=>{const n=Math.round((pd(T())-pd(s.s))/864e5)+1;return n>0?Math.round(Object.keys(s.ch).filter(k=>k>=s.s&&k<=T()).length/n*100):0};

const bars=(v,l,h=70)=>`<svg viewBox="0 0 ${v.length*40} ${h+18}" width="100%">${v.map((x,i)=>`<rect class="bar-r" x="${i*40+8}" y="${h-x*h/100}" width="24" height="${Math.max(x*h/100,2)}" rx="6" style="animation:gr .5s"/><text x="${i*40+20}" y="${h+14}" font-size="10" fill="var(--mu)" text-anchor="middle">${l[i]}</text>`).join('')}</svg>`;
const line=v=>{const mx=Math.max(...v,1),mn=Math.min(...v,0),r=mx-mn||1,pts=v.map((x,i)=>`${i*(280/(v.length-1))},${60-(x-mn)/r*54}`).join(' ');return`<svg viewBox="0 0 280 64" width="100%"><polyline points="${pts}" fill="none" stroke="var(--inv)" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/></svg>`};
const prog=p=>`<div class="bar"><i style="width:${Math.max(0,Math.min(p,100))}%"></i></div>`;
function toast(m){const t=$('#ts');t.textContent=m;t.className='on';clearTimeout(toast.h);toast.h=setTimeout(()=>{t.className=''},2400)}
let modalReturn=null,modalDirty=false;
function modal(h){if(!modalOpen())modalReturn=document.activeElement;modalDirty=false;$('#app').inert=true;const m=$('#md');m.innerHTML=`<div class="sh">${h}</div>`;m.classList.add('open')}
function close(){
  if(!modalOpen())return;
  const m=$('#md'),ae=document.activeElement;
  /* снять фокус с поля в закрываемой шторке, иначе на iOS клавиатура и сдвиг экрана остаются */
  if(ae&&ae!==document.body&&m.contains(ae))ae.blur();
  closingUntil=performance.now()+220;m.classList.remove('open');F=null;$('#app').inert=false;modalDirty=false;
  if(modalReturn?.isConnected&&modalReturn.matches('button'))modalReturn.focus({preventScroll:true});
  modalReturn=null;
  queueMicrotask(()=>{if(!modalOpen()){updateDay();if(retryRead)refreshStorage()}});
  if(typeof resetViewport=='function')resetViewport();
}
const modalOpen=()=>$('#md').classList.contains('open');
function form(t,f,ok,del){
  F={f,ok,del};
  modal(`<h3>${t}</h3>${f.map(x=>x.count?counter(x.l,x.v,...x.count,x.k,!!x.optional):`<label>${x.l}${x.o?`<select id="f_${x.k}">${x.o.map(o=>`<option value="${o[0]}" ${o[0]==x.v?'selected':''}>${o[1]}</option>`).join('')}</select>`:`<input id="f_${x.k}" type="${x.t||'text'}" ${x.t=='number'?'inputmode="decimal"':''} value="${esc(x.v??'')}">`}</label>`).join('')}<div class="err" id="er"></div><div class="row"><button class="b" data-a="ok">Готово</button>${del?'<button class="b red" data-a="fdel">Удалить</button>':''}<button class="b gh" data-a="close">Отмена</button></div>`);
}
const avHTML=(n,ic)=>S.avatar?`<img src="${esc(S.avatar)}" alt="" style="width:${n}px;height:${n}px;border-radius:50%;object-fit:cover;display:block">`:svg(USER,ic||Math.round(n*.6));
function squarePhoto(file,size,cb){
  const r=new FileReader();
  r.onload=()=>{const im=new Image();im.onload=()=>{const n=Math.min(im.width,im.height),c=document.createElement('canvas');c.width=c.height=size;c.getContext('2d').drawImage(im,(im.width-n)/2,(im.height-n)/2,n,n,0,0,size,size);cb(c.toDataURL('image/jpeg',.85))};im.onerror=()=>toast('Не удалось открыть фото');im.src=r.result};
  r.onerror=()=>toast('Не удалось прочитать файл');r.readAsDataURL(file);
}

function strip(){
  const m=mon(sel),td=T();
  return`<div class="strip"><button data-a="wk" data-n="-7" aria-label="Предыдущая неделя">‹</button>${DL.map((n,i)=>{const d=add(m,i),r=dayS(d);return`<div class="day ${d==sel?'on':''} ${d==td?'td':''}" data-a="sel" data-d="${d}"><i class="${r[1]&&r[0]==r[1]?'ok':''}">${pd(d).getDate()}</i><span>${n}</span></div>`}).join('')}<button data-a="wk" data-n="7" aria-label="Следующая неделя">›</button></div>`;
}
function tasks(d,edit){
  const cycle=cycleFor(d);const editOnce=edit;edit=edit&&cycle===S;
  const sets=[[cycle.plan[wd(d)],0],[cycle.wplan[wd(d)],3],[cycle.daily,1],[cycle.wdaily,4],[dayExtras(d),2]],dn=S.done[d]||[];
  if(!sets.some(x=>x[0].length))return'<p class="mu">Нет задач на этот день</p>';
  const lab=(t,c)=>c==1?'каждый день':c==2?(t.w?'тренировка · только этот день':'только этот день'):c==3?'тренировка':c==4?'тренировка · каждый день':'';
  const taskRun=id=>{const today=T();let q=d<today?d:today,n=0;if(q===today&&!(S.done[q]||[]).includes(id))q=add(q,-1);while((S.done[q]||[]).includes(id)){n++;q=prevDay(q)}return n};
  const row=(t,i,c)=>{const dd=dn.includes(t.id),l=lab(t,c),run=(c==1||c==4)&&d<=T()?taskRun(t.id):0;return`<div class="t ${dd?'dn':''}"><div class="ck ${dd?'on':''}" tabindex="0" aria-label="${esc(t.t)}" data-a="tg" data-i="${t.id}" role="checkbox" aria-checked="${dd}">${dd?'✓':''}</div><div class="tt" ${((edit&&c==0)||(editOnce&&c==2))?`data-a="${c==2?'te2':'te'}" data-i="${t.id}"`:''}>${esc(t.t)}${l?`<br><small>${l}</small>`:''}</div>${run?`<span class="row" style="gap:4px;white-space:nowrap" aria-label="Серия ${run} дней">${svg(FL,14)}<b>${run}</b></span>`:''}${edit&&c==0?`<button class="ib" data-a="mv" data-i="${i}" data-n="-1" aria-label="Выше">↑</button><button class="ib" data-a="mv" data-i="${i}" data-n="1" aria-label="Ниже">↓</button>`:''}</div>`};
  return sets.map(([a,c])=>a.map((t,i)=>row(t,i,c)).join('')).join('');
}
const isWorkout=t=>!!(t&&t.w);
function workouts(d){return dayItems(d).filter(isWorkout)}
function workoutStats(d){const w=workouts(d),dn=S.done[d]||[];return[w.filter(t=>dn.includes(t.id)).length,w.length]}
const missedW=d=>{if(S.mGoal||d>=T())return 0;const[a,b]=workoutStats(d);return b-a};
function workoutRows(d){const w=workouts(d),dn=S.done[d]||[];if(!w.length)return'<p class="mu">На этот день тренировка не запланирована</p>';return w.map(t=>{const ok=dn.includes(t.id),miss=!ok&&d<T()&&!S.mGoal;return`<div class="t ${ok?'dn':''}"><div class="ck ${ok?'on':''}" tabindex="0" aria-label="${esc(t.t)}" data-a="tg" data-i="${t.id}" role="checkbox" aria-checked="${ok}">${ok?'✓':''}</div><div class="tt">${esc(t.t)}</div><small ${miss?'style="color:var(--rd)"':''}>${ok?'выполнено':miss?'пропуск':d<T()&&S.mGoal?'отдых':'запланировано'}</small></div>`}).join('')}
function plan(){return`<h1>План</h1>${bodyCal(1)}<div class="c"><div class="row sp"><h3 style="margin:0">${DF[wd(sel)]}</h3><button class="b" data-a="ta">+ Задача</button></div><div style="margin-top:6px">${tasks(sel,true)}</div></div>`}
function monthGrid(){
  const d=pd(sel),y=d.getFullYear(),m=d.getMonth(),n=dim(y,m),off=(new Date(y,m,1).getDay()+6)%7,td=T();
  let h=DL.map(x=>`<span class="mw">${x}</span>`).join('');
  for(let i=0;i<off;i++)h+='<i class="mc of"></i>';
  for(let i=1;i<=n;i++){const ds=ymd(new Date(y,m,i)),r=dayS(ds);h+=`<i class="mc ${ds==sel?'on':''} ${ds==td?'td':''} ${r[1]&&r[0]==r[1]?'ok':''}" data-a="msel" data-d="${ds}">${i}</i>`}
  return h;
}
function bodyCal(can){
  const d=pd(sel),op=can&&calOpen;
  return`<div class="c"><div class="row sp" ${can?'data-a="ct"':''} style="margin-bottom:${op?10:6}px"><b style="font-size:17px">${MN[d.getMonth()]} ${d.getFullYear()}</b>${can?`<span class="row" style="gap:4px">${op?'<button class="ib w" data-a="mn" data-n="-1" style="font-size:22px;padding:0 10px" aria-label="Предыдущий месяц">‹</button><button class="ib w" data-a="mn" data-n="1" style="font-size:22px;padding:0 10px" aria-label="Следующий месяц">›</button>':''}<span class="chev ${op?'up':''}">${svg(CHEV,20)}</span></span>`:''}</div>${op?`<div class="mg">${monthGrid()}</div>`:strip()}</div>`;
}
function wkClean(){let n=0,d=T();for(let i=0;i<400;i++,d=add(d,-1)){const[a,b]=workoutStats(d);if(!b)continue;if(a==b)n++;else if(d<T())break}return n}
function monthStat(y,m){
  const n=dim(y,m),td=T();let dn=0,pl=0,ms=0;
  for(let i=1;i<=n;i++){const d=ymd(new Date(y,m,i)),r=workoutStats(d);pl+=r[1];if(d<=td)dn+=r[0];if(d<td)ms+=r[1]-r[0]}
  return{dn,pl,ms,end:ymd(new Date(y,m,n))<td};
}
function goalMet(){const g=S.mGoal;if(!g)return false;const t=new Date();return monthStat(t.getFullYear(),t.getMonth()).dn>=g}
const getArr=k=>k=='d'?S.daily:k=='wd'?S.wdaily:k[0]=='w'?S.wplan[+k.slice(1)]:S.plan[+k];
const arrTxt=k=>(getArr(k)||[]).map(t=>t.t).join('\n');
const dirty=()=>Object.keys(DR).some(k=>DR[k]!==arrTxt(k));
const draft=k=>k in DR?DR[k]:arrTxt(k);
const CK=['d','0','1','2','3','4','5','6'],CL=['Все дни',...DN];
function garland(){return'<div class="garland">'+'<i></i>'.repeat(9)+'</div>'}
function buddyPanel(){
  return`<div class="grp"><div style="padding:16px 16px 6px;display:flex;gap:14px;align-items:center"><div class="b-av" style="width:64px;height:64px;padding:4px">${buddyAv()}</div><div style="min-width:0"><b style="font-size:18px">${esc(S.buddyName)}</b><br><small>${CHN[S.buddy]}</small></div></div><div style="padding:6px 16px 12px"><label style="margin-bottom:6px">Имя помощника</label><input id="buddyName" type="text" maxlength="24" value="${esc(S.buddyName)}" placeholder="Помощник"><button class="b" data-a="saveBuddyName" style="width:100%;margin-top:10px;padding:8px">Сохранить имя</button></div></div>
<div class="grp">${RW(ICO.bell,'Уведомления помощника',swt(!S.buddyOff),'bdy')}</div>`;
}
function cyclePanel(){
  const wk=k=>k=='d'?'wd':'w'+k,day=ck=='d'?'всех днях':'выбранном дне';
  return`<div class="chips">${CK.map((k,i)=>{const n=(getArr(k)||[]).length+(getArr(wk(k))||[]).length;return`<div class="${ck==k?'on':''}" data-a="pc" data-k="${k}">${CL[i]}${n?' '+n:''}</div>`}).join('')}</div>
<div class="c"><div class="row sp"><h3 style="margin:0">Задачи</h3><small>${ck=='d'?'все дни':DF[+ck]}</small></div><textarea data-w="${ck}" rows="5" >${esc(draft(ck))}</textarea></div>
<div class="c"><div class="row sp"><h3 style="margin:0">Тренировки</h3>${svg(FL,22)}</div><textarea data-w="${wk(ck)}" rows="4" >${esc(draft(wk(ck)))}</textarea></div>
<button class="b${dirty()?'':' gh'}" id="psv" data-a="psv" style="width:100%;margin-bottom:12px">Сохранить</button>`;
}
function goalsPanel(){
  const gl=S.goals;
  return`<button class="b" data-a="ga" style="width:100%;margin-bottom:12px">Новая цель</button>${gl.length?`<div class="tg2">${gl.map(x=>{const left=x.until?Math.ceil((pd(x.until)-pd(T()))/864e5):null;return`<div class="tl" data-a="ge" data-i="${x.id}"><div class="row sp" style="align-items:flex-start;gap:8px"><b style="font-size:18px;margin:0;${x.done?'text-decoration:line-through;color:var(--mu)':''}">${esc(x.t)}</b><div class="ck ${x.done?'on':''}" data-a="gd" data-i="${x.id}" role="checkbox" aria-checked="${x.done}">${x.done?'✓':''}</div></div><small style="display:block;margin-top:8px">${x.done?'выполнено':left==null?'без срока':left>=0?'осталось '+left+' дн.':'срок прошёл'}${x.until?' · '+x.until.split('-').reverse().join('.'):''}</small></div>`}).join('')}</div>`:'<p class="mu">Целей пока нет</p>'}`;
}
function profile(){
  const g=S.g;
  let b='';
  if(ps==0)b=framePanel()+`<div class="tg2"><div class="tl" data-a="gs" data-k="b"><b>${g.b}%</b><small>Цель недели</small></div><div class="tl" data-a="gs" data-k="m"><b>${dfm(S.goal)}</b><small>Цель накоплений</small></div><div class="tl" data-a="gs" data-k="s"><b>${g.s} дн.</b><small>Цель серии</small></div><div class="tl" data-a="ps" data-p="3"><b>${S.goals.length}</b><small>Личные цели</small></div></div>`;
  else if(ps==1)b=buddyPanel();else if(ps==2)b=cyclePanel();else b=goalsPanel();
  return`<div class="prof-head"><button class="ib" data-a="ava" aria-label="Фото профиля">${portrait(84)}</button><div class="prof-name"><h1>Профиль</h1></div><button class="b gh sm" data-a="go" data-n="0">Готово</button></div>
<div class="buddy-card" data-a="ps" data-p="1"><div class="b-av">${buddyAv()}</div><div class="b-info"><b>${esc(S.buddyName)}</b><small>Ваш персональный помощник</small></div><div class="b-chev">›</div></div>
<div class="seg">${['Главное','Помощник','Цикл','Год'].map((x,i)=>`<div class="${ps==i?'on':''}" data-a="ps" data-p="${i}">${x}</div>`).join('')}</div>${b}`;
}

const swt=x=>`<i class="sw ${x?'on':''}"></i>`,chv=v=>`<span class="v">${v}</span><span class="v">›</span>`;
const RW=(i,l,v,a,x,c)=>`<div class="rw ${c||''}" data-a="${a}" ${x||''}>${svg(i,22)}<span class="l">${l}</span>${v}</div>`;
ICO.gem='<path d="M6.5 3h11l4.5 6L12 21 2 9z"/><path d="M2 9h20"/>';
function settings(){
  const rt=S.rates,th=S.theme,sw=swt,ch=chv,R=RW;
  const rr=(k,n)=>k=='UZS'?R(ICO.rub,'1 ₽ в сумах',ch(rt.UZS?NF.format(Math.round(1/rt.UZS*100)/100)+' сум':'не задан'),'rt','data-k="UZS"'):R(ICO.rub,'1 '+n,ch(rt[k]?rub(rt[k]):'не задан'),'rt','data-k="'+k+'"');
  const pv=(k,n,bg)=>`<div class="${th==k?'on':''}" data-a="thm" data-k="${k}"><div class="pv" style="background:${bg}"><i class="nt"></i><i class="b1"></i><i class="b2"></i><i class="b3"></i><u>✓</u></div>${n}</div>`;
  return`<div class="row sp"><h1>Настройки</h1><button class="b gh" data-a="go" data-n="0">Готово</button></div>
<div class="sh2">Внешний вид</div><div class="grp"><div class="thp">${pv('system','Система','linear-gradient(90deg,#f2f2f7 50%,#161616 50%)')}${pv('light','Светлая','#f2f2f7')}${pv('dark','Тёмная','#161616')}</div></div>
<div class="sh2">Помощник</div><div class="grp">${R(ICO.bell,'Уведомления помощника',sw(!S.buddyOff),'bdy')}</div>
<div class="sh2">Цели</div><div class="grp">${R(ICO.goal,'Цель недели',ch(S.g.b+'%'),'gs','data-k="b"')}${R(ICO.fl,'Цель серии',ch(S.g.s+' дн.'),'gs','data-k="s"')}</div>
<div class="sh2">Напоминания</div><div class="grp">${R(ICO.bell,'Копия данных по субботам',sw(!S.remOff),'rmt')}</div>
<div class="sh2">Валюта</div><div class="grp">${R(ICO.rub,'Основная валюта',ch(CURN[dcur()]),'dcu')}${R(ICO.ref,'Сбросить валюты панелей',ch(Object.keys(S.pc).length?Object.keys(S.pc).length+' шт.':''),'pcres')}</div>
<div class="sh2">Курсы валют</div><div class="grp">${rr('USD','доллар ($)')}${rr('EUR','евро (€)')}${rr('UZS')}${R(ICO.ref,'Автообновление курса',sw(!S.autoOff),'art')}${R(ICO.ref,'Обновить сейчас',ch(''),'rnow')}</div>
<small style="display:block;margin:0 4px 8px;opacity:.7">${S.ratesAt?'Обновлено '+new Date(S.ratesAt).toLocaleString('ru-RU',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'})+(S.ratesDate?' · курс на '+S.ratesDate.slice(0,10).split('-').reverse().join('.'):''):'Курс задан вручную'}</small>
<div class="sh2">Данные</div><div class="grp">${R(ICO.up,'Экспорт',ch(''),'exp')}${R(ICO.dn,'Импорт',ch(''),'imp')}</div>
${typeof dmSettingsRows=='function'?dmSettingsRows():''}
<div class="sh2">Сброс</div><div class="grp">${R(ICO.tr,'Сбросить всё','','rall','','dg')}</div>
<div class="sh2">О приложении</div><div class="grp">${R(ICO.inf,'Версия',`<span class="v">${VER} · ${VER_DATE}</span>`,'nop')}</div>`;
}

// Preserve focus, scroll position and animations when only data changes.
function syncContent(parent,source){
  const children=[...source.childNodes];
  for(const [index,next] of children.entries()){
    const current=parent.childNodes[index];
    if(!current){parent.append(next);continue}
    if(current.isEqualNode(next))continue;
    if(current.nodeName!==next.nodeName||current.nodeType!==1||
       current.dataset.a!==next.dataset.a||current.dataset.w!==next.dataset.w){
      current.replaceWith(next);
      continue;
    }
    const track=current.matches('.seg,.chips,.strip,.thp');
    for(const attr of [...current.attributes]){
      if(attr.name==='style'&&track||attr.name==='open'&&current.matches('details'))continue;
      if(!next.hasAttribute(attr.name))current.removeAttribute(attr.name);
    }
    for(const {name,value} of next.attributes){
      if(current.getAttribute(name)!==value)current.setAttribute(name,value);
    }
    if(current.matches('input,textarea')&&current!==document.activeElement&&current.value!==next.value)current.value=next.value;
    syncContent(current,next);
  }
  while(parent.childNodes.length>children.length)parent.lastChild.remove();
}
function render(write=true){
  applyTheme();
  const priorRecord=S.rb;
  const featured=mainSeries();
  if(!DARK&&featured&&cur(featured)>(S.rb?.d||0))S.rb={d:cur(featured),i:tierIdx(cur(featured)),n:featured.n};
  const v=$('#v'),changed=lastTab!==tab;
  const html=(DARK?dmViews:[home,plan,body,money,streaks,settings,profile])[tab]();
  if(changed){
    lastTab=tab;
    v.innerHTML=html;
    v.scrollTop=0;
    if(!NB.rm)v.animate([{transform:'translateY(5px)',opacity:.85},{transform:'none',opacity:1}],{duration:185,easing:'ease-out'});
  }else{
    const template=document.createElement('template');
    template.innerHTML=html;
    syncContent(v,template.content);
  }
  if(dir&&!NB.rm){
    const strip=v.querySelector('.strip');
    if(strip){strip.getAnimations().filter(a=>a.id==='week').forEach(a=>a.cancel());strip.animate([{transform:'translateX('+dir*18+'px)',opacity:.78},{transform:'none',opacity:1}],{id:'week',duration:215,easing:'ease-out'})}
  }
  dir=0;
  renderNav();
  positionSelectors();
  if(write||priorRecord!==S.rb)save();
}
function softRender(){if(Date.now()-LT<700){clearTimeout(softRender.h);softRender.h=setTimeout(softRender,750);return}if(tab!=6&&!modalOpen())render()}

const A={};
A.go=d=>{
  if(tab==6&&+d.n!=6&&dirty()){AFTER=+d.n;modal(`<h3>сохранить изменения?</h3><small>В цикле есть несохранённые изменения.</small><div class="row" style="margin-top:12px;flex-wrap:wrap"><button class="b" data-a="psv2">Сохранить</button><button class="b gh" data-a="psd">Не сохранять</button><button class="b gh" data-a="close">Остаться</button></div>`);return}
  if(+d.n===tab&&!modalOpen())return;
  if(+d.n===2)trainingTab='overview';tab=+d.n;close();render(false);$('#v').scrollTop=0;
};
A.sel=d=>{dir=0;sel=d.d;render(false)};
A.wk=d=>{dir=+d.n>0?1:-1;sel=add(sel,+d.n);render(false)};
A.close=()=>close();
A.ok=()=>{if(!F)return;const v={};F.f.forEach(x=>v[x.k]=$('#f_'+x.k).value);const r=F.ok(v);if(typeof r=='string')$('#er').textContent=r;else{close();render()}};
A.fdel=()=>{
  if(!F)return;
  if(!F.arm){F.arm=Date.now();$('#er').textContent='Удалить запись?';const b=document.querySelector('[data-a=fdel]');b.textContent='Подтвердить';b.disabled=true;setTimeout(()=>{if(b.isConnected)b.disabled=false},500);return}
  if(Date.now()-F.arm<500)return;
  const r=F.del();if(typeof r=='string')$('#er').textContent=r;else{close();render()}
};
A.tt=()=>{S.hideT=!S.hideT;render()};
A.ct=()=>{calOpen=!calOpen;render(false)};
A.msel=d=>{sel=d.d;calOpen=false;render(false)};
A.mn=d=>{const x=pd(sel),m=x.getMonth()+ +d.n,n=dim(x.getFullYear(),m);sel=ymd(new Date(x.getFullYear(),m,Math.min(x.getDate(),n)));render(false)};
A.ta=()=>form('Новая задача на день',[{k:'t',l:'Название'},{k:'d',t:'date',l:'Только на дату',v:sel}],v=>{if(!v.t.trim())return'Введите название';if(!v.d)return'Укажите дату';if(tab===0)S.hideT=false;(S.once[v.d]=S.once[v.d]||[]).push({id:uid(),t:v.t.trim()})});
A.bodyState=d=>{const v=bodyState(sel),k=d.k,old=+v[k]||0,max=k=='sleep'?10:5;v[k]=old>=max?0:old+1;S.body[sel]=v;render()};
A.bodySession=()=>{const v=bodyState(sel);v.session=true;S.body[sel]=v;const a=S.once[sel]=S.once[sel]||[];if(a.some(x=>x.t=='15 минут движения'))return toast('15 минут движения уже есть в плане');a.unshift({id:uid(),t:'15 минут движения',w:1});render();toast('Тренировка добавлена в план')};
A.bodyDetail=()=>form('Тренировка',[{k:'t',l:'Что сделаете',v:'Прогулка 30 минут'}],v=>{if(!v.t.trim())return'Введите активность';const a=S.once[sel]=S.once[sel]||[];a.unshift({id:uid(),t:v.t.trim(),w:1});const b=bodyState(sel);b.session=true;S.body[sel]=b;toast('Тренировка добавлена в план')});
A.coachPlan=()=>{tab=1;sel=T();render();toast('Помощник открыл план на сегодня')};
A.coachBody=()=>{sel=T();const a=S.once[sel]=S.once[sel]||[];if(!a.some(x=>x.t=='15 минут движения'))a.unshift({id:uid(),t:'15 минут движения',w:1});const b=bodyState(sel);b.session=true;S.body[sel]=b;tab=2;render();toast('Добавил 15 минут движения')};
A.coachReview=()=>{const [d,t]=dayS(T()),c=coach();modal(`<h3>${esc(S.buddyName)} · обзор</h3><div class="c" style="padding:14px;margin-top:12px"><b>${esc(c.title)}</b><br><small>${esc(c.text)}</small></div><div class="g2"><div class="c"><div class="big">${d}/${t}</div><small>задач сегодня</small></div><div class="c"><div class="big">${wkPct(T())}%</div><small>неделя</small></div></div><div class="row"><button class="b" style="flex:1" data-a="coachPlan">К плану</button><button class="b gh" data-a="close">Закрыть</button></div>`) };
A.te=d=>{const w=wd(sel),t=S.plan[w].find(x=>x.id==d.i);if(!t)return;form('Задача цикла',[{k:'t',l:'Название',v:t.t},{k:'w',l:'Перенести на день',v:w,o:DF.map((x,i)=>[i,x])}],v=>{if(!v.t.trim())return'Введите название';freezeCycle();t.t=v.t.trim();if(+v.w!=w){S.plan[w]=S.plan[w].filter(x=>x!=t);S.plan[+v.w].push(t)}},1);F.del=()=>{freezeCycle();S.plan[w]=S.plan[w].filter(x=>x!=t)}};
A.te2=d=>{const arr=S.once[sel]||[],t=arr.find(x=>x.id==d.i);if(!t)return;form('Задача дня',[{k:'t',l:'Название',v:t.t},{k:'d',t:'date',l:'Дата',v:sel}],v=>{if(!v.t.trim())return'Введите название';if(!v.d)return'Укажите дату';t.t=v.t.trim();if(v.d!=sel){if(S.done[sel]?.includes(t.id)){if(v.d>T())return 'Сначала сними отметку выполнения';S.done[sel]=S.done[sel].filter(id=>id!==t.id);const ids=S.done[v.d]??=[];if(!ids.includes(t.id))ids.push(t.id)}S.once[sel]=arr.filter(x=>x!=t);(S.once[v.d]=S.once[v.d]||[]).push(t)}},1);F.del=()=>{S.once[sel]=(S.once[sel]||[]).filter(x=>x!=t)}};
A.mv=d=>{const a=S.plan[wd(sel)],i=+d.i,j=i+ +d.n;if(j<0||j>=a.length)return;[a[i],a[j]]=[a[j],a[i]];render()};
A.per=d=>{per=d.p;HL=60;render(false)};
A.hmore=()=>{HL+=60;render(false)};
A.hm=()=>{S.hideMoney=!S.hideMoney;render()};
A.bud=()=>{const u=pcc('hero');form('Лимит расходов',[{k:'v',t:'number',l:'Лимит на месяц',v:S.budget?+(S.budget/rate(u)).toFixed(2):''},{k:'u',l:'Валюта',o:CUR,v:u}],v=>{const n=num(v.v);if(!(n>0))return'Введите сумму больше нуля';if(!cuOK(v.u))return NORATE;S.budget=toR(n,v.u)})};
A.qsp=()=>{const o=S.cards.filter(c=>bal(c.id)>0).map(c=>[c.id,c.n+' · '+cfm(c.id)]);if(!o.length)return toast('Нет карты с доступным остатком');form('Быстрый расход',[{k:'date',t:'date',l:'Дата операции',v:sel},{k:'c',l:'Счёт',o,v:o[0][0]},{k:'a',t:'number',l:'Сумма'},{k:'u',l:'Валюта',o:CUR,v:dcur()},{k:'n',l:'Категория',o:[['Продукты','Продукты'],['Транспорт','Транспорт'],['Кафе','Кафе'],['Подписки','Подписки'],['Другое','Другое']],v:'Другое'}],v=>{if(!isDay(v.date))return 'Укажи дату';const a0=num(v.a);if(!(a0>0))return'Введите сумму';if(!cuOK(v.u))return NORATE;const a=toR(a0,v.u);if(a>bal(v.c)+1e-6)return'Недостаточно средств';S.tx.push({id:uid(),k:'out',a,ca:a0,cc:v.u,c:v.c,date:v.date,n:v.n});setTimeout(chkBudget,400)})};
A.inc=()=>form('Пополнение',[{k:'date',t:'date',l:'Дата операции',v:sel},{k:'a',t:'number',l:'Сумма'},{k:'u',l:'Валюта',o:CUR,v:dcur()},{k:'n',l:'Описание',v:'Поступление'}],v=>{if(!isDay(v.date))return 'Укажи дату';const a0=num(v.a);if(!(a0>0))return'Введите сумму больше нуля';if(!cuOK(v.u))return NORATE;const a=Math.round(toR(a0,v.u)*100)/100;if(!a)return 'Сумма меньше копейки';const was=bal('sav')<S.goal;S.tx.push({id:uid(),k:'in',a,ca:a0,cc:v.u,date:v.date,n:v.n,al:alloc(a,S.cards)});if(was&&bal('sav')>=S.goal)setTimeout(()=>{toast('Цель накоплений достигнута');say('goal','Цель накоплений достигнута','Накопления выше цели. Пора поставить новую.','happy',{ev:1});const m=$('#v');m.classList.remove('pulse');void m.offsetWidth;m.classList.add('pulse')},300)});
A.trf=()=>{if(S.cards.length<2)return toast('Для перевода нужно минимум две карты');const o=S.cards.map(c=>[c.id,c.n+' · '+cfm(c.id)]);form('Перевод между картами',[{k:'date',t:'date',l:'Дата операции',v:sel},{k:'f',l:'Откуда',o,v:o[0][0]},{k:'t',l:'Куда',o,v:o[1][0]},{k:'a',t:'number',l:'Сумма'},{k:'u',l:'Валюта',o:CUR,v:dcur()}],v=>{if(!isDay(v.date))return 'Укажи дату';const a0=num(v.a);if(v.f==v.t)return'Выберите разные карты';if(!(a0>0))return'Введите сумму';if(!cuOK(v.u))return NORATE;const a=toR(a0,v.u);if(a>bal(v.f)+1e-6)return'Недостаточно средств на карте';S.tx.push({id:uid(),k:'tr',a,c:v.f,to:v.t,date:v.date,n:'Перевод'})})};
function openCard(id){
  const c=S.cards.find(x=>x.id==id);if(!c)return;
  const b=bal(id),h=S.tx.filter(t=>t.k=='in'?t.al[id]:t.c==id||t.to==id).sort((a,b)=>a.date<b.date?1:a.date>b.date?-1:0);
  const cc=ccur(id);modal(`<h3>${esc(c.n)} · ${c.p}%</h3><div class="big">${cfm(id)}</div>${cc!='RUB'?`<small>≈ ${rub(b)}</small>`:''}${id=='sav'?`<div style="margin-top:6px"><small>Цель ${cv(S.goal,cc)} · ${Math.round(b/S.goal*100)}%</small>${prog(b/S.goal*100)}</div>`:''}<div class="row" style="margin:12px 0;flex-wrap:wrap"><button class="b" data-a="sp" data-i="${id}">Списать</button><button class="b gh" data-a="ec" data-i="${id}">Править</button>${id=='sav'?'<button class="b gh" data-a="gl">Цель</button>':`<button class="b red" data-a="dc" data-i="${id}">Удалить</button>`}</div>${h.map(t=>{const a=t.k=='in'?t.al[id]:t.a,s=t.k=='in'||t.to==id?'+':'−';return`<div class="t" data-a="tx" data-i="${t.id}"><div class="tt">${esc(t.n||'Операция')}<br><small>${t.date}</small></div><b>${s}${t.k=='out'&&t.cc==cc&&t.ca?fm(t.ca,cc):cv(a,cc)}</b></div>`}).join('')||'<p class="mu">Операций нет</p>'}`);
}
A.oc=d=>openCard(d.i);
function editTx(id){
  const t=S.tx.find(x=>x.id==id);if(!t)return;
  form('Операция '+dfm(t.a),[{k:'n',l:'Описание',v:t.n||''}],v=>{t.n=v.n},1);
  F.del=()=>{if(t.k==='tr'&&(!S.cards.some(c=>c.id===t.c)||!S.cards.some(c=>c.id===t.to)))return 'Перевод связан с закрытым счётом';const i=S.tx.indexOf(t);S.tx.splice(i,1);if(!negOK()){S.tx.splice(i,0,t);return'Нельзя удалить: баланс карты станет отрицательным'}};
}
A.tx=d=>editTx(d.i);
A.sp=d=>{const cu=ccur(d.i);form('Списание',[{k:'date',t:'date',l:'Дата операции',v:sel},{k:'a',t:'number',l:'Сумма'},{k:'u',l:'Валюта',o:CUR,v:cu},{k:'n',l:'Описание покупки'}],v=>{if(!isDay(v.date))return 'Укажи дату';const a0=num(v.a);if(!(a0>0))return'Введите сумму';if(!cuOK(v.u))return NORATE;const a=toR(a0,v.u);if(a>bal(d.i)+1e-6)return'Недостаточно средств: на карте '+cfm(d.i);S.tx.push({id:uid(),k:'out',a,ca:a0,cc:v.u,c:d.i,date:v.date,n:v.n||'Списание'});setTimeout(chkBudget,400)})};
A.nc=()=>{if(free()<=0)return toast('Свободных процентов нет -- уменьшите другую карту');form('Новая карта',[{k:'n',l:'Название'},{k:'p',t:'number',l:'Процент (доступно '+free()+'%)'}],v=>{const p=num(v.p);if(!v.n.trim())return'Введите название';if(!(p>0)||p>free())return'Процент должен быть от 1 до '+free();S.cards.push({id:uid(),n:v.n.trim(),p})})};
A.ec=d=>{const c=S.cards.find(x=>x.id==d.i);if(!c)return;form('Карта',[{k:'n',l:'Название',v:c.n},{k:'p',t:'number',l:'Процент (максимум '+free(c.id)+'%)',v:c.p},{k:'cu',l:'Валюта карты',o:[['','По умолчанию ('+csym(dcur())+')'],...CUR],v:c.cur||''}],v=>{const p=num(v.p);if(!v.n.trim())return'Введите название';if(!(p>=0)||p>free(c.id))return'Допустимо от 0 до '+free(c.id)+'%';if(v.cu&&!cuOK(v.cu))return NORATE;const ch=(c.cur||'')!=v.cu;c.n=v.n.trim();c.p=p;if(v.cu)c.cur=v.cu;else delete c.cur;if(ch)toast('Баланс пересчитан по курсу')})};
A.dc=d=>{const c=S.cards.find(x=>x.id==d.i);if(!c)return;const b=bal(c.id),o=S.cards.filter(x=>x.id!=c.id).map(x=>[x.id,x.n]);form('Удалить «'+esc(c.n)+'»? Баланс '+cv(b,ccur(c.id)),[{k:'t',l:'Перенести остаток на',o,v:'sav'}],v=>{if(b>0)S.tx.push({id:uid(),k:'tr',a:b,c:c.id,to:v.t,date:T(),n:'Перенос при удалении'});S.cards=S.cards.filter(x=>x!=c)})};
A.gl=()=>{const u=pcc('goal');form('Цель накоплений',[{k:'g',t:'number',l:'Цель',v:+(S.goal/rate(u)).toFixed(2)},{k:'u',l:'Валюта',o:CUR,v:u}],v=>{const g=num(v.g);if(!(g>0))return'Введите сумму';if(!cuOK(v.u))return NORATE;S.goal=toR(g,v.u)})};
A.sa=()=>form('Новый стрик',[{k:'n',l:'Название'},{k:'x',l:'Описание'},{k:'s',t:'date',l:'Дата начала',v:T()}],v=>{if(!v.n.trim())return'Введите название';S.st.push({fr:{},id:uid(),n:v.n.trim(),desc:v.x,s:v.s||T(),ch:{}})});
A.se=d=>{const s=S.st.find(x=>x.id==d.i);if(!s)return;form('Стрик',[{k:'n',l:'Название',v:s.n},{k:'x',l:'Описание',v:s.desc},{k:'s',t:'date',l:'Дата начала',v:s.s}],v=>{if(!v.n.trim())return'Введите название';if(v.s&&Object.keys({...s.ch,...s.fr}).some(k=>k<v.s))return 'Начало не может быть позже первой отметки';s.n=v.n.trim();s.desc=v.x;s.s=v.s||s.s},1);F.del=()=>{S.st=S.st.filter(x=>x!=s);if(S.mainSt==s.id)S.mainSt=''}};

A.ex=(d,el,event)=>{event.preventDefault();S.ex[d.i]=!S.ex[d.i];render()};
A.prof=()=>{tab=6;ps=0;render(false);$('#v').scrollTop=0};
A.set=()=>{tab=5;render(false);$('#v').scrollTop=0};
A.ps=d=>{document.querySelectorAll('textarea[data-w]').forEach(t=>{DR[t.dataset.w]=t.value});ps=+d.p;render(false)};
A.pc=d=>{
  document.querySelectorAll('textarea[data-w]').forEach(t=>{DR[t.dataset.w]=t.value});
  ck=d.k;
  render();
};
A.cycleEdit=()=>{tab=6;ps=2;render(false);$('#v').scrollTop=0};
const sync=(arr,txt)=>{
  const old=arr.slice(),used=new Set();
  return txt.split('\n').map(t=>t.trim()).filter(Boolean).map(t=>{
    const same=old.find(o=>!used.has(o.id)&&o.t===t);
    if(same)used.add(same.id);
    return {id:same?.id||uid(),t};
  });
};
function doSave(after){
  document.querySelectorAll('textarea[data-w]').forEach(t=>{DR[t.dataset.w]=t.value});
  let removed=0;const plan=[];
  Object.keys(DR).forEach(k=>{const old=getArr(k)||[],nw=sync(old,DR[k]);removed+=old.filter(o=>!nw.some(q=>q.id==o.id)).length;plan.push([k,nw])});
  const apply=()=>{if(plan.length)freezeCycle();plan.forEach(([k,nw])=>{if(k=='d')S.daily=nw;else if(k=='wd')S.wdaily=nw.map(t=>({...t,w:1}));else if(k[0]=='w')S.wplan[+k.slice(1)]=nw.map(t=>({...t,w:1}));else S.plan[+k]=nw});DR={};if(after!=null)tab=after;close();render();if(flush())toast('План сохранён')};
  if(removed>0){PEND=apply;modal(`<h3>удалить задачи?</h3><small>Из цикла будет удалено задач: ${removed}. Прошлые дни сохранятся. Новые строки начнут свои серии.</small><div class="row" style="margin-top:12px"><button class="b red" data-a="psy">Удалить и сохранить</button><button class="b gh" data-a="close">Отмена</button></div>`)}else apply();
}
A.psv=()=>doSave(null);A.psv2=()=>doSave(AFTER);
A.psy=()=>{const f=PEND;PEND=null;f&&f()};
A.psd=()=>{DR={};close();tab=AFTER==null?0:AFTER;AFTER=null;render()};
A.gs=d=>{
  if(d.k=='m')return A.gl();
  const b=d.k=='b';
  form(b?'Цель недели':'Цель серии',[{k:'v',t:'number',count:[1,b?100:Number.MAX_SAFE_INTEGER,1,1],l:b?'Процент выполнения плана (1–100)':'Дней подряд',v:b?S.g.b:S.g.s}],v=>{const n=Math.round(num(v.v));if(!(n>=1)||(b&&n>100))return b?'Введите число от 1 до 100':'Введите число от 1';b?S.g.b=n:S.g.s=n});
};
A.ga=()=>form('Новая цель',[{k:'t',l:'Название'},{k:'u',t:'date',l:'Срок',v:T().slice(0,4)+'-12-31'}],v=>{if(!v.t.trim())return'Введите название';if(!v.u)return'Укажите срок';S.goals.push({id:uid(),t:v.t.trim(),until:v.u,done:false})});
A.ge=d=>{const x=S.goals.find(q=>q.id==d.i);if(!x)return;form('Цель',[{k:'t',l:'Название',v:x.t},{k:'u',t:'date',l:'Срок',v:x.until}],v=>{if(!v.t.trim())return'Введите название';if(!v.u)return'Укажите срок';x.t=v.t.trim();x.until=v.u},1);F.del=()=>{S.goals=S.goals.filter(q=>q!=x)}};
A.gd=d=>{const x=S.goals.find(q=>q.id==d.i);if(x){x.done=!x.done;render()}};
function avModal(){modal(`<h3>аватарка</h3><div style="display:flex;justify-content:center;margin:12px 0"><div class="av" style="width:96px;height:96px">${avHTML(96,44)}</div></div><label class="b" style="display:block;text-align:center;color:var(--invt);font-size:15px;margin:0">Выбрать фото<input type="file" id="avf" accept="image/*" hidden></label><div class="row" style="margin-top:10px">${S.avatar?'<button class="b gh" data-a="avx" style="flex:1">Убрать</button>':''}<button class="b gh" data-a="close" style="flex:1">Закрыть</button></div>`)}
A.ava=avModal;
A.avx=()=>{delete S.avatar;close();render()};

A.saveBuddyName=()=>{const v=$('#buddyName').value.trim().slice(0,24);S.buddyName=v||'Помощник';toast('Имя сохранено');render()};


function applyTheme(){
  const m=S.theme||'dark',d=m=='system'?(mqD.matches?'dark':'light'):m,r=document.documentElement;
  if(r.dataset.theme!=d){r.dataset.theme=d;const t=document.querySelector('meta[name=theme-color]');if(t)t.content=d=='dark'?'#000000':'#f2f2f7'}
  const md=DARK?'dm':'rd';if(r.dataset.mode!=md)r.dataset.mode=md;
  if(r.dataset.skin!=S.season)r.dataset.skin=S.season;if(r.dataset.nav!=S.navSet)r.dataset.nav=S.navSet;
}
const mqD=matchMedia('(prefers-color-scheme: dark)');
function themeSwitch(fn){const h=document.documentElement;h.classList.add('nt');fn();void h.offsetHeight;requestAnimationFrame(()=>requestAnimationFrame(()=>setTimeout(()=>h.classList.remove('nt'),80)))}
if(mqD.addEventListener)mqD.addEventListener('change',()=>{if(S.theme=='system')themeSwitch(applyTheme)});
A.thm=({k})=>{
  if(!['system','light','dark'].includes(k)||S.theme===k)return;
  S.theme=k;
  render();
};
A.rmt=()=>{S.remOff=!S.remOff;render()};
A.rt=d=>{const u=d.k=='UZS';form('Курс',[{k:'v',t:'number',l:u?'Сколько сум в 1 рубле':'Сколько рублей стоит 1 '+(d.k=='USD'?'доллар':'евро'),v:S.rates[d.k]?(u?Math.round(1/S.rates[d.k]*100)/100:S.rates[d.k]):''}],v=>{const n=num(v.v);if(!(n>0))return'Введите число больше нуля';S.rates[d.k]=u?1/n:n})};
A.art=()=>{S.autoOff=!S.autoOff;render();if(!S.autoOff)updRates(true)};
A.rnow=async()=>{toast('Обновляю курс…');const ok=await updRates(true);toast(ok?'Курс обновлён':'Не удалось обновить. Проверьте интернет.')};
A.nop=()=>{};
let RA=false;
A.bdy=()=>{S.buddyOff=!S.buddyOff;render();if(!S.buddyOff)toast('Помощник включён')};
A.rall=()=>{RA=false;modal(`<h3>${DARK?'Сбросить Dark Mode?':'Сбросить всё?'}</h3><small>${DARK?'Будут удалены только данные Dark Mode: период, задачи, цикл, тренировки, стрики, дневник и фото. Обычный RD не изменится.':'Будут удалены данные обычного режима: задачи, цикл, тренировки, деньги, стрики, фото и настройки. Данные Dark Mode не затрагиваются.'} Вернуть удалённое можно только из файла копии.</small><div class="row" style="margin:14px 0 8px"><button class="b gh" style="flex:1" data-a="expNow">Сначала сохранить файл</button></div><div class="err" id="er"></div><div class="row"><button class="b red" style="flex:1" id="rallb" data-a="rallok">Удалить всё</button><button class="b gh" style="flex:1" data-a="close">Отмена</button></div>`)};
A.rallok=()=>{if(!RA){RA=true;$('#er').textContent='Нажмите ещё раз, чтобы удалить всё без возможности вернуть.';$('#rallb').textContent='Точно удалить';return}
  RESETTING=true;clearTimeout(svT);try{(DARK?[DKEY,'rd2_dm_backup','rd2_dm_corrupt']:['rd2','rd2_backup','rd2_corrupt']).forEach(k=>localStorage.removeItem(k));if(!DARK)localStorage.setItem('rd2_nomig','1')}catch(e){}
  location.reload()};
A.wn=()=>modal(`<h3>Что нового · ${VER}</h3><div class="wnl"><b>RD 2.1.0</b><br>Обновлены переходы и сохранение истории. У обычного режима и Dark Mode теперь отдельные резервные копии.</div><div class="row" style="margin-top:14px"><button class="b gh" style="flex:1" data-a="wnClose">Закрыть</button></div>`);A.wnSet=()=>{close();tab=5;render();$('#v').scrollTop=0};A.wnClose=()=>{close();setTimeout(checkRemind,400)};

function buildExp(){return exportState()}
A.exp=()=>{EXP=buildExp();modal(`<h3>Экспорт</h3><p>Только ${DARK?'Dark Mode, включая дневник и фото':'обычный режим без Dark Mode'}.</p><small>Размер: ${Math.round(EXP.length/102.4)/10} КБ.</small><div class="row" style="margin:12px 0;flex-wrap:wrap"><button class="b" data-a="dl">Сохранить файл</button><button class="b gh" data-a="cp">Скопировать</button><button class="b gh" data-a="shr">Поделиться</button></div><div class="err" id="er"></div><button class="b gh" data-a="close" style="width:100%">Закрыть</button>`)};
A.expNow=()=>{EXP=buildExp();A.dl()};

A.shr=async()=>{try{if(navigator.share){await navigator.share({title:'RD -- данные',text:EXP});S.lastExp=T();save()}else $('#er').textContent='Поделиться недоступно. Используйте «Скопировать».'}catch(e){}};
A.dl=async()=>{const name=(DARK?'rd-dark-':'rd-backup-')+T()+'.json';try{const fl=new File([EXP],name,{type:'application/json'});if(navigator.canShare&&navigator.canShare({files:[fl]})){await navigator.share({files:[fl]});S.lastExp=T();save();toast('Копия сохранена');return}}catch(e){if(e&&e.name=='AbortError')return}const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([EXP],{type:'application/json'}));a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000);S.lastExp=T();save();toast('Файл сохранён')};
A.imp=()=>{impArm=false;modal(`<h3>импорт данных</h3><small>Заменится только ${DARK?'Dark Mode':'обычный режим'}. Для старой общей копии повтори импорт в другом режиме отдельно.</small><label class="b" style="display:block;text-align:center;margin:12px 0 6px">Выбрать файл<input type="file" id="impf" accept=".json,application/json,text/plain" hidden></label><small id="impi" style="display:block;min-height:18px"></small><textarea id="imp" rows="5" ></textarea><div class="err" id="er"></div><div class="row"><button class="b" data-a="impok">Импортировать</button><button class="b gh" data-a="close">Отмена</button></div>`)};


const RURLS=['https://www.cbr-xml-daily.ru/daily_json.js','https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/rub.min.json','https://latest.currency-api.pages.dev/v1/currencies/rub.json'];
function applyRates(d){
  let n=0;const v=d&&d.Valute,r=d&&d.rub;
  if(v)['USD','EUR','UZS'].forEach(k=>{const x=v[k];if(x&&x.Value>0&&x.Nominal>0){S.rates[k]=x.Value/x.Nominal;n++}});
  else if(r&&typeof r=='object')[['USD','usd'],['EUR','eur'],['UZS','uzs']].forEach(([k,l])=>{if(r[l]>0){S.rates[k]=1/r[l];n++}});
  if(!n)return false;S.ratesAt=Date.now();S.ratesDate=d.Date||d.date||'';save();return true;
}
async function updRates(force){
  const owner=S;
  if(navigator.onLine===false||S.autoOff&&force!==true)return false;
  if(force!==true&&S.ratesAt&&Date.now()-S.ratesAt<6*36e5)return false;
  for(const u of RURLS){try{const r=await fetch(u,{cache:'no-store'});if(!r.ok)continue;const data=await r.json();if(S!==owner)return false;if(applyRates(data)){softRender();return true}}catch(e){}}
  return false;
}

function checkRemind(){
  if(S.remOff||modalOpen()||document.activeElement?.matches('input,textarea,select'))return;
  const w=wd(T());if(w!=5&&w!=6)return;
  const key=mon(T());if(S.rem==key)return;
  if(S.lastExp&&S.lastExp>=add(key,5))return;
  S.rem=key;save();
  modal(`<div class="row" style="gap:12px;margin-bottom:10px"><div class="b-av" style="width:46px;height:46px;padding:4px">${buddyAv()}</div><h3 style="margin:0">${w==5?'Суббота: время для копии':'Копия за неделю не сохранена'}</h3></div><small>Сохраните данные файлом, чтобы ничего не потерять.</small><div class="row" style="margin-top:14px"><button class="b" style="flex:1" data-a="expNow">Сохранить файл</button><button class="b gh" style="flex:1" data-a="close">Позже</button></div>`);
}
let buddyTimer=0,BACT=null;const BCAP=2;
function bQuiet(){const a=document.activeElement;return modalOpen()||!!(a&&/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName))||(tab==6&&ps==2&&dirty())}
function paintBuddy(title,text,mood,act){
  const el=$('#buddy'),c=mood=='sad'?'#ff6b6b':mood=='neutral'?'#ff9f0a':'var(--tx)';BACT=act||null;
  el.innerHTML=`<div class="avatar" style="border:1px solid ${c};box-shadow:0 0 12px ${c}33">${buddyAv()}</div><div class="txt"><b>${esc(S.buddyName)}</b><span><strong style="color:var(--tx)">${esc(title)}</strong> ${esc(text)}</span>${act?`<button class="b sm" data-a="buddyAct" style="margin-top:8px">${esc(act.l)}</button>`:''}</div><div class="x">×</div>`;
  el.classList.add('on');clearTimeout(buddyTimer);buddyTimer=setTimeout(()=>el.classList.remove('on'),act?10000:7000);
}
function say(key,title,text,mood,o){
  o=o||{};if(S.buddyOff||bQuiet()||!$('#buddy'))return false;
  const d=T(),kk=key+':'+d;if(S.bk[kk])return false;
  if(S.bn.d!=d)S.bn={d,n:0};if(!o.ev&&S.bn.n>=BCAP)return false;
  Object.keys(S.bk).forEach(k=>{if(!k.endsWith(':'+d))delete S.bk[k]});
  S.bk[kk]=1;if(!o.ev)S.bn.n++;save();if(o.ev&&!o.act&&['first','half','all'].includes(key))toast(title);else paintBuddy(title,text,mood,o.act);return true;
}
A.buddyAct=()=>{const a=BACT;BACT=null;$('#buddy').classList.remove('on');if(a&&a.fn)a.fn()};
A.closeBuddy=()=>{$('#buddy').classList.remove('on')};
function chkBudget(){if(!S.budget)return;const m=T().slice(0,7),sp=sumK('out',d=>d.slice(0,7)==m);
  if(sp>=S.budget)say('bud1','Лимит расходов превышен','Потрачено '+pfm('hero',sp)+' при лимите '+pfm('hero',S.budget)+'.','sad',{ev:1});
  else if(sp>=S.budget*.9)say('bud9','Лимит почти исчерпан','Потрачено '+Math.round(sp/S.budget*100)+'% месячного лимита.','neutral',{ev:1})}
function checkBuddy(){
  if(S.buddyOff||bQuiet())return;
  const now=new Date(),h=now.getHours(),today=T(),[dn,tot]=dayS(today),w=workouts(today),dd=S.done[today]||[],left=goalMet()?[]:w.filter(t=>!dd.includes(t.id));
  const goStreaks=()=>{tab=4;sel=today;render()},goBody=()=>{tab=2;sel=today;render()};
  const c=[];
  if(h<18){
    if(tot)c.push(()=>say('open','План на сегодня','Задач: '+tot+(w.length?'. Тренировка: '+w.slice(0,2).map(t=>t.t).join(', '):'')+'.','neutral'));
  }else{
    if(left.length)c.push(()=>say('wk','Тренировка не отмечена','«'+left[0].t+'» из цикла ещё не отмечена. Успеешь сегодня?','sad',{act:{l:'Открыть',fn:goBody}}));
    S.st.filter(s=>cur(s)>=3&&!has(s,today)).slice(0,1).forEach(s=>c.push(()=>say('sk','Серия под угрозой','«'+s.n+'»: '+cur(s)+' дн. Отметь сегодня, чтобы не потерять её.','sad',{act:{l:'К стрикам',fn:goStreaks}})));
    if(tot){const p=dn/tot*100;c.push(()=>p<50?say('eve','Ещё не вечер!','Сделано '+Math.round(p)+'%. Время ещё есть.','sad'):p<100?say('eve','Хороший темп!','Выполнено '+Math.round(p)+'% задач. Так держать.','neutral'):say('eve','Идеальный день!','Все задачи выполнены. Отличная работа!','happy'))}
  }
  for(const f of c)if(f())return;
}

/* ========== photo cropper ========== */
let CR=null;
const crClamp=()=>{const c=CR,sc=c.bs*c.z,iw=c.im.width*sc,ih=c.im.height*sc;c.ox=Math.min(0,Math.max(c.W-iw,c.ox));c.oy=Math.min(0,Math.max(c.W-ih,c.oy))};
function crDraw(){const c=CR,cv=$('#crc');if(!cv)return;const x=cv.getContext('2d'),W=c.W,sc=c.bs*c.z;x.clearRect(0,0,W,W);x.drawImage(c.im,c.ox,c.oy,c.im.width*sc,c.im.height*sc);
  x.save();x.fillStyle='rgba(0,0,0,.6)';x.beginPath();x.rect(0,0,W,W);x.arc(W/2,W/2,W/2-4,0,Math.PI*2,true);x.fill('evenodd');x.restore();
  x.strokeStyle='rgba(255,255,255,.9)';x.lineWidth=2;x.beginPath();x.arc(W/2,W/2,W/2-4,0,Math.PI*2);x.stroke()}
function openCrop(file,cb){
  const r=new FileReader();
  r.onload=()=>{const im=new Image();im.onload=()=>{
    const W=260,bs=Math.max(W/im.width,W/im.height);CR={im,cb,W,bs,z:1,ox:(W-im.width*bs)/2,oy:(W-im.height*bs)/2};
    modal(`<h3>Выберите область</h3><div style="display:flex;justify-content:center;margin:12px 0"><canvas id="crc" width="${W}" height="${W}" style="width:${W}px;height:${W}px;border-radius:20px;touch-action:none"></canvas></div><input id="crz" type="range" min="1" max="4" step="0.01" value="1" style="padding:0;border:0;background:none;margin:0 0 12px"><div class="row"><button class="b" style="flex:1" data-a="crOk">Готово</button><button class="b gh" style="flex:1" data-a="crX">Отмена</button></div>`);
    crDraw();const cv=$('#crc');let drag=null;
    cv.addEventListener('pointerdown',e=>{drag={x:e.clientX,y:e.clientY};try{cv.setPointerCapture(e.pointerId)}catch(x){}});
    cv.addEventListener('pointermove',e=>{if(!drag||!CR)return;const k=CR.W/cv.getBoundingClientRect().width;CR.ox+=(e.clientX-drag.x)*k;CR.oy+=(e.clientY-drag.y)*k;drag={x:e.clientX,y:e.clientY};crClamp();crDraw()});
    ['pointerup','pointercancel'].forEach(n=>cv.addEventListener(n,()=>{drag=null}));
    $('#crz').addEventListener('input',e=>{if(!CR)return;const c=CR,o=c.bs*c.z,cx=(c.W/2-c.ox)/o,cy=(c.W/2-c.oy)/o;c.z=+e.target.value;const n=c.bs*c.z;c.ox=c.W/2-cx*n;c.oy=c.W/2-cy*n;crClamp();crDraw()});
  };im.onerror=()=>toast('Не удалось открыть фото');im.src=r.result};
  r.onerror=()=>toast('Не удалось прочитать файл');r.readAsDataURL(file);
}
A.crX=()=>{CR=null;close()};
A.crOk=()=>{const c=CR;if(!c)return;const o=document.createElement('canvas');o.width=o.height=256;const k=256/c.W,sc=c.bs*c.z,x=o.getContext('2d');x.fillStyle='#000';x.fillRect(0,0,256,256);x.drawImage(c.im,c.ox*k,c.oy*k,c.im.width*sc*k,c.im.height*sc*k);const url=o.toDataURL('image/jpeg',.88),cb=c.cb;CR=null;close();cb(url)};

/* ========== points, streak freeze ========== */
A.mgoal=()=>form('Цель тренировок в месяц',[{k:'g',t:'number',count:[0,62,1,0],l:'Тренировок в месяц',v:S.mGoal||''}],v=>{const n=Math.round(num(v.g));if(String(v.g).trim()!==''&&!(n>=0&&n<=62))return'Введите число от 0 до 62';S.mGoal=n>0?n:0});
const curRows=(sel0,act,extra,first)=>(first?[first,...CUR]:CUR).map(([c,n])=>RW(ICO.rub,n,c==sel0?'<span class="v">✓</span>':(c&&c!='RUB'&&!rate(c)?'<span class="v">нет курса</span>':''),act,`data-c="${c}" ${extra||''}`)).join('');
function curModal(t,rows){modal(`<h3>${t}</h3><div class="grp" style="background:var(--s2)">${rows}</div><button class="b gh" data-a="close" style="width:100%">Закрыть</button>`)}
A.pcur=d=>curModal('Валюта панели',curRows(S.pc[d.k]||'','pcset',`data-k="${d.k}"`,['','Как в настройках · '+csym(dcur())]));
A.pcset=d=>{if(d.c&&!cuOK(d.c))return toast(NORATE);if(d.c)S.pc[d.k]=d.c;else delete S.pc[d.k];close();render()};
A.dcu=()=>curModal('Основная валюта',curRows(dcur(),'dcset'));
A.dcset=d=>{if(!cuOK(d.c))return toast(NORATE);S.defCur=d.c;close();render()};
A.pcres=()=>{S.pc={};render();toast('Валюты панелей сброшены')};
A.tg=d=>{
  if(sel>T())return toast('Будущие дни нельзя отметить');
  const a=S.done[sel]=S.done[sel]||[],i=a.indexOf(d.i);i<0?a.push(d.i):a.splice(i,1);
  render();
  if(i<0&&sel==T()){const[dn,tot]=dayS(sel);if(tot>0){if(dn===tot)say('all','Идеально!','Все задачи на сегодня выполнены. Так держать!','happy',{ev:1});else if(dn==1)say('first','Начало положено','Первая задача сделана.','neutral');else if(tot>=4&&dn*2===tot)say('half','Половина пути','Половина задач позади. Продолжай!','neutral')}}
};
A.sk=d=>{const s=S.st.find(x=>x.id==d.i);if(!s)return;if(sel>T())return toast('Будущие дни нельзя отметить');if(sel<s.s)return toast('День раньше даты начала');if(s.fr&&s.fr[sel])return toast('День заморожен');
  s.ch[sel]?delete s.ch[sel]:s.ch[sel]=1;render();};

/* ========== characters, shop ========== */
const SVG_JESUS='<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><defs><radialGradient id="jg" cx="50%" cy="40%" r="60%"><stop offset="0" stop-color="#fff3b8"/><stop offset="1" stop-color="#f5c95a" stop-opacity="0"/></radialGradient></defs><circle cx="32" cy="28" r="30" fill="url(#jg)"/><circle cx="32" cy="27" r="22" fill="none" stroke="#f2c94c" stroke-width="1.6"/><path d="M5 64c1-11 11-17 27-17s26 6 27 17z" fill="#f3eee4"/><path d="M13 64c1-8 7-13 16-14l-2 14z" fill="#6f8fc4"/><path d="M16 29c0-12 7-18 16-18s16 6 16 18c0 9 2 15 1 19-3 2-6 2-9 0H24c-3 2-6 2-9 0-1-4 1-10 1-19z" fill="#6b4524"/><ellipse cx="32" cy="29" rx="10.5" ry="13" fill="#eab98d"/><path d="M21.500 30c1 10 5 17 10.500 17s9.500-7 10.500-17c-3 4-6.500 6-10.500 6s-7.500-2-10.500-6z" fill="#6b4524"/><path d="M27 35c2-1.500 3.500-1.500 5-.5 1.500-1 3-1 5 .5" stroke="#3d2410" stroke-width="1.200" fill="none"/><path d="M29.500 38h5" stroke="#8a4b3a" stroke-width="1.300" stroke-linecap="round"/><ellipse cx="27.500" cy="27.500" rx="1.300" ry="1.600" fill="#2b1a0e"/><ellipse cx="36.500" cy="27.500" rx="1.300" ry="1.600" fill="#2b1a0e"/><path d="M24.500 24.500q3-1.800 6 0M33.500 24.500q3-1.800 6 0" stroke="#4a2c14" stroke-width="1.300" fill="none" stroke-linecap="round"/><path d="M32 28.500v4.500h-1.500" stroke="#c98f66" stroke-width="1.100" fill="none" stroke-linecap="round"/></svg>';
const SVG_WARRIOR='<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><path d="M3 64c1-12 12-17 29-17s28 5 29 17z" fill="#3a3f47"/><path d="M3 64c0-8 3-13 9-16l4 16zM61 64c0-8-3-13-9-16l-4 16z" fill="#c68d5f"/><rect x="26" y="40" width="12" height="11" rx="4" fill="#b97b4f"/><ellipse cx="32" cy="27" rx="12.500" ry="14.500" fill="#c68d5f"/><path d="M19.500 22c4-3 8.500-4.500 12.500-4.500s8.500 1.500 12.500 4.500l-.7 5c-4-2.500-7.800-3.500-11.800-3.500s-7.800 1-11.800 3.500z" fill="#c92a2a"/><path d="M20 31c.5 10 5 16 12 16s11.500-6 12-16c-2 3-4 4.500-6 5-2 1.500-4 2-6 2s-4-.5-6-2c-2-.5-4-2-6-5z" fill="#1d1612"/><path d="M28 39.500h8" stroke="#c68d5f" stroke-width="1.400" stroke-linecap="round"/><path d="M23.500 29l6-2M40.500 29l-6-2" stroke="#1d1612" stroke-width="2.400" stroke-linecap="round"/><circle cx="27.500" cy="30.500" r="1.400" fill="#1d1612"/><circle cx="36.500" cy="30.500" r="1.400" fill="#1d1612"/></svg>';
const SVG_CHAMP='<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><path d="M4 64c1-11 11-16 28-16s27 5 28 16z" fill="#1c8a4f"/><path d="M24.500 48l7.500 7 7.500-7" fill="none" stroke="#fff" stroke-width="3" stroke-linejoin="round"/><path d="M28 50l4 9 4-9" fill="none" stroke="#e0b93a" stroke-width="2"/><circle cx="32" cy="60" r="4.300" fill="#f2c94c" stroke="#b8901f" stroke-width="1.200"/><rect x="26.500" y="40" width="11" height="9" rx="4" fill="#d29a6e"/><ellipse cx="32" cy="28" rx="11.500" ry="14" fill="#e0ac80"/><path d="M19.500 27c-1.500-11 5-17 13-17 8.500 0 13 5 12 14-1.500-5-5-8-9.500-8-5.500 0-10 3-15.500 11z" fill="#2a1c14"/><path d="M26 29.500q1.500-1 3 0M35 29.500q1.500-1 3 0" stroke="#2a1c14" stroke-width="1.600" fill="none" stroke-linecap="round"/><path d="M27.500 36q4.500 4.200 9 0z" fill="#fff" stroke="#8a3d2a" stroke-width="1"/><path d="M25 25.500q2.500-1.500 5 0M34 25.500q2.500-1.500 5 0" stroke="#2a1c14" stroke-width="1.300" fill="none" stroke-linecap="round"/></svg>';
const SVG_TITAN='<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><path d="M5 64c1-10 10-15 27-15s26 5 27 15z" fill="#5d6b7a"/><path d="M21 51h22l4 13H17z" fill="#8a97a6"/><circle cx="32" cy="58" r="3.200" fill="#37e6ff"/><rect x="18" y="12" width="28" height="33" rx="10" fill="#9aa8b7"/><rect x="22" y="22" width="20" height="9.500" rx="4.700" fill="#12202c"/><rect x="25" y="25" width="5.500" height="3.200" rx="1.600" fill="#37e6ff"/><rect x="33.500" y="25" width="5.500" height="3.200" rx="1.600" fill="#37e6ff"/><path d="M32 12V6" stroke="#9aa8b7" stroke-width="2"/><circle cx="32" cy="5" r="2.200" fill="#ff5a5a"/><circle cx="17.500" cy="29" r="3.200" fill="#6f7d8c"/><circle cx="46.500" cy="29" r="3.200" fill="#6f7d8c"/><path d="M26 37h12M27 40.500h10" stroke="#5d6b7a" stroke-width="1.500" stroke-linecap="round"/></svg>';
const CHN={batman:'Бэтмен',jesus:'Иисус',warrior:'Воин',champion:'Чемпион',titan:'Титан',custom:'Свой персонаж'};
const CHS={batman:BATMAN_SVG,jesus:SVG_JESUS,warrior:SVG_WARRIOR,champion:SVG_CHAMP,titan:SVG_TITAN};
function charHTML(id){return id=='santa'?SANTA:id=='custom'?(S.buddyAvatar?`<img src="${esc(S.buddyAvatar)}" alt="">`:BATMAN_SVG):(CHS[id]||BATMAN_SVG)}
const buddyAv=()=>charHTML(S.buddy);

