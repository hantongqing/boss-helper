(() => {
  'use strict';
  const $=id=>document.getElementById(id);
  const escape=value=>String(value??'').replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  let toastTimer;
  function notify(message){$('toast').textContent=message;$('toast').hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>{$('toast').hidden=true},4500);}
  function download(text,name,type){const url=URL.createObjectURL(new Blob([text],{type}));const link=document.createElement('a');link.href=url;link.download=name;document.body.appendChild(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);}
  function stamp(){const date=new Date();return date.getFullYear()+'-'+String(date.getMonth()+1).padStart(2,'0')+'-'+String(date.getDate()).padStart(2,'0');}
  function csv(rows){return '\ufeff'+rows.map(row=>row.map(value=>{let text=String(value??'');if(/^\s*[=+@-]/.test(text))text="'"+text;return '"'+text.replaceAll('"','""')+'"';}).join(',')).join('\r\n');}
  function io({key,name,getState,setState,fresh,validate,hasWork}){
    let timer=null;
    function load(){try{const raw=localStorage.getItem(key);return raw?validate(JSON.parse(raw)):fresh();}catch{setTimeout(()=>notify('本地记录无法读取，请检查备份格式。'),0);return fresh();}}
    function flush(){clearTimeout(timer);timer=null;try{localStorage.setItem(key,JSON.stringify(getState()));$('saveStatus').textContent='已保存到当前浏览器';}catch{$('saveStatus').textContent='保存失败，请导出备份';notify('浏览器无法保存，请导出 JSON 备份。');}}
    function schedule(){clearTimeout(timer);$('saveStatus').textContent='正在保存…';timer=setTimeout(flush,300);}
    $('exportBackup').addEventListener('click',()=>{flush();download(JSON.stringify(getState(),null,2),name+'备份-'+stamp()+'.json','application/json;charset=utf-8');});
    $('importBackup').addEventListener('click',()=>{$('backupFile').value='';$('backupFile').click();});
    $('backupFile').addEventListener('change',async()=>{const file=$('backupFile').files[0];if(!file)return;try{if(file.size>32*1024*1024)throw new Error('文件不能超过 32 MB。');const state=validate(JSON.parse(await file.text()));if(hasWork()&&!confirm('导入会替换本应用的当前记录。请先备份，是否继续？'))return;clearTimeout(timer);timer=null;setState(state);flush();notify('备份已导入。');}catch(error){notify('导入失败：'+error.message);}});
    $('clearProject').addEventListener('click',()=>{if(!confirm('清空本应用的记录？请先导出备份。'))return;clearTimeout(timer);timer=null;try{localStorage.removeItem(key);}catch{}setState(fresh());$('saveStatus').textContent='本应用记录已清空';notify('本应用已清空，其他项目记录保持不变。');});
    window.addEventListener('pagehide',()=>{if(timer)flush();});return {load,flush,schedule,cancel:()=>{clearTimeout(timer);timer=null;}};
  }
  function text(value,max=8000){if(typeof value!=='string'||value.length>max)throw new Error('文本格式或长度无效。');return value;}
  function bool(value){if(typeof value!=='boolean')throw new Error('勾选状态无效。');return value;}
  function uid(){return globalThis.crypto?.randomUUID?.()||Date.now().toString(36)+Math.random().toString(36).slice(2);}
  globalThis.DemoUI={$,escape,notify,download,stamp,csv,io,text,bool,uid};
})();
