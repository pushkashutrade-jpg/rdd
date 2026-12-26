'use strict';
// Each mode has an independent checkpoint. Never overwrite another tab's edits.
let baseline, disk, unsaved=false, retryRead=false;
function checkpoint(){
  disk=localStorage.getItem(SKEY());
  baseline=JSON.stringify(S);
  retryRead=false;
  unsaved=false;
}
function storageFailure(conflict){
  unsaved=true;
  const message=conflict?'История изменилась в другом окне. Сохрани свою копию перед перезагрузкой.':'Не удалось сохранить. Освободи место или скачай копию до выхода.';
  toast(message);
  let banner=document.querySelector('#save-alert');
  if(!banner){
    banner=document.createElement('aside');banner.id='save-alert';banner.setAttribute('role','alert');
    banner.innerHTML='<span></span><button class="b gh sm" data-a="expNow">Скачать</button><button class="b gh sm" data-a="retrySave">Повторить</button>';
    document.body.append(banner);
  }
  banner.firstChild.textContent=message;
  return false;
}
function clearAlert(){unsaved=false;document.querySelector('#save-alert')?.remove()}
function refreshStorage(){
  if(RESETTING||unsaved)return;
  if(modalOpen()||dirty()||fieldFocused()||svT){retryRead=true;return}
  try{
    retryRead=false;
    const raw=localStorage.getItem(SKEY());
    if(raw===disk)return;
    if(JSON.stringify(S)!==baseline)return storageFailure(true);
    S=loadS();S.seenVer=VER;DR={};checkpoint();render();
  }catch{storageFailure(false)}
}
function flush(){
  if(RESETTING)return false;
  clearTimeout(svT);svT=0;
  try{
    const raw=JSON.stringify(S);
    if(raw===baseline&&disk!==null){
      if(retryRead&&!modalOpen()&&!dirty()&&!fieldFocused())queueMicrotask(refreshStorage);
      clearAlert();return true;
    }
    const current=localStorage.getItem(SKEY());
    if(current!==disk&&current!==raw)return storageFailure(true);
    if(current!==raw)localStorage.setItem(SKEY(),raw);
    disk=baseline=raw;clearAlert();return true;
  }catch{return storageFailure(false)}
}
A.retrySave=()=>{if(flush())toast('Сохранено')};
window.addEventListener('storage',e=>{
  if(e.key===SKEY()||e.key===null)refreshStorage();
  if(e.key===DMKEY&&!DARK){DMX.u=!!readKey(DMKEY)?.u;if(tab===5&&!modalOpen())render()}
});
window.addEventListener('beforeunload',e=>{if(unsaved){e.preventDefault();e.returnValue=''}});
function exportState(){
  flush();
  const base={app:'RD',ver:VER,at:new Date().toISOString(),mode:DARK?'dark':'normal'};
  return JSON.stringify(DARK?{...base,dark:S}:{...base,data:S});
}
A.cp=async()=>{
  let copied=false;
  try{await navigator.clipboard.writeText(EXP);copied=true}catch{
    const t=document.createElement('textarea');t.value=EXP;document.body.appendChild(t);t.select();
    try{copied=document.execCommand('copy')}catch{}finally{t.remove()}
  }
  if(!copied)return toast('Копирование не удалось. Сохрани файл.');
  S.lastExp=T();save();toast('Данные скопированы');
};
A.impok=()=>{
  const error=m=>$('#er').textContent=m;
  let input;
  try{input=JSON.parse($('#imp').value.trim())}catch{return error('Не удалось прочитать файл RD')}
  const o=input?.app==='RD'?(DARK?input.dark:input.data):input;
  if(!o||!!o.dm!==DARK)return error('Для этого файла выбери другой режим RD.');
  if(!Array.isArray(o.plan)||o.plan.length!==7||!Array.isArray(o.cards)||!o.cards.some(c=>c?.id==='sav')||
    !Array.isArray(o.tx)||!Array.isArray(o.st)||!o.done||typeof o.done!=='object')return error('Это не данные RD');
  if(!impArm){impArm=true;return error('Заменить только '+(DARK?'Dark Mode':'обычный режим')+'? Нажми «Импортировать» ещё раз.')}
  try{
    const next=DARK?fixD(o):fixS(o);
    const raw=JSON.stringify(next),key=SKEY();
    if(!flush()||disk!==localStorage.getItem(key))return error('Проверь сохранение текущих данных.');
    localStorage.setItem(key+'_backup',disk);
    localStorage.setItem(key,raw);
    S=next;disk=baseline=raw;DR={};impArm=false;
  }catch{return error('Восстановление отменено. Проверь файл и свободное место.')}
  close();tab=5;render();toast('Данные импортированы');
};
try{checkpoint()}catch{storageFailure(false)}
