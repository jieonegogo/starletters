(()=>{
'use strict'
const $=id=>document.getElementById(id), esc=v=>String(v??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'","&#39;")
const icons={
search:'M16 16L22 22M18 10a8 8 0 1 1-16 0a8 8 0 1 1 16 0',menu:'M3 6h18M3 12h18M3 18h18',chat:'M21 11a9 8 0 0 1-12 8l-6 2 1.5-5A9 8 0 1 1 21 11ZM8 11h.1m3.8 0h.1m3.8 0h.1',
cards:'M6 5 16 2l4 15-3 1 M3 8h12v14H3z M9 11v7m-3-3.5h6',
heart:'M12 21 3.6 12C-2 5 7-1 12 6 17-1 26 5 20.4 12Z',
mail:'M2 5h20v15H2ZM2 6l10 8L22 6M2 19l7-7m6 0 7 7',
star:'M10 3q1 8 9 9-8 1-9 9-1-8-9-9 8-1 9-9Zm9-1v5m-2.5-2.5h5',
gear:'M9 3l.6-1h4.8L15 5l2 .9 2.6-1 2.3 4-2 2v2.2l2 2.1-2.3 4-2.7-1-1.9 1-.6 2.8H9.6L9 19l-2-1-2.6 1-2.3-4 2-2v-2l-2-2 2.3-4L7 6l2-1Z M15.5 12a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0',
book:'M12 6Q8 3 2 4v15q6-1 10 2 4-3 10-2V4q-6-1-10 2v15',
tools:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 17h7m-3.5-3.5v7',
palette:'M12 2A10 10 0 1 0 12 22c4 0 1-3 1-5s2-2 4-2c7 0 6-13-5-13ZM7 9h1m4-3h1m4 3h1M5 14h1',
db:'M4 6a8 3 0 1 0 16 0 8 3 0 1 0-16 0v12a8 3 0 0 0 16 0V6M4 12a8 3 0 0 0 16 0',
lock:'M5 10h14v11H5z M8 10V7a4 4 0 0 1 8 0v3m-4 4v3',
send:'M21 3 3 10l8 3 3 8 7-18Zm0 0L11 13',more:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM7 12h10m-5-5v10',
emoji:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM8 14q4 5 8 0M9 9v1m6-1v1',
photo:'M3 4h18v16H3zM3 17l5-5 5 5 4-4 4 4M17 9a1.5 1.5 0 1 1-3 0 1.5 1.5 0 1 1 3 0',
call:'M2 6h13v12H2zM15 10l7-4v12l-7-4',expand:'M8 3H3v5m13-5h5v5M3 16v5h5m8 0h5v-5',shrink:'M3 8h5V3m13 5h-5V3M3 16h5v5m13-5h-5v5',minimize:'M5 12h14',hang:'M3 16v-4q9-8 18 0v4l-5 1v-4q-4-2-8 0v4z',down:'M6 9l6 6 6-6',close:'M6 6l12 12M6 18 18 6',back:'M15 5l-7 7 7 7',
cloud:'M7 18a5 5 0 1 1 1-10 6 6 0 0 1 11 4 3 3 0 1 1 0 6Z',
moon:'M20 15A9 9 0 0 1 9 3 9.4 9.4 0 1 0 20 15Zm-3-13v7m-3.5-3.5h7',
edit:'M4 16 17 3l4 4L8 20l-5 1ZM14 6l4 4',del:'M3 6h18M9 6V3h6v3m4 0-1 15H6L5 6m5 4v7m4-7v7',
tick:'M2 13l5 5L18 6m-7 10 2 2L23 7',eye:'M2 12Q12-3 22 12 12 27 2 12ZM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0',off:'M2 2l20 20M6 6l-4 6q6 8 13 6M10 5q7-1 12 7l-3 4',
days:'M3 5h18v16H3zM3 10h18M7 2v6M17 2v6m-8 8h6m-3-3v6',chart:'M4 3v18h17M9 16v-5m5 5V5m5 11V9',
music:'M9 17V5l11-2v12M9 17a3 2.5 0 1 1-6 0 3 2.5 0 1 1 6 0m11-2a3 2.5 0 1 1-6 0 3 2.5 0 1 1 6 0',
choice:'M12 3v18m-5 0h10M3 7l18-2M6 7l-4 8q4 4 8 0ZM18 6l-4 8q4 4 8 0Z',
tap:'M9 12V4a1.5 1.5 0 0 1 3 0v7-3a1.5 1.5 0 0 1 3 0v3-1a1.5 1.5 0 0 1 3 0v2a1.5 1.5 0 0 1 3 0v4q0 6-7 6-4 0-6-3l-5-7q2-2 6 2z'}
const ic=(k,n=21)=>`<svg aria-hidden="true" width="${n}" height="${n}" viewBox="0 0 24 24"><path d="${icons[k]||icons.star}"/></svg>`
const b=(a,t,k='',cls='',i='')=>`<button class="${cls}" data-a="${a}" data-i="${esc(i)}">${k?ic(k,20):''}${esc(t)}</button>`
const ib=(a,name,k=a,i='',cl='small')=>`<button title="${name}" aria-label="${name}" class="${cl}" data-a="${a}" data-i="${esc(i)}">${ic(k,cl==='small'?18:22)}</button>`
const row=t=>`<div class="row">${t}</div>`, acts=t=>`<div class="actions">${t}</div>`, box=t=>`<div class="box">${t}</div>`, note=t=>`<p class="note">${esc(t)}</p>`
const rand=a=>a[Math.floor(Math.random()*a.length)],uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,10),pad=n=>('0'+n).slice(-2)
const day=(t=Date.now())=>{const d=new Date(t);return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())}
const dateIndex=(date=day())=>Math.floor(Date.parse(date)/86400000)
const starter=()=>Object.entries(pools).flatMap(([g,v])=>v.split('|').map(t=>({g,t,id:uid(),built:true})))
function installCardPack22(s){
 if(s.cardPack22===true)return
 const known=new Set(s.cards.map(c=>c.t))
 let n=0
 for(const [g,v] of Object.entries(extraPools22))for(const t of v.split('|')){
  if(!known.has(t)){s.cards.push({g,t,id:uid(),built:true});known.add(t);n++}
 }
 s.cardPack22=true
 return n
}
const themes=[['月光銀紫','#8062bb','#eae3fc','#8461bd','#ffffff',''],['櫻花暮色','#ad597e','#fce4ef','#bb6189','#fff5f8','hue-rotate(55deg) brightness(1.13)'],['深海星夜','#465995','#e0e8ff','#485899','#eff4ff','hue-rotate(-33deg) brightness(.65)'],['晨霧天藍','#5176ac','#e1edff','#527ab0','#ffffff','hue-rotate(-28deg) brightness(1.25)']]
const patDefaults={patOut:'{我} 拍了拍 {對方} 的肩膀',patIn:'{對方} 拍了拍 {我} 的頭',markOut:'✦',markIn:'✦'}
function daily(){
 const d=new Date()
 $('daily').innerHTML='<div class="stamp">'+(d.getMonth()+1)+' 月 '+d.getDate()+' 日　星期'+'日一二三四五六'[d.getDay()]+'</div>'
}
function openDaily(){
 if(P.intro&&!dialog.open&&(!P.onceDaily||S.lastArrival!==day())){
  S.lastArrival=day();save()
  if(P.opening==='今日來信')actions.letter();else arrive()
 }
}
function letterPage(d){
 const [t,txt,w,f]=dailyInfo(d),date=new Date(d+'T12:00:00')
 const status=d===day()?S.statusText||f:f
 return `<article class="paper">
 <div class="letterSky">${P.dailyPic?'<img alt="" src="'+esc(P.dailyPic)+'">':''}
 <div class="postDate"><div>${ic('mail',17)} ${d===day()?'今日來信':'星間來信'}</div>
 <time>${date.getFullYear()} 年 ${date.getMonth()+1} 月 ${date.getDate()} 日</time></div></div>
 <div class="stationery">
 <div class="sign">${avatar('you')}<span>來自 ${esc(whoName())}</span></div>
 <h2>${esc(t)}</h2><p>${esc(txt)}</p>
 <div class="weather"><span>${ic('cloud',18)}${esc(w)}</span><span>${ic('moon',18)}${esc(status)}</span>${S.moods[d]?'<span>'+esc(S.moods[d])+'</span>':''}</div>
 ${b('chat',d===day()?'收下今天的信':'回聊天室','star','primary full')}
 </div></article>`
}
function patText(mine,template=mine?P.patOut:P.patIn){
 return template.replace(/\{(我|對方)\}/g,(_,side)=>side==='我'?P.me:whoName())
}
function patLine(t,symbol='',id='',fav=false){
 const mark='<span aria-hidden="true">'+esc(symbol)+'</span>'
 return '<div class="patrow"><button '+(id?'data-a="message" data-i="'+esc(id)+'"':'disabled')+'>'+mark+'<span>'+esc(t)+(fav?' ♥':'')+'</span>'+mark+'</button></div>'
}
function patSettings(){
 return note('用「{我}」和「{對方}」代入暱稱，也可以直接寫整句。')+
 ['Out','In'].map((suffix,i)=>{
  const k='pat'+suffix,mark='mark'+suffix
  return box('<h3>'+(i?'對方拍我':'我拍對方')+'</h3>'+input(k,'文字',P[k],'text',90)+
  '<div class="strip">'+['{我}','{對方}'].map(v=>b('insertName',v,'','soft small',k+v)).join('')+'</div>'+
  input(mark,'裝飾符號（可留空）',P[mark],'text',8)+
  '<div class="patPreview" id="preview'+suffix+'"></div>')
 }).join('')+acts(b('resetPat','填入預設','','soft')+b('savePat','儲存拍一拍','','primary'))
}
function previewPat(){
 for(const s of ['Out','In'])$('preview'+s).innerHTML=patLine(patText(s==='Out',$('pat'+s).value),$('mark'+s).value)
}
function isPat(m){
 return m.kind==='pat'||(!m.kind&&!m.photo&&/^拍了拍「[^」]+」$/.test(m.t))
}
function patLabel(m){
 if(m.kind==='pat')return m.t
 return (m.mine?P.me:person(m.identity)?.name||P.you)+' '+m.t
}
let offlineState='正在確認離線資料…'
async function initOffline(){
 const status=t=>{offlineState=t;if($('offlineState'))$('offlineState').textContent=t}
 if(!('serviceWorker' in navigator))return status('此環境暫時無法啟用離線功能')
 try{
  const reg=await navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'})
  const check=async()=>{
   try{
    if(!navigator.serviceWorker.controller)return status('請在連線時重開一次以完成離線設定')
    const name='starletters-v23'
    if(!(await caches.keys()).includes(name))return status('新版離線資料尚未就緒，請保持連線並重開')
    const c=await caches.open(name)
    const assets=await Promise.all(['./index.html','./app.js','./style.css','./cards.js','./sky.webp','./entry.js','./entry-config.js'].map(k=>c.match(k)))
    status(assets.every(Boolean)?'離線版已備妥 · 請在同一個瀏覽器開啟原網址':'請連線並重開以更新離線資料')
   }catch{status('此瀏覽器無法確認離線狀態')}
  }
  navigator.serviceWorker.addEventListener('controllerchange',check)
  if(reg.installing)reg.installing.addEventListener('statechange',check)
  await check()
  navigator.serviceWorker.ready.then(check)
 }catch{status('離線版尚未啟用，請連線後重試')}
}

let crop=null
const limit=(v,a,b)=>Math.max(a,Math.min(v,b))
function cleanFrame(f){
 if(!goodPic(f?.source)||![f.x,f.y,f.z].every(Number.isFinite))return null
 return {source:f.source,x:limit(f.x,0,1),y:limit(f.y,0,1),z:limit(f.z,.001,5)}
}
function cleanFrames(o){
 const out={}
 for(const k of ['youPic','mePic',...Object.keys(bgNames)]){
  const f=cleanFrame(o?.[k])
  if(f)out[k]=f
 }
 return out
}
function pickCrop(k,id=''){
 photo(v=>startCrop(k,id,v),k==='wall'?2160:1500)
}
async function startCrop(k,id='',incoming=''){
 const identity=id?person(id):null
 const f=incoming?null:(identity?identity.frame:P.frames[k])
 const source=incoming||f?.source||(identity?identity.pic:P[k]),origin=here
 if(!source)return
 const im=await picture(source)
 if(here!==origin)return
 const wall=k==='wall',cover=k==='dailyPic',avatar=!Object.hasOwn(bgNames,k)
 const aspect=wall?limit($('sky').clientWidth/$('sky').clientHeight,.3,4):cover?coverRatio():k==='arrivalPic'?.76:k==='dayPic'?.72:k==='callPic'?.91:1
 const W=Math.min(1,aspect),H=Math.min(1,1/aspect)
 const full=Math.max(W/im.width,H/im.height)
 const min=Math.min(W/im.width,H/im.height)/full
 crop={k,id,source,im,aspect,avatar,min,iw:im.width*full/W,ih:im.height*full/H,z:f?.z??(cover&&P.coverMode==='完整顯示'?min:1),x:f?.x??.5,y:f?.y??.5}
 show('crop')
}
function cropPage(){
 const label=({...bgNames,mePic:'我的頭像',youPic:'對方頭像',identity:'形象頭像'})[crop.k]
 $('title').textContent='調整'+label
 return `<div class="cropArea"><canvas id="framing" aria-label="圖片裁切預覽" tabindex="0" class="${crop.avatar?'roundFrame':''}"></canvas></div>
 <p class="note touchHelp">拖動圖片調整位置，雙指捏合或使用滑桿縮放。</p>
 <div class="zoomRow"><label for="zoom">縮放</label><input type="range" id="zoom" min="${crop.min}" max="5" step="any"><output id="factor" for="zoom"></output></div>
 <div class="frameTools">${b('fitCrop','顯示全圖','','soft')}${b('resetCrop','重設位置','','soft')}${b('applyCrop','套用','','primary')}</div>`
}
function paintCrop(canvas,c){
 const ctx=canvas.getContext('2d'),w=canvas.width,h=canvas.height
 const dw=w*c.iw*c.z,dh=h*c.ih*c.z
 ctx.clearRect(0,0,w,h)
 if(c.z<1){
  ctx.fillStyle='#ebe7f5';ctx.fillRect(0,0,w,h)
  ctx.save();ctx.globalAlpha=.38
  ctx.drawImage(c.backdrop,0,0,w,h);ctx.restore()
 }
 ctx.drawImage(c.im,w/2-dw*c.x,h/2-dh*c.y,dw,dh)
}
function setView(z,x,y){
 const c=crop
 c.z=limit(z,c.min,5)
 const edge=ratio=>Math.min(.5,.5/(ratio*c.z))
 c.x=limit(x,edge(c.iw),1-edge(c.iw))
 c.y=limit(y,edge(c.ih),1-edge(c.ih))
 $('zoom').value=c.z
 $('factor').textContent=Math.round(100*c.z)+'%'
 paintCrop($('framing'),c)
}
function bindCrop(){
 const c=crop,stage=$('framing'),pointers=new Map()
 const w=Math.min(1,c.aspect),h=Math.min(1,1/c.aspect)
 stage.width=Math.round(840*w);stage.height=Math.round(840*h)
 stage.style.width='min(100%, '+(c.avatar?300:460)+'px, '+(c.aspect*44)+'dvh)'
 const bg=c.backdrop=document.createElement('canvas')
 bg.width=Math.max(2,Math.round(18*w));bg.height=Math.max(2,Math.round(18*h))
 bg.getContext('2d').drawImage(c.im,(1-c.iw)*bg.width/2,(1-c.ih)*bg.height/2,c.iw*bg.width,c.ih*bg.height)
 setView(c.z,c.x,c.y)
 $('zoom').oninput=e=>setView(+e.target.value,c.x,c.y)
 $('zoom').onkeydown=e=>{
  if(['ArrowRight','ArrowLeft','ArrowDown','ArrowUp'].includes(e.key)){
   e.preventDefault();setView(c.z+(['ArrowRight','ArrowUp'].includes(e.key)?.05:-.05),c.x,c.y)
  }
 }
 stage.onkeydown=e=>{
  const delta=({ArrowRight:[-1,0],ArrowLeft:[1,0],ArrowUp:[0,1],ArrowDown:[0,-1]})[e.key]
  if(delta){e.preventDefault();setView(c.z,c.x+delta[0]*.025/c.z,c.y+delta[1]*.025/c.z)}
 }
 const gesture=()=>{
  const [a,b=a]=pointers.values(),r=stage.getBoundingClientRect()
  return {x:((a.x+b.x)/2-r.left)/r.width-.5,y:((a.y+b.y)/2-r.top)/r.height-.5,d:Math.max(1,Math.hypot(a.x-b.x,a.y-b.y))}
 }
 const point=e=>({x:e.clientX,y:e.clientY})
 stage.onpointerdown=e=>{
  if(pointers.size>=2)return
  e.preventDefault();pointers.set(e.pointerId,point(e));stage.setPointerCapture(e.pointerId)
 }
 stage.onpointermove=e=>{
  if(!pointers.has(e.pointerId))return
  const old=gesture();pointers.set(e.pointerId,point(e))
  const now=gesture(),z=limit(c.z*now.d/old.d,c.min,5)
  setView(z,c.x+(old.x/c.z-now.x/z)/c.iw,c.y+(old.y/c.z-now.y/z)/c.ih)
 }
 stage.onlostpointercapture=stage.onpointerup=stage.onpointercancel=e=>pointers.delete(e.pointerId)
}
function applyCrop(){
 const c=crop,canvas=document.createElement('canvas'),size=c.avatar?720:c.k==='wall'?2048:1200
 canvas.width=Math.round(size*Math.min(c.aspect,1));canvas.height=Math.round(size*Math.min(1,1/c.aspect))
 paintCrop(canvas,c)
 const result=canvas.toDataURL(c.source.startsWith('data:image/png;')&&c.avatar?'image/png':'image/jpeg',.92)
 if(!goodPic(result))return toast('無法裁切，請試試較小的圖片')
 const frame=cleanFrame(c)
 if(!c.avatar&&!S.gallery.includes(c.source))S.gallery.unshift(c.source)
 if(c.k==='dailyPic'&&c.z>=1)P.coverMode='填滿畫面'
 if(c.id)Object.assign(person(c.id),{frame,pic:result})
 else{P.frames={...P.frames,[c.k]:frame};P[c.k]=result}
 save();render();back()
}



// Arrival cards and reusable backgrounds
const bgNames={arrivalPic:'載入畫面',dayPic:'今日狀態',dailyPic:'來信封面',wall:'聊天背景',callPic:'模擬電話'}
const extraDefaults={
 arrivalPic:'',dayPic:'',callPic:'',coverShape:'舒展',coverMode:'完整顯示',loadingTime:2,
 opening:'今日狀態',dailyGroup:'',glass:false,mergeFaces:true,
 stars:'希望\n想念\n重逢\n心動\n約定\n晴空',
 welcome:'今天也要開心喔\n早一點見到你了\n給你留了一顆星\n想和你去看海\n有句話想告訴你',
 skies:'海風輕拂\n細雨濛濛\n晚霞漫天\n風裡有花香\n雲隙透光\n月光很亮',
 feelings:'',activities:'',goodnight:'想見你，現在就想。\n今天的雲很軟，像你家的貓。\n星星見到你的時候，也會眨眼。\n下次一起去看海吧。',
 taps:'{我} 拍了拍 {對方} 的頭\n{我} 戳了戳 {對方} 的臉頰\n{我} 抱住了 {對方}\n{我} 給 {對方} 比了個心\n{我} 偷偷親了 {對方} 一口',
 faces:'🌙 ⭐ 🤍 🥰 🥹 🥺 ✨ 🐰 🫶🏻 🌌 🫂 💌 💗 🤭 😴 😮‍💨 🐱 ☁️ 🍓 🪐 😘 🫠 😭 😤'
}
const coverRatio=()=>({'寬幅':2.65,'舒展':1.72,'方形':1}[P.coverShape]||1.72)
const linesOf=s=>s.split(/\r?\n/).map(v=>v.trim()).filter(Boolean)
const chooseLine=(k,fallback)=>rand(linesOf(P[k]))||fallback
function upgrade(s){
 const p=s.p
 if(typeof p.saveChat!=='boolean')p.saveChat=true
 for(const [k,d] of Object.entries(extraDefaults))if(typeof p[k]!==typeof d)p[k]=d
 for(const k in bgNames)if(!goodPic(p[k]))p[k]=''
 s.gallery=Array.isArray(s.gallery)?s.gallery.filter(goodPic):[]
 s.stickers=[...new Set([...(s.stickers||[]),...(Array.isArray(s.myStickers)?s.myStickers:[])].filter(goodPic))]
 delete s.myStickers
 if(!s.galleryMigrated){
  for(const k in bgNames){
   const src=goodPic(p.frames?.[k]?.source)?p.frames[k].source:p[k]
   if(src&&!s.gallery.includes(src))s.gallery.push(src)
  }
  s.galleryMigrated=true
 }
 if(!s.today||typeof s.today!=='object'||Array.isArray(s.today))s.today={}
 if(typeof s.draft!=='string')s.draft=''
 for(const v of s.saved)if(v?.style)for(const k of visualKeys)if(v.style[k]===undefined)v.style[k]=defaults[k]
}
function drawToday(){
 if(S.today.date===day())return S.today
 const options=pool('純隨機').filter(c=>!c.photo&&c.g!=='表情'&&(!P.dailyGroup||c.g===P.dailyGroup))
 S.today={date:day(),star:chooseLine('stars','初見'),title:chooseLine('welcome',dailyInfo()[0]),weather:chooseLine('skies',dailyInfo()[2]),note:chooseLine('goodnight',dailyInfo()[1]),card:rand(options)?.t||dailyInfo()[1]}
 save()
 return S.today
}
let arrivalTimer,sceneKey='wall'
function arrive(){
 clearTimeout(arrivalTimer)
 if(P.loadingTime<=0)return actions.today()
 show('arrival')
 arrivalTimer=setTimeout(()=>{if(here==='arrival')actions.today()},limit(P.loadingTime,1,8)*1000)
}
function arrivalPage(){
 const d=drawToday()
 return `<div class="portal" style="--duration:${limit(P.loadingTime,1,8)}s">
 <div class="orbit"><i></i><i></i><i></i><svg viewBox="0 0 100 100" width="88" height="88" aria-hidden="true"><path d="M62 13A39 39 0 1 0 88 68A37 37 0 0 1 62 13" stroke="none" fill="currentColor"/><path fill="#f6c785" stroke="none" d="M68 24Q69 42 84 43Q69 45 68 62Q65 45 50 43Q65 42 68 24M86 10l2 6 6 2-6 2-2 6-2-6-6-2 6-2Z"/></svg></div>
 <small>✦　L O A D I N G　✦</small><h2>${esc(d.star)}</h2><p>${esc(d.card)}</p>
 <div class="trail"></div>${b('today','略過動畫','','skip')}</div>`
}
function todayPage(){
 const d=drawToday(),hour=new Date().getHours(),m=S.moods[day()]||'💌 今日字卡'
 const [sign,...label]=m.split(' '),date=new Date()
 return `<article class="daybook"><div class="dayhead">
 <div class="emblem">${ic(hour<6||hour>=18?'moon':'star',30)}</div>
 <div><small>GOOD ${hour<6?'NIGHT':hour<12?'MORNING':hour<18?'AFTERNOON':'EVENING'}</small>
 <h2>${esc(d.title)}</h2><time>${date.getFullYear()} 年 ${date.getMonth()+1} 月 ${date.getDate()} 日　週${'日一二三四五六'[date.getDay()]}</time></div></div>
 <div class="daybody"><div class="dayrule">✦　${esc(whoName())} 的今日狀態</div>
 <section class="feeling"><span>${esc(label.length?sign:'✦')}</span><div><strong>${esc(label.join(' ')||m)}</strong><p>${esc(d.card)}</p></div></section>
 <div class="daypair"><section>${ic('cloud',24)}<small>今天的天氣</small>${esc(d.weather)}</section><section>${ic('moon',24)}<small>此刻的動態</small>${esc(S.statusText)}</section></div>
 <blockquote>${esc(d.note)}</blockquote>
 ${b('chat','知道了，開始今天','tick','primary full')}</div></article>`
}
function arrivalSettings(){
 const fields={stars:'載入關鍵詞',welcome:'問候標題',feelings:'心情（如 🥰 想你）',skies:'天氣',activities:'動態',goodnight:'今日寄語'}
 return range('loadingTime','載入動畫',0,8,' 秒')+select('opening','開場頁面',['今日狀態','今日來信'])+
 '<label>心情下方的字卡<select data-key="dailyGroup"><option value="">全部啟用的文字卡</option>'+options(allGroups().filter(g=>g!=='表情'),P.dailyGroup)+'</select></label>'+
 note('每行一張，留空使用內建內容。每天抽一次，動態沿用機率設定的更新間隔。')+
 Object.entries(fields).map(([k,l])=>'<label>'+l+'<textarea rows="3" id="arr-'+k+'" placeholder="使用內建內容">'+esc(P[k])+'</textarea></label>').join('')+
 b('applyArrival','儲存並重新抽取','star','primary full')
}
function backgrounds(){
 return '<h3>場景背景</h3>'+Object.entries(bgNames).map(([k,l])=>
 '<div class="scene">'+(P[k]?'<img alt="" src="'+P[k]+'">':'<span>'+ic('photo')+'</span>')+
 '<div><strong>'+l+'</strong><div>'+b('upload','選圖片','','soft small',k)+b('gallery','圖庫','','soft small',k)+
 (P[k]?b('adjustPic','調整','','soft small',k)+b('clearPic','移除','','small',k):'')+'</div></div></div>').join('')+
 select('coverShape','來信封面比例',['寬幅','舒展','方形'])+select('coverMode','來信封面顯示',['完整顯示','填滿畫面'])+
 toggle('glass','毛玻璃氣泡')+toggle('mergeFaces','合併連續訊息的頭像')
}
function galleryPage(){
 return note('點選套用至「'+bgNames[sceneKey]+'」。移除圖庫圖片不影響已套用的背景。')+
 '<div class="album">'+S.gallery.map((v,i)=>'<div><button data-a="reuse" data-i="'+i+'"><img alt="套用背景" src="'+v+'"></button>'+ib('dropBG','移除圖片','del',i)+'</div>').join('')+'</div>'+b('upload','從相簿加入','photo','primary full',sceneKey)
}
function decorate(){
 const call=content.querySelector('.call')
 if(call&&P.callPic)call.style.backgroundImage='linear-gradient(#20163a35,#20163a70),url('+P.callPic+')'
 const pic=here==='arrival'?P.arrivalPic:here==='today'?P.dayPic:''
 dialog.style.backgroundImage=pic?'url('+pic+')':''
 dialog.classList.toggle('withPic',!!pic)
 const cover=content.querySelector('.letterSky')
 if(cover&&P.dailyPic){
  cover.style.aspectRatio=String(coverRatio())
  cover.style.backgroundImage='url('+P.dailyPic+')'
  cover.querySelector('img').style.objectFit=P.coverMode==='完整顯示'?'contain':'cover'
 }
}


const defaults={saveChat:true,...extraDefaults,...patDefaults,frames:{},onceDaily:false,manual:false,join:false,randomQuote:true,writing:'正在輸入…',night:'跟隨系統',hideGroups:[],you:'沈星回',me:'我',name:'星間來信',mode:'純隨機',groups:[],lo:3,hi:7,auto:false,interval:6,typing:true,receipt:true,mark:'圖形',readOnly:false,quote:true,time:'24 小時',audio:false,volume:15,out:'水滴',incoming:'星光',tap:'輕敲',mix:false,slim:false,immersive:false,theme:0,size:17,font:'系統',alpha:96,blur:0,light:100,radius:20,sent:themes[0][3],got:'#ffffff',mePic:'',youPic:'',wall:'',dailyPic:'',built:true,first:day(),intro:true,showCall:true,showAvatar:true}
const fresh=()=>({v:1,p:{...defaults},cards:starter(),messages:[],days:[],journal:[],letters:[],saved:[],pending:[],opened:[],custom:[],stickers:[]})
let db,S,P,here='',lastActive=Date.now(),quoted='',quotedPhoto='',slot='',page=1,find='',group='',kind='全部',tab='功能',selected=new Set(),tone,tm,hold,voice,track,callTimer,toastTimer,openDay=day()
function toast(t){const el=$('toast');($('dialog').open?$('dialog'):document.body).append(el);el.textContent=t;el.hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.hidden=true,2900)}
// 2.3: atomically store text and deduplicated media in bounded records.
// The previous 'main' record is removed only in the transaction that commits main23.
const STORE_HEAD='main23', CHUNK=256*1024, REF='~sl23~'
let storedHead=null, storedMedia=new Map(), saving=false, dirty=false, saveError='', lastSaveWarning=0
const pieces=s=>Math.max(1,Math.ceil(s.length/CHUNK))
const mediaKey=(id,n)=>'23:media:'+id+':'+n
const textKey=n=>'23:text:'+n
const mediaValue=v=>typeof v==='string'&&/^data:(image|audio)\/[\w.+-]+;base64,/.test(v)
function storageLabel(){
 const el=$('storageState')
 if(el)el.textContent=saveError?'未能儲存：'+saveError+'。請先備份，再重試。':saving||dirty?'儲存中…':'本機資料已儲存'
}
function reportSave(e){
 const reason=e?.name||'UnknownError'
 console.warn('Starletters storage:',reason)
 saveError=reason==='QuotaExceededError'?'空間不足':reason==='ConflictError'?'另一個分頁已更新資料，請先備份並重開':'瀏覽器儲存暫時失敗（'+reason+'）'
 storageLabel()
 if(Date.now()-lastSaveWarning>60000){lastSaveWarning=Date.now();toast('這次未能儲存，請先備份；可到「匯入與備份」重試')}
}
function startDB(){return new Promise((resolve,reject)=>{
 const req=indexedDB.open('stars-letter',1)
 req.onupgradeneeded=()=>req.result.createObjectStore('data')
 req.onerror=()=>reject(req.error)
 req.onsuccess=()=>{
  db=req.result
  db.onversionchange=()=>{db.close();db=null;reportSave({name:'InvalidStateError'})}
  const tx=db.transaction('data'),os=tx.objectStore('data'),q=os.get(STORE_HEAD)
  tx.onabort=()=>reject(tx.error||Error('讀取失敗'))
  q.onerror=()=>reject(q.error)
  q.onsuccess=()=>{
   const h=q.result
   if(!h){const legacy=os.get('main');legacy.onsuccess=()=>resolve(legacy.result);legacy.onerror=()=>reject(legacy.error);return}
   if(h.format!==23||!Number.isInteger(h.parts)||h.parts<1||!Array.isArray(h.media)){reject(Error('儲存索引有誤'));return}
   const read=(key,n)=>new Promise((res,rej)=>{
    const chunks=Array.from({length:n},(_,i)=>new Promise((r,j)=>{const x=os.get(key(i));x.onsuccess=()=>typeof x.result==='string'?r(x.result):j(Error('缺少儲存片段'));x.onerror=()=>j(x.error)}))
    Promise.all(chunks).then(a=>res(a.join('')),rej)
   })
   Promise.all([read(textKey,h.parts),...h.media.map(([id,n])=>read(i=>mediaKey(id,i),n))]).then(([json,...images])=>{
    const byId=new Map(h.media.map(([id],i)=>[id,images[i]]))
    const state=JSON.parse(json,(_,v)=>{
     if(typeof v!=='string'||!v.startsWith(REF))return v
     if(v.startsWith(REF+'s'))return v.slice(REF.length+1)
     const id=v.slice(REF.length+1)
     if(!byId.has(id))throw Error('找不到原始圖片')
     return byId.get(id)
    })
    storedHead=h;storedMedia=new Map(h.media.map(([id,n],i)=>[images[i],{id,n}]))
    resolve(state)
   }).catch(reject)
  }
 }
})}
function save(){
 dirty=true
 if(!db){reportSave({name:'InvalidStateError'});return}
 if(saving)return
 if(saveError.includes('另一個分頁'))return
 saving=true;dirty=false
 let tx
 try{
  const next=new Map()
  const persisted=S.p.saveChat===false?{...S,messages:S.messages.filter(m=>!m.sessionOnly||m.fav),pending:S.pending.filter(j=>S.messages.some(m=>m.id===j.id&&(!m.sessionOnly||m.fav)))}:{...S,messages:S.messages.filter(m=>!m.sessionOnly||m.fav),pending:S.pending.filter(j=>!S.messages.some(m=>m.id===j.id&&m.sessionOnly&&!m.fav))}
  const json=JSON.stringify(persisted,(_,v)=>{
   if(mediaValue(v)){
    let entry=next.get(v)||storedMedia.get(v)
    if(!entry)entry={id:uid(),n:pieces(v)}
    next.set(v,entry);return REF+'m'+entry.id
   }
   return typeof v==='string'&&v.startsWith(REF)?REF+'s'+v:v
  })
  const head={format:23,revision:uid(),parts:pieces(json),media:[...next.values()].map(({id,n})=>[id,n]),bytes:new Blob([json]).size+[...next.keys()].reduce((n,v)=>n+v.length,0)}
  tx=db.transaction('data','readwrite');const os=tx.objectStore('data')
  const finish=e=>{saving=false;dirty=true;reportSave(e)}
  let problem
  tx.onabort=()=>finish(problem||tx.error||{name:'AbortError'})
  tx.oncomplete=()=>{storedHead=head;storedMedia=next;saving=false;saveError='';storageLabel();if(dirty)save()}
  const check=os.get(STORE_HEAD)
  check.onsuccess=()=>{
   try{
    if((check.result?.revision||null)!==(storedHead?.revision||null)){problem={name:'ConflictError'};tx.abort();return}
    const write=(s,key)=>{for(let i=0;i<pieces(s);i++)os.put(s.slice(i*CHUNK,(i+1)*CHUNK),key(i))}
    for(const [v,{id,n}] of storedMedia)if(!next.has(v))for(let i=0;i<n;i++)os.delete(mediaKey(id,i))
    for(const [v,{id}] of next)if(!storedMedia.has(v))write(v,i=>mediaKey(id,i))
    write(json,textKey)
    for(let i=head.parts;i<(storedHead?.parts||0);i++)os.delete(textKey(i))
    os.put(head,STORE_HEAD)
    if(!storedHead)os.delete('main')
   }catch(e){problem=e;tx.abort()}
  }
  storageLabel()
 }catch(e){if(tx){try{tx.abort()}catch{}}saving=false;dirty=true;reportSave(e)}
}
async function storageUsage(){
 const el=$('storageUsage');if(!el)return
 const mb=n=>(n/1048576).toFixed(1)+' MB'
 const images=new Set()
 JSON.stringify(S,(_,v)=>{if(mediaValue(v)){images.add(v);return ''}return v})
 const n=[...images].reduce((a,v)=>a+v.length,0)
 let detail='唯一圖片／音效約 '+mb(n)+' · '+images.size+' 份；共 '+S.cards.length+' 張字卡、'+S.stickers.length+' 張貼圖、'+S.messages.length+' 則對話。'
 try{const e=await navigator.storage.estimate();if(e.quota)detail+=' 瀏覽器估計此網站已使用 '+mb(e.usage||0)+' / '+mb(e.quota)+'（非保證可用空間）。'}catch{}
 if(el.isConnected)el.textContent=detail
 storageLabel()
}
const allGroups=()=>[...new Set([...S.cards.map(c=>c.g),...S.custom])]
const enabled=c=>!P.hideGroups.includes(c.g)&&!c.off&&(!c.built||P.built)
function pool(mode=P.mode){return S.cards.filter(c=>enabled(c)&&(mode==='純隨機'||(mode==='自選混合'?P.groups.includes(c.g):mode==='我的字卡'?!c.built:c.g===mode)))}
function stamp(t){return new Date(t).toLocaleTimeString('en-US',{hour12:P.time.startsWith('12'),hour:'2-digit',minute:'2-digit',...(P.time.includes('秒')?{second:'2-digit'}:{})}).replace(/^24:/,'00:')}
function src(k){return P[k+'Pic']|| (k==='you'?'him.svg':'me.svg')}
function avatar(k,id=S.activeID){return `<img class="avatar" src="${esc(k==="you"&&person(id)?.pic||src(k))}" alt="">`}
function dark(hex){return parseInt(hex.slice(1,3),16)*.299+parseInt(hex.slice(3,5),16)*.587+parseInt(hex.slice(5,7),16)*.114<151?'#fff':'#382f51'}
function bubbleColor(hex,alpha){
 const color=/^#[0-9a-f]{6}$/i.test(hex)?hex:'#ffffff'
 const rgb=[1,3,5].map(i=>parseInt(color.slice(i,i+2),16))
 return `rgba(${rgb.join(',')},${Math.max(0,Math.min(100,Number(alpha)||0))/100})`
}
function paint(){
 document.body.classList.toggle('glass',P.glass)
 document.body.classList.toggle('night',P.night==='夜晚'||P.night==='跟隨系統'&&matchMedia('(prefers-color-scheme: dark)').matches);const root=document.documentElement,t=themes[P.theme]||themes[0];document.title=P.name;
 for(const [k,v] of Object.entries({a:t[1],li:t[2],font:P.font==='宋體'?'var(--ser)':P.font==='圓體'?'"Yuanti TC","Hiragino Maru Gothic ProN",system-ui':'var(--ui)',sent:P.sent,got:P.got,gotbg:bubbleColor(P.got,P.alpha),sentink:dark(P.sent),gotink:dark(P.got),alpha:P.alpha+'%',radius:P.radius+'px',size:P.size+'px'}))root.style.setProperty('--'+k,v)
 $('sky').style.backgroundImage=P.wall?'url("'+P.wall+'")':'url(sky.webp)'
 $('sky').style.backgroundPosition=P.wall&&P.frames.wall?'center':''
 $('sky').style.filter=(P.wall?'':t[5])+' blur('+P.blur+'px) brightness('+P.light+'%)'
 $('sky').style.transform=P.blur?'scale(1.06)':'none'
}
function chrome(){
 const nav=(a,t,k,n='',active=false)=>`<button class="nav ${active?'active':''}" data-a="${a}">${ic(k)}${t}<em>${n}</em></button>`
 $('side').innerHTML=`<div class="logo"><img src="icon.png" alt=""><div><h1>${esc(P.name)}</h1><span>LETTERS FROM STARS</span></div></div>`+
 nav('chat','聊天室','chat','',true)+nav('today','今日狀態','star')+nav('searchPage','搜尋對話','search')+nav('cards','我的字卡','cards',pool('純隨機').length)+nav('heart','心動收藏','heart',S.messages.filter(m=>m.fav).length||'')+nav('mail','信箱','mail')+nav('diary','心情手帳','book')+'<div class="sep"></div>'+nav('days','重要日','days')+nav('tools','星光工具箱','tools')+'<div class="grow"></div>'+nav('look','外觀設定','palette')+nav('settings','聊天設定','gear')+nav('rates','機率設定','chart')+nav('data','匯入與備份','db')+'<div class="sidefoot">'+ic('lock',14)+'資料只存於此瀏覽器</div>'
 $('top').hidden=P.immersive
 $('top').innerHTML=ib('menu','選單','menu','','mobile')+`<button class="identity" data-a="profile">${avatar('you')}<div class="who">${esc(whoName())}<small id="status">${esc(S.statusText)}</small></div></button><div class="fill"></div><button class="mode" data-a="mode">${ic('cards',18)}${esc(P.mode).slice(0,24)}${ic('down',15)}</button>`+(P.showCall?ib('call','模擬通話','call','','wide'):'')+ib('look','外觀設定','palette','','wide')+ib('settings','聊天設定','gear','','plain')
 $('quick').innerHTML=(P.manual?b('speak','說話','chat','speak'):'')+(P.immersive?b('unhide','顯示頂欄','menu'):'')+(track?b('music',$('music').paused?'播放音樂':'音樂播放中','music'):'')+(P.slim?'':b('cards','字卡庫','cards')+b('tap','拍一拍','tap')+b('mode',P.manual?'手動回覆':'自動回覆','star'))
 $('send').querySelector('[data-a=photo]').hidden=P.slim
 $('send').querySelector('[data-a=call]').hidden=!P.showCall
 if(callState){
  if(!P.showCall)endCall()
  else setCallBackground()
 }
}
const holidays={'01-01':'新年快樂','02-14':'情人節快樂','12-25':'聖誕快樂','12-31':'一起跨年'}
function dailyInfo(d=day()){
 let n=dailyNotes[((dateIndex(d)-dateIndex(P.first))%dailyNotes.length+dailyNotes.length)%dailyNotes.length].slice()
 const event=S.days.find(x=>x.date===d||x.year&&x.date.slice(5)===d.slice(5))
 if(event||holidays[d.slice(5)]){n[0]=event?event.t:holidays[d.slice(5)];n[1]='特別的日子，要在日曆上畫一顆星。\n這一顆，留給我們。'}
 return n
}
function add(t,mine=false,extra={}){
 const m={id:uid(),t,mine,at:Date.now(),identity:mine?"":S.activeID,...extra,...(P.saveChat===false?{sessionOnly:true}:{})};S.messages.push(m);return m
}
let view=65
function quoteContent(t,p){return goodPic(p)?'<img class="quote-image" src="'+esc(p)+'" alt="被引用的圖片">':esc(t)}
function chat(bottom=false){
 const stream=$('stream'),near=stream.scrollHeight-stream.scrollTop-stream.clientHeight<110,old=stream.scrollTop
 let prev=null,mark='',html=S.messages.length>view?'<center>'+b('older','載入較早的訊息','','soft')+'</center>':''
 for(const m of S.messages.slice(-view)){
  const d=day(m.at)
  if(mark!==d&&(d!==day()||mark))html+='<div class="day">'+(d===day()?'今天':d)+'</div>'
  mark=d
  if(isPat(m)){prev=null;html+=patLine(patLabel(m),m.mine?P.markOut:P.markIn,m.id,m.fav);continue}
  const merged=P.mergeFaces&&prev&&m.mine===prev.mine&&m.identity===prev.identity&&m.at-prev.at<120000&&day(prev.at)===d
  prev=m
  html+=`<div class="line ${merged?'merged':''} ${m.mine?'mine':''}">${P.showAvatar?avatar(m.mine?'me':'you',m.identity||''):''}<button class="bubble" data-a="message" data-i="${m.id}" aria-label="${esc(m.t)}，訊息選單">${m.quote||m.quotePhoto?'<cite>'+quoteContent(m.quote,m.quotePhoto)+'</cite>':''}${m.photo?'<img src="'+esc(m.photo)+'" alt="照片">':esc(m.t)}${m.fav?'<span class="fav">♥</span>':''}</button><span class="tiny">${P.time==='隱藏'?'':stamp(m.at)}${m.mine&&m.read&&P.receipt?(P.mark==='圖形'?ic('tick',16):' 已讀'):''}</span></div>`
 }
 $('log').innerHTML=html
 const scroll=()=>stream.scrollTop=stream.scrollHeight
 if(bottom||near){scroll();for(const im of $('log').querySelectorAll('img'))im.onload=()=>{if(im.parentNode.classList.contains('bubble'))scroll()}}else stream.scrollTop=old
}
function render(){paint();chrome();daily();chat(true);showTyping()}
let typingSnapshot=[]
function showTyping(job=S.pending[0],now=Date.now()){
 const active=!!job&&P.typing&&!job.skip&&job.at-now<3500
 const indicator=$('typing'),status=$('status')
 if(status)status.textContent=active?P.writing:S.statusText
 if(!active){indicator.hidden=true;return}
 const name=whoName(),message=P.writing||'正在輸入…'
 const snapshot=[name,message,P.showAvatar,person(S.activeID)?.pic||src('you')]
 if(!indicator.hidden&&snapshot.every((v,i)=>v===typingSnapshot[i]))return
 typingSnapshot=snapshot
 const markup=`${P.showAvatar?avatar('you'):''}<span>${esc(name)} ${esc(message)}</span><span class="typing-dots" aria-hidden="true"><i></i><i></i><i></i></span>`
 // Only follow a new typing indicator if the reader is already at the bottom.
 const stream=$('stream'),near=stream.scrollHeight-stream.scrollTop-stream.clientHeight<110
 indicator.innerHTML=markup;indicator.hidden=false
 if(near)stream.scrollTop=stream.scrollHeight
}
const audioContext=()=>{try{tone??=new (window.AudioContext||window.webkitAudioContext)();if(tone.state==='suspended')tone.resume()}catch{}}
function beep(type,preview=false){
 if(!P.audio&&!preview)return
 if(P[type+'Clip']){let a=new Audio(P[type+'Clip']);a.volume=P.volume/100;a.play().catch(()=>toast('無法播放這個音檔'));return}
 if(!tone)return;let o=tone.createOscillator(),g=tone.createGain(),now=tone.currentTime
 const f=({'水滴':520,'星光':940,'輕敲':320})[P[type]]||520;o.frequency.setValueAtTime(f,now);o.frequency.exponentialRampToValueAtTime(f*1.38,now+.09);g.gain.setValueAtTime(.0001,now);g.gain.exponentialRampToValueAtTime(P.volume/420+.0001,now+.01);g.gain.exponentialRampToValueAtTime(.0001,now+.25);o.connect(g).connect(tone.destination);o.start();o.stop(now+.27)
}
const baseRates = Object.freeze({
  one:75, two:20, three:5, pat:3, sticker:20, emoji:20, before:50, cite:30, skip:15,
  switcher:30, mood:80, incoming:25, hang:35,
  statusMin:1, statusMax:8, callMin:15, callMax:60, quiet:1, outdoor:1, miss:1
})
const counts=['one','two','three']
const bounds=k=>k.startsWith('status')?[1,24]:k.startsWith('call')?[1,180]:[0,100]
const clampRate=(k,v)=>Math.max(bounds(k)[0],Math.min(bounds(k)[1],Math.round(v)))
const pct=(n)=>Math.random()*100<n
const between=(min,max)=>min+(max-min)*Math.random()
function burst(r){
 const x=Math.random()*100
 return x<r.one?1:x<r.one+r.two?2:3
}
function rebalance(r,k,v,anchor){
 // Keep the last adjustment in place where possible, so any split can be set in two moves.
 const others=counts.filter(x=>x!==k)
 const keep=others.includes(anchor)?anchor:(k==='one'?'three':others[0])
 r[k]=v
 r[keep]=Math.min(r[keep],100-v)
 r[others.find(x=>x!==keep)]=100-v-r[keep]
}
function prepareRates(s){
 upgrade(s)
 installCardPack22(s)
 const p=s.p, old=p.rates
 for(const k of Object.keys(patDefaults))if(typeof p[k]!=='string')p[k]=patDefaults[k]
 p.onceDaily=p.onceDaily===true
 p.frames=cleanFrames(p.frames)
 for(const theme of s.saved)if(theme?.style)theme.style.frames=cleanFrames(theme.style.frames)
 for(const v of Array.isArray(s.identities)?s.identities:[])if(v?.frame)v.frame=cleanFrame(v.frame)
 const r={...baseRates}
 if(old){
  for(const k in r)if(Number.isFinite(old[k]))r[k]=clampRate(k,old[k])
  if(r.one+r.two+r.three!==100)for(const k of counts)r[k]=baseRates[k]
  r.statusMax=Math.max(r.statusMin,r.statusMax)
  r.callMax=Math.max(r.callMin,r.callMax)
 }else{
  p.randomQuote=true
  delete p.repeat
 }
 if(!r.quiet&&!r.outdoor&&!r.miss)r.quiet=1
 p.rates=r
 s.identities=Array.isArray(s.identities)?s.identities.filter(v=>goodID(v?.id)&&typeof v.name==='string'&&(!v.pic||goodPic(v.pic))):[]
 if(!s.identities.some(v=>v.id===s.activeID))s.activeID=''
 s.moods=Object.fromEntries(Object.entries(s.moods||{}).filter(([d,v])=>/^\d{4}-\d{2}-\d{2}$/.test(d)&&typeof v==='string'))
 if(typeof s.statusText!=='string')s.statusText=''
 for(const k of ['nextStatus','nextCall'])if(!Number.isFinite(s[k]))s[k]=0
}
const person=id=>S.identities.find(x=>x.id===id)
const whoName=()=>person(S.activeID)?.name||P.you
function chooseIdentity(){
 if(!S.identities.length||!pct(P.rates.switcher))return
 S.activeID=rand(['',...S.identities.map(z=>z.id)])
 chrome()
}
function randomCard(){
 const c=rand(pool())
 if(!c)return null
 const extra=P.join&&!c.photo?rand(pool().filter(v=>!v.photo)):null
 return {t:c.t+(extra?rand(['，',' ','…'])+extra.t:''),photo:c.photo||''}
}
function replyCard(first){
 const c=randomCard()
 if(!c)return false
 const r=P.rates
 if(first){
  chooseIdentity()
  if(pct(r.pat)){add(patText(false),false,{kind:'pat'});beep('tap')}
 }
 const q=P.randomQuote&&pct(r.cite)?rand(S.messages.filter(x=>x.mine&&!isPat(x)).slice(-10)):null
 const faces=S.cards.filter(x=>x.g==='表情'&&!x.photo&&enabled(x))
 const em=faces.length&&pct(r.emoji)?rand(faces).t:''
 const combine=em&&P.mix&&!c.photo
 if(combine)c.t=pct(r.before)?em+' '+c.t:c.t+' '+em
 add(c.t,false,{photo:c.photo,quote:q?.t||'',quotePhoto:q?.photo||''})
 if(em&&!combine)add(em)
 if(S.stickers.length&&pct(r.sticker))add('貼圖',false,{photo:rand(S.stickers)})
 beep('incoming')
 return true
}
const moodList=['🌙 平靜','☀️ 開心','🫧 放空','🤍 想你','🍞 滿足','☁️ 犯睏','✨ 期待']
const statusGroups=[
 ['quiet',['在窗邊看書','趴在桌上小睡','在整理舊信','正在烤麵包']],
 ['outdoor',['在天台吹風','沿著海邊散步','路過花店','在看天邊的月亮']],
 ['miss',['在等你','聽到一首歌，想起你','剛把想說的話寫進信裡','在想下次見面的事']]
]
function pickStatus(r){
 let x=Math.random()*(r.quiet+r.outdoor+r.miss)
 for(const [k,list] of statusGroups){x-=r[k];if(x<0)return rand(list)}
 return '在等流星'
}
function planStatus(now){S.nextStatus=now+3600000*between(P.rates.statusMin,P.rates.statusMax)}
function planCall(now){S.nextCall=now+60000*between(P.rates.callMin,P.rates.callMax)}
function atmosphere(now,allowCalls=true){
 let dirty=false
 if(!Object.hasOwn(S.moods,day())){
  S.moods[day()]=pct(P.rates.mood)?chooseLine('feelings',rand(moodList)):''
  dirty=true
 }
 if(!S.statusText||now>=S.nextStatus){
  S.statusText=chooseLine('activities',pickStatus(P.rates))
  planStatus(now);dirty=true
 }
 if(!S.nextCall){planCall(now);dirty=true}
 if(allowCalls&&now>=S.nextCall&&!callState&&!dialog.open&&!document.hidden&&!S.pending.length&&document.activeElement!==$('draft')){
  planCall(now);dirty=true
  if(P.showCall&&pct(P.rates.incoming)&&pool().length){beep('incoming');show('ring')}
 }
 if(dirty){save();daily()}
}
let callState=null
function setCallBackground(){
 const panel=$('callPanel')
 panel.style.backgroundImage=P.callPic?'linear-gradient(180deg,#17162e70,#17162ed9),url("'+P.callPic+'")':''
}
function callClock(ms){
 const n=Math.max(0,Math.floor(ms/1000))
 return (n>=3600?pad(Math.floor(n/3600))+':':'')+pad(Math.floor(n/60)%60)+':'+pad(n%60)
}
function tickCall(now=Date.now()){
 if(!callState)return
 const clock=$('callClock'),line=$('callCaption')
 if(clock)clock.textContent=callClock(now-callState.started)
 if(now>=callState.next){
  callState.line=randomCard()?.t||''
  callState.next=now+6000
  if(line)line.textContent=callState.line
 }
}
function drawCall(){
 const panel=$('callPanel'),c=callState
 if(!c){panel.hidden=true;panel.innerHTML='';return}
 panel.className='call-panel '+c.size
 panel.hidden=false
 setCallBackground()
 const clock='<span class="call-clock"><i></i><span id="callClock">'+callClock(Date.now()-c.started)+'</span></span>'
 const image='<img class="call-avatar" src="'+esc(c.pic)+'" alt="">'
 const end=ib('callEnd','結束通話','hang','','call-end')
 if(c.size==='chip'){
  panel.innerHTML='<button class="call-chip-main" data-a="callFloat" aria-label="展開通話">'+image+clock+'</button>'+end
 }else{
  panel.innerHTML='<div class="call-bar">'+clock+'<div class="call-controls">'+ib(c.size==='full'?'callFloat':'callFull',c.size==='full'?'縮小為浮窗':'放大通話',c.size==='full'?'shrink':'expand','','call-control')+ib('callMini','最小化','minimize','','call-control')+'</div></div><div class="call-person">'+image+'<strong>'+esc(c.name)+'</strong><div class="call-wave" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div></div><p id="callCaption">'+esc(c.line)+'</p><div class="call-bottom">'+end+'</div>'
 }
}
function setCallSize(size){if(!callState)return;if(size==='full')$('draft').blur();callState.size=size;drawCall()}
function endCall(){
 clearInterval(callTimer);callTimer=null;callState=null;drawCall()
 if(S&&P){planCall(Date.now());save()}
}
function startCall(incoming){
 if(callState){setCallSize('full');return}
 if(!P.showCall)return
 if(!pool().length)return toast('請先選擇有字卡的模式')
 if(!incoming&&pct(P.rates.hang)){show('hangup');return}
 if(dialog.open)close()
 $('draft').blur()
 const now=Date.now()
 callState={started:now,next:now+6000,line:randomCard()?.t||'',name:whoName(),pic:person(S.activeID)?.pic||src('you'),size:'full'}
 planCall(now);save();drawCall()
 clearInterval(callTimer);callTimer=setInterval(tickCall,1000)
}

function send(t,photo='',tap=false){
 if(!P.manual&&!pool().length){show('mode');toast('這個卡池是空的，先選一個有字卡的模式吧');return false}
 const m=add(t,true,tap?{kind:'pat'}:{photo,quote:quoted,quotePhoto:quotedPhoto});if(!tap){quoted='';quotedPhoto='';$('quote').hidden=true}
 if(!P.manual)queue(m.id)
 beep(tap?'tap':'out');lastActive=Date.now();chat(true);save();return true
}
function queue(id){
 const time=(+P.lo+Math.random()*(P.hi-P.lo))*1000
 const at=Math.max(Date.now()+time,(S.pending.at(-1)?.at||0)+350)
 S.pending.push({id,at,skip:P.readOnly&&pct(P.rates.skip),extra:burst(P.rates)-1,first:true})
}
function pulse(){
 if(!P||document.hidden)return
 const changedDay=day()!==openDay
 if(changedDay){openDay=day();daily();chrome()}
 let now=Date.now(),job=S.pending[0]
 atmosphere(now)
 if(changedDay&&!$('draft').value&&document.activeElement!==$('draft'))openDaily()
 if(job&&now>=job.at){
  S.pending.shift();let m=S.messages.find(m=>m.id===job.id)
  if(m)m.read=true;else if(job.id==="speak")S.messages.forEach(x=>{if(x.mine)x.read=true})
  if(!job.skip&&(m||job.id==="speak"||job.id==="proactive")){
   if(replyCard(job.first!==false)){
    if(job.extra>0)S.pending.unshift({id:job.id,at:now+1050,extra:job.extra-1,first:false})
   }
   else toast('目前沒有啟用的字卡')
  }
  lastActive=now;save();chat();job=S.pending[0]
 }else if(!job&&P.auto&&now-lastActive>=60000*P.interval&&!$('dialog').open){
  lastActive=now;if(pool().length){S.pending.push({id:'proactive',at:now,first:true,extra:burst(P.rates)-1});save()}
 }
 showTyping(job,now)
}
$('send').onsubmit=e=>{e.preventDefault();audioContext();const d=$('draft');if(d.value.trim()&&send(d.value.trim())){clearTimeout(draftTimer);draftTimer=null;S.draft=d.value='';save();d.style.height='';d.focus()}}
let draftTimer
$('draft').oninput=e=>{let d=e.target;S.draft=d.value;clearTimeout(draftTimer);draftTimer=setTimeout(()=>{draftTimer=null;save()},450);d.style.height='auto';d.style.height=d.scrollHeight+'px'}
$('draft').onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing&&!matchMedia('(pointer:coarse)').matches){e.preventDefault();$('send').requestSubmit()}}

const titles={entrySettings:'入場密碼',patSettings:'拍一拍設定',crop:'調整圖片',rates:'機率設定',identities:'對方的形象',moods:'心情日曆',ring:'模擬來電',hangup:'模擬通話',mode:'回覆模式',cards:'我的字卡',edit:'編輯字卡',new:'新增字卡',import:'批次匯入',review:'確認匯入',heart:'心動收藏',message:'訊息選單',letter:'今日來信',mail:'星間信箱',read:'讀信',compose:'寄給未來',tools:'星光工具箱',days:'重要日',diary:'心情手帳',settings:'聊天設定',look:'外觀設定',data:'匯入與備份',stats:'聊天統計',choice:'幫我抉擇',luck:'今日星籤',music:'音樂播放器',call:'視訊通話',emoji:'表情與貼圖',more:'更多功能',image:'儲存圖片',profile:'暱稱與頭像',restore:'還原完整備份',settingsClip:'音效',choose:'選取對話',detail:'來信內容',saved:'主題收藏',group:'管理分組'}
let historyStack=[],candidate=[],backup,editID='',batchText='',batchGroup='',imageURL='',currentLetter=null,decision='',pickedGroup='',draftAnswer='',editReturn=0
const content=$('content'),dialog=$('dialog')
function close(){cardObserver?.disconnect();crop=null;dialog.close();historyStack=[];here='';chrome()}
function back(){if(!historyStack.length)return close();const [name,y]=historyStack.pop();show(name,false);dialog.scrollTop=y}
$('back').onclick=back;$('close').onclick=close;dialog.oncancel=()=>{crop=null;here='';historyStack=[];chrome()}
function show(name,push=true){
 cardObserver?.disconnect()
 if(dialog.open&&here&&here!==name&&push)historyStack.push([here,dialog.scrollTop])
 if(name!=='crop')crop=null
 if(name!=='arrival')clearTimeout(arrivalTimer)
 dialog.dataset.page=name
 here=name;$('title').textContent=titles[name]||'星間來信';$('back').style.visibility=historyStack.length?'visible':'hidden';content.innerHTML=pages[name]();if(!dialog.open)dialog.showModal();dialog.scrollTop=0
 decorate()
 if(name==='searchPage'){hitLimit=40;drawHits()}
 if(name==='patSettings')previewPat()
 if(name==='crop')bindCrop()
 if(name==='cards')listCards()
 if(name==='data')storageUsage()
}
function refresh(){const y=dialog.scrollTop;show(here,false);dialog.scrollTop=y}
function options(arr,v){return arr.map(x=>`<option ${x===v?'selected':''} value="${esc(x)}">${esc(x)}</option>`).join('')}
function input(id,title,v='',type='text',max=50){return `<label>${title}<input id="${id}" type="${type}" maxlength="${max}" value="${esc(v)}"></label>`}
function field(k,label,type='text'){return `<label>${label}<input data-key="${k}" type="${type}" maxlength="20" value="${esc(P[k])}"></label>`}
const toggle=(k,l,desc='')=>`<label class="item"><span class="fill">${l}${desc?'<small>'+desc+'</small>':''}</span><input data-key="${k}" type="checkbox" ${P[k]?'checked':''}></label>`
const select=(k,l,arr)=>`<label>${l}<select data-key="${k}">${options(arr,P[k])}</select></label>`
const range=(k,l,min,max,u)=>`<label class="box">${l}　<span class="tag">${P[k]}${u}</span><input type="range" data-key="${k}" min="${min}" max="${max}" data-unit="${u}" value="${P[k]}"></label>`
const tiles=arr=>'<div class="grid">'+arr.map(([a,t,k])=>b(a,t,k,'tile')).join('')+'</div>'
const strip=h=>'<div class="strip">'+h+'</div>'
const visibleCard=c=>kind==='全部'||kind==='自建'&&!c.built||kind==='內建'&&c.built||kind==='停用'&&!enabled(c)
let cardObserver=null
function listCards(append=false){
 cardObserver?.disconnect()
 const arr=S.cards.filter(c=>visibleCard(c)&&(!group||c.g===group)&&c.t.toLowerCase().includes(find.toLowerCase()))
 const listing=$('listing'),count=Math.min(arr.length,page*35)
 const previous=append?listing.querySelectorAll('.card-row').length:0
 $('count').textContent='已顯示 '+count+' / '+arr.length+' 張 · 啟用 '+arr.filter(enabled).length
 const rows=arr.slice(previous,count).map(c=>`<div class="item card-row"><div class="fill ${enabled(c)?'':'disabled'}">${c.photo?'<img loading="lazy" src="'+esc(c.photo)+'" alt="">':''}${esc(c.t)}<small>${esc(c.g)} · ${c.built?'內建':'自建'}</small></div>${ib('switch',c.off?'恢復':'停用',c.off?'off':'eye',c.id)}${ib('edit','編輯','edit',c.id)}${ib('delcard','刪除','del',c.id)}</div>`).join('')
 if(!append)listing.innerHTML=rows
 else{listing.querySelector('#cardMore')?.remove();listing.insertAdjacentHTML('beforeend',rows)}
 if(!arr.length)listing.innerHTML=note('這裡還沒有符合的字卡。')
 if(count<arr.length){
  listing.insertAdjacentHTML('beforeend','<div id="cardMore">'+b('nextpage','載入更多…','','soft full')+'</div>')
  if('IntersectionObserver' in window){cardObserver=new IntersectionObserver(entries=>{
   if(here==='cards'&&entries.some(e=>e.isIntersecting)&&$('cardMore')){page++;listCards(true)}
  },{root:dialog,rootMargin:'0px 0px 180px 0px'});cardObserver.observe($('cardMore'))}
 }
}
function chooseGroup(g){return `<label>分組<select id="groupSelect">${options([...new Set([g,...allGroups(),'未分組'].filter(Boolean))],g)}</select></label>`+input('groupName','或填寫新分組名稱','','text',32)}
function editor(){
 const c=S.cards.find(x=>x.id===editID)
 return `<label>${c?'字卡內容':'每行一張，也可以一次貼上很多句'}<textarea id="editText" rows="5" placeholder="輸入回覆內容…">${esc(c?.t||draftAnswer)}</textarea></label>`+chooseGroup(c?.g||group||'未分組')+b('savecard','儲存字卡','','primary full')+note('修改內建卡後，該張會歸入自建字卡。')
}
const item=(a,t,k,id='')=>`<button class="item" data-a="${a}" data-i="${esc(id)}">${ic(k)}<span class="fill">${esc(t)}</span>${ic('down',16)}</button>`
const avatarFields=()=>['you','me'].map(k=>box(row(avatar(k,'')+'<strong class="fill">'+(k==='you'?'對方':'自己')+'</strong>'+b('upload','換頭像','photo','soft small',k+'Pic')+(P[k+'Pic']?b('adjustPic','調整','','soft small',k+'Pic')+b('clearPic','重設','','small',k+'Pic'):''))+field(k,'暱稱'))).join('')
let anchorRate='',rateTab='回覆'
const rateTabs=['回覆','互動','狀態','通話']
const tint=['#8866be','#d6809a','#499f9b']
function control(k,name,unit='%',info=''){
 const [min,max]=bounds(k),v=P.rates[k],i=counts.indexOf(k)
 return '<div class="rline"><div class="rhead"><label for="s-'+k+'">'+(i<0?'':'<i style="background:'+tint[i]+'"></i>')+name+'</label>'+
 '<div class="rnum"><input type="number" aria-label="'+name+'數值" inputmode="numeric" id="n-'+k+'" min="'+min+'" max="'+max+'" data-rate="'+k+'" value="'+v+'"><span>'+unit+'</span></div></div>'+
 '<input type="range" id="s-'+k+'" min="'+min+'" max="'+max+'" data-rate="'+k+'" value="'+v+'">'+
 (info?'<small>'+esc(info)+'</small>':'')+'</div>'
}
const portion=()=>counts.map((k,i)=>'<span id="p-'+k+'" style="width:'+P.rates[k]+'%;background:'+tint[i]+'"></span>').join('')
const section=(title,icon,inside)=>'<div class="box rates"><h3>'+ic(icon,19)+title+'</h3>'+inside+'</div>'
function rateContent(){
 const r=P.rates
 if(rateTab==='回覆')return section('每次回幾則字卡','cards',
 '<div class="portion">'+portion()+'</div>'+counts.map((k,i)=>control(k,['一則','兩則','三則'][i])).join('')+
 note('三項合計 100%。調整時會盡量保留你上次改的那一項。貼圖和額外表情另計。'))+
 section('已讀與引用','chat',toggle('readOnly','偶爾已讀不回')+
 (P.readOnly?control('skip','略過回覆') :note('已關閉，每次都會回覆。'))+
 toggle('randomQuote','對方引用我的訊息')+
 (P.randomQuote?control('cite','引用機率','%','每則字卡獨立抽取，隨機引用你最近十則訊息之一。'):''))
 if(rateTab==='互動')return section('拍一拍與貼圖','tap',
 control('pat','對方拍一拍','%','每輪回覆判斷一次。')+
 control('sticker','附上貼圖','%',S.stickers.length?'每則字卡各抽一次，從共用貼圖庫隨機選。':'貼圖庫還是空的，加入圖片後生效。')+b('otherStickers','管理對方的貼圖','photo','soft full'))+
 section('Emoji','emoji',control('emoji','附上 Emoji','%','每則字卡各抽一次，從已啟用的「表情」組抽取。')+
 toggle('mix','混合模式','開啟時附在文字前後，關閉時單獨發送。圖片卡一律分開傳送。')+
 control('before','混合時放在前面')+'<small id="afterEmoji">放在後面 '+(100-r.before)+'%</small>')+
 section('暱稱與頭像','heart',control('switcher','隨機切換形象','%','設有多個形象時，每輪回覆前從全部形象隨機選一個，仍是同一個聊天室。')+item('identities','管理形象 · '+(1+S.identities.length),'edit'))
 if(rateTab==='狀態')return section('狀態更新','moon',
 note('每次從設定的時數範圍隨機決定下次更新時間。')+control('statusMin','最短間隔','小時')+control('statusMax','最長間隔','小時'))+
 section('狀態分組權重','chart',note('先按權重抽分組，再抽組內狀態。數字相同時機會相等。')+control('quiet','居家時光','份')+control('outdoor','出門走走','份')+control('miss','想念你','份'))+
 section('心情日曆','days',control('mood','當天出現心情')+'<small id="skipMood">跳過 '+(100-r.mood)+'%。每天首次打開時決定，調整後從明天生效。</small>'+item('moods','查看心情日曆','days'))
 return section('模擬來電','call',toggle('showCall','啟用模擬通話','僅在網頁開啟、聊天室位於前景時模擬來電。')+
 control('incoming','每次檢查時來電')+control('callMin','最短檢查間隔','分鐘')+control('callMax','最長檢查間隔','分鐘'))+
 section('撥出電話','chat',control('hang','對方掛斷','%','只在你撥出時判斷。接通後以字卡模擬對話。'))
}
function ratesPage(){
 return '<div class="tabs rateTabs">'+rateTabs.map(x=>b('rateTab',x,'',rateTab===x?'on':'',x)).join('')+'</div>'+
 '<div class="rsub"><small>拖動或輸入數字，自動儲存</small>'+b('resetRates','恢復預設','','soft small')+'</div>'+rateContent()
}
function rateEdit(el,final){
 const k=el.dataset.rate,r=P.rates
 if(!Object.hasOwn(baseRates,k))return
 if(el.value===''&&!final)return
 if(!final&&el.type==='number'&&(Number(el.value)<bounds(k)[0]||Number(el.value)>bounds(k)[1]))return
 const v=el.value===''?r[k]:clampRate(k,Number(el.value))
 if(counts.includes(k)){
  rebalance(r,k,v,anchorRate)
  if(final)anchorRate=k
 }else r[k]=v
 if(!r.quiet&&!r.outdoor&&!r.miss){r[k]=1;if(final)toast('至少保留一組狀態')}
 for(const group of ['status','call']){
  if(k===group+'Min')r[group+'Max']=Math.max(v,r[group+'Max'])
  if(k===group+'Max')r[group+'Min']=Math.min(v,r[group+'Min'])
 }
 for(const key in r){
  for(const id of ['s-','n-']){
   const input=$(id+key)
   if(input&&(input!==el||final))input.value=r[key]
  }
  if($('p-'+key))$('p-'+key).style.width=r[key]+'%'
 }
 if($('skipMood'))$('skipMood').textContent='跳過 '+(100-r.mood)+'%。每天首次打開時決定，調整後從明天生效。'
 if($('afterEmoji'))$('afterEmoji').textContent='放在後面 '+(100-r.before)+'%'
 if(final){
  if(k.startsWith('status'))planStatus(Date.now())
  if(k.startsWith('call'))planCall(Date.now())
  save()
 }
}
function identitiesPage(){
 return note('選擇目前的形象。只有一個形象時不會隨機切換。')+
 [{id:'',name:P.you,pic:src('you')},...S.identities].map(x=>'<div class="item"><button class="fill" data-a="useID" data-i="'+x.id+'"><img class="avatar" alt="" src="'+esc(x.pic||src('you'))+'">'+esc(x.name)+(x.id===S.activeID?' ✓':'')+'</button>'+
 (x.id?(x.pic?ib('adjustID','調整頭像','palette',x.id):'')+ib('picID','換頭像','photo',x.id)+ib('nameID','改暱稱','edit',x.id)+ib('delID','移除形象','del',x.id):b('profile','編輯','','soft small'))+'</div>').join('')+b('addID','新增形象','more','soft full')
}
function resetRates(){
 if(!confirm('恢復所有機率、間隔、分組權重與相關開關的預設值？聊天和字卡都會保留。'))return
 P.rates={...baseRates}
 for(const k of ['mix','randomQuote','readOnly','showCall'])P[k]=defaults[k]
 anchorRate='';planStatus(Date.now());planCall(Date.now());update();toast('已恢復預設機率')
}


function settings(){
 const list=['功能','節奏','音效','顯示','暱稱']
 let s='<div class="tabs">'+list.map(t=>b('tab',t,'',t===tab?'on':'',t)).join('')+'</div>'
 s+=item('rates','機率設定','chart')+item('entrySettings','入場密碼','lock')
 if(tab==='功能')return s+item('arrivalSettings','開場與狀態字卡','star')+item('patSettings','拍一拍設定','tap')+manualSwitch()+toggle('randomQuote','對方引用我的訊息','有機會隨機引用你最近十則訊息之一。')+toggle('join','連句','隨機合併兩張文字卡。')+toggle('quote','引用回覆','長按聊天氣泡直接引用；輕點仍可開啟訊息選單。')+toggle('receipt','已讀回執')+(P.receipt?select('mark','已讀樣式',['圖形','文字']):'')+toggle('readOnly','偶爾已讀不回','開啟後每次有 '+P.rates.skip+'% 機會略過回覆。')+toggle('typing','正在輸入')+field('writing','輸入中提示文字')+select('time','訊息時間',['24 小時','24 小時含秒','12 小時','12 小時含秒','隱藏'])+toggle('showCall','模擬通話','純文字模擬，不會使用相機與麥克風。')
 if(tab==='節奏')return s+range('lo','最短等待',0,60,' 秒')+range('hi','最長等待',0,120,' 秒')+toggle('auto','主動傳來消息','網頁開啟且正在聊天畫面時生效。')+(P.auto?range('interval','閒置多久後開始',1,120,' 分鐘'):'')+toggle('mix','混合模式','附加的 Emoji 與文字一起發送。')
 if(tab==='音效')return s+toggle('audio','訊息提示音')+range('volume','音量',0,100,'%')+['out','incoming','tap'].map((k,i)=>box(select(k,['送出訊息','收到訊息','拍一拍'][i],['水滴','輕敲','星光'])+row(b('test','試聽','music','soft',k)+b('clip','本機音效','','soft',k)+(P[k+'Clip']?b('clearPic','移除自訂','','red',k+'Clip'):'')))).join('')
 if(tab==='顯示')return s+select('night','介面明暗',['白天','夜晚','跟隨系統'])+item('arrivalSettings','開場與狀態字卡','star')+toggle('intro','開站時顯示開場頁')+(P.intro?toggle('onceDaily','每天只彈出一次','關閉時，每次重新開啟網頁都會顯示。'):'')+item('letter','預覽今日來信','mail')+toggle('immersive','沉浸模式','隱藏聊天頂欄')+toggle('slim','收起底部工具列')+toggle('showAvatar','顯示雙方頭像')+b('look','外觀設定','palette','soft full')
 return s+avatarFields()+field('name','網站名稱')
}
const visualKeys=['coverShape','glass','coverMode','arrivalPic','dayPic','callPic','frames','theme','size','font','wall','dailyPic','blur','light','sent','got','radius','alpha','showAvatar','mePic','youPic']
const pages={entrySettings:()=>note('入場密碼適用於每個訪客；記住裝置只存在於目前瀏覽器。')+box(input('entryNew','新密碼（至少 8 字元）','','password',128)+input('entryAgain','再次輸入','','password',128)+b('entryChange','產生密碼更新檔','lock','primary full')+note('將下載的 entry-config.js 上傳至 GitHub 倉庫根目錄，替換同名檔案。發布後新密碼才會對所有裝置生效。')+'<a class="soft full" href="https://github.com/jieonegogo/starletters/upload/main" target="_blank" rel="noopener noreferrer">開啟 GitHub 上傳頁</a>')+b('entryLock','鎖定並重新登入','lock','soft full')+note('前端密碼僅用於阻擋偶然訪客，並非真正的帳號驗證或資料加密。'),patSettings,crop:cropPage,
 rates:ratesPage,identities:identitiesPage,
 moods:()=>Object.keys(S.moods).sort().reverse().map(d=>box(row('<strong class="fill">'+esc(d)+'</strong>'+esc(S.moods[d]||'今天留白')))).join(''),
 ring:()=>'<div class="call">'+avatar('you')+'<h2>'+esc(whoName())+'</h2><p>邀請你通話</p>'+acts(b('chat','拒接','','red')+b('answerCall','接聽','call','primary'))+'</div>',
 hangup:()=>'<div class="call">'+avatar('you')+'<h2>'+esc(whoName())+'</h2><p>對方掛斷了電話</p>'+b('chat','回聊天室','','soft')+'</div>',
 settings,profile:()=>avatarFields()+field('name','網站名稱')+note('更改後會自動儲存。'),
 mode:()=>manualSwitch()+item('rates','機率設定','chart')+note('每次回覆都會從當前卡池隨機抽取，允許重複。不分析訊息內容，不連接 AI。')+strip([...new Set(['純隨機','我的字卡','自選混合',...allGroups()])].map(g=>b('pickmode',g+' · '+pool(g).length,'',P.mode===g?'on':'',g)).join(''))+(P.mode==='自選混合'?'<h3>選擇要混合的分組</h3>'+strip(allGroups().map(g=>b('mixgroup',g,'',P.groups.includes(g)?'on':'',g)).join('')):'')+box('目前使用 <strong>'+esc(P.mode)+'</strong>，共 '+pool().length+' 張。')+toggle('built','使用內建字卡','關閉後，僅從你新增或匯入的字卡抽取。')+acts(b('cards','管理字卡','cards','soft')+b('chat','回聊天室','','primary')),
 cards:()=>row(b('new','新增','more','primary')+b('import','匯入','','soft')+b('export','匯出','','soft')+b('group','分組','','soft'))+b('cleanCards','批量清理多餘標點','edit','soft full')+strip(['全部','自建','內建','停用'].map(k=>b('kind',k,'',kind===k?'on':'',k)).join(''))+`<div class="row"><input class="fill" type="search" aria-label="搜尋字卡" id="find" placeholder="搜尋字卡" value="${esc(find)}"><select class="fill" aria-label="篩選分組" id="filter"><option value="">所有分組</option>${options(allGroups(),group)}</select></div><div class="actions"><small class="fill" id="count"></small>${b('mode','抽卡模式','cards','soft small')}</div><div id="listing"></div>`,
 group:()=>input('addgroup','新分組名稱','','text',32)+b('addgroup','建立分組','','primary full')+allGroups().map(g=>`<div class="item"><span class="fill">${esc(g)} · ${S.cards.filter(c=>c.g===g).length}</span>${ib('groupOff','切換分組啟用',P.hideGroups.includes(g)?'off':'eye',g)+ib('rename','重新命名','edit',g)}${ib('delgroup','移至未分組','del',g)}</div>`).join(''),
 new:editor,edit:editor,
 import:()=>note('TXT 每行一張，獨立一行的【分組名稱】會套用到下面的字卡。也支援本站 JSON 字卡包與常見卡片陣列。')+acts(b('file','選取 TXT 或 JSON','cards','soft'))+'<label>也可直接貼上<textarea id="batch" rows="5" placeholder="是&#10;不是&#10;開心&#10;不開心">'+esc(batchText)+'</textarea></label>'+chooseGroup('未分組')+b('preview','預覽字卡','','primary full'),
 review:()=>`<h3>可加入 ${candidate.length} 張</h3>`+note('已略過同組同內容的重複卡，不會覆蓋原有字卡。')+'<div class="scroll">'+candidate.slice(0,100).map(c=>box(esc(c.t)+'<small>'+esc(c.g)+'</small>')).join('')+'</div>'+(candidate.length>100?note('僅預覽前 100 張。'):'')+acts(b('back','返回','','soft')+(candidate.length?b('commit','確認加入','','primary'):'')),
 look:()=>'<div class="grid">'+themes.map(([n,a,l],i)=>`<button class="tile ${P.theme===i?'on':''}" data-a="theme" data-i="${i}"><div class="swatches" style="background:linear-gradient(125deg,${l},${a})"></div>${n} ${P.theme===i?'✓':''}</button>`).join('')+'</div>'+acts(b('saveStyle','保存主題','','soft')+b('saved','我的主題','','soft'))+backgrounds()+range('light','背景亮度',40,140,'%')+range('blur','背景模糊',0,16,'px')+select('font','字體',['系統','宋體','圓體'])+range('size','訊息字號',14,26,'px')+'<div class="grid">'+field('sent','我的氣泡','color')+field('got','對方的氣泡','color')+'</div>'+range('radius','氣泡圓角',0,28,'px')+range('alpha','氣泡不透明度',45,100,'%')+b('profile','暱稱與頭像','emoji','soft full'),
 saved:()=>S.saved.map((v,i)=>row(b('loadStyle',v.name,'palette','item fill',i)+ib('delStyle','刪除','del',i))).join('')||note('在外觀設定裡按「保存主題」，就可以在這裡切換。'),
 more:()=>tiles([['today','今日狀態','star'],['searchPage','搜尋對話','search'],['mode','回覆模式','cards'],['photo','傳相片','photo'],['tap','拍一拍','tap'],['cards','字卡庫','cards'],['heart','心動收藏','heart'],['choose','對話長圖','photo'],['tools','工具箱','tools'],['look','外觀設定','palette'],['settings','聊天設定','gear'],['data','匯入與備份','db'],...(P.showCall?[['call','模擬通話','call']]:[])]),
 tools:()=>tiles([['stats','星間回憶錄','chart'],['choice','幫我抉擇','choice'],['luck','今日星籤','moon'],['days','重要日','days'],['diary','心情手帳','book'],['mail','信箱','mail'],['music','音樂播放器','music'],['choose','對話長圖','photo']]),
 data:()=>box('本機資料 · v2.3<small id="offlineState">'+esc(offlineState)+'</small><p id="storageState" role="status"></p><p class="note" id="storageUsage"></p>'+b('retryStorage','重試儲存','','soft full')+note('入場密碼只限制一般訪客，其他裝置看不到你的本機內容。換瀏覽器、換手機或清除網站資料前請先備份。檔案未加密，請妥善保管。'))+item('backup','下載完整備份（含對話和圖片）','db')+item('restoreFile','從完整備份還原','db')+toggle('saveChat','保存新聊天紀錄','關閉後，新訊息僅保留在本次開啟的網頁，舊對話與已收藏訊息不會刪除。')+item('export','匯出全部字卡','cards')+item('onlyMine','只匯出自建字卡','cards')+item('import','匯入字卡','cards')+note('字卡包只包含字卡與分組，不包含私人對話。完整備份不含播放器暫載的音樂。')+acts(b('clearChat','清空對話與收藏','','red')+b('reset','重設所有資料','','red')),
 restore:()=>box('備份含 '+backup.cards.length+' 張字卡、'+backup.messages.length+' 則訊息，確定要取代目前全部資料嗎？')+b('backup','先下載目前的備份','db','soft full')+acts(b('back','取消','','soft')+b('restoreNow','確認取代','','red')),

 heart:()=>note('輕點聊天氣泡就能收藏。')+acts(b('chooseFav','製作收藏長圖','photo','soft'))+S.messages.filter(m=>m.fav).reverse().map(m=>msgItem(m)).join(''),
 message:()=>{let m=S.messages.find(m=>m.id===slot);return box((m.photo?'<img src="'+esc(m.photo)+'">':'')+'<p>'+esc(m.t)+'</p>'+note(day(m.at)+' '+stamp(m.at)))+tiles([['favorite',m.fav?'取消收藏':'心動收藏','heart'],...(P.quote?[['reply','引用回覆','chat']]:[]),['copy','複製文字','book'],['addMessage','加入字卡庫','cards'],['selectOne','選取製圖','photo']])+acts(b('remove','刪除此訊息','del','red'))},
 choose:()=>note('選出想保存的對話，依時間先後排成一張長圖。')+acts(b('make','生成長圖','photo','primary')+b('last','最近十則','','soft'))+'<div class="scroll">'+S.messages.slice().reverse().map(m=>msgItem(m,true)).join('')+'</div>',
 image:()=>note('可長按圖片儲存。')+'<a class="primary full" download="星間來信.png" href="'+imageURL+'">下載長圖</a><img style="margin-top:12px" src="'+imageURL+'" alt="對話長圖">',
 stats:()=>'<div class="grid">'+[['我的訊息',S.messages.filter(m=>m.mine).length],['收到的訊息',S.messages.filter(m=>!m.mine).length],['心動收藏',S.messages.filter(m=>m.fav).length],['聊天日數',new Set(S.messages.map(m=>day(m.at))).size]].map(([l,n])=>'<div class="tile"><strong>'+n+'</strong>'+l+'</div>').join('')+'</div>'+statsMore(),
 choice:()=>'<label>每行一個選項<textarea id="ideas" rows="5" placeholder="散步&#10;看書">'+esc(decision)+'</textarea></label>'+b('draw','隨機抽一個','choice','primary full')+'<p class="bodycopy" id="drawn"></p>',
 luck:()=>'<img class="stamp-art" src="post.svg">'+box('<h3>'+day()+'</h3><p>'+['今天的幸運色是月光銀。留意一個閃閃發亮的小東西。','把第一口甜的留給自己。','今天適合重聽一首很久沒聽的歌。','今天的關鍵字是留白。試著把行程留出一小格空白。','找一朵像小動物的雲。','今天適合給想念的人寫一句話。','今天的小幸運，藏在窗外的風景裡。'][dateIndex()%7]+'</p>')+note('每日一則趣味小籤。'),
 days:()=>input('event','日子名稱')+input('date','日期',day(),'date')+'<label class="item"><span class="fill">每年重複</span><input id="annual" type="checkbox" checked></label>'+b('addDay','新增重要日','days','primary full')+note('當天的來信會帶上這個日子的名字。')+S.days.map((d,i)=>row('<span class="fill">'+esc(d.t)+'<small>'+esc(d.date)+(d.year?' · 每年':'')+'</small></span>'+ib('delDay','刪除','del',i))).join(''),
 diary:()=>item('moods','對方的心情日曆','days')+'<label>今天的心情<select id="mood">'+options(['☺ 開心','☁ 平靜','☂ 難過','♡ 想念','☾ 累了','✧ 期待','⚡ 生氣'],'')+'</select></label><textarea id="entry" placeholder="把這一刻留在這裡…" rows="4"></textarea>'+acts(b('journal','記下來','book','primary'))+S.journal.slice().reverse().map(x=>box(row('<strong class="fill">'+esc(x.mood)+'</strong>'+esc(x.date)+ib('delEntry','刪除','del',x.id))+'<p>'+esc(x.t)+'</p>')).join(''),
 mail:()=>item('today','今日狀態','star')+item('letter','今天的信','mail')+item('compose','寫一封定時信','edit')+'<h3>我的信件</h3>'+S.letters.map((x,i)=>row('<button class="item fill" data-a="read" data-i="'+i+'">'+ic('mail')+esc(x.date)+(x.date>day()?' · 等待送達':' · 可以拆開了')+'</button>'+ib('delLetter','刪除','del',i))).join('')+'<h3>讀過的每日來信</h3>'+S.opened.slice().reverse().map(d=>item('past',d+'　'+dailyInfo(d)[0],'mail',d)).join(''),
 compose:()=>input('date','開信日期',day(),'date')+'<textarea id="letterBody" placeholder="寫給將來的自己…" rows="7"></textarea>'+acts(b('deliver','放進信箱','mail','primary'))+note('信件保存在這個瀏覽器，選定日期後可在站內開啟。'),
 read:()=>box(note(currentLetter.date)+'<p>'+esc(currentLetter.t)+'</p>'),
 letter:()=>letterPage(day()),detail:()=>letterPage(currentLetter),
 music:()=>note('從手機選一個音檔，留在這個網頁中播放。重新整理後需重選。')+acts(b('track','選擇音檔','music','soft'))+(track?box(esc(track.name)+acts(b('play',$('music').paused?'播放':'暫停','','primary')+b('stop','移除','','soft'))):''),

}
function msgItem(m,check=false){
 let msg='<span class="fill"><small>'+esc(m.mine?P.me:P.you)+' · '+day(m.at)+'</small>'+esc(m.t)+'</span>'
 return check?`<label class="item">${msg}<input type="checkbox" data-check="${m.id}" ${selected.has(m.id)?'checked':''}></label>`:`<button class="item" data-a="message" data-i="${m.id}">${msg}${ic('heart')}</button>`
}
function getGroup(){return $('groupName').value.trim()||$('groupSelect').value||'未分組'}
function download(obj,name){
 let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(obj)],{type:'application/json'}));a.download=name+'-'+day()+'.json';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000)
}
function file(accept,cb){
 const el=document.createElement('input');el.type='file';el.accept=accept;el.onchange=async()=>{const f=el.files[0];if(!f)return;try{await cb(f)}catch(e){toast(e.message||'讀取失敗')}};el.click()
}
function dataURL(f){return new Promise((res,rej)=>{let r=new FileReader();r.onload=()=>res(r.result);r.onerror=rej;r.readAsDataURL(f)})}
function picture(src){return new Promise((res,rej)=>{let im=new Image();im.onload=()=>res(im);im.onerror=()=>rej(Error('無法讀取這張圖片'));im.src=src})}
function photo(fn,max=1500){file('image/*',async f=>{
 const im=await picture(await dataURL(f)),c=document.createElement('canvas'),ratio=Math.min(1,max/Math.max(im.width,im.height));c.width=Math.max(1,im.width*ratio);c.height=Math.max(1,im.height*ratio);c.getContext('2d').drawImage(im,0,0,c.width,c.height);await fn(c.toDataURL(f.type==='image/png'?'image/png':'image/jpeg',.85))
})}
const goodPic=v=>typeof v==='string'&&/^data:image\/(png|jpeg|webp|gif);base64,[a-zA-Z0-9+/=]+$/.test(v)
const goodID=v=>typeof v==='string'&&/^[a-zA-Z0-9_-]{1,100}$/.test(v)
function preview(text,g){
 let list=text.trim().split(/\r?\n/).filter(v=>v.trim()),data
 if(/^[\[{]/.test(text.trim())){try{data=JSON.parse(text)}catch{throw Error('JSON 格式不完整，請檢查檔案')}}
 if(data){
  list=Array.isArray(data)?data:data.cards||data.replies||data.data||data.words||data.messages||data.groups
  if(!Array.isArray(list))throw Error('無法辨認檔案格式，請用每行一張的文字檔')
  list=list.flatMap(c=>Array.isArray(c?.cards||c?.replies)?(c.cards||c.replies).map(x=>({...(typeof x==='string'?{t:x}:x),g:c.name||c.group})):c)
 }
 if(!data){let current=g; list=list.flatMap(t=>{const h=t.trim().match(/^【(.+?)】$/);if(h){current=h[1].trim()||g;return []}return [{t,g:current}]})}
 let known=new Set(S.cards.map(c=>JSON.stringify([c.t,c.g,c.photo||''])));candidate=[]
 for(const c of list){
  const t=typeof c==='string'?c:c?.t??c?.text??c?.content??c?.reply??c?.word??c?.value
  if(typeof t!=='string'||!t.trim())continue
  const entry={t:t.trim(),id:uid(),g:String(c?.g||c?.group||c?.category||g).slice(0,32)}
  if(goodPic(c.photo))entry.photo=c.photo
  if(c.off||c.enabled===false)entry.off=true
  const key=JSON.stringify([entry.t,entry.g,entry.photo||'']);if(known.has(key))continue
  candidate.push(entry);known.add(key)
 }
 if(!candidate.length&&data&&list.length&&!list.some(c=>typeof c==='string'||c?.t||c?.text||c?.content))throw Error('沒有辨認出可加入的字卡')
 show('review')
}
function verify(s){
 const validDate=d=>typeof d==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(d)&&!isNaN(Date.parse(d))
 if(s?.v!==1||!s.p||!['cards','messages','days','letters','journal','pending','custom','saved','stickers','opened'].every(k=>Array.isArray(s[k])))throw Error('請選擇本站的完整備份')
 if(!s.cards.every(c=>goodID(c?.id)&&typeof c.t==='string'&&typeof c.g==='string'&&(!c.photo||goodPic(c.photo)))||!s.messages.every(m=>goodID(m?.id)&&typeof m.t==='string'&&Number.isFinite(m.at)&&(!m.photo||goodPic(m.photo))&&(!m.quotePhoto||goodPic(m.quotePhoto)))||!s.stickers.every(goodPic)||!s.opened.every(validDate)||!s.journal.every(j=>goodID(j.id))||!s.custom.every(x=>typeof x==='string')||!s.pending.every(j=>goodID(j.id)&&Number.isFinite(j.at)&&Number.isInteger(j.extra)&&j.extra<=2)||![...s.letters,...s.days].every(x=>validDate(x.date)&&typeof x.t==='string'))throw Error('備份內容不完整')
 function clean(p){
  const r={...defaults}
  for(const k in defaults)if(typeof p[k]===typeof defaults[k])r[k]=p[k]
  for(const k of ['mePic','youPic',...Object.keys(bgNames)])if(!goodPic(r[k]))r[k]=''
  for(const k of ['sent','got'])if(!/^#[a-f\d]{6}$/i.test(r[k]))r[k]=defaults[k]
  for(const k of ['outClip','incomingClip','tapClip'])if(/^data:audio\/[\w.+-]+;base64,[\w+/=]+$/.test(p[k]))r[k]=p[k]
  if(!Array.isArray(r.hideGroups))r.hideGroups=[];if(!Array.isArray(r.groups))r.groups=[]
  r.frames=cleanFrames(r.frames)
  if(!validDate(r.first))r.first=day()
  if(!Number.isInteger(r.theme)||!themes[r.theme])r.theme=0
  return r
 }
 prepareRates(s);s.p={...clean(s.p),rates:s.p.rates};s.saved=s.saved.map(t=>({...t,name:String(t.name),style:clean(t.style)}));return s
}

function manualSwitch(){return toggle('manual','手動「說話」',P.manual?'送出後，按輸入框上方的「說話」才會抽卡。':'目前為自動回覆，每次送出都會抽卡。')}
function asText(cards){
 const groups=new Map()
 for(const c of cards)if(!c.photo){if(!groups.has(c.g))groups.set(c.g,[]);groups.get(c.g).push(c.t.replace(/[\r\n]+/g,' '))}
 return [...groups].map(([g,arr])=>'【'+g+'】\n'+arr.join('\n')).join('\n\n')
}
function exportText(cards){let link=document.createElement('a');link.download='星間字卡-'+day()+'.txt';link.href=URL.createObjectURL(new Blob(['\uFEFF'+asText(cards)],{type:'text/plain;charset=utf-8'}));document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(link.href),60000)}
let cleanupRows=[]
function cleanText(t){
 let x=t.trim()
 // Only remove a surrounding matching quote pair and/or a terminal comma.
 const hadComma=/[,，]$/.test(x)
 if(hadComma)x=x.slice(0,-1).trimEnd()
 const pair=x.match(/^(["“「『])([\s\S]+)(["”」』])$/)
 if(pair&&({'"':'"','“':'”','「':'」','『':'』'})[pair[1]]===pair[3]&&(hadComma||pair[1]==='"'))x=pair[2]
 return x&&(hadComma||pair&&pair[1]==='"')&&x!==t?x:t
}
titles.cleanCards='批量清理標點'
pages.cleanCards=()=>note('只檢查自建文字卡。預覽尾端多餘逗號及外層引號；原本有意保留的標點可取消勾選。不會合併或刪除字卡。')+
 box('找到 '+cleanupRows.length+' 張候選卡')+
 acts(b('cleanSelect','全選','','soft')+b('cleanNone','取消全選','','soft'))+
 '<div class="scroll">'+cleanupRows.map((c,i)=>'<label class="item"><input type="checkbox" data-clean="'+i+'" '+(c.checked?'checked':'')+'><span class="fill"><small>'+esc(c.g)+'</small>'+esc(c.before)+'<small>→ '+esc(c.after)+'</small></span></label>').join('')+'</div>'+
 b('applyClean','確認清理已勾選字卡','','primary full')
let exportList=[]
titles.formats='匯出字卡'
pages.formats=()=>note('共 '+exportList.length+' 張。TXT 保留文字與【分組】，JSON 也含圖片。')+acts(b('txt','下載 TXT','','primary')+b('json','下載 JSON','','soft'))
function update(){save();render();if(here)refresh()}
function tidyGroup(a,g){
 for(const c of S.cards)if(c.g===a)c.g=g
 for(const z of [P.groups,P.hideGroups,S.custom]){let n=z.indexOf(a);if(n>=0)z.splice(n,1,...(g==='未分組'||z.includes(g)?[]:[g]))}
 if(P.mode===a)P.mode=g;if(group===a)group=g
}
function restoreData(obj){if(callState)endCall();S=obj;prepareRates(S);P=S.p;atmosphere(Date.now());view=65;lastActive=Date.now();quoted='';quotedPhoto='';$('quote').hidden=true;$('draft').value=S.draft;find=group='';kind='全部';close();update()}
const actions={
 retryStorage:()=>{save();storageUsage()},
 cleanCards:()=>{cleanupRows=S.cards.filter(c=>!c.built&&!c.photo).map(c=>({id:c.id,g:c.g,before:c.t,after:cleanText(c.t),checked:true})).filter(c=>c.before!==c.after);show('cleanCards')},
 cleanSelect:()=>{cleanupRows.forEach(c=>c.checked=true);refresh()},
 cleanNone:()=>{cleanupRows.forEach(c=>c.checked=false);refresh()},
 applyClean:()=>{const changes=cleanupRows.filter(c=>c.checked);if(!changes.length)return toast('尚未勾選字卡');if(!confirm('確認清理 '+changes.length+' 張字卡的標點？'))return;const map=new Map(changes.map(c=>[c.id,c]));let n=0;for(const c of S.cards){const v=map.get(c.id);if(v&&c.t===v.before){c.t=v.after;n++}}save();back();toast('已清理 '+n+' 張字卡')},

 resetRates,rateTab:i=>{rateTab=i;show('rates')},answerCall:()=>startCall(true),
 addID:()=>{const name=prompt('新增形象的暱稱')?.trim();if(name){S.identities.push({id:uid(),name:name.slice(0,20),pic:''});update()}},
 useID:i=>{S.activeID=i;update()},picID:i=>pickCrop('identity',i),adjustID:i=>startCrop('identity',i),
 nameID:i=>{const n=prompt('形象暱稱',person(i).name)?.trim();if(n){person(i).name=n.slice(0,20);update()}},
 delID:i=>{if(confirm('移除此形象？')){S.identities=S.identities.filter(v=>v.id!==i);if(S.activeID===i)S.activeID='';update()}},

 menu:()=>document.body.classList.add('opened'),chat:close,back,
 unhide:()=>{P.immersive=false;update()},
 speak:()=>{if(!pool().length){show('mode');return toast('請先啟用字卡')}queue('speak');save();lastActive=Date.now();toast('已邀請對方說話')},
 older:()=>{let e=$('stream'),h=e.scrollHeight;view+=65;chat();e.scrollTop+=e.scrollHeight-h},
 tab:i=>{tab=i;show('settings')},
 test:i=>beep(i,true),clip:i=>file('audio/*',async f=>{if(f.size>2000000)throw Error('請選 2 MB 以內的音效');P[i+'Clip']=await dataURL(f);update()}),
 pickmode:i=>{P.mode=i;update()},mixgroup:i=>{P.groups=P.groups.includes(i)?P.groups.filter(x=>x!==i):[...P.groups,i];update()},
 kind:i=>{kind=i;page=1;refresh()},nextpage:()=>{page++;listCards(true)},
 new:()=>{editID='';draftAnswer='';show('new')},edit:i=>{editID=i;show('edit')},
 switch:i=>{const c=S.cards.find(x=>x.id===i);c.off=!c.off;save();listCards();chrome()},
 delcard:i=>{if(confirm('刪除這張字卡嗎？')){S.cards=S.cards.filter(x=>x.id!==i);update()}},
 savecard:()=>{
  const t=$('editText').value.trim(),g=getGroup();if(!t)return toast('請先輸入字卡內容')
  if(editID){const c=S.cards.find(x=>x.id===editID);Object.assign(c,{t,g,built:false});save();back();toast('已修改字卡');return}
  if(t.includes('\n'))return preview(t,g)
  if(S.cards.some(x=>x.g===g&&x.t===t))return toast('這一組已經有相同的字卡')
  S.cards.unshift({id:uid(),t,g});save();group=find='';kind='全部';back();toast('已加入字卡庫')
 },
 addgroup:()=>{const g=$('addgroup').value.trim();if(!g||allGroups().includes(g))return toast('請輸入新的分組名稱');S.custom.push(g);update()},
 rename:i=>{let g=prompt('新的分組名稱',i)?.trim();if(g&&i!==g){tidyGroup(i,g.slice(0,32));update()}},
 delgroup:i=>{if(i==='未分組')return toast('預設分組會保留');if(confirm('刪除分組並將字卡移至未分組？')){tidyGroup(i,'未分組');update()}},
 groupOff:i=>{P.hideGroups=P.hideGroups.includes(i)?P.hideGroups.filter(x=>x!==i):[...P.hideGroups,i];update()},
 import:()=>{batchText='';show('import')},
 file:()=>file('.txt,.json,text/plain,application/json',async f=>{const g=getGroup();batchText=await f.text();$('batch').value=batchText;preview(batchText,g)}),
 preview:()=>{batchText=$('batch').value;preview(batchText,getGroup())},
 commit:()=>{let n=candidate.length;S.cards=candidate.concat(S.cards);candidate=[];save();find=group='';kind='自建';close();show('cards');toast('已加入 '+n+' 張，點「抽卡模式」可只用自建字卡')},
 export:()=>{exportList=S.cards;show('formats')},onlyMine:()=>{exportList=S.cards.filter(c=>!c.built);show('formats')},
 txt:()=>exportText(exportList),json:()=>download({cards:exportList},'星間字卡'),backup:()=>download(S,'星間來信完整備份'),
 restoreFile:()=>file('.json,application/json',async f=>{backup=verify(JSON.parse(await f.text()));show('restore')}),
 restoreNow:()=>{for(const m of backup.messages)delete m.sessionOnly;restoreData(backup);backup=null;toast('已載入備份，正在儲存；可到匯入與備份確認狀態')},
 clearChat:()=>{if(confirm('刪除所有對話和心動收藏？建議先備份。')){S.messages=[];S.pending=[];restoreData(S)}},
 reset:()=>{if(prompt('這將清除所有本機資料，包括字卡、信件、手帳和照片。輸入「重設」確認。')==='重設')restoreData(fresh())},
 theme:i=>{P.theme=Number(i);P.sent=themes[i][3];P.got=themes[i][4];update()},
 saveStyle:()=>{let name=prompt('替這套外觀取名')?.trim();if(name){S.saved.push({name,style:Object.fromEntries(visualKeys.map(k=>[k,P[k]]))});save();toast('已保存主題')}},
 loadStyle:i=>{for(let k of visualKeys)P[k]=S.saved[i].style[k];update();back()},
 delStyle:i=>{if(confirm('刪除這套主題嗎？')){S.saved.splice(i,1);update()}},
 upload:i=>pickCrop(i),
 adjustPic:i=>startCrop(i),applyCrop,resetCrop:()=>setView(1,.5,.5),fitCrop:()=>setView(crop.min,.5,.5),
 clearPic:i=>{P[i]='';P.frames={...P.frames};delete P.frames[i];update()},photo:()=>photo(v=>{close();send('相片',v)}),
 message:i=>{slot=i;show('message')},favorite:()=>{let m=S.messages.find(m=>m.id===slot);m.fav=!m.fav;save();chat();back();toast(m.fav?'已收藏':'已取消收藏')},
 reply:()=>quoteMessage(slot),
 unquote:()=>{quoted='';quotedPhoto='';$('quote').hidden=true},
 remove:()=>{if(confirm('刪除這則訊息嗎？')){S.messages=S.messages.filter(m=>m.id!==slot);S.pending=S.pending.filter(j=>j.id!==slot);save();chat();back()}},
 copy:async()=>{let t=S.messages.find(m=>m.id===slot).t;try{await navigator.clipboard.writeText(t);toast('文字已複製')}catch{prompt('長按複製',t)}},
 addMessage:()=>{editID='';draftAnswer=S.messages.find(m=>m.id===slot).t;show('new')},
 choose:()=>{selected.clear();show('choose')},selectOne:()=>{selected=new Set([slot]);show('choose')},
 chooseFav:()=>{selected=new Set(S.messages.filter(x=>x.fav).map(x=>x.id));show('choose')},last:()=>{selected=new Set(S.messages.slice(-10).map(m=>m.id));refresh()},make:longImage,
 insert:i=>{close();let d=$('draft');d.setRangeText(i,d.selectionStart,d.selectionEnd,'end');d.focus();d.dispatchEvent(new Event('input'))},
 insertName:i=>{const k=i.split('{')[0],el=$(k);if(el.value.length-(el.selectionEnd-el.selectionStart)+i.length-k.length>90)return;el.setRangeText(i.slice(k.length),el.selectionStart,el.selectionEnd,'end');el.focus();previewPat()},
 resetPat:()=>{for(const k in patDefaults)$(k).value=patDefaults[k];previewPat()},
 savePat:()=>{
  if(!$('patOut').value.trim()||!$('patIn').value.trim())return toast('請填寫雙方的拍一拍文字')
  for(const k in patDefaults)P[k]=$(k).value.trim()
  save();chat();back();toast('已儲存拍一拍設定')
 },
 stickerCard:i=>{if(S.cards.some(c=>c.photo===S.stickers[i]))return toast('已加入過了');S.cards.push({id:uid(),g:'貼圖',t:'貼圖',photo:S.stickers[i]});save();toast('已加入貼圖分組')},
 draw:()=>{decision=$('ideas').value;$('drawn').textContent=rand(decision.split('\n').map(x=>x.trim()).filter(Boolean))||'先寫下選項吧'},
 addDay:()=>{const t=$('event').value.trim(),date=$('date').value;if(!t||!date)return toast('請填寫名稱與日期');S.days.push({t,date,year:$('annual').checked});update()},
 delDay:i=>{if(confirm('刪除這個重要日？')){S.days.splice(i,1);update()}},
 journal:()=>{const t=$('entry').value.trim();S.journal.push({t,mood:$('mood').value,date:day(),id:uid()});update()},
 delEntry:i=>{if(confirm('刪除這則手帳？')){S.journal=S.journal.filter(j=>j.id!==i);update()}},
 letter:()=>{if(!S.opened.includes(day())){S.opened.push(day());save()}show('letter')},past:i=>{currentLetter=i;show('detail')},
 deliver:()=>{let t=$('letterBody').value.trim(),date=$('date').value;if(!t||!date)return toast('請填寫日期和內容');S.letters.unshift({date,t});save();back()},
 read:i=>{if(S.letters[i].date>day())return toast('還沒到開信日喔');currentLetter=S.letters[i];show('read')},
 delLetter:i=>{if(confirm('刪除這封信？')){S.letters.splice(i,1);update()}},
 track:()=>file('audio/*',f=>{if(track)URL.revokeObjectURL($('music').src);track=f;$('music').src=URL.createObjectURL(f);refresh();chrome()}),
 play:async()=>{const a=$('music');if(a.paused)await a.play();else a.pause();refresh();chrome()},
 stop:()=>{let a=$('music');a.pause();URL.revokeObjectURL(a.src);a.removeAttribute('src');track=null;refresh();chrome()},
 entryChange:async()=>{const a=$('entryNew').value,b=$('entryAgain').value;if(a.length<8)return toast('請至少輸入 8 個字元');if(a!==b)return toast('兩次輸入的密碼不同');await window.starlettersEntryConfig(a);$('entryNew').value='';$('entryAgain').value='';toast('更新檔已產生，發布後才會生效')},
 entryLock:()=>window.starlettersEntryLock(),
 call:()=>startCall(false),callFull:()=>setCallSize('full'),callFloat:()=>setCallSize('float'),callMini:()=>setCallSize('chip'),callEnd:endCall
}
function quoteMessage(id){
 const m=S.messages.find(m=>m.id===id)
 if(!P.quote||!m)return
 quoted=m.t;quotedPhoto=m.photo||''
 if(dialog.open)close()
 $('quote').hidden=false
 $('quote').innerHTML='<span class="fill">'+quoteContent(quoted,quotedPhoto)+'</span>'+ib('unquote','取消引用','close')
 $('draft').focus()
}
// Release a stationary long press to keep iOS keyboard focus within the gesture.
// A tap still opens the existing message menu; movement or scrolling cancels a hold.
let press=null,skipMessageClick=null
$('log').addEventListener('pointerdown',e=>{
 skipMessageClick=null
 if(press){press=null;return}
 const el=e.target.closest('.bubble[data-a="message"]')
 if(!P?.quote||!el||!e.isPrimary||e.button!==0)return
 press={pointer:e.pointerId,el,x:e.clientX,y:e.clientY,start:performance.now()}
})
document.addEventListener('pointermove',e=>{
 if(press?.pointer===e.pointerId&&Math.hypot(e.clientX-press.x,e.clientY-press.y)>12)press=null
},{passive:true})
document.addEventListener('pointercancel',e=>{if(press?.pointer===e.pointerId)press=null})
$('stream').addEventListener('scroll',()=>{press=null},{passive:true})
$('log').addEventListener('contextmenu',e=>{if(P?.quote&&e.target.closest('.bubble'))e.preventDefault()})
document.addEventListener('pointerup',e=>{
 if(press?.pointer!==e.pointerId)return
 const {el,start,x,y}=press;press=null
 if(!P?.quote||performance.now()-start<500||Math.hypot(e.clientX-x,e.clientY-y)>12||!el.isConnected)return
 if(!el.contains(document.elementFromPoint(e.clientX,e.clientY)))return
 skipMessageClick=el.dataset.i
 quoteMessage(skipMessageClick)
})
document.addEventListener('click',async e=>{
 const el=e.target.closest('[data-a]');if(!el||!P)return
 const {a,i}=el.dataset
 if(a==='message'&&skipMessageClick===i){skipMessageClick=null;return}
 skipMessageClick=null;document.body.classList.remove('opened');audioContext()
 try{if(Object.hasOwn(actions,a))await actions[a](i);else if(Object.hasOwn(pages,a))show(a)}catch(err){toast('未完成，'+err.message)}
})
$('veil').onclick=()=>document.body.classList.remove('opened')
document.onkeydown=e=>{if(e.key==='Escape')document.body.classList.remove('opened')}
content.oninput=e=>{const el=e.target;if(here==='arrivalSettings'&&el.id?.startsWith('arr-'))return;if(el.id==='qmsg'){searchWord=el.value;hitLimit=40;drawHits();return}if(here==='crop')return;if(here==='patSettings')return previewPat();if(el.dataset.rate)return rateEdit(el,false);if(el.id==='find'){find=el.value;page=1;listCards()}
 if(el.type==='range'){el.previousElementSibling.textContent=el.value+el.dataset.unit;P[el.dataset.key]=Number(el.value);paint()}}
content.onchange=e=>{
 const el=e.target,k=el.dataset.key
 if(el.dataset.clean!==undefined){cleanupRows[+el.dataset.clean].checked=el.checked;return}
 if(el.dataset.rate)return rateEdit(el,true)
 if(el.id==='filter'){group=el.value;page=1;listCards();return}
 if(el.dataset.check){if(el.checked)selected.add(el.dataset.check);else selected.delete(el.dataset.check);return}
 if(!k)return
 P[k]=el.type==='checkbox'?el.checked:el.type==='range'?Number(el.value):el.value.trim()||defaults[k]
 if(k==='hi')P.lo=Math.min(P.lo,P.hi);if(k==='lo')P.hi=Math.max(P.lo,P.hi)
 if(k==='dailyGroup')S.today={}
 if(k==='manual'){S.pending=[];lastActive=Date.now()}
 if(k==='showCall')planCall(Date.now())
 if(k==='auto'||k==='interval')lastActive=Date.now()
 if(k==='coverShape'||k==='coverMode'){const f=P.frames.dailyPic;if(f)P.dailyPic=f.source}
 if(k==='built'&&!pool().length)P.mode='純隨機'
 save();render()
 if(el.type==='checkbox'||k==='hi'||k==='lo')refresh()
}
matchMedia('(prefers-color-scheme: dark)').onchange=()=>{if(P)paint()}

async function longImage(){
 const ms=S.messages.filter(m=>selected.has(m.id));if(!ms.length)return toast('請先勾選想保存的訊息')
 const c=document.createElement('canvas'),x=c.getContext('2d'),font='34px sans-serif';x.font=font
 let y=160,parts=[]
 for(const m of ms){
  const lines=[];let line=''
  const symbol=m.mine?P.markOut:P.markIn
  const printed=isPat(m)?[symbol,patLabel(m),symbol].filter(Boolean).join('  '):m.t
  for(const ch of printed){if(ch==='\n'||x.measureText(line+ch).width>650){lines.push(line);line=''}if(ch!=='\n')line+=ch}
  lines.push(line)
  const im=m.photo?await picture(m.photo):null,ratio=im?Math.min(600/im.width,570/im.height):1,w=im?im.width*ratio:Math.max(...lines.map(l=>x.measureText(l).width),50),h=im?im.height*ratio:lines.length*52
  parts.push({m,y,w,h,lines,im});y+=h+122
  if(y>19000)return toast('這張圖太長，請分兩次製作')
 }
 const scale=Math.min(1,10000/y);c.width=Math.ceil(1000*scale);c.height=Math.ceil(y*scale);x.scale(scale,scale)
 const bg=x.createLinearGradient(0,0,1000,y);bg.addColorStop(0,'#e6e0fb');bg.addColorStop(1,'#fff0f8');x.fillStyle=bg;x.fillRect(0,0,1000,y)
 x.fillStyle='#5e5081';x.textAlign='center';x.font='bold 42px serif';x.fillText('✦  '+P.name+'  ✦',500,83,930)
 for(const {m,y,w,h,lines,im} of parts){
  if(isPat(m)){
   x.textAlign='center';x.fillStyle='#706287';x.font=font
   lines.forEach((l,i)=>x.fillText(l,500,y+78+i*52));continue
  }
  let left=m.mine?890-w:60;x.font='27px sans-serif';x.fillStyle='#756591';x.textAlign=m.mine?'right':'left';x.fillText((m.mine?P.me:P.you)+'   '+day(m.at)+'  '+stamp(m.at),m.mine?940:60,y,875)
  x.fillStyle=m.mine?P.sent:P.got;x.beginPath();x.roundRect(left,y+22,w+50,h+36,26);x.fill()
  x.fillStyle=dark(x.fillStyle);x.textAlign='left';x.font=font
  if(im)x.drawImage(im,left+25,y+40,w,h);else lines.forEach((l,i)=>x.fillText(l,left+25,y+78+i*52))
 }
 imageURL=c.toDataURL();if(imageURL==='data:,')return toast('請減少訊息數量再試試');show('image')
}

// Shared stickers
let tray='myStickers',managing=false,marked=new Set(),searchWord=''
function openTray(key){
 tray=key;marked.clear();managing=false;show('emoji')
}
function stickerPage(){
 const tabs='<div class="tabs traytabs">'+[['myStickers','我'],['stickers','對方'],['tap','拍一拍'],['faces','Emoji']].map(([k,l])=>b('switchTray',l,'',tray===k?'on':'',k)).join('')+'</div>'
 if(tray==='tap'){
  const taps=[...new Set([P.patOut,...linesOf(P.taps)])]
  return tabs+b('customTap','自訂動作','edit','primary full')+
  '<h3>快捷動作</h3>'+taps.map((v,i)=>'<div class="row">'+b('quickTap',patText(true,v),'star','item fill',v)+(i?ib('editTap','編輯動作','edit',v)+ib('removeTap','刪除動作','del',v):'')+'</div>').join('')+item('patSettings','雙方拍一拍設定','gear')
 }
 if(tray==='faces')return tabs+'<div class="strip emoji">'+P.faces.split(/\s+/).filter(Boolean).map(e=>b('insert',e,'','',e)).join('')+'</div>'+b('editFaces','編輯 Emoji','edit','soft full')
 const pics=S.stickers,mine=tray==='myStickers'
 return tabs+'<div class="trayTop"><span>'+pics.length+' 張</span>'+b('addPics','新增','more','primary small')+b('managePics',managing?'完成':'管理','','soft small')+'</div>'+
 note(mine?'共用貼圖，點一下送出。對方也能隨機使用。':'共用貼圖，點一下預覽。每張字卡附圖機率 '+P.rates.sticker+'%。')+
 (managing?acts(b('markAll','全選','','soft')+b('removePics','刪除 '+marked.size,'','red')):'')+
 (pics.length?'<div class="sheet">'+pics.map((v,i)=>'<button data-a="pickPic" data-i="'+i+'" class="'+(marked.has(i)?'chosen':'')+'"><img loading="lazy" alt="貼圖 '+(i+1)+'" src="'+v+'"></button>').join('')+'</div>':'<div class="emptyArt">'+ic('emoji',36)+'<p>還沒有共用貼圖</p>可一次選多張圖片或 GIF</div>')+
 acts(b('importPics','匯入貼圖庫','','soft')+b('exportPics','匯出貼圖庫','','soft'))+(!mine?item('rates','調整附圖機率','chart'):'')
}
function addPics(){
 const el=document.createElement('input'),key='stickers',owner=S
 el.type='file';el.multiple=true;el.accept='image/*'
 el.onchange=async()=>{
  let count=0,bad=0
  const list=new Set(owner[key])
  for(const f of el.files){
   try{
    const data=await dataURL(f)
    let src=data
    if(!goodPic(data)||(!f.type.includes('gif')&&f.size>600000)){
     const im=await picture(data),canvas=document.createElement('canvas'),scale=Math.min(1,800/Math.max(im.width,im.height))
     canvas.width=Math.max(1,im.width*scale);canvas.height=Math.max(1,im.height*scale)
     canvas.getContext('2d').drawImage(im,0,0,canvas.width,canvas.height)
     src=canvas.toDataURL('image/webp',.9)
    }
    if(!goodPic(src))throw Error()
    if(!list.has(src)){list.add(src);count++}
   }catch{bad++}
  }
  if(S!==owner)return
  S[key]=[...list];save();if(here==='emoji')refresh()
  toast('新增 '+count+' 張貼圖'+(bad?'，'+bad+' 張無法讀取':''))
 }
 el.click()
}
function searchPage(){
 return '<input id="qmsg" type="search" placeholder="搜尋聊天記錄" aria-label="搜尋聊天記錄" value="'+esc(searchWord)+'"><div id="hits"></div>'
}
function drawHits(){
 const q=searchWord.trim().toLowerCase(),found=S.messages.filter(m=>m.t.toLowerCase().includes(q)).reverse()
 $('hits').innerHTML=note(q?'找到 '+found.length+' 則，點選回到原對話。':'最近的對話')+found.slice(0,hitLimit).map(m=>{
  const i=m.t.toLowerCase().indexOf(q),a=i+q.length
  return '<button class="hit" data-a="jumpMsg" data-i="'+m.id+'"><small>'+esc(m.mine?P.me:person(m.identity)?.name||P.you)+' · '+day(m.at)+' '+stamp(m.at)+'</small><span>'+esc(m.t.slice(0,i))+'<mark>'+esc(m.t.slice(i,a))+'</mark>'+esc(m.t.slice(a))+'</span></button>'
 }).join('')+(found.length>hitLimit?b('moreHits','更多結果','','soft full'):'')
}
let hitLimit=40
function statsMore(){
 const tally=new Map()
 for(const m of S.messages)if(!m.mine&&!isPat(m)&&!m.photo)tally.set(m.t,(tally.get(m.t)||0)+1)
 const top=[...tally].sort((a,b)=>b[1]-a[1]).slice(0,5)
 return box('第一則訊息　'+(S.messages.length?day(S.messages[0].at):'—')+'<br>拍一拍　'+S.messages.filter(isPat).length+' 次<br>讀過的每日來信　'+S.opened.length+' 封')+'<h3>最常收到的話</h3>'+top.map(([t,n])=>b('lookup',t+'　× '+n,'','item full',t)).join('')
}
Object.assign(titles,{today:'今日狀態',arrival:'載入中',arrivalSettings:'開場與狀態字卡',gallery:'背景圖庫',searchPage:'搜尋對話',seeSticker:'貼圖預覽',stats:'星間回憶錄'})
let stickerIndex=0
Object.assign(pages,{arrivalSettings,arrival:arrivalPage,today:todayPage,emoji:stickerPage,gallery:galleryPage,searchPage,
 seeSticker:()=>'<img class="largeSticker" alt="對方的貼圖" src="'+S.stickers[stickerIndex]+'">'+acts(b('sharePic','送出貼圖','','soft')+b('stickerCard','加入字卡','','primary',stickerIndex))
})
Object.assign(actions,{
 today:()=>{clearTimeout(arrivalTimer);drawToday();show('today',here!=='arrival')},
 showArrival:arrive,
 applyArrival:()=>{
  for(const k of ['stars','welcome','feelings','skies','activities','goodnight'])P[k]=$('arr-'+k).value.trim()
  S.today={};delete S.moods[day()];S.nextStatus=0;atmosphere(Date.now(),false);save();arrive()
 },
 gallery:k=>{sceneKey=k;show('gallery')},reuse:i=>startCrop(sceneKey,'',S.gallery[i]),
 dropBG:i=>{if(confirm('從圖庫移除這張照片？')){S.gallery.splice(i,1);save();refresh()}},
 emoji:()=>openTray('myStickers'),tap:()=>openTray('tap'),otherStickers:()=>openTray('stickers'),switchTray:openTray,
 addPics,managePics:()=>{managing=!managing;marked.clear();refresh()},
 markAll:()=>{marked=new Set(S.stickers.map((_,i)=>i));refresh()},
 removePics:()=>{if(marked.size&&confirm('從雙方共用庫移除選取的 '+marked.size+' 張貼圖？')){S.stickers=S.stickers.filter((_,i)=>!marked.has(i));marked.clear();save();refresh()}},
 pickPic:i=>{
  if(managing){if(marked.has(+i))marked.delete(+i);else marked.add(+i);refresh();return}
  if(tray==='myStickers'){close();send('貼圖',S.stickers[i])}
  else{stickerIndex=+i;show('seeSticker')}
 },
 sharePic:()=>{close();send('貼圖',S.stickers[stickerIndex])},
 exportPics:()=>download({stickers:S.stickers},'共用貼圖'),
 importPics:()=>{
  const key='stickers'
  file('.json',async f=>{
   const raw=JSON.parse(await f.text()),arr=Array.isArray(raw)?raw:raw.stickers
   if(!Array.isArray(arr)||!arr.every(goodPic))throw Error('請選擇貼圖庫 JSON 檔案')
   const n=S[key].length
   S[key]=[...new Set([...S[key],...arr])];save();if(here==='emoji')refresh();toast('已匯入 '+(S[key].length-n)+' 張')
  })
 },
 editFaces:()=>{const str=prompt('每個表情用空格分隔',P.faces);if(str!=null){P.faces=str.trim();save();refresh()}},
 customTap:()=>{const v=prompt('輸入新動作，可使用 {我} 和 {對方} 代入暱稱','{我} 牽起了 {對方} 的手')?.trim()
  if(v){P.taps=[...new Set([...linesOf(P.taps),v])].join('\n');save();refresh()}},
 editTap:v=>{const t=prompt('編輯快捷動作',v)?.trim();if(t){P.taps=linesOf(P.taps).map(x=>x===v?t:x).join('\n');save();refresh()}},
 removeTap:v=>{P.taps=linesOf(P.taps).filter(x=>x!==v).join('\n');save();refresh()},
 quickTap:v=>{close();send(patText(true,v),'',true)},
 lookup:q=>{searchWord=q;show('searchPage')},
 moreHits:()=>{hitLimit+=50;drawHits()},
 jumpMsg:id=>{
  const at=S.messages.findIndex(m=>m.id===id);if(at<0)return toast('找不到這則訊息')
  view=Math.max(view,S.messages.length-at+4);close();chat()
  const el=$('log').querySelector('[data-i="'+id+'"]')
  if(el){el.scrollIntoView({block:'center'});el.classList.add('sparkHit')}
 }
})


// Size the application once to the visible viewport. Preserve the reader's position
// unless they were already following the latest messages. No second keyboard inset.
function installViewport(){
 const vv=window.visualViewport, shell=$('shell'),stream=$('stream'),sky=$('sky')
 let frame=0,settle=0,largest=0,orientation=screen.orientation?.type||String(window.orientation)
 const adjust=()=>{
  frame=0
  if(vv&&Math.abs(vv.scale-1)>.02)return
  const width=vv?.width||window.innerWidth,height=vv?.height||window.innerHeight
  if(!height||!width)return
  const current=screen.orientation?.type||String(window.orientation)
  if(current!==orientation){largest=0;orientation=current}
  largest=Math.max(largest,height,window.innerHeight)
  const editing=document.activeElement===$('draft')
  const keyboard=editing&&largest-height>110
  const wasNear=stream.scrollHeight-stream.scrollTop-stream.clientHeight<130
  document.body.classList.toggle('keyboard-open',keyboard)
  shell.style.top=(vv?.offsetTop||0)+'px'
  shell.style.left=(vv?.offsetLeft||0)+'px'
  shell.style.width=width+'px'; shell.style.height=height+'px'
  sky.style.top=shell.style.top;sky.style.height=height+'px'
  if(wasNear)stream.scrollTop=stream.scrollHeight
 }
 const queueAdjust=()=>{if(!frame)frame=requestAnimationFrame(adjust)}
 const settleAdjust=()=>{queueAdjust();clearTimeout(settle);settle=setTimeout(queueAdjust,320)}
 vv?.addEventListener('resize',queueAdjust)
 vv?.addEventListener('scroll',queueAdjust)
 window.addEventListener('resize',settleAdjust)
 $('draft').addEventListener('focus',settleAdjust)
 $('draft').addEventListener('blur',settleAdjust)
 adjust()
}
async function init(){
 await window.starlettersEntryReady
 let old;try{old=await startDB()}catch(e){
  db=null
  $('shell').innerHTML='<main style="padding:24px"><h2>暫時無法讀取本機資料</h2><p>為避免覆蓋原本的字卡，已停止載入。請勿清除網站資料，重新整理再試。</p><button class="primary full" id="retryRead">重新整理</button></main>'
  $('retryRead').onclick=()=>location.reload();return
 }
 S=old||fresh();prepareRates(S);P=S.p;atmosphere(Date.now(),false)
 if(!old){add('你來了。');add('今晚想聊點什麼？');save()}
 for(const k of ['more','photo','emoji','call'])$('send').querySelector('[data-a='+k+']').innerHTML=ic(k,23)
 $('back').innerHTML=ic('back');$('close').innerHTML=ic('close')
 $('fly').innerHTML=ic('send',22)
 $('draft').value=S.draft
 window.addEventListener('pagehide',()=>{if(draftTimer){clearTimeout(draftTimer);draftTimer=null;save()}})
 render();openDaily();save();setInterval(pulse,350)
 installViewport()
 initOffline()
}
init()
})()
