(()=>{
'use strict'
const gate=document.getElementById('entryGate'), form=document.getElementById('entryForm'), code=document.getElementById('entryCode'), remember=document.getElementById('entryRemember'), error=document.getElementById('entryError')
const key='starletters-entry-v1:'+location.pathname.replace(/index\.html$/,'')
const config=window.STARLETTERS_ENTRY
const good=c=>c&&/^[a-f0-9]{32}$/.test(c.salt)&&/^[a-f0-9]{64}$/.test(c.hash)
const hex=bytes=>Array.from(new Uint8Array(bytes),v=>v.toString(16).padStart(2,'0')).join('')
const unhex=s=>Uint8Array.from(s.match(/../g),x=>parseInt(x,16))
async function digest(password,salt){
 const k=await crypto.subtle.importKey('raw',new TextEncoder().encode(password),'PBKDF2',false,['deriveBits'])
 return hex(await crypto.subtle.deriveBits({name:'PBKDF2',salt:unhex(salt),iterations:120000,hash:'SHA-256'},k,256))
}
function read(){try{return localStorage.getItem(key)}catch{return null}}
function store(value){try{value===null?localStorage.removeItem(key):localStorage.setItem(key,value)}catch{}}
const stamp=good(config)?config.salt+':'+config.hash:''
let unlock
window.starlettersEntryReady=new Promise(resolve=>{unlock=resolve})
function enter(){code.value='';gate.hidden=true;document.getElementById('sky').hidden=false;document.getElementById('shell').hidden=false;unlock()}
if(!good(config)||!crypto.subtle){error.textContent='無法讀取入場設定，請使用 HTTPS 並重新整理。';form.querySelector('button').disabled=true}
else if(read()===stamp){enter()}
form.addEventListener('submit',async e=>{
 e.preventDefault()
 const button=form.querySelector('button');if(button.disabled||!good(config))return
 button.disabled=true;error.textContent=''
 try{
  if(await digest(code.value,config.salt)!==config.hash){error.textContent='密碼不正確，請再試一次。';code.select();return}
  store(remember.checked?stamp:null);enter()
 }catch{error.textContent='無法驗證密碼，請重新整理後再試。'}
 finally{button.disabled=false}
})
window.starlettersEntryLock=()=>{store(null);location.reload()}
window.starlettersEntryConfig=async password=>{
 if(password.length<8)throw new Error('密碼至少 8 個字元')
 const salt=hex(crypto.getRandomValues(new Uint8Array(16))),hash=await digest(password,salt)
 const url=URL.createObjectURL(new Blob(['window.STARLETTERS_ENTRY = '+JSON.stringify({salt,hash},null,2)+';\n'],{type:'text/javascript'}))
 const a=document.createElement('a');a.href=url;a.download='entry-config.js';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),5000)
}
})()
