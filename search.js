const paths = {
 history:'M3 4v6h6 M3 10a9 9 0 1 1 1 7 M12 7v5l3 2',
 gear:'M9 4l1-2h4l1 2 2 1 3 0 2 4-2 2v2l2 2-2 4h-3l-2 1-1 2h-4l-1-2-2-1H4l-2-4 2-2v-2L2 9l2-4h3z M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0',
 globe:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0 M2 12h20 M12 2q-9 10 0 20 9-10 0-20',
 image:'M3 3h18v18H3z M3 18l6-6 3 3 5-6 4 5 M9 8a1 1 0 1 1-2 0 1 1 0 1 1 2 0',
 video:'M2 5h20v14H2z M10 9v6l5-3z',
 news:'M5 4h16v16H4q-2 0-2-2V8h3v10 M9 8h8m-8 4h8m-8 4h5',
 search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0 M15 15l6 6',
 arrow:'M4 12h16m-7-7 7 7-7 7',
 sun:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0 M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1',
 book:'M2 4q5-1 10 2 5-3 10-2v15q-5-1-10 2-5-3-10-2z M12 6v15',
 pin:'M12 22Q4 14 4 10a8 8 0 1 1 16 0q0 4-8 12M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
 close:'M5 5l14 14M5 19 19 5'
}
document.querySelectorAll('[data-icon]').forEach(el=>{
 el.insertAdjacentHTML('afterbegin','<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+paths[el.dataset.icon]+'"/></svg>')
})
const get=id=>document.getElementById(id)
const form=document.forms[0], {q,tbm}=form.elements
const modes=document.querySelectorAll('nav button')
for(const b of modes) b.onclick=()=>{
 for(const item of modes) item.ariaPressed=String(item===b)
 tbm.value=b.dataset.mode||''
 tbm.disabled=!tbm.value
 q.placeholder=b.textContent+'を検索'
 q.focus()
}
for(const b of document.querySelectorAll('section button')) b.onclick=()=>{
 q.value=b.textContent
 form.requestSubmit()
}
const tabs=get('tabs'), save=get('save'), log=get('log')
let entries=[]
try{
 const state=JSON.parse(localStorage.getItem('sora.v1')||'{}')
 tabs.checked=state.tabs!==false
 save.checked=!!state.save
 if(save.checked && Array.isArray(state.entries)) entries=state.entries.filter(x=>typeof x==='string')
}catch{}
function persist(){
 if(!save.checked) entries=[]
 try{localStorage.setItem('sora.v1',JSON.stringify({tabs:tabs.checked,save:save.checked,entries}))}catch{}
}
save.onchange=tabs.onchange=persist
form.onsubmit=()=>{
 q.value=q.value.trim()
 form.target=tabs.checked?'_blank':'_self'
 if(save.checked){
  entries=[q.value,...entries.filter(x=>x!==q.value)].slice(0,20)
  persist()
 }
}
function render(){
 const items=get('items')
 items.textContent=entries.length?'':save.checked?'検索履歴はありません。':'履歴の保存は設定でオンにできます。'
 get('clear').hidden=!entries.length
 for(const term of entries){
  const row=document.createElement('article')
  const use=document.createElement('button'), remove=document.createElement('button')
  use.textContent=term
  use.onclick=()=>{q.value=term;log.close();q.focus()}
  remove.textContent='×'
  remove.ariaLabel=term+' を削除'
  remove.onclick=()=>{entries=entries.filter(x=>x!==term);persist();render()}
  row.append(use,remove)
  items.append(row)
 }
}
get('clear').onclick=()=>{entries=[];persist();render()}
get('recent').onclick=()=>{render();log.showModal()}
get('prefs').onclick=()=>get('settings').showModal()
for(const b of document.querySelectorAll('h2 button')) b.onclick=()=>b.closest('dialog').close()
