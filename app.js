'use strict';
const status = document.getElementById('config-status');
document.getElementById('year').textContent = new Date().getFullYear();
function contactURL(key,value) {
  if(typeof value !== 'string' || !value.trim()) return null;
  value=value.trim();
  if(key==='email' && !value.includes(':')) value='mailto:'+value;
  try {
    const url=new URL(value);
    if(key==='email') return url.protocol==='mailto:' && !/[\r\n]/.test(value) && url.pathname.includes('@') ? url.href : null;
    const host=key==='telegram'?'t.me':'github.com';
    return url.protocol==='https:' && url.hostname===host && url.pathname.length>1 && !url.username && !url.password ? url.href : null;
  }catch{return null;}
}
async function loadContacts(){
  try{
    const response=await fetch('./config.json',{cache:'no-cache'});
    if(!response.ok) throw new Error('Config not available');
    const {contacts}=await response.json();
    document.querySelectorAll('[data-contact]').forEach(a=>{
      const url=contactURL(a.dataset.contact,contacts?.[a.dataset.contact]);
      if(url){a.href=url;a.removeAttribute('aria-disabled');}
    });
    status.textContent='پیوندهای ارتباطی بارگذاری شدند.';
  }catch(error){status.textContent='پیوندهای ارتباطی بارگذاری نشدند.';console.warn('Serve the site over HTTP and check config.json.',error);}
}
loadContacts();
