// App-specific theme preference; independent from processing settings.
(()=>{
 const key='rasterrelay:theme',system=matchMedia('(prefers-color-scheme: dark)');
 const valid=value=>['auto','light','dark'].includes(value)?value:'auto';
 let preference='auto';
 try{preference=valid(localStorage.getItem(key));}catch{}
 function apply(){
  document.documentElement.dataset.theme=preference;
  const dark=preference==='dark'||(preference==='auto'&&system.matches);
  const meta=document.querySelector('meta[name="theme-color"]');if(meta)meta.content=dark?'#1e2027':'#f0f0f7';
  const select=document.getElementById('theme-preference');if(select)select.value=preference;
 }
 apply();system.addEventListener('change',apply);
 window.addEventListener('storage',event=>{if(event.key===key||event.key===null){preference=valid(event.newValue);apply();}});
 document.addEventListener('DOMContentLoaded',()=>{
  apply();
  const select=document.getElementById('theme-preference'),menu=document.querySelector('.app-settings');
  select?.addEventListener('change',()=>{preference=valid(select.value);try{localStorage.setItem(key,preference);}catch{}apply();});
  document.addEventListener('pointerdown',event=>{if(menu?.open&&!menu.contains(event.target))menu.open=false;});
  document.addEventListener('keydown',event=>{if(event.key==='Escape'&&menu?.open){menu.open=false;menu.querySelector('summary')?.focus();}});
 });
})();
